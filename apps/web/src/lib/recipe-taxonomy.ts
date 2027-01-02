/**
 * Feste Listen für Rezept-Frontmatter. Gemeinsame Quelle für
 * content/config.ts (Schema), Admin-Skripte und UI.
 *
 * Bewusst ohne Abhängigkeit zu `astro:content`, damit das Modul auch
 * aus tsx-Skripten importiert werden kann.
 */

// ─── Kategorien ───────────────────────────────────────────────────────────────

export const CATEGORIES = [
  "Hauptgericht",
  "Suppe & Eintopf",
  "Salat",
  "Beilage",
  "Vorspeise & Snack",
  "Sauce & Dip",
  "Brot & Gebäck",
  "Kuchen & Dessert",
  "Frühstück",
  "Backen", // Grundrezepte & Teige (z. B. Sauerteig-Starter) sowie Backwaren, die weder Brot noch Kuchen sind
] as const;
export type RecipeCategory = (typeof CATEGORIES)[number];

/**
 * Mapping alter Kategoriewerte → neue Kategorie.
 * Werte, die hier fehlen (z. B. "Gebäck"), gelten als mehrdeutig
 * und werden nicht automatisch gemappt.
 */
export const LEGACY_CATEGORY_MAP: Record<string, RecipeCategory> = {
  Dinner: "Hauptgericht",
  Hauptgericht: "Hauptgericht",
  "Main Course": "Hauptgericht",
  Mittagessen: "Hauptgericht",
  "Pasta & Kartoffeln": "Hauptgericht",
  "Soups And Stews": "Suppe & Eintopf",
  Salads: "Salat",
  "Side Dishes": "Beilage",
  "Snacks & Beilagen": "Beilage",
  Appetizers: "Vorspeise & Snack",
  Vorspeise: "Vorspeise & Snack",
  Snacks: "Vorspeise & Snack",
  Snack: "Vorspeise & Snack",
  "Snacks & Fingerfood": "Vorspeise & Snack",
  "Condiments And Sauces": "Sauce & Dip",
  Breads: "Brot & Gebäck",
  "Brot & Gebäck": "Brot & Gebäck",
  Desserts: "Kuchen & Dessert",
  Dessert: "Kuchen & Dessert",
  "Kuchen & Gebäck": "Kuchen & Dessert",
  Breakfast: "Frühstück",
};

/** Alte Kategoriewerte, die nicht eindeutig zuzuordnen sind (Brot oder Kuchen?). */
export const AMBIGUOUS_LEGACY_CATEGORIES = ["Gebäck"] as const;

// ─── Tags ─────────────────────────────────────────────────────────────────────

/**
 * Herkunfts-Tags. Werden nie verändert oder gelöscht, aber in der UI
 * (Tag-Anzeige, Filter/Suche) ausgeblendet.
 */
export const SYSTEM_TAGS = ["ocr", "Samsung Food Import", "Web-Import"] as const;

export function isSystemTag(tag: string): boolean {
  return (SYSTEM_TAGS as readonly string[]).includes(tag);
}

/**
 * Synonyme → kanonischer Tag (Schlüssel ohne Rücksicht auf Gross/klein).
 * Wird vom Normalisierungsskript angewendet; kann auch bei der Eingabe genutzt werden.
 */
export const TAG_SYNONYMS: Record<string, string> = {
  // Kinder & Familie
  Kinderrezept: "Kinderfreundlich",
  Kinderrezepte: "Kinderfreundlich",
  Kinderküche: "Kinderfreundlich",
  Kinder: "Kinderfreundlich",
  Kindergericht: "Kinderfreundlich",
  Kleinkind: "Kinderfreundlich",
  Familienrezept: "Familienküche",
  Familienrezepte: "Familienküche",
  Familienessen: "Familienküche",
  Familienfreundlich: "Familienküche",
  Schulsnack: "Brotbox",
  "Nach der Schule": "Brotbox",
  // Baby
  Babykost: "Babyfreundlich",
  Beikost: "Babyfreundlich",
  BLW: "Babyfreundlich",
  // Schnell
  "Schnelles Rezept": "Schnell",
  "Schnelles Gericht": "Schnell",
  "Schnelle Küche": "Schnell",
  "Schnelles Abendessen": "Schnell",
  Blitzrezept: "Schnell",
  "Unter 15 Minuten": "Schnell",
  "Unter 30 Minuten": "Schnell",
  Feierabendküche: "Schnell",
  Wochentag: "Schnell",
  // Schreibvarianten
  "Meal-Prep": "Meal Prep",
  Mealprep: "Meal Prep",
  OnePot: "One Pot",
  Einpfannengericht: "Ein-Pfannen-Gericht",
  "Low-Carb": "Low Carb",
  Lowcarb: "Low Carb",
  "High-Protein": "Proteinreich",
  Highprotein: "Proteinreich",
  Schawarma: "Shawarma",
  Cashews: "Cashew",
  Kartoffel: "Kartoffeln",
  Einfrieren: "Einfrierbar",
  "Italienisch inspiriert": "Italienisch",
  "Indisch inspiriert": "Indisch",
  "Sushi-inspiriert": "Sushi",
  Reisgerichte: "Reis",
  Veganer: "Vegan",
  "Vegane Küche": "Vegan",
  "Einfaches Rezept": "Einfach",
  // Ernährung
  Pflanzenbasiert: "Pflanzlich",
  "Ohne Industriezucker": "Ohne raffinierten Zucker",
  "Glutenarm möglich": "Glutenfrei möglich",
  // Ofen
  Backofen: "Ofengericht",
  Gebacken: "Ofengericht",
  Ofenzauberer: "Ofengericht",
  Überbacken: "Ofengericht",
  Ofengemüse: "Ofengericht",
  // Sonstiges
  Nudeln: "Pasta",
  Kokosmilch: "Kokos",
  Pikant: "Würzig",
  Fladen: "Fladenbrot",
  Alltagsgericht: "Alltagsküche",
  Traditional: "Traditionell",
};

/** Tags ohne System-Tags, für die Anzeige. */
export function visibleTags(tags: readonly string[] | undefined): string[] {
  return (tags ?? []).filter((t) => !isSystemTag(t));
}

// ─── Planung ──────────────────────────────────────────────────────────────────

export const FREEZABLE_VALUES = ["yes", "partial", "no"] as const;
export const KID_FRIENDLY_VALUES = ["yes", "adaptable", "no"] as const;

export const PROTEINS = [
  "tofu",
  "tempeh",
  "seitan",
  "huelsenfruechte",
  "ei",
  "milchprodukte",
  "haehnchen",
  "fleisch",
  "fisch",
  "planted",
  "fleischersatz", // übriger Fleischersatz: veganes Hack, Soja-Gyros, Vegi-Aufschnitt …
  "keins",
] as const;
export type RecipeProtein = (typeof PROTEINS)[number];

export const METHODS = ["ofen", "herd", "topf", "slowcooker", "ohne-kochen"] as const;
export type RecipeMethod = (typeof METHODS)[number];

// ─── Bewertung ────────────────────────────────────────────────────────────────

// okay = "geht so": sichtbar, aber nicht im Batch-Pool und nur selten vorgeschlagen.
export const RATING_STATUSES = ["untested", "favorite", "good", "okay", "never"] as const;
export type RatingStatus = (typeof RATING_STATUSES)[number];
