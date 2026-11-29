/**
 * Manuelle Entscheidungen für normalize-recipes.ts.
 * Haben Vorrang vor Mapping und Heuristik und bleiben bei jedem Lauf erhalten.
 * Schlüssel sind Dateinamen in src/content/recipes/.
 */
import type { RecipeCategory } from "../../lib/recipe-taxonomy";

export interface CategoryOverride {
  category: RecipeCategory;
  /** Zusätzliche Tags (werden nicht als „Kategorie-Tag“ entfernt oder gemeldet). */
  addTags?: string[];
  note?: string;
}

// Kategorie-Entscheidungen. Datei → Kategorie
export const CATEGORY_OVERRIDES: Record<string, CategoryOverride> = {
  // Runde 1
  "flammkuchen.md": { category: "Hauptgericht" },
  "familienmenu-einfaches-linsendahl.md": { category: "Hauptgericht" },
  "risotto-cacio-e-pepe-mit-limette.md": { category: "Hauptgericht" },
  "vegetarische-jackfruit-ribs.md": { category: "Hauptgericht" },
  "sauerteig-starter.md": { category: "Backen" },
  "pancake.md": { category: "Frühstück" },
  "polentaschnitten.md": { category: "Hauptgericht", addTags: ["Beilage"], note: "Hauptgericht und Beilage" },
  "bananen-karotten-muffins.md": { category: "Backen" },
  "zimtsterne-zuckerfrei.md": { category: "Kuchen & Dessert" },

  // Runde 2: Salate unter Beilage → Salat (+ Tag Beilage)
  "asia-brokkoli-salat-soja-und-sauer.md": { category: "Salat", addTags: ["Beilage"] },
  "warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md": { category: "Salat", addTags: ["Beilage"] },
  "bulgursalat.md": { category: "Salat", addTags: ["Beilage"] },
  "panzanella-italienischer-brotsalat.md": { category: "Salat", addTags: ["Beilage"] },
  // Salate, die als ganze Mahlzeit taugen
  "kisir.md": { category: "Salat", addTags: ["Als Hauptgericht"] },
  "panzanella-mit-linsen-und-gegrillten-pfirsichen.md": { category: "Salat", addTags: ["Als Hauptgericht"] },
  "papayasalat-mit-kohlrabi-anstatt-papaya.md": { category: "Salat", addTags: ["Als Hauptgericht"] },
  // Suppen
  "paitan-style-vegi-ramen-lemon-mediteranian.md": { category: "Suppe & Eintopf" },
  "clear-style-ramen-mediterranean-lemon.md": { category: "Suppe & Eintopf" },
  "vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md": { category: "Suppe & Eintopf" },
  "vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md": { category: "Suppe & Eintopf" },
  // Hauptgerichte aus „Appetizers/Snacks“
  "deconstructed-falafel.md": { category: "Hauptgericht" },
  "falafal-mit-salaten.md": { category: "Hauptgericht" },
  "garlic-tofu-a-la-garlic-shrimps-chili-ol.md": { category: "Hauptgericht" },
  "gefullte-auberginenrollen-mit-curry-kokos-dal.md": { category: "Hauptgericht" },
  "orange-chicken.md": { category: "Hauptgericht" },
  "ramen-tofu-by-vegantanmen.md": { category: "Hauptgericht" },
  "vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md": { category: "Hauptgericht" },
  // Saucen
  "spanische-aolio-mit-paprika.md": { category: "Sauce & Dip" },
  "steinpilzcreme-mit-getrockneten-steinpilzen.md": { category: "Sauce & Dip" },
  "pilzsauce-mit-apfelstucken.md": { category: "Sauce & Dip" },
  "dijon-senfsauce.md": { category: "Sauce & Dip", addTags: ["Prüfen"], note: "Schritte identisch mit Pfeffersauce mit Sherry – vermutlich Import-Fehler" },
  // Brot
  "focaccia.md": { category: "Brot & Gebäck" },
  "schnittlauch-oder-kressebrot.md": { category: "Brot & Gebäck" },
  "pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md": { category: "Brot & Gebäck" },
  // Beilagen / Snacks
  "patatas-bravas.md": { category: "Beilage" },
  "bratkartoffeln-im-ofen.md": { category: "Beilage" },
  "veganer-lachsersatz.md": { category: "Beilage" },
  "brokkolini-auf-selbstgemachten-pilzketchup.md": { category: "Vorspeise & Snack" },
};

/**
 * Duplikate: `remove` wird mit --write gelöscht, seine Tags werden in `keep`
 * übernommen. Alle übrigen Felder von `keep` bleiben unverändert.
 */
export const DUPLICATE_MERGES: { keep: string; remove: string }[] = [
  { keep: "cremige-tomaten-knoblauch-pasta.md", remove: "cremige-tomaten-knoblauch-pasta-1.md" },
  { keep: "orzo-onepot-paprika-sahne-haehnchen.md", remove: "orzo-onepot-paprika-sahne-haehnchen-1.md" },
  { keep: "zucchini-pfannenbrot-ohne-hefe.md", remove: "zucchini-pfannenbrot-ohne-hefe-1.md" },
  { keep: "selbstgemachte-kartoffel-smileys.md", remove: "kartoffel-smileys-selbst-gemacht.md" },
  { keep: "kokos-limetten-tofu.md", remove: "kokos-tofu-curry.md" },
];

/** Paare, die bewusst getrennt bleiben (Varianten). Erscheinen nicht mehr als Duplikat. */
export const KNOWN_DISTINCT: [string, string][] = [
  ["garlic-tofu-a-la-garlic-shrimps-tomaten.md", "garlic-tofu-a-la-garlic-shrimps-weisswein.md"],
  ["garlic-tofu-a-la-garlic-shrimps-chili-ol.md", "garlic-tofu-a-la-garlic-shrimps-weisswein.md"],
  ["garlic-tofu-a-la-garlic-shrimps-chili-ol.md", "garlic-tofu-a-la-garlic-shrimps-tomaten.md"],
  ["chicken-with-cashew-nuts.md", "gong-bao-ji-ding-meets-chicken-with-cashew-nuts.md"],
  ["sauerteig-brot-weizenweissmehl-dinkelmehl-und-roggenvollkorn.md", "sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md"],
  ["dijon-senfsauce.md", "pfeffersauce-mit-sherry.md"],
  ["baked-beans-griechisch-inspiriert.md", "baked-beans.md"],
  ["bbq-sauce-chinesisch-inspiriert.md", "bbq-sauce.md"],
  ["familenmenu-hummus.md", "hummus.md"],
  ["ramen-tofu-by-vegantanmen.md", "ramen-tofu.md"],
  ["panzanella-italienischer-brotsalat.md", "panzanella-mit-linsen-und-gegrillten-pfirsichen.md"],
  ["kurbisrisotto.md", "risotto-ohne-ruhren.md"],
  ["ganzer-blumenkohl-gerostet.md", "im-ganzen-gerosteter-blumenkohl.md"],
  ["karamellisierte-zwiebel-pasta.md", "pasta-mit-karamellisierten-zwiebeln.md"],
  ["kokos-limetten-tofu.md", "scharfer-kokos-erdnuss-tofu.md"],
  ["kokos-tofu-curry.md", "scharfer-kokos-erdnuss-tofu.md"],
  ["cremiges-mango-tofu-curry.md", "kokos-tofu-curry.md"],
  ["gebratener-tofu-in-wuerziger-ingwer-sojasosse.md", "knuspriger-tofu-in-wuerziger-sojasosse.md"],
];

/** Synonym-Themen, die bewusst getrennt bleiben (nicht mehr als Vorschlag melden). */
export const SYNONYM_THEMES_DECIDED = ["Hefe", "Weihnachten", "Herzhaft/würzig", "Fladenbrot", "Alltag & Einfach", "Zucker", "Gluten", "Englische Tags", "One Pot / eine Pfanne", "Kinder & Familie", "Vegan/pflanzlich", "Ofen (→ planning.method)"];

/**
 * Tags, die wie eine Kategorie heissen, aber bewusst bleiben dürfen
 * (z. B. „Frühstück“ bei einem Kuchen: Info für den Essensplaner).
 * Werden nicht mehr in der Review-Liste gemeldet.
 */
export const ALLOWED_CATEGORY_TAGS = ["Frühstück", "Snack", "Fingerfood", "Backen", "Eintopf"];
