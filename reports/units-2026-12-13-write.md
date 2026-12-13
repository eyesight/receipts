# Einheiten-Normalisierung – 2026-12-13

Modus: **WRITE**  
Skript: `apps/web/src/scripts/admin/normalize-units.ts`  
Einheiten: `apps/web/src/lib/recipe-units.ts`

## Zusammenfassung

| | Anzahl |
|---|---:|
| Rezepte | 221 |
| Zutaten | 2904 |
| Zutaten geändert | 1 |
| Dateien geändert | 1 |
| · Einzelkorrektur: „2 Tafeln“ = 2 Stück | 1 |
| Einzelkorrekturen angewendet | 1 (bereits erledigt: 5, nicht gefunden: 7) |
| Bewusst belassen (INGREDIENT_KEEP) | 2 |
| Review: nicht eindeutig | 0 |
| Hinweis: Menge ≥ 10 ohne Einheit | 11 |
| Zutatennamen (verschieden) | 1377 |
| Namensgruppen mit Varianten | 209 |

## Einheiten vorher / nachher

| Einheit | vorher | nachher | kanonisch |
|---|---:|---:|:---:|
| (keine) | 1117 | 1117 | ✓ |
| g | 587 | 587 | ✓ |
| TL | 375 | 375 | ✓ |
| EL | 339 | 339 | ✓ |
| ml | 116 | 116 | ✓ |
| Prise | 116 | 116 | ✓ |
| dl | 40 | 40 | ✓ |
| Bund | 33 | 33 | ✓ |
| Schuss | 28 | 28 | ✓ |
| Handvoll | 28 | 28 | ✓ |
| Dose | 25 | 25 | ✓ |
| Stück | 12 | 13 | ✓ |
| Zweig | 11 | 11 | ✓ |
| Zehe | 10 | 10 | ✓ |
| Block | 10 | 10 | ✓ |
| cm | 10 | 10 | ✓ |
| l | 10 | 10 | ✓ |
| kg | 9 | 9 | ✓ |
| Packung | 8 | 8 | ✓ |
| Stange | 5 | 5 | ✓ |
| Scheibe | 5 | 5 | ✓ |
| Blatt | 4 | 4 | ✓ |
| Schale | 1 | 1 | ✗ |
| Kopf | 1 | 1 | ✓ |
| Würfel | 1 | 1 | ✓ |
| Kapsel | 1 | 1 | ✓ |
| Büschel | 1 | 1 | ✗ |
| Tafeln | 1 | 0 | ✗ |

## Review-Liste (nicht geändert)

Diese Einträge sind nicht eindeutig und wurden **nicht** angefasst. Rohtext = Original-Zeile aus dem Import (note).

### Bewusst belassen

| Rezept | Zutat | Grund |
|---|---|---|
| [arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md](../apps/web/src/content/recipes/arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md) | 1 **Schale** Wasser, zum benetzen/waschen der Hände _(1 Schale Wasser, zum benetzen/waschen der Hände)_ | „Schale“ ist hier keine Einheit – stehen lassen |
| [susskartoffel-chill.md](../apps/web/src/content/recipes/susskartoffel-chill.md) | 1 **Büschel** Koriander _(1 Büschel Koriander)_ | „Büschel“ stehen lassen |

### Hinweis: Menge ≥ 10 ohne Einheit

Nur zur Kontrolle – oft korrekt ("12 Cherrytomaten"), manchmal fehlt vermutlich „g“.

| Rezept | Zutat |
|---|---|
| [auberginen-curry.md](../apps/web/src/content/recipes/auberginen-curry.md) | 10 ∅ Schalotten, halbiert _(10 Schalotten, halbiert)_ |
| [auberginen-curry.md](../apps/web/src/content/recipes/auberginen-curry.md) | 10 ∅ Knoblauchzehen _(10 Knoblauchzehen)_ |
| [avocado-creme-zb-fur-tacos.md](../apps/web/src/content/recipes/avocado-creme-zb-fur-tacos.md) | 10 ∅ frischer Koriander _(10 frischer Koriander)_ |
| [fusili-zucchini-und-zucchinibluten.md](../apps/web/src/content/recipes/fusili-zucchini-und-zucchinibluten.md) | 10 ∅ Zucchiniblüten, auseinander nehmen, zur Seite stellen, den Kern entsorgen _(10 Zucchiniblüten, auseinander nehmen, zur Seite stellen, den Kern entsorgen)_ |
| [grune-spargeln-auf-getoastetem-brot-mit-birne.md](../apps/web/src/content/recipes/grune-spargeln-auf-getoastetem-brot-mit-birne.md) | 10 ∅ Spargeln _(10 Spargeln)_ |
| [pizza-chiliol.md](../apps/web/src/content/recipes/pizza-chiliol.md) | 10 ∅ getrocknete Chilis (Arbol), in Mixer zu Flocken verarbeitet _(10 getrocknete Chilis (Arbol), in Mixer zu Flocken verarbeitet)_ |
| [schnelle-feierabend-orzo.md](../apps/web/src/content/recipes/schnelle-feierabend-orzo.md) | 10 ∅ Honigtomaten _(halbiert)_ |
| [vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md](../apps/web/src/content/recipes/vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md) | 20 ∅ Mangoldblätter _(20 Mangoldblätter)_ |
| [vegetarische-capuns.md](../apps/web/src/content/recipes/vegetarische-capuns.md) | 10 ∅ Mangoldblätter, blanchiert (alternativ Weinblätter oder Wirzblätter verwenden) _(grosse)_ |
| [vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md](../apps/web/src/content/recipes/vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md) | 10 ∅ Kapern, sehr fein gehackt _(10 Kapern, sehr fein gehackt)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 10 ∅ Knoblauchzehen _(10 Knoblauchzehen)_ |

## Änderungen

### Einzelkorrektur: „2 Tafeln“ = 2 Stück (1)

| Rezept | Vorher | Nachher |
|---|---|---|
| [chili-sin-carne.md](../apps/web/src/content/recipes/chili-sin-carne.md) | 2 **Tafeln** dunkle Schokolade _(2 Tafeln dunkle Schokolade)_ | 2 **Stück** dunkle Schokolade _(2 Tafeln dunkle Schokolade)_ |

## Zutatennamen: Gruppierungs-Vorschlag

Noch **nichts** geändert. Gruppiert nach grober Kernform (Klammern/Zusätze nach Komma entfernt, Adjektive wie „frisch“, „helle“ ignoriert, Soße/Sosse → Sauce, Plural gekürzt). Falsch-Positive sind möglich (z. B. „Paprika“ Gemüse vs. Gewürz). Die vollständige Liste aller Namen steht unten.

| Kern | Gesamt | Varianten (Anzahl) |
|---|---:|---|
| salz | 163 | Salz (123) · Salz, nach Geschmack (32) · Salz (ca. 1 Teelöffel) (2) · salz (2) · Salz, zum Abschmecken (1) · Etwas Salz (1) · Salz, eine Prise (1) · Salz (3 bis 4 grosse Prisen) (1) |
| pfeffer | 127 | Pfeffer (54) · Pfeffer, nach Geschmack (30) · Pfeffer, bzw. nach Geschmack (18) · schwarzer Pfeffer (8) · Schwarzer Pfeffer (4) · Etwas Pfeffer (3) · schwarzer Pfeffer, bzw. nach Geschmack (1) · Pfeffer (optional) (1) · Schwarzer Pfeffer, gemörsert (1) · Pfeffer(Muskat) (1) · Pfeffer, zum Abschmecken (1) · gemahlener schwarzer Pfeffer (1) · Pfeffer, grosse (1) · Pfeffer, ein paar Umdrehungen (1) · etwas schwarzer Pfeffer (1) · Pfeffer, eine Prise (1) |
| knoblauchzeh | 94 | Knoblauchzehen (26) · Knoblauchzehe (11) · Knoblauchzehen, fein gehackt (11) · Knoblauchzehe, fein gehackt (5) · Knoblauchzehe, sehr fein gehackt (5) · Knoblauchzehen, sehr fein gehackt (4) · Knoblauchzehen, sehr fein gehakt (3) · Knoblauchzehen, fein gehakt (3) · Knoblauchzehen, in feinen Scheiben (3) · Knoblauchzehen, grob gehackt (2) · Knoblauchzehen, zerdrückt (2) · Knoblauchzehen, grob gehakt (2) · Knoblauchzehen, gehackt (1) · Knoblauchzehen, mit dem Messer zerdrückt (1) · Knoblauchzehe fein gehackt (1) · Knoblauchzehe, im ganzen, gequetscht (1) · Knoblauchzehe, fein gerieben (1) · Knoblauchzehe, zerdrückt (1) · Knoblauchzehen, fein geschnitten (1) · Knoblauchzehen, gequetscht (1) · Knoblauchzehe, in feinen Scheiben (1) · Knoblauchzehe, fein gehackt und gequetscht (1) · Knoblauchzehe, optional (1) · Knoblauchzehen, in feine Scheiben (1) · Knoblauchzehe, gepresst (1) · Knoblauchzehen, halbiert, dann in feine Scheiben (1) · frischer Knoblauchzehe, gepresst oder 1/4 Teelöffel Knoblauchpulver (1) · Knoblauchzehe, sehr fein gehackt (nur nötig, falls keine Koriandersauce da ist) (1) · Knoblauchzehen fein gehackt, oder in Scheiben und fein geröstet (1) |
| zwiebel | 87 | Zwiebel, fein gehackt (15) · Zwiebel (15) · Zwiebeln (7) · Rote Zwiebel (5) · Zwiebeln, sehr fein gewürfelt (3) · Zwiebeln, fein gehackt, oder kurz „gehäckselt“ im Mixer (2) · Zwiebeln, sehr fein gehackt (2) · Zwiebeln, fein gehackt (2) · Zwiebeln, fein gehakt (2) · rote Zwiebel, sehr fein gehackt (2) · Zwiebeln, in Ringe geschnitten (1) · Zwiebel, in Scheiben (1) · rote Zwiebel, in 1 cm dicke Scheiben geschnitten (1) · Zwiebel, grosse, fein gehackt (1) · Rote Zwiebel , fein gehackt (1) · Rote Zwiebeln (1) · Zwiebel, sehr fein gehackt (1) · rote Zwiebeln (1) · Zwiebeln, dünn geschnitten (1) · rote Zwiebel, gewürfelt (1) · rote Zwiebel, in groben Stücken (1) · Zwiebel, grob gehackt (1) · Zwiebeln, fein geschnitten (1) · Zwiebel, in Viertel schneiden (1) · Zwiebeln, fein gewürfelt (1) · Zwiebel (gerieben, oder gemixt) (1) · rote Zwiebel, in feine Ringe, 15 Minuten in Eiswasser (1) · Zwiebel, dünn geschnitten (1) · große Zwiebel, gehackt (1) · Rote Zwiebel, in feine Ringe geschnitten (1) · Zwiebel, geschält und geviertelt (1) · Zwiebel fein gehackt (1) · rote Zwiebel, halbiert, und in ringe (1) · rote Zwiebel (1) · rote Zwiebel, halbiert, dann in feine Scheiben/Ringe (1) · Rote Zwiebeln (eingelegt, siehe Rezept "Pickeled Anything" ) (1) · Rote Zwiebeln (eingelegte) (1) · Zwiebel, fein gehackt, kurz angedünstet (1) · Zwiebel (in Ringe geschnitten) (1) · Rote Zwiebeln, fein gehackt (1) · Zwiebel, fein gewürfelt (1) · rote Zwiebel, in Scheiben (1) |
| wasser | 71 | Wasser (51) · Wasser, 25 Grad warm (4) · Wasser für Dashi (2) · Wasser, zum benetzen/waschen der Hände (1) · Wasser oder Gemüsebrühe (1) · Wasser, nach belieben (1) · Wasser, nach gewünschter Konsistenz (1) · etwas Wasser oder Gemüsebrühe (1) · Wasser, falls zu Dickflüssig (1) · Wasser, heiss, aber nicht Kochend (1) · Wasser, je nach Konsistenz (1) · Wasser (lauwarm) (1) · Wasser, kochend (1) · Wasser (bzw. ein wenig mehr, je nach Konsistenz) (1) · Wasser, aufgefangenes Pilzwasser (1) · Etwas Wasser (1) · Wasser (aufgefangenes Wasser, der eingeweichten Pilze) (1) |
| olivenol | 70 | olivenöl (41) · Olivenöl (18) · Olivenöl, nach Geschmack (3) · Olivenöl, nach Konsistenz (1) · (30 ml) Olivenöl (1) · Etwas Olivenöl (1) · Olivenöl, zum Braten (1) · Olivenöl, bzw. je nach Konsistenz (1) · Olivenöl, bzw. nach Konsistenz (1) · Olivenöl, plus mehr für die Form (1) · Olivenöl zum andünsten (1) |
| sojasauc | 62 | Sojasauce (38) · Helle Sojasoße (7) · Sojasoße (4) · Dunkle Sojasoße (3) · Sojasauce (optional) (3) · Sojasauce (helle) (1) · helle Sojasauce (1) · Sojasoße (japanische Art) (1) · Sojasauce, sind ca. 3 g Salz (1) · Sojasauce (oder Balsamico oder Worcestershire Sauce) (1) · Sojasauce, auf den Tisch stellen, nach Geschmack (1) · Sojasauce, sind ca. 1 g Salz) (1) |
| paprika | 40 | Paprika, geräuchert (18) · Paprika (6) · Paprika, geräuchert (optional) (2) · Rote Paprika (2) · Paprika, geräuchert, bzw. nach Geschmack (2) · Paprika (verschiedene Farben), entkernt und dünn geschnitten (1) · Paprika (gelb oder rot) (1) · Paprika, Deckel abschneiden und fein hacken (in Mischung einarbeiten) (1) · Paprika, geröstet und Geschält (1) · rote Paprika, in mittel grosse Stücke (1) · Gelbe Paprika (1) · rote Paprika (1) · gelbe Paprika (1) · Paprikas (1) · Paprika, bzw. nach Geschmack (1) |
| petersili | 40 | Petersilie (12) · Petersilie, fein gehackt (11) · Petersilie, sehr fein gehackt (4) · Frische Petersilie (3) · Petersilie, sehr fein gehakt (2) · Gehackte Petersilie (1) · Petersilie, Blätter fein gehackt, Stile im Bündel (1) · Frische Petersilie oder Schnittlauch (1) · gehackte Petersilie (1) · Petersilie, grob gehackt (1) · Petersilie, gehackt (1) · Frische Petersilie, fein gehackt (1) · Petersilie, Stängel, fein gehackt, Blätter fein gehackt (1) |
| butter | 39 | Butter (24) · Butter, zum Unterheben (3) · Butter, bzw. nach Geschmack (2) · Butter, kalt (1) · Butter, geschmolzen (1) · Butter, in heissem Wasser aufgelöst (1) · etwas Butter (1) · Butter, zum verfeiner (1) · Butter (bzw. je nach gewünschten Geschmack) (1) · Butter, nach Geschmack (1) · Butter, zum verfeinern (1) · Etwas Butter, zum andünsten (1) · Butter, weich (1) |
| tomat | 35 | Tomaten (7) · Tomate (4) · Getrocknete Tomaten (2) · Gehackte Tomaten (2) · (je 400 g) gehackte Tomaten (1) · frische Tomaten, püriert oder 1 kleine Büchse Pelati (1) · Tomaten, entkernt und sehr klein gewürfelt (1) · getrocknete Tomaten (1) · Tomaten, fein gehackt (1) · Tomaten fein gehackt (1) · Tomaten, optional püriert (1) · Tomaten (gerieben oder fein gehackt), oder eine halbe Büchse Tomaten (1) · Kleine Tomaten (1) · Tomaten, geröstet (1) · Tomaten, verschiedene (1) · Tomaten, verschieden Sorten (1) · frische Tomaten, gehackt (1) · Tomaten (was es grad Regionales gibt) (1) · Getrocknete Tomaten, sehr fein gehackt (optional) (1) · Tomaten (alternativ 1 Tomate aus der Dose oder etwas Tomatenkonzentrat) (1) · Tomaten, gehäutet und entkernt und mit Käsereibe gerieben (1) · Tomaten, halbiert, entkernt (1) · frische Tomate (1) · Tomaten, in dünne Scheibe, leicht gesalzen (1) |
| kreuzkummel | 30 | Kreuzkümmel (15) · Kreuzkümmel, gemörsert (3) · gemahlener Kreuzkümmel (2) · Kreuzkümmel, geröstet (1) · Kreuzkümmel, gemahlen (1) · Kreuzkümmel, fein gemörsert (1) · Gemahlener Kreuzkümmel (1) · Kreuzkümmel, fein gemalen (1) · Kreuzkümmel, zerstossen (1) · Etwas Kreuzkümmel (1) · Kreuzkümmel, im Mörser zerstossen (1) · Kreuzkümmel, germörsert (1) · Kreuzkümmel, mit dem Mörser fein zerstossen (1) |
| mehl | 30 | Mehl (20) · Mehl (25 Weissmehl, 25 Vollkorn-Roggenmehl) (7) · Mehl zum Bestäuben des Gemüses (als Binder) (1) · Mehl (Vollkorn-Roggenmehl) (1) · Mehl, zum benetzen der Pilze (1) |
| chili | 29 | Chili (4) · getrocknete Chilis, entkernt, in 1 cm Stücke (2) · frische Chilis (bzw. je nach gewünschter Schärfe/Geschmack) (1) · Chilis, sehr fein gehackt (1) · Chili, in feine Streifen (1) · Chilis (bzw. je nach gewünschter schärfe) (1) · getrocknete Chilis (1) · frische Chilis, fein gehackt (1) · Chili, in feine Ringen (1) · Chili,. entkernt und fein gehackt (1) · frische Chili, halbiert, entkernt in feine Ringe (1) · Chilis, in Ringe geschnitten (1) · Chili, fein gehackt (1) · Chili, in feinen Ringen (1) · Chilis, je nach schärfe mehr oder weniger, nach Geschmack (1) · Chili, entkernt (1) · getrocknete Chilis (Arbol), in Mixer zu Flocken verarbeitet (1) · Chili (Optional) (1) · frische Chili (Optional) (1) · getrocknete Chili, entkernt (1) · frische Chilis (1) · Chili, entkernt, (optional) (1) · Chilis (in feine ringe) (1) · Chili (nur nötig, falls keine Sriracha-Sauce da ist) (1) · Chili (Kashmiri), für die Farbe (1) |
| zitronensaft | 29 | Zitronensaft (22) · Zitronensaft, nach Geschmack (4) · Zitronensaft (optional) (2) · Zitronensaft, bzw. nach Geschmack (1) |
| zucker | 28 | Zucker (26) · Zucker, in Pfanne karemalisiert (1) · Zucker, bzw. nach Geschmack, falls kein Portwein (1) |
| gemusebruh | 27 | Gemüsebrühe (13) · Gemüsebrühe, selbstgemachte, ohne Salz (4) · Gemüsebrühe, ohne Salz (3) · Bio-Gemüsebrühe (1) · Gemüsebrühe (separat erhitzen, mit 1 Teelöffel Salz > falls selbst gemacht) (1) · Gemüsebrühe, leichte (1) · Gemüsebrühe (2.5-faches Gewicht vom Reis) (1) · Gemüsebrühe (starke Variante) (1) · Gemüsebrühe, selbstgemachte (1) · Gemüsebrühe (ungesalzen) (1) |
| paprikapulver | 27 | Paprikapulver (20) · Paprikapulver, optional (2) · Paprikapulver, edelsüß (1) · Etwas Paprikapulver (1) · Paprikapulver, geräuchert (oder 1/3 Esslöffel Sumak) (1) · Paprikapulver, geräuchert (1) · Paprikapulver, bzw. nach Geschmack (1) |
| parmesa | 27 | Parmesan (19) · Parmesan, zum Unterheben (2) · Parmesan (optional, nach Geschmack) (1) · Etwas Parmesan (1) · parmesan (1) · Parmesan, gerieben (1) · Parmesan, im Stück (1) · Parmesan, bzw. nach Gechmack (1) |
| ol | 26 | Öl (21) · Öl zum frittieren/braten der Brokkoli (1) · etwas Öl (1) · Öl (Oliven oder Sonneblumen), alternativ auch Butter (1) · Öl, zum anbraten (1) · Öl, am besten Leinöl (1) |
| ahornsirup | 23 | Ahornsirup (20) · Ahornsirup, nach Geschmack (1) · etwas Ahornsirup (optional) (1) · Ahornsirup (optional) (1) |
| ingwer | 23 | Ingwer (11) · Ingwer, in Scheiben (2) · Ingwer, gerieben (2) · Ingwer, fein gehackt (2) · frischer Ingwer (1) · Ingwer, geschält und fein gehackt (1) · Ingwer, gehackt (1) · Ingwer, diagonale Streifen (1) · Ingwer, fein gehackt, oder gerieben (1) · Ingwer, sehr fein gehackt (1) |
| karott | 23 | Karotten (11) · Karotten, sehr klein gewürfelt (optional) (1) · Karotten, in kleinen Würfeln (1) · Karotten, geschält (1) · Karotten, halbiert, dann schräg geschnitten in grobe Stücke (1) · Karotten, in Julienne geschnitten (1) · Karotte, in Streifen mit Schäler (1) · Karotten, in feine Streifen geschnitten (1) · Karotte, geschält und geviertelt (1) · Karotten, in Mundgerechten Stücken (1) · Karotten, mit Sparschäler in Streifen (1) · Karotten, in kleine Würfel (1) · Karotte, fein gewürfelt (1) |
| fruhlingszwiebel | 21 | Frühlingszwiebeln (12) · Frühlingszwiebel (2) · Frühlingszwiebeln oder 1 rote Zwiebel (2) · Frühlingszwiebel, (in ca. 1 cm Stücke geschnitten) (optional) (1) · Frühlingszwiebel, in feine Ringe (1) · Frühlingszwiebeln, (in ca. 1 cm Stücke geschnitten) (optional) (1) · Frühlingszwiebel, in ca. 5 cm Stücke (1) · Frühlingszwiebel (grüner Teil in feine Ringe) (1) |
| koriander | 21 | Koriander (9) · frischer Koriander (3) · gemahlener Koriander (2) · Koriander, gemahlen (1) · Koriander, fein gehakt (1) · Koriander, Blätter abgezupft (1) · Koriander oder Petersilie (1) · Koriander (abgezupfte Blätter) (1) · Koriander, gezupfte Blätter (1) · Koriander, sehr fein gehackt (1) |
| thymia | 20 | Thymian (15) · Thymian (optional) (2) · Thymian, nach Geschmack (1) · Thymian, getrocknet (1) · Thymian, idealerweise frischen, ansonsten etwas getrockneten (1) |
| zitron | 19 | Zitrone (4) · Zitronen- oder Limettensaft (2) · Bio-Zitrone (1) · Zitrone, den Saft (1) · Zitronen, in Scheiben (1) · Zitrone,. Saft (1) · Zitronen (saft) (1) · Zitrone, in Spalten geschnitten, zum Servieren (1) · Zitronen, Saft (1) · Zitrone, Haut abgerieben, Saft aufgefangen (1) · Zitrone, abrieb (1) · Zitronen, abrieb (1) · Zitronen- oder Apfelessig (ca. 5–10 ml) (1) · Zitronen, die Schale (1) · • 1 Zitrone (1) |
| bratbutter | 18 | Bratbutter (11) · Bratbutter, zum dünsten der Zwiebeln (1) · Etwas Bratbutter, zum Braten (1) · Bratbutter, zum dünsten der Zwiebeln und Knoblauch (1) · Bratbutter oder Öl zum abraten (1) · Bratbutter, oder Öl (1) · Bratbutter (reichlich) (1) · Bratbutter oder Bratöl (1) |
| knoblauch | 18 | Knoblauch (12) · Knoblauch, fein gehackt (3) · Knoblauch, gequetscht (1) · Knoblauch, ganze, halbiert (1) · Knoblauch, feine Scheiben (1) |
| sesamol | 18 | Sesamöl (16) · Sesamöl oder Öl nach Wahl (1) · Sesamöl (optional) (1) |
| chiliflock | 17 | Chiliflocken (9) · Chiliflocken (optional) (4) · Chiliflocken oder 1 frische Chilis (1) · Chiliflocken (Aleppo, oder ½ TL herkömmliche Chiliflocken) (1) · etwas Chiliflocken (1) · Chiliflocken, idealerweise ganze getrocknete Chilis, die zuerst entkernt wurden. (1) |
| eier | 17 | Eier (14) · Eier, verquirlt für Panade (1) · Eier, verquirrlt (1) · frische Eier (1) |
| sesamsam | 17 | Sesamsamen (11) · Sesamsamen, geröstet (2) · Sesamsamen, zum Servieren (1) · etwas Sesamsamen (optional) (1) · Sesamsamen, geröstet und gemörsert (1) · Sesamsamen, dunkle und helle (1) |
| basilikum | 16 | Basilikum (9) · frischer Basilikum (2) · Frisches Basilikum (1) · Basilikum, zerrissen (1) · Basilikum, frischer, 1 Handvoll (1) · basilikum (1) · Basilikum, zerzupft, zum drüber streuen (1) |
| pelati | 15 | Pelati (8) · Pelati (800 g) (2) · Pelati, 400 g (2) · Pelati, püriert, entkernt (1) · Pelati, 400g püriert (1) · Pelati (aus der Dose, ca. 300g) (1) |
| milch | 14 | Milch (11) · Milch (oder bis die Konsistenz des Teigs dickflüssig ist) (1) · Milch oder Rahm (1) · Milch (zum Bestreichen) (1) |
| oregano | 14 | Oregano (11) · Oregano, getrocknet (1) · etwas Oregano (1) · etwas frischer Oregano, falls vorhanden (1) |
| tofu | 14 | Tofu (3) · Tofu, in kleine Würfel (2) · Tofu, mariniert und geröstet (1) · Tofu (seiden-fest oder fest) (1) · Tofu (seidig-fest) (1) · Tofu, (gewürfelt, Wasser abgetupft) (1) · Tofu (Seidentofu fest oder fester Tofu) (1) · Tofu oder Planted Chicken (1) · Tofu, geröstet (1) · Tofu, gehackt und gebraten (1) · Tofu, mit der Hand zerbröselt (1) |
| weisswei | 14 | weisswein (11) · Weisswein (Menge nach belieben) (1) · Weisswein, Gemüsebrühe oder Wasser (1) · Weisswein (1) |
| pilz | 13 | Pilze, sehr fein gehackt, oder kurz „gehäckselt“ im Mixer (2) · Pilze (2) · Pilze, in Scheiben scharf angebraten (1) · Pilze, fein gehackt, angedünstet bis Goldbraun (1) · getrocknete Pilze, fein gehackt (1) · Pilze, in Scheiben geschnitten (1) · Pilze, eingeweicht (1) · frische Pilze, geschnitten (1) · Pilze, ca. 4 Minuten anbraten (1) · Pilze, fein gehackt (1) · Pilze, fein gehackt, 15 Minuten im Ofen bei 180 °C geröstet (1) |
| rei | 13 | Reis (6) · Reis (175 g pro Person) (3) · Reis oder Getreide nach Wahl (1) · Reis (150 g pro Person) (1) · Reis (Bomba Aroz) (1) · Reis (ungekocht, gewaschen) (1) |
| reisessig | 13 | Reisessig (9) · Reisessig oder Limettensaft (2) · Reisessig oder weißer Essig (1) · Reisessig, (etwa.) (1) |
| essig | 12 | Essig (6) · Essig, schwarzer (1) · Essig (schwarz) (1) · Essig, bzw. nach Geschmack (1) · Essig (schwarzer Asia) (1) · Essig oder Limettensaft (1) · Essig (Weiss oder Reis) (1) |
| misopast | 12 | Misopaste (7) · Misopaste, optional (3) · Misopaste, sind ca. 3,2 g Salz) (1) · Misopaste (optional) (1) |
| ei | 11 | Ei (6) · Ei, verquirlt (1) · Ei, pochiert (1) · ein, zwei Prisen Oregano (1) · Ei, Ramenei, oder Onsen (1) · Ei (M) (1) |
| liquidsmok | 11 | Liquid Smoke (10) · Liquid Smoke (eher weniger) (1) |
| rosmari | 11 | Rosmarin (9) · Rosmarin (optional) (2) |
| schalott | 11 | Schalotte, sehr fein gehackt (3) · Schalotten, fein gehackt (2) · Schalotten, halbiert (1) · Schalotte, oder Zwiebel, klein (1) · Schalotte, fein gehackt (1) · Schalotten, geschält und fein gewürfelt (250 g) (1) · Schalotten, geschält und halbiert (1) · Schalotten, halbiert, kurz gerostet (1) |
| starter | 11 | Starter (9) · frischer Starter (1) · Starter, frischer (1) |
| zucchini | 11 | Zucchini (4) · Zucchini, in ½ cm dicke Scheiben geschnitten (1) · Zucchini, in Mundgerchte Streifen (1) · Zucchini, ausgehölt, Inhalt fein hacken und in Mischung einarbeiten (1) · Zucchini (ca. 4-5 Minuten mitkochen) (1) · Zucchini, halbiert, in grobe Stücke (1) · Zucchini, in ca. 0.5 cm dicken Scheiben (1) · Zucchini, in dünne Scheiben, kurz angebraten (1) |
| braunerzucker | 10 | Brauner Zucker (8) · Brauner Zucker oder Honig (1) · Brauner Zucker (oder Ahornsirup + normaler Zucker) (1) |
| honig | 10 | Honig (7) · Honig oder Rohrzucker (2) · Honig oder Agavensirup oder Ahornsirup (1) |
| kartoffel | 10 | Kartoffeln (6) · Kartoffeln, geschält und in 1 cm Würfel geschnitten (1) · Kartoffeln, mehligkochend (1) · Kartoffeln (größer) (1) · Kartoffeln, (mehlig Kochend) (1) |
| rahm | 10 | Rahm (8) · Rahm (Vollrahm) (1) · Rahm (optional) (1) |
| senf | 10 | Senf (9) · Senf, optional (1) |
| brokkoli | 9 | Brokkoli (4) · Brokkoli, in mundgerechte Röschen, Strünke in Streifen (1) · Brokkoli (Optional) (1) · Brokkoli (optional) (1) · Brokkoli (ca. 8-10 Minuten mitkochen) (1) · Brokkoli, Brokkolini, Blumenkohl (1) |
| cherrytomat | 9 | Cherrytomaten (7) · Cherrytomaten, halbiert (1) · Cherrytomaten, halbiert, die letzten 1 bis 2 Minuten mitkochen (1) |
| fischsauc | 9 | Fischsauce (3) · Fischsauce (eigentlich Oystersauce) (2) · Fischsauce (optional) (2) · Fischsauce, vegetarisch (1) · Fischsauce, vegetarische (1) |
| kichererbs | 9 | Kichererbsen (3) · Kichererbsen, abgetropft (2) · Kichererbsen, abgetropft und abgespült (1) · Kichererbsen, 12 bis 24 Stunden eingeweicht, in Wasser mit einem Teelöffel Backpulver (1) · Kichererbsen, abgetropft, gewaschen und getrocknet (1) · Kichererbsen, abgetropft (ca. 240 g) (1) |
| koriandersam | 9 | Koriandersamen (3) · Koriandersamen, gemörsert (2) · Koriandersamen, optional (2) · Koriandersamen, zerstossen (1) · Koriandersamen, in Pfanne kurz geröstet (1) |
| kurkuma | 9 | Kurkuma (8) · gemahlene Kurkuma (1) |
| weissmehl | 9 | Weissmehl (6) · Weissmehl (Dinkel oder Weizen) (1) · Weissmehl, Weizen oder Dinkel (1) · Weissmehl (Type 550) (1) |
| chilipulver | 8 | Chilipulver (5) · Chilipulver (Kashmiri) (1) · Chilipulver oder Cayennepfeffer (1) · Chilipulver (optional) (1) |
| gurk | 8 | Gurke (4) · Gurke, sehr klein gewürfelt (optional) (1) · Gurken, klein Gewürfelt (1) · Gurken, (Nostrano, entkernt und in grobe Stücke, oder 1 grosse normale Salatgurke) (1) · kleine Gurken (1) |
| lauch | 8 | Lauch (5) · Lauch, längs halbiert und dünn geschnitten (1) · Wenig Lauch, sehr fein gehackt (optional) (1) · Lauch, fein gehackt (1) |
| limett | 8 | Limetten (Saft), nach Geschmack (1) · Bio-Limetten, 1 TL Schale abgerieben, dann 2 EL Saft aus- gepresst (1) · Limette (1) · Limetten- oder Zitronensaft (1) · Limette (saft) (1) · Limetten, abrieb (1) · Limetten (1) · Limetten (zum drüber träufeln) (1) |
| chiliol | 7 | Chiliöl (4) · Chili-Öl (1) · Chiliöl zum drüber Träufeln (1) · Chiliöl, optional (1) |
| erbs | 7 | Erbsen (3) · Erbsen, tiefgefroren (1) · Erbsen oder Zuckererbsen (Kefe) (1) · Erbsen (optional) (1) · Erbsen, ca. 4 Minuten anbraten (1) |
| minz | 7 | Minze (2) · Etwas Minze, grob gehackt (1) · Minze, gehackt (1) · Minze (Blätter abgezupft) (1) · Minze, gezupfte Blätter (1) · etwas Minze (optional) (1) |
| mozzarella | 7 | Mozzarella (5) · Mozzarella, in kleine Würfel (1) · Mozzarella, gerieben (1) |
| sahn | 7 | Sahne (6) · Sahne, lauwarm (1) |
| schnittlauch | 7 | Schnittlauch (4) · Schnittlauch, fein gehackt (2) · Frischer Schnittlauch oder Petersilie (1) |
| spargel | 7 | Spargeln (2) · Spargel, (grüne, in sehr dünne Scheiben geschnitten) (1) · Spargeln (weisse) (1) · Spargeln, weiss, geschält, in kleine Stücke geschnitten. (1) · Spargeln, zusammen mit Brotkrümmeln geröstet (1) · Spargeln, ca. 4 Minuten anbraten (1) |
| speisestark | 7 | Speisestärke (3) · Speisestärke (Maisstärke) (3) · Speisestärke (Maismehl) (1) |
| steinpilz | 7 | getrocknete Steinpilze (2) · getrocknete Steinpilze, in 400 ml heißem Wasser 20 Minuten eingeweicht (1) · Getrocknete Steinpilze (im Messbecher bis ca. Marke 200) (1) · Steinpilze, Stile gewürfelt, Kappe in Scheiben (1) · Steinpilze, getrocknet (1) · getrocknete Steinpilze, eingeweicht, Pilzwasser auffangen (1) |
| aubergin | 6 | Auberginen (2) · Auberginen, längs halbiert, quer halbiert, in 1 cm dicke Streifen geschnitten (1) · Aubergine (1) · große Auberginen, längs in je sechs 5 mm dicke Scheiben geschnitten (1) · Auberginen, mit Gabel eingestochen (1) |
| austernpilz | 6 | Austernpilze (4) · Austernpilze, an Spitzen festhalten und mit Gabel einstechen und quasi abschaben. (1) · Austernpilze, gezupft und gebacken (1) |
| blumenkohl | 6 | Blumenkohl (1) · Blumenkohl, in Röschen geschnitten (1) · Blumenkohl, geröstet (1) · Blumenkohl (ca. 8-10 Minuten mitkochen) (1) · Blumenkohl, in Röschen schneiden (1) · Blumenkohl (klein), in kleinen Röschen (1) |
| erdnuss | 6 | Erdnüsse (optional) (2) · Erdnüsse, zerstossen (1) · Erdnüsse (1) · Erdnüsse, gestossen (1) · Erdnüsse, mit dem Mörser zerstossen (1) |
| haferflock | 6 | Haferflocken (5) · Haferflocken, optional (1) |
| kombu | 6 | Kombu, für Dashi (2) · Kombu (2) · Kombu, germösert (1) · etwas Kombu, zerbröselt (1) |
| pinienkern | 6 | Pinienkerne (3) · Pinienkerne, geröstet (1) · Pinienkerne, optional (1) · Pinienkerne, grob gehackt (optional) (1) |
| plantedchick | 6 | Planted Chicken (5) · Planted Chicken, anbraten, mitkochen (1) |
| rotweinessig | 6 | Rotweinessig (4) · Rotweinessig oder Weissweinessig (2) |
| seidentofu | 6 | Seidentofu (3) · Seidentofu (fest) (3) |
| sriracha | 6 | Sriracha (2) · Sriracha oder scharfe Sauce (2) · Sriracha oder scharfe Soße (1) · Sriracha, auf den Tisch stellen, nach Geschmack (1) |
| trockenhef | 6 | Trockenhefe (5) · Trockenhefe (1 Päckchen) (1) |
| worcestershiresauc | 6 | Worcestershire Sauce (2) · Worcestershiresauce (2) · Worcestershire Sauce (optional) (1) · Worcestershire-Sauce, bzw. nach Geschmack (1) |
| balsamico | 5 | Balsamico (3) · Balsamico, nach Geschmack (1) · Balsamico, oder Weissweinessig (1) |
| basmatirei | 5 | Basmati Reis (2) · Basmatireis (2) · Basmati Reis, alternativ Bulgur oder Quinoa (1) |
| bohn | 5 | (400 g) weisse Bohnen (1) · Weiße Bohnen (gut abgespült) (1) · weisse Bohnen (1) · schwarze Bohnen, abgetropft (ca. 240 g), grob gehackt, 8 Minuten im Ofen bei 180 °C geröstet (1) · Weiße Bohnen (1) |
| chilischot | 5 | Getrocknete rote Chilischoten (1) · Frische rote Chilischoten (1) · rote Chilischoten, fein gehackt (1) · Chilischoten (1) · getrocknete rote Chilischoten, grob gehackt (entkernt, wenn es weniger scharf sein soll) (1) |
| fenchelsam | 5 | Fenchelsamen (4) · Fenchelsamen, in Pfanne kurz geröstet (1) |
| kardamom | 5 | Kardamom (1) · Kardamom, zerstossen (1) · Kardamom (schwarz) (1) · Kardamom (optional), in Pfanne kurz geröstet (1) · Kardamom, zerstossen, kerne (1) |
| muskat | 5 | Muskat, frisch gerieben (2) · Muskat (2) · Muskat (nach Geschmack) (1) |
| paniermehl | 5 | Paniermehl (4) · Paniermehl, bzw. je nach Konsistenz (1) |
| paprikaedelsus | 5 | Paprika edelsüß (4) · Paprika Edelsüss (1) |
| pecorino | 5 | Pecorino (2) · Pecorino oder Parmesan, zum Servieren (1) · Pecorino, nach Geschmack (1) · Pecorino oder Parmesan (1) |
| peperoni | 5 | Peperoni, optional (1) · rote Peperoni, in groben Stücken (1) · Peperoni, gewürfelt (1) · Peperoni (1) · Peperoni (Optional) (1) |
| rapsol | 5 | Rapsöl (4) · Etwas Rapsöl (1) |
| sak | 5 | Sake (4) · Sake, zum ablöschen (1) |
| stark | 5 | Stärke (4) · Stärke, in Wasser augelöst (1) |
| susskartoffel | 5 | Süsskartoffeln (2) · Süßkartoffel (gedämpft, nach dem Kochen gewogen) (1) · Süsskartoffeln, grob, in grosse Würfel, am besten mit Schale (1) · Süsskartoffeln, in Mundgerechte Stücke (1) |
| vollkornmehl | 5 | Vollkornmehl (3) · Vollkornmehl (Roggen) (2) |
| weissweinessig | 5 | Weissweinessig (4) · Weisswein Essig (1) |
| zimtstang | 5 | Zimtstange (2) · Zimtstangen (1) · Zimtstange, zerstossen/gepulvert (1) · Zimtstange, in Pfanne kurz geröstet (1) |
| brot | 4 | Brot (1) · brot, altes, in würfel geschnitten (1) · Brot, geröstet (1) · Brot (alt, aber noch nicht komplett getrocknet), fein zerkleinert (1) |
| cashew | 4 | Cashews (2) · Cashew (1) · Cashew (optional) (1) |
| dill | 4 | Dill (2) · Dill (am besten frisches aber es geht auch getrockneter) (1) · frischer Dill (1) |
| gerauchertespaprikapulver | 4 | Geräuchertes Paprikapulver (2) · geräuchertes Paprikapulver (2) |
| geriebenerkas | 4 | Etwas geriebener Käse (1) · geriebener Käse (1) · Geriebener Käse (1) · geriebener Käse (Bergkäse, Parmesan, Mozzarella etc.) (1) |
| gochugaru | 4 | Gochugaru oder Chiliflocken (2) · Gochugaru (zerdrückte rote Chiliflocken) (1) · Gochugaru (koreanische Chiliflocken) (1) |
| heisseswasser | 4 | heisses Wasser (2) · heißes Wasser (1) · Heisses Wasser (im Messbecher bis zu Marke 400) (1) |
| joghurt | 4 | Joghurt (3) · Joghurt oder Rahm (1) |
| kaper | 4 | Kapern (2) · Kapern, gehackt (1) · Kapern, sehr fein gehackt (1) |
| kas | 4 | Käse (3) · Käse (Gruyere oder ähnlich), fein gerieben (1) |
| kidneybohn | 4 | Kidney-Bohnen (1) · Kidneybohnen (1) · Kidneybohnen, abgespühlt und abgetropft (1) · Kidneybohnen, abgespült (1) |
| lins | 4 | Linsen (1) · rote Linsen, gewaschen (1) · rote Linsen (1) · schwarze Linsen, gekocht (1) |
| miso | 4 | Miso (3) · Miso, sind ca. 0,8 g Salz (1) |
| muskatnus | 4 | Muskatnuss (2) · Muskatnuss, frisch gerieben (1) · gemahlene Muskatnuss (1) |
| naturtofu | 4 | Naturtofu (3) · Naturtofu, extra fest (1) |
| neutralesol | 4 | neutrales Öl (2) · Neutrales Öl zum Braten (1) · Neutrales Öl (1) |
| pistazi | 4 | Pistazien, geröstet (1) · Pistazien (1) · Pistazien, gemörsert (1) · Pistazien, optional (1) |
| reisnudel | 4 | Reisnudeln (Orzo/Risoni) (1) · Reisnudeln (1) · Reisnudeln (gekocht) (1) · Reisnudeln, dünne (1) |
| sojahack | 4 | Sojahack (2) · Sojahack, eingeweicht (1) · Sojahack, eingeweicht und abgetropft (1) |
| spaghettoni | 4 | Spaghettoni (3) · Spaghettoni (140 pro Person) (1) |
| zitronenabrieb | 4 | Etwas Zitronenabrieb, optional (1) · Etwas Zitronenabrieb (1) · Zitronenabrieb (1) · Zitronenabrieb oder Orangenabrieb (1) |
| bulgur | 3 | Bulgur (2) · Bulgur, ca. 0.5 h eingeweicht (bzw. bis Bissfest) in Mischung von Wasser und Zitronensaft (1) |
| curry | 3 | Curry, gemörsert (1) · Curry (1) · frischer Curry (nach Belieben) (1) |
| eigelb | 3 | Eigelb (1) · Eigelb (Optional) (1) · Eigelb (zum Bestreichen) (1) |
| essiggurk | 3 | Essiggurke, fein gehackt (1) · Essiggurken, in kleinen Scheiben (1) · Essiggurke, sehr fein gehackt (1) |
| grunepaprika | 3 | Grüne Paprika (2) · grüne Paprika (1) |
| hafermilch | 3 | Hafermilch (2) · Hafermilch, heiss aufgekocht (1) |
| hef | 3 | Hefe (2) · frische Hefe (1) |
| italienischekrauter | 3 | Italienische Kräuter (2) · getrocknete italienische Kräuter (1) |
| kalteswasser | 3 | Kaltes Wasser (2) · kaltes Wasser (1) |
| kirschtomat | 3 | Kirschtomaten (2) · Kirschtomaten, halbiert (1) |
| kochwei | 3 | Kochwein (Shaoxing) (falls nicht vorhanden mit Sake ersetzen) (2) · Kochwein (Shaoxing) (1) |
| krauter | 3 | Frische Kräuter (2) · Gehackte Kräuter (1) |
| lorbeerblatt | 3 | Lorbeerblatt (2) · Lorbeerblatt (optional) (1) |
| mandel | 3 | Mandeln (2) · Mandeln, gemahlen (1) |
| orzo | 3 | Orzo (2) · Orzo (Kritharaki) (1) |
| pastawasser | 3 | Pastawasser (2) · Pasta-Wasser (1) |
| pecorinoromano | 3 | Pecorino Romano (2) · Pecorino Romano, gerieben (1) |
| petersiliestilesehrgehakt | 3 | Petersilie. Stile sehr fein gehakt, Blätter fein gehakt zum dekorieren (2) · etwas frische Petersilie. Stile sehr fein gehakt, Blätter fein gehakt zum dekorieren (1) |
| reifebanan | 3 | Reife Banane (2) · Reife Bananen (1) |
| rostzwiebel | 3 | Röstzwiebeln, grob zerkrümelt (1) · Röstzwiebeln (1) · Röstzwiebeln, zum drüberstreuen (1) |
| rotkohl | 3 | Rotkohl, in grosse Schnitze (1) · Rotkohl (1) · Rotkohl (eingelegt, siehe Rezept "Pickeled Anything" ) (1) |
| rotwei | 3 | Rotwein (1) · Rotwein, oder Weisswein (1) · Rotwein, oder Weisser (1) |
| salbei | 3 | Salbei, fein gehackt (2) · frischer Salbei, fein gehackt, mitgedünstet (1) |
| scharfesauc | 3 | Scharfe Soße (2) · Scharfe Sauce (1) |
| senfkorner | 3 | Senfkörner (optional) (2) · Senfkörner (1) |
| sesam | 3 | Sesam (2) · Sesam, geröstet (1) |
| sichuanpfeffer | 3 | Sichuan Pfeffer (2) · Sichuan Pfeffer, in Mörser zerstossen (1) |
| sternani | 3 | Sternanis (2) · Sternanis, in Pfanne kurz geröstet (1) |
| stuckigetomat | 3 | Stückige Tomaten (2) · stückige Tomaten (1) |
| szechuanpfeffer | 3 | Szechuan Pfeffer, , gemörsert (1) · Szechuan pfeffer, optional (1) · Szechuan Pfeffer, im Mörser zerstossen (1) |
| apfel | 2 | Apfel (1) · Apfel, in Scheiben geschnitten (1) |
| balsamicoessig | 2 | Balsamico-Essig (1) · Balsamico-Essig (dunkel) (1) |
| barlauch | 2 | Bärlauch, grob hacken, danach in Portionen in Mörser zerstossen (1) · Bärlauch (1) |
| basilikumblatter | 2 | frische Basilikumblätter, grob zerrissen, plus einige zum Garnieren (1) · Basilikumblätter, fein gehackt (1) |
| bbqsauc | 2 | BBQ-Sauce (1) · BBQ Sauce (siehe separates Rezept) (1) |
| brokkoliblumenkohl | 2 | Brokkoli und/oder Blumenkohl, Röschen abgetrennt (1) · Brokkoli und/oder Blumenkohl (1) |
| cashewnuss | 2 | Cashewnüsse, geröstet (1) · Cashewnüsse (1) |
| champignon | 2 | Champignons, kleine Würfel (1) · Champignons, optional auch andere Pilze (1) |
| dashi | 2 | Dashi (1) · Dashi oder Wasser (1) |
| dijonsenf | 2 | Dijonsenf, bzw. nach Geschmack (1) · Dijon-Senf (optional) (1) |
| eineprisethymia | 2 | eine Prise Thymian (1) · eine grosse Prise Thymian (1) |
| einpaarblatterminz | 2 | ein paar Blätter Minze (1) · ein paar Blätter Minze (optional) (1) |
| einschusszitronensaft | 2 | ein Schuss Zitronensaft (optional) (1) · ein Schuss Zitronensaft (1) |
| erdbeer | 2 | Erdbeeren (1) · Frische Erdbeeren (1) |
| feig | 2 | Getrocknete Feigen (1) · Feigen, in je 4 Stücke geschitten (1) |
| getrockneteroregano | 2 | Getrockneter Oregano (1) · getrockneter Oregano (1) |
| haselnuss | 2 | Haselnüsse (1) · Haselnüsse, gemahlen (1) |
| joespastabuddy | 2 | Joe's Pasta Buddy oder italienische Kräuter (1) · Joes Pasta Buddy (1) |
| knollenselleri | 2 | Knollensellerie, geröstet (1) · Knollensellerie, gewürfelt, gebacken bei 180 Grad bis Goldbraun (1) |
| krauterseitling | 2 | Kräuterseitlinge (1) · Kräuterseitling (1) |
| kritharakinudel | 2 | Kritharaki-Nudeln (1) · Kritharaki Nudeln (1) |
| mai | 2 | Mais (1) · Mais oder 1 Mais ganz in ca. 2 cm dicke Scheiben geschnitten (1) |
| mandelmu | 2 | Mandelmus oder Cashewmus (1) · Mandelmus (1) |
| mangoldblatter | 2 | Mangoldblätter (1) · Mangoldblätter, blanchiert (alternativ Weinblätter oder Wirzblätter verwenden) (1) |
| mehligkochendekartoffel | 2 | mehlig kochende Kartoffeln (1) · Mehlig Kochende Kartoffeln, geschält und in grobe Stücke (1) |
| mohr | 2 | Möhren (1) · Möhre (1) |
| nelk | 2 | Nelken, in Pfanne kurz geröstet (1) · Nelken (1) |
| noriblatt | 2 | Noriblatt, zerbröselt (1) · Noriblatt (optional) (1) |
| noriblatter | 2 | Nori-Blätter (1) · Noriblätter, im Küchensieb (1) |
| orangenabrieb | 2 | Orangenabrieb, frisch oder getrocknet (1) · Orangenabrieb (1) |
| orangenschal | 2 | Orangenschale, in feine Streifen (1) · Orangenschale (1) |
| orzonudel | 2 | Orzo-Nudeln (1) · Orzo (Kritharaki) Nudeln (1) |
| paprikagerauchert | 2 | Paprika geräuchert (1) · Paprika geräuchert, für etwas Raucharoma (1) |
| pastawahl | 2 | Pasta nach Wahl (z. B. Rigatoni, Fusilli oder Tagliatelle) (1) · Pasta nach Wahl (1) |
| pastinak | 2 | Pastinake, halbiert, dann schräg geschnitten in grobe Stücke (1) · Pastinaken (1) |
| pfefferkorner | 2 | Pfefferkörner (optional) (1) · Pfefferkörner (1) |
| ramennudel | 2 | Ramennudeln (1) · Ramen Nudeln, selbstgemachte aus dem Gefrierfach, oder gekaufte frische vom Ramenshop (1) |
| rettich | 2 | Rettich, in feine Streifen geschnitten (1) · Rettich, Pickeled (1) |
| ricotta | 2 | Ricotta, 100 g (1) · Ricotta (1) |
| rotkabi | 2 | Rotkabis, in feine Streifen geschnitten (1) · Rotkabis, halbiert, in grobe Stücke geschnitten (1) |
| scharfersenf | 2 | scharfer Senf (1) · scharfer Senf, bzw. nach Geschmack (1) |
| selleri | 2 | Sellerie, fein gehackt (1) · Sellerie, fein gewürfelt (1) |
| shiitakepilz | 2 | Shiitakepilze, von den Stielen befreit, die Pilzköpfe grob gehackt (1) · getrocknete Shiitakepilze, eingeweicht, in kleine Würfel (1) |
| spitzpaprika | 2 | Spitzpaprika oder Peperoni, sehr fein gehackt (optional) (1) · gelbe Spitzpaprika, halbiert, in feine Streifen (1) |
| sushirei | 2 | Sushi-Reis (roh) (1) · Sushireis (1) |
| tabasco | 2 | Tabasco, bzw. nach Geschmack (1) · Tabasco (1) |
| teriyakisauc | 2 | Teriyakisauce (1) · Teriyaki Sauce (1) |
| vollmilch | 2 | Vollmilch (oder 125 ml Halbrahm und 125 ml Milch) (1) · Vollmilch, lauwarm (1) |
| walnuss | 2 | Walnüsse, geröstet (1) · Walnüsse, fein gemahlen (1) |
| weizenmehl | 2 | Weizenmehl (Type 405) (1) · Weizenmehl (1) |
| wrap | 2 | Wrap (1) · Wraps (1) |
| xantha | 2 | Xanthan (1) · Xanthan (optional) (1) |

<details><summary>Alle Zutatennamen nach Häufigkeit</summary>

| Name | Anzahl |
|---|---:|
| Salz | 123 |
| Pfeffer | 54 |
| Wasser | 51 |
| olivenöl | 41 |
| Sojasauce | 38 |
| Salz, nach Geschmack | 32 |
| Pfeffer, nach Geschmack | 30 |
| Knoblauchzehen | 26 |
| Zucker | 26 |
| Salz bzw. nach Geschmack | 25 |
| Butter | 24 |
| Tomatenmark | 24 |
| Zitronensaft | 22 |
| Öl | 21 |
| Ahornsirup | 20 |
| Knoblauchpulver | 20 |
| Mehl | 20 |
| Paprikapulver | 20 |
| Parmesan | 19 |
| Olivenöl | 18 |
| Paprika, geräuchert | 18 |
| Pfeffer, bzw. nach Geschmack | 18 |
| Sesamöl | 16 |
| Kreuzkümmel | 15 |
| Thymian | 15 |
| Zwiebel | 15 |
| Zwiebel, fein gehackt | 15 |
| Eier | 14 |
| Gemüsebrühe | 13 |
| Frühlingszwiebeln | 12 |
| Knoblauch | 12 |
| Petersilie | 12 |
| Bratbutter | 11 |
| Ingwer | 11 |
| Karotten | 11 |
| Knoblauchzehe | 11 |
| Knoblauchzehen, fein gehackt | 11 |
| Milch | 11 |
| Oregano | 11 |
| Petersilie, fein gehackt | 11 |
| Sesamsamen | 11 |
| weisswein | 11 |
| Hefeflocken | 10 |
| Liquid Smoke | 10 |
| Basilikum | 9 |
| Chiliflocken | 9 |
| Kokosmilch | 9 |
| Koriander | 9 |
| Reisessig | 9 |
| Rosmarin | 9 |
| Senf | 9 |
| Starter | 9 |
| Backpulver | 8 |
| Brauner Zucker | 8 |
| Kurkuma | 8 |
| Pelati | 8 |
| Rahm | 8 |
| schwarzer Pfeffer | 8 |
| Apfelessig | 7 |
| Cherrytomaten | 7 |
| Helle Sojasoße | 7 |
| Honig | 7 |
| Lorbeerblätter | 7 |
| Mehl (25 Weissmehl, 25 Vollkorn-Roggenmehl) | 7 |
| Mirin | 7 |
| Misopaste | 7 |
| Tomaten | 7 |
| Zwiebeln | 7 |
| Ei | 6 |
| Essig | 6 |
| Kartoffeln | 6 |
| Ketchup | 6 |
| Paprika | 6 |
| Reis | 6 |
| Risottoreis | 6 |
| Sahne | 6 |
| Tahini | 6 |
| Tomatenpaste | 6 |
| Weissmehl | 6 |
| Zimt | 6 |
| Zwiebelpulver | 6 |
| Avocado | 5 |
| Chilipulver | 5 |
| Creme Fraiche | 5 |
| Haferflocken | 5 |
| Knoblauchzehe, fein gehackt | 5 |
| Knoblauchzehe, sehr fein gehackt | 5 |
| Lauch | 5 |
| Limettensaft | 5 |
| Mozzarella | 5 |
| Planted Chicken | 5 |
| Rote Zwiebel | 5 |
| Safran | 5 |
| Trockenhefe | 5 |
| Weizengluten | 5 |
| Austernpilze | 4 |
| Babyspinat | 4 |
| Brokkoli | 4 |
| Chili | 4 |
| Chiliflocken (optional) | 4 |
| Chiliöl | 4 |
| Currypulver | 4 |
| Fenchelsamen | 4 |
| Gemüsebrühe, selbstgemachte, ohne Salz | 4 |
| Gurke | 4 |
| Knoblauchzehen, sehr fein gehackt | 4 |
| Kochsahne | 4 |
| Mayo | 4 |
| Paniermehl | 4 |
| Paprika edelsüß | 4 |
| Paprikapulver edelsüß | 4 |
| Petersilie, sehr fein gehackt | 4 |
| Rapsöl | 4 |
| Rote Currypaste | 4 |
| Rotweinessig | 4 |
| Sake | 4 |
| Schnittlauch | 4 |
| Schwarzer Pfeffer | 4 |
| Sesampaste | 4 |
| Sojasoße | 4 |
| Stärke | 4 |
| Tomate | 4 |
| Wasser, 25 Grad warm | 4 |
| Weissweinessig | 4 |
| Zitrone | 4 |
| Zitronensaft, nach Geschmack | 4 |
| Zucchini | 4 |
| Balsamico | 3 |
| Butter, zum Unterheben | 3 |
| Dunkle Sojasoße | 3 |
| Erbsen | 3 |
| Etwas Pfeffer | 3 |
| Feta | 3 |
| Fischsauce | 3 |
| Frische Petersilie | 3 |
| frischer Koriander | 3 |
| Frischkäse | 3 |
| Gemüsebrühe, ohne Salz | 3 |
| geräucherter Paprika | 3 |
| Gewürze nach Wahl | 3 |
| Joghurt | 3 |
| Käse | 3 |
| Kichererbsen | 3 |
| Knoblauch, fein gehackt | 3 |
| Knoblauchzehen, fein gehakt | 3 |
| Knoblauchzehen, in feinen Scheiben | 3 |
| Knoblauchzehen, sehr fein gehakt | 3 |
| Kokoscreme | 3 |
| Koriandersamen | 3 |
| Kreuzkümmel, gemörsert | 3 |
| Meersalzflocken | 3 |
| Miso | 3 |
| Misopaste, optional | 3 |
| Naturtofu | 3 |
| Olivenöl, nach Geschmack | 3 |
| Orangensaft | 3 |
| Passierte Tomaten | 3 |
| Pinienkerne | 3 |
| Pizzamehl | 3 |
| Radischen | 3 |
| Reis (175 g pro Person) | 3 |
| Salz und Pfeffer | 3 |
| Schalotte, sehr fein gehackt | 3 |
| Seidentofu | 3 |
| Seidentofu (fest) | 3 |
| Sojasauce (optional) | 3 |
| Spaghettoni | 3 |
| Speisestärke | 3 |
| Speisestärke (Maisstärke) | 3 |
| Tofu | 3 |
| Tomatenkonzentrat | 3 |
| Vollkornmehl | 3 |
| Zwiebeln, sehr fein gewürfelt | 3 |
| Auberginen | 2 |
| Basmati Reis | 2 |
| Basmatireis | 2 |
| Belag nach Wahl | 2 |
| Blattspinat | 2 |
| Bulgur | 2 |
| Butter, bzw. nach Geschmack | 2 |
| Cashewkerne | 2 |
| Cashews | 2 |
| Dill | 2 |
| Ein Schuss Olivenöl | 2 |
| Erdnussbutter | 2 |
| Erdnüsse (optional) | 2 |
| Fischsauce (eigentlich Oystersauce) | 2 |
| Fischsauce (optional) | 2 |
| Frische Kräuter | 2 |
| frischer Basilikum | 2 |
| Frühlingszwiebel | 2 |
| Frühlingszwiebeln oder 1 rote Zwiebel | 2 |
| Gehackte Tomaten | 2 |
| gemahlener Koriander | 2 |
| gemahlener Kreuzkümmel | 2 |
| geräuchertes Paprikapulver | 2 |
| Geräuchertes Paprikapulver | 2 |
| getrocknete Chilis, entkernt, in 1 cm Stücke | 2 |
| getrocknete Steinpilze | 2 |
| Getrocknete Tomaten | 2 |
| Gluten | 2 |
| Gochugaru oder Chiliflocken | 2 |
| Grüne Paprika | 2 |
| Hafermilch | 2 |
| Hähnchenbrust | 2 |
| Hähnchengewürz | 2 |
| Hefe | 2 |
| heisses Wasser | 2 |
| Honig oder Rohrzucker | 2 |
| Ingwer, fein gehackt | 2 |
| Ingwer, gerieben | 2 |
| Ingwer, in Scheiben | 2 |
| Italienische Kräuter | 2 |
| kalte Butter | 2 |
| Kaltes Wasser | 2 |
| Kapern | 2 |
| Kichererbsen, abgetropft | 2 |
| Kichererbsenmehl | 2 |
| Kirschtomaten | 2 |
| Knoblauchzehen, grob gehackt | 2 |
| Knoblauchzehen, grob gehakt | 2 |
| Knoblauchzehen, zerdrückt | 2 |
| Kochwein (Shaoxing) (falls nicht vorhanden mit Sake ersetzen) | 2 |
| Kombu | 2 |
| Kombu, für Dashi | 2 |
| Koriandersamen, gemörsert | 2 |
| Koriandersamen, optional | 2 |
| Körniger Frischkäse | 2 |
| Kresse | 2 |
| Lauwarmes Wasser | 2 |
| Lorbeerblatt | 2 |
| Magerquark | 2 |
| Maisgriess | 2 |
| Maismehl | 2 |
| Maisstärke | 2 |
| Mandeln | 2 |
| Minze | 2 |
| Muskat | 2 |
| Muskat, frisch gerieben | 2 |
| Muskatnuss | 2 |
| neutrales Öl | 2 |
| Orzo | 2 |
| Paprika rosenscharf | 2 |
| Paprika, geräuchert (optional) | 2 |
| Paprika, geräuchert, bzw. nach Geschmack | 2 |
| Paprikamark | 2 |
| Paprikapulver, optional | 2 |
| Parmesan, zum Unterheben | 2 |
| Pastawasser | 2 |
| Pecorino | 2 |
| Pecorino Romano | 2 |
| Pelati (800 g) | 2 |
| Pelati, 400 g | 2 |
| Peperoni (am besten Grün, Gelb, Rot) in grobe Stücke von ca 2 bis 3 cm. | 2 |
| Petersilie, sehr fein gehakt | 2 |
| Petersilie. Stile sehr fein gehakt, Blätter fein gehakt zum dekorieren | 2 |
| Pfeffer schwarz | 2 |
| Pilze | 2 |
| Pilze, sehr fein gehackt, oder kurz „gehäckselt“ im Mixer | 2 |
| Puderzucker | 2 |
| Reife Banane | 2 |
| Reisessig oder Limettensaft | 2 |
| Rinderbrühe | 2 |
| Rinderhackfleisch | 2 |
| Rosmarin (optional) | 2 |
| Rote Paprika | 2 |
| rote Zwiebel, sehr fein gehackt | 2 |
| Rotweinessig oder Weissweinessig | 2 |
| Salbei, fein gehackt | 2 |
| salz | 2 |
| Salz (ca. 1 Teelöffel) | 2 |
| Schalotten, fein gehackt | 2 |
| Scharfe Soße | 2 |
| Schnittlauch, fein gehackt | 2 |
| Senfkörner (optional) | 2 |
| Sesam | 2 |
| Sesamsamen, geröstet | 2 |
| Sherry (oder Gognac) | 2 |
| Sichuan Pfeffer | 2 |
| Sojahack | 2 |
| Spargeln | 2 |
| Spinat | 2 |
| Sriracha | 2 |
| Sriracha oder scharfe Sauce | 2 |
| Sriracha Sauce | 2 |
| Sternanis | 2 |
| Streukäse | 2 |
| Stückige Tomaten | 2 |
| Süsskartoffeln | 2 |
| Thaibasilikum (Blätter abgezupft) | 2 |
| Thymian (optional) | 2 |
| Tofu, in kleine Würfel | 2 |
| Vanille | 2 |
| Vegane Butter | 2 |
| Veganer Reibekäse | 2 |
| Vegi Schinken | 2 |
| Vollkornmehl (Roggen) | 2 |
| Wasser für Dashi | 2 |
| weisse Bohnen über Nacht in Wasser eingelegt | 2 |
| Worcestershire Sauce | 2 |
| Worcestershiresauce | 2 |
| Zimtstange | 2 |
| Zitronen- oder Limettensaft | 2 |
| Zitronensaft (optional) | 2 |
| Zwiebel in grobe Stücke | 2 |
| Zwiebelgranulat | 2 |
| Zwiebeln, fein gehackt | 2 |
| Zwiebeln, fein gehackt, oder kurz „gehäckselt“ im Mixer | 2 |
| Zwiebeln, fein gehakt | 2 |
| Zwiebeln, sehr fein gehackt | 2 |
| (30 ml) Olivenöl | 1 |
| (400 g) weisse Bohnen | 1 |
| (je 400 g) gehackte Tomaten | 1 |
| • 1 bis 2 Fenchelknollen | 1 |
| • 1 TL Salz | 1 |
| • 1 Zitrone | 1 |
| • 3 Zehen Knoblauch | 1 |
| • 3 Zweige Thymian | 1 |
| • 4 EL Olivenöl | 1 |
| • ca. 150 g Erbsen | 1 |
| •Spritzer Zitrone | 1 |
| Agar | 1 |
| Agar Agar | 1 |
| Ahornsirup (optional) | 1 |
| Ahornsirup, nach Geschmack | 1 |
| altes Brot, in Würfel geschnitten | 1 |
| Apfel | 1 |
| Apfel, in Scheiben geschnitten | 1 |
| Apfelmark oder Yaconsirup | 1 |
| Apfelmus (zum Servieren) | 1 |
| Appenzeller, gerieben | 1 |
| Aubergine | 1 |
| Auberginen, längs halbiert, quer halbiert, in 1 cm dicke Streifen geschnitten | 1 |
| Auberginen, mit Gabel eingestochen | 1 |
| Ausgelöste Hähnchenschenkel | 1 |
| Austernpilze als Fleischersaz | 1 |
| Austernpilze, an Spitzen festhalten und mit Gabel einstechen und quasi abschaben. | 1 |
| Austernpilze, gezupft und gebacken | 1 |
| Balsamico-Essig | 1 |
| Balsamico-Essig (dunkel) | 1 |
| Balsamico, nach Geschmack | 1 |
| Balsamico, oder Weissweinessig | 1 |
| Bandnudeln | 1 |
| Bärlauch | 1 |
| Bärlauch, grob hacken, danach in Portionen in Mörser zerstossen | 1 |
| basilikum | 1 |
| Basilikum, frischer, 1 Handvoll | 1 |
| Basilikum, zerrissen | 1 |
| Basilikum, zerzupft, zum drüber streuen | 1 |
| Basilikumblätter, fein gehackt | 1 |
| Basmati Reis, alternativ Bulgur oder Quinoa | 1 |
| BBQ Sauce (siehe separates Rezept) | 1 |
| BBQ-Sauce | 1 |
| Bechamel | 1 |
| Bergkäse | 1 |
| Bio-Gemüsebrühe | 1 |
| Bio-Limetten, 1 TL Schale abgerieben, dann 2 EL Saft aus- gepresst | 1 |
| Bio-Zitrone | 1 |
| Birne | 1 |
| Black Fungus, in heissem Wasser eingeweicht, grob zerstückelt | 1 |
| Blätterteig | 1 |
| Blattsalat | 1 |
| Blaubeeren | 1 |
| Blumenkohl | 1 |
| Blumenkohl (ca. 8-10 Minuten mitkochen) | 1 |
| Blumenkohl (klein), in kleinen Röschen | 1 |
| Blumenkohl, geröstet | 1 |
| Blumenkohl, in Röschen geschnitten | 1 |
| Blumenkohl, in Röschen schneiden | 1 |
| Blumenkohlkopf | 1 |
| Blüten, zur Dekoration | 1 |
| Blutorange, saft | 1 |
| Bockshornkleekörner | 1 |
| Bohnen grüne, ca. 4 Minuten anbraten | 1 |
| Bohnenpaste (rote, optional) | 1 |
| Boullion | 1 |
| Bratbutter (reichlich) | 1 |
| Bratbutter oder Bratöl | 1 |
| Bratbutter oder Öl zum abraten | 1 |
| Bratbutter, oder Öl | 1 |
| Bratbutter, zum dünsten der Zwiebeln | 1 |
| Bratbutter, zum dünsten der Zwiebeln und Knoblauch | 1 |
| Bratkartoffeln | 1 |
| Bratöl, zum Anbraten | 1 |
| braune Champignons, halbiert | 1 |
| Braune Linsen | 1 |
| Brauner Zucker (oder Ahornsirup + normaler Zucker) | 1 |
| Brauner Zucker oder Honig | 1 |
| Brie | 1 |
| Brokkoli (ca. 8-10 Minuten mitkochen) | 1 |
| Brokkoli (optional) | 1 |
| Brokkoli (Optional) | 1 |
| Brokkoli und/oder Blumenkohl | 1 |
| Brokkoli und/oder Blumenkohl, Röschen abgetrennt | 1 |
| Brokkoli, Brokkolini, Blumenkohl | 1 |
| Brokkoli, in mundgerechte Röschen, Strünke in Streifen | 1 |
| Brokkolini (oder violetter Brokkoli), geputzt und von den Blättern befreit | 1 |
| Brot | 1 |
| Brot (alt, aber noch nicht komplett getrocknet), fein zerkleinert | 1 |
| brot, altes, in würfel geschnitten | 1 |
| Brot, geröstet | 1 |
| Brühe, direkt beigeben, das restliche nach und nach | 1 |
| Buchweizenmehl | 1 |
| Bulgur, ca. 0.5 h eingeweicht (bzw. bis Bissfest) in Mischung von Wasser und Zitronensaft | 1 |
| Burger Bun, kurz in etwas Butter angeröstet in Bratpfanne | 1 |
| Burger Sauce, siehe oben | 1 |
| Burgergurken | 1 |
| Burgerzwiebeln | 1 |
| Butter (bzw. je nach gewünschten Geschmack) | 1 |
| Butter, geschmolzen | 1 |
| Butter, in heissem Wasser aufgelöst | 1 |
| Butter, kalt | 1 |
| Butter, nach Geschmack | 1 |
| Butter, weich | 1 |
| Butter, zum verfeiner | 1 |
| Butter, zum verfeinern | 1 |
| Carob-Schokolade oder Schokolade | 1 |
| Cashew | 1 |
| Cashew (optional) | 1 |
| Cashewnüsse | 1 |
| Cashewnüsse, geröstet | 1 |
| Cayenne | 1 |
| Champignons braun | 1 |
| Champignons, kleine Würfel | 1 |
| Champignons, optional auch andere Pilze | 1 |
| Cheddar, gerieben | 1 |
| Cherrytomaten, halbiert | 1 |
| Cherrytomaten, halbiert, die letzten 1 bis 2 Minuten mitkochen | 1 |
| Chili (Kashmiri), für die Farbe | 1 |
| Chili (nur nötig, falls keine Sriracha-Sauce da ist) | 1 |
| Chili (Optional) | 1 |
| Chili de Arbol | 1 |
| Chili-Crisp | 1 |
| Chili-Mayonaise (Mayo, Chilipulver, Paprika, Pfeffer) | 1 |
| Chili-Öl | 1 |
| Chili, entkernt | 1 |
| Chili, entkernt, (optional) | 1 |
| Chili, fein gehackt | 1 |
| Chili, in feine Ringen | 1 |
| Chili, in feine Streifen | 1 |
| Chili, in feinen Ringen | 1 |
| Chili,. entkernt und fein gehackt | 1 |
| Chiliflocken (Aleppo, oder ½ TL herkömmliche Chiliflocken) | 1 |
| Chiliflocken / Gochugaru | 1 |
| Chiliflocken oder 1 frische Chilis | 1 |
| Chiliflocken, idealerweise ganze getrocknete Chilis, die zuerst entkernt wurden. | 1 |
| Chiliöl zum drüber Träufeln | 1 |
| Chiliöl, optional | 1 |
| Chilipulver (Kashmiri) | 1 |
| Chilipulver (optional) | 1 |
| Chilipulver oder Cayennepfeffer | 1 |
| Chilis (bzw. je nach gewünschter schärfe) | 1 |
| Chilis (in feine ringe) | 1 |
| Chilis, in Ringe geschnitten | 1 |
| Chilis, je nach schärfe mehr oder weniger, nach Geschmack | 1 |
| Chilis, sehr fein gehackt | 1 |
| Chilischoten | 1 |
| Chilliflocken | 1 |
| Chillipulver | 1 |
| Chnöpflimehl | 1 |
| Cocktailtomaten | 1 |
| Cognac | 1 |
| Cornichons, sehr fein gehackt | 1 |
| Curry | 1 |
| Curry Ketchup | 1 |
| Curry, gemörsert | 1 |
| Dashi | 1 |
| Dashi oder Wasser | 1 |
| Dattelmus | 1 |
| Datteln | 1 |
| Dijon-Senf (optional) | 1 |
| Dijonsenf, bzw. nach Geschmack | 1 |
| Dill (am besten frisches aber es geht auch getrockneter) | 1 |
| Dinkelmehl | 1 |
| Dinkelvollkornmehl | 1 |
| Dip nach Wahl | 1 |
| Dörrbohnen | 1 |
| Dörrpflaumen | 1 |
| Dörrtomaten | 1 |
| dunkle Schokolade | 1 |
| Ei (M) | 1 |
| Ei, pochiert | 1 |
| Ei, Ramenei, oder Onsen | 1 |
| Ei, verquirlt | 1 |
| Eier verquirlt | 1 |
| Eier, verquirlt für Panade | 1 |
| Eier, verquirrlt | 1 |
| Eiertomaten, geviertelt (200 g) | 1 |
| Eigelb | 1 |
| Eigelb (Optional) | 1 |
| Eigelb (zum Bestreichen) | 1 |
| ein paar Blätter Minze | 1 |
| ein paar Blätter Minze (optional) | 1 |
| ein paar getrocknete Chilis | 1 |
| ein paar Wirsingblätter | 1 |
| Ein Schuss Rotweinessig | 1 |
| ein Schuss Worcestershire-Sauce (optional) | 1 |
| ein Schuss Zitronensaft | 1 |
| ein Schuss Zitronensaft (optional) | 1 |
| ein, zwei Prisen Oregano | 1 |
| eine frische Chili oder Chiliflocken | 1 |
| eine grosse Prise Oregano | 1 |
| eine grosse Prise Thymian | 1 |
| eine gute Prise Salz, bzw. nach Geschmack | 1 |
| eine kleine Zimtstange, gemörsert | 1 |
| eine prise Chili (optional) | 1 |
| Eine Prise Chilipulver | 1 |
| Eine Prise Kreuzkümmel, im Mörser zerstossen | 1 |
| eine Prise Muskat | 1 |
| Eine Prise Pfeffer, bzw. nach Gaschmack | 1 |
| Eine Prise Salz, bzw. nach Gaschmack | 1 |
| eine Prise Thymian | 1 |
| Eine Prise Zucker | 1 |
| eingelegte getrocknete Tomaten, fein gehackt | 1 |
| Eingelegte Peperoni | 1 |
| Eingelegte Zwiebeln | 1 |
| Eingelegter Ingwer | 1 |
| eingeweichte Pilze | 1 |
| einige Chilis, idealerweise Aji Cristal, fein gehackt | 1 |
| Eiswasser, zum abschrecken | 1 |
| Eiweiß | 1 |
| entsteinte Oliven | 1 |
| Erbsen (optional) | 1 |
| Erbsen oder Zuckererbsen (Kefe) | 1 |
| Erbsen, ca. 4 Minuten anbraten | 1 |
| Erbsen, tiefgefroren | 1 |
| Erbsenprotein-Hack, (ca. 150 g, wenn rehydriert) | 1 |
| Erdbeeren | 1 |
| Erdnussbutter mit Stücken | 1 |
| Erdnüsse | 1 |
| Erdnüsse, gestossen | 1 |
| Erdnüsse, mit dem Mörser zerstossen | 1 |
| Erdnüsse, zerstossen | 1 |
| Erdnussmus | 1 |
| Essig (schwarz) | 1 |
| Essig (schwarzer Asia) | 1 |
| Essig (Weiss oder Reis) | 1 |
| Essig oder Limettensaft | 1 |
| Essig, bzw. nach Geschmack | 1 |
| Essig, schwarzer | 1 |
| Essiggurke, fein gehackt | 1 |
| Essiggurke, sehr fein gehackt | 1 |
| Essiggurken, in kleinen Scheiben | 1 |
| etwas Ahornsirup (optional) | 1 |
| Etwas Bratbutter, zum Braten | 1 |
| etwas Butter | 1 |
| Etwas Butter, zum andünsten | 1 |
| etwas Chiliflocken | 1 |
| etwas frische Petersilie. Stile sehr fein gehakt, Blätter fein gehakt zum dekorieren | 1 |
| etwas frischer Oregano, falls vorhanden | 1 |
| Etwas geriebener Käse | 1 |
| etwas Kombu, zerbröselt | 1 |
| Etwas Kreuzkümmel | 1 |
| etwas Minze (optional) | 1 |
| Etwas Minze, grob gehackt | 1 |
| etwas Öl | 1 |
| Etwas Olivenöl | 1 |
| etwas Oregano | 1 |
| Etwas Paprikapulver | 1 |
| Etwas Parmesan | 1 |
| etwas Randenpulver | 1 |
| Etwas Rapsöl | 1 |
| Etwas Salz | 1 |
| etwas schwarzer Pfeffer | 1 |
| etwas Sesamsamen (optional) | 1 |
| Etwas Wasser | 1 |
| etwas Wasser oder Gemüsebrühe | 1 |
| Etwas Zitronenabrieb | 1 |
| Etwas Zitronenabrieb, optional | 1 |
| Farfalle | 1 |
| Feigen, in je 4 Stücke geschitten | 1 |
| Feigensenf | 1 |
| fein gehackte oder gemahlene Walnüsse (optional) | 1 |
| Fenchel | 1 |
| Fenchelknollen, in Scheiben oder kleiner geschnitten | 1 |
| Fenchelsamen, in Pfanne kurz geröstet | 1 |
| Fester Tofu | 1 |
| Festkochende Kartoffeln | 1 |
| Fetakäse | 1 |
| Fettfreier griechischer Joghurt | 1 |
| Fischsauce, vegetarisch | 1 |
| Fischsauce, vegetarische | 1 |
| Five Spice (Sternanis, Fenchelsamen, Szechuanpfeffer, Nelken, Zimt) | 1 |
| Fladenbrot | 1 |
| flüssiger Honig | 1 |
| Fried Mushrooms | 1 |
| Frisch gehackter Koriander | 1 |
| frische Basilikumblätter, grob zerrissen, plus einige zum Garnieren | 1 |
| frische Chili (Optional) | 1 |
| frische Chili, halbiert, entkernt in feine Ringe | 1 |
| frische Chilis | 1 |
| frische Chilis (bzw. je nach gewünschter Schärfe/Geschmack) | 1 |
| frische Chilis, fein gehackt | 1 |
| frische Eier | 1 |
| Frische Erdbeeren | 1 |
| frische grüne Bohnen, in groben Stücken | 1 |
| frische Hefe | 1 |
| Frische Petersilie oder Schnittlauch | 1 |
| Frische Petersilie, fein gehackt | 1 |
| frische Pilze, geschnitten | 1 |
| Frische rote Chilischoten | 1 |
| frische Salbeiblätter | 1 |
| frische Tomate | 1 |
| frische Tomaten, gehackt | 1 |
| frische Tomaten, püriert oder 1 kleine Büchse Pelati | 1 |
| frischer Basilkum (optional) | 1 |
| frischer Curry (nach Belieben) | 1 |
| frischer Dill | 1 |
| frischer Ingwer | 1 |
| frischer Knoblauchzehe, gepresst oder 1/4 Teelöffel Knoblauchpulver | 1 |
| frischer Salbei, fein gehackt, mitgedünstet | 1 |
| Frischer Schnittlauch oder Petersilie | 1 |
| frischer Starter | 1 |
| Frisches Basilikum | 1 |
| Frittieröl | 1 |
| Frühlingszwiebel (grüner Teil in feine Ringe) | 1 |
| Frühlingszwiebel in 2cm Stücke | 1 |
| Frühlingszwiebel, (in ca. 1 cm Stücke geschnitten) (optional) | 1 |
| Frühlingszwiebel, in ca. 5 cm Stücke | 1 |
| Frühlingszwiebel, in feine Ringe | 1 |
| Frühlingszwiebeln, (in ca. 1 cm Stücke geschnitten) (optional) | 1 |
| Füllung (Bolognese, Erbsen) | 1 |
| Fusili | 1 |
| Gefriergetrocknete Erdbeeren | 1 |
| gefrorene Erbsen | 1 |
| Gehackte Kräuter | 1 |
| gehackte Petersilie | 1 |
| Gehackte Petersilie | 1 |
| Gehacktes (Vegetarisches) | 1 |
| Gekochte Karotten | 1 |
| Gekochte, geschälte Kartoffeln | 1 |
| gelbe Paprika | 1 |
| Gelbe Paprika | 1 |
| gelbe Spitzpaprika, halbiert, in feine Streifen | 1 |
| gemahlene Kurkuma | 1 |
| gemahlene Muskatnuss | 1 |
| Gemahlener Kreuzkümmel | 1 |
| gemahlener schwarzer Pfeffer | 1 |
| Gemüsebrühe (2.5-faches Gewicht vom Reis) | 1 |
| Gemüsebrühe (separat erhitzen, mit 1 Teelöffel Salz > falls selbst gemacht) | 1 |
| Gemüsebrühe (starke Variante) | 1 |
| Gemüsebrühe (ungesalzen) | 1 |
| Gemüsebrühe, leichte | 1 |
| Gemüsebrühe, selbstgemachte | 1 |
| geräuchertes Paprika | 1 |
| geriebener Käse | 1 |
| Geriebener Käse | 1 |
| geriebener Käse (Bergkäse, Parmesan, Mozzarella etc.) | 1 |
| Geriebener Mozzarella | 1 |
| geröstete Erdnüsse | 1 |
| geröstete Pinienkerne | 1 |
| gesalzene geröstete Erdnusskerne, fein gehackt | 1 |
| getrocknete Chili, entkernt | 1 |
| getrocknete Chilis | 1 |
| getrocknete Chilis (Arbol), in Mixer zu Flocken verarbeitet | 1 |
| Getrocknete Feigen | 1 |
| getrocknete italienische Kräuter | 1 |
| getrocknete Pilze, fein gehackt | 1 |
| Getrocknete rote Chilischoten | 1 |
| getrocknete rote Chilischoten, grob gehackt (entkernt, wenn es weniger scharf sein soll) | 1 |
| getrocknete Shiitakepilze, eingeweicht, in kleine Würfel | 1 |
| getrocknete Shitake Pilze | 1 |
| Getrocknete Steinpilze (im Messbecher bis ca. Marke 200) | 1 |
| getrocknete Steinpilze, eingeweicht, Pilzwasser auffangen | 1 |
| getrocknete Steinpilze, in 400 ml heißem Wasser 20 Minuten eingeweicht | 1 |
| getrocknete Tomaten | 1 |
| Getrocknete Tomaten, sehr fein gehackt (optional) | 1 |
| getrockneter Oregano | 1 |
| Getrockneter Oregano | 1 |
| getrockneter Rosmarin | 1 |
| getrockneter Thymian | 1 |
| Gewürzgurkensauce | 1 |
| Gewürzmischung | 1 |
| Gochugaru (koreanische Chiliflocken) | 1 |
| Gochugaru (zerdrückte rote Chiliflocken) | 1 |
| Gorgonzola (oder mehr, je nach Geschmack) | 1 |
| Granatapfelmelasse, (falls keine Vorhanden geht auch Balsamico Creme) | 1 |
| Granatapfelsaft | 1 |
| große Auberginen, längs in je sechs 5 mm dicke Scheiben geschnitten | 1 |
| große Fleischtomaten | 1 |
| große Spinatblätter (kein Babyspinat), ohne Stile | 1 |
| große Zwiebel, gehackt | 1 |
| großer Blumenkohl mit intakten Blättern | 1 |
| Grüne Curry Paste vom Asia-Shop | 1 |
| grüne Kardamomkapseln | 1 |
| grüne Linsen, gekocht (ca. 200 g) | 1 |
| grüne Paprika | 1 |
| Grüne Spargeln | 1 |
| Grünes Pesto (fettreduziert) | 1 |
| Gruyère, gerieben | 1 |
| Gurke, sehr klein gewürfelt (optional) | 1 |
| Gurken, (Nostrano, entkernt und in grobe Stücke, oder 1 grosse normale Salatgurke) | 1 |
| Gurken, klein Gewürfelt | 1 |
| Gyros aus Soja | 1 |
| Hack (vegetarisch) | 1 |
| Hackfleisch | 1 |
| Haferflocken, optional | 1 |
| Hafermilch, heiss aufgekocht | 1 |
| Hafersahne | 1 |
| Hähnchen Geschnetzeltes | 1 |
| Hähnchenbrustfilet | 1 |
| halbe Handvoll Geröstete Cashewkerne | 1 |
| halbe Handvoll Geröstete Erdnüsse | 1 |
| Halbrahm | 1 |
| Harissa | 1 |
| Haselnüsse | 1 |
| Haselnüsse, gemahlen | 1 |
| heiße Gemüsebrühe | 1 |
| heißes Wasser | 1 |
| Heisses Wasser (im Messbecher bis zu Marke 400) | 1 |
| helle Sojasauce | 1 |
| Himbeeren | 1 |
| Honig oder Agavensirup oder Ahornsirup | 1 |
| Honigtomaten | 1 |
| Hörnli | 1 |
| Hühnerbrühe | 1 |
| Hummus | 1 |
| Ingwer, diagonale Streifen | 1 |
| Ingwer, fein gehackt, oder gerieben | 1 |
| Ingwer, gehackt | 1 |
| Ingwer, geschält und fein gehackt | 1 |
| Ingwer, sehr fein gehackt | 1 |
| Italienische Gewürze | 1 |
| Jackfruit Ribs (siehe Jackfruit Rezept) | 1 |
| Jackfruit, alternativ Artischockenherzen | 1 |
| Jalapeno, eingelegt | 1 |
| Jodiertes Speisesalz | 1 |
| Joe's Grill Buddy Gewürz | 1 |
| Joe's Pasta Buddy oder italienische Kräuter | 1 |
| Joes Pasta Buddy | 1 |
| Joes Tomaten Buddy Gewürz | 1 |
| Joes Wingman Buddy Gewürz | 1 |
| Joghurt oder Rahm | 1 |
| Kakao | 1 |
| Kakaopulver (100%) | 1 |
| Kaltes Risottoreis, vom Vortag oder 2 bis 3 Stunden abgekühlt | 1 |
| kaltes Wasser | 1 |
| Kapern, gehackt | 1 |
| Kapern, sehr fein gehackt | 1 |
| karamellisierte Zwiebeln, oder rohe | 1 |
| Kardamom | 1 |
| Kardamom (optional), in Pfanne kurz geröstet | 1 |
| Kardamom (schwarz) | 1 |
| Kardamom, zerstossen | 1 |
| Kardamom, zerstossen, kerne | 1 |
| Kardamomkapseln, (grüne, gemörsert) | 1 |
| Karotte, fein gewürfelt | 1 |
| Karotte, geschält und geviertelt | 1 |
| Karotte, in Streifen mit Schäler | 1 |
| Karotten, geschält | 1 |
| Karotten, halbiert, dann schräg geschnitten in grobe Stücke | 1 |
| Karotten, in feine Streifen geschnitten | 1 |
| Karotten, in Julienne geschnitten | 1 |
| Karotten, in kleine Würfel | 1 |
| Karotten, in kleinen Würfeln | 1 |
| Karotten, in Mundgerechten Stücken | 1 |
| Karotten, mit Sparschäler in Streifen | 1 |
| Karotten, sehr klein gewürfelt (optional) | 1 |
| Kartoffel-Gnocchi | 1 |
| Kartoffelgewürz | 1 |
| Kartoffeln (größer) | 1 |
| Kartoffeln geviertelt | 1 |
| Kartoffeln, (mehlig Kochend) | 1 |
| Kartoffeln, geschält und in 1 cm Würfel geschnitten | 1 |
| Kartoffeln, mehligkochend | 1 |
| Kartoffelstock | 1 |
| Käse (Gruyere oder ähnlich), fein gerieben | 1 |
| Kashmiri Chilipulver | 1 |
| Kichererbsen, 12 bis 24 Stunden eingeweicht, in Wasser mit einem Teelöffel Backpulver | 1 |
| Kichererbsen, abgetropft (ca. 240 g) | 1 |
| Kichererbsen, abgetropft und abgespült | 1 |
| Kichererbsen, abgetropft, gewaschen und getrocknet | 1 |
| Kidney-Bohnen | 1 |
| Kidneybohnen | 1 |
| Kidneybohnen, abgespühlt und abgetropft | 1 |
| Kidneybohnen, abgespült | 1 |
| Kimchi | 1 |
| Kirschtomaten, halbiert | 1 |
| Klebreis (Sushi-Reis oder Jasminreis) | 1 |
| kleine Gurken | 1 |
| Kleine Tomaten | 1 |
| Kloßteig | 1 |
| Knoblauch Mayonnaise | 1 |
| Knoblauch, feine Scheiben | 1 |
| Knoblauch, ganze, halbiert | 1 |
| Knoblauch, gequetscht | 1 |
| Knoblauchgewürz | 1 |
| Knoblauchgranulat | 1 |
| Knoblauchzehe fein gehackt | 1 |
| Knoblauchzehe pro Portion Spaghetti, sehr fein gehakt | 1 |
| Knoblauchzehe, fein gehackt und gequetscht | 1 |
| Knoblauchzehe, fein gerieben | 1 |
| Knoblauchzehe, gepresst | 1 |
| Knoblauchzehe, im ganzen, gequetscht | 1 |
| Knoblauchzehe, in feinen Scheiben | 1 |
| Knoblauchzehe, optional | 1 |
| Knoblauchzehe, sehr fein gehackt (nur nötig, falls keine Koriandersauce da ist) | 1 |
| Knoblauchzehe, zerdrückt | 1 |
| Knoblauchzehen fein gehackt, oder in Scheiben und fein geröstet | 1 |
| Knoblauchzehen in feine Scheiben | 1 |
| Knoblauchzehen in Scheiben geschnitten | 1 |
| Knoblauchzehen sehr fein gehakt | 1 |
| Knoblauchzehen, fein geschnitten | 1 |
| Knoblauchzehen, gehackt | 1 |
| Knoblauchzehen, gequetscht | 1 |
| Knoblauchzehen, halbiert, dann in feine Scheiben | 1 |
| Knoblauchzehen, in feine Scheiben | 1 |
| Knoblauchzehen, mit dem Messer zerdrückt | 1 |
| Knollensellerie, geröstet | 1 |
| Knollensellerie, gewürfelt, gebacken bei 180 Grad bis Goldbraun | 1 |
| Kochwein (Shaoxing) | 1 |
| Kohlrabi, in Julienne geschnitten | 1 |
| Kokosöl zum andünsten | 1 |
| Kokosraspeln | 1 |
| Kombu, germösert | 1 |
| Koriander (abgezupfte Blätter) | 1 |
| Koriander oder Petersilie | 1 |
| Koriander, Blätter abgezupft | 1 |
| Koriander, fein gehakt | 1 |
| Koriander, gemahlen | 1 |
| Koriander, gezupfte Blätter | 1 |
| Koriander, sehr fein gehackt | 1 |
| Koriandergrün, grob gehackt, plus mehr zum Servieren | 1 |
| Korianderpulver | 1 |
| Koriandersamen, in Pfanne kurz geröstet | 1 |
| Koriandersamen, zerstossen | 1 |
| Krachaiwurzeln, mit Messer sauber geschabt, in feine Streife geschnitten | 1 |
| Kräuterseitling | 1 |
| Kräuterseitlinge | 1 |
| Kreuzkümmel, fein gemalen | 1 |
| Kreuzkümmel, fein gemörsert | 1 |
| Kreuzkümmel, gemahlen | 1 |
| Kreuzkümmel, germörsert | 1 |
| Kreuzkümmel, geröstet | 1 |
| Kreuzkümmel, im Mörser zerstossen | 1 |
| Kreuzkümmel, mit dem Mörser fein zerstossen | 1 |
| Kreuzkümmel, zerstossen | 1 |
| Kreuzkümmelzpulver | 1 |
| Kritharaki Nudeln | 1 |
| Kritharaki-Nudeln | 1 |
| Kümmel | 1 |
| Kürbis gewürfelt | 1 |
| Kurkumapulver | 1 |
| Lasagneblatten | 1 |
| Lasagneblätter (etwa 14 Stück) | 1 |
| Lasagneblätter mit grossen Spinatblättern ersetzen | 1 |
| Lasagneplatten | 1 |
| Lauch in Ringe | 1 |
| Lauch, fein gehackt | 1 |
| Lauch, längs halbiert und dünn geschnitten | 1 |
| Leichter Mozzarella | 1 |
| libanesische Gurken, entkernt und gewürfelt | 1 |
| Lime-Mayonaise (Mayo, Limettensaft, Chilis) | 1 |
| Limette | 1 |
| Limette (saft) | 1 |
| Limetten | 1 |
| Limetten (Saft), nach Geschmack | 1 |
| Limetten (zum drüber träufeln) | 1 |
| Limetten- oder Zitronensaft | 1 |
| Limetten, abrieb | 1 |
| Linguini | 1 |
| Linsen | 1 |
| Liquid Smoke (eher weniger) | 1 |
| Lorbeerblatt (optional) | 1 |
| Lorberblätter (Optional) | 1 |
| Lupinenmehl | 1 |
| Macaroni (kurze Röhren) | 1 |
| Mais | 1 |
| mais aus der dose | 1 |
| Mais oder 1 Mais ganz in ca. 2 cm dicke Scheiben geschnitten | 1 |
| Maiskölbchen | 1 |
| Majoran | 1 |
| Mandelmus | 1 |
| Mandelmus oder Cashewmus | 1 |
| Mandeln, gemahlen | 1 |
| Mandelsplitter | 1 |
| Mango | 1 |
| Mangoldblätter | 1 |
| Mangoldblätter, blanchiert (alternativ Weinblätter oder Wirzblätter verwenden) | 1 |
| Mayonaise | 1 |
| Mayonnaise | 1 |
| Medjool Datteln | 1 |
| Meerettich | 1 |
| Meersalz ca. 1 Teelöffel bzw. nach Geschmack | 1 |
| Meersalz, (hilft zum Mörsern) | 1 |
| Mehl (Vollkorn-Roggenmehl) | 1 |
| Mehl zum Bestäuben des Gemüses (als Binder) | 1 |
| Mehl, zum benetzen der Pilze | 1 |
| mehlig kochende Kartoffeln | 1 |
| Mehlig Kochende Kartoffeln, geschält und in grobe Stücke | 1 |
| Merettich, bzw. nach Geschmack (optional) | 1 |
| Milch (oder bis die Konsistenz des Teigs dickflüssig ist) | 1 |
| Milch (zum Bestreichen) | 1 |
| Milch nach Wahl | 1 |
| Milch oder Rahm | 1 |
| Mineralwasser | 1 |
| Mini-Mozzarella | 1 |
| Minze (Blätter abgezupft) | 1 |
| Minze, gehackt | 1 |
| Minze, gezupfte Blätter | 1 |
| Miso, sind ca. 0,8 g Salz | 1 |
| Misopaste (optional) | 1 |
| Misopaste, sind ca. 3,2 g Salz) | 1 |
| Möhre | 1 |
| Möhren | 1 |
| Mozarella | 1 |
| Mozzarella-Streukäse | 1 |
| Mozzarella, gerieben | 1 |
| Mozzarella, in kleine Würfel | 1 |
| Mungobohnensprossen (in heissem Wasser 1 bis 2 Minuten) | 1 |
| Muskat (nach Geschmack) | 1 |
| Muskatnuss, frisch gerieben | 1 |
| Naturjoghurt | 1 |
| Naturtofu, extra fest | 1 |
| Nelken | 1 |
| Nelken, in Pfanne kurz geröstet | 1 |
| Neutrales Öl | 1 |
| Neutrales Öl zum Braten | 1 |
| Nori in Streifen Geschnitten | 1 |
| Nori-Blatt im Mixer- fein zerkleinern und davon 2 TL verwenden | 1 |
| Nori-Blätter | 1 |
| Nori, in Küchensieb | 1 |
| Noriblatt (optional) | 1 |
| Noriblatt, zerbröselt | 1 |
| Noriblätter, im Küchensieb | 1 |
| Nudeln | 1 |
| Öl (Oliven oder Sonneblumen), alternativ auch Butter | 1 |
| Öl zum frittieren/braten der Brokkoli | 1 |
| Öl, am besten Leinöl | 1 |
| Öl, zum anbraten | 1 |
| Oliven, grüne, in Ringe geschnitten | 1 |
| Olivenöl zum andünsten | 1 |
| Olivenöl, bzw. je nach Konsistenz | 1 |
| Olivenöl, bzw. nach Konsistenz | 1 |
| Olivenöl, nach Konsistenz | 1 |
| Olivenöl, plus mehr für die Form | 1 |
| Olivenöl, zum Braten | 1 |
| Olivenöl/Bratöl und/oder Bratbutter | 1 |
| Orangen (getrocknete) | 1 |
| Orangenabrieb | 1 |
| Orangenabrieb, frisch oder getrocknet | 1 |
| Orangenschale | 1 |
| Orangenschale, in feine Streifen | 1 |
| Oregano, getrocknet | 1 |
| Orzo (Kritharaki) | 1 |
| Orzo (Kritharaki) Nudeln | 1 |
| Orzo-Nudeln | 1 |
| Oystersauce | 1 |
| paar Chiliflocken | 1 |
| Palmzucker | 1 |
| Paniermehl, bzw. je nach Konsistenz | 1 |
| Panir (oder fester Tofu), geraspelt | 1 |
| Panko Paniermehl | 1 |
| Paprika (gelb oder rot) | 1 |
| Paprika (verschiedene Farben), entkernt und dünn geschnitten | 1 |
| Paprika Edelsüss | 1 |
| Paprika geräuchert | 1 |
| Paprika geräuchert, für etwas Raucharoma | 1 |
| Paprika Tomatenmark | 1 |
| Paprika, bzw. nach Geschmack | 1 |
| Paprika, Deckel abschneiden und fein hacken (in Mischung einarbeiten) | 1 |
| Paprika, geröstet und Geschält | 1 |
| Paprikagewürz | 1 |
| Paprikapaste | 1 |
| Paprikapulver, bzw. nach Geschmack | 1 |
| Paprikapulver, edelsüß | 1 |
| Paprikapulver, geräuchert | 1 |
| Paprikapulver, geräuchert (oder 1/3 Esslöffel Sumak) | 1 |
| Paprikas | 1 |
| Paprikaschoten | 1 |
| parmesan | 1 |
| Parmesan (optional, nach Geschmack) | 1 |
| Parmesan, bzw. nach Gechmack | 1 |
| Parmesan, gerieben | 1 |
| Parmesan, im Stück | 1 |
| Parmesankäse nach Geschmack | 1 |
| Pasta | 1 |
| Pasta nach Wahl | 1 |
| Pasta nach Wahl (z. B. Rigatoni, Fusilli oder Tagliatelle) | 1 |
| Pasta-Wasser | 1 |
| Pastinake, halbiert, dann schräg geschnitten in grobe Stücke | 1 |
| Pastinaken | 1 |
| Pecorino oder Parmesan | 1 |
| Pecorino oder Parmesan, zum Servieren | 1 |
| Pecorino Romano, gerieben | 1 |
| Pecorino, nach Geschmack | 1 |
| Pelati (aus der Dose, ca. 300g) | 1 |
| Pelati, 400g püriert | 1 |
| Pelati, püriert, entkernt | 1 |
| Peperoni | 1 |
| Peperoni (Optional) | 1 |
| Peperoni Grün fein gehackt | 1 |
| Peperoni, gewürfelt | 1 |
| Peperoni, optional | 1 |
| Pesto Rosso | 1 |
| Petersilie, Blätter fein gehackt, Stile im Bündel | 1 |
| Petersilie, gehackt | 1 |
| Petersilie, grob gehackt | 1 |
| Petersilie, Stängel, fein gehackt, Blätter fein gehackt | 1 |
| Petersilienblätter, fein gehackt, plus 1 TL zum Servieren | 1 |
| Pfeffer (grün oder schwarz) ein Teil mit dem Mörser zerstossen | 1 |
| Pfeffer (optional) | 1 |
| Pfeffer aus der Mühle | 1 |
| Pfeffer, ein paar Umdrehungen | 1 |
| Pfeffer, eine Prise | 1 |
| Pfeffer, grosse | 1 |
| Pfeffer, zum Abschmecken | 1 |
| Pfeffer(Muskat) | 1 |
| Pfefferkörner | 1 |
| Pfefferkörner (optional) | 1 |
| Pfefferminze, fein gehackt | 1 |
| Pfefffer | 1 |
| Pfirsich, in Scheiben geschnitten | 1 |
| Pflanzenmilch | 1 |
| Pflanzenöl | 1 |
| Pflanzliche Sahne oder Kokosmilch | 1 |
| Pickeled Karotten | 1 |
| Pilze, ca. 4 Minuten anbraten | 1 |
| Pilze, eingeweicht | 1 |
| Pilze, fein gehackt | 1 |
| Pilze, fein gehackt, 15 Minuten im Ofen bei 180 °C geröstet | 1 |
| Pilze, fein gehackt, angedünstet bis Goldbraun | 1 |
| Pilze, in Scheiben geschnitten | 1 |
| Pilze, in Scheiben scharf angebraten | 1 |
| Pilzemix | 1 |
| Pilzpulver | 1 |
| Pinienkerne, geröstet | 1 |
| Pinienkerne, grob gehackt (optional) | 1 |
| Pinienkerne, optional | 1 |
| Pistazien | 1 |
| Pistazien, gemörsert | 1 |
| Pistazien, geröstet | 1 |
| Pistazien, optional | 1 |
| Pitataschen | 1 |
| Planted Chicken, anbraten, mitkochen | 1 |
| Polenta | 1 |
| Portwein, optional | 1 |
| Pulled Mushrooms | 1 |
| Putenfleisch | 1 |
| Quinoa | 1 |
| Raclettekäse | 1 |
| Rahm (optional) | 1 |
| Rahm (Vollrahm) | 1 |
| Rahmen-Ei | 1 |
| Ramen Nudeln, selbstgemachte aus dem Gefrierfach, oder gekaufte frische vom Ramenshop | 1 |
| Ramen-Ei | 1 |
| Ramennudeln | 1 |
| Räuchertofu oder normaler fester Tofu, in kleine Würfel | 1 |
| Rayu | 1 |
| rehydriertes Erbsenprotein-Hack (ca. 50 g trocken) | 1 |
| Reife Bananen | 1 |
| Reis (150 g pro Person) | 1 |
| Reis (Bomba Aroz) | 1 |
| Reis (ungekocht, gewaschen) | 1 |
| Reis oder Getreide nach Wahl | 1 |
| Reisessig oder weißer Essig | 1 |
| Reisessig, (etwa.) | 1 |
| Reisnudeln | 1 |
| Reisnudeln (gekocht) | 1 |
| Reisnudeln (Orzo/Risoni) | 1 |
| Reisnudeln, dünne | 1 |
| Rettich, in feine Streifen geschnitten | 1 |
| Rettich, Pickeled | 1 |
| Ricotta | 1 |
| Ricotta, 100 g | 1 |
| Rigatoni, oder ähnliche Pasta, wie Penne | 1 |
| Roggen Vollkornmehl, Bio | 1 |
| Roggen-Vollkornmehl + 100 g helles Dinkelmehl Hell + 300 g Weissmehl (Bio) | 1 |
| Roggenmehl, Typ 997 | 1 |
| Röstzwiebeln | 1 |
| Röstzwiebeln, grob zerkrümelt | 1 |
| Röstzwiebeln, zum drüberstreuen | 1 |
| rote Bete Pulver | 1 |
| rote Chilischoten, fein gehackt | 1 |
| rote Linsen | 1 |
| rote Linsen, gewaschen | 1 |
| rote Paprika | 1 |
| rote Paprika, in mittel grosse Stücke | 1 |
| rote Peperoni, in groben Stücken | 1 |
| rote Zwiebel | 1 |
| Rote Zwiebel , fein gehackt | 1 |
| rote Zwiebel, gewürfelt | 1 |
| rote Zwiebel, halbiert, dann in feine Scheiben/Ringe | 1 |
| rote Zwiebel, halbiert, und in ringe | 1 |
| rote Zwiebel, in 1 cm dicke Scheiben geschnitten | 1 |
| Rote Zwiebel, in feine Ringe geschnitten | 1 |
| rote Zwiebel, in feine Ringe, 15 Minuten in Eiswasser | 1 |
| rote Zwiebel, in groben Stücken | 1 |
| rote Zwiebel, in Scheiben | 1 |
| rote Zwiebeln | 1 |
| Rote Zwiebeln | 1 |
| Rote Zwiebeln (eingelegt, siehe Rezept "Pickeled Anything" ) | 1 |
| Rote Zwiebeln (eingelegte) | 1 |
| Rote Zwiebeln in halben Ringen | 1 |
| Rote Zwiebeln, fein gehackt | 1 |
| Rote-Bete-Saft | 1 |
| Rotkabis, halbiert, in grobe Stücke geschnitten | 1 |
| Rotkabis, in feine Streifen geschnitten | 1 |
| Rotkohl | 1 |
| Rotkohl (eingelegt, siehe Rezept "Pickeled Anything" ) | 1 |
| Rotkohl, in grosse Schnitze | 1 |
| Rotwein | 1 |
| Rotwein, oder Weisser | 1 |
| Rotwein, oder Weisswein | 1 |
| Rum | 1 |
| Saaten (Sonnenblumenkerne, Sesam, Kürbiskerne, Haferflocken, etc.) | 1 |
| Saft von ½ Zitrone | 1 |
| Sahne, lauwarm | 1 |
| Sake, zum ablöschen | 1 |
| Salatblatt | 1 |
| Salbeizweige, Blätter | 1 |
| Salz (3 bis 4 grosse Prisen) | 1 |
| Salz, eine Prise | 1 |
| Salz, zum Abschmecken | 1 |
| Sambal Olek | 1 |
| Sauce Hollondaise | 1 |
| Sauerteigstarter | 1 |
| Schalotte, fein gehackt | 1 |
| Schalotte, oder Zwiebel, klein | 1 |
| Schalotten, geschält und fein gewürfelt (250 g) | 1 |
| Schalotten, geschält und halbiert | 1 |
| Schalotten, halbiert | 1 |
| Schalotten, halbiert, kurz gerostet | 1 |
| Scharfe Sauce | 1 |
| Scharfe Soße nach Wahl | 1 |
| scharfer Senf | 1 |
| scharfer Senf, bzw. nach Geschmack | 1 |
| scharfes Mango-Pickle, grob gehackt, plus mehr zum Servieren | 1 |
| Schlagsahne | 1 |
| Schlangenbohnen, in Stücke von ca. 4 cm | 1 |
| Schmelzkäse, Scheiben | 1 |
| Schokoladenstückchen | 1 |
| schwarze Bohnen, abgetropft (ca. 240 g), grob gehackt, 8 Minuten im Ofen bei 180 °C geröstet | 1 |
| schwarze Linsen, gekocht | 1 |
| schwarze Senfsamen | 1 |
| schwarzer Pfeffer, bzw. nach Geschmack | 1 |
| Schwarzer Pfeffer, gemörsert | 1 |
| Schwarzkümmel | 1 |
| Schwarztee, für etwas "Bitterkeit) | 1 |
| sehr fein gehakter Knoblauch (optional) | 1 |
| sehr reife Bananen | 1 |
| Selbstaufgehendes Mehl | 1 |
| Sellerie, fein gehackt | 1 |
| Sellerie, fein gewürfelt | 1 |
| Selleriestangen | 1 |
| Senf, optional | 1 |
| Senfkörner | 1 |
| Senfkörner dunkel | 1 |
| Sesam, geröstet | 1 |
| Sesamöl (optional) | 1 |
| Sesamöl oder Öl nach Wahl | 1 |
| Sesamsamen, dunkle und helle | 1 |
| Sesamsamen, geröstet und gemörsert | 1 |
| Sesamsamen, zum Servieren | 1 |
| Shaoxing-Wein | 1 |
| Shaoxinwein, optional | 1 |
| Shiitake 5 g, für Dashi | 1 |
| Shiitake, für Dashi | 1 |
| Shiitakepilze, von den Stielen befreit, die Pilzköpfe grob gehackt | 1 |
| Shitake | 1 |
| Sichuan Pfeffer, in Mörser zerstossen | 1 |
| Silberzwiebeln, in keinen Scheiben | 1 |
| Soja Cuisine light | 1 |
| Sojagranulat | 1 |
| Sojahack, eingeweicht | 1 |
| Sojahack, eingeweicht und abgetropft | 1 |
| Sojajoghurt | 1 |
| Sojasahne | 1 |
| Sojasauce (helle) | 1 |
| Sojasauce (oder Balsamico oder Worcestershire Sauce) | 1 |
| Sojasauce, auf den Tisch stellen, nach Geschmack | 1 |
| Sojasauce, sind ca. 1 g Salz) | 1 |
| Sojasauce, sind ca. 3 g Salz | 1 |
| Sojasoße (japanische Art) | 1 |
| Spaghetti (oder Spaghettoni) | 1 |
| Spaghettoni (140 pro Person) | 1 |
| Spargel, (grüne, in sehr dünne Scheiben geschnitten) | 1 |
| Spargeln (weisse) | 1 |
| Spargeln, ca. 4 Minuten anbraten | 1 |
| Spargeln, weiss, geschält, in kleine Stücke geschnitten. | 1 |
| Spargeln, zusammen mit Brotkrümmeln geröstet | 1 |
| Spätzle | 1 |
| Spätzlimehl | 1 |
| Speiseöl | 1 |
| Speisestärke (Maismehl) | 1 |
| Spitzpaprika oder Peperoni, sehr fein gehackt (optional) | 1 |
| Sriracha oder scharfe Soße | 1 |
| Sriracha, auf den Tisch stellen, nach Geschmack | 1 |
| Stängel der Koriander (optional) | 1 |
| Stangensellerie | 1 |
| stärke in Wasser aufgelöst | 1 |
| Stärke, in Wasser augelöst | 1 |
| Starter, frischer | 1 |
| Steinpilze, getrocknet | 1 |
| Steinpilze, Stile gewürfelt, Kappe in Scheiben | 1 |
| Sternanis, in Pfanne kurz geröstet | 1 |
| stückige Tomaten | 1 |
| Sumach | 1 |
| Sushi-Reis (roh) | 1 |
| Sushireis | 1 |
| Süßkartoffel (gedämpft, nach dem Kochen gewogen) | 1 |
| Süsskartoffeln, grob, in grosse Würfel, am besten mit Schale | 1 |
| Süsskartoffeln, in Mundgerechte Stücke | 1 |
| Szechuan Pfeffer, , gemörsert | 1 |
| Szechuan Pfeffer, im Mörser zerstossen | 1 |
| Szechuan pfeffer, optional | 1 |
| Tabasco | 1 |
| Tabasco, bzw. nach Geschmack | 1 |
| Tahin | 1 |
| Tamarind | 1 |
| Tamarind-Paste aufgelöst 60 ml Wasser | 1 |
| Tapiokastärke | 1 |
| Teelöffel Zwiebelpulver | 1 |
| Teleggio | 1 |
| Tenmenjan, optional | 1 |
| Teriyaki Sauce | 1 |
| Teriyakisauce | 1 |
| Thymian, getrocknet | 1 |
| Thymian, idealerweise frischen, ansonsten etwas getrockneten | 1 |
| Thymian, nach Geschmack | 1 |
| TK-Spinat | 1 |
| Toast oder Saugerteigbrot, mit Olivenöl bestrichen und geröstet | 1 |
| Tofu (seiden-fest oder fest) | 1 |
| Tofu (Seidentofu fest oder fester Tofu) | 1 |
| Tofu (seidig-fest) | 1 |
| Tofu in kleinen Würfeln (zu vor ca. 30 Minuten gepresst und in Salzwasser eingelegt) | 1 |
| Tofu oder Planted Chicken | 1 |
| Tofu-Block, mariniert und gebacken | 1 |
| Tofu, (gewürfelt, Wasser abgetupft) | 1 |
| Tofu, gehackt und gebraten | 1 |
| Tofu, geröstet | 1 |
| Tofu, mariniert und geröstet | 1 |
| Tofu, mit der Hand zerbröselt | 1 |
| Tomaten (alternativ 1 Tomate aus der Dose oder etwas Tomatenkonzentrat) | 1 |
| Tomaten (gerieben oder fein gehackt), oder eine halbe Büchse Tomaten | 1 |
| Tomaten (was es grad Regionales gibt) | 1 |
| Tomaten fein gehackt | 1 |
| Tomaten-Gewürzmischung | 1 |
| Tomaten, entkernt und sehr klein gewürfelt | 1 |
| Tomaten, fein gehackt | 1 |
| Tomaten, gehäutet und entkernt und mit Käsereibe gerieben | 1 |
| Tomaten, geröstet | 1 |
| Tomaten, halbiert, entkernt | 1 |
| Tomaten, in dünne Scheibe, leicht gesalzen | 1 |
| Tomaten, optional püriert | 1 |
| Tomaten, verschieden Sorten | 1 |
| Tomaten, verschiedene | 1 |
| Tomatenflocken | 1 |
| Tomatenpassata | 1 |
| Tomatensauce | 1 |
| Tonkatsu-Sauce (siehe separates Rezept) | 1 |
| Tortilla Wrap | 1 |
| Trockenhefe (1 Päckchen) | 1 |
| Udon-Nudeln | 1 |
| Urkornmehl | 1 |
| Vanillepulver | 1 |
| Vegane Mayonnaise | 1 |
| Veganer Naturjoghurt | 1 |
| Veganes Hackfleisch | 1 |
| Vegetarische Bolognese oder Vegetarisches Pilzragout | 1 |
| Vegetarische Hackbällchen-Masse (siehe separates Rezept) | 1 |
| vegetarischer Hack (alternativ: Sojahack, Tofu, Planted Chicken, Bulgur, Linsen... ) | 1 |
| Vegi Mostbröckli | 1 |
| Vegi Salami | 1 |
| Vegi Speck | 1 |
| Vodka | 1 |
| Vollkorn-Wrap | 1 |
| Vollkornnudeln | 1 |
| Vollmilch (oder 125 ml Halbrahm und 125 ml Milch) | 1 |
| Vollmilch, lauwarm | 1 |
| Wachholderbeeren | 1 |
| Wacholderbeeren (Optional) | 1 |
| Walnüsse, fein gemahlen | 1 |
| Walnüsse, geröstet | 1 |
| Warmes Wasser | 1 |
| Wasser (aufgefangenes Wasser, der eingeweichten Pilze) | 1 |
| Wasser (bzw. ein wenig mehr, je nach Konsistenz) | 1 |
| Wasser (lauwarm) | 1 |
| Wasser mit Zimmertemperatur | 1 |
| Wasser oder Gemüsebrühe | 1 |
| Wasser, aufgefangenes Pilzwasser | 1 |
| Wasser, falls zu Dickflüssig | 1 |
| Wasser, heiss, aber nicht Kochend | 1 |
| Wasser, je nach Konsistenz | 1 |
| Wasser, kochend | 1 |
| Wasser, nach belieben | 1 |
| Wasser, nach gewünschter Konsistenz | 1 |
| Wasser, zum benetzen/waschen der Hände | 1 |
| Wassermelone | 1 |
| weiche Butter | 1 |
| Weiche Tacos, gekauft oder siehe separates Rezept | 1 |
| Weicher Seiden-Tofu | 1 |
| Weichkochende Kartoffel, schälen und in Würfel schneiden | 1 |
| weisse Bohnen | 1 |
| Weiße Bohnen | 1 |
| Weiße Bohnen (gut abgespült) | 1 |
| Weisse Bohnen eingeweicht und aufgekocht | 1 |
| Weißes Dinkelmehl oder Weizenmehl | 1 |
| Weissmehl (Dinkel oder Weizen) | 1 |
| Weissmehl (Type 550) | 1 |
| Weissmehl, Weizen oder Dinkel | 1 |
| Weisswein | 1 |
| Weisswein (Menge nach belieben) | 1 |
| Weisswein Essig | 1 |
| Weisswein, Gemüsebrühe oder Wasser | 1 |
| Weisweinessig | 1 |
| Weitere Zutaten für den Boden | 1 |
| Weizenmehl | 1 |
| Weizenmehl (Type 405) | 1 |
| Wenig Lauch, sehr fein gehackt (optional) | 1 |
| Wildpilze, getrocknete | 1 |
| Wirsing | 1 |
| Worcestershire | 1 |
| Worcestershire Sauce (optional) | 1 |
| Worcestershire-Sauce, bzw. nach Geschmack | 1 |
| Worshestershire | 1 |
| Wrap | 1 |
| Wraps | 1 |
| Würstchen | 1 |
| Xanthan | 1 |
| Xanthan (optional) | 1 |
| Zasai, fein gehakt, alternativ: Mix aus Knoblauch, Frühlingszwiebeln und Ingwer | 1 |
| Zimtstange, in Pfanne kurz geröstet | 1 |
| Zimtstange, zerstossen/gepulvert | 1 |
| Zimtstangen | 1 |
| Zitrone, abrieb | 1 |
| Zitrone, den Saft | 1 |
| Zitrone, Haut abgerieben, Saft aufgefangen | 1 |
| Zitrone, in Spalten geschnitten, zum Servieren | 1 |
| Zitrone,. Saft | 1 |
| Zitronen (saft) | 1 |
| Zitronen- oder Apfelessig (ca. 5–10 ml) | 1 |
| Zitronen, abrieb | 1 |
| Zitronen, die Schale | 1 |
| Zitronen, in Scheiben | 1 |
| Zitronen, Saft | 1 |
| Zitronenabrieb | 1 |
| Zitronenabrieb oder Orangenabrieb | 1 |
| Zitronensaft, bzw. nach Geschmack | 1 |
| Zitronenscheiben, pro Portion | 1 |
| Zitronesaft, nach Geschmack | 1 |
| Zucchetti, scharf angebraten in etwas Butter, leicht gesalzen, mit Thymian | 1 |
| Zucchini (ca. 4-5 Minuten mitkochen) | 1 |
| Zucchini, ausgehölt, Inhalt fein hacken und in Mischung einarbeiten | 1 |
| Zucchini, halbiert, in grobe Stücke | 1 |
| Zucchini, in ½ cm dicke Scheiben geschnitten | 1 |
| Zucchini, in ca. 0.5 cm dicken Scheiben | 1 |
| Zucchini, in dünne Scheiben, kurz angebraten | 1 |
| Zucchini, in Mundgerchte Streifen | 1 |
| Zucchiniblüten, auseinander nehmen, zur Seite stellen, den Kern entsorgen | 1 |
| Zucker, bzw. nach Geschmack, falls kein Portwein | 1 |
| Zucker, in Pfanne karemalisiert | 1 |
| Zuckererbse | 1 |
| Zutaten für die Karamellschicht | 1 |
| Zwiebel (gerieben, oder gemixt) | 1 |
| Zwiebel (in Ringe geschnitten) | 1 |
| Zwiebel fein gehackt | 1 |
| Zwiebel fein gewürfelt | 1 |
| Zwiebel Rot, fein gewürfelt | 1 |
| Zwiebel, dünn geschnitten | 1 |
| Zwiebel, fein gehackt, kurz angedünstet | 1 |
| Zwiebel, fein gewürfelt | 1 |
| Zwiebel, geschält und geviertelt | 1 |
| Zwiebel, grob gehackt | 1 |
| Zwiebel, grosse, fein gehackt | 1 |
| Zwiebel, in Scheiben | 1 |
| Zwiebel, in Viertel schneiden | 1 |
| Zwiebel, sehr fein gehackt | 1 |
| Zwiebeln in grobe Würfel | 1 |
| Zwiebeln in Streifen | 1 |
| Zwiebeln Rot oder Weiss, fein gewürfelt | 1 |
| Zwiebeln sehr fein gewürfelt, oder gemixt | 1 |
| Zwiebeln, dünn geschnitten | 1 |
| Zwiebeln, fein geschnitten | 1 |
| Zwiebeln, fein gewürfelt | 1 |
| Zwiebeln, in Ringe geschnitten | 1 |
| Zwiebeln/Frühlingszwiebeln, fein gehackt | 1 |

</details>
