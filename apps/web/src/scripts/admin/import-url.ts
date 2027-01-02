/**
 * Importiert Rezepte von Webseiten (Chefkoch, Swissmilk, Betty Bossi, Blogs …)
 * über das eingebettete schema.org/Recipe JSON-LD.
 *
 *   pnpm admin:import-url <url> [<url> …]
 *   pnpm admin:import-url <url> --dry-run     # nur anzeigen, nichts schreiben
 *
 * Übernommen werden Titel, Zutaten, Portionen, Zeiten und die Schritte.
 * Bilder und Beschreibung werden bewusst NICHT übernommen (Urheberrecht).
 * Die Schritte stehen in der Datei, die öffentliche Seite zeigt wegen `source`
 * aber nur einen Link zum Original (siehe pages/recipes/[slug].astro).
 *
 * Findet das Skript kein JSON-LD, legt es ein Rezept nur mit Titel + Link an.
 */
import { readdirSync, readFileSync } from "fs";
import { join } from "path";
import { extractRecipe } from "../../lib/content/web-import";
import { saveRecipeToFile } from "../../lib/content/save-recipe";

const argv = process.argv.slice(2);
const DRY_RUN = argv.includes("--dry-run");
const urls = argv.filter((a) => !a.startsWith("--"));

if (urls.length === 0) {
  console.error("Aufruf: pnpm admin:import-url <url> [<url> …] [--dry-run]");
  process.exit(1);
}

const CONTENT_DIR = join(process.cwd(), "src", "content", "recipes");

/** slug → source.url aller bestehenden Rezepte, um Doppel-Importe zu verhindern. */
function existingSources(): Map<string, string> {
  const map = new Map<string, string>();
  for (const file of readdirSync(CONTENT_DIR)) {
    if (!file.endsWith(".md")) continue;
    const m = readFileSync(join(CONTENT_DIR, file), "utf-8").match(/^source:\n\s+url:\s*"?([^"\n]+)"?/m);
    if (m) map.set(normalizeUrl(m[1]), file.replace(/\.md$/, ""));
  }
  return map;
}

function normalizeUrl(u: string): string {
  const url = new URL(u);
  url.hash = "";
  return url.toString().replace(/\/$/, "");
}

async function fetchHtml(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; recipe-import/1.0)",
      Accept: "text/html,application/xhtml+xml",
      "Accept-Language": "de-CH,de;q=0.9",
    },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
  return res.text();
}

const known = existingSources();
let failed = 0;

for (const input of urls) {
  let url: string;
  try {
    url = normalizeUrl(input);
  } catch {
    console.error(`✗ Keine gültige URL: ${input}`);
    failed++;
    continue;
  }

  const dup = known.get(url);
  if (dup) {
    console.log(`• Schon importiert: ${url} → src/content/recipes/${dup}.md`);
    continue;
  }

  try {
    const recipe = extractRecipe(await fetchHtml(url), url);
    const { structured, ...data } = recipe;

    console.log(`\n${structured ? "✓" : "⚠"} ${data.title}  (${data.source.name})`);
    if (!structured) {
      console.log("  Kein Rezept-JSON-LD gefunden → nur Titel und Link.");
    } else {
      console.log(
        `  ${data.ingredients.length} Zutaten, ${data.steps.length} Schritte, ` +
          `Portionen: ${data.servings ?? "–"}, Vorb.: ${data.prepTime ?? "–"} Min., Kochen: ${data.cookTime ?? "–"} Min.`,
      );
    }

    if (DRY_RUN) {
      for (const i of data.ingredients) {
        console.log(`    ${[i.amount, i.unit].filter(Boolean).join(" ").padStart(10)}  ${i.name}${i.note ? ` (${i.note})` : ""}`);
      }
      continue;
    }

    const { slug } = saveRecipeToFile({ ...data, tags: ["Web-Import"] });
    known.set(url, slug);
    console.log(`  → src/content/recipes/${slug}.md`);
    console.log(`  Planungsfelder: pnpm admin:enrich --write --slug ${slug}`);
  } catch (err) {
    failed++;
    console.error(`✗ ${url}: ${err instanceof Error ? err.message : String(err)}`);
  }
}

process.exit(failed ? 1 : 0);
