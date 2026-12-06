# Rezept-Normalisierung – 2026-11-30

Modus: **WRITE (Änderungen geschrieben)**  
Skript: `apps/web/src/scripts/admin/normalize-recipes.ts`

## Zusammenfassung

| | Anzahl |
|---|---:|
| Rezepte gesamt | 221 (vorher 226) |
| Dateien mit Änderungen | 76 |
| davon Kategorie geändert | 28 |
| davon Tags geändert | 55 |
| Tags umgeschrieben (Gross/klein) | 0 |
| Tag-Duplikate entfernt | 7 |
| Tags per Synonym zusammengeführt | 76 |
| Kategorie-Tags entfernt | 0 |
| Tags ergänzt | 8 |
| Kategorie manuell festgelegt | 38 |
| Duplikate zusammengeführt (Datei gelöscht) | 5 |
| Review: mehrdeutige Kategorien | 0 |
| Review: unbekannte/fehlende Kategorien | 0 |
| Review: Kategorie passt evtl. nicht zum Inhalt | 0 |
| Review: Kategorie-Tags behalten (weichen von Kategorie ab) | 0 |
| Review: Synonym-Gruppen | 0 |
| Review: mögliche Duplikat-Paare | 0 (16 bekannte Varianten ausgeblendet) |
| Dateien geschrieben | 76 |
| Dateien gelöscht | 5 |

### Kategorie-Verteilung danach

| Kategorie | Rezepte |
|---|---:|
| Hauptgericht | 132 |
| Sauce & Dip | 30 |
| Brot & Gebäck | 12 |
| Beilage | 12 |
| Salat | 10 |
| Vorspeise & Snack | 10 |
| Kuchen & Dessert | 6 |
| Suppe & Eintopf | 5 |
| Backen | 2 |
| Frühstück | 2 |

System-Tags (`ocr`, `Samsung Food Import`) bleiben unverändert und werden in der UI ausgeblendet.

## Review-Liste

Hier wird nichts automatisch geändert. Bitte entscheiden.

### 0. Manuell festgelegt (CATEGORY_OVERRIDES)

| Datei | Titel | Alt | Neu | Notiz |
|---|---|---|---|---|
| [asia-brokkoli-salat-soja-und-sauer.md](../apps/web/src/content/recipes/asia-brokkoli-salat-soja-und-sauer.md) | Asia Brokkoli Salat – Soja und Sauer | Beilage | Salat |  |
| [bananen-karotten-muffins.md](../apps/web/src/content/recipes/bananen-karotten-muffins.md) | Bananen-Karotten-Muffins | Backen | Backen |  |
| [bratkartoffeln-im-ofen.md](../apps/web/src/content/recipes/bratkartoffeln-im-ofen.md) | Bratkartoffeln im Ofen | Vorspeise & Snack | Beilage |  |
| [brokkolini-auf-selbstgemachten-pilzketchup.md](../apps/web/src/content/recipes/brokkolini-auf-selbstgemachten-pilzketchup.md) | Brokkolini auf selbstgemachten Pilzketchup | Sauce & Dip | Vorspeise & Snack |  |
| [bulgursalat.md](../apps/web/src/content/recipes/bulgursalat.md) | Bulgursalat | Beilage | Salat |  |
| [clear-style-ramen-mediterranean-lemon.md](../apps/web/src/content/recipes/clear-style-ramen-mediterranean-lemon.md) | "Clear Style" Ramen – Mediterranean Lemon | Vorspeise & Snack | Suppe & Eintopf |  |
| [deconstructed-falafel.md](../apps/web/src/content/recipes/deconstructed-falafel.md) | Deconstructed Falafel | Vorspeise & Snack | Hauptgericht |  |
| [dijon-senfsauce.md](../apps/web/src/content/recipes/dijon-senfsauce.md) | Dijon Senfsauce | Sauce & Dip | Sauce & Dip | Schritte identisch mit Pfeffersauce mit Sherry – vermutlich Import-Fehler |
| [falafal-mit-salaten.md](../apps/web/src/content/recipes/falafal-mit-salaten.md) | Falafal mit Salaten | Vorspeise & Snack | Hauptgericht |  |
| [familienmenu-einfaches-linsendahl.md](../apps/web/src/content/recipes/familienmenu-einfaches-linsendahl.md) | Familienmenu: Einfaches Linsendahl | Hauptgericht | Hauptgericht |  |
| [flammkuchen.md](../apps/web/src/content/recipes/flammkuchen.md) | Flammkuchen | Hauptgericht | Hauptgericht |  |
| [focaccia.md](../apps/web/src/content/recipes/focaccia.md) | Focaccia | Vorspeise & Snack | Brot & Gebäck |  |
| [garlic-tofu-a-la-garlic-shrimps-chili-ol.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-chili-ol.md) | Garlic Tofu (a la Garlic Shrimps) – Chili-Öl | Vorspeise & Snack | Hauptgericht |  |
| [gefullte-auberginenrollen-mit-curry-kokos-dal.md](../apps/web/src/content/recipes/gefullte-auberginenrollen-mit-curry-kokos-dal.md) | Gefüllte Auberginenrollen mit Curry-Kokos-Dal | Vorspeise & Snack | Hauptgericht |  |
| [kisir.md](../apps/web/src/content/recipes/kisir.md) | Kisir | Hauptgericht | Salat |  |
| [orange-chicken.md](../apps/web/src/content/recipes/orange-chicken.md) | Orange "Chicken" | Vorspeise & Snack | Hauptgericht |  |
| [paitan-style-vegi-ramen-lemon-mediteranian.md](../apps/web/src/content/recipes/paitan-style-vegi-ramen-lemon-mediteranian.md) | Paitan Style Vegi Ramen – Lemon Mediteranian | Hauptgericht | Suppe & Eintopf |  |
| [pancake.md](../apps/web/src/content/recipes/pancake.md) | Pancake | Frühstück | Frühstück |  |
| [panzanella-italienischer-brotsalat.md](../apps/web/src/content/recipes/panzanella-italienischer-brotsalat.md) | Panzanella – Italienischer Brotsalat | Beilage | Salat |  |
| [panzanella-mit-linsen-und-gegrillten-pfirsichen.md](../apps/web/src/content/recipes/panzanella-mit-linsen-und-gegrillten-pfirsichen.md) | Panzanella mit Linsen und gegrillten Pfirsichen | Hauptgericht | Salat |  |
| [papayasalat-mit-kohlrabi-anstatt-papaya.md](../apps/web/src/content/recipes/papayasalat-mit-kohlrabi-anstatt-papaya.md) | "Papayasalat" mit Kohlrabi anstatt Papaya | Suppe & Eintopf | Salat |  |
| [patatas-bravas.md](../apps/web/src/content/recipes/patatas-bravas.md) | Patatas Bravas | Hauptgericht | Beilage |  |
| [pilzsauce-mit-apfelstucken.md](../apps/web/src/content/recipes/pilzsauce-mit-apfelstucken.md) | Pilzsauce mit Apfelstücken | Beilage | Sauce & Dip |  |
| [pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md](../apps/web/src/content/recipes/pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md) | Pizzateig für Neapolitan-Style-Pizza aus dem Ofen zuhause | Vorspeise & Snack | Brot & Gebäck |  |
| [polentaschnitten.md](../apps/web/src/content/recipes/polentaschnitten.md) | Polentaschnitten | Hauptgericht | Hauptgericht | Hauptgericht und Beilage |
| [ramen-tofu-by-vegantanmen.md](../apps/web/src/content/recipes/ramen-tofu-by-vegantanmen.md) | Ramen Tofu (by Vegantanmen) | Vorspeise & Snack | Hauptgericht |  |
| [risotto-cacio-e-pepe-mit-limette.md](../apps/web/src/content/recipes/risotto-cacio-e-pepe-mit-limette.md) | Risotto Cacio e Pepe mit Limette | Hauptgericht | Hauptgericht |  |
| [sauerteig-starter.md](../apps/web/src/content/recipes/sauerteig-starter.md) | Sauerteig Starter | Backen | Backen |  |
| [schnittlauch-oder-kressebrot.md](../apps/web/src/content/recipes/schnittlauch-oder-kressebrot.md) | Schnittlauch oder Kressebrot | Vorspeise & Snack | Brot & Gebäck |  |
| [spanische-aolio-mit-paprika.md](../apps/web/src/content/recipes/spanische-aolio-mit-paprika.md) | Spanische Aolio mit Paprika | Vorspeise & Snack | Sauce & Dip |  |
| [steinpilzcreme-mit-getrockneten-steinpilzen.md](../apps/web/src/content/recipes/steinpilzcreme-mit-getrockneten-steinpilzen.md) | Steinpilzcreme mit getrockneten Steinpilzen | Vorspeise & Snack | Sauce & Dip |  |
| [veganer-lachsersatz.md](../apps/web/src/content/recipes/veganer-lachsersatz.md) | Veganer Lachsersatz | Sauce & Dip | Beilage |  |
| [vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md](../apps/web/src/content/recipes/vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md) | Vegetarische Capuns, in Suppe angerichtet, mit Orangenabrieb | Suppe & Eintopf | Hauptgericht |  |
| [vegetarische-jackfruit-ribs.md](../apps/web/src/content/recipes/vegetarische-jackfruit-ribs.md) | Vegetarische Jackfruit «Ribs» | Hauptgericht | Hauptgericht |  |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | Vegetarische Pho mit Austernpilzen aus dem Ofen | Hauptgericht | Suppe & Eintopf |  |
| [vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md](../apps/web/src/content/recipes/vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md) | Vegetarische Suppe – inspiriert von Peruanischer Chupe di Camarones | Hauptgericht | Suppe & Eintopf |  |
| [warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md](../apps/web/src/content/recipes/warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md) | Warmer Asia Brokkoli Salat mit Soja/Miso-Sauce | Beilage | Salat |  |
| [zimtsterne-zuckerfrei.md](../apps/web/src/content/recipes/zimtsterne-zuckerfrei.md) | Zimtsterne (zuckerfrei) | Kuchen & Dessert | Kuchen & Dessert |  |

### 1. Mehrdeutige Kategorien (nicht gemappt)

Keine.

### 2. Kategorie passt evtl. nicht zum Inhalt

Heuristik auf den Titel-Kopf (Teil vor „mit“, „an“, „–“ …). Das Mapping wird trotzdem angewendet; der Vorschlag ist nur ein Hinweis.

Keine.

### 3. Kategorie-Tags, die behalten wurden

Diese Tags entsprechen einer Kategorie, aber nicht der des Rezepts. Sie wurden nicht entfernt, weil sie evtl. Information tragen (z. B. „Frühstück“ bei einem Kuchen). Tags, die mit der eigenen Kategorie übereinstimmen, wurden entfernt.

Keine.

### 4. Synonym-Vorschläge für Tags

Noch nicht entschieden. Zahl = Anzahl Rezepte nach der Normalisierung. Entschiedene Themen (SYNONYM_THEMES_DECIDED) sind ausgeblendet.

| Thema | Tags |
|---|---|

### Duplikate: Zusammenführung (DUPLICATE_MERGES)

| Behalten | Löschen | Übernommene Tags |
|---|---|---|
| [cremige-tomaten-knoblauch-pasta.md](../apps/web/src/content/recipes/cremige-tomaten-knoblauch-pasta.md) | cremige-tomaten-knoblauch-pasta-1.md | Einfach, Tomatensauce, Pflanzlich |
| [orzo-onepot-paprika-sahne-haehnchen.md](../apps/web/src/content/recipes/orzo-onepot-paprika-sahne-haehnchen.md) | orzo-onepot-paprika-sahne-haehnchen-1.md | – |
| [zucchini-pfannenbrot-ohne-hefe.md](../apps/web/src/content/recipes/zucchini-pfannenbrot-ohne-hefe.md) | zucchini-pfannenbrot-ohne-hefe-1.md | – |
| [selbstgemachte-kartoffel-smileys.md](../apps/web/src/content/recipes/selbstgemachte-kartoffel-smileys.md) | kartoffel-smileys-selbst-gemacht.md | Glutenfrei |
| [kokos-limetten-tofu.md](../apps/web/src/content/recipes/kokos-limetten-tofu.md) | kokos-tofu-curry.md | Scharf, Proteinreich |

### 5. Mögliche Duplikate

Nur Hinweise, nichts wird gelöscht. Ähnlichkeit = Jaccard-Index über Wörter aus Titel, Zutatennamen bzw. Schritt-Texten (0–1). Paare aus KNOWN_DISTINCT sind ausgeblendet.

Keine neuen Kandidaten.
## Änderungen pro Datei

#### [15-minuten-reisnudeln-stroganoff-style.md](../apps/web/src/content/recipes/15-minuten-reisnudeln-stroganoff-style.md) – 15 Minuten Reisnudeln Stroganoff Style

- Duplikat entfernt: `Blitzrezept`
- Synonym: `Familienrezept` → `Familienküche`, `Nudeln` → `Pasta`, `Blitzrezept` → `Schnell`
- Tags danach: `ocr`, `Schnell`, `Einfach`, `Familienküche`, `Pasta`, `Hackfleisch`, `Stroganoff`, `Alltagsküche`

#### [aelplermagronen.md](../apps/web/src/content/recipes/aelplermagronen.md) – Älplermagronen

- Synonym: `Traditional` → `Traditionell`
- Tags danach: `Pasta`, `Käse`, `Kartoffeln`, `Alpen`, `Traditionell`, `Vegetarisch`, `ocr`

#### [anglesey-eggs.md](../apps/web/src/content/recipes/anglesey-eggs.md) – Anglesey Eggs

- Synonym: `Überbacken` → `Ofengericht`
- Tags danach: `ocr`, `Britisch`, `Walisisch`, `Auflauf`, `Hausmannskost`, `Eier`, `Kartoffeln`, `Lauch`, `Ofengericht`

#### [asia-brokkoli-salat-soja-und-sauer.md](../apps/web/src/content/recipes/asia-brokkoli-salat-soja-und-sauer.md) – Asia Brokkoli Salat – Soja und Sauer

- Kategorie: `Beilage` → `Salat`
- Tag ergänzt: `Beilage`
- Tags danach: `Samsung Food Import`, `Beilage`

#### [bananen-karotten-muffins.md](../apps/web/src/content/recipes/bananen-karotten-muffins.md) – Bananen-Karotten-Muffins

- Synonym: `Babykost` → `Babyfreundlich`, `Kleinkind` → `Kinderfreundlich`
- Tags danach: `Babyfreundlich`, `Kinderfreundlich`, `Gesund`, `Zuckerfrei`, `Muffins`, `Frühstück`, `Snack`, `Dinkel`, `Fingerfood`, `ocr`

#### [biberli-ekmek-ac-l-ekmek-tuerkisches-streetfood-aus-hatay.md](../apps/web/src/content/recipes/biberli-ekmek-ac-l-ekmek-tuerkisches-streetfood-aus-hatay.md) – Biberli Ekmek (Acılı Ekmek) – Türkisches Streetfood aus Hatay

- Synonym: `Fladen` → `Fladenbrot`, `Pikant` → `Würzig`
- Tags danach: `ocr`, `Türkisch`, `Streetfood`, `Vegan`, `Fladenbrot`, `Hatay`, `Orientalisch`, `Würzig`

#### [blumenkohl-bolognese-mit-bandnudeln.md](../apps/web/src/content/recipes/blumenkohl-bolognese-mit-bandnudeln.md) – Blumenkohl-Bolognese mit Bandnudeln

- Synonym: `Pflanzenbasiert` → `Pflanzlich`
- Tags danach: `ocr`, `Vegan`, `Pasta`, `Blumenkohl`, `Italienisch`, `Einfach`, `Schnell`, `Pflanzlich`, `Bolognese`

#### [blumenkohl-shawarma-bowl.md](../apps/web/src/content/recipes/blumenkohl-shawarma-bowl.md) – Blumenkohl-Shawarma-Bowl

- Synonym: `Meal-Prep` → `Meal Prep`
- Tags danach: `ocr`, `Vegetarisch`, `Vegan`, `Naher Osten`, `Meal Prep`, `Schnell`, `Shawarma`, `Bowl`, `Gesund`

#### [bratkartoffeln-im-ofen.md](../apps/web/src/content/recipes/bratkartoffeln-im-ofen.md) – Bratkartoffeln im Ofen

- Kategorie: `Vorspeise & Snack` → `Beilage`

#### [brokkoli-kaese-haeppchen.md](../apps/web/src/content/recipes/brokkoli-kaese-haeppchen.md) – Brokkoli Käse Häppchen

- Synonym: `Kinderrezept` → `Kinderfreundlich`, `Gebacken` → `Ofengericht`
- Tags danach: `ocr`, `Brokkoli`, `Käse`, `Kinderfreundlich`, `Vegetarisch`, `Ofengericht`, `Familienküche`

#### [brokkolini-auf-selbstgemachten-pilzketchup.md](../apps/web/src/content/recipes/brokkolini-auf-selbstgemachten-pilzketchup.md) – Brokkolini auf selbstgemachten Pilzketchup

- Kategorie: `Sauce & Dip` → `Vorspeise & Snack`

#### [bulgursalat.md](../apps/web/src/content/recipes/bulgursalat.md) – Bulgursalat

- Kategorie: `Beilage` → `Salat`
- Tag ergänzt: `Beilage`
- Tags danach: `Samsung Food Import`, `Beilage`

#### [clear-style-ramen-mediterranean-lemon.md](../apps/web/src/content/recipes/clear-style-ramen-mediterranean-lemon.md) – "Clear Style" Ramen – Mediterranean Lemon

- Kategorie: `Vorspeise & Snack` → `Suppe & Eintopf`

#### [cremige-backkartoffel-haehnchen-pfanne.md](../apps/web/src/content/recipes/cremige-backkartoffel-haehnchen-pfanne.md) – Cremige Backkartoffel Hähnchen Pfanne

- Synonym: `Kartoffel` → `Kartoffeln`, `Backofen` → `Ofengericht`, `Alltagsgericht` → `Alltagsküche`
- Tags danach: `ocr`, `Kartoffeln`, `Hähnchen`, `Pfannengericht`, `Cremig`, `Ofengericht`, `Familienküche`, `Deutsch`, `Einfach`, `Alltagsküche`

#### [cremige-erdnuss-udon-mit-teriyaki-tofu.md](../apps/web/src/content/recipes/cremige-erdnuss-udon-mit-teriyaki-tofu.md) – Cremige Erdnuss-Udon mit Teriyaki-Tofu

- Synonym: `Nudeln` → `Pasta`
- Tags danach: `ocr`, `Vegan`, `Asiatisch`, `Pasta`, `Tofu`, `Erdnuss`, `Schnell`, `Proteinreich`, `Meal Prep`

#### [cremige-ofengemuese-wuerstchen-pasta.md](../apps/web/src/content/recipes/cremige-ofengemuese-wuerstchen-pasta.md) – Cremige Ofengemüse-Würstchen-Pasta

- Synonym: `Kinderrezept` → `Kinderfreundlich`, `Ofengemüse` → `Ofengericht`
- Tags danach: `ocr`, `Pasta`, `Kinderfreundlich`, `Ofengericht`, `Würstchen`, `Cremig`, `Italienisch`, `Schnell`, `Familienküche`

#### [cremige-tomaten-knoblauch-pasta.md](../apps/web/src/content/recipes/cremige-tomaten-knoblauch-pasta.md) – Cremige Tomaten-Knoblauch-Pasta

- Duplikat entfernt: `Unter 30 Minuten`
- Synonym: `Unter 30 Minuten` → `Schnell`
- Zusammengeführt mit `cremige-tomaten-knoblauch-pasta-1.md`, Tags übernommen: `Einfach`, `Tomatensauce`, `Pflanzlich`
- Tags danach: `Vegan`, `Italienisch`, `Pasta`, `Schnell`, `Cremig`, `Tomaten`, `Knoblauch`, `ocr`, `Einfach`, `Tomatensauce`, `Pflanzlich`

#### [cremiger-haehnchen-kritharaki-auflauf.md](../apps/web/src/content/recipes/cremiger-haehnchen-kritharaki-auflauf.md) – Cremiger Hähnchen-Kritharaki-Auflauf

- Synonym: `Nudeln` → `Pasta`, `Ofenzauberer` → `Ofengericht`
- Tags danach: `ocr`, `Auflauf`, `Hähnchen`, `Pasta`, `Kritharaki`, `Ofengericht`, `Familienküche`, `Alltagsküche`, `Schnell`, `Einfach`

#### [cremiges-mango-tofu-curry.md](../apps/web/src/content/recipes/cremiges-mango-tofu-curry.md) – Cremiges Mango-Tofu-Curry

- Synonym: `Einpfannengericht` → `Ein-Pfannen-Gericht`
- Tags danach: `ocr`, `Vegetarisch`, `Vegan`, `Curry`, `Asiatisch`, `Ein-Pfannen-Gericht`, `Tofu`, `Mango`, `Kokos`, `Scharf`, `Schnell`

#### [deconstructed-falafel.md](../apps/web/src/content/recipes/deconstructed-falafel.md) – Deconstructed Falafel

- Kategorie: `Vorspeise & Snack` → `Hauptgericht`

#### [der-einfachste-gesunde-fruehstueckskuchen.md](../apps/web/src/content/recipes/der-einfachste-gesunde-fruehstueckskuchen.md) – Der einfachste gesunde Frühstückskuchen

- Synonym: `Babykost` → `Babyfreundlich`, `Kinderküche` → `Kinderfreundlich`
- Tags danach: `ocr`, `Frühstück`, `Babyfreundlich`, `Gesund`, `Kinderfreundlich`, `Bananenkuchen`, `Fingerfood`, `Einfrierbar`, `Zuckerfrei möglich`

#### [dijon-senfsauce.md](../apps/web/src/content/recipes/dijon-senfsauce.md) – Dijon Senfsauce

- Tag ergänzt: `Prüfen`
- Tags danach: `Samsung Food Import`, `Prüfen`

#### [eier-wrap-pfanne.md](../apps/web/src/content/recipes/eier-wrap-pfanne.md) – Eier-Wrap-Pfanne

- Synonym: `Low-Carb` → `Low Carb`
- Tags danach: `ocr`, `Schnell`, `Einfach`, `Eier`, `Gesund`, `Low Carb`, `Wrap`, `Avocado`

#### [falafal-mit-salaten.md](../apps/web/src/content/recipes/falafal-mit-salaten.md) – Falafal mit Salaten

- Kategorie: `Vorspeise & Snack` → `Hauptgericht`

#### [focaccia.md](../apps/web/src/content/recipes/focaccia.md) – Focaccia

- Kategorie: `Vorspeise & Snack` → `Brot & Gebäck`

#### [garlic-tofu-a-la-garlic-shrimps-chili-ol.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-chili-ol.md) – Garlic Tofu (a la Garlic Shrimps) – Chili-Öl

- Kategorie: `Vorspeise & Snack` → `Hauptgericht`

#### [gebackener-sushi-reis-mit-tofu-cashew-mayo.md](../apps/web/src/content/recipes/gebackener-sushi-reis-mit-tofu-cashew-mayo.md) – Gebackener Sushi-Reis mit Tofu-Cashew-Mayo

- Synonym: `Gebacken` → `Ofengericht`
- Tags danach: `ocr`, `Vegan`, `Japanisch`, `Sushi`, `Ofengericht`, `Tofu`, `Asiatisch`, `Cashew`, `Meal Prep`

#### [gebratener-tofu-in-wuerziger-ingwer-sojasosse.md](../apps/web/src/content/recipes/gebratener-tofu-in-wuerziger-ingwer-sojasosse.md) – Gebratener Tofu in würziger Ingwer-Sojasoße

- Duplikat entfernt: `Wochentag`
- Synonym: `Wochentag` → `Schnell`
- Tags danach: `ocr`, `Vegetarisch`, `Vegan`, `Asiatisch`, `Tofu`, `Schnell`, `Ein-Pfannen-Gericht`, `Proteinreich`, `Scharf`

#### [gefuellte-kartoffelbrote-mit-glasiertem-tofu-und-tomaten-zwiebel-salat.md](../apps/web/src/content/recipes/gefuellte-kartoffelbrote-mit-glasiertem-tofu-und-tomaten-zwiebel-salat.md) – Gefüllte Kartoffelbrote mit glasiertem Tofu und Tomaten-Zwiebel-Salat

- Duplikat entfernt: `Vegane Küche`
- Synonym: `Vegane Küche` → `Vegan`, `Glutenarm möglich` → `Glutenfrei möglich`
- Tags danach: `ocr`, `Vegan`, `Kartoffeln`, `Tofu`, `Gesund`, `Ofengericht`, `Glutenfrei möglich`, `Meal Prep`

#### [gefullte-auberginenrollen-mit-curry-kokos-dal.md](../apps/web/src/content/recipes/gefullte-auberginenrollen-mit-curry-kokos-dal.md) – Gefüllte Auberginenrollen mit Curry-Kokos-Dal

- Kategorie: `Vorspeise & Snack` → `Hauptgericht`

#### [gemuese-wrap.md](../apps/web/src/content/recipes/gemuese-wrap.md) – Gemüse Wrap

- Synonym: `Meal-Prep` → `Meal Prep`, `Lowcarb` → `Low Carb`
- Tags danach: `ocr`, `Gemüse`, `Wrap`, `Vegetarisch`, `Gesund`, `Meal Prep`, `Frühstück`, `Low Carb`, `Pflanzenpunkte`, `Instagram`

#### [gemueseschnecken.md](../apps/web/src/content/recipes/gemueseschnecken.md) – Gemüseschnecken

- Synonym: `Kinderrezept` → `Kinderfreundlich`, `Schulsnack` → `Brotbox`
- Tags danach: `Kinderfreundlich`, `Gemüse`, `Schnell`, `Vegetarisch`, `Brotbox`, `Gesund`, `ocr`

#### [hackfleisch-kaese-taco.md](../apps/web/src/content/recipes/hackfleisch-kaese-taco.md) – Hackfleisch Käse Taco

- Synonym: `Kinder` → `Kinderfreundlich`, `Nach der Schule` → `Brotbox`
- Tags danach: `Schnell`, `Kinderfreundlich`, `Mexikanisch`, `Hackfleisch`, `Käse`, `Taco`, `Wrap`, `Brotbox`, `Einfach`, `ocr`

#### [kaese-broetchen-wie-vom-baecker-mit-eingeschmuggelter-karottenpower.md](../apps/web/src/content/recipes/kaese-broetchen-wie-vom-baecker-mit-eingeschmuggelter-karottenpower.md) – Käse-Brötchen wie vom Bäcker - mit eingeschmuggelter Karottenpower

- Synonym: `Kinderrezept` → `Kinderfreundlich`
- Tags danach: `ocr`, `Familienküche`, `Gemüseverstecker`, `Brötchen`, `Hefeteig`, `Kinderfreundlich`, `Vegetarisch`, `Backen`

#### [kaesiges-haehnchen-pesto-auflauf.md](../apps/web/src/content/recipes/kaesiges-haehnchen-pesto-auflauf.md) – Käsiges Hähnchen-Pesto-Auflauf

- Synonym: `High-Protein` → `Proteinreich`, `Meal-Prep` → `Meal Prep`, `Familienessen` → `Familienküche`
- Tags danach: `ocr`, `Hähnchen`, `Pesto`, `Auflauf`, `Proteinreich`, `Meal Prep`, `Familienküche`, `Schnell`, `Einfach`, `Fettarm`

#### [karotten-nuggets-mit-kraeuterquark.md](../apps/web/src/content/recipes/karotten-nuggets-mit-kraeuterquark.md) – Karotten-Nuggets mit Kräuterquark

- Synonym: `Kinderrezepte` → `Kinderfreundlich`, `BLW` → `Babyfreundlich`, `Familienrezepte` → `Familienküche`
- Tags danach: `ocr`, `Kinderfreundlich`, `Babyfreundlich`, `Gemüse`, `Gesund`, `Schnell`, `Familienküche`, `Fingerfood`, `Vegetarisch`

#### [kartoffel-dinkel-pizza.md](../apps/web/src/content/recipes/kartoffel-dinkel-pizza.md) – Kartoffel-Dinkel-Pizza

- Synonym: `Kartoffel` → `Kartoffeln`, `Beikost` → `Babyfreundlich`
- Tags danach: `ocr`, `Vegetarisch`, `Gesund`, `Pizza`, `Dinkel`, `Vollkorn`, `Kartoffeln`, `Familienküche`, `Babyfreundlich`

#### [kartoffel-erbsen-tomaten-pfanne.md](../apps/web/src/content/recipes/kartoffel-erbsen-tomaten-pfanne.md) – Kartoffel Erbsen Tomaten Pfanne

- Synonym: `Indisch inspiriert` → `Indisch`
- Tags danach: `Vegan`, `Vegetarisch`, `Pfannengericht`, `Kartoffeln`, `Schnell`, `Einfach`, `Curry`, `Indisch`, `ocr`

#### [kisir.md](../apps/web/src/content/recipes/kisir.md) – Kisir

- Kategorie: `Hauptgericht` → `Salat`
- Tag ergänzt: `Als Hauptgericht`
- Tags danach: `Samsung Food Import`, `Als Hauptgericht`

#### [knutschi-bolognese-auflauf.md](../apps/web/src/content/recipes/knutschi-bolognese-auflauf.md) – Knutschi Bolognese Auflauf

- Synonym: `Kinderrezept` → `Kinderfreundlich`, `Familienessen` → `Familienküche`
- Tags danach: `ocr`, `Kinderfreundlich`, `Auflauf`, `Bolognese`, `Klöße`, `Familienküche`, `Deutsch`, `Hackfleisch`, `Pasta`

#### [kokos-limetten-tofu.md](../apps/web/src/content/recipes/kokos-limetten-tofu.md) – Kokos-Limetten-Tofu

- Duplikat entfernt: `Unter 15 Minuten`
- Synonym: `Unter 15 Minuten` → `Schnell`, `Reisgerichte` → `Reis`
- Zusammengeführt mit `kokos-tofu-curry.md`, Tags übernommen: `Scharf`, `Proteinreich`
- Tags danach: `ocr`, `Vegetarisch`, `Vegan`, `Asiatisch`, `Schnell`, `Tofu`, `Kokos`, `Curry`, `Reis`, `Scharf`, `Proteinreich`

#### [lila-nudeln-mit-rotkohl-sauce.md](../apps/web/src/content/recipes/lila-nudeln-mit-rotkohl-sauce.md) – Lila Nudeln mit Rotkohl-Sauce

- Synonym: `Familienfreundlich` → `Familienküche`
- Tags danach: `ocr`, `Vegan`, `Viral`, `Rotkohl`, `Pasta`, `Cremig`, `Familienküche`, `Vollkorn`, `Glutenfrei möglich`, `Einfrierbar`

#### [naehrstoffreiches-twix-eis.md](../apps/web/src/content/recipes/naehrstoffreiches-twix-eis.md) – Nährstoffreiches Twix Eis

- Synonym: `Cashews` → `Cashew`
- Tags danach: `ocr`, `Eis`, `Gesund`, `Nährstoffreich`, `Proteinreich`, `Vegan`, `Zuckerfrei`, `Snack`, `Sommer`, `Cashew`, `Karamell`

#### [ofencurry-mit-reis.md](../apps/web/src/content/recipes/ofencurry-mit-reis.md) – Ofencurry mit Reis

- Synonym: `Kokosmilch` → `Kokos`
- Tags danach: `ocr`, `Curry`, `Vegetarisch`, `Ofengericht`, `Reis`, `Kokos`, `Einfach`, `Indisch`, `Gemüse`

#### [one-pot-lasagne.md](../apps/web/src/content/recipes/one-pot-lasagne.md) – One Pot Lasagne

- Synonym: `Familienrezept` → `Familienküche`
- Tags danach: `One Pot`, `Vegetarisch`, `Vegan`, `Proteinreich`, `Deutsch`, `Pasta`, `Familienküche`, `Gesund`, `ocr`

#### [one-pot-orzo-mit-kichererbsen-und-paprika.md](../apps/web/src/content/recipes/one-pot-orzo-mit-kichererbsen-und-paprika.md) – One Pot Orzo mit Kichererbsen und Paprika

- Duplikat entfernt: `Nudeln`
- Synonym: `Mealprep` → `Meal Prep`, `Familienrezept` → `Familienküche`, `Nudeln` → `Pasta`
- Tags danach: `ocr`, `Meal Prep`, `One Pot`, `Vegan`, `Pasta`, `Schnell`, `Einfach`, `Familienküche`, `Orzo`

#### [orange-chicken.md](../apps/web/src/content/recipes/orange-chicken.md) – Orange "Chicken"

- Kategorie: `Vorspeise & Snack` → `Hauptgericht`

#### [orzo-onepot-paprika-sahne-haehnchen.md](../apps/web/src/content/recipes/orzo-onepot-paprika-sahne-haehnchen.md) – Orzo OnePot Paprika Sahne Hähnchen

- Synonym: `OnePot` → `One Pot`, `Familienrezept` → `Familienküche`, `Schnelles Gericht` → `Schnell`
- Zusammengeführt mit `orzo-onepot-paprika-sahne-haehnchen-1.md`
- Tags danach: `One Pot`, `Hähnchen`, `Pasta`, `Familienküche`, `Schnell`, `Auflauf`, `Einfach`, `Orzo`, `Alltagsküche`, `ocr`

#### [paitan-style-vegi-ramen-lemon-mediteranian.md](../apps/web/src/content/recipes/paitan-style-vegi-ramen-lemon-mediteranian.md) – Paitan Style Vegi Ramen – Lemon Mediteranian

- Kategorie: `Hauptgericht` → `Suppe & Eintopf`

#### [panzanella-italienischer-brotsalat.md](../apps/web/src/content/recipes/panzanella-italienischer-brotsalat.md) – Panzanella – Italienischer Brotsalat

- Kategorie: `Beilage` → `Salat`
- Tag ergänzt: `Beilage`
- Tags danach: `Samsung Food Import`, `Beilage`

#### [panzanella-mit-linsen-und-gegrillten-pfirsichen.md](../apps/web/src/content/recipes/panzanella-mit-linsen-und-gegrillten-pfirsichen.md) – Panzanella mit Linsen und gegrillten Pfirsichen

- Kategorie: `Hauptgericht` → `Salat`
- Tag ergänzt: `Als Hauptgericht`
- Tags danach: `Samsung Food Import`, `Als Hauptgericht`

#### [papayasalat-mit-kohlrabi-anstatt-papaya.md](../apps/web/src/content/recipes/papayasalat-mit-kohlrabi-anstatt-papaya.md) – "Papayasalat" mit Kohlrabi anstatt Papaya

- Kategorie: `Suppe & Eintopf` → `Salat`
- Tag ergänzt: `Als Hauptgericht`
- Tags danach: `Samsung Food Import`, `Als Hauptgericht`

#### [paprika-haehnchen-mit-reis.md](../apps/web/src/content/recipes/paprika-haehnchen-mit-reis.md) – Paprika Hähnchen mit Reis

- Synonym: `Kinderrezept` → `Kinderfreundlich`
- Tags danach: `ocr`, `Hähnchen`, `Reis`, `Kinderfreundlich`, `Schnell`, `Cremig`, `Paprika`, `Familienküche`, `Pfannengericht`, `Alltagsküche`

#### [patatas-bravas.md](../apps/web/src/content/recipes/patatas-bravas.md) – Patatas Bravas

- Kategorie: `Hauptgericht` → `Beilage`

#### [pilzsauce-mit-apfelstucken.md](../apps/web/src/content/recipes/pilzsauce-mit-apfelstucken.md) – Pilzsauce mit Apfelstücken

- Kategorie: `Beilage` → `Sauce & Dip`

#### [pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md](../apps/web/src/content/recipes/pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md) – Pizzateig für Neapolitan-Style-Pizza aus dem Ofen zuhause

- Kategorie: `Vorspeise & Snack` → `Brot & Gebäck`

#### [puten-gemuese-spaetzle-pfanne.md](../apps/web/src/content/recipes/puten-gemuese-spaetzle-pfanne.md) – Puten-Gemüse-Spätzle Pfanne

- Synonym: `Kinderrezept` → `Kinderfreundlich`, `Nach der Schule` → `Brotbox`
- Tags danach: `Schnell`, `Kinderfreundlich`, `Pfannengericht`, `Pute`, `Spätzle`, `Familienküche`, `Brotbox`, `ocr`

#### [ramen-tofu-by-vegantanmen.md](../apps/web/src/content/recipes/ramen-tofu-by-vegantanmen.md) – Ramen Tofu (by Vegantanmen)

- Kategorie: `Vorspeise & Snack` → `Hauptgericht`

#### [scharfer-kokos-erdnuss-tofu.md](../apps/web/src/content/recipes/scharfer-kokos-erdnuss-tofu.md) – Scharfer Kokos-Erdnuss-Tofu

- Synonym: `Kokosmilch` → `Kokos`
- Tags danach: `ocr`, `Vegan`, `Vegetarisch`, `Asiatisch`, `Scharf`, `Tofu`, `Kokos`, `Schnell`, `Erdnuss`, `Curry`, `Reis`

#### [schnelle-feierabend-orzo.md](../apps/web/src/content/recipes/schnelle-feierabend-orzo.md) – Schnelle Feierabend Orzo

- Duplikat entfernt: `Feierabendküche`
- Synonym: `Feierabendküche` → `Schnell`
- Tags danach: `ocr`, `One Pot`, `Vegetarisch`, `Pasta`, `Schnell`, `Auflauf`, `Italienisch`

#### [schnittlauch-oder-kressebrot.md](../apps/web/src/content/recipes/schnittlauch-oder-kressebrot.md) – Schnittlauch oder Kressebrot

- Kategorie: `Vorspeise & Snack` → `Brot & Gebäck`

#### [selbstgemachte-kartoffel-smileys.md](../apps/web/src/content/recipes/selbstgemachte-kartoffel-smileys.md) – Selbstgemachte Kartoffel Smileys

- Synonym: `Kinderküche` → `Kinderfreundlich`, `Einfrieren` → `Einfrierbar`
- Zusammengeführt mit `kartoffel-smileys-selbst-gemacht.md`, Tags übernommen: `Glutenfrei`
- Tags danach: `ocr`, `Kartoffeln`, `Kinderfreundlich`, `Vegan`, `Meal Prep`, `Snack`, `Gesund`, `Fingerfood`, `Einfrierbar`, `Glutenfrei`

#### [spanische-aolio-mit-paprika.md](../apps/web/src/content/recipes/spanische-aolio-mit-paprika.md) – Spanische Aolio mit Paprika

- Kategorie: `Vorspeise & Snack` → `Sauce & Dip`

#### [spinat-feta-schnell-quiche.md](../apps/web/src/content/recipes/spinat-feta-schnell-quiche.md) – Spinat & Feta Schnell-Quiche

- Synonym: `Highprotein` → `Proteinreich`
- Tags danach: `ocr`, `Quiche`, `Proteinreich`, `Schnell`, `Spinat`, `Feta`, `Vegetarisch`, `Meal Prep`, `Kalorienarm`, `Vollkorn`

#### [steinpilzcreme-mit-getrockneten-steinpilzen.md](../apps/web/src/content/recipes/steinpilzcreme-mit-getrockneten-steinpilzen.md) – Steinpilzcreme mit getrockneten Steinpilzen

- Kategorie: `Vorspeise & Snack` → `Sauce & Dip`

#### [tofu-schawarma.md](../apps/web/src/content/recipes/tofu-schawarma.md) – Tofu Schawarma

- Synonym: `Schawarma` → `Shawarma`, `Schnelle Küche` → `Schnell`
- Tags danach: `ocr`, `Vegan`, `Tofu`, `Shawarma`, `Schnell`, `Orientalisch`, `Gesund`, `Fladenbrot`

#### [vegane-thunfisch-knusprige-reishappen.md](../apps/web/src/content/recipes/vegane-thunfisch-knusprige-reishappen.md) – Vegane "Thunfisch" Knusprige Reishappen

- Synonym: `Sushi-inspiriert` → `Sushi`
- Tags danach: `ocr`, `Vegan`, `Japanisch`, `Fusion`, `Sushi`, `Wassermelone`, `Reis`, `Scharf`, `Sommer`, `Partysnack`

#### [veganer-lachsersatz.md](../apps/web/src/content/recipes/veganer-lachsersatz.md) – Veganer Lachsersatz

- Kategorie: `Sauce & Dip` → `Beilage`

#### [vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md](../apps/web/src/content/recipes/vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md) – Vegetarische Capuns, in Suppe angerichtet, mit Orangenabrieb

- Kategorie: `Suppe & Eintopf` → `Hauptgericht`

#### [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) – Vegetarische Pho mit Austernpilzen aus dem Ofen

- Kategorie: `Hauptgericht` → `Suppe & Eintopf`

#### [vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md](../apps/web/src/content/recipes/vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md) – Vegetarische Suppe – inspiriert von Peruanischer Chupe di Camarones

- Kategorie: `Hauptgericht` → `Suppe & Eintopf`

#### [warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md](../apps/web/src/content/recipes/warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md) – Warmer Asia Brokkoli Salat mit Soja/Miso-Sauce

- Kategorie: `Beilage` → `Salat`
- Tag ergänzt: `Beilage`
- Tags danach: `Samsung Food Import`, `Beilage`

#### [weisse-bohnen-mit-reis-aus-dem-ofen.md](../apps/web/src/content/recipes/weisse-bohnen-mit-reis-aus-dem-ofen.md) – Weiße Bohnen mit Reis aus dem Ofen

- Synonym: `Italienisch inspiriert` → `Italienisch`
- Tags danach: `ocr`, `Vegetarisch`, `Ofengericht`, `Hülsenfrüchte`, `Schnell`, `Einfach`, `Reis`, `Italienisch`

#### [zimtsterne-zuckerfrei.md](../apps/web/src/content/recipes/zimtsterne-zuckerfrei.md) – Zimtsterne (zuckerfrei)

- Synonym: `Kinder` → `Kinderfreundlich`, `Ohne Industriezucker` → `Ohne raffinierten Zucker`
- Tags danach: `ocr`, `Weihnachten`, `Plätzchen`, `Zuckerfrei`, `Glutenfrei`, `Gesund`, `Nussbasis`, `Kinderfreundlich`, `Frühstück`, `Brotbox`, `Advent`, `Ohne raffinierten Zucker`

#### [zopf.md](../apps/web/src/content/recipes/zopf.md) – Zopf

- Synonym: `Traditional` → `Traditionell`
- Tags danach: `Backen`, `Sonntagsbrot`, `Hefe`, `Traditionell`, `ocr`

#### [zucchini-pfannenbrot-ohne-hefe.md](../apps/web/src/content/recipes/zucchini-pfannenbrot-ohne-hefe.md) – Zucchini-Pfannenbrot (ohne Hefe)

- Synonym: `Kindergericht` → `Kinderfreundlich`
- Zusammengeführt mit `zucchini-pfannenbrot-ohne-hefe-1.md`
- Tags danach: `Gemüseverstecker`, `Familienküche`, `Hefefrei`, `Pfannenbrot`, `Kinderfreundlich`, `Vegetarisch`, `Schnelles Brot`, `ocr`
