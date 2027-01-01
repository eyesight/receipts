/**
 * Bewertung & Planungs-Filter: Labels und Regeln, die CLI, Dev-Review und
 * öffentliche Seite teilen. Ohne Abhängigkeit zu `astro:content` oder `fs`.
 */
import type { RatingStatus } from "./recipe-taxonomy";

export const RATING_LABELS: Record<RatingStatus, string> = {
  untested: "ungetestet",
  favorite: "Favorit",
  good: "gut",
  okay: "geht so",
  never: "nie wieder",
};

/** Status eines Rezepts; fehlender rating-Block gilt als "untested". */
export function ratingStatus(rating: { status?: RatingStatus } | undefined | null): RatingStatus {
  return rating?.status ?? "untested";
}

/** "Bewährt" = good oder favorite. */
export function isProven(status: RatingStatus): boolean {
  return status === "good" || status === "favorite";
}

/** Rezepte mit "never" werden auf der öffentlichen Seite nicht gelistet. */
export function isHidden(status: RatingStatus): boolean {
  return status === "never";
}

/** Badge-Text für Karten und Detailseite (nur good/favorite). */
export function ratingBadge(status: RatingStatus): string | null {
  if (status === "favorite") return "★ Favorit";
  if (status === "good") return "✓ Bewährt";
  return null;
}

export function isFreezable(freezable: string | undefined): boolean {
  return freezable === "yes" || freezable === "partial";
}

/** Kindertauglich = yes oder adaptable (mit kleiner Anpassung fürs Kind). */
export function isKidFriendly(kidFriendly: string | undefined): boolean {
  return kidFriendly === "yes" || kidFriendly === "adaptable";
}

/** Filter-Schlüssel der öffentlichen Seite (data-flags auf den Kacheln). */
export const RECIPE_FLAGS = {
  favorite: "Favoriten",
  proven: "Bewährt",
  untested: "Noch nicht getestet",
  freezable: "Einfriertauglich",
  kids: "Kindertauglich",
} as const;
export type RecipeFlag = keyof typeof RECIPE_FLAGS;

export function recipeFlags(
  status: RatingStatus,
  planning: { freezable?: string; kidFriendly?: string } | undefined,
): RecipeFlag[] {
  const flags: RecipeFlag[] = [];
  if (status === "favorite") flags.push("favorite");
  if (isProven(status)) flags.push("proven");
  if (status === "untested") flags.push("untested");
  if (isFreezable(planning?.freezable)) flags.push("freezable");
  if (isKidFriendly(planning?.kidFriendly)) flags.push("kids");
  return flags;
}

/** Heutiges Datum als YYYY-MM-DD (lokale Zeit). */
export function today(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
