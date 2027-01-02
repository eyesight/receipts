/**
 * Liest ein Rezept aus einer Webseite über das schema.org/Recipe JSON-LD,
 * das fast alle Rezeptseiten (Chefkoch, Swissmilk, Betty Bossi, Fooby, Blogs …)
 * für Suchmaschinen einbetten. Ohne KI, ohne seitenspezifischen Code.
 *
 * Ohne Abhängigkeit zu `astro:content`, damit das Modul aus tsx-Skripten
 * importiert werden kann.
 */
import { load } from "cheerio";
import { canonicalUnit, UNIT_CONVERSIONS } from "../recipe-units";
import type { RecipeFileData } from "./save-recipe";

export type ImportedRecipe = Omit<RecipeFileData, "source"> & {
  source: { url: string; name?: string };
  /** false, wenn kein Recipe-JSON-LD gefunden wurde (nur Titel + Link). */
  structured: boolean;
};

// ─── Text ─────────────────────────────────────────────────────────────────────

/** Entfernt HTML-Tags, dekodiert Entities, normalisiert Leerraum. */
export function cleanText(value: unknown): string {
  if (value == null) return "";
  const raw = String(value);
  const text = raw.includes("<") || raw.includes("&") ? load(`<div>${raw}</div>`)("div").text() : raw;
  return text.replace(/\s+/g, " ").trim();
}

// ─── Zeiten & Portionen ───────────────────────────────────────────────────────

/** ISO-8601-Dauer („PT1H30M“, „P0DT0H20M“) → Minuten. */
export function parseDuration(value: unknown): number | undefined {
  if (typeof value !== "string") return undefined;
  const m = value.trim().match(/^P(?:(\d+(?:\.\d+)?)D)?(?:T(?:(\d+(?:\.\d+)?)H)?(?:(\d+(?:\.\d+)?)M)?(?:\d+(?:\.\d+)?S)?)?$/i);
  if (!m) return undefined;
  const minutes = Number(m[1] ?? 0) * 1440 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
  return minutes > 0 ? Math.round(minutes) : undefined;
}

/** recipeYield („4“, „4 Portionen“, [„4“, „4 Personen“], 4) → Zahl. */
export function parseYield(value: unknown): number | undefined {
  const list = Array.isArray(value) ? value : [value];
  for (const v of list) {
    if (typeof v === "number" && v > 0) return Math.round(v);
    const m = typeof v === "string" ? v.match(/\d+/) : null;
    if (m && Number(m[0]) > 0) return Number(m[0]);
  }
  return undefined;
}

// ─── Zutaten ──────────────────────────────────────────────────────────────────

const FRACTIONS: Record<string, number> = {
  "½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 0.333, "⅔": 0.667, "⅛": 0.125,
};

function toNumber(token: string): number | undefined {
  const t = token.replace(",", ".");
  if (t in FRACTIONS) return FRACTIONS[t];
  const frac = t.match(/^(\d+)\/(\d+)$/);
  if (frac) return Number(frac[1]) / Number(frac[2]);
  const n = Number(t);
  return Number.isFinite(n) ? n : undefined;
}

function formatNumber(n: number): string {
  return String(Math.round(n * 1000) / 1000);
}

// Menge am Anfang: „1 1/2“, „1½“, „1/2“, „½“, „1,5“, „2-3“, „2 – 3“
// Bruch zuerst, sonst matcht „1/2“ nur als „1“. Negativer Lookahead verhindert
// Treffer in Namen wie „5-Korn-Flocken“.
const NUM = String.raw`(?:\d+\/\d+|\d+(?:[.,]\d+)?|[½¼¾⅓⅔⅛])`;
const AMOUNT_RE = new RegExp(
  String.raw`^(${NUM}(?:\s*[½¼¾⅓⅔⅛]|\s+\d+\/\d+)?)(?:\s*[-–]\s*(${NUM}))?(?![-–/.,\d])\s*`,
);

function parseAmount(a: string): number | undefined {
  // „1 1/2“ oder „1½“ → Summe der Teile
  const parts = a.trim().split(/\s+|(?<=\d)(?=[½¼¾⅓⅔⅛])/).filter(Boolean);
  let sum = 0;
  for (const p of parts) {
    const n = toNumber(p);
    if (n == null) return undefined;
    sum += n;
  }
  return sum;
}

/** Einheit ohne Plural-Anhängsel: „Prise(n)“, „Dose/n“, „Stück(e)“, „Pck.“ */
function unitFromToken(token: string): string | undefined {
  const bare = token.replace(/\(.*?\)$/, "").replace(/\/\w+$/, "");
  const canonical = canonicalUnit(bare) ?? canonicalUnit(token);
  if (canonical) return canonical;
  // „Tassen“ o. ä. bleiben als Einheit stehen; admin:normalize-units rechnet sie um.
  return UNIT_CONVERSIONS[token.toLocaleLowerCase("de")] ? token : undefined;
}

/** „200 g Mehl“, „1 Zwiebel, fein gehackt“, „Salz und Pfeffer“ → Zutat. */
export function parseIngredient(line: string): RecipeFileData["ingredients"][number] {
  let rest = cleanText(line);
  let amount: string | undefined;

  const am = rest.match(AMOUNT_RE);
  if (am) {
    const from = parseAmount(am[1]);
    const to = am[2] ? toNumber(am[2]) : undefined;
    if (from != null) {
      amount = to != null ? `${formatNumber(from)}-${formatNumber(to)}` : formatNumber(from);
      rest = rest.slice(am[0].length);
    }
  }

  let unit: string | undefined;
  const first = rest.match(/^(\S+)\s+(.*)$/);
  if (first) {
    const u = unitFromToken(first[1]);
    if (u) {
      unit = u;
      rest = first[2];
    }
  }

  // „Zwiebel, fein gehackt“ → name + note; Klammer-Plural „Zwiebel(n)“ bleibt im Namen.
  let name = rest.trim();
  let note: string | undefined;
  const comma = name.indexOf(",");
  if (comma > 0) {
    note = name.slice(comma + 1).trim() || undefined;
    name = name.slice(0, comma).trim();
  }

  return { name: name || cleanText(line), amount, unit, note };
}

// ─── Schritte ─────────────────────────────────────────────────────────────────

type Step = RecipeFileData["steps"][number];

/** recipeInstructions in allen üblichen Formen: String, [String], HowToStep, HowToSection. */
export function parseInstructions(value: unknown): Step[] {
  const out: Omit<Step, "order">[] = [];

  const visit = (node: unknown, section?: string) => {
    if (node == null) return;
    if (typeof node === "string") {
      // Ein einziger Textblock: an Zeilenumbrüchen trennen, falls vorhanden.
      const raw = node.replace(/<br\s*\/?>|<\/p>|<\/li>/gi, "\n");
      for (const part of raw.split(/\n+/)) {
        const text = cleanText(part);
        if (text) out.push({ text, title: section });
        section = undefined;
      }
      return;
    }
    if (Array.isArray(node)) {
      node.forEach((n) => visit(n, undefined));
      return;
    }
    if (typeof node === "object") {
      const o = node as Record<string, any>;
      if (hasType(o, "HowToSection") || (o.itemListElement && !o.text)) {
        const title = cleanText(o.name) || undefined;
        const items = Array.isArray(o.itemListElement) ? o.itemListElement : [o.itemListElement];
        items.forEach((n: unknown, i: number) => visit(n, i === 0 ? title : undefined));
        return;
      }
      const text = cleanText(o.text ?? o.description ?? o.name);
      if (text) {
        const name = cleanText(o.name);
        // Manche Seiten setzen name = Textanfang; nur echte Titel übernehmen.
        const title = section ?? (name && !text.startsWith(name.replace(/\.{3}|…$/, "")) ? name : undefined);
        out.push({ text, title });
      }
    }
  };

  visit(value);
  return out.map((s, i) => ({ order: i + 1, text: s.text, ...(s.title ? { title: s.title } : {}) }));
}

// ─── JSON-LD ──────────────────────────────────────────────────────────────────

function hasType(o: Record<string, any>, type: string): boolean {
  const t = o["@type"];
  return Array.isArray(t) ? t.includes(type) : t === type;
}

/** Sucht rekursiv (Arrays, @graph, mainEntity) nach dem ersten Recipe-Objekt. */
function findRecipe(node: unknown, depth = 0): Record<string, any> | undefined {
  if (node == null || typeof node !== "object" || depth > 6) return undefined;
  if (Array.isArray(node)) {
    for (const n of node) {
      const r = findRecipe(n, depth + 1);
      if (r) return r;
    }
    return undefined;
  }
  const o = node as Record<string, any>;
  if (hasType(o, "Recipe")) return o;
  for (const key of ["@graph", "mainEntity", "mainEntityOfPage"]) {
    const r = findRecipe(o[key], depth + 1);
    if (r) return r;
  }
  return undefined;
}

// ─── Microdata (itemprop-Attribute, z. B. Swissmilk) ─────────────────────────

type CheerioRoot = ReturnType<typeof load>;

/** Text eines Elements mit Leerzeichen zwischen Kind-Elementen („<td>1</td><td>EL</td>“ → „1 EL“). */
function spacedText($: CheerioRoot, el: any): string {
  const parts: string[] = [];
  const walk = (node: any) => {
    if (node.type === "text") parts.push(node.data ?? "");
    else if (node.children) node.children.forEach(walk);
    parts.push(" ");
  };
  walk(el);
  return cleanText(parts.join(""));
}

/**
 * Baut aus schema.org-Microdata ein Objekt mit denselben Feldern wie das JSON-LD,
 * damit die weitere Verarbeitung identisch ist.
 */
function recipeFromMicrodata($: CheerioRoot): Record<string, any> | undefined {
  const root = $('[itemscope][itemtype*="schema.org/Recipe"]').first();
  if (!root.length) return undefined;

  // Nur Properties, die direkt zum Rezept gehören (nicht zu verschachtelten Objekten).
  const props = (name: string) =>
    root.find(`[itemprop~="${name}"]`).filter((_, el) => $(el).parent().closest("[itemscope]").is(root));

  const value = (el: any): string => {
    const $el = $(el);
    return cleanText($el.attr("content") ?? $el.attr("datetime") ?? spacedText($, el));
  };
  const first = (name: string) => {
    const el = props(name).get(0);
    return el ? value(el) : undefined;
  };

  return {
    "@type": "Recipe",
    name: first("name"),
    recipeYield: first("recipeYield"),
    prepTime: first("prepTime"),
    cookTime: first("cookTime"),
    totalTime: first("totalTime"),
    recipeIngredient: props("recipeIngredient").map((_, el) => value(el)).get(),
    recipeInstructions: props("recipeInstructions")
      .map((_, el) => {
        const text = $(el).find('[itemprop="text"]').first();
        return text.length ? spacedText($, text.get(0)) : value(el);
      })
      .get(),
  };
}

function siteName($: ReturnType<typeof load>, recipe: Record<string, any> | undefined, url: URL): string {
  const fromLd = cleanText(recipe?.publisher?.name);
  const fromOg = cleanText($('meta[property="og:site_name"]').attr("content"));
  return fromLd || fromOg || url.hostname.replace(/^www\./, "");
}

/** Extrahiert das Rezept aus dem HTML einer Seite. */
export function extractRecipe(html: string, pageUrl: string): ImportedRecipe {
  const $ = load(html);
  const url = new URL(pageUrl);
  url.hash = "";

  let recipe: Record<string, any> | undefined;
  $('script[type="application/ld+json"]').each((_, el) => {
    if (recipe) return;
    try {
      // Manche Seiten haben Steuerzeichen/Zeilenumbrüche in Strings.
      const json = JSON.parse($(el).text().replace(/[\u0000-\u001f]+/g, " "));
      recipe = findRecipe(json);
    } catch {
      /* ungültiges JSON-LD ignorieren */
    }
  });
  recipe ??= recipeFromMicrodata($);

  const source = { url: url.toString(), name: siteName($, recipe, url) };

  if (!recipe) {
    const title =
      cleanText($('meta[property="og:title"]').attr("content")) ||
      cleanText($("title").first().text()) ||
      url.hostname;
    return { title, source, ingredients: [], steps: [], structured: false };
  }

  const prepTime = parseDuration(recipe.prepTime);
  let cookTime = parseDuration(recipe.cookTime);
  const totalTime = parseDuration(recipe.totalTime);
  if (cookTime == null && totalTime != null && totalTime > (prepTime ?? 0)) {
    cookTime = totalTime - (prepTime ?? 0);
  }

  const rawIngredients: unknown[] = Array.isArray(recipe.recipeIngredient)
    ? recipe.recipeIngredient
    : Array.isArray(recipe.ingredients)
      ? recipe.ingredients
      : [];

  return {
    title: cleanText(recipe.name) || url.hostname,
    servings: parseYield(recipe.recipeYield),
    prepTime,
    cookTime,
    ingredients: rawIngredients
      .map((l) => cleanText(l))
      .filter(Boolean)
      .map(parseIngredient),
    steps: parseInstructions(recipe.recipeInstructions),
    source,
    structured: true,
  };
}
