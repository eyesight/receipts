/**
 * Liest und schreibt den `rating:`-Block im Rezept-Frontmatter.
 *
 * Genutzt von src/scripts/admin/rate.ts und der Dev-Review-Ansicht.
 * Nur der rating-Block wird ersetzt bzw. eingefügt; alle übrigen Bytes bleiben
 * erhalten. Nach dem Patchen wird neu geparst und geprüft, dass sich nur
 * `rating` geändert hat.
 */
import { readdirSync, writeFileSync } from "fs";
import { join } from "path";
import { isDeepStrictEqual } from "util";
import { parse } from "yaml";
import { RATING_STATUSES, type RatingStatus } from "../recipe-taxonomy";
import { readRecipe, replaceOrInsert, type RecipeSource } from "./planning-frontmatter";

export interface Rating {
  status: RatingStatus;
  /** YYYY-MM-DD */
  lastCooked?: string;
  /** YYYY-MM-DD */
  lastPlanned?: string;
  notes?: string;
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Normalisiert einen gelesenen rating-Block (Datum als String, leere Werte weg). */
export function readRating(data: Record<string, any>): Rating {
  const r = data.rating ?? {};
  const date = (v: unknown) => {
    if (v instanceof Date) return v.toISOString().slice(0, 10);
    return typeof v === "string" && v.trim() ? v.trim() : undefined;
  };
  return {
    status: RATING_STATUSES.includes(r.status) ? r.status : "untested",
    lastCooked: date(r.lastCooked),
    lastPlanned: date(r.lastPlanned),
    notes: typeof r.notes === "string" && r.notes.trim() ? r.notes.trim() : undefined,
  };
}

function validate(r: Rating): string[] {
  const errs: string[] = [];
  if (!RATING_STATUSES.includes(r.status)) errs.push(`status: ${r.status}`);
  for (const k of ["lastCooked", "lastPlanned"] as const) {
    if (r[k] !== undefined && !DATE_RE.test(r[k]!)) errs.push(`${k}: ${r[k]}`);
  }
  return errs;
}

function ratingYaml(r: Rating): string {
  // Datumswerte ungequotet wie createdAt/updatedAt.
  const lines = ["rating:", `  status: ${r.status}`];
  if (r.lastCooked) lines.push(`  lastCooked: ${r.lastCooked}`);
  if (r.lastPlanned) lines.push(`  lastPlanned: ${r.lastPlanned}`);
  if (r.notes) lines.push(`  notes: ${JSON.stringify(r.notes)}`);
  return lines.join("\n") + "\n";
}

/** Erzeugt den neuen Dateiinhalt und prüft ihn. Schreibt nicht. */
export function patchRatingSource(src: RecipeSource, rating: Rating): string {
  const r: Rating = {
    status: rating.status,
    lastCooked: rating.lastCooked || undefined,
    lastPlanned: rating.lastPlanned || undefined,
    notes: rating.notes?.trim() || undefined,
  };
  const errs = validate(r);
  if (errs.length) throw new Error(`${src.path}: ungültige Werte: ${errs.join("; ")}`);

  const fm = replaceOrInsert(src.fm, "rating", ratingYaml(r), ["createdAt", "updatedAt"]);

  // Prüfen: nur rating darf sich geändert haben.
  const after = (parse(fm) as Record<string, any>) ?? {};
  const { rating: _old, ...restBefore } = src.data;
  const { rating: newRating, ...restAfter } = after;
  const norm = (o: unknown) => JSON.parse(JSON.stringify(o ?? null));
  if (!isDeepStrictEqual(norm(restAfter), norm(restBefore))) {
    throw new Error(`${src.path}: Prüfung nach dem Patchen fehlgeschlagen (andere Felder verändert)`);
  }
  if (!isDeepStrictEqual(norm(readRating({ rating: newRating })), norm(r))) {
    throw new Error(`${src.path}: Prüfung nach dem Patchen fehlgeschlagen (rating)`);
  }
  return "---\n" + fm + src.body;
}

export function writeRecipeRating(path: string, rating: Rating): void {
  const src = readRecipe(path);
  writeFileSync(path, patchRatingSource(src, rating), "utf-8");
}

export interface RecipeRef {
  slug: string;
  path: string;
  title: string;
  data: Record<string, any>;
  rating: Rating;
}

/** Alle Rezepte im Content-Verzeichnis, mit normalisiertem rating. */
export function loadRecipes(contentDir: string): RecipeRef[] {
  return readdirSync(contentDir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const path = join(contentDir, f);
      const { data } = readRecipe(path);
      return { slug: f.replace(/\.md$/, ""), path, title: String(data.title ?? f), data, rating: readRating(data) };
    });
}
