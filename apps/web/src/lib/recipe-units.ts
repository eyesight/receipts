/**
 * Kanonische Einheiten für Zutaten im Rezept-Frontmatter.
 * Gemeinsame Quelle für Normalisierungs-Skript und (spätere) Einkaufsliste.
 *
 * Ohne Abhängigkeit zu `astro:content`, damit das Modul aus tsx-Skripten
 * importiert werden kann.
 */

export const UNITS = [
  "g",
  "kg",
  "ml",
  "dl",
  "l",
  "TL",
  "EL",
  "Prise",
  "Stück",
  "Zehe",
  "Bund",
  "Zweig",
  "Stange",
  "Kopf",
  "Blatt",
  "Würfel",
  "Kapsel",
  "Handvoll",
  "Dose",
  "Block",
  "Packung",
  "Scheibe",
  "Schuss",
  "cm",
] as const;
export type Unit = (typeof UNITS)[number];

/**
 * Schreibweisen → kanonische Einheit. Schlüssel in Kleinbuchstaben.
 * Nur eindeutige Fälle (Synonym, Plural, Langform, offensichtlicher Tippfehler).
 */
export const UNIT_SYNONYMS: Record<string, Unit> = {
  // Gewicht / Volumen
  g: "g",
  gr: "g",
  gramm: "g",
  kg: "kg",
  kilogramm: "kg",
  ml: "ml",
  milliliter: "ml",
  dl: "dl",
  deziliter: "dl",
  l: "l",
  liter: "l",
  cm: "cm",
  zentimeter: "cm",
  // Löffel
  tl: "TL",
  teelöffel: "TL",
  teellöffel: "TL",
  teeölöffel: "TL",
  teelöfffel: "TL",
  el: "EL",
  esslöffel: "EL",
  löffel: "EL",
  esslöffeö: "EL",
  // Zähleinheiten
  prise: "Prise",
  prisen: "Prise",
  Messerspitze: "Prise",
  messerspitze: "Prise",
  msp: "Prise",
  "msp.": "Prise",
  stück: "Stück",
  stücke: "Stück",
  stk: "Stück",
  "stk.": "Stück",
  zehe: "Zehe",
  zehen: "Zehe",
  bund: "Bund",
  bündel: "Bund",
  zweig: "Zweig",
  zweige: "Zweig",
  stängel: "Zweig",
  blatt: "Blatt",
  blätter: "Blatt",
  würfel: "Würfel",
  kapsel: "Kapsel",
  kapseln: "Kapsel",
  kapslen: "Kapsel",
  stange: "Stange",
  stangen: "Stange",
  kopf: "Kopf",
  köpfe: "Kopf",
  handvoll: "Handvoll",
  dose: "Dose",
  dosen: "Dose",
  büchse: "Dose",
  büchsen: "Dose",
  block: "Block",
  blöcke: "Block",
  packung: "Packung",
  packungen: "Packung",
  pack: "Packung",
  "pck.": "Packung",
  pck: "Packung",
  päckchen: "Packung",
  scheibe: "Scheibe",
  scheiben: "Scheibe",
  schnitz: "Scheibe",
  schuss: "Schuss",
  spritzer: "Schuss",
};

// ─── Umrechnung ───────────────────────────────────────────────────────────────

/**
 * Einheiten, die umgerechnet werden: Menge × factor.
 * Zieleinheit `liquid` gilt, wenn der Zutatenname ein Wort aus LIQUID_WORDS
 * enthält, sonst `solid`. Schlüssel in Kleinbuchstaben.
 */
export const UNIT_CONVERSIONS: Record<string, { factor: number; liquid: Unit; solid: Unit }> = {
  tasse: { factor: 250, liquid: "ml", solid: "g" },
  tassen: { factor: 250, liquid: "ml", solid: "g" },
};

/**
 * Wortenden im Zutatennamen, die eine Flüssigkeit kennzeichnen (Kleinbuchstaben).
 * Geprüft wird das Wortende: „olivenöl“ endet auf „öl“ → Flüssigkeit.
 */
export const LIQUID_WORDS = [
  "wasser", "milch", "brühe", "bouillon", "fond", "öl", "sahne", "rahm",
  "saft", "essig", "wein", "sauce", "soße", "sosse", "sirup", "bier",
];

/** Umrechnung für eine Einheit, oder `undefined`, wenn keine definiert ist. */
export function unitConversion(
  unit: string | null | undefined,
  ingredientName: string,
): { factor: number; unit: Unit; basis: "liquid" | "solid" } | undefined {
  if (unit == null) return undefined;
  const c = UNIT_CONVERSIONS[unit.normalize("NFC").trim().toLocaleLowerCase("de")];
  if (!c) return undefined;
  // Nur der Kern vor Klammer/Komma; ein Wort zählt, wenn es auf ein Flüssigkeitswort
  // endet (Kompositum: „Kokosmilch“ ja, „Wassermelone“ nein).
  const head = ingredientName.normalize("NFC").toLocaleLowerCase("de").split(/[(,]/)[0];
  const words = head.split(/[\s-]+/).filter(Boolean);
  const liquid = words.some((word) => LIQUID_WORDS.some((w) => word.endsWith(w)));
  return { factor: c.factor, unit: liquid ? c.liquid : c.solid, basis: liquid ? "liquid" : "solid" };
}

/** Liefert die kanonische Einheit oder `undefined`, wenn unbekannt. */
export function canonicalUnit(unit: string | null | undefined): Unit | undefined {
  if (unit == null) return undefined;
  return UNIT_SYNONYMS[unit.normalize("NFC").trim().toLocaleLowerCase("de")];
}
