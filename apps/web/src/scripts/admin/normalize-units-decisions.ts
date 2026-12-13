/**
 * Einzelkorrekturen für Zutaten, die keine allgemeine Regel abdeckt.
 * Entschieden am 2026-12-13 (Review-Liste aus reports/units-2026-12-06-write.md).
 *
 * Treffer: Datei + exakter aktueller Zutatenname. `set` überschreibt Felder,
 * `null` entfernt ein Feld. Danach laufen die normalen Regeln (Synonyme …).
 * Bereits angewendete Korrekturen treffen nicht mehr und werden übersprungen.
 */
export interface IngredientFix {
  file: string;
  name: string;
  set: Partial<Record<"amount" | "unit" | "name" | "note", string | number | null>>;
  reason: string;
}

export const INGREDIENT_FIXES: IngredientFix[] = [
  {
    file: "vegi-bolognese.md",
    name: "Pfeffer, bzw. nach Geschmack",
    set: { unit: null },
    reason: "„Pfeffer Pfeffer“ doppelt",
  },
  {
    file: "ramen-tofu.md",
    name: "8.g Reisessig",
    set: { amount: 8, unit: "g", name: "Reisessig" },
    reason: "„8.g“ = 8 g",
  },
  {
    file: "vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md",
    name: "– 10 g+ getrocknete Shitake Pilze",
    set: { amount: 10, unit: "g", name: "getrocknete Shitake Pilze", note: "mindestens" },
    reason: "„10 g+“ = mindestens 10 g",
  },
  {
    file: "vegetarisches-vindaloo.md",
    name: "1x Planted Chicken",
    set: { amount: 1, unit: "Packung", name: "Planted Chicken" },
    reason: "„1x“ = 1 Packung",
  },
  { file: "egg-florentine.md", name: "Babyspinat", set: { unit: "g" }, reason: "Einheit g fehlte" },
  { file: "paitan-style-vegi-ramen-lemon-mediteranian.md", name: "Ramennudeln", set: { unit: "g" }, reason: "Einheit g fehlte" },
  { file: "tacos-mit-panierten-pilzen-oder-tofuschnitzeln-und-hot-sauce.md", name: "Maismehl", set: { unit: "g" }, reason: "Einheit g fehlte" },
  {
    file: "vegetarische-hacktatschli.md",
    name: "Erbsenprotein-Hack, (ca. 150 g, wenn rehydriert)",
    set: { unit: "g" },
    reason: "Einheit g fehlte",
  },
  {
    file: "bbq-sauce-chinesisch-inspiriert.md",
    name: "Brauner Zucker (oder 14 g Zucker + 2 g Ahornsirup)",
    set: { unit: "g", name: "Brauner Zucker", note: "oder Ahornsirup" },
    reason: "Brauner Zucker ODER Ahornsirup, kein Gemisch",
  },
  {
    file: "bbq-sauce.md",
    name: "Brauner Zucker (oder 12 g Zucker + 1 g Ahornsirup)",
    set: { unit: "g", name: "Brauner Zucker", note: "oder Ahornsirup" },
    reason: "Brauner Zucker ODER Ahornsirup, kein Gemisch",
  },
  {
    file: "chili-sin-carne.md",
    name: "dunkle Schokolade",
    set: { unit: "Stück" },
    reason: "„2 Tafeln“ = 2 Stück",
  },
  {
    file: "auberginen-curry.md",
    name: "Curryblätter, gemörsert",
    set: { unit: "Blatt", name: "Curry, gemörsert" },
    reason: "Curryblätter = Einheit Blatt",
  },
  {
    file: "gefullte-auberginenrollen-mit-curry-kokos-dal.md",
    name: "frische Curryblätter (nach Belieben)",
    set: { unit: "Blatt", name: "frischer Curry (nach Belieben)" },
    reason: "Curryblätter = Einheit Blatt",
  },
];

/**
 * Zutaten, die bewusst so bleiben, wie sie sind. Sie werden nicht verändert
 * und erscheinen nicht in der Review-Liste (nur als „bewusst belassen“ im Report).
 */
export interface IngredientKeep {
  file: string;
  name: string;
  reason: string;
}

export const INGREDIENT_KEEP: IngredientKeep[] = [
  {
    file: "arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md",
    name: "Wasser, zum benetzen/waschen der Hände",
    reason: "„Schale“ ist hier keine Einheit – stehen lassen",
  },
  { file: "susskartoffel-chill.md", name: "Koriander", reason: "„Büschel“ stehen lassen" },
];
