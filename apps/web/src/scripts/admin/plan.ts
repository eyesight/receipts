/**
 * Essensplaner (pnpm admin:plan). Regeln: docs/planner-rules.md
 *
 *   pnpm admin:plan                  Plan mit Standardgrössen vorschlagen
 *   pnpm admin:plan --batch 5 --fresh 3 --new 2
 *   pnpm admin:plan --kids           Rezepte mit kidFriendly "no" ausschliessen
 *   pnpm admin:plan --date 2027-01-03
 *
 * Der Vorschlag lässt sich Slot für Slot neu würfeln. Beim Übernehmen wird bei
 * jedem gewählten Rezept rating.lastPlanned gesetzt und der Plan unter
 * plans/<datum>.md gespeichert. Zwei Wochen später fragt `pnpm admin:rate`
 * genau diese Rezepte ab.
 */
import { input, select } from "@inquirer/prompts";
import path from "path";
import { fileURLToPath } from "url";
import { SLOT_SECTIONS } from "../../lib/content/plan-files";
import { PLAN_DEFAULTS, describe, loadCandidates, orderSlots, savePlan } from "../../lib/content/plan-service";
import { buildPlan, pickForSlot, poolSizes, withNotes, type PlanCandidate, type PlanOptions, type PlanSlot } from "../../lib/planner";
import { today } from "../../lib/recipe-rating";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const contentDir = path.resolve(__dirname, "../../content/recipes");
const plansDir = path.resolve(__dirname, "../../../../../plans");

// ─── Optionen ─────────────────────────────────────────────────────────────────


const argv = process.argv.slice(2);
const opt = (name: string) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : undefined;
};
function count(name: string, def: number): number {
  const v = opt(name);
  if (v === undefined) return def;
  const n = Number(v);
  if (!Number.isInteger(n) || n < 0) {
    console.error(`${name} braucht eine Zahl ≥ 0.`);
    process.exit(1);
  }
  return n;
}
const date = opt("--date") ?? today();
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
  console.error("--date im Format YYYY-MM-DD.");
  process.exit(1);
}
const opts: PlanOptions = {
  batch: count("--batch", PLAN_DEFAULTS.batch),
  fresh: count("--fresh", PLAN_DEFAULTS.fresh),
  newCount: count("--new", PLAN_DEFAULTS.newCount),
  date,
  excludeNotKidFriendly: argv.includes("--kids"),
};
if (opts.newCount > opts.fresh) {
  console.error("--new ist Teil von --fresh und darf nicht grösser sein.");
  process.exit(1);
}

// ─── Daten ────────────────────────────────────────────────────────────────────

const data = loadCandidates(contentDir);
const candidates = data.list;

// ─── Anzeige ──────────────────────────────────────────────────────────────────

const SECTIONS = SLOT_SECTIONS;

function printPlan(slots: PlanSlot[]): void {
  let n = 0;
  console.log(`\nPlan für ${date}`);
  for (const s of SECTIONS) {
    const list = slots.filter((x) => x.kind === s.kind);
    if (!list.length) continue;
    console.log(`\n${s.title}`);
    for (const slot of list) {
      n++;
      console.log(`  ${String(n).padStart(2)}. ${slot.recipe.title}  (${describe(slot.recipe)})`);
      for (const note of slot.notes) console.log(`      ↳ ${note}`);
    }
  }
  console.log("");
}

const ordered = (slots: PlanSlot[]) => orderSlots(slots);

// ─── Ablauf ───────────────────────────────────────────────────────────────────

function fold(s: string): string {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

async function chooseSlot(slots: PlanSlot[], message: string): Promise<number | null> {
  const list = ordered(slots);
  const i = await select<number>({
    message,
    choices: [
      ...list.map((s, i) => ({ name: `${i + 1}. ${s.recipe.title}`, value: i })),
      { name: "— zurück —", value: -1 },
    ],
    pageSize: 20,
  });
  return i < 0 ? null : slots.indexOf(list[i]);
}

async function main(): Promise<void> {
  const pools = poolSizes(candidates, opts);
  console.log(
    `Mögliche Rezepte: Batch ${pools.batch} · frisch ${pools.fresh} · neu ${pools.new}` +
      (opts.excludeNotKidFriendly ? " (ohne nicht kindertaugliche)" : ""),
  );

  let { slots, missing } = buildPlan(candidates, opts);

  while (true) {
    printPlan(slots);
    for (const m of missing) console.log(`⚠ ${m.count}× ${m.kind}: keine passenden Rezepte mehr.\n`);

    const action = await select<string>({
      message: "Was jetzt?",
      choices: [
        { name: "Übernehmen", value: "accept" },
        { name: "Ein Rezept neu würfeln", value: "reroll" },
        { name: "Ein Rezept selbst wählen (Suche)", value: "search" },
        { name: "Alles neu würfeln", value: "all" },
        { name: "Abbrechen (nichts speichern)", value: "cancel" },
      ],
    });

    if (action === "cancel") {
      console.log("Abgebrochen. Nichts gespeichert.");
      return;
    }
    if (action === "all") {
      ({ slots, missing } = buildPlan(candidates, opts));
      continue;
    }
    if (action === "reroll") {
      const idx = await chooseSlot(slots, "Welches Rezept ersetzen?");
      if (idx === null) continue;
      const others = slots.filter((_, i) => i !== idx);
      // Das bisherige Rezept nicht gleich wieder ziehen.
      const exclude = [...others, { kind: slots[idx].kind, recipe: slots[idx].recipe }];
      const next = pickForSlot(slots[idx].kind, candidates, exclude, opts);
      if (!next) {
        console.log("  Keine andere passende Alternative.");
        continue;
      }
      slots = withNotes(slots.map((s, i) => (i === idx ? { kind: s.kind, recipe: next } : s)), opts);
      continue;
    }
    if (action === "search") {
      const idx = await chooseSlot(slots, "Welches Rezept ersetzen?");
      if (idx === null) continue;
      const q = fold((await input({ message: "Titel suchen:" })).trim());
      if (!q) continue;
      const taken = new Set(slots.map((s) => s.recipe.slug));
      const hits = candidates
        .filter((c) => c.status !== "never" && !taken.has(c.slug) && fold(c.title).includes(q))
        .sort((a, b) => a.title.localeCompare(b.title, "de"));
      if (!hits.length) {
        console.log("  Nichts gefunden.");
        continue;
      }
      const pick = await select<PlanCandidate | null>({
        message: `${hits.length} Treffer:`,
        choices: [
          ...hits.map((c) => ({ name: `${c.title}  (${describe(c)})`, value: c })),
          { name: "— keins davon —", value: null },
        ],
        pageSize: 15,
      });
      if (!pick) continue;
      // Eigene Wahl ist erlaubt, auch wenn sie die Regeln nicht erfüllt.
      if (slots[idx].kind === "batch" && !(pick.freezable === "yes" || pick.freezable === "partial")) {
        console.log(`  Hinweis: "${pick.title}" ist nicht als einfrierbar markiert.`);
      }
      slots = withNotes(slots.map((s, i) => (i === idx ? { kind: s.kind, recipe: pick } : s)), opts);
      continue;
    }

    // accept
    const file = savePlan(data, plansDir, opts, slots);

    const rel = path.relative(path.resolve(plansDir, ".."), file);
    console.log(`✓ ${slots.length} Rezepte geplant (lastPlanned = ${date}), Plan gespeichert: ${rel}`);
    console.log("Zum Veröffentlichen (Seite /plan) committen und pushen:");
    console.log(`  git add plans apps/web/src/content/recipes && git commit -m "Plan ${date}" && git push`);
    return;
  }
}

try {
  await main();
} catch (err) {
  if (err instanceof Error && err.name === "ExitPromptError") {
    console.log("\nAbgebrochen. Nichts gespeichert.");
    process.exit(0);
  }
  throw err;
}
