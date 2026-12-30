/**
 * Übersicht über Bewertungen und Planungs-Tags (pnpm admin:stats).
 */
import path from "path";
import { fileURLToPath } from "url";
import { loadRecipes } from "../../lib/content/rating-frontmatter";
import { RATING_LABELS, isFreezable, isProven } from "../../lib/recipe-rating";
import { RATING_STATUSES } from "../../lib/recipe-taxonomy";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const contentDir = path.resolve(__dirname, "../../content/recipes");

const recipes = loadRecipes(contentDir);
const pad = (s: string | number, n: number) => String(s).padStart(n);

console.log(`\n${recipes.length} Rezepte\n`);

console.log("Bewertung");
for (const s of RATING_STATUSES) {
  const n = recipes.filter((r) => r.rating.status === s).length;
  console.log(`  ${RATING_LABELS[s].padEnd(12)}${pad(n, 5)}`);
}

const pool = recipes.filter((r) => isProven(r.rating.status) && isFreezable(r.data.planning?.freezable));
const poolYes = pool.filter((r) => r.data.planning?.freezable === "yes").length;
console.log("\nBatch-Abend-Pool (bewährt + einfriertauglich)");
console.log(`  gesamt      ${pad(pool.length, 5)}   (ganz: ${poolYes}, teilweise: ${pool.length - poolYes})`);

const aiTagged = recipes.filter((r) => r.data.planning?.aiTagged);
const unreviewed = aiTagged.filter((r) => r.data.planning.aiTagged.reviewed === false).length;
console.log("\nKI-Tags");
console.log(`  ungeprüft   ${pad(unreviewed, 5)}   (von ${aiTagged.length} getaggten, Review: /admin/review)`);
console.log(`  ohne Tags   ${pad(recipes.length - aiTagged.length, 5)}\n`);
