/**
 * Liest und schreibt den `planning:`-Block (und `servings`) im Rezept-Frontmatter.
 *
 * Gemeinsam genutzt von src/scripts/admin/enrich-recipes.ts und der
 * Dev-Review-Ansicht (/admin/review). Ohne Abhängigkeit zu `astro:content`.
 *
 * Es werden nur die betroffenen Top-Level-Blöcke ersetzt bzw. eingefügt;
 * alle übrigen Bytes bleiben erhalten. Nach dem Patchen wird neu geparst und
 * gegen die Erwartung geprüft.
 */
import { readFileSync, writeFileSync } from "fs";
import { isDeepStrictEqual } from "util";
import { parse } from "yaml";
import {
  FREEZABLE_VALUES,
  KID_FRIENDLY_VALUES,
  METHODS,
  PROTEINS,
  type RecipeMethod,
  type RecipeProtein,
} from "../recipe-taxonomy";

export interface Planning {
  freezable?: (typeof FREEZABLE_VALUES)[number];
  freezeNote?: string;
  kidFriendly?: (typeof KID_FRIENDLY_VALUES)[number];
  kidNote?: string;
  protein?: RecipeProtein[];
  method?: RecipeMethod[];
  batchFriendly?: boolean;
  servingsEstimated?: boolean;
  aiTagged?: { model: string; date: string; reviewed: boolean };
}

const PLANNING_KEY_ORDER: (keyof Planning)[] = [
  "freezable",
  "freezeNote",
  "kidFriendly",
  "kidNote",
  "protein",
  "method",
  "batchFriendly",
  "servingsEstimated",
  "aiTagged",
];

export interface RecipeSource {
  path: string;
  source: string;
  /** Frontmatter-Text zwischen den `---`-Zeilen (inkl. abschliessendem \n). */
  fm: string;
  body: string;
  data: Record<string, any>;
}

export function readRecipe(path: string): RecipeSource {
  const source = readFileSync(path, "utf-8");
  if (!source.startsWith("---\n")) throw new Error(`${path}: kein Frontmatter`);
  const end = source.indexOf("\n---", 4);
  if (end < 0) throw new Error(`${path}: Frontmatter nicht abgeschlossen`);
  const fm = source.slice(4, end + 1);
  const body = source.slice(end + 1);
  return { path, source, fm, body, data: (parse(fm) as Record<string, any>) ?? {} };
}

export type Confidence = "high" | "medium" | "low";

/**
 * Confidence der KI-Bewertung, fest abgeleitet aus der gemeldeten Unsicherheit:
 * fehlende Infos oder ≥ 3 unsichere Felder → low, 1–2 → medium, 0 → high.
 * Wird vom Enrich-Skript und der Review-Ansicht genutzt.
 */
export function deriveConfidence(o: { uncertainFields: readonly string[]; missingInfo: string | null }): Confidence {
  if (o.missingInfo || o.uncertainFields.length >= 3) return "low";
  return o.uncertainFields.length >= 1 ? "medium" : "high";
}

/** Prüft einen Planning-Wert gegen die festen Listen. Gibt Fehlermeldungen zurück. */
export function validatePlanning(p: Planning): string[] {
  const errs: string[] = [];
  const inList = (v: unknown, list: readonly string[]) => typeof v === "string" && list.includes(v);
  if (p.freezable !== undefined && !inList(p.freezable, FREEZABLE_VALUES)) errs.push(`freezable: ${p.freezable}`);
  if (p.kidFriendly !== undefined && !inList(p.kidFriendly, KID_FRIENDLY_VALUES)) errs.push(`kidFriendly: ${p.kidFriendly}`);
  for (const v of p.protein ?? []) if (!inList(v, PROTEINS)) errs.push(`protein: ${v}`);
  for (const v of p.method ?? []) if (!inList(v, METHODS)) errs.push(`method: ${v}`);
  if (p.protein && p.protein.length > 1 && p.protein.includes("keins")) errs.push(`protein: "keins" mit anderen Werten`);
  if (p.batchFriendly !== undefined && typeof p.batchFriendly !== "boolean") errs.push(`batchFriendly: ${p.batchFriendly}`);
  return errs;
}

/** Entfernt leere Werte, damit das Frontmatter sauber bleibt. */
export function cleanPlanning(p: Planning): Planning {
  const out: Planning = {};
  for (const k of PLANNING_KEY_ORDER) {
    const v = p[k];
    if (v === undefined || v === null) continue;
    if (typeof v === "string" && !v.trim()) continue;
    if (Array.isArray(v) && !v.length) continue;
    (out as any)[k] = typeof v === "string" ? v.trim() : v;
  }
  return out;
}

function q(v: string): string {
  return JSON.stringify(v);
}

function planningYaml(p: Planning): string {
  const lines = ["planning:"];
  for (const k of PLANNING_KEY_ORDER) {
    const v = p[k];
    if (v === undefined) continue;
    if (k === "aiTagged") {
      const a = v as NonNullable<Planning["aiTagged"]>;
      lines.push("  aiTagged:", `    model: ${q(a.model)}`, `    date: ${q(a.date)}`, `    reviewed: ${a.reviewed}`);
    } else if (Array.isArray(v)) {
      lines.push(`  ${k}:`, ...v.map((x) => `    - ${q(x)}`));
    } else if (typeof v === "string") {
      lines.push(`  ${k}: ${q(v)}`);
    } else {
      lines.push(`  ${k}: ${v}`);
    }
  }
  return lines.join("\n") + "\n";
}

/** Zeilenbereiche der Top-Level-Schlüssel im Frontmatter. */
function topLevelBlocks(fm: string): { key: string; from: number; to: number }[] {
  const blocks: { key: string; from: number; to: number }[] = [];
  const re = /^([A-Za-z_][\w-]*):/gm;
  let m: RegExpExecArray | null;
  while ((m = re.exec(fm))) {
    if (blocks.length) blocks[blocks.length - 1].to = m.index;
    blocks.push({ key: m[1], from: m.index, to: fm.length });
  }
  return blocks;
}

export function replaceOrInsert(fm: string, key: string, text: string, insertBefore: string[]): string {
  const blocks = topLevelBlocks(fm);
  const existing = blocks.find((b) => b.key === key);
  if (existing) return fm.slice(0, existing.from) + text + fm.slice(existing.to);
  const anchor = insertBefore.map((k) => blocks.find((b) => b.key === k)).find(Boolean);
  if (anchor) return fm.slice(0, anchor.from) + text + fm.slice(anchor.from);
  return fm + (fm.endsWith("\n") ? "" : "\n") + text;
}

export interface PlanningPatch {
  planning: Planning;
  /** Nur gesetzt, wenn servings geschrieben werden soll. */
  servings?: number;
}

/** Erzeugt den neuen Dateiinhalt und prüft ihn. Schreibt nicht. */
export function patchRecipeSource(r: RecipeSource, patch: PlanningPatch): string {
  const planning = cleanPlanning(patch.planning);
  const errs = validatePlanning(planning);
  if (errs.length) throw new Error(`${r.path}: ungültige Werte: ${errs.join("; ")}`);

  let fm = replaceOrInsert(r.fm, "planning", planningYaml(planning), ["rating", "createdAt", "updatedAt"]);
  if (patch.servings !== undefined) {
    if (!Number.isInteger(patch.servings) || patch.servings < 1) throw new Error(`${r.path}: servings ${patch.servings}`);
    fm = replaceOrInsert(fm, "servings", `servings: ${patch.servings}\n`, ["prepTime", "cookTime", "difficulty", "image", "ingredients"]);
  }

  // Prüfen: nur planning/servings dürfen sich geändert haben.
  const after = (parse(fm) as Record<string, any>) ?? {};
  const expected: Record<string, any> = { ...r.data, planning };
  if (patch.servings !== undefined) expected.servings = patch.servings;
  const norm = (o: Record<string, any>) => JSON.parse(JSON.stringify(o));
  if (!isDeepStrictEqual(norm(after), norm(expected))) {
    throw new Error(`${r.path}: Prüfung nach dem Patchen fehlgeschlagen`);
  }
  return "---\n" + fm + r.body;
}

export function writeRecipePlanning(path: string, patch: PlanningPatch): void {
  const r = readRecipe(path);
  writeFileSync(path, patchRecipeSource(r, patch), "utf-8");
}
