# Rezept-Normalisierung – 2026-11-29

Modus: **WRITE (Änderungen geschrieben)**  
Skript: `apps/web/src/scripts/admin/normalize-recipes.ts`

## Zusammenfassung

| | Anzahl |
|---|---:|
| Rezepte gesamt | 226 |
| Dateien mit Änderungen | 192 |
| davon Kategorie geändert | 168 |
| davon Tags geändert | 33 |
| Tags umgeschrieben (Gross/klein) | 55 |
| Tag-Duplikate entfernt | 0 |
| Kategorie-Tags entfernt | 26 |
| Tags ergänzt | 1 |
| Kategorie manuell festgelegt | 9 |
| Review: mehrdeutige Kategorien | 0 |
| Review: unbekannte/fehlende Kategorien | 0 |
| Review: Kategorie passt evtl. nicht zum Inhalt | 28 |
| Review: Kategorie-Tags behalten (weichen von Kategorie ab) | 18 |
| Review: Synonym-Gruppen | 27 |
| Review: mögliche Duplikat-Paare | 23 |
| Dateien geschrieben | 192 |

### Kategorie-Verteilung danach

| Kategorie | Rezepte |
|---|---:|
| Hauptgericht | 134 |
| Sauce & Dip | 29 |
| Vorspeise & Snack | 22 |
| Beilage | 15 |
| Brot & Gebäck | 10 |
| Kuchen & Dessert | 6 |
| Salat | 3 |
| Suppe & Eintopf | 3 |
| Backen | 2 |
| Frühstück | 2 |

System-Tags (`ocr`, `Samsung Food Import`) bleiben unverändert und werden in der UI ausgeblendet.

## Review-Liste

Hier wird nichts automatisch geändert. Bitte entscheiden.

### 0. Manuell festgelegt (CATEGORY_OVERRIDES)

| Datei | Titel | Alt | Neu | Notiz |
|---|---|---|---|---|
| [bananen-karotten-muffins.md](../apps/web/src/content/recipes/bananen-karotten-muffins.md) | Bananen-Karotten-Muffins | Backen | Backen |  |
| [familienmenu-einfaches-linsendahl.md](../apps/web/src/content/recipes/familienmenu-einfaches-linsendahl.md) | Familienmenu: Einfaches Linsendahl | Appetizers | Hauptgericht |  |
| [flammkuchen.md](../apps/web/src/content/recipes/flammkuchen.md) | Flammkuchen | Appetizers | Hauptgericht |  |
| [pancake.md](../apps/web/src/content/recipes/pancake.md) | Pancake | Desserts | Frühstück |  |
| [polentaschnitten.md](../apps/web/src/content/recipes/polentaschnitten.md) | Polentaschnitten | Desserts | Hauptgericht | Hauptgericht und Beilage |
| [risotto-cacio-e-pepe-mit-limette.md](../apps/web/src/content/recipes/risotto-cacio-e-pepe-mit-limette.md) | Risotto Cacio e Pepe mit Limette | Appetizers | Hauptgericht |  |
| [sauerteig-starter.md](../apps/web/src/content/recipes/sauerteig-starter.md) | Sauerteig Starter | Desserts | Backen |  |
| [vegetarische-jackfruit-ribs.md](../apps/web/src/content/recipes/vegetarische-jackfruit-ribs.md) | Vegetarische Jackfruit «Ribs» | Appetizers | Hauptgericht |  |
| [zimtsterne-zuckerfrei.md](../apps/web/src/content/recipes/zimtsterne-zuckerfrei.md) | Zimtsterne (zuckerfrei) | Gebäck | Kuchen & Dessert |  |

### 1. Mehrdeutige Kategorien (nicht gemappt)

Keine.

### 2. Kategorie passt evtl. nicht zum Inhalt

Heuristik auf den Titel-Kopf (Teil vor „mit“, „an“, „–“ …). Das Mapping wird trotzdem angewendet; der Vorschlag ist nur ein Hinweis.

| Datei | Titel | Alt | Nach Mapping | Vorschlag | Hinweis |
|---|---|---|---|---|---|
| [asia-brokkoli-salat-soja-und-sauer.md](../apps/web/src/content/recipes/asia-brokkoli-salat-soja-und-sauer.md) | Asia Brokkoli Salat – Soja und Sauer | Side Dishes | Beilage | **Salat** | Titel deutet auf andere Kategorie hin |
| [bulgursalat.md](../apps/web/src/content/recipes/bulgursalat.md) | Bulgursalat | Side Dishes | Beilage | **Salat** | Titel deutet auf andere Kategorie hin |
| [panzanella-italienischer-brotsalat.md](../apps/web/src/content/recipes/panzanella-italienischer-brotsalat.md) | Panzanella – Italienischer Brotsalat | Side Dishes | Beilage | **Salat** | Titel deutet auf andere Kategorie hin |
| [pilzsauce-mit-apfelstucken.md](../apps/web/src/content/recipes/pilzsauce-mit-apfelstucken.md) | Pilzsauce mit Apfelstücken | Side Dishes | Beilage | **Sauce & Dip** | Titel deutet auf andere Kategorie hin |
| [warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md](../apps/web/src/content/recipes/warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md) | Warmer Asia Brokkoli Salat mit Soja/Miso-Sauce | Side Dishes | Beilage | **Salat** | Titel deutet auf andere Kategorie hin |
| [kisir.md](../apps/web/src/content/recipes/kisir.md) | Kisir | Dinner | Hauptgericht | **Salat** | Titel deutet auf andere Kategorie hin |
| [paitan-style-vegi-ramen-lemon-mediteranian.md](../apps/web/src/content/recipes/paitan-style-vegi-ramen-lemon-mediteranian.md) | Paitan Style Vegi Ramen – Lemon Mediteranian | Dinner | Hauptgericht | **Suppe & Eintopf** | Titel deutet auf andere Kategorie hin |
| [panzanella-mit-linsen-und-gegrillten-pfirsichen.md](../apps/web/src/content/recipes/panzanella-mit-linsen-und-gegrillten-pfirsichen.md) | Panzanella mit Linsen und gegrillten Pfirsichen | Dinner | Hauptgericht | **Salat** | Titel deutet auf andere Kategorie hin |
| [patatas-bravas.md](../apps/web/src/content/recipes/patatas-bravas.md) | Patatas Bravas | Dinner | Hauptgericht | **Vorspeise & Snack** | Titel deutet auf andere Kategorie hin |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | Vegetarische Pho mit Austernpilzen aus dem Ofen | Dinner | Hauptgericht | **Suppe & Eintopf** | Titel deutet auf andere Kategorie hin |
| [vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md](../apps/web/src/content/recipes/vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md) | Vegetarische Suppe – inspiriert von Peruanischer Chupe di Camarones | Main Course | Hauptgericht | **Suppe & Eintopf** | Titel deutet auf andere Kategorie hin |
| [brokkolini-auf-selbstgemachten-pilzketchup.md](../apps/web/src/content/recipes/brokkolini-auf-selbstgemachten-pilzketchup.md) | Brokkolini auf selbstgemachten Pilzketchup | Condiments And Sauces | Sauce & Dip | **?** | Titel klingt nicht nach Sauce/Dip |
| [veganer-lachsersatz.md](../apps/web/src/content/recipes/veganer-lachsersatz.md) | Veganer Lachsersatz | Condiments And Sauces | Sauce & Dip | **?** | Titel klingt nicht nach Sauce/Dip |
| [papayasalat-mit-kohlrabi-anstatt-papaya.md](../apps/web/src/content/recipes/papayasalat-mit-kohlrabi-anstatt-papaya.md) | "Papayasalat" mit Kohlrabi anstatt Papaya | Soups And Stews | Suppe & Eintopf | **Salat** | Titel deutet auf andere Kategorie hin |
| [vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md](../apps/web/src/content/recipes/vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md) | Vegetarische Capuns, in Suppe angerichtet, mit Orangenabrieb | Soups And Stews | Suppe & Eintopf | **Hauptgericht** | Titel deutet auf andere Kategorie hin |
| [clear-style-ramen-mediterranean-lemon.md](../apps/web/src/content/recipes/clear-style-ramen-mediterranean-lemon.md) | "Clear Style" Ramen – Mediterranean Lemon | Appetizers | Vorspeise & Snack | **Suppe & Eintopf** | Titel deutet auf andere Kategorie hin |
| [bratkartoffeln-im-ofen.md](../apps/web/src/content/recipes/bratkartoffeln-im-ofen.md) | Bratkartoffeln im Ofen | Appetizers | Vorspeise & Snack | **Beilage** | Titel deutet auf andere Kategorie hin |
| [deconstructed-falafel.md](../apps/web/src/content/recipes/deconstructed-falafel.md) | Deconstructed Falafel | Appetizers | Vorspeise & Snack | **Hauptgericht** | Titel deutet auf andere Kategorie hin |
| [falafal-mit-salaten.md](../apps/web/src/content/recipes/falafal-mit-salaten.md) | Falafal mit Salaten | Appetizers | Vorspeise & Snack | **Hauptgericht** | Titel deutet auf andere Kategorie hin |
| [focaccia.md](../apps/web/src/content/recipes/focaccia.md) | Focaccia | Snacks | Vorspeise & Snack | **Brot & Gebäck** | Titel deutet auf andere Kategorie hin |
| [garlic-tofu-a-la-garlic-shrimps-chili-ol.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-chili-ol.md) | Garlic Tofu (a la Garlic Shrimps) – Chili-Öl | Appetizers | Vorspeise & Snack | **Hauptgericht** | Titel deutet auf andere Kategorie hin |
| [gefullte-auberginenrollen-mit-curry-kokos-dal.md](../apps/web/src/content/recipes/gefullte-auberginenrollen-mit-curry-kokos-dal.md) | Gefüllte Auberginenrollen mit Curry-Kokos-Dal | Appetizers | Vorspeise & Snack | **Hauptgericht** | Titel deutet auf andere Kategorie hin |
| [orange-chicken.md](../apps/web/src/content/recipes/orange-chicken.md) | Orange "Chicken" | Snacks | Vorspeise & Snack | **Hauptgericht** | Titel deutet auf andere Kategorie hin |
| [pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md](../apps/web/src/content/recipes/pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md) | Pizzateig für Neapolitan-Style-Pizza aus dem Ofen zuhause | Snacks | Vorspeise & Snack | **Hauptgericht** | Titel deutet auf andere Kategorie hin |
| [ramen-tofu-by-vegantanmen.md](../apps/web/src/content/recipes/ramen-tofu-by-vegantanmen.md) | Ramen Tofu (by Vegantanmen) | Snacks | Vorspeise & Snack | **Hauptgericht** | Titel deutet auf andere Kategorie hin |
| [schnittlauch-oder-kressebrot.md](../apps/web/src/content/recipes/schnittlauch-oder-kressebrot.md) | Schnittlauch oder Kressebrot | Appetizers | Vorspeise & Snack | **Brot & Gebäck** | Titel deutet auf andere Kategorie hin |
| [spanische-aolio-mit-paprika.md](../apps/web/src/content/recipes/spanische-aolio-mit-paprika.md) | Spanische Aolio mit Paprika | Appetizers | Vorspeise & Snack | **Sauce & Dip** | Titel deutet auf andere Kategorie hin |
| [steinpilzcreme-mit-getrockneten-steinpilzen.md](../apps/web/src/content/recipes/steinpilzcreme-mit-getrockneten-steinpilzen.md) | Steinpilzcreme mit getrockneten Steinpilzen | Appetizers | Vorspeise & Snack | **Sauce & Dip** | Titel deutet auf andere Kategorie hin |

### 3. Kategorie-Tags, die behalten wurden

Diese Tags entsprechen einer Kategorie, aber nicht der des Rezepts. Sie wurden nicht entfernt, weil sie evtl. Information tragen (z. B. „Frühstück“ bei einem Kuchen). Tags, die mit der eigenen Kategorie übereinstimmen, wurden entfernt.

| Datei | Titel | Tag | Kategorie |
|---|---|---|---|
| [bananen-karotten-muffins.md](../apps/web/src/content/recipes/bananen-karotten-muffins.md) | Bananen-Karotten-Muffins | Frühstück | Backen |
| [bananen-karotten-muffins.md](../apps/web/src/content/recipes/bananen-karotten-muffins.md) | Bananen-Karotten-Muffins | Snack | Backen |
| [bananen-karotten-muffins.md](../apps/web/src/content/recipes/bananen-karotten-muffins.md) | Bananen-Karotten-Muffins | Fingerfood | Backen |
| [bananenkuchen-mit-kokos-zitronenglasur-und-frischkaese-frosting.md](../apps/web/src/content/recipes/bananenkuchen-mit-kokos-zitronenglasur-und-frischkaese-frosting.md) | Bananenkuchen mit Kokos, Zitronenglasur und Frischkäse-Frosting | Backen | Kuchen & Dessert |
| [cremiges-kidneybohnen-curry-mit-spinat.md](../apps/web/src/content/recipes/cremiges-kidneybohnen-curry-mit-spinat.md) | Cremiges Kidneybohnen-Curry mit Spinat | Eintopf | Hauptgericht |
| [der-einfachste-gesunde-fruehstueckskuchen.md](../apps/web/src/content/recipes/der-einfachste-gesunde-fruehstueckskuchen.md) | Der einfachste gesunde Frühstückskuchen | Frühstück | Kuchen & Dessert |
| [der-einfachste-gesunde-fruehstueckskuchen.md](../apps/web/src/content/recipes/der-einfachste-gesunde-fruehstueckskuchen.md) | Der einfachste gesunde Frühstückskuchen | Fingerfood | Kuchen & Dessert |
| [gemuese-wrap.md](../apps/web/src/content/recipes/gemuese-wrap.md) | Gemüse Wrap | Frühstück | Hauptgericht |
| [kaese-broetchen-wie-vom-baecker-mit-eingeschmuggelter-karottenpower.md](../apps/web/src/content/recipes/kaese-broetchen-wie-vom-baecker-mit-eingeschmuggelter-karottenpower.md) | Käse-Brötchen wie vom Bäcker - mit eingeschmuggelter Karottenpower | Backen | Brot & Gebäck |
| [karotten-nuggets-mit-kraeuterquark.md](../apps/web/src/content/recipes/karotten-nuggets-mit-kraeuterquark.md) | Karotten-Nuggets mit Kräuterquark | Fingerfood | Hauptgericht |
| [kartoffel-smileys-selbst-gemacht.md](../apps/web/src/content/recipes/kartoffel-smileys-selbst-gemacht.md) | Kartoffel Smileys selbst gemacht | Fingerfood | Beilage |
| [kartoffel-smileys-selbst-gemacht.md](../apps/web/src/content/recipes/kartoffel-smileys-selbst-gemacht.md) | Kartoffel Smileys selbst gemacht | Snack | Beilage |
| [naehrstoffreiches-twix-eis.md](../apps/web/src/content/recipes/naehrstoffreiches-twix-eis.md) | Nährstoffreiches Twix Eis | Snack | Kuchen & Dessert |
| [selbstgemachte-kartoffel-smileys.md](../apps/web/src/content/recipes/selbstgemachte-kartoffel-smileys.md) | Selbstgemachte Kartoffel Smileys | Snack | Beilage |
| [selbstgemachte-kartoffel-smileys.md](../apps/web/src/content/recipes/selbstgemachte-kartoffel-smileys.md) | Selbstgemachte Kartoffel Smileys | Fingerfood | Beilage |
| [zimtsterne-zuckerfrei.md](../apps/web/src/content/recipes/zimtsterne-zuckerfrei.md) | Zimtsterne (zuckerfrei) | Frühstück | Kuchen & Dessert |
| [zopf.md](../apps/web/src/content/recipes/zopf.md) | Zopf | Backen | Brot & Gebäck |
| [zucchini-kastenkuchen-suess-oder-herzhaft.md](../apps/web/src/content/recipes/zucchini-kastenkuchen-suess-oder-herzhaft.md) | Zucchini-Kastenkuchen – süß oder herzhaft | Backen | Kuchen & Dessert |

### 4. Synonym-Vorschläge für Tags

Nicht zusammengeführt. Zahl = Anzahl Rezepte nach der Normalisierung.

| Thema | Tags |
|---|---|
| Kinder & Familie | Kinderrezept (7), Kinderrezepte (1), Kinderküche (3), Kinder (3), Kindergericht (1), Kinderfreundlich (1), Familienküche (13), Familienrezept (5), Familienrezepte (1), Familienessen (2), Familienfreundlich (1), Gemüseverstecker (4), Kleinkind (1), Nach der Schule (2), Schulsnack (1), Brotbox (1) |
| Baby | Babykost (2), Beikost (1), BLW (1), Babyfreundlich (1) |
| Schnell | Schnell (33), Schnelles Rezept (1), Schnelles Gericht (1), Schnelle Küche (1), Schnelles Abendessen (1), Blitzrezept (1), Unter 15 Minuten (1), Unter 30 Minuten (1), Feierabendküche (1), Wochentag (1) |
| Alltag & Einfach | Einfach (17), Einfaches Rezept (1), Alltagsküche (4), Alltagsgericht (1), Hausmannskost (1) |
| Vegan/pflanzlich | Vegan (30), Veganer (1), Vegane Küche (1), Pflanzlich (3), Pflanzenbasiert (1) |
| Protein | Proteinreich (8), High-Protein (1), Highprotein (1) |
| Zucker | Zuckerfrei (4), Zuckerfrei möglich (1), Ohne Industriezucker (1), Ohne raffinierten Zucker (1) |
| Gluten | Glutenfrei (2), Glutenfrei möglich (2), Glutenarm möglich (1) |
| Low Carb | Lowcarb (1), Low-Carb (1) |
| Meal Prep | Meal Prep (7), Meal-Prep (3), Mealprep (1) |
| Einfrieren (→ planning.freezable) | Einfrieren (2), Einfrierbar (2) |
| One Pot / eine Pfanne | One Pot (4), OnePot (2), Ein-Pfannen-Gericht (2), Einpfannengericht (1), Pfannengericht (4) |
| Ofen (→ planning.method) | Ofengericht (6), Backofen (1), Gebacken (2), Ofenzauberer (1), Überbacken (1), Ofengemüse (1) |
| Pasta/Nudeln | Pasta (15), Nudeln (4) |
| Kartoffel | Kartoffel (2), Kartoffeln (8) |
| Reis | Reis (5), Reisgerichte (2) |
| Kokos | Kokos (4), Kokosmilch (2) |
| Cashew | Cashew (1), Cashews (1) |
| Shawarma | Shawarma (1), Schawarma (1) |
| Herzhaft/würzig | Herzhaft (2), Pikant (1), Würzig (1) |
| Italienisch | Italienisch (8), Italienisch inspiriert (1) |
| Indisch | Indisch (2), Indisch inspiriert (1) |
| Sushi | Sushi (1), Sushi-inspiriert (1) |
| Fladenbrot | Fladenbrot (1), Fladen (1), Pfannenbrot (2) |
| Hefe | Hefefrei (3), Hefe (1), Hefeteig (1) |
| Weihnachten | Weihnachten (1), Advent (1), Plätzchen (1) |
| Englische Tags | Traditional (2), Comfort Food (1), Streetfood (1) |

### 5. Mögliche Duplikate

Nichts gelöscht. Ähnlichkeit = Jaccard-Index über Wörter aus Titel, Zutatennamen bzw. Schritt-Texten (0–1). Varianten eines Grundrezepts (z. B. Garlic Tofu) tauchen hier bewusst mit auf.

#### Cremige Tomaten-Knoblauch-Pasta ↔ Cremige Tomaten-Knoblauch-Pasta

Gleicher Titel · Titel 1.00 · Zutaten 1.00 · Schritte 1.00

| | [cremige-tomaten-knoblauch-pasta-1.md](../apps/web/src/content/recipes/cremige-tomaten-knoblauch-pasta-1.md) | [cremige-tomaten-knoblauch-pasta.md](../apps/web/src/content/recipes/cremige-tomaten-knoblauch-pasta.md) |
|---|---|---|
| description | In nur 20 Minuten zur cremigsten Tomaten-Knoblauch-Pasta. Eine einf… | Eine cremige Tomaten-Knoblauch-Pasta, die in nur 20 Minuten zuberei… |
| tags | ocr, Vegan, Pasta, Italienisch, Schnell, Einfach, Tomatensauce, Knoblauch, Pflanzlich | Vegan, Italienisch, pasta, Schnell, cremig, Tomaten, Knoblauch, Hauptgericht, unter 30 Minuten, ocr |
| createdAt | 2026-06-28 | 2026-05-24 |
| updatedAt | 2026-06-28 | 2026-06-07 |
| Zutaten | 13 | 13 |
| Schritte | 9 | 9 (identisch) |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | – | – |

#### Orzo OnePot Paprika Sahne Hähnchen ↔ Orzo OnePot Paprika Sahne Hähnchen

Gleicher Titel · Titel 1.00 · Zutaten 1.00 · Schritte 0.81

| | [orzo-onepot-paprika-sahne-haehnchen-1.md](../apps/web/src/content/recipes/orzo-onepot-paprika-sahne-haehnchen-1.md) | [orzo-onepot-paprika-sahne-haehnchen.md](../apps/web/src/content/recipes/orzo-onepot-paprika-sahne-haehnchen.md) |
|---|---|---|
| description | Ein einfaches und schnelles One-Pot-Gericht für die ganze Familie. … | Ein einfaches und schnelles One-Pot-Gericht für die ganze Familie. … |
| tags | OnePot, Hähnchen, Pasta, Familienrezept, Schnelles Rezept, Einfaches Rezept, Auflauf, Orzo, ocr | OnePot, Hähnchen, pasta, familienrezept, Schnelles Gericht, Auflauf, Einfach, Orzo, Alltagsküche, ocr |
| servings | – | 4 |
| image | – | /uploads/0b232beb-4c19-4f53-8677-3fbbf39e6da1.jpg |
| createdAt | 2026-06-06 | 2026-05-24 |
| updatedAt | 2026-06-06 | 2026-05-24 |
| Zutaten | 9 | 9 |
| Schritte | 3 | 4 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 230 |
| Zutaten nur hier | Orzo-Nudeln (Kritharaki) | Orzo (Kritharaki) Nudeln |

#### Zucchini-Pfannenbrot (ohne Hefe) ↔ Zucchini-Pfannenbrot (ohne Hefe)

Gleicher Titel · Titel 1.00 · Zutaten 1.00 · Schritte 0.94

| | [zucchini-pfannenbrot-ohne-hefe-1.md](../apps/web/src/content/recipes/zucchini-pfannenbrot-ohne-hefe-1.md) | [zucchini-pfannenbrot-ohne-hefe.md](../apps/web/src/content/recipes/zucchini-pfannenbrot-ohne-hefe.md) |
|---|---|---|
| description | Fluffiges, warmes Pfannenbrot mit versteckter Zucchini – Kinder mer… | Fluffiges, warmes Pfannenbrot mit versteckter Zucchini – Kinder mer… |
| tags | ocr, Gemüseverstecker, Familienküche, hefefrei, Pfannenbrot, Vegetarisch, Brot, Kinder | Gemüseverstecker, Familienküche, hefefrei, Pfannenbrot, Kindergericht, Vegetarisch, schnelles Brot, ocr |
| servings | – | 4 |
| image | – | /uploads/d57bf45a-a6a3-42c1-bb7a-7419d2fee915.jpg |
| createdAt | 2026-06-27 | 2026-05-24 |
| updatedAt | 2026-06-27 | 2026-05-24 |
| Zutaten | 6 | 6 |
| Schritte | 8 | 8 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 137 |
| Zutaten nur hier | – | – |

#### Karamellisierte Zwiebel-Pasta ↔ Pasta mit karamellisierten Zwiebeln

Gleicher Titel (andere Wortstellung/Schreibweise) · Titel 1.00 · Zutaten 0.14 · Schritte 0.14

| | [karamellisierte-zwiebel-pasta.md](../apps/web/src/content/recipes/karamellisierte-zwiebel-pasta.md) | [pasta-mit-karamellisierten-zwiebeln.md](../apps/web/src/content/recipes/pasta-mit-karamellisierten-zwiebeln.md) |
|---|---|---|
| title | Karamellisierte Zwiebel-Pasta | Pasta mit karamellisierten Zwiebeln |
| description | Eine der aromatischsten Pastas, die ich je gegessen habe. Vegane Pa… | – |
| category | Hauptgericht | Dinner |
| tags | ocr, vegan, pasta, italienisch, zwiebeln, karamellisiert, schnell, einfach, pflanzlich | Samsung Food Import |
| servings | 2 | 1 |
| prepTime | 10 | – |
| difficulty | easy | – |
| image | – | /images/recipes/1070188d02cbae679269476333144cebde6.png |
| createdAt | 2026-06-27 | 2026-05-24 |
| updatedAt | 2026-06-27 | 2026-05-24 |
| Zutaten | 14 | 7 |
| Schritte | 6 | 1 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Zwiebeln; Chiliöl; Pflanzliche Sahne oder Kokosmilch; Sojasoße; Vegane Butter; Olivenöl; Paprikapulver; Pfeffer; … (+4) | Butter; Zwiebel, dünn geschnitten; Sojasauce (oder Balsamico oder Worcestershire Sauce); Farfalle; Käse (Gruyere oder ähnlich), fein gerieben |

#### Ganzer Blumenkohl geröstet ↔ Im ganzen gerösteter Blumenkohl

Gleicher Titel (andere Wortstellung/Schreibweise) · Titel 1.00 · Zutaten 0.07 · Schritte 0.48

| | [ganzer-blumenkohl-gerostet.md](../apps/web/src/content/recipes/ganzer-blumenkohl-gerostet.md) | [im-ganzen-gerosteter-blumenkohl.md](../apps/web/src/content/recipes/im-ganzen-gerosteter-blumenkohl.md) |
|---|---|---|
| title | Ganzer Blumenkohl geröstet | Im ganzen gerösteter Blumenkohl |
| servings | 4 | 2 |
| cookTime | 5 | 60 |
| image | /images/recipes/107018b7d72154971cba502d34cdd4be95f.png | /images/recipes/107be6d4637e4ad4c3991e65f48f71c860c.png |
| Zutaten | 13 | 10 |
| Schritte | 3 | 5 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Harissa; Öl; Ahornsirup; Joghurt; Knoblauchzehe; Zitrone,. Saft; Zwiebel, fein gehackt; Pinienkerne; … (+5) | großer Blumenkohl mit intakten Blättern; Butter; olivenöl; Zitrone, in Spalten geschnitten, zum Servieren; Meersalzflocken; Tahin; Petersilie, grob gehackt; Knoblauchzehe, zerdrückt; … (+2) |

#### Kartoffel Smileys selbst gemacht ↔ Selbstgemachte Kartoffel Smileys

Sehr ähnliche Zutaten · Titel 0.67 · Zutaten 1.00 · Schritte 1.00

| | [kartoffel-smileys-selbst-gemacht.md](../apps/web/src/content/recipes/kartoffel-smileys-selbst-gemacht.md) | [selbstgemachte-kartoffel-smileys.md](../apps/web/src/content/recipes/selbstgemachte-kartoffel-smileys.md) |
|---|---|---|
| title | Kartoffel Smileys selbst gemacht | Selbstgemachte Kartoffel Smileys |
| description | Gekaufte Kartoffel Smileys kennen wir alle, aber wusstest du, dass … | Gekaufte Kartoffel Smileys kennen wir alle – aber wusstest du, dass… |
| tags | ocr, Kartoffeln, Vegan, Kinderküche, Fingerfood, Meal Prep, Glutenfrei, Gesund, Snack, Einfrieren | ocr, Kartoffeln, Kinderküche, Vegan, Meal Prep, Snack, Gesund, Fingerfood, Einfrieren |
| createdAt | 2026-11-08 | 2026-10-16 |
| updatedAt | 2026-11-08 | 2026-10-16 |
| Zutaten | 8 | 8 |
| Schritte | 8 | 8 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | – | – |

#### Kokos-Limetten-Tofu ↔ Kokos-Tofu-Curry

Sehr ähnliche Zutaten · Titel 0.50 · Zutaten 0.96 · Schritte 0.59

| | [kokos-limetten-tofu.md](../apps/web/src/content/recipes/kokos-limetten-tofu.md) | [kokos-tofu-curry.md](../apps/web/src/content/recipes/kokos-tofu-curry.md) |
|---|---|---|
| title | Kokos-Limetten-Tofu | Kokos-Tofu-Curry |
| description | Ein schnelles und leckeres Kokos-Limetten-Tofu-Gericht aus der '15 … | Knusprig gebratener Tofu in einer aromatischen Kokos-Curry-Sauce mi… |
| tags | ocr, Vegetarisch, Vegan, Asiatisch, Schnell, Tofu, Kokos, Curry, Abendessen, Unter 15 Minuten, Reisgerichte | ocr, Veganer, Vegetarisch, Tofu, Kokos, Curry, Schnelles Abendessen, Asiatisch, Scharf, Proteinreich, Reisgerichte |
| prepTime | 10 | 15 |
| cookTime | 15 | 20 |
| Zutaten | 16 | 16 |
| Schritte | 5 | 5 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Tofu (Seidentofu fest oder fester Tofu) | Sesamöl (zum Anbraten); Tofu (Seidentofu fest oder fest) |

#### Chicken with Cashew Nuts ↔ Gong Bao Ji Ding meets Chicken with Cashew Nuts

Sehr ähnliche Zutaten · Titel 0.50 · Zutaten 0.82 · Schritte 1.00

| | [chicken-with-cashew-nuts.md](../apps/web/src/content/recipes/chicken-with-cashew-nuts.md) | [gong-bao-ji-ding-meets-chicken-with-cashew-nuts.md](../apps/web/src/content/recipes/gong-bao-ji-ding-meets-chicken-with-cashew-nuts.md) |
|---|---|---|
| title | Chicken with Cashew Nuts | Gong Bao Ji Ding meets Chicken with Cashew Nuts |
| prepTime | – | 20 |
| cookTime | 25 | 20 |
| image | /images/recipes/107a0dafc62baad45f7a5b4d69e4088b039.png | /images/recipes/107d377c06a46134bd68cffd893dd6915b8.png |
| Zutaten | 21 | 20 |
| Schritte | 1 | 1 (identisch) |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | (Optional); Frühlingszwiebel, (in ca. 1 cm Stücke geschnitten) (optional); Cashew; Sichuan Pfeffer, in Mörser zerstossen; Kochwein (Shaoxing); Weisweinessig; Wasser oder Gemüsebrühe; Stärke, in Wasser augelöst | Brokkoli (optional); Frühlingszwiebeln, (in ca. 1 cm Stücke geschnitten) (optional); Cashew (optional); Sichuan Pfeffer; Essig, schwarzer; Sesamöl (optional); etwas Wasser oder Gemüsebrühe |

#### Garlic Tofu (a la Garlic Shrimps) – Tomaten ↔ Garlic Tofu (a la Garlic Shrimps) – Weisswein

Sehr ähnliche Zutaten · Titel 0.60 · Zutaten 0.81 · Schritte 0.87

| | [garlic-tofu-a-la-garlic-shrimps-tomaten.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-tomaten.md) | [garlic-tofu-a-la-garlic-shrimps-weisswein.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-weisswein.md) |
|---|---|---|
| title | Garlic Tofu (a la Garlic Shrimps) – Tomaten | Garlic Tofu (a la Garlic Shrimps) – Weisswein |
| cookTime | 7 | 25 |
| image | /images/recipes/1071e3771397f6c42df99f56da4ea93c402.png | /images/recipes/1072e14b21cd03045b3bc881af53ec26279.png |
| Zutaten | 10 | 8 |
| Schritte | 1 | 1 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Safran; Paprika, geräuchert (optional); Tomaten, optional püriert | Paprika, geräuchert |

#### Sauerteig Brot – Weizenweissmehl, Dinkelmehl und Roggenvollkorn ↔ Sauerteig Brot – Weizenweissmehl und Roggenvollkorn

Sehr ähnliche Zutaten · Titel 0.80 · Zutaten 0.69 · Schritte 0.66

| | [sauerteig-brot-weizenweissmehl-dinkelmehl-und-roggenvollkorn.md](../apps/web/src/content/recipes/sauerteig-brot-weizenweissmehl-dinkelmehl-und-roggenvollkorn.md) | [sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md](../apps/web/src/content/recipes/sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md) |
|---|---|---|
| title | Sauerteig Brot – Weizenweissmehl, Dinkelmehl und Roggenvollkorn | Sauerteig Brot – Weizenweissmehl und Roggenvollkorn |
| description | Für 1 Brot an ca. 800 g | – |
| prepTime | – | 10 |
| cookTime | 10 | 60 |
| image | /images/recipes/107d537cc77ea0d40509c163b31740846fe.jpg | /images/recipes/10721fef81396724e07bd673d0bff77b36c.jpg |
| Zutaten | 8 | 11 |
| Schritte | 7 | 7 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 23 | 0 |
| Zutaten nur hier | Starter; Vollkornmehl (Roggen); Weissmehl (Dinkel oder Weizen); frischer Starter; Roggen-Vollkornmehl + 100 g helles Dinkelmehl Hell + 300 g Weissmehl (Bio); Salz | 25g Starter; 20g Vollkornmehl (Roggen); 20g Weissmehl, Weizen oder Dinkel; 40g Wasser, 25 Grad warm; 78.5g Starter, frischer; Weissmehl; Roggen Vollkornmehl, Bio; Roggenmehl, Typ 997; … (+2) |

#### Garlic Tofu (a la Garlic Shrimps) – Chili-Öl ↔ Garlic Tofu (a la Garlic Shrimps) – Weisswein

Sehr ähnliche Zubereitung · Titel 0.60 · Zutaten 0.57 · Schritte 0.71

| | [garlic-tofu-a-la-garlic-shrimps-chili-ol.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-chili-ol.md) | [garlic-tofu-a-la-garlic-shrimps-weisswein.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-weisswein.md) |
|---|---|---|
| title | Garlic Tofu (a la Garlic Shrimps) – Chili-Öl | Garlic Tofu (a la Garlic Shrimps) – Weisswein |
| category | Appetizers | Dinner |
| prepTime | 10 | – |
| cookTime | 20 | 25 |
| image | /images/recipes/1073900802c05764e4e8a4e87e1c1a9e7e9.png | /images/recipes/1072e14b21cd03045b3bc881af53ec26279.png |
| Zutaten | 8 | 8 |
| Schritte | 1 | 1 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | 2 Räuchertofu oder normaler fester Tofu, in kleine Würfel; Chili, halbiert, entkernt in feine Ringe | Tofu, in kleine Würfel; weisswein |

#### Dijon Senfsauce ↔ Pfeffersauce mit Sherry

Sehr ähnliche Zubereitung · Titel 0.00 · Zutaten 0.56 · Schritte 1.00

| | [dijon-senfsauce.md](../apps/web/src/content/recipes/dijon-senfsauce.md) | [pfeffersauce-mit-sherry.md](../apps/web/src/content/recipes/pfeffersauce-mit-sherry.md) |
|---|---|---|
| title | Dijon Senfsauce | Pfeffersauce mit Sherry |
| prepTime | – | 60 |
| cookTime | 40 | 30 |
| image | /images/recipes/107f9cc76bbf93e4bf7a2059f0db2b428f3.png | /images/recipes/1078b0eb2232d5e41a4bff5842903b6a4a1.png |
| Zutaten | 11 | 10 |
| Schritte | 1 | 1 (identisch) |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Dijonsenf, bzw. nach Geschmack; Merettich, bzw. nach Geschmack (optional); Thymian | Pfeffer (grün oder schwarz) ein Teil mit dem Mörser zerstossen; Dijon-Senf (optional) |

#### Kokos-Tofu-Curry ↔ Scharfer Kokos-Erdnuss-Tofu

Sehr ähnliche Zubereitung · Titel 0.40 · Zutaten 0.55 · Schritte 0.65

| | [kokos-tofu-curry.md](../apps/web/src/content/recipes/kokos-tofu-curry.md) | [scharfer-kokos-erdnuss-tofu.md](../apps/web/src/content/recipes/scharfer-kokos-erdnuss-tofu.md) |
|---|---|---|
| title | Kokos-Tofu-Curry | Scharfer Kokos-Erdnuss-Tofu |
| description | Knusprig gebratener Tofu in einer aromatischen Kokos-Curry-Sauce mi… | Eine würzige Variante des viralen Kokos-Limetten-Tofus – cremige Ko… |
| tags | ocr, Veganer, Vegetarisch, Tofu, Kokos, Curry, Schnelles Abendessen, Asiatisch, Scharf, Proteinreich, Reisgerichte | ocr, Vegan, Vegetarisch, Asiatisch, Scharf, Tofu, Kokosmilch, Schnell, Erdnuss, Curry, Reis |
| Zutaten | 16 | 17 |
| Schritte | 5 | 5 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Sesamöl (zum Anbraten); Tofu (Seidentofu fest oder fest); Maismehl; Zwiebel; Knoblauchzehen; Zitronen- oder Limettensaft | Tofu; Maisstärke; Knoblauch; Chiliöl; Erdnussbutter; Zitronensaft |

#### Baked Beans (Griechisch inspiriert) ↔ Baked Beans

Sehr ähnliche Zubereitung · Titel 0.50 · Zutaten 0.55 · Schritte 0.88

| | [baked-beans-griechisch-inspiriert.md](../apps/web/src/content/recipes/baked-beans-griechisch-inspiriert.md) | [baked-beans.md](../apps/web/src/content/recipes/baked-beans.md) |
|---|---|---|
| title | Baked Beans (Griechisch inspiriert) | Baked Beans |
| prepTime | 15 | – |
| cookTime | 15 | 60 |
| image | /images/recipes/1072d0f8f1ce5c0428f99821474ecb35fde.png | /images/recipes/107b64bc84ee1bc45a38b6c9ae9beb78500.png |
| Zutaten | 13 | 12 |
| Schritte | 1 | 1 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Zwiebel Rot, fein gewürfelt; Honig; paar Chiliflocken; Dill (am besten frisches aber es geht auch getrockneter); Ein Schuss Rotweinessig; Pfeffer | 2 grosse Zwiebeln Rot oder Weiss, fein gewürfelt; Chiliflocken; geräucherter Paprika; Paprika; Pfeffer schwarz |

#### Garlic Tofu (a la Garlic Shrimps) – Chili-Öl ↔ Garlic Tofu (a la Garlic Shrimps) – Tomaten

Sehr ähnliche Zubereitung · Titel 0.60 · Zutaten 0.50 · Schritte 0.62

| | [garlic-tofu-a-la-garlic-shrimps-chili-ol.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-chili-ol.md) | [garlic-tofu-a-la-garlic-shrimps-tomaten.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-tomaten.md) |
|---|---|---|
| title | Garlic Tofu (a la Garlic Shrimps) – Chili-Öl | Garlic Tofu (a la Garlic Shrimps) – Tomaten |
| category | Appetizers | Dinner |
| prepTime | 10 | – |
| cookTime | 20 | 7 |
| image | /images/recipes/1073900802c05764e4e8a4e87e1c1a9e7e9.png | /images/recipes/1071e3771397f6c42df99f56da4ea93c402.png |
| Zutaten | 8 | 10 |
| Schritte | 1 | 1 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | 2 Räuchertofu oder normaler fester Tofu, in kleine Würfel; Chili, halbiert, entkernt in feine Ringe; Paprika, geräuchert | Tofu, in kleine Würfel; weisswein; Safran; Paprika, geräuchert (optional); Tomaten, optional püriert |

#### Panzanella – Italienischer Brotsalat ↔ Panzanella mit Linsen und gegrillten Pfirsichen

Sehr ähnliche Zubereitung · Titel 0.17 · Zutaten 0.48 · Schritte 0.63

| | [panzanella-italienischer-brotsalat.md](../apps/web/src/content/recipes/panzanella-italienischer-brotsalat.md) | [panzanella-mit-linsen-und-gegrillten-pfirsichen.md](../apps/web/src/content/recipes/panzanella-mit-linsen-und-gegrillten-pfirsichen.md) |
|---|---|---|
| title | Panzanella – Italienischer Brotsalat | Panzanella mit Linsen und gegrillten Pfirsichen |
| category | Side Dishes | Dinner |
| prepTime | 15 | – |
| image | /images/recipes/1077b556c8e0ef447818a1226218ed61410.png | /images/recipes/107f02cb51ee5ff44a181b4f2764b45a3eb.png |
| Zutaten | 9 | 12 |
| Schritte | 3 | 4 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | altes Brot, in Würfel geschnitten; Parmesan; Tomaten, verschiedene; – 1 Knoblauchzehen, fein gehackt; Basilikum | 100g brot, altes, in würfel geschnitten; 10g parmesan; 200g Tomaten, verschieden Sorten; 10g basilikum; Braune Linsen; Pfirsich, in Scheiben geschnitten; Zwiebel, in feine Ringe, 15 Minuten in Eiswasser; Knoblauchzehe, fein gehackt und gequetscht |

#### Kürbisrisotto ↔ Risotto ohne Rühren

Sehr ähnliche Zubereitung · Titel 0.00 · Zutaten 0.40 · Schritte 0.68

| | [kurbisrisotto.md](../apps/web/src/content/recipes/kurbisrisotto.md) | [risotto-ohne-ruhren.md](../apps/web/src/content/recipes/risotto-ohne-ruhren.md) |
|---|---|---|
| title | Kürbisrisotto | Risotto ohne Rühren |
| prepTime | 10 | – |
| cookTime | 20 | 25 |
| image | /images/recipes/1076d194513546844348ad00aa08053ee8e.png | /images/recipes/107c15d6c5fb5314e1f8bdc9cab4bd90ce1.png |
| Zutaten | 11 | 10 |
| Schritte | 2 | 2 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Zwiebeln, fein gewürfelt; Rosmarin; frische Salbeiblätter; Kürbis gewürfelt; Reis; Gemüsebrühe, ohne Salz; Salz bzw. nach Geschmack; Pfeffer, bzw. nach Geschmack; … (+2) | Zwiebeln, sehr fein gewürfelt; weisswein; 350g Reis (175 g pro Person); 790g Gemüsebrühe; 4g salz; 15g Butter, zum Unterheben; Pfeffer; 100g Parmesan, zum Unterheben; … (+1) |

#### BBQ Sauce – Chinesisch inspiriert ↔ BBQ Sauce

Sehr ähnliche Zubereitung · Titel 0.50 · Zutaten 0.30 · Schritte 0.80

| | [bbq-sauce-chinesisch-inspiriert.md](../apps/web/src/content/recipes/bbq-sauce-chinesisch-inspiriert.md) | [bbq-sauce.md](../apps/web/src/content/recipes/bbq-sauce.md) |
|---|---|---|
| title | BBQ Sauce – Chinesisch inspiriert | BBQ Sauce |
| servings | 10 | 4 |
| image | /images/recipes/1077aaebcd55e2b49488b31545d1c22be71.png | /images/recipes/1073f9c789fab354eb98368a29ee3f2a531.png |
| Zutaten | 10 | 12 |
| Schritte | 1 | 1 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Zucker (oder 14 g Zucker + 2 g Ahornsirup); Sojasauce; Five Spice (Sternanis, Fenchelsamen, Szechuanpfeffer, Nelken, Zimt); Shaoxing-Wein; Knoblauchpulver; Bohnenpaste (rote, optional) | Zucker (oder 12 g Zucker + 1 g Ahornsirup); Salz; Weisswein Essig; Apfelessig; ca. 3 g Knoblauchpulver; Pfeffer (optional); eine prise Chili (optional); Worcestershire Sauce (optional) |

#### Ramen Tofu (by Vegantanmen) ↔ Ramen Tofu

Ähnlicher Titel und ähnliche Zutaten · Titel 0.67 · Zutaten 0.46 · Schritte 0.06

| | [ramen-tofu-by-vegantanmen.md](../apps/web/src/content/recipes/ramen-tofu-by-vegantanmen.md) | [ramen-tofu.md](../apps/web/src/content/recipes/ramen-tofu.md) |
|---|---|---|
| title | Ramen Tofu (by Vegantanmen) | Ramen Tofu |
| category | Snacks | Hauptgericht |
| image | /images/recipes/10708c4f8b5a1404667a6fe9104739e01f1.png | /images/recipes/107764edf8b067f4b4fb4a6b076e6a13626.png |
| Zutaten | 11 | 8 |
| Schritte | 13 | 3 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Reisessig; neutrales Öl; Knoblauchzehen, zerdrückt; Ingwer, gehackt; neutrales Öl | 8.g Reisessig; Öl; geräucherter Paprika; Tofu |

#### Familenmenu: Hummus ↔ Hummus

Ähnlicher Titel und ähnliche Zutaten · Titel 0.50 · Zutaten 0.35 · Schritte 0.14

| | [familenmenu-hummus.md](../apps/web/src/content/recipes/familenmenu-hummus.md) | [hummus.md](../apps/web/src/content/recipes/hummus.md) |
|---|---|---|
| title | Familenmenu: Hummus | Hummus |
| image | /images/recipes/1070193f55fc5157880816298226d15ce36.png | /images/recipes/10701993f2ab2477ab28f399d4dfb986d36.png |
| Zutaten | 5 | 10 |
| Schritte | 1 | 1 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Paprikapulver | Salz bzw. nach Geschmack; 2 Löffel Olivenöl; Kreuzkümmel, fein gemalen; Wasser, falls zu Dickflüssig; Etwas Paprikapulver; Petersilie |

#### Kokos-Limetten-Tofu ↔ Scharfer Kokos-Erdnuss-Tofu

Ähnlicher Titel, teils ähnlicher Inhalt · Titel 0.40 · Zutaten 0.57 · Schritte 0.55

| | [kokos-limetten-tofu.md](../apps/web/src/content/recipes/kokos-limetten-tofu.md) | [scharfer-kokos-erdnuss-tofu.md](../apps/web/src/content/recipes/scharfer-kokos-erdnuss-tofu.md) |
|---|---|---|
| title | Kokos-Limetten-Tofu | Scharfer Kokos-Erdnuss-Tofu |
| description | Ein schnelles und leckeres Kokos-Limetten-Tofu-Gericht aus der '15 … | Eine würzige Variante des viralen Kokos-Limetten-Tofus – cremige Ko… |
| tags | ocr, Vegetarisch, Vegan, Asiatisch, Schnell, Tofu, Kokos, Curry, Abendessen, Unter 15 Minuten, Reisgerichte | ocr, Vegan, Vegetarisch, Asiatisch, Scharf, Tofu, Kokosmilch, Schnell, Erdnuss, Curry, Reis |
| prepTime | 10 | 15 |
| cookTime | 15 | 20 |
| Zutaten | 16 | 17 |
| Schritte | 5 | 5 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Tofu (Seidentofu fest oder fester Tofu); Maismehl; Zwiebel; Knoblauchzehen; Zitronen- oder Limettensaft | Tofu; Maisstärke; Knoblauch; Chiliöl; Erdnussbutter; Zitronensaft |

#### Cremiges Mango-Tofu-Curry ↔ Kokos-Tofu-Curry

Ähnlicher Titel, teils ähnlicher Inhalt · Titel 0.40 · Zutaten 0.55 · Schritte 0.47

| | [cremiges-mango-tofu-curry.md](../apps/web/src/content/recipes/cremiges-mango-tofu-curry.md) | [kokos-tofu-curry.md](../apps/web/src/content/recipes/kokos-tofu-curry.md) |
|---|---|---|
| title | Cremiges Mango-Tofu-Curry | Kokos-Tofu-Curry |
| description | Ein super cremiges und feuriges Tofu-Curry mit frischer Mango. Eine… | Knusprig gebratener Tofu in einer aromatischen Kokos-Curry-Sauce mi… |
| tags | ocr, Vegetarisch, Vegan, Curry, Asiatisch, Einpfannengericht, Tofu, Mango, Kokos, Scharf, Schnell, Abendessen | ocr, Veganer, Vegetarisch, Tofu, Kokos, Curry, Schnelles Abendessen, Asiatisch, Scharf, Proteinreich, Reisgerichte |
| prepTime | 20 | 15 |
| cookTime | 25 | 20 |
| Zutaten | 16 | 16 |
| Schritte | 6 | 5 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Tofu (seiden-fest oder fest); Speisestärke (Maismehl); Knoblauch; Sriracha oder scharfe Soße; Mango; Frisches Basilikum | Sesamöl (zum Anbraten); Tofu (Seidentofu fest oder fest); Maismehl; Zwiebel; Knoblauchzehen; Sriracha oder scharfe Sauce; Brauner Zucker |

#### Gebratener Tofu in würziger Ingwer-Sojasoße ↔ Knuspriger Tofu in würziger Sojasoße

Ähnlicher Titel, teils ähnlicher Inhalt · Titel 0.50 · Zutaten 0.34 · Schritte 0.46

| | [gebratener-tofu-in-wuerziger-ingwer-sojasosse.md](../apps/web/src/content/recipes/gebratener-tofu-in-wuerziger-ingwer-sojasosse.md) | [knuspriger-tofu-in-wuerziger-sojasosse.md](../apps/web/src/content/recipes/knuspriger-tofu-in-wuerziger-sojasosse.md) |
|---|---|---|
| title | Gebratener Tofu in würziger Ingwer-Sojasoße | Knuspriger Tofu in würziger Sojasoße |
| description | Goldene Tofu-Stücke, in einer tief-herzhaften, ingwerwürzigen Soße … | Knuspriger und goldener Tofu, geschmort in einer würzigen, herzhaft… |
| tags | ocr, Vegetarisch, Vegan, Asiatisch, Tofu, Schnell, Ein-Pfannen-Gericht, Proteinreich, Scharf, Wochentag | ocr, Vegetarisch, Vegan, Asiatisch, Tofu, Koreanisch, Scharf, Schnell, Würzig |
| cookTime | 20 | 10 |
| Zutaten | 14 | 13 |
| Schritte | 8 | 5 |
| Bilder (images) | 0 | 0 |
| Body (Zeichen) | 0 | 0 |
| Zutaten nur hier | Sojasoße (japanische Art); Reisessig oder weißer Essig; Scharfe Soße nach Wahl; Brauner Zucker; Ingwer; Tofu (seidig-fest); Speisestärke (Maisstärke); Sesamöl oder Öl nach Wahl; … (+2) | Seidentofu (fest); Maisstärke; Öl; Helle Sojasoße; Dunkle Sojasoße; Reisessig; Wasser; Gochugaru (koreanische Chiliflocken); … (+2) |

## Änderungen pro Datei

#### [11-pflanzen-orzo.md](../apps/web/src/content/recipes/11-pflanzen-orzo.md) – 11-Pflanzen-Orzo

- Kategorie: `Dinner` → `Hauptgericht`

#### [15-minuten-reisnudeln-stroganoff-style.md](../apps/web/src/content/recipes/15-minuten-reisnudeln-stroganoff-style.md) – 15 Minuten Reisnudeln Stroganoff Style

- Schreibweise: `schnell` → `Schnell`, `einfach` → `Einfach`
- Tags danach: `ocr`, `Schnell`, `Einfach`, `Familienrezept`, `Nudeln`, `Hackfleisch`, `Stroganoff`, `Alltagsküche`, `Blitzrezept`

#### [5-minuten-scharfer-sesam-tofu.md](../apps/web/src/content/recipes/5-minuten-scharfer-sesam-tofu.md) – 5-Minuten Scharfer Sesam-Tofu

- Kategorie-Tag entfernt: `Mittagessen`, `Abendessen`
- Tags danach: `ocr`, `Vegetarisch`, `Tofu`, `Asiatisch`, `Schnell`, `Proteinreich`, `Scharf`, `Sesam`, `Einfach`

#### [aelplermagronen.md](../apps/web/src/content/recipes/aelplermagronen.md) – Älplermagronen

- Kategorie: `Pasta & Kartoffeln` → `Hauptgericht`
- Schreibweise: `pasta` → `Pasta`, `käse` → `Käse`, `kartoffeln` → `Kartoffeln`, `alpen` → `Alpen`, `traditional` → `Traditional`, `vegetarisch` → `Vegetarisch`
- Tags danach: `Pasta`, `Käse`, `Kartoffeln`, `Alpen`, `Traditional`, `Vegetarisch`, `ocr`

#### [albondigas.md](../apps/web/src/content/recipes/albondigas.md) – Albondigas

- Kategorie: `Dinner` → `Hauptgericht`

#### [anglesey-eggs.md](../apps/web/src/content/recipes/anglesey-eggs.md) – Anglesey Eggs

- Kategorie-Tag entfernt: `Hauptgericht`
- Tags danach: `ocr`, `Britisch`, `Walisisch`, `Auflauf`, `Hausmannskost`, `Eier`, `Kartoffeln`, `Lauch`, `Überbacken`

#### [arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md](../apps/web/src/content/recipes/arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md) – Arancini (panierte und gefüllte Risottobällchen) mit Sauce all’arrabbiata

- Kategorie: `Dinner` → `Hauptgericht`

#### [asia-brokkoli-salat-soja-und-sauer.md](../apps/web/src/content/recipes/asia-brokkoli-salat-soja-und-sauer.md) – Asia Brokkoli Salat – Soja und Sauer

- Kategorie: `Side Dishes` → `Beilage`

#### [auberginen-cordon-bleu.md](../apps/web/src/content/recipes/auberginen-cordon-bleu.md) – Auberginen Cordon Bleu

- Kategorie: `Dinner` → `Hauptgericht`

#### [auberginen-curry.md](../apps/web/src/content/recipes/auberginen-curry.md) – Auberginen Curry

- Kategorie: `Dinner` → `Hauptgericht`

#### [auberginen-risotto-mit-tomatenpuree.md](../apps/web/src/content/recipes/auberginen-risotto-mit-tomatenpuree.md) – Auberginen-Risotto mit Tomatenpüree

- Kategorie: `Dinner` → `Hauptgericht`

#### [avocado-creme-zb-fur-tacos.md](../apps/web/src/content/recipes/avocado-creme-zb-fur-tacos.md) – Avocado Creme (z.B. für Tacos)

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [baguettes-fur-bahnmi.md](../apps/web/src/content/recipes/baguettes-fur-bahnmi.md) – Baguettes für Bahnmi

- Kategorie: `Breads` → `Brot & Gebäck`

#### [baked-beans-griechisch-inspiriert.md](../apps/web/src/content/recipes/baked-beans-griechisch-inspiriert.md) – Baked Beans (Griechisch inspiriert)

- Kategorie: `Side Dishes` → `Beilage`

#### [baked-beans.md](../apps/web/src/content/recipes/baked-beans.md) – Baked Beans

- Kategorie: `Side Dishes` → `Beilage`

#### [bananen-karotten-muffins.md](../apps/web/src/content/recipes/bananen-karotten-muffins.md) – Bananen-Karotten-Muffins

- Schreibweise: `gesund` → `Gesund`
- Kategorie-Tag entfernt: `Backen`
- Tags danach: `Babykost`, `Kleinkind`, `Gesund`, `Zuckerfrei`, `Muffins`, `Frühstück`, `Snack`, `Dinkel`, `Fingerfood`, `ocr`

#### [bananenkuchen-mit-kokos-zitronenglasur-und-frischkaese-frosting.md](../apps/web/src/content/recipes/bananenkuchen-mit-kokos-zitronenglasur-und-frischkaese-frosting.md) – Bananenkuchen mit Kokos, Zitronenglasur und Frischkäse-Frosting

- Kategorie: `Kuchen & Gebäck` → `Kuchen & Dessert`

#### [barlauchpesto.md](../apps/web/src/content/recipes/barlauchpesto.md) – Bärlauchpesto

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [bbq-sauce-chinesisch-inspiriert.md](../apps/web/src/content/recipes/bbq-sauce-chinesisch-inspiriert.md) – BBQ Sauce – Chinesisch inspiriert

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [bbq-sauce.md](../apps/web/src/content/recipes/bbq-sauce.md) – BBQ Sauce

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [bechamel.md](../apps/web/src/content/recipes/bechamel.md) – Bechamel

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [biberli-ekmek-ac-l-ekmek-tuerkisches-streetfood-aus-hatay.md](../apps/web/src/content/recipes/biberli-ekmek-ac-l-ekmek-tuerkisches-streetfood-aus-hatay.md) – Biberli Ekmek (Acılı Ekmek) – Türkisches Streetfood aus Hatay

- Kategorie-Tag entfernt: `Brot`
- Tags danach: `ocr`, `Türkisch`, `Streetfood`, `Vegan`, `Fladen`, `Hatay`, `Orientalisch`, `Pikant`

#### [blatterteiggeback-mit-zwiebeln.md](../apps/web/src/content/recipes/blatterteiggeback-mit-zwiebeln.md) – Blätterteiggebäck mit Zwiebeln

- Kategorie: `Snacks` → `Vorspeise & Snack`

#### [blumenkohl-shawarma-bowl.md](../apps/web/src/content/recipes/blumenkohl-shawarma-bowl.md) – Blumenkohl-Shawarma-Bowl

- Kategorie-Tag entfernt: `Mittagessen`
- Tags danach: `ocr`, `Vegetarisch`, `Vegan`, `Naher Osten`, `Meal-Prep`, `Schnell`, `Shawarma`, `Bowl`, `Gesund`

#### [blumenkohlsalat-mit-kichererbsen.md](../apps/web/src/content/recipes/blumenkohlsalat-mit-kichererbsen.md) – Blumenkohlsalat mit Kichererbsen

- Kategorie: `Salads` → `Salat`

#### [bratkartoffeln-im-ofen.md](../apps/web/src/content/recipes/bratkartoffeln-im-ofen.md) – Bratkartoffeln im Ofen

- Kategorie: `Appetizers` → `Vorspeise & Snack`

#### [brokkoli-kaese-haeppchen.md](../apps/web/src/content/recipes/brokkoli-kaese-haeppchen.md) – Brokkoli Käse Häppchen

- Kategorie: `Snack` → `Vorspeise & Snack`
- Kategorie-Tag entfernt: `Snack`, `Fingerfood`
- Tags danach: `ocr`, `Brokkoli`, `Käse`, `Kinderrezept`, `Vegetarisch`, `Gebacken`, `Familienküche`

#### [brokkolini-auf-selbstgemachten-pilzketchup.md](../apps/web/src/content/recipes/brokkolini-auf-selbstgemachten-pilzketchup.md) – Brokkolini auf selbstgemachten Pilzketchup

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [bulgursalat.md](../apps/web/src/content/recipes/bulgursalat.md) – Bulgursalat

- Kategorie: `Side Dishes` → `Beilage`

#### [burgersauce-mit-karamelisierten-zwiebeln.md](../apps/web/src/content/recipes/burgersauce-mit-karamelisierten-zwiebeln.md) – Burgersauce mit karamelisierten Zwiebeln

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [chicken-with-cashew-nuts.md](../apps/web/src/content/recipes/chicken-with-cashew-nuts.md) – Chicken with Cashew Nuts

- Kategorie: `Dinner` → `Hauptgericht`

#### [chili-sin-carne.md](../apps/web/src/content/recipes/chili-sin-carne.md) – Chili Sin Carne

- Kategorie: `Dinner` → `Hauptgericht`

#### [chilicrisp-chiliol-mit-gehackten-erdnussen.md](../apps/web/src/content/recipes/chilicrisp-chiliol-mit-gehackten-erdnussen.md) – Chilicrisp – Chiliöl mit gehackten Erdnüssen

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [chimichurri.md](../apps/web/src/content/recipes/chimichurri.md) – Chimichurri

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [clear-style-ramen-mediterranean-lemon.md](../apps/web/src/content/recipes/clear-style-ramen-mediterranean-lemon.md) – "Clear Style" Ramen – Mediterranean Lemon

- Kategorie: `Appetizers` → `Vorspeise & Snack`

#### [cremige-tomaten-knoblauch-pasta.md](../apps/web/src/content/recipes/cremige-tomaten-knoblauch-pasta.md) – Cremige Tomaten-Knoblauch-Pasta

- Schreibweise: `pasta` → `Pasta`, `cremig` → `Cremig`, `unter 30 Minuten` → `Unter 30 Minuten`
- Kategorie-Tag entfernt: `Hauptgericht`
- Tags danach: `Vegan`, `Italienisch`, `Pasta`, `Schnell`, `Cremig`, `Tomaten`, `Knoblauch`, `Unter 30 Minuten`, `ocr`

#### [cremiges-mango-tofu-curry.md](../apps/web/src/content/recipes/cremiges-mango-tofu-curry.md) – Cremiges Mango-Tofu-Curry

- Kategorie-Tag entfernt: `Abendessen`
- Tags danach: `ocr`, `Vegetarisch`, `Vegan`, `Curry`, `Asiatisch`, `Einpfannengericht`, `Tofu`, `Mango`, `Kokos`, `Scharf`, `Schnell`

#### [deconstructed-falafel.md](../apps/web/src/content/recipes/deconstructed-falafel.md) – Deconstructed Falafel

- Kategorie: `Appetizers` → `Vorspeise & Snack`

#### [der-einfachste-gesunde-fruehstueckskuchen.md](../apps/web/src/content/recipes/der-einfachste-gesunde-fruehstueckskuchen.md) – Der einfachste gesunde Frühstückskuchen

- Kategorie: `Kuchen & Gebäck` → `Kuchen & Dessert`

#### [dijon-senfsauce.md](../apps/web/src/content/recipes/dijon-senfsauce.md) – Dijon Senfsauce

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [dorrbohnen-mit-knoblauch-und-tomaten.md](../apps/web/src/content/recipes/dorrbohnen-mit-knoblauch-und-tomaten.md) – Dörrbohnen mit Knoblauch und Tomaten

- Kategorie: `Dinner` → `Hauptgericht`

#### [egg-florentine.md](../apps/web/src/content/recipes/egg-florentine.md) – Egg Florentine

- Kategorie: `Breakfast` → `Frühstück`

#### [eier-wrap-pfanne.md](../apps/web/src/content/recipes/eier-wrap-pfanne.md) – Eier-Wrap-Pfanne

- Kategorie: `Mittagessen` → `Hauptgericht`
- Kategorie-Tag entfernt: `Mittagessen`
- Tags danach: `ocr`, `Schnell`, `Einfach`, `Eier`, `Gesund`, `Low-Carb`, `Wrap`, `Avocado`

#### [ein-pfannen-kung-pao-tofu.md](../apps/web/src/content/recipes/ein-pfannen-kung-pao-tofu.md) – Ein-Pfannen Kung Pao Tofu

- Kategorie-Tag entfernt: `Abendessen`
- Tags danach: `ocr`, `Vegan`, `Asiatisch`, `Scharf`, `Tofu`, `Ein-Pfannen-Gericht`, `Schnell`, `Proteinreich`, `Chinesisch`, `Kung Pao`

#### [einfache-tonkatsu-sauce.md](../apps/web/src/content/recipes/einfache-tonkatsu-sauce.md) – Einfache Tonkatsu Sauce

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md](../apps/web/src/content/recipes/empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md) – Empanadas aus dem Ofen mit Pilzfüllung, Chimichurri und Tomatensalsa

- Kategorie: `Dinner` → `Hauptgericht`

#### [falafal-mit-salaten.md](../apps/web/src/content/recipes/falafal-mit-salaten.md) – Falafal mit Salaten

- Kategorie: `Appetizers` → `Vorspeise & Snack`

#### [familenmenu-hummus.md](../apps/web/src/content/recipes/familenmenu-hummus.md) – Familenmenu: Hummus

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [familienmenu-einfaches-linsendahl.md](../apps/web/src/content/recipes/familienmenu-einfaches-linsendahl.md) – Familienmenu: Einfaches Linsendahl

- Kategorie: `Appetizers` → `Hauptgericht`

#### [fenchel-mit-tofu-an-zitronensauce.md](../apps/web/src/content/recipes/fenchel-mit-tofu-an-zitronensauce.md) – Fenchel mit Tofu an Zitronensauce

- Kategorie: `Dinner` → `Hauptgericht`

#### [flammkuchen.md](../apps/web/src/content/recipes/flammkuchen.md) – Flammkuchen

- Kategorie: `Appetizers` → `Hauptgericht`

#### [focaccia.md](../apps/web/src/content/recipes/focaccia.md) – Focaccia

- Kategorie: `Snacks` → `Vorspeise & Snack`

#### [fusili-zucchini-und-zucchinibluten.md](../apps/web/src/content/recipes/fusili-zucchini-und-zucchinibluten.md) – Fusili Zucchini und Zucchiniblüten

- Kategorie: `Dinner` → `Hauptgericht`

#### [ganzer-blumenkohl-gerostet.md](../apps/web/src/content/recipes/ganzer-blumenkohl-gerostet.md) – Ganzer Blumenkohl geröstet

- Kategorie: `Side Dishes` → `Beilage`

#### [garlic-tofu-a-la-garlic-shrimps-chili-ol.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-chili-ol.md) – Garlic Tofu (a la Garlic Shrimps) – Chili-Öl

- Kategorie: `Appetizers` → `Vorspeise & Snack`

#### [garlic-tofu-a-la-garlic-shrimps-tomaten.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-tomaten.md) – Garlic Tofu (a la Garlic Shrimps) – Tomaten

- Kategorie: `Dinner` → `Hauptgericht`

#### [garlic-tofu-a-la-garlic-shrimps-weisswein.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-weisswein.md) – Garlic Tofu (a la Garlic Shrimps) – Weisswein

- Kategorie: `Dinner` → `Hauptgericht`

#### [gebackene-ofenkartoffel-mit-bolognese-fuellung.md](../apps/web/src/content/recipes/gebackene-ofenkartoffel-mit-bolognese-fuellung.md) – Gebackene Ofenkartoffel mit Bolognese-Füllung

- Kategorie-Tag entfernt: `Hauptgericht`
- Tags danach: `Vegetarisch`, `Vegan`, `Ofengericht`, `Kartoffeln`, `Comfort Food`, `Deutsch`

#### [gedunstete-pilze-in-weisswein-sauce-inspiriert-von-moules-frites.md](../apps/web/src/content/recipes/gedunstete-pilze-in-weisswein-sauce-inspiriert-von-moules-frites.md) – Gedünstete Pilze in Weisswein-Sauce – inspiriert von "Moules-Frites"

- Kategorie: `Dinner` → `Hauptgericht`

#### [gefuellte-kartoffelbrote-mit-glasiertem-tofu-und-tomaten-zwiebel-salat.md](../apps/web/src/content/recipes/gefuellte-kartoffelbrote-mit-glasiertem-tofu-und-tomaten-zwiebel-salat.md) – Gefüllte Kartoffelbrote mit glasiertem Tofu und Tomaten-Zwiebel-Salat

- Kategorie-Tag entfernt: `Hauptgericht`
- Tags danach: `ocr`, `Vegan`, `Kartoffeln`, `Tofu`, `Gesund`, `Vegane Küche`, `Ofengericht`, `Glutenarm möglich`, `Meal Prep`

#### [gefullte-auberginenrollen-mit-curry-kokos-dal.md](../apps/web/src/content/recipes/gefullte-auberginenrollen-mit-curry-kokos-dal.md) – Gefüllte Auberginenrollen mit Curry-Kokos-Dal

- Kategorie: `Appetizers` → `Vorspeise & Snack`

#### [gefullte-peperoni-oder-zucchini.md](../apps/web/src/content/recipes/gefullte-peperoni-oder-zucchini.md) – Gefüllte Peperoni oder Zucchini

- Kategorie: `Dinner` → `Hauptgericht`

#### [gemischter-kichererbsensalat-mit-tahini-dressing.md](../apps/web/src/content/recipes/gemischter-kichererbsensalat-mit-tahini-dressing.md) – Gemischter Kichererbsensalat mit Tahini-Dressing

- Kategorie: `Salads` → `Salat`

#### [gemuese-wrap.md](../apps/web/src/content/recipes/gemuese-wrap.md) – Gemüse Wrap

- Kategorie-Tag entfernt: `Mittagessen`
- Tags danach: `ocr`, `Gemüse`, `Wrap`, `Vegetarisch`, `Gesund`, `Meal-Prep`, `Frühstück`, `Lowcarb`, `Pflanzenpunkte`, `Instagram`

#### [gemueseschnecken.md](../apps/web/src/content/recipes/gemueseschnecken.md) – Gemüseschnecken

- Kategorie: `Snacks & Fingerfood` → `Vorspeise & Snack`
- Kategorie-Tag entfernt: `Fingerfood`, `Snack`
- Tags danach: `Kinderrezept`, `Gemüse`, `Schnell`, `Vegetarisch`, `Schulsnack`, `Gesund`, `ocr`

#### [gerostete-cherry-tomaten-pasta.md](../apps/web/src/content/recipes/gerostete-cherry-tomaten-pasta.md) – Geröstete Cherry Tomaten Pasta

- Kategorie: `Dinner` → `Hauptgericht`

#### [gerostete-peperoni-sauce.md](../apps/web/src/content/recipes/gerostete-peperoni-sauce.md) – Geröstete Peperoni Sauce

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [geschmorter-rotkohl-mit-kartoffelstock.md](../apps/web/src/content/recipes/geschmorter-rotkohl-mit-kartoffelstock.md) – Geschmorter Rotkohl mit Kartoffelstock

- Kategorie: `Dinner` → `Hauptgericht`

#### [gesundes-erdbeere-bohnen-eis.md](../apps/web/src/content/recipes/gesundes-erdbeere-bohnen-eis.md) – Gesundes Erdbeere-Bohnen-Eis

- Kategorie: `Dessert` → `Kuchen & Dessert`
- Kategorie-Tag entfernt: `Dessert`
- Tags danach: `ocr`, `Babyfreundlich`, `Zuckerfrei`, `Ballaststoffreich`, `Gesund`, `Eis`, `Erdbeere`, `Vegan`, `Sommer`, `Ohne raffinierten Zucker`

#### [ginger-sesame-tofu.md](../apps/web/src/content/recipes/ginger-sesame-tofu.md) – Ginger Sesame Tofu

- Kategorie: `Dinner` → `Hauptgericht`

#### [gong-bao-ji-ding-meets-chicken-with-cashew-nuts.md](../apps/web/src/content/recipes/gong-bao-ji-ding-meets-chicken-with-cashew-nuts.md) – Gong Bao Ji Ding meets Chicken with Cashew Nuts

- Kategorie: `Dinner` → `Hauptgericht`

#### [green-curry.md](../apps/web/src/content/recipes/green-curry.md) – Green Curry

- Kategorie: `Dinner` → `Hauptgericht`

#### [gurken-salat-chinesisch.md](../apps/web/src/content/recipes/gurken-salat-chinesisch.md) – Gurken Salat Chinesisch

- Kategorie: `Salads` → `Salat`

#### [haferschnitzel.md](../apps/web/src/content/recipes/haferschnitzel.md) – Haferschnitzel

- Kategorie: `Dinner` → `Hauptgericht`

#### [homemade-ketchup.md](../apps/web/src/content/recipes/homemade-ketchup.md) – Homemade Ketchup

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [hornli-und-gehacktes-mit-apfelmus.md](../apps/web/src/content/recipes/hornli-und-gehacktes-mit-apfelmus.md) – Hörnli und Gehacktes mit Apfelmus

- Kategorie: `Dinner` → `Hauptgericht`

#### [hummus.md](../apps/web/src/content/recipes/hummus.md) – Hummus

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [im-ganzen-gerosteter-blumenkohl.md](../apps/web/src/content/recipes/im-ganzen-gerosteter-blumenkohl.md) – Im ganzen gerösteter Blumenkohl

- Kategorie: `Side Dishes` → `Beilage`

#### [in-miso-geschmorte-weisse-spargeln.md](../apps/web/src/content/recipes/in-miso-geschmorte-weisse-spargeln.md) – In Miso geschmorte weisse Spargeln

- Kategorie: `Snacks` → `Vorspeise & Snack`

#### [karamellisierte-zwiebel-pasta.md](../apps/web/src/content/recipes/karamellisierte-zwiebel-pasta.md) – Karamellisierte Zwiebel-Pasta

- Schreibweise: `vegan` → `Vegan`, `pasta` → `Pasta`, `italienisch` → `Italienisch`, `zwiebeln` → `Zwiebeln`, `karamellisiert` → `Karamellisiert`, `schnell` → `Schnell`, `einfach` → `Einfach`, `pflanzlich` → `Pflanzlich`
- Tags danach: `ocr`, `Vegan`, `Pasta`, `Italienisch`, `Zwiebeln`, `Karamellisiert`, `Schnell`, `Einfach`, `Pflanzlich`

#### [karotten-auf-bohnenpuree.md](../apps/web/src/content/recipes/karotten-auf-bohnenpuree.md) – Karotten auf Bohnenpüree

- Kategorie: `Side Dishes` → `Beilage`

#### [kartoffel-smileys-selbst-gemacht.md](../apps/web/src/content/recipes/kartoffel-smileys-selbst-gemacht.md) – Kartoffel Smileys selbst gemacht

- Kategorie: `Snacks & Beilagen` → `Beilage`

#### [kartoffelgratin.md](../apps/web/src/content/recipes/kartoffelgratin.md) – Kartoffelgratin

- Kategorie: `Dinner` → `Hauptgericht`

#### [kartoffelstock.md](../apps/web/src/content/recipes/kartoffelstock.md) – Kartoffelstock

- Kategorie: `Side Dishes` → `Beilage`

#### [kichererbsen-spinat.md](../apps/web/src/content/recipes/kichererbsen-spinat.md) – Kichererbsen Spinat

- Kategorie: `Side Dishes` → `Beilage`

#### [kindertaugliches-rotwein-ragout.md](../apps/web/src/content/recipes/kindertaugliches-rotwein-ragout.md) – Kindertaugliches "Rotwein"-Ragout

- Kategorie: `Dinner` → `Hauptgericht`

#### [kisir.md](../apps/web/src/content/recipes/kisir.md) – Kisir

- Kategorie: `Dinner` → `Hauptgericht`

#### [knoblauch-blumenkohlsuppe.md](../apps/web/src/content/recipes/knoblauch-blumenkohlsuppe.md) – Knoblauch Blumenkohlsuppe

- Kategorie: `Soups And Stews` → `Suppe & Eintopf`

#### [kokos-limetten-tofu.md](../apps/web/src/content/recipes/kokos-limetten-tofu.md) – Kokos-Limetten-Tofu

- Kategorie-Tag entfernt: `Abendessen`
- Tags danach: `ocr`, `Vegetarisch`, `Vegan`, `Asiatisch`, `Schnell`, `Tofu`, `Kokos`, `Curry`, `Unter 15 Minuten`, `Reisgerichte`

#### [koriander-paste.md](../apps/web/src/content/recipes/koriander-paste.md) – Koriander-Paste

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [kurbisrisotto.md](../apps/web/src/content/recipes/kurbisrisotto.md) – Kürbisrisotto

- Kategorie: `Dinner` → `Hauptgericht`

#### [lahmacun.md](../apps/web/src/content/recipes/lahmacun.md) – Lahmacun

- Kategorie: `Dinner` → `Hauptgericht`

#### [lasagne.md](../apps/web/src/content/recipes/lasagne.md) – Lasagne

- Kategorie: `Dinner` → `Hauptgericht`

#### [lemonpasta-a-la-genarro.md](../apps/web/src/content/recipes/lemonpasta-a-la-genarro.md) – Lemonpasta a la Genarro

- Kategorie: `Dinner` → `Hauptgericht`

#### [lila-nudeln-mit-rotkohl-sauce.md](../apps/web/src/content/recipes/lila-nudeln-mit-rotkohl-sauce.md) – Lila Nudeln mit Rotkohl-Sauce

- Schreibweise: `vegan` → `Vegan`, `viral` → `Viral`, `cremig` → `Cremig`, `familienfreundlich` → `Familienfreundlich`, `glutenfrei möglich` → `Glutenfrei möglich`, `einfrierbar` → `Einfrierbar`
- Tags danach: `ocr`, `Vegan`, `Viral`, `Rotkohl`, `Pasta`, `Cremig`, `Familienfreundlich`, `Vollkorn`, `Glutenfrei möglich`, `Einfrierbar`

#### [mexikanisch-inspirierter-reis-mit-bohnen.md](../apps/web/src/content/recipes/mexikanisch-inspirierter-reis-mit-bohnen.md) – Mexikanisch inspirierter Reis mit Bohnen

- Kategorie: `Dinner` → `Hauptgericht`

#### [naan.md](../apps/web/src/content/recipes/naan.md) – Naan

- Kategorie: `Breads` → `Brot & Gebäck`

#### [naehrstoffreiches-twix-eis.md](../apps/web/src/content/recipes/naehrstoffreiches-twix-eis.md) – Nährstoffreiches Twix Eis

- Kategorie: `Dessert` → `Kuchen & Dessert`

#### [nudeln-im-curry-mit-erdnuss-und-limetten.md](../apps/web/src/content/recipes/nudeln-im-curry-mit-erdnuss-und-limetten.md) – Nudeln im Curry mit Erdnuss und Limetten

- Kategorie: `Dinner` → `Hauptgericht`

#### [one-pot-lasagne.md](../apps/web/src/content/recipes/one-pot-lasagne.md) – One Pot Lasagne

- Schreibweise: `one pot` → `One Pot`, `proteinreich` → `Proteinreich`, `deutsch` → `Deutsch`, `pasta` → `Pasta`, `familienrezept` → `Familienrezept`, `gesund` → `Gesund`
- Tags danach: `One Pot`, `Vegetarisch`, `Vegan`, `Proteinreich`, `Deutsch`, `Pasta`, `Familienrezept`, `Gesund`, `ocr`

#### [orange-chicken.md](../apps/web/src/content/recipes/orange-chicken.md) – Orange "Chicken"

- Kategorie: `Snacks` → `Vorspeise & Snack`

#### [orangen-sesam-tofu.md](../apps/web/src/content/recipes/orangen-sesam-tofu.md) – Orangen-Sesam-Tofu

- Kategorie-Tag entfernt: `Hauptgericht`
- Tags danach: `ocr`, `Vegan`, `Vegetarisch`, `Asiatisch`, `Chinesisch`, `Tofu`, `Glutenfrei möglich`, `Süß-sauer`

#### [orzo-onepot-paprika-sahne-haehnchen.md](../apps/web/src/content/recipes/orzo-onepot-paprika-sahne-haehnchen.md) – Orzo OnePot Paprika Sahne Hähnchen

- Schreibweise: `pasta` → `Pasta`, `familienrezept` → `Familienrezept`
- Tags danach: `OnePot`, `Hähnchen`, `Pasta`, `Familienrezept`, `Schnelles Gericht`, `Auflauf`, `Einfach`, `Orzo`, `Alltagsküche`, `ocr`

#### [paitan-style-vegi-ramen-lemon-mediteranian.md](../apps/web/src/content/recipes/paitan-style-vegi-ramen-lemon-mediteranian.md) – Paitan Style Vegi Ramen – Lemon Mediteranian

- Kategorie: `Dinner` → `Hauptgericht`

#### [pancake.md](../apps/web/src/content/recipes/pancake.md) – Pancake

- Kategorie: `Desserts` → `Frühstück`

#### [panzanella-italienischer-brotsalat.md](../apps/web/src/content/recipes/panzanella-italienischer-brotsalat.md) – Panzanella – Italienischer Brotsalat

- Kategorie: `Side Dishes` → `Beilage`

#### [panzanella-mit-linsen-und-gegrillten-pfirsichen.md](../apps/web/src/content/recipes/panzanella-mit-linsen-und-gegrillten-pfirsichen.md) – Panzanella mit Linsen und gegrillten Pfirsichen

- Kategorie: `Dinner` → `Hauptgericht`

#### [papayasalat-mit-kohlrabi-anstatt-papaya.md](../apps/web/src/content/recipes/papayasalat-mit-kohlrabi-anstatt-papaya.md) – "Papayasalat" mit Kohlrabi anstatt Papaya

- Kategorie: `Soups And Stews` → `Suppe & Eintopf`

#### [parnierte-planted-chicken-tonkatsu-style.md](../apps/web/src/content/recipes/parnierte-planted-chicken-tonkatsu-style.md) – Parnierte Planted Chicken Tonkatsu Style

- Kategorie: `Dinner` → `Hauptgericht`

#### [pasta-mit-cherrytomaten.md](../apps/web/src/content/recipes/pasta-mit-cherrytomaten.md) – Pasta mit Cherrytomaten

- Kategorie: `Dinner` → `Hauptgericht`

#### [pasta-mit-karamellisierten-zwiebeln.md](../apps/web/src/content/recipes/pasta-mit-karamellisierten-zwiebeln.md) – Pasta mit karamellisierten Zwiebeln

- Kategorie: `Dinner` → `Hauptgericht`

#### [pasta-mit-safrankarotten-sauce.md](../apps/web/src/content/recipes/pasta-mit-safrankarotten-sauce.md) – Pasta mit Safran/Karotten-Sauce

- Kategorie: `Dinner` → `Hauptgericht`

#### [patatas-bravas.md](../apps/web/src/content/recipes/patatas-bravas.md) – Patatas Bravas

- Kategorie: `Dinner` → `Hauptgericht`

#### [persischer-shish-andaz-walnussauberginen-eintopf.md](../apps/web/src/content/recipes/persischer-shish-andaz-walnussauberginen-eintopf.md) – Persischer Shish Andaz – Walnuss‑Auberginen-Eintopf

- Kategorie: `Dinner` → `Hauptgericht`

#### [pesto-genovese.md](../apps/web/src/content/recipes/pesto-genovese.md) – Pesto Genovese

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [pesto-rustico.md](../apps/web/src/content/recipes/pesto-rustico.md) – Pesto Rustico

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [pfeffersauce-mit-sherry.md](../apps/web/src/content/recipes/pfeffersauce-mit-sherry.md) – Pfeffersauce mit Sherry

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [pickled-anything.md](../apps/web/src/content/recipes/pickled-anything.md) – Pickled Anything

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [pilzlasagne-optional-mit-spinat.md](../apps/web/src/content/recipes/pilzlasagne-optional-mit-spinat.md) – Pilzlasagne – optional mit Spinat

- Kategorie: `Dinner` → `Hauptgericht`

#### [pilzsauce-mit-apfelstucken.md](../apps/web/src/content/recipes/pilzsauce-mit-apfelstucken.md) – Pilzsauce mit Apfelstücken

- Kategorie: `Side Dishes` → `Beilage`

#### [pilzsauce-mit-getrockneten-pilzen.md](../apps/web/src/content/recipes/pilzsauce-mit-getrockneten-pilzen.md) – Pilzsauce mit getrockneten Pilzen

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [pilzsauce-tine.md](../apps/web/src/content/recipes/pilzsauce-tine.md) – Pilzsauce Tine

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [pitas.md](../apps/web/src/content/recipes/pitas.md) – Pitas

- Kategorie: `Breads` → `Brot & Gebäck`

#### [pizokel-mit-erbsen-barlauch-minze-und-zedernkernen.md](../apps/web/src/content/recipes/pizokel-mit-erbsen-barlauch-minze-und-zedernkernen.md) – Pizokel mit Erbsen, Bärlauch, Minze und Zedernkernen

- Kategorie: `Dinner` → `Hauptgericht`

#### [pizza-chiliol.md](../apps/web/src/content/recipes/pizza-chiliol.md) – Pizza Chiliöl

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md](../apps/web/src/content/recipes/pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md) – Pizzateig für Neapolitan-Style-Pizza aus dem Ofen zuhause

- Kategorie: `Snacks` → `Vorspeise & Snack`

#### [polenta.md](../apps/web/src/content/recipes/polenta.md) – Polenta

- Kategorie: `Side Dishes` → `Beilage`

#### [polentaschnitten.md](../apps/web/src/content/recipes/polentaschnitten.md) – Polentaschnitten

- Kategorie: `Desserts` → `Hauptgericht`
- Tag ergänzt: `Beilage`
- Tags danach: `Samsung Food Import`, `Beilage`

#### [pulled-mushrooms.md](../apps/web/src/content/recipes/pulled-mushrooms.md) – Pulled Mushrooms

- Kategorie: `Appetizers` → `Vorspeise & Snack`

#### [rahmwirsing-mit-pasta-oder-gnocchi.md](../apps/web/src/content/recipes/rahmwirsing-mit-pasta-oder-gnocchi.md) – Rahmwirsing mit Pasta oder Gnocchi

- Kategorie: `Dinner` → `Hauptgericht`

#### [ramen-tofu-by-vegantanmen.md](../apps/web/src/content/recipes/ramen-tofu-by-vegantanmen.md) – Ramen Tofu (by Vegantanmen)

- Kategorie: `Snacks` → `Vorspeise & Snack`

#### [rayu-chiliol.md](../apps/web/src/content/recipes/rayu-chiliol.md) – Rayu Chiliöl

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [reisbowl.md](../apps/web/src/content/recipes/reisbowl.md) – Reisbowl

- Kategorie: `Dinner` → `Hauptgericht`

#### [risotto-cacio-e-pepe-mit-limette.md](../apps/web/src/content/recipes/risotto-cacio-e-pepe-mit-limette.md) – Risotto Cacio e Pepe mit Limette

- Kategorie: `Appetizers` → `Hauptgericht`

#### [risotto-mit-frischen-steinpilzen.md](../apps/web/src/content/recipes/risotto-mit-frischen-steinpilzen.md) – Risotto mit frischen Steinpilzen

- Kategorie: `Dinner` → `Hauptgericht`

#### [risotto-mit-glasierten-feigen.md](../apps/web/src/content/recipes/risotto-mit-glasierten-feigen.md) – Risotto mit glasierten Feigen

- Kategorie: `Dinner` → `Hauptgericht`

#### [risotto-mit-lauch-und-fenchel.md](../apps/web/src/content/recipes/risotto-mit-lauch-und-fenchel.md) – Risotto mit Lauch und Fenchel

- Kategorie: `Dinner` → `Hauptgericht`

#### [risotto-mit-rotkabis-orange-und-mascarpone-safran-creme.md](../apps/web/src/content/recipes/risotto-mit-rotkabis-orange-und-mascarpone-safran-creme.md) – Risotto mit Rotkabis, Orange und Mascarpone-Safran-Creme

- Kategorie: `Dinner` → `Hauptgericht`

#### [risotto-mit-spargeln.md](../apps/web/src/content/recipes/risotto-mit-spargeln.md) – Risotto mit Spargeln

- Kategorie: `Dinner` → `Hauptgericht`

#### [risotto-ohne-ruhren.md](../apps/web/src/content/recipes/risotto-ohne-ruhren.md) – Risotto ohne Rühren

- Kategorie: `Dinner` → `Hauptgericht`

#### [safranrisotto-mit-zucchini.md](../apps/web/src/content/recipes/safranrisotto-mit-zucchini.md) – Safranrisotto mit Zucchini

- Kategorie: `Dinner` → `Hauptgericht`

#### [sauce-hollondaise.md](../apps/web/src/content/recipes/sauce-hollondaise.md) – Sauce Hollondaise

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [sauerteig-brot-weizenweissmehl-dinkelmehl-und-roggenvollkorn.md](../apps/web/src/content/recipes/sauerteig-brot-weizenweissmehl-dinkelmehl-und-roggenvollkorn.md) – Sauerteig Brot – Weizenweissmehl, Dinkelmehl und Roggenvollkorn

- Kategorie: `Breads` → `Brot & Gebäck`

#### [sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md](../apps/web/src/content/recipes/sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md) – Sauerteig Brot – Weizenweissmehl und Roggenvollkorn

- Kategorie: `Breads` → `Brot & Gebäck`

#### [sauerteig-cracker.md](../apps/web/src/content/recipes/sauerteig-cracker.md) – Sauerteig-Cracker

- Kategorie: `Snacks` → `Vorspeise & Snack`

#### [sauerteig-starter.md](../apps/web/src/content/recipes/sauerteig-starter.md) – Sauerteig Starter

- Kategorie: `Desserts` → `Backen`

#### [schnittlauch-oder-kressebrot.md](../apps/web/src/content/recipes/schnittlauch-oder-kressebrot.md) – Schnittlauch oder Kressebrot

- Kategorie: `Appetizers` → `Vorspeise & Snack`

#### [selbstgemachte-kartoffel-smileys.md](../apps/web/src/content/recipes/selbstgemachte-kartoffel-smileys.md) – Selbstgemachte Kartoffel Smileys

- Kategorie: `Snacks & Beilagen` → `Beilage`

#### [shakshuka.md](../apps/web/src/content/recipes/shakshuka.md) – Shakshuka

- Kategorie: `Dinner` → `Hauptgericht`

#### [spaghettoni-aglio-e-olio.md](../apps/web/src/content/recipes/spaghettoni-aglio-e-olio.md) – Spaghettoni Aglio e Olio

- Kategorie: `Dinner` → `Hauptgericht`

#### [spaghettoni-mit-breadcrumbs.md](../apps/web/src/content/recipes/spaghettoni-mit-breadcrumbs.md) – Spaghettoni mit Breadcrumbs

- Kategorie: `Dinner` → `Hauptgericht`

#### [spaghettoni-mit-gerostetem-blumenkohl.md](../apps/web/src/content/recipes/spaghettoni-mit-gerostetem-blumenkohl.md) – Spaghettoni mit geröstetem Blumenkohl

- Kategorie: `Dinner` → `Hauptgericht`

#### [spanische-aolio-mit-paprika.md](../apps/web/src/content/recipes/spanische-aolio-mit-paprika.md) – Spanische Aolio mit Paprika

- Kategorie: `Appetizers` → `Vorspeise & Snack`

#### [spatzli-mit-tomaten.md](../apps/web/src/content/recipes/spatzli-mit-tomaten.md) – Spätzli mit Tomaten

- Kategorie: `Dinner` → `Hauptgericht`

#### [spatzli.md](../apps/web/src/content/recipes/spatzli.md) – Spätzli

- Kategorie: `Dinner` → `Hauptgericht`

#### [steinpilzcreme-mit-getrockneten-steinpilzen.md](../apps/web/src/content/recipes/steinpilzcreme-mit-getrockneten-steinpilzen.md) – Steinpilzcreme mit getrockneten Steinpilzen

- Kategorie: `Appetizers` → `Vorspeise & Snack`

#### [stroganoff-mit-pilzen.md](../apps/web/src/content/recipes/stroganoff-mit-pilzen.md) – Stroganoff mit Pilzen

- Kategorie: `Dinner` → `Hauptgericht`

#### [susskartoffel-chill.md](../apps/web/src/content/recipes/susskartoffel-chill.md) – Süsskartoffel Chill

- Kategorie: `Dinner` → `Hauptgericht`

#### [taco-mit-jackfruit-ribs-knoblauch-mayo-und-eingelegten-zwiebeln.md](../apps/web/src/content/recipes/taco-mit-jackfruit-ribs-knoblauch-mayo-und-eingelegten-zwiebeln.md) – Taco mit Jackfruit Ribs, Knoblauch-Mayo und eingelegten Zwiebeln

- Kategorie: `Dinner` → `Hauptgericht`

#### [tacos-mit-panierten-pilzen-oder-tofuschnitzeln-und-hot-sauce.md](../apps/web/src/content/recipes/tacos-mit-panierten-pilzen-oder-tofuschnitzeln-und-hot-sauce.md) – Tacos mit panierten Pilzen oder Tofuschnitzeln und Hot-Sauce

- Kategorie: `Dinner` → `Hauptgericht`

#### [tantanmen-sichuan-style-mit-vegetarischem-hack-mais-und-einem-ramenei.md](../apps/web/src/content/recipes/tantanmen-sichuan-style-mit-vegetarischem-hack-mais-und-einem-ramenei.md) – Tantanmen Sichuan Style mit vegetarischem Hack, Mais und einem Ramenei

- Kategorie: `Dinner` → `Hauptgericht`

#### [tofu-hack-tortilla-wrap.md](../apps/web/src/content/recipes/tofu-hack-tortilla-wrap.md) – Tofu-Hack Tortilla Wrap

- Kategorie-Tag entfernt: `Mittagessen`, `Abendessen`
- Tags danach: `ocr`, `Vegan`, `Wrap`, `Tofu`, `Schnell`, `Mexikanisch`, `Pflanzlich`

#### [tofu-schawarma.md](../apps/web/src/content/recipes/tofu-schawarma.md) – Tofu Schawarma

- Kategorie-Tag entfernt: `Abendessen`
- Tags danach: `ocr`, `Vegan`, `Tofu`, `Schawarma`, `Schnelle Küche`, `Orientalisch`, `Gesund`, `Fladenbrot`

#### [tomatensauce-mit-gerostetem-tomaten-und-peperoni.md](../apps/web/src/content/recipes/tomatensauce-mit-gerostetem-tomaten-und-peperoni.md) – Tomatensauce mit geröstetem Tomaten und Peperoni

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [vegane-schnitzel-mit-saitan-und-jackfruit.md](../apps/web/src/content/recipes/vegane-schnitzel-mit-saitan-und-jackfruit.md) – Vegane Schnitzel mit Saitan und Jackfruit

- Kategorie: `Dinner` → `Hauptgericht`

#### [vegane-thunfisch-knusprige-reishappen.md](../apps/web/src/content/recipes/vegane-thunfisch-knusprige-reishappen.md) – Vegane "Thunfisch" Knusprige Reishappen

- Kategorie: `Vorspeise` → `Vorspeise & Snack`
- Kategorie-Tag entfernt: `Fingerfood`
- Tags danach: `ocr`, `Vegan`, `Japanisch`, `Fusion`, `Sushi-inspiriert`, `Wassermelone`, `Reis`, `Scharf`, `Sommer`, `Partysnack`

#### [veganer-lachsersatz.md](../apps/web/src/content/recipes/veganer-lachsersatz.md) – Veganer Lachsersatz

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md](../apps/web/src/content/recipes/vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md) – Vegetarische Capuns, in Suppe angerichtet, mit Orangenabrieb

- Kategorie: `Soups And Stews` → `Suppe & Eintopf`

#### [vegetarische-capuns.md](../apps/web/src/content/recipes/vegetarische-capuns.md) – Vegetarische Capuns

- Kategorie: `Dinner` → `Hauptgericht`

#### [vegetarische-chorizo-mit-sojahack.md](../apps/web/src/content/recipes/vegetarische-chorizo-mit-sojahack.md) – Vegetarische Chorizo mit Sojahack

- Kategorie: `Appetizers` → `Vorspeise & Snack`

#### [vegetarische-hacktatschli.md](../apps/web/src/content/recipes/vegetarische-hacktatschli.md) – Vegetarische "Hacktätschli"

- Kategorie: `Dinner` → `Hauptgericht`

#### [vegetarische-jackfruit-ribs.md](../apps/web/src/content/recipes/vegetarische-jackfruit-ribs.md) – Vegetarische Jackfruit «Ribs»

- Kategorie: `Appetizers` → `Hauptgericht`

#### [vegetarische-paella.md](../apps/web/src/content/recipes/vegetarische-paella.md) – Vegetarische Paella

- Kategorie: `Dinner` → `Hauptgericht`

#### [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) – Vegetarische Pho mit Austernpilzen aus dem Ofen

- Kategorie: `Dinner` → `Hauptgericht`

#### [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) – Vegetarische Reisnudelbowl (Bun)

- Kategorie: `Dinner` → `Hauptgericht`

#### [vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md](../apps/web/src/content/recipes/vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md) – Vegetarische Suppe – inspiriert von Peruanischer Chupe di Camarones

- Kategorie: `Main Course` → `Hauptgericht`

#### [vegetarischer-shepards-pie.md](../apps/web/src/content/recipes/vegetarischer-shepards-pie.md) – Vegetarischer Shepard’s Pie

- Kategorie: `Dinner` → `Hauptgericht`

#### [vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md](../apps/web/src/content/recipes/vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md) – Vegetarisches Tatar mit konfierten Tomaten und Auberginen

- Kategorie: `Appetizers` → `Vorspeise & Snack`

#### [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) – Vegetarisches Vindaloo

- Kategorie: `Dinner` → `Hauptgericht`

#### [vegi-bolognese.md](../apps/web/src/content/recipes/vegi-bolognese.md) – Vegi Bolognese

- Kategorie: `Dinner` → `Hauptgericht`

#### [vegi-ceviche.md](../apps/web/src/content/recipes/vegi-ceviche.md) – Vegi Ceviche

- Kategorie: `Dinner` → `Hauptgericht`

#### [vegiburger-mit-patty-auf-pilzbasis.md](../apps/web/src/content/recipes/vegiburger-mit-patty-auf-pilzbasis.md) – Vegiburger mit Patty auf Pilzbasis

- Kategorie: `Dinner` → `Hauptgericht`

#### [warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md](../apps/web/src/content/recipes/warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md) – Warmer Asia Brokkoli Salat mit Soja/Miso-Sauce

- Kategorie: `Side Dishes` → `Beilage`

#### [weisse-bohnen-mit-reis-aus-dem-ofen.md](../apps/web/src/content/recipes/weisse-bohnen-mit-reis-aus-dem-ofen.md) – Weiße Bohnen mit Reis aus dem Ofen

- Schreibweise: `vegetarisch` → `Vegetarisch`, `schnell` → `Schnell`, `einfach` → `Einfach`, `italienisch inspiriert` → `Italienisch inspiriert`
- Tags danach: `ocr`, `Vegetarisch`, `Ofengericht`, `Hülsenfrüchte`, `Schnell`, `Einfach`, `Reis`, `Italienisch inspiriert`

#### [zimtsterne-zuckerfrei.md](../apps/web/src/content/recipes/zimtsterne-zuckerfrei.md) – Zimtsterne (zuckerfrei)

- Kategorie: `Gebäck` → `Kuchen & Dessert`
- Schreibweise: `zuckerfrei` → `Zuckerfrei`, `glutenfrei` → `Glutenfrei`, `gesund` → `Gesund`, `nussbasis` → `Nussbasis`, `ohne Industriezucker` → `Ohne Industriezucker`
- Tags danach: `ocr`, `Weihnachten`, `Plätzchen`, `Zuckerfrei`, `Glutenfrei`, `Gesund`, `Nussbasis`, `Kinder`, `Frühstück`, `Brotbox`, `Advent`, `Ohne Industriezucker`

#### [zintronenpesto.md](../apps/web/src/content/recipes/zintronenpesto.md) – Zintronenpesto

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`

#### [zitronen-fenchel-erbsen-pasta.md](../apps/web/src/content/recipes/zitronen-fenchel-erbsen-pasta.md) – Zitronen Fenchel Erbsen Pasta

- Kategorie: `Dinner` → `Hauptgericht`

#### [zopf.md](../apps/web/src/content/recipes/zopf.md) – Zopf

- Schreibweise: `brot` → `Brot`, `backen` → `Backen`, `sonntagsbrot` → `Sonntagsbrot`, `hefe` → `Hefe`, `traditional` → `Traditional`
- Kategorie-Tag entfernt: `Brot`
- Tags danach: `Backen`, `Sonntagsbrot`, `Hefe`, `Traditional`, `ocr`

#### [zucchini-kastenkuchen-suess-oder-herzhaft.md](../apps/web/src/content/recipes/zucchini-kastenkuchen-suess-oder-herzhaft.md) – Zucchini-Kastenkuchen – süß oder herzhaft

- Kategorie: `Kuchen & Gebäck` → `Kuchen & Dessert`
- Schreibweise: `gesund` → `Gesund`, `vegetarisch` → `Vegetarisch`, `süß` → `Süß`, `herzhaft` → `Herzhaft`
- Tags danach: `ocr`, `Gemüsekuchen`, `Zucchini`, `Kastenkuchen`, `Familienküche`, `Gemüseverstecker`, `Gesund`, `Vegetarisch`, `Süß`, `Herzhaft`, `Backen`

#### [zucchini-pfannenbrot-ohne-hefe-1.md](../apps/web/src/content/recipes/zucchini-pfannenbrot-ohne-hefe-1.md) – Zucchini-Pfannenbrot (ohne Hefe)

- Schreibweise: `hefefrei` → `Hefefrei`
- Kategorie-Tag entfernt: `Brot`
- Tags danach: `ocr`, `Gemüseverstecker`, `Familienküche`, `Hefefrei`, `Pfannenbrot`, `Vegetarisch`, `Kinder`

#### [zucchini-pfannenbrot-ohne-hefe.md](../apps/web/src/content/recipes/zucchini-pfannenbrot-ohne-hefe.md) – Zucchini-Pfannenbrot (ohne Hefe)

- Schreibweise: `hefefrei` → `Hefefrei`, `schnelles Brot` → `Schnelles Brot`
- Tags danach: `Gemüseverstecker`, `Familienküche`, `Hefefrei`, `Pfannenbrot`, `Kindergericht`, `Vegetarisch`, `Schnelles Brot`, `ocr`

#### [zwiebelsauce.md](../apps/web/src/content/recipes/zwiebelsauce.md) – Zwiebelsauce

- Kategorie: `Condiments And Sauces` → `Sauce & Dip`
