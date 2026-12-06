/**
 * Normalisiert das Frontmatter der Rezept-Markdown-Dateien:
 *   - Kategorien → feste deutsche Liste (CATEGORIES)
 *   - Tags: Gross-/Kleinschreibung vereinheitlichen, Duplikate und
 *     Kategorie-Tags entfernen. System-Tags bleiben unverändert.
 *   - Review-Liste: mehrdeutige/unpassende Kategorien, Synonym-Vorschläge,
 *     mögliche Duplikate (es wird nichts gelöscht oder zusammengeführt).
 *
 * Aufruf:
 *   pnpm admin:normalize            # Dry-Run (Default): schreibt nur den Report
 *   pnpm admin:normalize --write    # Änderungen in die .md-Dateien schreiben
 *
 * YAML wird mit `yaml` geparst. Geschrieben werden nur die Quellbereiche der
 * Knoten `category` und `tags` (Positionen liefert der Parser). Feldreihenfolge,
 * Formatierung aller übrigen Felder und der Markdown-Body bleiben byte-identisch.
 * Jede geänderte Datei wird vor dem Schreiben erneut geparst und geprüft.
 */
import { mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from "fs";
import { dirname, relative, resolve } from "path";
import { fileURLToPath } from "url";
import { isDeepStrictEqual } from "util";
import { isMap, isScalar, isSeq, parseDocument, type Document, type Pair } from "yaml";
import {
  AMBIGUOUS_LEGACY_CATEGORIES,
  CATEGORIES,
  LEGACY_CATEGORY_MAP,
  SYSTEM_TAGS,
  TAG_SYNONYMS,
  isSystemTag,
  type RecipeCategory,
} from "../../lib/recipe-taxonomy";
import { ALLOWED_CATEGORY_TAGS, CATEGORY_OVERRIDES, DUPLICATE_MERGES, KNOWN_DISTINCT, SYNONYM_THEMES_DECIDED } from "./normalize-decisions";

// ─── Pfade & Argumente ────────────────────────────────────────────────────────

const HERE = dirname(fileURLToPath(import.meta.url));
const CONTENT_DIR = resolve(HERE, "../../content/recipes");
const REPO_ROOT = resolve(HERE, "../../../../..");
const REPORT_DIR = resolve(REPO_ROOT, "reports");

const args = process.argv.slice(2);
const WRITE = args.includes("--write");
if (args.includes("--dry-run") && WRITE) {
  console.error("--dry-run und --write schliessen sich aus.");
  process.exit(1);
}

// ─── Regeln ───────────────────────────────────────────────────────────────────

/** Tags, die Mahlzeit/Kategorie beschreiben und immer entfernt werden. */
const ALWAYS_REMOVE_TAGS = ["Hauptgericht", "Abendessen", "Mittagessen", "Dinner", "Main Course", "Hauptspeise"];

/**
 * Tags, die einer Kategorie entsprechen. Sie werden nur entfernt, wenn sie
 * mit der Kategorie des Rezepts übereinstimmen (redundant). Sonst bleiben
 * sie stehen und landen in der Review-Liste.
 */
const CATEGORY_TAGS: Record<string, RecipeCategory> = {
  ...LEGACY_CATEGORY_MAP,
  ...Object.fromEntries(CATEGORIES.map((c) => [c, c])),
  Suppe: "Suppe & Eintopf",
  Eintopf: "Suppe & Eintopf",
  Salat: "Salat",
  Beilage: "Beilage",
  Snack: "Vorspeise & Snack",
  Vorspeise: "Vorspeise & Snack",
  Fingerfood: "Vorspeise & Snack",
  Sauce: "Sauce & Dip",
  Dip: "Sauce & Dip",
  Dessert: "Kuchen & Dessert",
  Kuchen: "Kuchen & Dessert",
  Frühstück: "Frühstück",
  Brot: "Brot & Gebäck",
};

/**
 * Stichwort-Heuristik auf den „Kopf“ des Titels (Teil vor „mit“, „an“, „–“ …).
 * Liefert nur einen Vorschlag für die Review-Liste, ändert nie etwas.
 * Reihenfolge ist relevant (erster Treffer gewinnt).
 */
const CATEGORY_HINTS: [RecipeCategory, RegExp][] = [
  ["Sauce & Dip", /(sauce|soße|sosse|pesto|ketchup|\bdip\b|chimichurri|hummus|aioli|aolio|mayo\b|dressing|b[eé]chamel|holl[ao]ndaise|chiliöl|chilicrisp|paste\b|creme\b|salsa\b|pickled)/],
  ["Suppe & Eintopf", /(suppe|eintopf|ramen$|\bpho\b|chupe)/],
  ["Salat", /(salat\b|panzanella|kisir)/],
  ["Backen", /(starter|pizzateig|\bteig$)/],
  ["Brot & Gebäck", /(brot\b|brötchen|baguette|\bnaan\b|\bpitas?\b|focaccia|\bzopf\b|ekmek|sauerteig)/],
  ["Hauptgericht", /(pasta|spaghett|nudeln|fusili|risotto|curry|dahl\b|\bdal\b|lasagne|bolognese|burger|\btacos?\b|\bwraps?\b|pizza\b|bowl\b|auflauf|gratin|pfanne|paella|schnitzel|shakshuka|stroganoff|orzo|\bchili\b|\bchill\b|falaf[ae]l|flammkuchen|empanadas|ribs|gnocchi|quiche|capuns|magronen|cordon bleu|vindaloo|tantanmen|lahmacun|shepard|albondigas|tonkatsu|udon|shawarma|schawarma|tofu|chicken|hähnchen|gefüllte)/],
  ["Kuchen & Dessert", /(kuchen|\beis\b|muffins?|zimtsterne|plätzchen|kekse|dessert|tiramisu|mousse)/],
  ["Frühstück", /(pancake|porridge|müsli|granola|frühstück|overnight|florentine|benedict)/],
  ["Beilage", /(kartoffelstock|püree|polenta|smileys|bratkartoffeln|pommes|rösti)/],
  ["Vorspeise & Snack", /(häppchen|haeppchen|snack|fingerfood|cracker|patatas bravas|tatar\b|crostini|bruschetta)/],
];

/** Kopf des Titels, auf den die Heuristik schaut. */
function titleHead(title: string): string {
  return title
    .normalize("NFC")
    .replace(/\\/g, "")
    .replace(/^famil[ie]*enmenu:\s*/i, "")
    .split(/\s+(?:mit|an|auf|aus|im|in|zu|meets)\s+|\s+[–-]\s+|\s*\(|,/i)[0]
    .trim()
    .toLowerCase();
}

function suggestCategory(title: string): RecipeCategory | undefined {
  const head = titleHead(title);
  if (/herzhaft/.test(head)) return "Hauptgericht";
  // Deutsches Kompositum: das letzte Wort bestimmt („Hähnchen-Pesto-Auflauf“ → Auflauf).
  const lastWord = head.split(/[\s\-]+/).filter(Boolean).pop() ?? "";
  const match = (s: string) => CATEGORY_HINTS.find(([, re]) => re.test(s))?.[0];
  return match(lastWord) ?? match(head);
}

/** Bekannte Synonym-Gruppen für Vorschläge. Entschiedene Zusammenführungen stehen in TAG_SYNONYMS. */
const SYNONYM_HINTS: { theme: string; tags: string[] }[] = [
  { theme: "Kinder & Familie", tags: ["Kinderrezept", "Kinderrezepte", "Kinderküche", "Kinder", "Kindergericht", "Kinderfreundlich", "Familienküche", "Familienrezept", "Familienrezepte", "Familienessen", "Familienfreundlich", "Gemüseverstecker", "Kleinkind", "Nach der Schule", "Schulsnack", "Brotbox"] },
  { theme: "Baby", tags: ["Babykost", "Beikost", "BLW", "Babyfreundlich"] },
  { theme: "Schnell", tags: ["Schnell", "Schnelles Rezept", "Schnelles Gericht", "Schnelle Küche", "Schnelles Abendessen", "Blitzrezept", "Unter 15 Minuten", "Unter 30 Minuten", "Feierabendküche", "Wochentag"] },
  { theme: "Alltag & Einfach", tags: ["Einfach", "Einfaches Rezept", "Alltagsküche", "Alltagsgericht", "Hausmannskost"] },
  { theme: "Vegan/pflanzlich", tags: ["Vegan", "Veganer", "Vegane Küche", "Pflanzlich", "Pflanzenbasiert"] },
  { theme: "Protein", tags: ["Proteinreich", "High-Protein", "Highprotein"] },
  { theme: "Zucker", tags: ["Zuckerfrei", "Zuckerfrei möglich", "Ohne Industriezucker", "Ohne raffinierten Zucker"] },
  { theme: "Gluten", tags: ["Glutenfrei", "Glutenfrei möglich", "Glutenarm möglich"] },
  { theme: "Low Carb", tags: ["Lowcarb", "Low-Carb"] },
  { theme: "Meal Prep", tags: ["Meal Prep", "Meal-Prep", "Mealprep"] },
  { theme: "Einfrieren (→ planning.freezable)", tags: ["Einfrieren", "Einfrierbar"] },
  { theme: "One Pot / eine Pfanne", tags: ["One Pot", "OnePot", "Ein-Pfannen-Gericht", "Einpfannengericht", "Pfannengericht"] },
  { theme: "Ofen (→ planning.method)", tags: ["Ofengericht", "Backofen", "Gebacken", "Ofenzauberer", "Überbacken", "Ofengemüse"] },
  { theme: "Pasta/Nudeln", tags: ["Pasta", "Nudeln"] },
  { theme: "Kartoffel", tags: ["Kartoffel", "Kartoffeln"] },
  { theme: "Reis", tags: ["Reis", "Reisgerichte"] },
  { theme: "Ei", tags: ["Ei", "Eier"] },
  { theme: "Kokos", tags: ["Kokos", "Kokosmilch"] },
  { theme: "Cashew", tags: ["Cashew", "Cashews"] },
  { theme: "Shawarma", tags: ["Shawarma", "Schawarma"] },
  { theme: "Herzhaft/würzig", tags: ["Herzhaft", "Pikant", "Würzig"] },
  { theme: "Italienisch", tags: ["Italienisch", "Italienisch inspiriert"] },
  { theme: "Indisch", tags: ["Indisch", "Indisch inspiriert"] },
  { theme: "Sushi", tags: ["Sushi", "Sushi-inspiriert"] },
  { theme: "Fladenbrot", tags: ["Fladenbrot", "Fladen", "Pfannenbrot"] },
  { theme: "Hefe", tags: ["Hefefrei", "Hefe", "Hefeteig"] },
  { theme: "Weihnachten", tags: ["Weihnachten", "Advent", "Plätzchen"] },
  { theme: "Englische Tags", tags: ["Traditional", "Comfort Food", "Streetfood"] },
];

// ─── Hilfen ───────────────────────────────────────────────────────────────────

const nfc = (s: string) => s.normalize("NFC");
const lc = (s: string) => nfc(s).toLocaleLowerCase("de");
const upperFirst = (s: string) => s.charAt(0).toLocaleUpperCase("de") + s.slice(1);
/** Schreibweisen-Schlüssel: ignoriert Gross/klein, Leerzeichen, Bindestriche. */
const compactKey = (s: string) => lc(s).replace(/[\s\-_]+/g, "");

interface RecipeFile {
  file: string;
  path: string;
  source: string;
  fmStart: number; // Offset des YAML-Textes in `source`
  fm: string;
  body: string;
  doc: Document.Parsed;
  data: Record<string, any>;
}

function loadRecipe(file: string): RecipeFile {
  const path = resolve(CONTENT_DIR, file);
  const source = readFileSync(path, "utf-8");
  // Nur das Frontmatter-Fence suchen, kein Parsen von YAML per Regex.
  if (!source.startsWith("---\n")) throw new Error(`${file}: kein Frontmatter`);
  const end = source.indexOf("\n---", 3);
  if (end < 0) throw new Error(`${file}: Frontmatter nicht geschlossen`);
  const fm = source.slice(4, end + 1);
  const doc = parseDocument(fm);
  if (doc.errors.length) throw new Error(`${file}: ${doc.errors[0].message}`);
  return { file, path, source, fmStart: 4, fm, body: source.slice(end + 1), doc, data: doc.toJS() ?? {} };
}

function findPair(doc: Document.Parsed, key: string): Pair | undefined {
  if (!isMap(doc.contents)) return undefined;
  return doc.contents.items.find((p) => isScalar(p.key) && p.key.value === key) as Pair | undefined;
}

const yamlString = (s: string) => JSON.stringify(s); // JSON-Strings sind gültige YAML-Double-Quoted-Scalars

/**
 * Ersetzt in `fm` die Quellbereiche von `category` und `tags`.
 * Alles andere bleibt Zeichen für Zeichen erhalten.
 */
function patchFrontmatter(r: RecipeFile, category: string | undefined, tags: string[]): string {
  const edits: { from: number; to: number; text: string }[] = [];

  const catPair = findPair(r.doc, "category");
  if (category !== undefined && category !== r.data.category) {
    if (!catPair || !isScalar(catPair.value) || !catPair.value.range) {
      throw new Error(`${r.file}: category-Knoten nicht gefunden`);
    }
    const [from, to] = catPair.value.range;
    edits.push({ from, to, text: yamlString(category) });
  }

  if (!isDeepStrictEqual(tags, r.data.tags ?? [])) {
    const tagPair = findPair(r.doc, "tags");
    if (!tagPair || !isScalar(tagPair.key) || !tagPair.key.range) {
      throw new Error(`${r.file}: tags-Knoten nicht gefunden`);
    }
    const from = tagPair.key.range[0];
    const value = tagPair.value;
    let to: number;
    if (isSeq(value) && value.range) to = value.range[1];
    else if (isScalar(value) && value.range) to = value.range[1]; // z. B. "tags: ~"
    else to = tagPair.key.range[2];
    // Ende auf das Zeilenende vor dem nächsten Schlüssel zurücksetzen.
    while (to > from && /\s/.test(r.fm[to - 1])) to--;
    const text = tags.length ? `tags:\n${tags.map((t) => `  - ${yamlString(t)}`).join("\n")}` : "tags: []";
    edits.push({ from, to, text });
  }

  let out = r.fm;
  for (const e of edits.sort((a, b) => b.from - a.from)) {
    out = out.slice(0, e.from) + e.text + out.slice(e.to);
  }
  return out;
}

// ─── Laden ────────────────────────────────────────────────────────────────────

const files = readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md")).sort();
const recipes = files.map(loadRecipe);
console.log(`${recipes.length} Rezepte geladen (${WRITE ? "WRITE" : "DRY-RUN"})`);

// Duplikat-Zusammenführungen: bereits gelöschte `remove`-Dateien sind erledigt.
const merges = DUPLICATE_MERGES.filter((m) => files.includes(m.remove));
const removeSet = new Set(merges.map((m) => m.remove));
const mergeSource = new Map(merges.map((m) => [m.keep, recipes.find((r) => r.file === m.remove)!]));
const active = recipes.filter((r) => !removeSet.has(r.file));
const removedFiles = new Set(DUPLICATE_MERGES.map((m) => m.remove));

for (const f of Object.keys(CATEGORY_OVERRIDES)) {
  if (!files.includes(f) && !removedFiles.has(f)) console.warn(`⚠️  Override für unbekannte Datei: ${f}`);
}
for (const m of DUPLICATE_MERGES) {
  if (!files.includes(m.keep)) {
    console.error(`⚠️  Duplikat-Merge: Ziel ${m.keep} existiert nicht – ${m.remove} wird nicht gelöscht`);
    removeSet.delete(m.remove);
  }
}
const knownDistinct = new Set(KNOWN_DISTINCT.map(([a, b]) => [a, b].sort().join("|")));

const synonymMap = new Map(Object.entries(TAG_SYNONYMS).map(([k, v]) => [lc(k), v]));

// ─── Kanonische Tag-Schreibweise (über alle Rezepte) ──────────────────────────

const tagVariants = new Map<string, Map<string, number>>(); // lc → Variante → Anzahl
for (const r of recipes) {
  for (const t of (r.data.tags ?? []) as string[]) {
    if (isSystemTag(t)) continue;
    const key = lc(t.trim());
    const v = nfc(t.trim());
    const m = tagVariants.get(key) ?? new Map();
    m.set(v, (m.get(v) ?? 0) + 1);
    tagVariants.set(key, m);
  }
}
const canonicalTag = new Map<string, string>(); // lc → kanonisch
for (const [key, variants] of tagVariants) {
  const sorted = [...variants.entries()].sort((a, b) => b[1] - a[1]);
  const capitalised = sorted.find(([v]) => v.charAt(0) === v.charAt(0).toLocaleUpperCase("de"));
  canonicalTag.set(key, capitalised ? capitalised[0] : upperFirst(sorted[0][0]));
}
const canon = (t: string) => (isSystemTag(t) ? t : canonicalTag.get(lc(t.trim())) ?? upperFirst(nfc(t.trim())));

// ─── Pro Rezept ───────────────────────────────────────────────────────────────

interface Change {
  file: string;
  title: string;
  categoryFrom?: string;
  categoryTo?: string;
  tagsRenamed: [string, string][];
  tagsDeduped: string[];
  tagsSynonym: [string, string][];
  tagsMerged: string[];
  mergedFrom?: string;
  tagsRemoved: string[];
  tagsAdded: string[];
  newTags: string[];
  newCategory?: string;
}

interface CategoryReview {
  file: string;
  title: string;
  current: string;
  mapped?: string;
  suggestion?: string;
  reason: string;
}

const changes: Change[] = [];
const ambiguousCategories: CategoryReview[] = [];
const overridden: CategoryReview[] = [];
const categoryMismatches: CategoryReview[] = [];
const unknownCategories: CategoryReview[] = [];
const keptCategoryTags: { file: string; title: string; tag: string; category?: string }[] = [];

const PASTA_RE = /(pasta|nudel|magronen|makkaroni|macaroni|maccheroni|spaghett|hörnli|penne|fusill?i|orzo|kritharaki|tagliatelle)/i;
const KARTOFFEL_RE = /kartoffel/i;

for (const r of active) {
  const title: string = r.data.title;
  const oldCategory: string | undefined = r.data.category ?? undefined;
  let newCategory: string | undefined = oldCategory;

  // Kategorie
  const override = CATEGORY_OVERRIDES[r.file];
  if (override) {
    newCategory = override.category;
    overridden.push({ file: r.file, title, current: oldCategory ?? "(leer)", mapped: override.category, reason: override.note ?? "" });
  } else if (oldCategory) {
    if ((AMBIGUOUS_LEGACY_CATEGORIES as readonly string[]).includes(oldCategory)) {
      ambiguousCategories.push({
        file: r.file,
        title,
        current: oldCategory,
        suggestion: suggestCategory(title),
        reason: `„${oldCategory}“ ist mehrdeutig (Brot & Gebäck oder Kuchen & Dessert?)`,
      });
    } else if (LEGACY_CATEGORY_MAP[oldCategory]) {
      newCategory = LEGACY_CATEGORY_MAP[oldCategory];
    } else if (!(CATEGORIES as readonly string[]).includes(oldCategory)) {
      unknownCategories.push({ file: r.file, title, current: oldCategory, reason: "Unbekannter Kategoriewert, kein Mapping" });
    }
  } else {
    unknownCategories.push({ file: r.file, title, current: "(leer)", reason: "Keine Kategorie gesetzt" });
  }

  // Plausibilität: passt die (neue) Kategorie zum Titel?
  const mappedOk = newCategory && (CATEGORIES as readonly string[]).includes(newCategory);
  if (mappedOk && !override) {
    const suggestion = suggestCategory(title);
    if (suggestion && suggestion !== newCategory) {
      categoryMismatches.push({
        file: r.file,
        title,
        current: oldCategory!,
        mapped: newCategory,
        suggestion,
        reason: "Titel deutet auf andere Kategorie hin",
      });
    } else if (newCategory === "Sauce & Dip" && !suggestion) {
      categoryMismatches.push({
        file: r.file,
        title,
        current: oldCategory!,
        mapped: newCategory,
        reason: "Titel klingt nicht nach Sauce/Dip",
      });
    }
  }

  // Tags
  const oldTags: string[] = (r.data.tags ?? []).map(String);
  const change: Change = {
    file: r.file,
    title,
    tagsRenamed: [],
    tagsDeduped: [],
    tagsSynonym: [],
    tagsMerged: [],
    tagsRemoved: [],
    tagsAdded: [],
    newTags: [],
  };
  const seen = new Set<string>();
  const newTags: string[] = [];
  const mergeFrom = mergeSource.get(r.file);
  const extraTags: string[] = mergeFrom ? (mergeFrom.data.tags ?? []).map(String) : [];
  if (mergeFrom) change.mergedFrom = mergeFrom.file;
  const allTags = [...oldTags.map((t) => ({ t, extra: false })), ...extraTags.map((t) => ({ t, extra: true }))];
  for (const { t, extra } of allTags) {
    let c = canon(t);
    if (c !== t && !extra) change.tagsRenamed.push([t, c]);
    const syn = isSystemTag(c) ? undefined : synonymMap.get(lc(c));
    if (syn && syn !== c) {
      if (!extra) change.tagsSynonym.push([c, syn]);
      c = syn;
    }
    const key = isSystemTag(c) ? `\u0000${c}` : lc(c);
    if (seen.has(key)) {
      if (!extra) change.tagsDeduped.push(t);
      continue;
    }
    seen.add(key);
    if (!isSystemTag(c)) {
      if (ALWAYS_REMOVE_TAGS.some((x) => lc(x) === lc(c))) {
        if (!extra) change.tagsRemoved.push(c);
        continue;
      }
      const catEntry = Object.entries(CATEGORY_TAGS).find(([k]) => lc(k) === lc(c));
      if (catEntry) {
        if (catEntry[1] === newCategory) {
          if (!extra) change.tagsRemoved.push(c);
          continue;
        }
        const decided = [...(override?.addTags ?? []), ...ALLOWED_CATEGORY_TAGS];
        if (!decided.some((x) => lc(x) === lc(c))) {
          keptCategoryTags.push({ file: r.file, title, tag: c, category: newCategory });
        }
      } else if (
        (AMBIGUOUS_LEGACY_CATEGORIES as readonly string[]).some((x) => lc(x) === lc(c)) &&
        !ALLOWED_CATEGORY_TAGS.some((x) => lc(x) === lc(c))
      ) {
        keptCategoryTags.push({ file: r.file, title, tag: c, category: newCategory });
      }
    }
    if (extra) change.tagsMerged.push(c);
    newTags.push(c);
  }

  // Pasta & Kartoffeln → Tag ergänzen
  if (oldCategory === "Pasta & Kartoffeln") {
    const haystack = [title, ...(r.data.ingredients ?? []).map((i: any) => i?.name ?? "")].join(" ");
    const want = [PASTA_RE.test(haystack) && "Pasta", KARTOFFEL_RE.test(haystack) && "Kartoffeln"].filter(Boolean) as string[];
    for (const w of want) {
      if (!newTags.some((t) => lc(t) === lc(w))) {
        newTags.push(w);
        change.tagsAdded.push(w);
      }
    }
  }

  for (const w of override?.addTags ?? []) {
    if (!newTags.some((t) => lc(t) === lc(w))) {
      newTags.push(w);
      change.tagsAdded.push(w);
    }
  }

  if (newCategory !== oldCategory) {
    change.categoryFrom = oldCategory;
    change.categoryTo = newCategory;
  }
  change.newTags = newTags;
  change.newCategory = newCategory;
  if (change.categoryTo || !isDeepStrictEqual(newTags, oldTags)) changes.push(change);
}

// ─── Synonym-Vorschläge ───────────────────────────────────────────────────────

const tagCounts = new Map<string, number>();
for (const r of active) {
  const tags: string[] = changes.find((c) => c.file === r.file)?.newTags ?? r.data.tags ?? [];
  for (const t of tags) if (!isSystemTag(t)) tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1);
}
const tagExists = (t: string) => [...tagCounts.keys()].find((k) => lc(k) === lc(t));

const synonymGroups: { theme: string; tags: [string, number][] }[] = [];
const coveredBySynonymHint = new Set<string>();
for (const h of SYNONYM_HINTS.filter((h) => !SYNONYM_THEMES_DECIDED.includes(h.theme))) {
  const present = h.tags.map(tagExists).filter((t): t is string => !!t);
  const unique = [...new Set(present)];
  if (unique.length >= 2) {
    synonymGroups.push({ theme: h.theme, tags: unique.map((t) => [t, tagCounts.get(t)!]) });
    unique.forEach((t) => coveredBySynonymHint.add(t));
  }
}
// Automatisch: gleiche Schreibweise ohne Leerzeichen/Bindestrich bzw. Singular/Plural
const autoBuckets = new Map<string, string[]>();
for (const t of tagCounts.keys()) {
  const k = compactKey(t).replace(/(en|n|s|e)$/, "");
  autoBuckets.set(k, [...(autoBuckets.get(k) ?? []), t]);
}
for (const [, ts] of autoBuckets) {
  if (ts.length >= 2 && !ts.every((t) => coveredBySynonymHint.has(t))) {
    synonymGroups.push({ theme: "Schreibvariante (automatisch erkannt)", tags: ts.map((t) => [t, tagCounts.get(t)!]) });
  }
}

// ─── Duplikate ────────────────────────────────────────────────────────────────

const STOP = new Set(["mit", "und", "oder", "der", "die", "das", "den", "dem", "ein", "eine", "einem", "einer", "von", "aus", "auf", "für", "fur", "zum", "zur", "nach", "frisch", "frische", "frischer", "frischem", "gehackt", "fein", "grob", "etwas", "geschnitten", "gewürfelt", "optional", "selbstgemacht", "selbst", "gemacht", "style", "vegetarische", "vegetarisch", "vegetarischer", "vegetarisches", "vegane", "veganer", "vegan"]);
/** Grobes Stemming für Flexionsendungen („gerösteter“ → „geröstet“, „ganzen“ → „ganz“). */
const stem = (w: string) => (w.length > 5 ? w.replace(/(er|en|es|em|e|n|s)$/, "") : w);
const tokens = (s: string) =>
  new Set(
    lc(s.replace(/\\/g, ""))
      .normalize("NFC")
      .split(/[^a-zäöüßéèà]+/)
      .filter((w) => w.length >= 3 && !STOP.has(w))
      .map(stem),
  );
const jaccard = (a: Set<string>, b: Set<string>) => {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
};
const ingredientTokens = (r: RecipeFile) => {
  const s = new Set<string>();
  for (const i of r.data.ingredients ?? []) for (const t of tokens(String(i?.name ?? ""))) s.add(t);
  return s;
};
const normTitle = (t: string) => [...tokens(t)].sort().join(" ");

interface DupPair {
  a: RecipeFile;
  b: RecipeFile;
  reason: string;
  titleSim: number;
  ingSim: number;
  stepSim: number;
}
const dupPairs: DupPair[] = [];
const ingSets = new Map(recipes.map((r) => [r.file, ingredientTokens(r)]));
const stepSets = new Map(
  recipes.map((r) => [r.file, tokens((r.data.steps ?? []).map((s: any) => String(s?.text ?? "")).join(" "))]),
);
const titleSets = new Map(recipes.map((r) => [r.file, tokens(r.data.title)]));
let knownDistinctSkipped = 0;
for (let i = 0; i < active.length; i++) {
  for (let j = i + 1; j < active.length; j++) {
    const a = active[i];
    const b = active[j];
    if (knownDistinct.has([a.file, b.file].sort().join("|"))) {
      knownDistinctSkipped++;
      continue;
    }
    const sameTitle = lc(a.data.title.trim()) === lc(b.data.title.trim());
    const sameTitleTokens = normTitle(a.data.title) === normTitle(b.data.title) && normTitle(a.data.title) !== "";
    const titleSim = jaccard(titleSets.get(a.file)!, titleSets.get(b.file)!);
    const ingSim = jaccard(ingSets.get(a.file)!, ingSets.get(b.file)!);
    const stepSim = jaccard(stepSets.get(a.file)!, stepSets.get(b.file)!);
    let reason = "";
    if (sameTitle) reason = "Gleicher Titel";
    else if (sameTitleTokens) reason = "Gleicher Titel (andere Wortstellung/Schreibweise)";
    else if (ingSim >= 0.6) reason = "Sehr ähnliche Zutaten";
    else if (stepSim >= 0.6 && ingSim >= 0.3) reason = "Sehr ähnliche Zubereitung";
    else if (titleSim >= 0.5 && ingSim >= 0.35) reason = "Ähnlicher Titel und ähnliche Zutaten";
    else if (titleSim >= 0.4 && (ingSim >= 0.3 || stepSim >= 0.3)) reason = "Ähnlicher Titel, teils ähnlicher Inhalt";
    if (reason) dupPairs.push({ a, b, reason, titleSim, ingSim, stepSim });
  }
}
const dupOrder = ["Gleicher Titel", "Gleicher Titel (andere Wortstellung/Schreibweise)", "Sehr ähnliche Zutaten", "Sehr ähnliche Zubereitung", "Ähnlicher Titel und ähnliche Zutaten", "Ähnlicher Titel, teils ähnlicher Inhalt"];
dupPairs.sort((x, y) => dupOrder.indexOf(x.reason) - dupOrder.indexOf(y.reason) || y.ingSim - x.ingSim);

function describeDiff(a: RecipeFile, b: RecipeFile): string[] {
  const out: string[] = [];
  const fmt = (v: unknown) => {
    if (v === undefined || v === null || v === "") return "–";
    if (v instanceof Date) return v.toISOString().slice(0, 10);
    if (Array.isArray(v)) return v.length ? v.join(", ") : "–";
    const s = String(v);
    return s.length > 70 ? s.slice(0, 67) + "…" : s;
  };
  for (const k of ["title", "description", "category", "tags", "servings", "prepTime", "cookTime", "difficulty", "image", "createdAt", "updatedAt"]) {
    const va = a.data[k];
    const vb = b.data[k];
    if (!isDeepStrictEqual(va, vb)) out.push(`| ${k} | ${fmt(va).replace(/\|/g, "\\|")} | ${fmt(vb).replace(/\|/g, "\\|")} |`);
  }
  const ia: string[] = (a.data.ingredients ?? []).map((i: any) => String(i?.name ?? "").trim());
  const ib: string[] = (b.data.ingredients ?? []).map((i: any) => String(i?.name ?? "").trim());
  const ingKey = (i: any) => JSON.stringify([i?.name, i?.amount, i?.unit, i?.note, i?.group]);
  const sameIng = isDeepStrictEqual((a.data.ingredients ?? []).map(ingKey), (b.data.ingredients ?? []).map(ingKey));
  out.push(`| Zutaten | ${ia.length} | ${ib.length}${sameIng ? " (identisch)" : ""} |`);
  const sa: string[] = (a.data.steps ?? []).map((s: any) => String(s?.text ?? "").trim());
  const sb: string[] = (b.data.steps ?? []).map((s: any) => String(s?.text ?? "").trim());
  out.push(`| Schritte | ${sa.length} | ${sb.length}${isDeepStrictEqual(sa, sb) ? " (identisch)" : ""} |`);
  out.push(`| Bilder (images) | ${(a.data.images ?? []).length} | ${(b.data.images ?? []).length} |`);
  out.push(`| Body (Zeichen) | ${a.body.replace(/^\n?---\n?/, "").trim().length} | ${b.body.replace(/^\n?---\n?/, "").trim().length} |`);
  if (!sameIng) {
    const la = new Set(ia.map(lc));
    const lb = new Set(ib.map(lc));
    const onlyA = ia.filter((x) => !lb.has(lc(x)));
    const onlyB = ib.filter((x) => !la.has(lc(x)));
    const cut = (xs: string[]) => (xs.length > 8 ? [...xs.slice(0, 8), `… (+${xs.length - 8})`] : xs).join("; ") || "–";
    out.push(`| Zutaten nur hier | ${cut(onlyA).replace(/\|/g, "\\|")} | ${cut(onlyB).replace(/\|/g, "\\|")} |`);
  }
  return out;
}

// ─── Schreiben (nur mit --write) ──────────────────────────────────────────────

const writeErrors: string[] = [];
let written = 0;
for (const c of changes) {
  const r = recipes.find((x) => x.file === c.file)!;
  const newFm = patchFrontmatter(r, c.newCategory, c.newTags);
  const newSource = r.source.slice(0, r.fmStart) + newFm + r.body;

  // Sicherheitsprüfung: neu parsen und gegen Erwartung vergleichen
  const check = parseDocument(newFm);
  const expected = { ...r.data, category: c.newCategory, tags: c.newTags };
  if (r.data.category === undefined && c.newCategory === undefined) delete expected.category;
  if (check.errors.length || !isDeepStrictEqual(check.toJS(), expected)) {
    writeErrors.push(`${c.file}: Prüfung nach dem Patchen fehlgeschlagen${check.errors[0] ? ` (${check.errors[0].message})` : ""}`);
    continue;
  }
  if (!newSource.endsWith(r.body)) {
    writeErrors.push(`${c.file}: Body wäre verändert worden`);
    continue;
  }
  if (WRITE) {
    writeFileSync(r.path, newSource, "utf-8");
    written++;
  }
}

let deleted = 0;
for (const m of merges) {
  if (!removeSet.has(m.remove)) continue;
  if (writeErrors.some((e) => e.startsWith(m.keep))) {
    writeErrors.push(`${m.remove}: nicht gelöscht, weil ${m.keep} nicht geschrieben werden konnte`);
    continue;
  }
  if (WRITE) {
    unlinkSync(resolve(CONTENT_DIR, m.remove));
    deleted++;
  }
}

// ─── Report ───────────────────────────────────────────────────────────────────

const today = new Date().toLocaleDateString("sv-SE"); // lokales Datum, YYYY-MM-DD
const L: string[] = [];
const link = (f: string) => `[${f}](${relative(REPORT_DIR, resolve(CONTENT_DIR, f))})`;
const esc = (s: string) => s.replace(/\|/g, "\\|").replace(/\\(?!\|)/g, "");

const catChanges = changes.filter((c) => c.categoryTo);
const tagChanges = changes.filter((c) => !isDeepStrictEqual(c.newTags, recipes.find((r) => r.file === c.file)!.data.tags ?? []));
const sum = (f: (c: Change) => number) => changes.reduce((n, c) => n + f(c), 0);

L.push(`# Rezept-Normalisierung – ${today}`);
L.push("");
L.push(`Modus: **${WRITE ? "WRITE (Änderungen geschrieben)" : "DRY-RUN (nichts geschrieben)"}**  `);
L.push(`Skript: \`apps/web/src/scripts/admin/normalize-recipes.ts\``);
L.push("");
L.push("## Zusammenfassung");
L.push("");
L.push("| | Anzahl |");
L.push("|---|---:|");
L.push(`| Rezepte gesamt | ${active.length}${removeSet.size ? ` (vorher ${recipes.length})` : ""} |`);
L.push(`| Dateien mit Änderungen | ${changes.length} |`);
L.push(`| davon Kategorie geändert | ${catChanges.length} |`);
L.push(`| davon Tags geändert | ${tagChanges.length} |`);
L.push(`| Tags umgeschrieben (Gross/klein) | ${sum((c) => c.tagsRenamed.length)} |`);
L.push(`| Tag-Duplikate entfernt | ${sum((c) => c.tagsDeduped.length)} |`);
L.push(`| Tags per Synonym zusammengeführt | ${sum((c) => c.tagsSynonym.length)} |`);
L.push(`| Kategorie-Tags entfernt | ${sum((c) => c.tagsRemoved.length)} |`);
L.push(`| Tags ergänzt | ${sum((c) => c.tagsAdded.length)} |`);
L.push(`| Kategorie manuell festgelegt | ${overridden.length} |`);
L.push(`| Duplikate zusammengeführt (Datei ${WRITE ? "gelöscht" : "wird gelöscht"}) | ${[...removeSet].length} |`);
L.push(`| Review: mehrdeutige Kategorien | ${ambiguousCategories.length} |`);
L.push(`| Review: unbekannte/fehlende Kategorien | ${unknownCategories.length} |`);
L.push(`| Review: Kategorie passt evtl. nicht zum Inhalt | ${categoryMismatches.length} |`);
L.push(`| Review: Kategorie-Tags behalten (weichen von Kategorie ab) | ${keptCategoryTags.length} |`);
L.push(`| Review: Synonym-Gruppen | ${synonymGroups.length} |`);
L.push(`| Review: mögliche Duplikat-Paare | ${dupPairs.length} (${knownDistinctSkipped} bekannte Varianten ausgeblendet) |`);
if (writeErrors.length) L.push(`| ⚠️ Fehler bei Patch-Prüfung | ${writeErrors.length} |`);
if (WRITE) L.push(`| Dateien geschrieben | ${written} |`);
if (WRITE) L.push(`| Dateien gelöscht | ${deleted} |`);
L.push("");

L.push("### Kategorie-Verteilung danach");
L.push("");
const dist = new Map<string, number>();
for (const r of active) {
  const c = changes.find((x) => x.file === r.file)?.newCategory ?? r.data.category ?? "(leer)";
  dist.set(c, (dist.get(c) ?? 0) + 1);
}
L.push("| Kategorie | Rezepte |");
L.push("|---|---:|");
for (const [c, n] of [...dist.entries()].sort((a, b) => b[1] - a[1])) {
  L.push(`| ${(CATEGORIES as readonly string[]).includes(c) ? c : `⚠️ ${c} (nicht gemappt)`} | ${n} |`);
}
L.push("");
L.push(`System-Tags (\`${SYSTEM_TAGS.join("`, `")}\`) bleiben unverändert und werden in der UI ausgeblendet.`);
L.push("");

if (writeErrors.length) {
  L.push("## ⚠️ Fehler");
  L.push("");
  writeErrors.forEach((e) => L.push(`- ${e}`));
  L.push("");
}

L.push("## Review-Liste");
L.push("");
L.push("Hier wird nichts automatisch geändert. Bitte entscheiden.");
L.push("");

L.push("### 0. Manuell festgelegt (CATEGORY_OVERRIDES)");
L.push("");
if (overridden.length) {
  L.push("| Datei | Titel | Alt | Neu | Notiz |");
  L.push("|---|---|---|---|---|");
  overridden.forEach((x) => L.push(`| ${link(x.file)} | ${esc(x.title)} | ${x.current} | ${x.mapped} | ${x.reason} |`));
} else L.push("Keine.");
L.push("");

L.push("### 1. Mehrdeutige Kategorien (nicht gemappt)");
L.push("");
if (ambiguousCategories.length) {
  L.push("| Datei | Titel | Aktuell | Vorschlag |");
  L.push("|---|---|---|---|");
  ambiguousCategories.forEach((x) => L.push(`| ${link(x.file)} | ${esc(x.title)} | ${x.current} | ${x.suggestion ?? "?"} |`));
} else L.push("Keine.");
L.push("");

if (unknownCategories.length) {
  L.push("### 1b. Unbekannte oder fehlende Kategorien");
  L.push("");
  L.push("| Datei | Titel | Aktuell | Grund |");
  L.push("|---|---|---|---|");
  unknownCategories.forEach((x) => L.push(`| ${link(x.file)} | ${esc(x.title)} | ${x.current} | ${x.reason} |`));
  L.push("");
}

L.push("### 2. Kategorie passt evtl. nicht zum Inhalt");
L.push("");
L.push("Heuristik auf den Titel-Kopf (Teil vor „mit“, „an“, „–“ …). Das Mapping wird trotzdem angewendet; der Vorschlag ist nur ein Hinweis.");
L.push("");
if (categoryMismatches.length) {
  L.push("| Datei | Titel | Alt | Nach Mapping | Vorschlag | Hinweis |");
  L.push("|---|---|---|---|---|---|");
  categoryMismatches
    .sort((a, b) => (a.mapped ?? "").localeCompare(b.mapped ?? "") || a.title.localeCompare(b.title))
    .forEach((x) => L.push(`| ${link(x.file)} | ${esc(x.title)} | ${x.current} | ${x.mapped} | **${x.suggestion ?? "?"}** | ${x.reason} |`));
} else L.push("Keine.");
L.push("");

L.push("### 3. Kategorie-Tags, die behalten wurden");
L.push("");
L.push("Diese Tags entsprechen einer Kategorie, aber nicht der des Rezepts. Sie wurden nicht entfernt, weil sie evtl. Information tragen (z. B. „Frühstück“ bei einem Kuchen). Tags, die mit der eigenen Kategorie übereinstimmen, wurden entfernt.");
L.push("");
if (keptCategoryTags.length) {
  L.push("| Datei | Titel | Tag | Kategorie |");
  L.push("|---|---|---|---|");
  keptCategoryTags.forEach((x) => L.push(`| ${link(x.file)} | ${esc(x.title)} | ${x.tag} | ${x.category ?? "–"} |`));
} else L.push("Keine.");
L.push("");

L.push("### 4. Synonym-Vorschläge für Tags");
L.push("");
L.push("Noch nicht entschieden. Zahl = Anzahl Rezepte nach der Normalisierung. Entschiedene Themen (SYNONYM_THEMES_DECIDED) sind ausgeblendet.");
L.push("");
L.push("| Thema | Tags |");
L.push("|---|---|");
synonymGroups.forEach((g) => L.push(`| ${g.theme} | ${g.tags.map(([t, n]) => `${t} (${n})`).join(", ")} |`));
L.push("");

L.push("### Duplikate: Zusammenführung (DUPLICATE_MERGES)");
L.push("");
if (removeSet.size) {
  L.push("| Behalten | Löschen | Übernommene Tags |");
  L.push("|---|---|---|");
  for (const m of merges.filter((m) => removeSet.has(m.remove))) {
    const c = changes.find((x) => x.file === m.keep);
    L.push(`| ${link(m.keep)} | ${m.remove} | ${c?.tagsMerged.join(", ") || "–"} |`);
  }
} else L.push("Keine offenen Zusammenführungen.");
L.push("");

L.push("### 5. Mögliche Duplikate");
L.push("");
L.push(`Nur Hinweise, nichts wird gelöscht. Ähnlichkeit = Jaccard-Index über Wörter aus Titel, Zutatennamen bzw. Schritt-Texten (0–1). Paare aus KNOWN_DISTINCT sind ausgeblendet.`);
L.push("");
if (!dupPairs.length) L.push("Keine neuen Kandidaten.");
for (const d of dupPairs) {
  L.push(`#### ${esc(d.a.data.title)} ↔ ${esc(d.b.data.title)}`);
  L.push("");
  L.push(`${d.reason} · Titel ${d.titleSim.toFixed(2)} · Zutaten ${d.ingSim.toFixed(2)} · Schritte ${d.stepSim.toFixed(2)}`);
  L.push("");
  L.push(`| | ${link(d.a.file)} | ${link(d.b.file)} |`);
  L.push("|---|---|---|");
  L.push(...describeDiff(d.a, d.b));
  L.push("");
}

L.push("## Änderungen pro Datei");
L.push("");
for (const c of changes) {
  L.push(`#### ${link(c.file)} – ${esc(c.title)}`);
  L.push("");
  if (c.categoryTo) L.push(`- Kategorie: \`${c.categoryFrom}\` → \`${c.categoryTo}\``);
  if (c.tagsRenamed.length) L.push(`- Schreibweise: ${c.tagsRenamed.map(([a, b]) => `\`${a}\` → \`${b}\``).join(", ")}`);
  if (c.tagsDeduped.length) L.push(`- Duplikat entfernt: ${c.tagsDeduped.map((t) => `\`${t}\``).join(", ")}`);
  if (c.tagsSynonym.length) L.push(`- Synonym: ${c.tagsSynonym.map(([a, b]) => `\`${a}\` → \`${b}\``).join(", ")}`);
  if (c.mergedFrom) L.push(`- Zusammengeführt mit \`${c.mergedFrom}\`${c.tagsMerged.length ? `, Tags übernommen: ${c.tagsMerged.map((t) => `\`${t}\``).join(", ")}` : ""}`);
  if (c.tagsRemoved.length) L.push(`- Kategorie-Tag entfernt: ${c.tagsRemoved.map((t) => `\`${t}\``).join(", ")}`);
  if (c.tagsAdded.length) L.push(`- Tag ergänzt: ${c.tagsAdded.map((t) => `\`${t}\``).join(", ")}`);
  const oldTags = recipes.find((r) => r.file === c.file)!.data.tags ?? [];
  if (!isDeepStrictEqual(c.newTags, oldTags)) L.push(`- Tags danach: ${c.newTags.map((t) => `\`${t}\``).join(", ") || "–"}`);
  L.push("");
}

mkdirSync(REPORT_DIR, { recursive: true });
const reportPath = resolve(REPORT_DIR, `normalize-${today}${WRITE ? "-write" : ""}.md`);
writeFileSync(reportPath, L.join("\n"), "utf-8");

console.log(`Änderungen: ${changes.length} Dateien (Kategorie ${catChanges.length}, Tags ${tagChanges.length})`);
console.log(`Review: ${ambiguousCategories.length} mehrdeutig, ${categoryMismatches.length} Kategorie-Hinweise, ${synonymGroups.length} Synonym-Gruppen, ${dupPairs.length} Duplikat-Paare`);
if (writeErrors.length) console.error(`⚠️  ${writeErrors.length} Patch-Prüfungen fehlgeschlagen – siehe Report`);
console.log(WRITE ? `${written} Dateien geschrieben, ${deleted} gelöscht.` : `Dry-Run: keine Dateien geändert (${removeSet.size} Duplikate würden gelöscht).`);
console.log(`Report: ${relative(process.cwd(), reportPath)}`);
if (writeErrors.length) process.exit(1);
