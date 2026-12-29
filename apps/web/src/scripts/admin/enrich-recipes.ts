/**
 * Befüllt planning.* (und fehlende servings) im Rezept-Frontmatter per Claude.
 *
 *   pnpm admin:enrich                    # Dry-Run (Default): nur Report, keine Dateien geändert
 *   pnpm admin:enrich --write            # Frontmatter schreiben
 *   pnpm admin:enrich --limit 10         # nur die ersten N Kandidaten
 *   pnpm admin:enrich --slug a,b,c       # nur diese Rezepte (Komma-getrennt)
 *   pnpm admin:enrich --force            # bereits getaggte (nicht geprüfte) Rezepte neu taggen
 *
 * Regeln:
 *   - planning.aiTagged.reviewed = true → wird NIE überschrieben (auch nicht mit --force)
 *   - planning.aiTagged vorhanden → nur mit --force
 *   - servings nur setzen, wenn es fehlt → dann planning.servingsEstimated = true
 *   - rating.* und alle anderen Felder bleiben unverändert
 *
 * Ausgabe: reports/enrich-<datum>[-write].md (+ .json für die Review-Ansicht).
 * confidence/uncertainFields/missingInfo/reasoning landen nur im Report, nicht im
 * Frontmatter. confidence berechnet das Skript aus uncertainFields + missingInfo.
 */
import { config as loadEnv } from "dotenv";
import Anthropic from "@anthropic-ai/sdk";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";
import { FREEZABLE_VALUES, KID_FRIENDLY_VALUES, METHODS, PROTEINS } from "../../lib/recipe-taxonomy";
import {
  deriveConfidence,
  patchRecipeSource,
  readRecipe,
  validatePlanning,
  type Confidence,
  type Planning,
  type RecipeSource,
} from "../../lib/content/planning-frontmatter";

// ─── Pfade & Argumente ────────────────────────────────────────────────────────

const HERE = dirname(fileURLToPath(import.meta.url));
const APP_ROOT = resolve(HERE, "../../..");
const CONTENT_DIR = resolve(APP_ROOT, "src/content/recipes");
const REPORT_DIR = resolve(APP_ROOT, "../../reports");
loadEnv({ path: resolve(APP_ROOT, ".env.local") });

const MODEL = "claude-opus-5-5";
const CONCURRENCY = 4;

const argv = process.argv.slice(2);
const flag = (name: string) => argv.includes(name);
const opt = (name: string) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : undefined;
};
const WRITE = flag("--write");
const FORCE = flag("--force");
const LIMIT = opt("--limit") ? Number(opt("--limit")) : undefined;
const SLUGS = opt("--slug")?.split(",").map((s) => s.trim()).filter(Boolean); // mehrere mit Komma
if (WRITE && flag("--dry-run")) {
  console.error("--dry-run und --write schliessen sich aus.");
  process.exit(1);
}
if (LIMIT !== undefined && (!Number.isInteger(LIMIT) || LIMIT < 1)) {
  console.error("--limit braucht eine positive Zahl.");
  process.exit(1);
}

// ─── Prompt & Tool ────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `Du bewertest Rezepte für eine Schweizer Familie (zwei Erwachsene, ein
dreijähriges Kind), die alle 14 Tage an einem Abend mehrere Gerichte vorkocht
und einfriert. Beurteile jedes Rezept nüchtern und praktisch, nicht wohlwollend.

freezable:
- "yes": Das ganze Gericht lässt sich einfrieren und schmeckt aufgewärmt gut
  (Currys, Eintöpfe, Saucen, Aufläufe, Bolognese, Dal, Suppen).
- "partial": Nur ein Teil eignet sich (z. B. Sauce ja, Pasta/Reis frisch;
  Füllung ja, Teig frisch). Beschreibe in freezeNote, was eingefroren wird und
  was frisch dazukommt.
- "no": Wird durch Einfrieren matschig oder verliert seinen Charakter
  (Salate, knusprig Frittiertes, rohes Gemüse, Spiegelei, Risotto in der
  Regel, frische Kräutersaucen, Desserts mit Schaum).
Kartoffeln, Pasta und Reis im Gericht verschlechtern sich beim Einfrieren;
berücksichtige das.

kidFriendly (für ein 3-jähriges Kind):
- "yes": mild, vertraute Texturen, keine ganzen Nüsse, keine harten Stücke.
- "adaptable": geht, wenn man eine Portion vor dem Schärfen abnimmt oder eine
  Komponente weglässt. Beschreibe die Anpassung kurz in kidNote.
- "no": scharf im Kern des Gerichts, sehr bitter, roh oder mit
  Verschluckungsgefahr (ganze Nüsse, harte Stücke), die sich nicht vermeiden lässt.

protein: Hauptproteinquellen aus der festen Liste. "keins", wenn kein
nennenswertes Protein enthalten ist.

method: Welche Geräte werden für das Hauptgericht gebraucht, aus der festen Liste.
Wichtig für die Planung des Kochabends (nicht alles kann gleichzeitig in den Ofen).

batchFriendly: true, wenn man das Rezept ohne grossen Mehraufwand verdoppeln
oder verdreifachen kann und es in einem Topf/Blech grosser Mengen funktioniert.
false bei Einzelportionen, Panieren Stück für Stück, Pfannengerichten in
kleinen Chargen.

servings: Nur schätzen, wenn nicht angegeben. Basis: Erwachsenenportionen
aus den Zutatenmengen.

Rate nicht: Unsicherheit meldest du über uncertainFields und missingInfo
(siehe unten). Kategorien, die nicht
Hauptgericht oder Suppe & Eintopf sind, bekommen freezable und batchFriendly
nur, wenn sie wirklich vorkochbar sind (z. B. Saucen, Brot).

Präzisierungen zu den Feldern:
- protein: Nur Zutaten, die mengenmässig wirklich Protein liefern (eine Prise
  Parmesan oder ein Ei im Teig zählt nicht). "huelsenfruechte" = Linsen,
  Bohnen, Kichererbsen, Erbsen, Edamame. "milchprodukte" = Käse, Quark,
  Joghurt, Rahm als Hauptbestandteil. "fleisch" = alles Fleisch ausser Hähnchen
  (Hähnchen/Poulet = "haehnchen"). "planted" = Fleischersatz der Marke Planted.
  "fleischersatz" = jeder andere Fleischersatz (veganes/vegetarisches Hack,
  Soja-Gyros, Sojaschnetzel, Vegi-Aufschnitt, Vegi-Würste), auch wenn Marke
  oder Basis nicht genannt sind; Tofu, Tempeh und Seitan als solche bleiben
  "tofu"/"tempeh"/"seitan". Ein unbekanntes Ersatzprodukt ist damit KEINE
  Unsicherheit bei protein.
  "keins" steht immer allein.
- method: "herd" = Pfanne/Wok auf dem Herd, "topf" = Kochen/Schmoren im Topf,
  "ofen" = Backofen, "slowcooker" nur, wenn das Rezept ihn verlangt,
  "ohne-kochen" nur, wenn gar nichts erhitzt wird. Mehrere Werte, wenn das
  Hauptgericht mehrere Geräte braucht. Beilagen, die das Rezept nur
  vorschlägt, zählen nicht.
- freezeNote nur bei "partial" (bei "yes"/"no" null). kidNote nur bei
  "adaptable" (sonst null). Kurz, auf Deutsch.
- freezable und batchFriendly: Gilt für ein Rezept "nicht wirklich
  vorkochbar" (siehe oben), setze freezable "no" und batchFriendly false.
- servings: null, wenn das Rezept Portionen angibt. Sonst eine ganze Zahl.
- reasoning: genau ein Satz auf Deutsch. Gibt es einen Zweifel, nennt der Satz
  ihn; sonst die wichtigste Abwägung.

Unsicherheit (daraus wird die Review-Reihenfolge berechnet):
- uncertainFields: Felder, bei denen eine vernünftige zweite Person mit
  denselben Regeln anders entscheiden könnte (echte Grenzfälle, z. B.
  Kartoffelauflauf: "yes" oder "partial"?). Eine strenge, aber klar
  anwendbare Regel ist KEINE Unsicherheit: ganze Oliven → "adaptable",
  Pasta im Gericht → "partial", Panieren Stück für Stück → batchFriendly
  false sind eindeutige Entscheide. Leere Liste, wenn alles eindeutig ist.
- missingInfo: Nur setzen, wenn eine Lücke im Rezept einen der Planungswerte
  (freezable, kidFriendly, protein, method, batchFriendly, servings)
  tatsächlich offen lässt, z. B. Hauptzutat nur als Verweis auf ein separates
  Rezept, Proteinquelle unklar, keine Mengen, aus denen sich fehlende
  servings schätzen liessen. Ein kurzer Satz, der die Lücke und das
  betroffene Feld nennt; dieses Feld gehört dann auch in uncertainFields.
  Sonst null. Lücken, die keinen Planungswert ändern (Öl, Salz, Gewürze,
  fehlende Mengen bei Nebenzutaten, knappe Schritte, eine nicht
  aufgeführte Beilage wie Pasta zur Sauce), sind KEINE missingInfo.

Antworte ausschliesslich, indem du das Tool record_planning genau einmal aufrufst.`;

const UNCERTAIN_FIELDS = ["freezable", "kidFriendly", "protein", "method", "batchFriendly", "servings"] as const;
type UncertainField = (typeof UNCERTAIN_FIELDS)[number];

const PLANNING_TOOL: Anthropic.Tool = {
  name: "record_planning",
  description:
    "Speichert die Planungs-Bewertung für genau ein Rezept. Wird pro Rezept genau einmal aufgerufen.",
  strict: true,
  input_schema: {
    type: "object",
    additionalProperties: false,
    required: [
      "freezable",
      "freezeNote",
      "kidFriendly",
      "kidNote",
      "protein",
      "method",
      "batchFriendly",
      "servings",
      "uncertainFields",
      "missingInfo",
      "reasoning",
    ],
    properties: {
      freezable: { type: "string", enum: [...FREEZABLE_VALUES] },
      freezeNote: {
        type: ["string", "null"],
        description: 'Nur bei freezable "partial": was eingefroren wird, was frisch dazukommt. Sonst null.',
      },
      kidFriendly: { type: "string", enum: [...KID_FRIENDLY_VALUES] },
      kidNote: {
        type: ["string", "null"],
        description: 'Nur bei kidFriendly "adaptable": die Anpassung. Sonst null.',
      },
      protein: {
        type: "array",
        items: { type: "string", enum: [...PROTEINS] },
        description: 'Hauptproteinquellen. ["keins"], wenn kein nennenswertes Protein.',
      },
      method: {
        type: "array",
        items: { type: "string", enum: [...METHODS] },
        description: "Benötigte Geräte für das Hauptgericht.",
      },
      batchFriendly: { type: "boolean" },
      servings: {
        type: ["integer", "null"],
        description: "Geschätzte Erwachsenenportionen, nur wenn das Rezept keine angibt. Sonst null.",
      },
      uncertainFields: {
        type: "array",
        items: { type: "string", enum: [...UNCERTAIN_FIELDS] },
        description: "Felder mit echter Grenzentscheidung. Leer, wenn alles eindeutig ist.",
      },
      missingInfo: {
        type: ["string", "null"],
        description: "Was im Rezept fehlt oder kaputt ist. null, wenn vollständig.",
      },
      reasoning: { type: "string", description: "Ein Satz auf Deutsch." },
    },
  },
};

interface ToolOutput {
  freezable: Planning["freezable"];
  freezeNote: string | null;
  kidFriendly: Planning["kidFriendly"];
  kidNote: string | null;
  protein: NonNullable<Planning["protein"]>;
  method: NonNullable<Planning["method"]>;
  batchFriendly: boolean;
  servings: number | null;
  uncertainFields: UncertainField[];
  missingInfo: string | null;
  reasoning: string;
  /** Vom Skript berechnet, nicht von Claude geliefert. */
  confidence: Confidence;
}


// ─── Rezept → Prompt ──────────────────────────────────────────────────────────

function recipePrompt(d: Record<string, any>): string {
  const ing = (d.ingredients ?? []).map((i: any) => ({
    amount: i.amount ?? null,
    unit: i.unit ?? null,
    name: i.name,
    note: i.note ?? null,
    group: i.group ?? null,
  }));
  const steps = (d.steps ?? []).map((s: any) => `${s.order}. ${s.title ? s.title + ": " : ""}${s.text}`);
  const recipe = {
    title: d.title,
    description: d.description || null,
    category: d.category ?? null,
    tags: d.tags ?? [],
    servings: d.servings ?? null,
    ingredients: ing,
  };
  return [
    "<recipe>",
    JSON.stringify(recipe, null, 2),
    "</recipe>",
    "<steps>",
    steps.join("\n"),
    "</steps>",
    d.servings == null
      ? "Portionen sind NICHT angegeben: schätze servings."
      : "Portionen sind angegeben: servings = null.",
  ].join("\n");
}

// ─── API-Call ─────────────────────────────────────────────────────────────────

// maxRetries: SDK wiederholt 429/5xx/Verbindungsfehler mit Backoff und beachtet retry-after.
const client = new Anthropic({ maxRetries: 8 });

function validateOutput(o: ToolOutput): string[] {
  const errs = validatePlanning({
    freezable: o.freezable,
    kidFriendly: o.kidFriendly,
    protein: o.protein,
    method: o.method,
    batchFriendly: o.batchFriendly,
  });
  if (!o.protein?.length) errs.push("protein leer");
  if (!o.method?.length) errs.push("method leer");
  if (!Array.isArray(o.uncertainFields)) errs.push("uncertainFields fehlt");
  for (const f of o.uncertainFields ?? []) if (!UNCERTAIN_FIELDS.includes(f)) errs.push(`uncertainFields: ${f}`);
  if (o.servings !== null && (!Number.isInteger(o.servings) || o.servings < 1)) errs.push(`servings: ${o.servings}`);
  return errs;
}

async function askClaude(d: Record<string, any>): Promise<ToolOutput> {
  const messages: Anthropic.MessageParam[] = [{ role: "user", content: recipePrompt(d) }];
  // Opus 5.5 erlaubt kein erzwungenes tool_choice → auto + strict + Anweisung.
  // Ein Nachfass-Versuch, falls kein Tool-Call kommt.
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = await client.messages.create({
      model: MODEL,
      max_tokens: 16000,
      output_config: { effort: "medium" },
      system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
      tools: [PLANNING_TOOL],
      tool_choice: { type: "auto" },
      messages,
    });
    if (res.stop_reason === "refusal") throw new Error("Claude hat die Anfrage abgelehnt (refusal)");
    if (res.stop_reason === "max_tokens") throw new Error("max_tokens erreicht");
    const call = res.content.find((b): b is Anthropic.ToolUseBlock => b.type === "tool_use" && b.name === PLANNING_TOOL.name);
    if (call) {
      const out = call.input as ToolOutput;
      const errs = validateOutput(out);
      if (errs.length) throw new Error(`Ungültige Antwort: ${errs.join("; ")}`);
      out.uncertainFields = [...new Set(out.uncertainFields)];
      out.confidence = deriveConfidence(out);
      return out;
    }
    messages.push(
      { role: "assistant", content: res.content },
      { role: "user", content: "Bitte rufe jetzt das Tool record_planning auf." },
    );
  }
  throw new Error("Kein Tool-Call erhalten");
}

// ─── Kandidaten ───────────────────────────────────────────────────────────────

interface Result {
  slug: string;
  title: string;
  category: string;
  out?: ToolOutput;
  servingsSet?: number;
  error?: string;
}

const today = new Date().toISOString().slice(0, 10);
const files = readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md")).sort();
const skippedReviewed: string[] = [];
const skippedTagged: string[] = [];
let candidates: RecipeSource[] = [];

for (const f of files) {
  const slug = f.replace(/\.md$/, "");
  if (SLUGS && !SLUGS.includes(slug)) continue;
  const r = readRecipe(resolve(CONTENT_DIR, f));
  const tagged = r.data.planning?.aiTagged;
  if (tagged?.reviewed === true) {
    skippedReviewed.push(slug);
    continue;
  }
  if (tagged && !FORCE) {
    skippedTagged.push(slug);
    continue;
  }
  candidates.push(r);
}
if (SLUGS && !candidates.length && !skippedReviewed.length && !skippedTagged.length) {
  console.error(`Rezept(e) „${SLUGS.join(", ")}“ nicht gefunden.`);
  process.exit(1);
}
if (LIMIT) candidates = candidates.slice(0, LIMIT);

const slugOf = (r: RecipeSource) => r.path.split("/").pop()!.replace(/\.md$/, "");
console.log(
  `${candidates.length} Rezepte zu bewerten (${WRITE ? "WRITE" : "Dry-Run"}, Modell ${MODEL}, ${CONCURRENCY} parallel). ` +
    `Übersprungen: ${skippedReviewed.length} geprüft, ${skippedTagged.length} bereits getaggt.`,
);

// ─── Verarbeitung ─────────────────────────────────────────────────────────────

async function processRecipe(r: RecipeSource): Promise<Result> {
  const d = r.data;
  const base: Result = { slug: slugOf(r), title: d.title, category: d.category ?? "" };
  try {
    const out = await askClaude(d);
    const needsServings = d.servings == null;
    // Keine Schätzung möglich (z. B. keine Mengen): übrige Werte trotzdem schreiben,
    // servings bleibt leer und gilt als unsicher.
    const servingsUnknown = needsServings && out.servings == null;
    if (servingsUnknown && !out.uncertainFields.includes("servings")) {
      out.uncertainFields.push("servings");
      out.confidence = deriveConfidence(out);
    }
    const existing = d.planning ?? {};
    const planning: Planning = {
      freezable: out.freezable,
      freezeNote: out.freezable === "partial" ? out.freezeNote ?? undefined : undefined,
      kidFriendly: out.kidFriendly,
      kidNote: out.kidFriendly === "adaptable" ? out.kidNote ?? undefined : undefined,
      protein: out.protein,
      method: out.method,
      batchFriendly: out.batchFriendly,
      // Früher geschätzte servings bleiben als geschätzt markiert.
      servingsEstimated: (needsServings && !servingsUnknown) || existing.servingsEstimated ? true : undefined,
      aiTagged: { model: MODEL, date: today, reviewed: false },
    };
    let servingsSet: number | undefined;
    if (needsServings && out.servings != null) servingsSet = out.servings;
    const next = patchRecipeSource(r, { planning, servings: servingsSet }); // prüft auch im Dry-Run
    if (WRITE) writeFileSync(r.path, next, "utf-8");
    return { ...base, out, servingsSet };
  } catch (err) {
    return { ...base, error: err instanceof Error ? err.message : String(err) };
  }
}

const results: Result[] = [];
let done = 0;
const queue = [...candidates];
// Abbruch, wenn mehrere Rezepte hintereinander am selben API-Fehler scheitern
// (z. B. Guthaben leer, Key ungültig) – sonst laufen alle restlichen Anfragen ins Leere.
const ABORT_AFTER = 3;
let sameErrorStreak = 0;
let lastError = "";
let aborted = false;
await Promise.all(
  Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
    while (queue.length && !aborted) {
      const r = queue.shift()!;
      const res = await processRecipe(r);
      results.push(res);
      done++;
      console.log(
        `[${done}/${candidates.length}] ${res.slug}: ${res.error ? "FEHLER " + res.error : res.out!.confidence}`,
      );
      if (res.error && /^\d{3} /.test(res.error)) {
        const key = res.error.replace(/"request_id":"[^"]*"/, ""); // request_id ist pro Anfrage verschieden
        sameErrorStreak = key === lastError ? sameErrorStreak + 1 : 1;
        lastError = key;
        if (sameErrorStreak >= ABORT_AFTER && !aborted) {
          aborted = true;
          console.error(`\nAbbruch: ${ABORT_AFTER}× derselbe API-Fehler hintereinander. ${queue.length} Rezepte nicht bearbeitet.`);
        }
      } else {
        sameErrorStreak = 0;
      }
    }
  }),
);
const notProcessed = queue.map(slugOf);

// ─── Report ───────────────────────────────────────────────────────────────────

const RANK: Record<Confidence, number> = { low: 0, medium: 1, high: 2 };
const ok = results
  .filter((r) => r.out)
  .sort(
    (a, b) =>
      RANK[a.out!.confidence] - RANK[b.out!.confidence] ||
      b.out!.uncertainFields.length - a.out!.uncertainFields.length ||
      a.title.localeCompare(b.title, "de"),
  );
const failed = results.filter((r) => r.error);

const cell = (v: unknown) =>
  v == null || v === "" ? "–" : String(v).replace(/\|/g, "\\|").replace(/\n/g, " ");
const L: string[] = [];
L.push(`# Planungs-Anreicherung ${today}${WRITE ? " (geschrieben)" : " (Dry-Run)"}`);
L.push("");
L.push(`- Modell: \`${MODEL}\``);
L.push(`- Bewertet: ${ok.length}, Fehler: ${failed.length}`);
L.push(
  `- Confidence: low ${ok.filter((r) => r.out!.confidence === "low").length}, ` +
    `medium ${ok.filter((r) => r.out!.confidence === "medium").length}, ` +
    `high ${ok.filter((r) => r.out!.confidence === "high").length}`,
);
L.push(`- servings geschätzt: ${ok.filter((r) => r.servingsSet !== undefined).length}`);
if (aborted) L.push(`- **Abgebrochen** (wiederholter API-Fehler): ${notProcessed.length} Rezepte nicht bearbeitet`);
L.push(`- Übersprungen (geprüft): ${skippedReviewed.length}, (bereits getaggt, ohne --force): ${skippedTagged.length}`);
L.push(`- Optionen: ${argv.join(" ") || "(keine)"}`);
L.push("");
L.push("## Ergebnisse (low confidence zuerst)");
L.push("");
L.push(
  "| Rezept | Kategorie | conf. | unsicher | fehlt | freezable | freezeNote | kidFriendly | kidNote | protein | method | batch | servings | reasoning |",
);
L.push("|---|---|---|---|---|---|---|---|---|---|---|---|---|---|");
for (const r of ok) {
  const o = r.out!;
  L.push(
    "| " +
      [
        `[${cell(r.title)}](../apps/web/src/content/recipes/${r.slug}.md)`,
        cell(r.category),
        `**${o.confidence}**`,
        cell(o.uncertainFields.join(", ")),
        cell(o.missingInfo),
        o.freezable,
        cell(o.freezable === "partial" ? o.freezeNote : null),
        o.kidFriendly,
        cell(o.kidFriendly === "adaptable" ? o.kidNote : null),
        o.protein.join(", "),
        o.method.join(", "),
        o.batchFriendly ? "ja" : "nein",
        r.servingsSet !== undefined ? `${r.servingsSet} (geschätzt)` : "–",
        cell(o.reasoning),
      ].join(" | ") +
      " |",
  );
}
if (failed.length) {
  L.push("", "## Fehler", "");
  for (const r of failed) L.push(`- \`${r.slug}\`: ${r.error}`);
}
if (skippedTagged.length) {
  L.push("", `## Bereits getaggt (übersprungen, mit --force neu taggen)`, "", skippedTagged.map((s) => `\`${s}\``).join(", "));
}

mkdirSync(REPORT_DIR, { recursive: true });
// Nie einen bestehenden Report überschreiben (die Review-Ansicht liest alle JSONs).
let suffix = WRITE ? "-write" : "";
for (let n = 2; existsSync(resolve(REPORT_DIR, `enrich-${today}${suffix}.json`)); n++) {
  suffix = `${WRITE ? "-write" : ""}-${n}`;
}
const reportPath = resolve(REPORT_DIR, `enrich-${today}${suffix}.md`);
writeFileSync(reportPath, L.join("\n") + "\n", "utf-8");
// Maschinenlesbar für die Review-Ansicht (confidence/reasoning stehen nicht im Frontmatter).
writeFileSync(
  resolve(REPORT_DIR, `enrich-${today}${suffix}.json`),
  JSON.stringify(
    {
      date: today,
      model: MODEL,
      write: WRITE,
      results: ok.map((r) => ({
        slug: r.slug,
        confidence: r.out!.confidence,
        uncertainFields: r.out!.uncertainFields,
        missingInfo: r.out!.missingInfo,
        reasoning: r.out!.reasoning,
      })),
    },
    null,
    2,
  ) + "\n",
  "utf-8",
);
console.log(`\nReport: ${reportPath}`);
if (failed.length) process.exitCode = 1;
