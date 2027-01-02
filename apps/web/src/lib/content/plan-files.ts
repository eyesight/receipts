/**
 * Plan-Dateien unter plans/<datum>.md (Repo-Wurzel).
 *
 * Frontmatter enthält die strukturierten Slots (für die Seite /plan), der
 * Markdown-Teil darunter ist die lesbare Fassung (für GitHub/Editor).
 * Geschrieben von src/scripts/admin/plan.ts, gelesen von src/pages/plan.astro.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";
import { parse, stringify } from "yaml";
import type { SlotKind } from "../planner";

export interface PlanFileSlot {
  kind: SlotKind;
  slug: string;
  /** Titel zum Zeitpunkt der Planung (falls das Rezept später umbenannt/gelöscht wird). */
  title: string;
  notes: string[];
}

export interface PlanFile {
  /** Dateiname ohne .md, z. B. "2027-01-01" oder "2027-01-01-2" */
  id: string;
  /** YYYY-MM-DD */
  date: string;
  slots: PlanFileSlot[];
}

export const SLOT_SECTIONS: { kind: SlotKind; title: string }[] = [
  { kind: "batch", title: "Batch-Abend (vorkochen & einfrieren)" },
  { kind: "fresh", title: "Frische Abende" },
  { kind: "new", title: "Neu ausprobieren (frisch)" },
];

/** Schreibt einen neuen Plan; bei gleichem Datum mit Suffix -2, -3 … Gibt den Pfad zurück. */
export function writePlanFile(plansDir: string, date: string, slots: PlanFileSlot[], body: string): string {
  mkdirSync(plansDir, { recursive: true });
  let id = date;
  for (let i = 2; existsSync(join(plansDir, `${id}.md`)); i++) id = `${date}-${i}`;
  const fm = stringify({ date, slots }, { lineWidth: 0 });
  const file = join(plansDir, `${id}.md`);
  writeFileSync(file, `---\n${fm}---\n\n${body}`, "utf-8");
  return file;
}

/** Alle Pläne, neuester zuerst. Dateien ohne gültiges Frontmatter werden übersprungen. */
export function readPlans(plansDir: string): PlanFile[] {
  if (!existsSync(plansDir)) return [];
  const plans: PlanFile[] = [];
  for (const f of readdirSync(plansDir)) {
    const m = f.match(/^(\d{4}-\d{2}-\d{2})(-\d+)?\.md$/);
    if (!m) continue;
    const src = readFileSync(join(plansDir, f), "utf-8");
    const end = src.indexOf("\n---", 4);
    if (!src.startsWith("---\n") || end < 0) continue;
    const data = parse(src.slice(4, end + 1)) ?? {};
    if (!Array.isArray(data.slots)) continue;
    plans.push({
      id: f.replace(/\.md$/, ""),
      date: String(data.date ?? m[1]),
      slots: data.slots
        .filter((s: any) => s && typeof s.slug === "string" && ["batch", "fresh", "new"].includes(s.kind))
        .map((s: any) => ({
          kind: s.kind,
          slug: s.slug,
          title: String(s.title ?? s.slug),
          notes: Array.isArray(s.notes) ? s.notes.map(String) : [],
        })),
    });
  }
  // Datum absteigend, bei gleichem Datum das spätere Suffix zuerst.
  // "2027-01-01" = 1, "2027-01-01-2" = 2 …
  const suffix = (id: string) => (id.length > 10 ? Number(id.slice(11)) : 1);
  return plans.sort((a, b) => b.date.localeCompare(a.date) || suffix(b.id) - suffix(a.id));
}
