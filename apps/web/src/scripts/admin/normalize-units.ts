/**
 * Normalisiert die Einheiten der Zutaten im Rezept-Frontmatter.
 *
 *   - Synonyme, Plural, Langform, Tippfehler → kanonische Einheit (lib/recipe-units.ts)
 *   - Parse-Fehler aus dem Samsung-Food-Import reparieren, wo eindeutig:
 *       · Adjektiv als Einheit ("rote", "grosse" …)
 *       · Zutat als Einheit ("Zwiebel", "Brokkoli" …)
 *       · Mengenbereich ("1 bis 2 TL") → amount = oberer Wert, Bereich in note
 *       · Brüche ("1/2 TL" wurde zu amount 1) → Wert aus der Original-Zeile
 *   - OCR-Rezepte: Menge in der Einheit ("2-3 EL") → amount + unit + note
 *   - unit: "" / amount: "" → Feld entfernen
 *   - Alles Uneindeutige → Review-Liste, nichts wird geraten.
 *   - Zusätzlich: Zutatennamen mit Häufigkeit, gruppiert (nur Vorschlag).
 *
 * Der Samsung-Importer hat die Original-Zeile in `note` gespeichert
 * ("1/2 Teelöffel Salz"). Sie dient hier als Rohtext. Wird für eine Zutat
 * eine neue note nötig (Bereich, Grösse), ersetzt sie die Original-Zeile;
 * die Original-Zeile steht dann im Report.
 *
 * Aufruf:
 *   pnpm admin:normalize-units            # Dry-Run (Default): nur Report
 *   pnpm admin:normalize-units --write    # Änderungen schreiben
 *
 * Geschrieben werden nur die Quellbereiche der geänderten Zutaten-Einträge.
 * Alle übrigen Bytes bleiben erhalten; jede Datei wird nach dem Patchen neu
 * geparst und gegen die Erwartung geprüft.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, relative, resolve } from "path";
import { fileURLToPath } from "url";
import { isDeepStrictEqual } from "util";
import { isMap, isScalar, isSeq, parseDocument, type Document, type Pair, type YAMLMap } from "yaml";
import { UNITS, canonicalUnit, unitConversion } from "../../lib/recipe-units";
import { INGREDIENT_FIXES, INGREDIENT_KEEP, type IngredientFix } from "./normalize-units-decisions";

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

/** Grössenangaben: Einheit leer, Wort wandert in die note. */
const SIZE_ADJECTIVES = new Set(["grosse", "grosser", "grosses", "große", "großer", "kleine", "kleiner", "kleines", "mittlere", "mittlerer", "mittelere"]);

/** Beschreibende Adjektive: Einheit leer, Wort wird dem Namen vorangestellt. */
const NAME_ADJECTIVES = new Set([
  "rote", "roter", "gelbe", "grüne", "frische", "frischer", "frisches", "getrocknete",
  "libanesische", "brauner", "weisse", "weiße", "schwarze", "sehr",
]);

/** Zutaten, die der Importer als Einheit erkannt hat. Einheit leer, Wort vor den Namen. */
const INGREDIENT_WORDS = new Set([
  "zwiebel", "zwiebeln", "brokkoli", "peperoni", "knoblauchzehe", "knoblauchzehen", "tomaten",
  "chili", "chilis", "paprika", "spitzpaprika", "wacholderbeeren", "zitronen", "limette", "spargeln",
  "pelati", "blumenkohl", "eigelb", "kartoffeln", "tofu", "lorberblätter",
]);

/**
 * Echte Mengenangaben, die (noch) nicht in der kanonischen Liste stehen.
 * Werden nicht geändert, nur gemeldet. Wert = Vorschlag für die Entscheidung.
 */
const NON_CANONICAL_UNITS: Record<string, string> = {
  schale: "„Stück“ oder entfernen (Hilfsmittel, keine Zutat)",
  tafeln: "„Stück“ oder in g umrechnen",
  büschel: "„Bund“",
};

/** Füllwörter an Stelle der Einheit: fallen weg ("1 paar Schuss Olivenöl" → 1 Schuss). */
const FILLER_WORDS = new Set(["paar"]);

// ─── Hilfen ───────────────────────────────────────────────────────────────────

const nfc = (s: string) => s.normalize("NFC");
const lc = (s: string) => nfc(s).trim().toLocaleLowerCase("de");

const UNICODE_FRACTIONS: Record<string, number> = { "½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3 };
/** Zahl am Zeilenanfang: "2", "1,5", "1.5", "1/2", "1 1/2", "½", "1½". */
const NUM = String.raw`(?:\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:[.,]\d+)?[½¼¾⅓⅔]?|[½¼¾⅓⅔])`;

function parseNum(tok: string): number | undefined {
  const t = tok.trim();
  let m = t.match(/^(\d+)\s+(\d+)\/(\d+)$/);
  if (m) return +m[1] + +m[2] / +m[3];
  m = t.match(/^(\d+)\/(\d+)$/);
  if (m) return +m[1] / +m[2];
  m = t.match(/^(\d+(?:[.,]\d+)?)?\s*([½¼¾⅓⅔])?$/);
  if (m && (m[1] || m[2])) return (m[1] ? parseFloat(m[1].replace(",", ".")) : 0) + (m[2] ? UNICODE_FRACTIONS[m[2]] : 0);
  return undefined;
}
const round = (n: number) => Math.round(n * 1000) / 1000;
const rangeText = (lo: string, hi: string) => `${lo.trim()}–${hi.trim()}`;

type Ingredient = {
  amount?: string | number | null;
  unit?: string | null;
  name: string;
  note?: string | null;
  isOptional?: boolean;
  group?: string | null;
  [k: string]: unknown;
};

/** Ist `note` die vom Importer gespeicherte Original-Zeile? */
function rawLine(i: Ingredient): string | undefined {
  const note = typeof i.note === "string" ? nfc(i.note).trim() : "";
  if (note && lc(note) === lc(String(i.name))) return note; // Name = ganze Zeile
  if (!/^[\d½¼¾⅓⅔]/.test(note)) return undefined;
  const nameHead = lc(String(i.name)).slice(0, 12).trim();
  return nameHead && lc(note).includes(nameHead) ? note : undefined;
}

interface Review {
  file: string;
  title: string;
  reason: string;
  ingredient: Ingredient;
  raw?: string;
  suggestion?: string;
}
interface Change {
  file: string;
  title: string;
  index: number;
  kind: string;
  before: Ingredient;
  after: Ingredient;
}

type Outcome =
  | { kind: "unchanged" }
  | { kind: string; after: Ingredient }
  | { kind: "review"; reason: string; suggestion?: string };

/** Note setzen: Original-Zeile wird ersetzt, eigene Notizen bleiben erhalten. */
function withNote(i: Ingredient, parts: string[], raw: string | undefined): Ingredient {
  if (!parts.length) return i;
  const existing = typeof i.note === "string" && i.note.trim() && !raw ? i.note.trim() : "";
  return { ...i, note: [...parts, existing].filter(Boolean).join(", ") };
}

function amountNumber(a: Ingredient["amount"]): number | undefined {
  if (typeof a === "number") return a;
  if (typeof a === "string" && /^\d+(\.\d+)?$/.test(a.trim())) return parseFloat(a);
  return undefined;
}

/**
 * Zerlegt den Text nach der Menge ("2 grosse Zwiebeln, gewürfelt") in
 * Einheit/Name/Note-Teile. Gibt `review` zurück, wenn das erste Wort eine
 * nicht-kanonische Einheit ist.
 */
function splitRest(rest: string): { unit?: string; name: string; noteParts: string[] } | { review: string; suggestion?: string } {
  const [first, ...more] = rest.trim().split(/\s+/);
  const tail = more.join(" ");
  const k = lc(first);
  const unit = canonicalUnit(first);
  if (unit && tail) return { unit, name: tail, noteParts: [] };
  // Umrechenbare Einheit (z. B. Tasse): bleibt vorerst stehen, Umrechnung am Ende
  if (tail && unitConversion(first, tail)) return { unit: first, name: tail, noteParts: [] };
  if (NON_CANONICAL_UNITS[k]) return { review: `Nicht-kanonische Einheit „${first}“`, suggestion: NON_CANONICAL_UNITS[k] };
  if (SIZE_ADJECTIVES.has(k) && tail) {
    const inner = splitRest(tail);
    if ("review" in inner) return inner;
    if (inner.unit) return { ...inner, noteParts: [first, ...inner.noteParts] };
    return { name: tail, noteParts: [first] };
  }
  return { name: rest.trim(), noteParts: [] };
}

// ─── Kern: eine Zutat bewerten ────────────────────────────────────────────────

function processIngredient(orig: Ingredient): Outcome {
  let i: Ingredient = { ...orig };
  const kinds: string[] = [];
  const raw = rawLine(orig);

  // Leere Strings → Feld entfernen
  if (i.unit === "") {
    delete i.unit;
    kinds.push("Leere Einheit entfernt");
  }
  if (i.amount === "") {
    delete i.amount;
    kinds.push("Leere Menge entfernt");
  }

  // Menge/Einheit stecken im Namen ("– 400 ml Kokosmilch", "350g Risottoreis")
  if (i.amount == null && i.unit == null) {
    let name = nfc(String(i.name)).trim();
    if (/^[–-]\s+/.test(name)) {
      name = name.replace(/^[–-]\s+/, "");
      i = { ...i, name };
      kinds.push("Aufzählungsstrich entfernt");
    }
    const m = name.match(new RegExp(`^(ca\\.\\s*)?(${NUM})(?:\\s*(?:[-–]|bis)\\s*(${NUM}))?(\\s*)(\\S+)(?:\\s+(.+))?$`, "i"));
    if (m) {
      const [, approx, lo, hi, space, token, tail] = m;
      const val = parseNum(hi ?? lo);
      const u = canonicalUnit(token);
      const range = [...(approx ? ["ca."] : []), ...(hi ? [rangeText(lo, hi)] : [])];
      if (val === undefined) return { kind: "review", reason: "Menge im Namen nicht lesbar" };
      if (u && tail) {
        i = withNote({ ...i, amount: round(val), unit: u, name: tail }, range, raw);
      } else if (space && !/[^\p{L}\-,.()]/u.test(token)) {
        const split = splitRest(`${token}${tail ? ` ${tail}` : ""}`);
        if ("review" in split) return { kind: "review", reason: `Menge im Namen: ${split.review}`, suggestion: split.suggestion };
        i = { ...i, amount: round(val), name: split.name };
        if (split.unit) i.unit = split.unit;
        i = withNote(i, [...range, ...split.noteParts], raw);
      } else {
        return { kind: "review", reason: "Menge im Namen nicht eindeutig" };
      }
      kinds.push("Menge/Einheit aus Name");
    } else if (/^[\d½¼¾⅓⅔]|^(ca\.?|etwa)\s*[\d½¼¾]/i.test(name)) {
      return { kind: "review", reason: "Menge im Namen nicht eindeutig" };
    }
  }

  const unit = typeof i.unit === "string" ? nfc(i.unit).trim() : undefined;
  const k = unit ? lc(unit) : "";

  if (unit) {
    const canon = canonicalUnit(unit);
    let m: RegExpMatchArray | null;

    if (k === "bis") {
      // Mengenbereich: Original-Zeile "1 bis 2 TL Zucker"
      m = raw?.match(new RegExp(`^(${NUM})\\s*bis\\s*(${NUM})\\s+(.+)$`)) ?? null;
      const hi = m ? parseNum(m[2]) : undefined;
      if (!m || hi === undefined) return { kind: "review", reason: "„bis“ ohne erkennbaren Bereich im Rohtext" };
      const split = splitRest(m[3]);
      if ("review" in split) return { kind: "review", reason: `Bereich ${rangeText(m[1], m[2])}: ${split.review}`, suggestion: split.suggestion };
      i = { ...i, amount: round(hi), name: split.name };
      if (split.unit) i.unit = split.unit;
      else delete i.unit;
      i = withNote(i, [rangeText(m[1], m[2]), ...split.noteParts], raw);
      kinds.push("Mengenbereich");
    } else if (canon) {
      if (canon !== unit) {
        i.unit = canon;
        kinds.push("Synonym");
      }
    } else if (unitConversion(unit, String(i.name))) {
      // Umrechnung erfolgt am Ende
    } else if ((m = unit.match(new RegExp(`^(${NUM})(?:\\s*[-–]\\s*(${NUM}))?\\s+(\\S.*)$`))) && i.amount == null) {
      // OCR: Menge steckt in der Einheit ("2-3 EL", "1 Prise")
      const u = canonicalUnit(m[3]);
      const val = parseNum(m[2] ?? m[1]);
      if (!u || val === undefined) return { kind: "review", reason: `Menge in der Einheit, Einheit „${m[3]}“ unbekannt` };
      i = { ...i, amount: round(val), unit: u };
      if (m[2]) i = withNote(i, [rangeText(m[1], m[2])], raw);
      kinds.push(m[2] ? "Menge aus Einheit (Bereich)" : "Menge aus Einheit");
    } else if ((m = unit.match(/^eine?\s+(\S+)$/i)) && i.amount == null && canonicalUnit(m[1])) {
      i = { ...i, amount: 1, unit: canonicalUnit(m[1]) };
      kinds.push("Menge aus Einheit");
    } else if (FILLER_WORDS.has(k)) {
      // "1 paar Schuss Olivenöl" → 1 Schuss Olivenöl
      const split = splitRest(i.name);
      if ("review" in split) return { kind: "review", reason: split.review, suggestion: split.suggestion };
      i = { ...i, name: split.name };
      if (split.unit) i.unit = split.unit;
      else delete i.unit;
      i = withNote(i, split.noteParts, raw);
      kinds.push("Füllwort entfernt");
    } else if (SIZE_ADJECTIVES.has(k)) {
      // "1 grosse Zwiebel" → unit leer, note "grosse"; "3 grosse Prisen Salz" → Prise
      const split = splitRest(i.name);
      if ("review" in split) return { kind: "review", reason: split.review, suggestion: split.suggestion };
      i = { ...i, name: split.name };
      if (split.unit) i.unit = split.unit;
      else delete i.unit;
      i = withNote(i, [unit, ...split.noteParts], raw);
      kinds.push("Grösse als Einheit");
    } else if (NAME_ADJECTIVES.has(k)) {
      i = { ...i, name: `${unit} ${i.name}` };
      delete i.unit;
      kinds.push("Adjektiv als Einheit");
    } else if (INGREDIENT_WORDS.has(k)) {
      if (lc(i.name).startsWith(k)) return { kind: "review", reason: `Zutat „${unit}“ doppelt (Einheit und Name)` };
      i = { ...i, name: `${unit} ${i.name}` };
      delete i.unit;
      kinds.push("Zutat als Einheit");
    } else if (NON_CANONICAL_UNITS[k]) {
      return { kind: "review", reason: `Nicht-kanonische Einheit „${unit}“`, suggestion: NON_CANONICAL_UNITS[k] };
    } else {
      return { kind: "review", reason: `Unbekannte Einheit „${unit}“` };
    }
  }

  // Brüche aus der Original-Zeile (Importer: parseFloat("1/2") = 1)
  if (raw && k !== "bis") {
    const m = raw.match(new RegExp(`^(${NUM})\\s`));
    const rawVal = m ? parseNum(m[1]) : undefined;
    const cur = amountNumber(i.amount);
    if (m && rawVal !== undefined && cur !== undefined && round(rawVal) !== round(cur)) {
      if (cur === parseFloat(m[1].replace(",", "."))) {
        // Gemischte Zahl "1 1/2 TL Salz": Importer hat "1/2 TL Salz" in den Namen gesteckt
        const mixed = String(i.name).match(/^(\d+\/\d+)\s+(.+)$/);
        if (mixed && !i.unit) {
          const split = splitRest(mixed[2]);
          if ("review" in split) return { kind: "review", reason: `Gemischte Zahl: ${split.review}`, suggestion: split.suggestion };
          i = { ...i, name: split.name };
          if (split.unit) i.unit = split.unit;
          i = withNote(i, split.noteParts, raw);
        }
        i.amount = round(rawVal);
        kinds.push("Bruch aus Rohtext");
      } else {
        return { kind: "review", reason: `Menge ${cur} weicht vom Rohtext ab (${m[1]})` };
      }
    }
  }

  // Umrechnung (UNIT_CONVERSIONS): Menge × Faktor, Original in note
  const conv = unitConversion(typeof i.unit === "string" ? i.unit : undefined, String(i.name));
  if (conv) {
    const cur = amountNumber(i.amount);
    if (cur === undefined) return { kind: "review", reason: `Umrechnung „${i.unit}“ ohne Menge` };
    const original = `${String(i.amount).replace(".", ",")} ${i.unit}`;
    i = withNote({ ...i, amount: round(cur * conv.factor), unit: conv.unit }, [original], raw);
    kinds.push(`Umrechnung → ${conv.unit} (${conv.basis === "liquid" ? "Flüssigkeit" : "fest"})`);
  }

  return kinds.length ? { kind: kinds.join(" + "), after: i } : { kind: "unchanged" };
}

// ─── Laden ────────────────────────────────────────────────────────────────────

interface RecipeFile {
  file: string;
  path: string;
  source: string;
  fm: string;
  body: string;
  doc: Document.Parsed;
  data: Record<string, any>;
}

function loadRecipe(file: string): RecipeFile {
  const path = resolve(CONTENT_DIR, file);
  const source = readFileSync(path, "utf-8");
  if (!source.startsWith("---\n")) throw new Error(`${file}: kein Frontmatter`);
  const end = source.indexOf("\n---", 3);
  if (end < 0) throw new Error(`${file}: Frontmatter nicht geschlossen`);
  const fm = source.slice(4, end + 1);
  const doc = parseDocument(fm);
  if (doc.errors.length) throw new Error(`${file}: ${doc.errors[0].message}`);
  return { file, path, source, fm, body: source.slice(end + 1), doc, data: doc.toJS() ?? {} };
}

const files = readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md")).sort();
const recipes = files.map(loadRecipe);
console.log(`${recipes.length} Rezepte geladen (${WRITE ? "WRITE" : "DRY-RUN"})`);

// ─── Auswerten ────────────────────────────────────────────────────────────────

const changes: Change[] = [];
const reviews: Review[] = [];
const unitsBefore = new Map<string, number>();
const unitsAfter = new Map<string, number>();
const newIngredients = new Map<string, Ingredient[]>();
const count = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);
const appliedFixes = new Set<IngredientFix>();
const doneFixes = new Set<IngredientFix>();
const kept: { file: string; ing: Ingredient; reason: string }[] = [];
const unitKey = (u: unknown) => (u == null ? "(keine)" : u === "" ? '""' : String(u));

for (const r of recipes) {
  const list: Ingredient[] = r.data.ingredients ?? [];
  const out = list.map((ing, index) => {
    count(unitsBefore, unitKey(ing.unit));
    // Einzelkorrektur zuerst, danach die normalen Regeln
    // Bewusst belassen: nicht anfassen, nicht reviewen
    const keep = INGREDIENT_KEEP.find((k) => k.file === r.file && k.name === ing.name);
    if (keep) {
      kept.push({ file: r.file, ing, reason: keep.reason });
      return ing;
    }
    let fix = INGREDIENT_FIXES.find((f) => f.file === r.file && f.name === ing.name);
    let start: Ingredient = ing;
    if (fix) {
      start = { ...ing };
      for (const [k, v] of Object.entries(fix.set)) {
        if (v === null) delete start[k];
        else start[k] = v;
      }
      if (isDeepStrictEqual(start, ing)) {
        doneFixes.add(fix); // bereits angewendet
        fix = undefined;
        start = ing;
      } else appliedFixes.add(fix);
    }
    const res = processIngredient(start);
    if (res.kind === "review") {
      const x = res as { reason: string; suggestion?: string };
      reviews.push({ file: r.file, title: r.data.title, reason: x.reason, suggestion: x.suggestion, ingredient: ing, raw: rawLine(ing) });
      return ing;
    }
    const after = "after" in res ? res.after : start;
    const kind = [fix ? `Einzelkorrektur: ${fix.reason}` : "", "after" in res ? res.kind : ""].filter(Boolean).join(" + ");
    if (kind) {
      changes.push({ file: r.file, title: r.data.title, index, kind, before: ing, after });
      return after;
    }
    return ing;
  });
  out.forEach((i) => count(unitsAfter, unitKey(i.unit)));
  newIngredients.set(r.file, out);
}

// Auffällig: grosse Menge ohne Einheit (evtl. fehlt "g"). Nur Hinweis.
const unitlessLarge: { file: string; title: string; ing: Ingredient }[] = [];
for (const r of recipes) {
  for (const i of newIngredients.get(r.file)!) {
    const a = amountNumber(i.amount);
    if (a !== undefined && a >= 10 && !i.unit) unitlessLarge.push({ file: r.file, title: r.data.title, ing: i });
  }
}

// ─── Schreiben ────────────────────────────────────────────────────────────────

const KEY_ORDER = ["amount", "unit", "name", "note", "isOptional", "group"];

function findPair(doc: Document.Parsed, key: string): Pair | undefined {
  if (!isMap(doc.contents)) return undefined;
  return doc.contents.items.find((p) => isScalar(p.key) && p.key.value === key) as Pair | undefined;
}

function yamlValue(v: unknown): string {
  if (typeof v === "string") return JSON.stringify(v);
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (v === null) return "~";
  throw new Error(`Nicht unterstützter Wert: ${JSON.stringify(v)}`);
}

/** Schlüsselreihenfolge: wie im Original, neue Schlüssel an ihrer kanonischen Position. */
function orderedKeys(before: Ingredient, after: Ingredient): string[] {
  const keys = Object.keys(before).filter((k) => k in after);
  for (const k of Object.keys(after)) {
    if (keys.includes(k)) continue;
    const rank = KEY_ORDER.indexOf(k);
    const pos = keys.findIndex((x) => KEY_ORDER.indexOf(x) > rank);
    if (pos < 0 || rank < 0) keys.push(k);
    else keys.splice(pos, 0, k);
  }
  return keys;
}

function patchIngredients(r: RecipeFile, fileChanges: Change[]): string {
  const pair = findPair(r.doc, "ingredients");
  if (!pair || !isSeq(pair.value)) throw new Error(`${r.file}: ingredients-Knoten nicht gefunden`);
  const seq = pair.value;
  const edits: { from: number; to: number; text: string }[] = [];
  for (const c of fileChanges) {
    const node = seq.items[c.index] as YAMLMap | undefined;
    if (!node || !isMap(node) || !node.range) throw new Error(`${r.file}: Zutat ${c.index} nicht gefunden`);
    const from = node.range[0];
    let to = node.range[1];
    while (to > from && /\s/.test(r.fm[to - 1])) to--;
    const indent = " ".repeat(from - (r.fm.lastIndexOf("\n", from - 1) + 1));
    const text = orderedKeys(c.before, c.after)
      .filter((k) => c.after[k] !== undefined)
      .map((k) => `${k}: ${yamlValue(c.after[k])}`)
      .join(`\n${indent}`);
    edits.push({ from, to, text });
  }
  let out = r.fm;
  for (const e of edits.sort((a, b) => b.from - a.from)) out = out.slice(0, e.from) + e.text + out.slice(e.to);
  return out;
}

const changedFiles = [...new Set(changes.map((c) => c.file))];
const writeErrors: string[] = [];
let written = 0;
for (const file of changedFiles) {
  const r = recipes.find((x) => x.file === file)!;
  let newFm: string;
  try {
    newFm = patchIngredients(r, changes.filter((c) => c.file === file));
  } catch (e) {
    writeErrors.push(String((e as Error).message));
    continue;
  }
  const check = parseDocument(newFm);
  const expected = { ...r.data, ingredients: newIngredients.get(file) };
  if (check.errors.length || !isDeepStrictEqual(check.toJS(), expected)) {
    writeErrors.push(`${file}: Prüfung nach dem Patchen fehlgeschlagen${check.errors[0] ? ` (${check.errors[0].message})` : ""}`);
    continue;
  }
  if (WRITE) {
    writeFileSync(r.path, r.source.slice(0, 4) + newFm + r.body, "utf-8");
    written++;
  }
}

// ─── Zutatennamen gruppieren (nur Vorschlag) ─────────────────────────────────

const NAME_STOP = new Set([
  "frisch", "frische", "frischer", "frisches", "getrocknet", "getrocknete", "getrocknetes", "gemahlen", "gemahlene", "gemahlener",
  "helle", "heller", "dunkle", "dunkler", "fein", "grob", "gehackt", "gehackte", "geräuchert", "geräucherte", "geräuchertes",
  "gross", "grosse", "kleine", "klein", "rote", "roter", "rotes", "weisse", "weisser", "schwarze", "schwarzer", "grüne", "gelbe",
  "optional", "bio", "zum", "zur", "nach", "geschmack", "etwas", "ca", "oder", "und", "wenig", "viel", "abgetropft", "gewürfelt",
]);

/** Grobe Kernform eines Zutatennamens für die Gruppierung. */
function coreName(name: string): string {
  let s = lc(name)
    .replace(/\(.*?\)/g, " ")
    .split(/[,;]| oder | für | zum | zur /)[0]
    .replace(/ß/g, "ss")
    .replace(/[äöü]/g, (c) => ({ ä: "a", ö: "o", ü: "u" })[c]!)
    .replace(/so(ss|s)e/g, "sauce")
    .replace(/[^a-z0-9\s-]/g, " ");
  const words = s.split(/[\s-]+/).filter((w) => w && !NAME_STOP.has(w) && !/^\d/.test(w));
  s = words.join("");
  // Plural grob abschneiden
  return s.replace(/(en|n|e|s)$/, "") || lc(name);
}

const nameCounts = new Map<string, number>();
for (const r of recipes) for (const i of newIngredients.get(r.file)!) count(nameCounts, nfc(String(i.name)).trim());
const groups = new Map<string, Map<string, number>>();
for (const [n, c] of nameCounts) {
  const k = coreName(n);
  const g = groups.get(k) ?? new Map();
  g.set(n, c);
  groups.set(k, g);
}
const groupList = [...groups]
  .map(([k, m]) => ({ key: k, variants: [...m].sort((a, b) => b[1] - a[1]), total: [...m.values()].reduce((a, b) => a + b, 0) }))
  .sort((a, b) => b.total - a.total || a.key.localeCompare(b.key));
const multiGroups = groupList.filter((g) => g.variants.length > 1);

// ─── Report ───────────────────────────────────────────────────────────────────

const today = new Date().toISOString().slice(0, 10);
const esc = (s: unknown) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
const link = (f: string) => `[${f}](../apps/web/src/content/recipes/${f})`;
const fmtIng = (i: Ingredient) =>
  [i.amount ?? "–", i.unit ? `**${i.unit}**` : "∅", i.name, i.note ? `_(${i.note})_` : ""].map(esc).join(" ").trim();

const kindCounts = new Map<string, number>();
for (const c of changes) for (const k of c.kind.split(" + ")) count(kindCounts, k);
const reasonGroups = new Map<string, Review[]>();
for (const r of reviews) {
  const key = r.reason.replace(/„.*?“/g, "„…“").replace(/^Bereich [^:]+: /, "Bereich: ");
  reasonGroups.set(key, [...(reasonGroups.get(key) ?? []), r]);
}

const L: string[] = [];
L.push(`# Einheiten-Normalisierung – ${today}`, "");
L.push(`Modus: **${WRITE ? "WRITE" : "DRY-RUN (nichts geschrieben)"}**  `);
L.push("Skript: `apps/web/src/scripts/admin/normalize-units.ts`  ");
L.push("Einheiten: `apps/web/src/lib/recipe-units.ts`", "");
L.push("## Zusammenfassung", "");
L.push("| | Anzahl |", "|---|---:|");
L.push(`| Rezepte | ${recipes.length} |`);
L.push(`| Zutaten | ${[...unitsBefore.values()].reduce((a, b) => a + b, 0)} |`);
L.push(`| Zutaten geändert | ${changes.length} |`);
L.push(`| Dateien geändert | ${changedFiles.length} |`);
for (const [k, n] of [...kindCounts].sort((a, b) => b[1] - a[1])) L.push(`| · ${k} | ${n} |`);
L.push(`| Einzelkorrekturen angewendet | ${appliedFixes.size} (bereits erledigt: ${doneFixes.size}, nicht gefunden: ${INGREDIENT_FIXES.length - appliedFixes.size - doneFixes.size}) |`);
L.push(`| Bewusst belassen (INGREDIENT_KEEP) | ${kept.length} |`);
L.push(`| Review: nicht eindeutig | ${reviews.length} |`);
L.push(`| Hinweis: Menge ≥ 10 ohne Einheit | ${unitlessLarge.length} |`);
L.push(`| Zutatennamen (verschieden) | ${nameCounts.size} |`);
L.push(`| Namensgruppen mit Varianten | ${multiGroups.length} |`);
if (writeErrors.length) L.push(`| ⚠️ Patch-Prüfungen fehlgeschlagen | ${writeErrors.length} |`);
L.push("");
if (writeErrors.length) {
  L.push("### Fehler beim Patchen", "", ...writeErrors.map((e) => `- ${e}`), "");
}

L.push("## Einheiten vorher / nachher", "");
L.push("| Einheit | vorher | nachher | kanonisch |", "|---|---:|---:|:---:|");
const allUnits = [...new Set([...unitsBefore.keys(), ...unitsAfter.keys()])].sort(
  (a, b) => (unitsAfter.get(b) ?? 0) - (unitsAfter.get(a) ?? 0) || (unitsBefore.get(b) ?? 0) - (unitsBefore.get(a) ?? 0),
);
for (const u of allUnits) {
  const ok = u === "(keine)" || (UNITS as readonly string[]).includes(u);
  L.push(`| ${esc(u)} | ${unitsBefore.get(u) ?? 0} | ${unitsAfter.get(u) ?? 0} | ${ok ? "✓" : "✗"} |`);
}
L.push("");

L.push("## Review-Liste (nicht geändert)", "");
L.push("Diese Einträge sind nicht eindeutig und wurden **nicht** angefasst. Rohtext = Original-Zeile aus dem Import (note).", "");
for (const [reason, items] of [...reasonGroups].sort((a, b) => b[1].length - a[1].length)) {
  L.push(`### ${reason} (${items.length})`, "");
  L.push("| Rezept | Zutat (amount unit name) | Rohtext | Grund | Vorschlag |", "|---|---|---|---|---|");
  for (const x of items) L.push(`| ${link(x.file)} | ${fmtIng(x.ingredient)} | ${esc(x.raw ?? "–")} | ${esc(x.reason)} | ${esc(x.suggestion ?? "–")} |`);
  L.push("");
}

L.push("### Bewusst belassen", "");
if (kept.length) {
  L.push("| Rezept | Zutat | Grund |", "|---|---|---|");
  for (const x of kept) L.push(`| ${link(x.file)} | ${fmtIng(x.ing)} | ${esc(x.reason)} |`);
} else L.push("Keine.");
L.push("");

L.push("### Hinweis: Menge ≥ 10 ohne Einheit", "");
L.push("Nur zur Kontrolle – oft korrekt (\"12 Cherrytomaten\"), manchmal fehlt vermutlich „g“.", "");
if (unitlessLarge.length) {
  L.push("| Rezept | Zutat |", "|---|---|");
  for (const x of unitlessLarge) L.push(`| ${link(x.file)} | ${fmtIng(x.ing)} |`);
} else L.push("Keine.");
L.push("");

L.push("## Änderungen", "");
const byKind = new Map<string, Change[]>();
for (const c of changes) byKind.set(c.kind, [...(byKind.get(c.kind) ?? []), c]);
for (const [kind, items] of [...byKind].sort((a, b) => b[1].length - a[1].length)) {
  L.push(`### ${kind} (${items.length})`, "");
  if (kind === "Synonym") {
    const pairs = new Map<string, number>();
    for (const c of items) count(pairs, `${c.before.unit} → ${c.after.unit}`);
    L.push("| Mapping | Anzahl |", "|---|---:|");
    for (const [p, n] of [...pairs].sort((a, b) => b[1] - a[1])) L.push(`| ${esc(p)} | ${n} |`);
    L.push("");
    continue;
  }
  L.push("| Rezept | Vorher | Nachher |", "|---|---|---|");
  for (const c of items) L.push(`| ${link(c.file)} | ${fmtIng(c.before)} | ${fmtIng(c.after)} |`);
  L.push("");
}

L.push("## Zutatennamen: Gruppierungs-Vorschlag", "");
L.push(
  "Noch **nichts** geändert. Gruppiert nach grober Kernform (Klammern/Zusätze nach Komma entfernt, Adjektive wie „frisch“, „helle“ ignoriert, Soße/Sosse → Sauce, Plural gekürzt). " +
    "Falsch-Positive sind möglich (z. B. „Paprika“ Gemüse vs. Gewürz). Die vollständige Liste aller Namen steht unten.",
  "",
);
L.push("| Kern | Gesamt | Varianten (Anzahl) |", "|---|---:|---|");
for (const g of multiGroups) L.push(`| ${esc(g.key)} | ${g.total} | ${g.variants.map(([n, c]) => `${esc(n)} (${c})`).join(" · ")} |`);
L.push("");
L.push("<details><summary>Alle Zutatennamen nach Häufigkeit</summary>", "");
L.push("| Name | Anzahl |", "|---|---:|");
for (const [n, c] of [...nameCounts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "de"))) L.push(`| ${esc(n)} | ${c} |`);
L.push("", "</details>", "");

mkdirSync(REPORT_DIR, { recursive: true });
const reportPath = resolve(REPORT_DIR, `units-${today}${WRITE ? "-write" : ""}.md`);
writeFileSync(reportPath, L.join("\n"), "utf-8");

console.log(`Änderungen: ${changes.length} Zutaten in ${changedFiles.length} Dateien`);
for (const [k, n] of [...kindCounts].sort((a, b) => b[1] - a[1])) console.log(`  ${k}: ${n}`);
console.log(`Einzelkorrekturen: ${appliedFixes.size} angewendet, ${doneFixes.size} bereits erledigt, ${INGREDIENT_FIXES.length - appliedFixes.size - doneFixes.size} nicht gefunden`);
console.log(`Review: ${reviews.length} · Menge ≥ 10 ohne Einheit: ${unitlessLarge.length} · Namensgruppen: ${multiGroups.length}`);
if (writeErrors.length) console.error(`⚠️  ${writeErrors.length} Patch-Prüfungen fehlgeschlagen – siehe Report`);
console.log(WRITE ? `${written} Dateien geschrieben.` : "Dry-Run: keine Dateien geändert.");
console.log(`Report: ${relative(process.cwd(), reportPath)}`);
if (writeErrors.length) process.exit(1);
