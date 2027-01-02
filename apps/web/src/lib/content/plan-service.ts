/**
 * Planer-Anbindung an die Dateien: Kandidaten laden, Plan übernehmen.
 * Gemeinsam genutzt von der CLI (src/scripts/admin/plan.ts) und der
 * Dev-Seite /admin/plan (über POST /api/plan in astro.config.ts).
 */
import { join } from "path";
import { withNotes, type PlanCandidate, type PlanOptions, type PlanSlot, type SlotKind } from "../planner";
import { RATING_LABELS } from "../recipe-rating";
import { SLOT_SECTIONS, writePlanFile } from "./plan-files";
import { loadRecipes, writeRecipeRating, type RecipeRef } from "./rating-frontmatter";

export const PLAN_DEFAULTS = { batch: 4, fresh: 4, newCount: 1 };

export interface Candidates {
  list: PlanCandidate[];
  bySlug: Map<string, PlanCandidate>;
  refs: Map<string, RecipeRef>;
}

export function loadCandidates(contentDir: string): Candidates {
  const refs = loadRecipes(contentDir);
  const list: PlanCandidate[] = refs.map((r) => ({
    slug: r.slug,
    title: r.title,
    category: r.data.category ?? "",
    status: r.rating.status,
    freezable: r.data.planning?.freezable,
    freezeNote: r.data.planning?.freezeNote,
    kidFriendly: r.data.planning?.kidFriendly,
    kidNote: r.data.planning?.kidNote,
    protein: r.data.planning?.protein ?? [],
    method: r.data.planning?.method ?? [],
    lastPlanned: r.rating.lastPlanned,
  }));
  return {
    list,
    bySlug: new Map(list.map((c) => [c.slug, c])),
    refs: new Map(refs.map((r) => [r.slug, r])),
  };
}

/** Kurzbeschreibung: Bewertung · Protein · Geräte */
export function describe(c: PlanCandidate): string {
  const bits = [RATING_LABELS[c.status], c.protein.filter((p) => p !== "keins").join("/"), c.method.join(", ")];
  return bits.filter(Boolean).join(" · ");
}

/** Slots in Anzeigereihenfolge (Batch, frisch, neu). */
export function orderSlots<T extends { kind: SlotKind }>(slots: T[]): T[] {
  return SLOT_SECTIONS.flatMap((s) => slots.filter((x) => x.kind === s.kind));
}

/** { kind, slug }[] → Slots mit Rezept (unbekannte Slugs werfen). */
export function resolveSlots(c: Candidates, raw: { kind: SlotKind; slug: string }[]): Omit<PlanSlot, "notes">[] {
  return raw.map((s) => {
    const recipe = c.bySlug.get(s.slug);
    if (!recipe) throw new Error(`Unbekanntes Rezept: ${s.slug}`);
    if (!["batch", "fresh", "new"].includes(s.kind)) throw new Error(`Unbekannte Slot-Art: ${s.kind}`);
    return { kind: s.kind, recipe };
  });
}

export function planMarkdown(date: string, slots: PlanSlot[]): string {
  const lines = [`# Plan ${date}`, "", "Online: /plan", ""];
  for (const s of SLOT_SECTIONS) {
    const list = slots.filter((x) => x.kind === s.kind);
    if (!list.length) continue;
    lines.push(`## ${s.title}`, "");
    for (const slot of list) {
      lines.push(`- **${slot.recipe.title}** (${describe(slot.recipe)}) · \`${slot.recipe.slug}\``);
      for (const note of slot.notes) lines.push(`  - ${note}`);
    }
    lines.push("");
  }
  lines.push("Nach dem Kochen bewerten: `pnpm admin:rate`", "");
  return lines.join("\n");
}

/**
 * Übernimmt einen Plan: setzt rating.lastPlanned bei allen Rezepten und
 * schreibt plans/<datum>.md. Gibt den Pfad der Plan-Datei zurück.
 */
export function savePlan(c: Candidates, plansDir: string, opts: PlanOptions, slots: Omit<PlanSlot, "notes">[]): string {
  if (!slots.length) throw new Error("Leerer Plan");
  const full = orderSlots(withNotes(slots, opts));
  for (const slot of full) {
    const ref = c.refs.get(slot.recipe.slug)!;
    writeRecipeRating(ref.path, { ...ref.rating, lastPlanned: opts.date });
  }
  return writePlanFile(
    plansDir,
    opts.date,
    full.map((s) => ({ kind: s.kind, slug: s.recipe.slug, title: s.recipe.title, notes: s.notes })),
    planMarkdown(opts.date, full),
  );
}

/** Standardpfade relativ zu apps/web (cwd von Dev-Server und Build). */
export function defaultDirs(cwd: string): { contentDir: string; plansDir: string } {
  return { contentDir: join(cwd, "src", "content", "recipes"), plansDir: join(cwd, "..", "..", "plans") };
}
