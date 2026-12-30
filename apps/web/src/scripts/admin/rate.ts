/**
 * Rezepte bewerten (pnpm admin:rate).
 *
 *   pnpm admin:rate                 Alle Rezepte, die in den letzten 21 Tagen
 *                                   geplant waren (rating.lastPlanned), der Reihe
 *                                   nach: "Gekocht?" → Status → Notiz.
 *   pnpm admin:rate --search curry  Rezept per Titel suchen und bewerten
 *                                   (für ausserhalb des Plans Gekochtes).
 *
 * Schreibt nur den rating-Block. Wer kocht, setzt lastCooked auf heute.
 * Danach: committen und pushen, damit die Bewertung online ist.
 */
import { confirm, input, select } from "@inquirer/prompts";
import path from "path";
import { fileURLToPath } from "url";
import { loadRecipes, writeRecipeRating, type RecipeRef } from "../../lib/content/rating-frontmatter";
import { RATING_LABELS, today } from "../../lib/recipe-rating";
import type { RatingStatus } from "../../lib/recipe-taxonomy";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const contentDir = path.resolve(__dirname, "../../content/recipes");

const PLANNED_WINDOW_DAYS = 21;

const argv = process.argv.slice(2);
const searchIdx = argv.indexOf("--search");
const searchMode = searchIdx >= 0;
const searchArg = searchMode ? argv.slice(searchIdx + 1).filter((a) => !a.startsWith("--")).join(" ") : "";

function fold(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ß/g, "ss");
}

function daysAgo(date: string): number {
  const d = new Date(`${date}T00:00:00`);
  const t = new Date(`${today()}T00:00:00`);
  return Math.round((t.getTime() - d.getTime()) / 86_400_000);
}

/** Status + Notiz abfragen und schreiben. lastCooked = heute. */
async function rate(recipe: RecipeRef): Promise<void> {
  const current = recipe.rating;
  const keepLabel =
    current.status === "untested" ? "ungetestet lassen" : `unverändert lassen (${RATING_LABELS[current.status]})`;
  const status = await select<RatingStatus>({
    message: "Wie war's?",
    choices: [
      { name: "Favorit", value: "favorite" },
      { name: "gut", value: "good" },
      { name: "geht so", value: "okay" },
      { name: "nie wieder", value: "never" },
      { name: keepLabel, value: current.status },
    ],
    default: current.status === "untested" ? undefined : current.status,
  });
  const notes = await input({
    message: "Notiz (optional, Enter = übernehmen):",
    default: current.notes ?? "",
  });

  writeRecipeRating(recipe.path, { ...current, status, lastCooked: today(), notes });
  recipe.rating = { ...current, status, lastCooked: today(), notes: notes.trim() || undefined };
  console.log(`  ✓ ${recipe.title}: ${RATING_LABELS[status]}, gekocht ${today()}\n`);
}

async function planned(recipes: RecipeRef[]): Promise<number> {
  const list = recipes
    .filter((r) => r.rating.lastPlanned && daysAgo(r.rating.lastPlanned) >= 0 && daysAgo(r.rating.lastPlanned) <= PLANNED_WINDOW_DAYS)
    .sort((a, b) => a.rating.lastPlanned!.localeCompare(b.rating.lastPlanned!) || a.title.localeCompare(b.title, "de"));

  if (!list.length) {
    console.log(`Keine Rezepte mit rating.lastPlanned in den letzten ${PLANNED_WINDOW_DAYS} Tagen.`);
    console.log(`Ausserhalb des Plans gekocht? → pnpm admin:rate --search <titel>`);
    return 0;
  }

  console.log(`${list.length} Rezepte in den letzten ${PLANNED_WINDOW_DAYS} Tagen geplant:\n`);
  let n = 0;
  for (const r of list) {
    const already = r.rating.lastCooked && r.rating.lastCooked >= r.rating.lastPlanned! ? ` · gekocht ${r.rating.lastCooked}` : "";
    console.log(`▸ ${r.title}  (geplant ${r.rating.lastPlanned}, ${RATING_LABELS[r.rating.status]}${already})`);
    const cooked = await confirm({ message: "Gekocht?", default: false });
    if (!cooked) {
      console.log("");
      continue;
    }
    await rate(r);
    n++;
  }
  return n;
}

async function search(recipes: RecipeRef[]): Promise<number> {
  let n = 0;
  let query = searchArg;
  while (true) {
    if (!query) query = await input({ message: "Rezept suchen (Titel, leer = fertig):" });
    if (!query.trim()) return n;
    const q = fold(query.trim());
    const hits = recipes.filter((r) => fold(r.title).includes(q)).sort((a, b) => a.title.localeCompare(b.title, "de"));

    if (!hits.length) {
      console.log(`  Nichts gefunden für "${query}".\n`);
    } else {
      const recipe =
        hits.length === 1
          ? hits[0]
          : await select<RecipeRef | null>({
              message: `${hits.length} Treffer:`,
              choices: [
                ...hits.map((r) => ({ name: `${r.title}  (${RATING_LABELS[r.rating.status]})`, value: r })),
                { name: "— keins davon —", value: null },
              ],
              pageSize: 15,
            });
      if (recipe) {
        console.log(`▸ ${recipe.title}  (${RATING_LABELS[recipe.rating.status]})`);
        await rate(recipe);
        n++;
      }
    }
    query = "";
  }
}

try {
  const recipes = loadRecipes(contentDir);
  const n = searchMode ? await search(recipes) : await planned(recipes);
  if (n > 0) {
    console.log(`${n} Bewertung${n === 1 ? "" : "en"} gespeichert. Zum Veröffentlichen committen und pushen:`);
    console.log(`  git add src/content/recipes && git commit -m "Bewertungen ${today()}" && git push`);
  }
} catch (err) {
  if (err instanceof Error && err.name === "ExitPromptError") {
    console.log("\nAbgebrochen. Bereits gespeicherte Bewertungen bleiben erhalten.");
    process.exit(0);
  }
  throw err;
}
