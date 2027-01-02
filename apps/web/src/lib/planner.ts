/**
 * Essensplaner: wählt Rezepte nach den Regeln in docs/planner-rules.md.
 *
 * Reine Logik ohne fs/Prompts, damit sie testbar bleibt. Die CLI liegt in
 * src/scripts/admin/plan.ts.
 */
import type { RatingStatus } from "./recipe-taxonomy";
import { isFreezable, isProven } from "./recipe-rating";

export interface PlanCandidate {
  slug: string;
  title: string;
  category: string;
  status: RatingStatus;
  freezable?: string;
  freezeNote?: string;
  kidFriendly?: string;
  kidNote?: string;
  protein: string[];
  method: string[];
  /** YYYY-MM-DD */
  lastPlanned?: string;
}

/** batch = Vorkoch-Abend, fresh = frischer Abend (bewährt), new = frischer Abend (ungetestet). */
export type SlotKind = "batch" | "fresh" | "new";

export interface PlanSlot {
  kind: SlotKind;
  recipe: PlanCandidate;
  /** Hinweise für die Anzeige (Wiederholung, Einfrier-Notiz, Kinder …). */
  notes: string[];
}

export interface PlanOptions {
  batch: number;
  fresh: number;
  /** Davon "Neu ausprobieren" (Teil von fresh). */
  newCount: number;
  /** Plandatum YYYY-MM-DD */
  date: string;
  /** Rezepte mit kidFriendly "no" ganz ausschliessen (sonst nur Hinweis). */
  excludeNotKidFriendly: boolean;
  random?: () => number;
}

// Nur Gerichte, die ein Abendessen sind.
export const BATCH_CATEGORIES = ["Hauptgericht", "Suppe & Eintopf"];
export const FRESH_CATEGORIES = ["Hauptgericht", "Suppe & Eintopf", "Salat"];

export const STATUS_WEIGHT: Record<RatingStatus, number> = {
  favorite: 3,
  good: 1,
  okay: 0.3,
  untested: 1,
  never: 0,
};
/** Geplant innerhalb dieser Anzahl Tage (inklusive) → Gewicht × RECENT_FACTOR. */
export const RECENT_DAYS = 14;
export const RECENT_FACTOR = 0.2;
/** Strafe für Wiederholungen im Batch (gleiches Hauptprotein, zu viel Ofen). */
export const REPEAT_FACTOR = 0.25;

const NO_PROTEIN = new Set(["keins", ""]);

export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
}

function recentlyPlanned(c: PlanCandidate, date: string): number | null {
  if (!c.lastPlanned) return null;
  const d = daysBetween(c.lastPlanned, date);
  return d >= 0 && d <= RECENT_DAYS ? d : null;
}

function mainProtein(c: PlanCandidate): string | null {
  const p = c.protein[0];
  return p && !NO_PROTEIN.has(p) ? p : null;
}

const usesOven = (c: PlanCandidate) => c.method.includes("ofen");

/** Passt ein Rezept grundsätzlich in diese Art Slot? */
export function eligible(c: PlanCandidate, kind: SlotKind, opts: Pick<PlanOptions, "excludeNotKidFriendly">): boolean {
  if (c.status === "never") return false;
  if (opts.excludeNotKidFriendly && c.kidFriendly === "no") return false;
  switch (kind) {
    case "batch":
      return BATCH_CATEGORIES.includes(c.category) && isProven(c.status) && isFreezable(c.freezable);
    case "fresh":
      return FRESH_CATEGORIES.includes(c.category) && (isProven(c.status) || c.status === "okay");
    case "new":
      return FRESH_CATEGORIES.includes(c.category) && c.status === "untested";
  }
}

/** Max. Anzahl Ofengerichte im Batch, bevor weitere bestraft werden. */
function ovenLimit(batchSize: number): number {
  return Math.max(1, Math.ceil(batchSize / 2));
}

/** Gewicht eines Kandidaten, gegeben die übrigen Batch-Gerichte. */
export function weight(c: PlanCandidate, kind: SlotKind, otherBatch: PlanCandidate[], opts: PlanOptions): number {
  let w = STATUS_WEIGHT[c.status];
  if (recentlyPlanned(c, opts.date) !== null) w *= RECENT_FACTOR;
  if (kind === "batch") {
    const p = mainProtein(c);
    if (p && otherBatch.some((o) => mainProtein(o) === p)) w *= REPEAT_FACTOR;
    if (usesOven(c) && otherBatch.filter(usesOven).length >= ovenLimit(opts.batch)) w *= REPEAT_FACTOR;
  }
  return w;
}

function pickWeighted<T>(items: { item: T; w: number }[], random: () => number): T | null {
  const total = items.reduce((s, x) => s + x.w, 0);
  if (total <= 0) return null;
  let r = random() * total;
  for (const x of items) {
    r -= x.w;
    if (r < 0) return x.item;
  }
  return items[items.length - 1].item;
}

/** Hinweise zu einem gewählten Slot. */
export function slotNotes(slot: Omit<PlanSlot, "notes">, plan: Omit<PlanSlot, "notes">[], opts: PlanOptions): string[] {
  const c = slot.recipe;
  const notes: string[] = [];
  if (slot.kind === "batch") {
    if (c.freezable === "partial") notes.push(`teilweise einfrierbar${c.freezeNote ? `: ${c.freezeNote}` : ""}`);
    const others = plan.filter((s) => s.kind === "batch" && s.recipe.slug !== c.slug).map((s) => s.recipe);
    const p = mainProtein(c);
    if (p && others.some((o) => mainProtein(o) === p)) notes.push(`Protein doppelt im Batch: ${p}`);
    if (usesOven(c) && others.filter(usesOven).length >= ovenLimit(opts.batch)) notes.push("viel Ofen im Batch");
  }
  const recent = recentlyPlanned(c, opts.date);
  if (recent !== null) notes.push(recent === 0 ? "heute schon geplant" : `vor ${recent} Tagen schon geplant`);
  if (c.kidFriendly === "no") notes.push("nicht kindertauglich");
  else if (c.kidFriendly === "adaptable" && c.kidNote) notes.push(`Kind: ${c.kidNote}`);
  return notes;
}

/**
 * Wählt ein Rezept für einen Slot. `taken` sind alle übrigen Slots des Plans
 * (werden ausgeschlossen und für die Abwechslung berücksichtigt).
 */
export function pickForSlot(
  kind: SlotKind,
  candidates: PlanCandidate[],
  taken: Omit<PlanSlot, "notes">[],
  opts: PlanOptions,
): PlanCandidate | null {
  const random = opts.random ?? Math.random;
  const takenSlugs = new Set(taken.map((s) => s.recipe.slug));
  const otherBatch = taken.filter((s) => s.kind === "batch").map((s) => s.recipe);
  const pool = candidates
    .filter((c) => !takenSlugs.has(c.slug) && eligible(c, kind, opts))
    .map((c) => ({ item: c, w: weight(c, kind, otherBatch, opts) }));
  return pickWeighted(pool, random);
}

export function withNotes(slots: Omit<PlanSlot, "notes">[], opts: PlanOptions): PlanSlot[] {
  return slots.map((s) => ({ ...s, notes: slotNotes(s, slots, opts) }));
}

export interface PlanResult {
  slots: PlanSlot[];
  /** Slots, für die nichts gefunden wurde. */
  missing: { kind: SlotKind; count: number }[];
}

/** Erstellt einen kompletten Plan: erst Batch, dann Neu ausprobieren, dann frische Abende. */
export function buildPlan(candidates: PlanCandidate[], opts: PlanOptions): PlanResult {
  const newCount = Math.min(opts.newCount, opts.fresh);
  const wanted: [SlotKind, number][] = [
    ["batch", opts.batch],
    ["new", newCount],
    ["fresh", opts.fresh - newCount],
  ];
  const slots: Omit<PlanSlot, "notes">[] = [];
  const missing: PlanResult["missing"] = [];
  for (const [kind, n] of wanted) {
    let miss = 0;
    for (let i = 0; i < n; i++) {
      const r = pickForSlot(kind, candidates, slots, opts);
      if (r) slots.push({ kind, recipe: r });
      else miss++;
    }
    if (miss) missing.push({ kind, count: miss });
  }
  return { slots: withNotes(slots, opts), missing };
}

/** Anzahl möglicher Rezepte pro Slot-Art (für Hinweise bei kleinem Pool). */
export function poolSizes(candidates: PlanCandidate[], opts: Pick<PlanOptions, "excludeNotKidFriendly">): Record<SlotKind, number> {
  return {
    batch: candidates.filter((c) => eligible(c, "batch", opts)).length,
    fresh: candidates.filter((c) => eligible(c, "fresh", opts)).length,
    new: candidates.filter((c) => eligible(c, "new", opts)).length,
  };
}
