/**
 * Handler für POST /api/plan (nur Dev-Server, eingehängt in astro.config.ts).
 *
 * Zustandslos: Der Browser hält den Plan als [{ kind, slug }] und schickt ihn
 * bei jeder Aktion mit. Aktionen:
 *   propose  → neuer Vorschlag
 *   reroll   → Slot `index` neu würfeln
 *   replace  → Slot `index` durch Rezept `slug` ersetzen
 *   accept   → übernehmen (lastPlanned + plans/<datum>.md)
 */
import { basename } from "path";
import { buildPlan, pickForSlot, poolSizes, withNotes, type PlanOptions, type PlanSlot, type SlotKind } from "../planner";
import { PLAN_DEFAULTS, defaultDirs, describe, loadCandidates, orderSlots, resolveSlots, savePlan, type Candidates } from "./plan-service";

export interface PlanSlotView {
  kind: SlotKind;
  slug: string;
  title: string;
  describe: string;
  image: string | null;
  notes: string[];
}

export interface PlanResponse {
  slots?: PlanSlotView[];
  missing?: { kind: SlotKind; count: number }[];
  pools?: Record<SlotKind, number>;
  file?: string;
  message?: string;
}

function parseOpts(raw: any): PlanOptions {
  const int = (v: unknown, def: number, name: string) => {
    if (v === undefined || v === null || v === "") return def;
    const n = Number(v);
    if (!Number.isInteger(n) || n < 0 || n > 20) throw new Error(`${name}: ungültige Zahl`);
    return n;
  };
  const opts: PlanOptions = {
    batch: int(raw?.batch, PLAN_DEFAULTS.batch, "Batch"),
    fresh: int(raw?.fresh, PLAN_DEFAULTS.fresh, "Frisch"),
    newCount: int(raw?.newCount, PLAN_DEFAULTS.newCount, "Neu"),
    date: String(raw?.date ?? ""),
    excludeNotKidFriendly: raw?.excludeNotKidFriendly === true,
  };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(opts.date)) throw new Error("Datum im Format YYYY-MM-DD");
  if (opts.newCount > opts.fresh) throw new Error("„Neu“ ist Teil von „Frisch“ und darf nicht grösser sein");
  return opts;
}

function view(c: Candidates, slots: PlanSlot[]): PlanSlotView[] {
  return orderSlots(slots).map((s) => ({
    kind: s.kind,
    slug: s.recipe.slug,
    title: s.recipe.title,
    describe: describe(s.recipe),
    image: c.refs.get(s.recipe.slug)?.data.image ?? null,
    notes: s.notes,
  }));
}

export function handlePlanRequest(body: any, cwd: string): PlanResponse {
  const { contentDir, plansDir } = defaultDirs(cwd);
  const c = loadCandidates(contentDir);
  const opts = parseOpts(body?.opts);

  switch (body?.action) {
    case "propose": {
      const { slots, missing } = buildPlan(c.list, opts);
      return { slots: view(c, slots), missing, pools: poolSizes(c.list, opts) };
    }
    case "reroll":
    case "replace": {
      const slots = orderSlots(resolveSlots(c, body.slots ?? []));
      const idx = Number(body.index);
      if (!Number.isInteger(idx) || idx < 0 || idx >= slots.length) throw new Error("Ungültiger Slot");
      const others = slots.filter((_, i) => i !== idx);
      let next;
      if (body.action === "reroll") {
        // Das bisherige Rezept nicht gleich wieder ziehen.
        next = pickForSlot(slots[idx].kind, c.list, [...others, slots[idx]], opts);
        if (!next) return { slots: view(c, withNotes(slots, opts)), message: "Keine andere passende Alternative." };
      } else {
        next = c.bySlug.get(String(body.slug));
        if (!next) throw new Error("Unbekanntes Rezept");
        if (others.some((s) => s.recipe.slug === next!.slug)) throw new Error("Rezept ist schon im Plan");
      }
      const updated = slots.map((s, i) => (i === idx ? { kind: s.kind, recipe: next! } : s));
      return { slots: view(c, withNotes(updated, opts)) };
    }
    case "accept": {
      const slots = resolveSlots(c, body.slots ?? []);
      const file = savePlan(c, plansDir, opts, slots);
      return { file: `plans/${basename(file)}` };
    }
    default:
      throw new Error("Unbekannte Aktion");
  }
}
