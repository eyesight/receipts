# Einheiten-Normalisierung – 2026-12-06

Modus: **WRITE**  
Skript: `apps/web/src/scripts/admin/normalize-units.ts`  
Einheiten: `apps/web/src/lib/recipe-units.ts`

## Zusammenfassung

| | Anzahl |
|---|---:|
| Rezepte | 221 |
| Zutaten | 2904 |
| Zutaten geändert | 818 |
| Dateien geändert | 155 |
| · Synonym | 511 |
| · Menge/Einheit aus Name | 125 |
| · Bruch aus Rohtext | 103 |
| · Aufzählungsstrich entfernt | 79 |
| · Zutat als Einheit | 34 |
| · Adjektiv als Einheit | 34 |
| · Grösse als Einheit | 31 |
| · Mengenbereich | 30 |
| · Menge aus Einheit (Bereich) | 8 |
| · Leere Einheit entfernt | 5 |
| · Menge aus Einheit | 4 |
| · Leere Menge entfernt | 2 |
| Review: nicht eindeutig | 30 |
| Hinweis: Menge ≥ 10 ohne Einheit | 19 |
| Zutatennamen (verschieden) | 1383 |
| Namensgruppen mit Varianten | 208 |

## Einheiten vorher / nachher

| Einheit | vorher | nachher | kanonisch |
|---|---:|---:|:---:|
| (keine) | 1124 | 1127 | ✓ |
| g | 527 | 576 | ✓ |
| TL | 96 | 375 | ✓ |
| EL | 149 | 338 | ✓ |
| ml | 107 | 116 | ✓ |
| Prise | 78 | 114 | ✓ |
| dl | 36 | 40 | ✓ |
| Bund | 10 | 33 | ✓ |
| Handvoll | 26 | 28 | ✓ |
| Dose | 8 | 25 | ✓ |
| Schuss | 21 | 24 | ✓ |
| Stück | 9 | 12 | ✓ |
| Block | 8 | 10 | ✓ |
| cm | 6 | 10 | ✓ |
| l | 6 | 10 | ✓ |
| Zweig | 3 | 10 | ✓ |
| Zehe | 1 | 10 | ✓ |
| kg | 6 | 9 | ✓ |
| Packung | 0 | 7 | ✓ |
| Scheibe | 0 | 4 | ✓ |
| Spritzer | 3 | 3 | ✗ |
| Stangen | 2 | 2 | ✗ |
| Stange | 2 | 2 | ✗ |
| Messerspitze | 2 | 2 | ✗ |
| Tassen | 2 | 2 | ✗ |
| bis | 31 | 1 | ✗ |
| Schale | 1 | 1 | ✗ |
| Kopf | 1 | 1 | ✗ |
| Tafeln | 1 | 1 | ✗ |
| Tasse | 1 | 1 | ✗ |
| sehr | 1 | 1 | ✗ |
| Blatt | 1 | 1 | ✗ |
| Würfel | 1 | 1 | ✗ |
| Stängel | 1 | 1 | ✗ |
| Blätter | 1 | 1 | ✗ |
| Kapslen | 1 | 1 | ✗ |
| Büschel | 1 | 1 | ✗ |
| Schnitz | 1 | 1 | ✗ |
| paar | 1 | 1 | ✗ |
| Pfeffer | 1 | 1 | ✗ |
| Teelöffel | 248 | 0 | ✗ |
| Esslöffel | 165 | 0 | ✗ |
| Prisen | 25 | 0 | ✗ |
| Bündel | 19 | 0 | ✗ |
| grosse | 15 | 0 | ✗ |
| rote | 13 | 0 | ✗ |
| kleine | 11 | 0 | ✗ |
| Büchse | 10 | 0 | ✗ |
| frische | 8 | 0 | ✗ |
| Zehen | 7 | 0 | ✗ |
| Zweige | 6 | 0 | ✗ |
| Dosen | 5 | 0 | ✗ |
| "" | 5 | 0 | ✗ |
| Pack | 4 | 0 | ✗ |
| Brokkoli | 4 | 0 | ✗ |
| getrocknete | 4 | 0 | ✗ |
| Zwiebel | 4 | 0 | ✗ |
| Knoblauchzehen | 3 | 0 | ✗ |
| Peperoni | 3 | 0 | ✗ |
| Scheiben | 3 | 0 | ✗ |
| 2-3 TL | 2 | 0 | ✗ |
| 1-1,5 EL | 2 | 0 | ✗ |
| Chili | 2 | 0 | ✗ |
| frischer | 2 | 0 | ✗ |
| Pck. | 2 | 0 | ✗ |
| Brauner | 2 | 0 | ✗ |
| Knoblauchzehe | 2 | 0 | ✗ |
| Tomaten | 2 | 0 | ✗ |
| Stk | 2 | 0 | ✗ |
| schuss | 2 | 0 | ✗ |
| grosser | 2 | 0 | ✗ |
| esslöffel | 2 | 0 | ✗ |
| eine Handvoll | 2 | 0 | ✗ |
| Paprika | 1 | 0 | ✗ |
| 2-4 Zehen | 1 | 0 | ✗ |
| 1 Stück | 1 | 0 | ✗ |
| 2-3 EL | 1 | 0 | ✗ |
| 1 Prise | 1 | 0 | ✗ |
| Chilis | 1 | 0 | ✗ |
| mittelere | 1 | 0 | ✗ |
| Wacholderbeeren | 1 | 0 | ✗ |
| Teellöffel | 1 | 0 | ✗ |
| Teeölöffel | 1 | 0 | ✗ |
| Blöcke | 1 | 0 | ✗ |
| libanesische | 1 | 0 | ✗ |
| Zitronen | 1 | 0 | ✗ |
| blöcke | 1 | 0 | ✗ |
| Spargeln | 1 | 0 | ✗ |
| Kg | 1 | 0 | ✗ |
| 1-2 TL | 1 | 0 | ✗ |
| 2-3 Zehen | 1 | 0 | ✗ |
| Spitzpaprika | 1 | 0 | ✗ |
| Limette | 1 | 0 | ✗ |
| Esslöffeö | 1 | 0 | ✗ |
| Teelöfffel | 1 | 0 | ✗ |
| Pelati | 1 | 0 | ✗ |
| Liter | 1 | 0 | ✗ |
| Grüne | 1 | 0 | ✗ |
| gelbe | 1 | 0 | ✗ |
| Blumenkohl | 1 | 0 | ✗ |
| Büchsen | 1 | 0 | ✗ |
| Zwiebeln | 1 | 0 | ✗ |
| Eigelb | 1 | 0 | ✗ |
| kleiner | 1 | 0 | ✗ |
| Rote | 1 | 0 | ✗ |
| Kartoffeln | 1 | 0 | ✗ |
| L | 1 | 0 | ✗ |
| grüne | 1 | 0 | ✗ |
| mittlere | 1 | 0 | ✗ |
| Tofu | 1 | 0 | ✗ |
| Lorberblätter | 1 | 0 | ✗ |
| Päckchen | 1 | 0 | ✗ |

## Review-Liste (nicht geändert)

Diese Einträge sind nicht eindeutig und wurden **nicht** angefasst. Rohtext = Original-Zeile aus dem Import (note).

### Nicht-kanonische Einheit „…“ (22)

| Rezept | Zutat (amount unit name) | Rohtext | Grund | Vorschlag |
|---|---|---|---|---|
| [5-minuten-scharfer-sesam-tofu.md](../apps/web/src/content/recipes/5-minuten-scharfer-sesam-tofu.md) | – **Spritzer** Kaltes Wasser _(zum Verdünnen der Sauce)_ | – | Nicht-kanonische Einheit „Spritzer“ | „Schuss“ |
| [anglesey-eggs.md](../apps/web/src/content/recipes/anglesey-eggs.md) | 2 **Stangen** Lauch | – | Nicht-kanonische Einheit „Stangen“ | neue Einheit „Stange“ oder „Stück“ |
| [arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md](../apps/web/src/content/recipes/arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md) | 1 **Schale** Wasser, zum benetzen/waschen der Hände _(1 Schale Wasser, zum benetzen/waschen der Hände)_ | 1 Schale Wasser, zum benetzen/waschen der Hände | Nicht-kanonische Einheit „Schale“ | „Stück“ oder entfernen (Hilfsmittel, keine Zutat) |
| [blumenkohlsalat-mit-kichererbsen.md](../apps/web/src/content/recipes/blumenkohlsalat-mit-kichererbsen.md) | 1 **Kopf** Blumenkohl, in Röschen geschnitten _(1 Kopf Blumenkohl, in Röschen geschnitten)_ | 1 Kopf Blumenkohl, in Röschen geschnitten | Nicht-kanonische Einheit „Kopf“ | „Stück“ |
| [chili-sin-carne.md](../apps/web/src/content/recipes/chili-sin-carne.md) | 2 **Tafeln** dunkle Schokolade _(2 Tafeln dunkle Schokolade)_ | 2 Tafeln dunkle Schokolade | Nicht-kanonische Einheit „Tafeln“ | „Stück“ oder in g umrechnen |
| [ein-pfannen-kung-pao-tofu.md](../apps/web/src/content/recipes/ein-pfannen-kung-pao-tofu.md) | 0.5 **Tasse** Paprika _(gehackt, oder Gemüse nach Wahl)_ | – | Nicht-kanonische Einheit „Tasse“ | neue Einheit „Tasse“ oder in ml umrechnen (≈ 250 ml) |
| [gedunstete-pilze-in-weisswein-sauce-inspiriert-von-moules-frites.md](../apps/web/src/content/recipes/gedunstete-pilze-in-weisswein-sauce-inspiriert-von-moules-frites.md) | 1 **Stange** Sellerie, fein gehackt _(1 Stange Sellerie, fein gehackt)_ | 1 Stange Sellerie, fein gehackt | Nicht-kanonische Einheit „Stange“ | neue Einheit „Stange“ oder „Stück“ |
| [gedunstete-pilze-in-weisswein-sauce-inspiriert-von-moules-frites.md](../apps/web/src/content/recipes/gedunstete-pilze-in-weisswein-sauce-inspiriert-von-moules-frites.md) | 1 **Blatt** Nori, in Küchensieb _(1 Blatt Nori, in Küchensieb)_ | 1 Blatt Nori, in Küchensieb | Nicht-kanonische Einheit „Blatt“ | neue Einheit „Blatt“ oder „Stück“ |
| [homemade-ketchup.md](../apps/web/src/content/recipes/homemade-ketchup.md) | 1 **Messerspitze** Zimt _(1 Messerspitze Zimt)_ | 1 Messerspitze Zimt | Nicht-kanonische Einheit „Messerspitze“ | neue Einheit „Messerspitze“ oder „Prise“ |
| [homemade-ketchup.md](../apps/web/src/content/recipes/homemade-ketchup.md) | 1 **Messerspitze** Chilipulver _(1 Messerspitze Chilipulver)_ | 1 Messerspitze Chilipulver | Nicht-kanonische Einheit „Messerspitze“ | neue Einheit „Messerspitze“ oder „Prise“ |
| [kaese-broetchen-wie-vom-baecker-mit-eingeschmuggelter-karottenpower.md](../apps/web/src/content/recipes/kaese-broetchen-wie-vom-baecker-mit-eingeschmuggelter-karottenpower.md) | 0.5 **Würfel** frische Hefe _(oder 1 Päckchen Trockenhefe)_ | – | Nicht-kanonische Einheit „Würfel“ | „Stück“ (Hefewürfel = 42 g) |
| [kisir.md](../apps/web/src/content/recipes/kisir.md) | 3.5 **Stängel** Minze _(3.5 Stängel Minze)_ | 3.5 Stängel Minze | Nicht-kanonische Einheit „Stängel“ | „Zweig“ |
| [knutschi-bolognese-auflauf.md](../apps/web/src/content/recipes/knutschi-bolognese-auflauf.md) | 3 **Stangen** Stangensellerie | – | Nicht-kanonische Einheit „Stangen“ | neue Einheit „Stange“ oder „Stück“ |
| [orangen-sesam-tofu.md](../apps/web/src/content/recipes/orangen-sesam-tofu.md) | – **Spritzer** Sesamöl | – | Nicht-kanonische Einheit „Spritzer“ | „Schuss“ |
| [pesto-rustico.md](../apps/web/src/content/recipes/pesto-rustico.md) | 8 **Blätter** Basilikum _(8 Blätter Basilikum)_ | 8 Blätter Basilikum | Nicht-kanonische Einheit „Blätter“ | neue Einheit „Blatt“ oder „Stück“ |
| [rayu-chiliol.md](../apps/web/src/content/recipes/rayu-chiliol.md) | 2 **Kapslen** Kardamom (schwarz) _(2 Kapslen Kardamom (schwarz))_ | 2 Kapslen Kardamom (schwarz) | Nicht-kanonische Einheit „Kapslen“ | „Stück“ (Tippfehler „Kapseln“) |
| [rayu-chiliol.md](../apps/web/src/content/recipes/rayu-chiliol.md) | 1 **Stange** Zimt _(1 Stange Zimt)_ | 1 Stange Zimt | Nicht-kanonische Einheit „Stange“ | neue Einheit „Stange“ oder „Stück“ |
| [susskartoffel-chill.md](../apps/web/src/content/recipes/susskartoffel-chill.md) | 1 **Büschel** Koriander _(1 Büschel Koriander)_ | 1 Büschel Koriander | Nicht-kanonische Einheit „Büschel“ | „Bund“ |
| [vegane-thunfisch-knusprige-reishappen.md](../apps/web/src/content/recipes/vegane-thunfisch-knusprige-reishappen.md) | 2 **Tassen** Wassermelone _(in Spalten oder Würfel geschnitten)_ | – | Nicht-kanonische Einheit „Tassen“ | neue Einheit „Tasse“ oder in ml umrechnen (≈ 250 ml) |
| [vegane-thunfisch-knusprige-reishappen.md](../apps/web/src/content/recipes/vegane-thunfisch-knusprige-reishappen.md) | 2 **Tassen** Klebreis (Sushi-Reis oder Jasminreis) _(1,5 bis 2 Tassen)_ | – | Nicht-kanonische Einheit „Tassen“ | neue Einheit „Tasse“ oder in ml umrechnen (≈ 250 ml) |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | 2 **Schnitz** Limetten (zum drüber träufeln) _(2 Schnitz Limetten (zum drüber träufeln))_ | 2 Schnitz Limetten (zum drüber träufeln) | Nicht-kanonische Einheit „Schnitz“ | „Stück“ oder „Scheibe“ |
| [warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md](../apps/web/src/content/recipes/warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md) | 1 **Spritzer** Zitronensaft (optional) _(1 Spritzer Zitronensaft (optional))_ | 1 Spritzer Zitronensaft (optional) | Nicht-kanonische Einheit „Spritzer“ | „Schuss“ |

### Unbekannte Einheit „…“ (3)

| Rezept | Zutat (amount unit name) | Rohtext | Grund | Vorschlag |
|---|---|---|---|---|
| [einfache-tonkatsu-sauce.md](../apps/web/src/content/recipes/einfache-tonkatsu-sauce.md) | 1 **sehr** fein gehakter Knoblauch (optional) _(1 sehr fein gehakter Knoblauch (optional))_ | 1 sehr fein gehakter Knoblauch (optional) | Unbekannte Einheit „sehr“ | – |
| [vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md](../apps/web/src/content/recipes/vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md) | 1 **paar** Schuss Olivenöl _(1 paar Schuss Olivenöl)_ | 1 paar Schuss Olivenöl | Unbekannte Einheit „paar“ | – |
| [vegi-bolognese.md](../apps/web/src/content/recipes/vegi-bolognese.md) | 2 **Pfeffer** Pfeffer, bzw. nach Geschmack _(2 Pfeffer Pfeffer, bzw. nach Geschmack)_ | 2 Pfeffer Pfeffer, bzw. nach Geschmack | Unbekannte Einheit „Pfeffer“ | – |

### Menge im Namen nicht eindeutig (3)

| Rezept | Zutat (amount unit name) | Rohtext | Grund | Vorschlag |
|---|---|---|---|---|
| [ramen-tofu.md](../apps/web/src/content/recipes/ramen-tofu.md) | – ∅ 8.g Reisessig _(8.g Reisessig)_ | 8.g Reisessig | Menge im Namen nicht eindeutig | – |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | – ∅ – 10 g+ getrocknete Shitake Pilze _(– 10 g+ getrocknete Shitake Pilze)_ | – 10 g+ getrocknete Shitake Pilze | Menge im Namen nicht eindeutig | – |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | – ∅ 1x Planted Chicken _(1x Planted Chicken)_ | 1x Planted Chicken | Menge im Namen nicht eindeutig | – |

### Bereich: Nicht-kanonische Einheit „…“ (1)

| Rezept | Zutat (amount unit name) | Rohtext | Grund | Vorschlag |
|---|---|---|---|---|
| [hummus.md](../apps/web/src/content/recipes/hummus.md) | 1 **bis** 2 Löffel Olivenöl _(1 bis 2 Löffel Olivenöl)_ | 1 bis 2 Löffel Olivenöl | Bereich 1–2: Nicht-kanonische Einheit „Löffel“ | „EL“ oder „TL“ – aus dem Rezept nicht eindeutig |

### Menge im Namen: Nicht-kanonische Einheit „…“ (1)

| Rezept | Zutat (amount unit name) | Rohtext | Grund | Vorschlag |
|---|---|---|---|---|
| [vegi-bolognese.md](../apps/web/src/content/recipes/vegi-bolognese.md) | – ∅ – 1 Stange Sellerie, fein gewürfelt _(– 1 Stange Sellerie, fein gewürfelt)_ | – 1 Stange Sellerie, fein gewürfelt | Menge im Namen: Nicht-kanonische Einheit „Stange“ | neue Einheit „Stange“ oder „Stück“ |

### Hinweis: Menge ≥ 10 ohne Einheit

Nur zur Kontrolle – oft korrekt ("12 Cherrytomaten"), manchmal fehlt vermutlich „g“.

| Rezept | Zutat |
|---|---|
| [auberginen-curry.md](../apps/web/src/content/recipes/auberginen-curry.md) | 10 ∅ Schalotten, halbiert _(10 Schalotten, halbiert)_ |
| [auberginen-curry.md](../apps/web/src/content/recipes/auberginen-curry.md) | 10 ∅ Knoblauchzehen _(10 Knoblauchzehen)_ |
| [auberginen-curry.md](../apps/web/src/content/recipes/auberginen-curry.md) | 20 ∅ Curryblätter, gemörsert _(20 Curryblätter, gemörsert)_ |
| [avocado-creme-zb-fur-tacos.md](../apps/web/src/content/recipes/avocado-creme-zb-fur-tacos.md) | 10 ∅ frischer Koriander _(10 frischer Koriander)_ |
| [bbq-sauce-chinesisch-inspiriert.md](../apps/web/src/content/recipes/bbq-sauce-chinesisch-inspiriert.md) | 16 ∅ Brauner Zucker (oder 14 g Zucker + 2 g Ahornsirup) _(16 Brauner Zucker (oder 14 g Zucker + 2 g Ahornsirup))_ |
| [bbq-sauce.md](../apps/web/src/content/recipes/bbq-sauce.md) | 12.5 ∅ Brauner Zucker (oder 12 g Zucker + 1 g Ahornsirup) _(12.5 Brauner Zucker (oder 12 g Zucker + 1 g Ahornsirup))_ |
| [egg-florentine.md](../apps/web/src/content/recipes/egg-florentine.md) | 150 ∅ Babyspinat _(150 Babyspinat)_ |
| [fusili-zucchini-und-zucchinibluten.md](../apps/web/src/content/recipes/fusili-zucchini-und-zucchinibluten.md) | 10 ∅ Zucchiniblüten, auseinander nehmen, zur Seite stellen, den Kern entsorgen _(10 Zucchiniblüten, auseinander nehmen, zur Seite stellen, den Kern entsorgen)_ |
| [gefullte-auberginenrollen-mit-curry-kokos-dal.md](../apps/web/src/content/recipes/gefullte-auberginenrollen-mit-curry-kokos-dal.md) | 30 ∅ frische Curryblätter (nach Belieben) _(30 frische Curryblätter (nach Belieben))_ |
| [grune-spargeln-auf-getoastetem-brot-mit-birne.md](../apps/web/src/content/recipes/grune-spargeln-auf-getoastetem-brot-mit-birne.md) | 10 ∅ Spargeln _(10 Spargeln)_ |
| [paitan-style-vegi-ramen-lemon-mediteranian.md](../apps/web/src/content/recipes/paitan-style-vegi-ramen-lemon-mediteranian.md) | 360 ∅ Ramennudeln _(360 Ramennudeln)_ |
| [pizza-chiliol.md](../apps/web/src/content/recipes/pizza-chiliol.md) | 10 ∅ getrocknete Chilis (Arbol), in Mixer zu Flocken verarbeitet _(10 getrocknete Chilis (Arbol), in Mixer zu Flocken verarbeitet)_ |
| [schnelle-feierabend-orzo.md](../apps/web/src/content/recipes/schnelle-feierabend-orzo.md) | 10 ∅ Honigtomaten _(halbiert)_ |
| [tacos-mit-panierten-pilzen-oder-tofuschnitzeln-und-hot-sauce.md](../apps/web/src/content/recipes/tacos-mit-panierten-pilzen-oder-tofuschnitzeln-und-hot-sauce.md) | 240 ∅ Maismehl _(240 Maismehl)_ |
| [vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md](../apps/web/src/content/recipes/vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md) | 20 ∅ Mangoldblätter _(20 Mangoldblätter)_ |
| [vegetarische-capuns.md](../apps/web/src/content/recipes/vegetarische-capuns.md) | 10 ∅ Mangoldblätter, blanchiert (alternativ Weinblätter oder Wirzblätter verwenden) _(grosse)_ |
| [vegetarische-hacktatschli.md](../apps/web/src/content/recipes/vegetarische-hacktatschli.md) | 50 ∅ Erbsenprotein-Hack, (ca. 150 g, wenn rehydriert) _(50 Erbsenprotein-Hack, (ca. 150 g, wenn rehydriert))_ |
| [vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md](../apps/web/src/content/recipes/vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md) | 10 ∅ Kapern, sehr fein gehackt _(10 Kapern, sehr fein gehackt)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 10 ∅ Knoblauchzehen _(10 Knoblauchzehen)_ |

## Änderungen

### Synonym (430)

| Mapping | Anzahl |
|---|---:|
| Teelöffel → TL | 176 |
| Esslöffel → EL | 159 |
| Prisen → Prise | 25 |
| Bündel → Bund | 17 |
| Büchse → Dose | 10 |
| Zehen → Zehe | 7 |
| Zweige → Zweig | 6 |
| Dosen → Dose | 5 |
| Pack → Packung | 4 |
| Scheiben → Scheibe | 3 |
| Pck. → Packung | 2 |
| Stk → Stück | 2 |
| schuss → Schuss | 2 |
| esslöffel → EL | 2 |
| Teeölöffel → TL | 1 |
| Blöcke → Block | 1 |
| blöcke → Block | 1 |
| Kg → kg | 1 |
| Esslöffeö → EL | 1 |
| Teelöfffel → TL | 1 |
| Liter → l | 1 |
| Büchsen → Dose | 1 |
| L → l | 1 |
| Päckchen → Packung | 1 |

### Synonym + Bruch aus Rohtext (81)

| Rezept | Vorher | Nachher |
|---|---|---|
| [albondigas.md](../apps/web/src/content/recipes/albondigas.md) | 1 **Teelöffel** Chiliflocken _(1/2 Teelöffel Chiliflocken)_ | 0.5 **TL** Chiliflocken _(1/2 Teelöffel Chiliflocken)_ |
| [asia-brokkoli-salat-soja-und-sauer.md](../apps/web/src/content/recipes/asia-brokkoli-salat-soja-und-sauer.md) | 1 **Teelöffel** Kreuzkümmel, geröstet _(1/2 Teelöffel Kreuzkümmel, geröstet)_ | 0.5 **TL** Kreuzkümmel, geröstet _(1/2 Teelöffel Kreuzkümmel, geröstet)_ |
| [asia-brokkoli-salat-soja-und-sauer.md](../apps/web/src/content/recipes/asia-brokkoli-salat-soja-und-sauer.md) | 1 **Teelöffel** Salz _(1/2 Teelöffel Salz)_ | 0.5 **TL** Salz _(1/2 Teelöffel Salz)_ |
| [auberginen-curry.md](../apps/web/src/content/recipes/auberginen-curry.md) | 1 **Teelöffel** Kurkuma _(1/2 Teelöffel Kurkuma)_ | 0.5 **TL** Kurkuma _(1/2 Teelöffel Kurkuma)_ |
| [avocado-creme-zb-fur-tacos.md](../apps/web/src/content/recipes/avocado-creme-zb-fur-tacos.md) | 1 **Teelöffel** Salz _(1/4 Teelöffel Salz)_ | 0.25 **TL** Salz _(1/4 Teelöffel Salz)_ |
| [baked-beans-griechisch-inspiriert.md](../apps/web/src/content/recipes/baked-beans-griechisch-inspiriert.md) | 1 **Teelöffel** paar Chiliflocken _(1/2 Teelöffel paar Chiliflocken)_ | 0.5 **TL** paar Chiliflocken _(1/2 Teelöffel paar Chiliflocken)_ |
| [baked-beans.md](../apps/web/src/content/recipes/baked-beans.md) | 1 **Teelöffel** Chiliflocken _(1/2 Teelöffel Chiliflocken)_ | 0.5 **TL** Chiliflocken _(1/2 Teelöffel Chiliflocken)_ |
| [barlauchpesto.md](../apps/web/src/content/recipes/barlauchpesto.md) | 1 **Teelöffel** Chiliflocken oder 1 frische Chilis _(1/2 Teelöffel Chiliflocken oder 1 frische Chilis)_ | 0.5 **TL** Chiliflocken oder 1 frische Chilis _(1/2 Teelöffel Chiliflocken oder 1 frische Chilis)_ |
| [chilicrisp-chiliol-mit-gehackten-erdnussen.md](../apps/web/src/content/recipes/chilicrisp-chiliol-mit-gehackten-erdnussen.md) | 1 **Esslöffel** Fenchelsamen _(1/2 Esslöffel Fenchelsamen)_ | 0.5 **EL** Fenchelsamen _(1/2 Esslöffel Fenchelsamen)_ |
| [deconstructed-falafel.md](../apps/web/src/content/recipes/deconstructed-falafel.md) | 1 **Teellöffel** Koriandersamen _(1/2 Teellöffel Koriandersamen)_ | 0.5 **TL** Koriandersamen _(1/2 Teellöffel Koriandersamen)_ |
| [empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md](../apps/web/src/content/recipes/empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md) | 1 **Teelöffel** Paprika, geräuchert (optional) _(1/2 Teelöffel Paprika, geräuchert (optional))_ | 0.5 **TL** Paprika, geräuchert (optional) _(1/2 Teelöffel Paprika, geräuchert (optional))_ |
| [familienmenu-einfaches-linsendahl.md](../apps/web/src/content/recipes/familienmenu-einfaches-linsendahl.md) | 1 **Teelöffel** Kurkuma _(1/2 Teelöffel Kurkuma)_ | 0.5 **TL** Kurkuma _(1/2 Teelöffel Kurkuma)_ |
| [familienmenu-einfaches-linsendahl.md](../apps/web/src/content/recipes/familienmenu-einfaches-linsendahl.md) | 1 **Teelöffel** Kreuzkümmel _(1/2 Teelöffel Kreuzkümmel)_ | 0.5 **TL** Kreuzkümmel _(1/2 Teelöffel Kreuzkümmel)_ |
| [garlic-tofu-a-la-garlic-shrimps-chili-ol.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-chili-ol.md) | 1 **Teelöffel** Paprika, geräuchert _(1/2 Teelöffel Paprika, geräuchert)_ | 0.5 **TL** Paprika, geräuchert _(1/2 Teelöffel Paprika, geräuchert)_ |
| [garlic-tofu-a-la-garlic-shrimps-tomaten.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-tomaten.md) | 1 **Teelöffel** Safran _(1/2 Teelöffel Safran)_ | 0.5 **TL** Safran _(1/2 Teelöffel Safran)_ |
| [garlic-tofu-a-la-garlic-shrimps-tomaten.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-tomaten.md) | 1 **Teelöffel** Paprika, geräuchert (optional) _(1/2 Teelöffel Paprika, geräuchert, optional)_ | 0.5 **TL** Paprika, geräuchert (optional) _(1/2 Teelöffel Paprika, geräuchert, optional)_ |
| [garlic-tofu-a-la-garlic-shrimps-weisswein.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-weisswein.md) | 1 **Teelöffel** Paprika, geräuchert _(1/2 Teelöffel Paprika, geräuchert)_ | 0.5 **TL** Paprika, geräuchert _(1/2 Teelöffel Paprika, geräuchert)_ |
| [gedunstete-pilze-in-weisswein-sauce-inspiriert-von-moules-frites.md](../apps/web/src/content/recipes/gedunstete-pilze-in-weisswein-sauce-inspiriert-von-moules-frites.md) | 1 **Teelöffel** Zucker _(1/2 Teelöffel Zucker)_ | 0.5 **TL** Zucker _(1/2 Teelöffel Zucker)_ |
| [gefullte-peperoni-oder-zucchini.md](../apps/web/src/content/recipes/gefullte-peperoni-oder-zucchini.md) | 1 **Teelöffel** Pfeffer _(1/2 Teelöffel Pfeffer)_ | 0.5 **TL** Pfeffer _(1/2 Teelöffel Pfeffer)_ |
| [gefullte-peperoni-oder-zucchini.md](../apps/web/src/content/recipes/gefullte-peperoni-oder-zucchini.md) | 1 **Teelöffel** Paprika _(1/2 Teelöffel Paprika)_ | 0.5 **TL** Paprika _(1/2 Teelöffel Paprika)_ |
| [gefullte-peperoni-oder-zucchini.md](../apps/web/src/content/recipes/gefullte-peperoni-oder-zucchini.md) | 1 **Teelöffel** Pfeffer _(1/2 Teelöffel Pfeffer)_ | 0.5 **TL** Pfeffer _(1/2 Teelöffel Pfeffer)_ |
| [gemischter-kichererbsensalat-mit-tahini-dressing.md](../apps/web/src/content/recipes/gemischter-kichererbsensalat-mit-tahini-dressing.md) | 1 **Teelöffel** Paprikapulver _(1/2 Teelöffel Paprikapulver)_ | 0.5 **TL** Paprikapulver _(1/2 Teelöffel Paprikapulver)_ |
| [ginger-sesame-tofu.md](../apps/web/src/content/recipes/ginger-sesame-tofu.md) | 1 **Esslöffel** Sesamöl _(1/2 Esslöffel Sesamöl)_ | 0.5 **EL** Sesamöl _(1/2 Esslöffel Sesamöl)_ |
| [gurken-salat-chinesisch.md](../apps/web/src/content/recipes/gurken-salat-chinesisch.md) | 1 **Teelöffel** Salz _(1/4 Teelöffel Salz)_ | 0.25 **TL** Salz _(1/4 Teelöffel Salz)_ |
| [gurken-salat-chinesisch.md](../apps/web/src/content/recipes/gurken-salat-chinesisch.md) | 1 **Teelöffel** Zucker _(1/2 Teelöffel Zucker)_ | 0.5 **TL** Zucker _(1/2 Teelöffel Zucker)_ |
| [hornli-und-gehacktes-mit-apfelmus.md](../apps/web/src/content/recipes/hornli-und-gehacktes-mit-apfelmus.md) | 1 **Teelöffel** Thymian _(1/3 Teelöffel Thymian)_ | 0.333 **TL** Thymian _(1/3 Teelöffel Thymian)_ |
| [hornli-und-gehacktes-mit-apfelmus.md](../apps/web/src/content/recipes/hornli-und-gehacktes-mit-apfelmus.md) | 1 **Teelöffel** Kreuzkümmel _(1/3 Teelöffel Kreuzkümmel)_ | 0.333 **TL** Kreuzkümmel _(1/3 Teelöffel Kreuzkümmel)_ |
| [hummus.md](../apps/web/src/content/recipes/hummus.md) | 1 **Teelöffel** Kreuzkümmel, fein gemalen _(1/2 Teelöffel Kreuzkümmel, fein gemalen)_ | 0.5 **TL** Kreuzkümmel, fein gemalen _(1/2 Teelöffel Kreuzkümmel, fein gemalen)_ |
| [karotten-auf-bohnenpuree.md](../apps/web/src/content/recipes/karotten-auf-bohnenpuree.md) | 1 **Bündel** Petersilie _(1/2 Bündel Petersilie)_ | 0.5 **Bund** Petersilie _(1/2 Bündel Petersilie)_ |
| [kichererbsen-spinat.md](../apps/web/src/content/recipes/kichererbsen-spinat.md) | 1 **Teelöffel** Paprika, geräuchert _(1/4 Teelöffel Paprika, geräuchert)_ | 0.25 **TL** Paprika, geräuchert _(1/4 Teelöffel Paprika, geräuchert)_ |
| [kichererbsen-spinat.md](../apps/web/src/content/recipes/kichererbsen-spinat.md) | 1 **Teelöffel** Kreuzkümmel _(1/4 Teelöffel Kreuzkümmel)_ | 0.25 **TL** Kreuzkümmel _(1/4 Teelöffel Kreuzkümmel)_ |
| [kindertaugliches-rotwein-ragout.md](../apps/web/src/content/recipes/kindertaugliches-rotwein-ragout.md) | 1 **Teelöffel** Kakao _(1/2 Teelöffel Kakao)_ | 0.5 **TL** Kakao _(1/2 Teelöffel Kakao)_ |
| [lahmacun.md](../apps/web/src/content/recipes/lahmacun.md) | 1 **Esslöffel** Tomatenmark _(1/2 Esslöffel Tomatenmark)_ | 0.5 **EL** Tomatenmark _(1/2 Esslöffel Tomatenmark)_ |
| [lahmacun.md](../apps/web/src/content/recipes/lahmacun.md) | 1 **Esslöffel** Paprikamark _(1/2 Esslöffel Paprikamark)_ | 0.5 **EL** Paprikamark _(1/2 Esslöffel Paprikamark)_ |
| [mexikanisch-inspirierter-reis-mit-bohnen.md](../apps/web/src/content/recipes/mexikanisch-inspirierter-reis-mit-bohnen.md) | 3 **Teelöffel** Salz _(3/4 Teelöffel Salz)_ | 0.75 **TL** Salz _(3/4 Teelöffel Salz)_ |
| [mexikanisch-inspirierter-reis-mit-bohnen.md](../apps/web/src/content/recipes/mexikanisch-inspirierter-reis-mit-bohnen.md) | 1 **Teelöffel** Paprika, geräuchert _(1/2 Teelöffel Paprika, geräuchert)_ | 0.5 **TL** Paprika, geräuchert _(1/2 Teelöffel Paprika, geräuchert)_ |
| [naan.md](../apps/web/src/content/recipes/naan.md) | 1 **Teelöffel** Honig _(1/2 Teelöffel Honig)_ | 0.5 **TL** Honig _(1/2 Teelöffel Honig)_ |
| [naan.md](../apps/web/src/content/recipes/naan.md) | 1 **Teelöffel** Salz _(1/2 Teelöffel Salz)_ | 0.5 **TL** Salz _(1/2 Teelöffel Salz)_ |
| [orange-chicken.md](../apps/web/src/content/recipes/orange-chicken.md) | 1 **Teelöffel** Salz _(1/2 Teelöffel Salz)_ | 0.5 **TL** Salz _(1/2 Teelöffel Salz)_ |
| [pancake.md](../apps/web/src/content/recipes/pancake.md) | 1 **Esslöffel** Zucker _(1/2 Esslöffel Zucker)_ | 0.5 **EL** Zucker _(1/2 Esslöffel Zucker)_ |
| [pasta-mit-safrankarotten-sauce.md](../apps/web/src/content/recipes/pasta-mit-safrankarotten-sauce.md) | 1 **Teelöffel** Safran _(1/2 Teelöffel Safran)_ | 0.5 **TL** Safran _(1/2 Teelöffel Safran)_ |
| [pilzsauce-mit-apfelstucken.md](../apps/web/src/content/recipes/pilzsauce-mit-apfelstucken.md) | 1 **Bündel** Petersilie, fein gehackt _(1/2 Bündel Petersilie, fein gehackt)_ | 0.5 **Bund** Petersilie, fein gehackt _(1/2 Bündel Petersilie, fein gehackt)_ |
| [pilzsauce-mit-apfelstucken.md](../apps/web/src/content/recipes/pilzsauce-mit-apfelstucken.md) | 1 **Teelöffel** Thymian, getrocknet _(1/2 Teelöffel Thymian, getrocknet)_ | 0.5 **TL** Thymian, getrocknet _(1/2 Teelöffel Thymian, getrocknet)_ |
| [pizza-chiliol.md](../apps/web/src/content/recipes/pizza-chiliol.md) | 1 **Teelöffel** Koriandersamen _(1/2 Teelöffel Koriandersamen)_ | 0.5 **TL** Koriandersamen _(1/2 Teelöffel Koriandersamen)_ |
| [pizza-chiliol.md](../apps/web/src/content/recipes/pizza-chiliol.md) | 1 **Teelöffel** Senfkörner _(1/2 Teelöffel Senfkörner)_ | 0.5 **TL** Senfkörner _(1/2 Teelöffel Senfkörner)_ |
| [pizza-chiliol.md](../apps/web/src/content/recipes/pizza-chiliol.md) | 1 **Teelöffel** Thymian _(1/2 Teelöffel Thymian)_ | 0.5 **TL** Thymian _(1/2 Teelöffel Thymian)_ |
| [pizza-chiliol.md](../apps/web/src/content/recipes/pizza-chiliol.md) | 1 **Teelöffel** Oregano _(1/2 Teelöffel Oregano)_ | 0.5 **TL** Oregano _(1/2 Teelöffel Oregano)_ |
| [pizza-chiliol.md](../apps/web/src/content/recipes/pizza-chiliol.md) | 1 **Teelöffel** Wachholderbeeren _(1/2 Teelöffel Wachholderbeeren)_ | 0.5 **TL** Wachholderbeeren _(1/2 Teelöffel Wachholderbeeren)_ |
| [pizza-chiliol.md](../apps/web/src/content/recipes/pizza-chiliol.md) | 1 **Teelöffel** Pfefferkörner _(1/2 Teelöffel Pfefferkörner)_ | 0.5 **TL** Pfefferkörner _(1/2 Teelöffel Pfefferkörner)_ |
| [pizza-chiliol.md](../apps/web/src/content/recipes/pizza-chiliol.md) | 1 **Teelöffel** Majoran _(1/2 Teelöffel Majoran)_ | 0.5 **TL** Majoran _(1/2 Teelöffel Majoran)_ |
| [ramen-tofu.md](../apps/web/src/content/recipes/ramen-tofu.md) | 1 **Teelöffel** geräucherter Paprika _(1/2 Teelöffel geräucherter Paprika)_ | 0.5 **TL** geräucherter Paprika _(1/2 Teelöffel geräucherter Paprika)_ |
| [spanische-aolio-mit-paprika.md](../apps/web/src/content/recipes/spanische-aolio-mit-paprika.md) | 1 **Teelöffel** Tomatenmark _(1/2 Teelöffel Tomatenmark)_ | 0.5 **TL** Tomatenmark _(1/2 Teelöffel Tomatenmark)_ |
| [susskartoffel-chill.md](../apps/web/src/content/recipes/susskartoffel-chill.md) | 1 **Teelöffel** Paprikapulver _(1/2 Teelöffel Paprikapulver)_ | 0.5 **TL** Paprikapulver _(1/2 Teelöffel Paprikapulver)_ |
| [veganer-lachsersatz.md](../apps/web/src/content/recipes/veganer-lachsersatz.md) | 1 **Teelöffel** Essig (Weiss oder Reis) _(1/2 Teelöffel Essig (Weiss oder Reis))_ | 0.5 **TL** Essig (Weiss oder Reis) _(1/2 Teelöffel Essig (Weiss oder Reis))_ |
| [veganer-lachsersatz.md](../apps/web/src/content/recipes/veganer-lachsersatz.md) | 1 **Teelöffel** Paprika, geräuchert _(1/4 Teelöffel Paprika, geräuchert)_ | 0.25 **TL** Paprika, geräuchert _(1/4 Teelöffel Paprika, geräuchert)_ |
| [veganer-lachsersatz.md](../apps/web/src/content/recipes/veganer-lachsersatz.md) | 1 **Teelöffel** Liquid Smoke (eher weniger) _(1/4 Teelöffel Liquid Smoke (eher weniger))_ | 0.25 **TL** Liquid Smoke (eher weniger) _(1/4 Teelöffel Liquid Smoke (eher weniger))_ |
| [vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md](../apps/web/src/content/recipes/vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md) | 1 **Teelöffel** Orangenabrieb, frisch oder getrocknet _(1/2 Teelöffel Orangenabrieb, frisch oder getrocknet)_ | 0.5 **TL** Orangenabrieb, frisch oder getrocknet _(1/2 Teelöffel Orangenabrieb, frisch oder getrocknet)_ |
| [vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md](../apps/web/src/content/recipes/vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md) | 1 **Teelöffel** Orangenabrieb _(1/2 Teelöffel Orangenabrieb)_ | 0.5 **TL** Orangenabrieb _(1/2 Teelöffel Orangenabrieb)_ |
| [vegetarische-capuns.md](../apps/web/src/content/recipes/vegetarische-capuns.md) | 1 **Teelöffel** Salz _(1/2 Teelöffel Salz)_ | 0.5 **TL** Salz _(1/2 Teelöffel Salz)_ |
| [vegetarische-hacktatschli.md](../apps/web/src/content/recipes/vegetarische-hacktatschli.md) | 1 **Teelöffel** Chilipulver (optional) _(1/2 Teelöffel Chilipulver (optional))_ | 0.5 **TL** Chilipulver (optional) _(1/2 Teelöffel Chilipulver (optional))_ |
| [vegetarische-hacktatschli.md](../apps/web/src/content/recipes/vegetarische-hacktatschli.md) | 1 **Teelöffel** Chiliflocken (optional) _(1/2 Teelöffel Chiliflocken (optional))_ | 0.5 **TL** Chiliflocken (optional) _(1/2 Teelöffel Chiliflocken (optional))_ |
| [vegetarische-jackfruit-ribs.md](../apps/web/src/content/recipes/vegetarische-jackfruit-ribs.md) | 1 **Teelöffel** Chilipulver _(1/2 Teelöffel Chilipulver)_ | 0.5 **TL** Chilipulver _(1/2 Teelöffel Chilipulver)_ |
| [vegetarische-paella.md](../apps/web/src/content/recipes/vegetarische-paella.md) | 1 **Teelöffel** Safran _(1/2 Teelöffel Safran)_ | 0.5 **TL** Safran _(1/2 Teelöffel Safran)_ |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | 3 **Teelöffel** Koriandersamen, in Pfanne kurz geröstet _(3/4 Teelöffel Koriandersamen, in Pfanne kurz geröstet)_ | 0.75 **TL** Koriandersamen, in Pfanne kurz geröstet _(3/4 Teelöffel Koriandersamen, in Pfanne kurz geröstet)_ |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | 3 **Teelöffel** Fenchelsamen, in Pfanne kurz geröstet _(3/4 Teelöffel Fenchelsamen, in Pfanne kurz geröstet)_ | 0.75 **TL** Fenchelsamen, in Pfanne kurz geröstet _(3/4 Teelöffel Fenchelsamen, in Pfanne kurz geröstet)_ |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | 1 **Teelöffel** Paprika, geräuchert _(1/2 Teelöffel Paprika, geräuchert)_ | 0.5 **TL** Paprika, geräuchert _(1/2 Teelöffel Paprika, geräuchert)_ |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | 1 **Teelöffel** Liquid Smoke _(1/2 Teelöffel Liquid Smoke)_ | 0.5 **TL** Liquid Smoke _(1/2 Teelöffel Liquid Smoke)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | 1 **Teelöffel** Kreuzkümmel, gemörsert _(1/2 Teelöffel Kreuzkümmel, gemörsert)_ | 0.5 **TL** Kreuzkümmel, gemörsert _(1/2 Teelöffel Kreuzkümmel, gemörsert)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | 1 **Teelöffel** Kardamom, zerstossen, kerne _(1/2 Teelöffel Kardamom, zerstossen, kerne)_ | 0.5 **TL** Kardamom, zerstossen, kerne _(1/2 Teelöffel Kardamom, zerstossen, kerne)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | 1 **Teelöffel** Koriandersamen, gemörsert _(1/2 Teelöffel Koriandersamen, gemörsert)_ | 0.5 **TL** Koriandersamen, gemörsert _(1/2 Teelöffel Koriandersamen, gemörsert)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | 1 **Teelöffel** Zwiebelgranulat _(1/2 Teelöffel Zwiebelgranulat)_ | 0.5 **TL** Zwiebelgranulat _(1/2 Teelöffel Zwiebelgranulat)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | 1 **Teelöffel** Knoblauchpulver _(1/2 Teelöffel Knoblauchpulver)_ | 0.5 **TL** Knoblauchpulver _(1/2 Teelöffel Knoblauchpulver)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | 1 **Teelöffel** Misopaste _(1/2 Teelöffel Misopaste)_ | 0.5 **TL** Misopaste _(1/2 Teelöffel Misopaste)_ |
| [vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md](../apps/web/src/content/recipes/vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md) | 1 **Teelöffel** Zucker _(1/4 Teelöffel Zucker)_ | 0.25 **TL** Zucker _(1/4 Teelöffel Zucker)_ |
| [vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md](../apps/web/src/content/recipes/vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md) | 1 **Esslöffel** olivenöl _(1/2 Esslöffel Olivenöl)_ | 0.5 **EL** olivenöl _(1/2 Esslöffel Olivenöl)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 1 **Teelöffel** schwarzer Pfeffer _(1/2 Teelöffel schwarzer Pfeffer)_ | 0.5 **TL** schwarzer Pfeffer _(1/2 Teelöffel schwarzer Pfeffer)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 1 **Teelöffel** Senfkörner dunkel _(1/2 Teelöffel Senfkörner dunkel)_ | 0.5 **TL** Senfkörner dunkel _(1/2 Teelöffel Senfkörner dunkel)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 1 **Teelöffel** Bockshornkleekörner _(1/2 Teelöffel Bockshornkleekörner)_ | 0.5 **TL** Bockshornkleekörner _(1/2 Teelöffel Bockshornkleekörner)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 1 **Teelöffel** Fenchelsamen _(1/4 Teelöffel Fenchelsamen)_ | 0.25 **TL** Fenchelsamen _(1/4 Teelöffel Fenchelsamen)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 1 **Teelöffel** Kurkuma _(1/2 Teelöffel Kurkuma)_ | 0.5 **TL** Kurkuma _(1/2 Teelöffel Kurkuma)_ |
| [vegi-bolognese.md](../apps/web/src/content/recipes/vegi-bolognese.md) | 1 **Teelöffel** Chiliflocken _(1/2 Teelöffel Chiliflocken)_ | 0.5 **TL** Chiliflocken _(1/2 Teelöffel Chiliflocken)_ |

### Aufzählungsstrich entfernt + Menge/Einheit aus Name (63)

| Rezept | Vorher | Nachher |
|---|---|---|
| [albondigas.md](../apps/web/src/content/recipes/albondigas.md) | – ∅ – 2 bis 3 Knoblauchzehen, sehr fein gehakt _(– 2 bis 3 Knoblauchzehen, sehr fein gehakt)_ | 3 ∅ Knoblauchzehen, sehr fein gehakt _(2–3)_ |
| [albondigas.md](../apps/web/src/content/recipes/albondigas.md) | – ∅ – 1 Zwiebel, fein gehackt _(– 1 Zwiebel, fein gehackt)_ | 1 ∅ Zwiebel, fein gehackt _(– 1 Zwiebel, fein gehackt)_ |
| [arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md](../apps/web/src/content/recipes/arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md) | – ∅ – ca. 1 Bund Petersilie. Stile sehr fein gehakt, Blätter fein gehakt zum dekorieren _(– ca. 1 Bund Petersilie. Stile sehr fein gehakt, Blätter fein gehakt zum dekorieren)_ | 1 **Bund** Petersilie. Stile sehr fein gehakt, Blätter fein gehakt zum dekorieren _(ca.)_ |
| [barlauchpesto.md](../apps/web/src/content/recipes/barlauchpesto.md) | – ∅ – 300 g Bärlauch, grob hacken, danach in Portionen in Mörser zerstossen _(– 300 g Bärlauch, grob hacken, danach in Portionen in Mörser zerstossen)_ | 300 **g** Bärlauch, grob hacken, danach in Portionen in Mörser zerstossen _(– 300 g Bärlauch, grob hacken, danach in Portionen in Mörser zerstossen)_ |
| [barlauchpesto.md](../apps/web/src/content/recipes/barlauchpesto.md) | – ∅ – ca. 30 g Parmesan _(– ca. 30 g Parmesan)_ | 30 **g** Parmesan _(ca.)_ |
| [chili-sin-carne.md](../apps/web/src/content/recipes/chili-sin-carne.md) | – ∅ – 2 Knoblauchzehen, fein gehackt _(– 2 Knoblauchzehen, fein gehackt)_ | 2 ∅ Knoblauchzehen, fein gehackt _(– 2 Knoblauchzehen, fein gehackt)_ |
| [chimichurri.md](../apps/web/src/content/recipes/chimichurri.md) | – ∅ – 1 Bündel Petersilie, sehr fein gehakt _(– 1 Bündel Petersilie, sehr fein gehakt)_ | 1 **Bund** Petersilie, sehr fein gehakt _(– 1 Bündel Petersilie, sehr fein gehakt)_ |
| [chimichurri.md](../apps/web/src/content/recipes/chimichurri.md) | – ∅ – ca. 60 ml Olivenöl _(– ca. 60 ml (Oliven)öl)_ | 60 **ml** Olivenöl _(ca., – ca. 60 ml (Oliven)öl)_ |
| [chimichurri.md](../apps/web/src/content/recipes/chimichurri.md) | – ∅ – ca. 20 ml Rotweinessig oder Weissweinessig _(– ca. 20 ml Rotweinessig oder Weissweinessig)_ | 20 **ml** Rotweinessig oder Weissweinessig _(ca.)_ |
| [chimichurri.md](../apps/web/src/content/recipes/chimichurri.md) | – ∅ – 3 Knoblauchzehen, sehr fein gehakt _(– 3 Knoblauchzehen, sehr fein gehakt)_ | 3 ∅ Knoblauchzehen, sehr fein gehakt _(– 3 Knoblauchzehen, sehr fein gehakt)_ |
| [chimichurri.md](../apps/web/src/content/recipes/chimichurri.md) | – ∅ – 1 Teelöffel Oregano _(– 1 Teelöffel Oregano)_ | 1 **TL** Oregano _(– 1 Teelöffel Oregano)_ |
| [chimichurri.md](../apps/web/src/content/recipes/chimichurri.md) | – ∅ – 1 Teelöffel Chilliflocken _(– 1 Teelöffel Chilliflocken)_ | 1 **TL** Chilliflocken _(– 1 Teelöffel Chilliflocken)_ |
| [chimichurri.md](../apps/web/src/content/recipes/chimichurri.md) | – ∅ – 1 Rote Zwiebel , fein gehackt _(– 1 Rote Zwiebel , fein gehackt)_ | 1 ∅ Rote Zwiebel , fein gehackt _(– 1 Rote Zwiebel , fein gehackt)_ |
| [empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md](../apps/web/src/content/recipes/empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md) | – ∅ – 1 Bündel Petersilie, sehr fein gehakt _(– 1 Bündel Petersilie, sehr fein gehakt)_ | 1 **Bund** Petersilie, sehr fein gehakt _(– 1 Bündel Petersilie, sehr fein gehakt)_ |
| [empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md](../apps/web/src/content/recipes/empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md) | – ∅ – 3 Knoblauchzehen, fein gehakt _(– 3 Knoblauchzehen, fein gehakt)_ | 3 ∅ Knoblauchzehen, fein gehakt _(– 3 Knoblauchzehen, fein gehakt)_ |
| [empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md](../apps/web/src/content/recipes/empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md) | – ∅ – ca. 60 ml Olivenöl _(– ca. 60 ml Olivenöl)_ | 60 **ml** Olivenöl _(ca.)_ |
| [green-curry.md](../apps/web/src/content/recipes/green-curry.md) | – ∅ – 400 ml Kokosmilch _(– 400 ml Kokosmilch)_ | 400 **ml** Kokosmilch _(– 400 ml Kokosmilch)_ |
| [green-curry.md](../apps/web/src/content/recipes/green-curry.md) | – ∅ – 200 ml Gemüsebrühe _(– 200 ml Gemüsebrühe)_ | 200 **ml** Gemüsebrühe _(– 200 ml Gemüsebrühe)_ |
| [green-curry.md](../apps/web/src/content/recipes/green-curry.md) | – ∅ – 1 Esslöffel Palmzucker _(– 1 Esslöffel Palmzucker)_ | 1 **EL** Palmzucker _(– 1 Esslöffel Palmzucker)_ |
| [green-curry.md](../apps/web/src/content/recipes/green-curry.md) | – ∅ – 1 bis 2 Chilis, in Ringe geschnitten _(– 1 bis 2 Chilis, in Ringe geschnitten)_ | 2 ∅ Chilis, in Ringe geschnitten _(1–2)_ |
| [green-curry.md](../apps/web/src/content/recipes/green-curry.md) | – ∅ – 2 Esslöffel Fischsauce _(– 2 Esslöffel Fischsauce)_ | 2 **EL** Fischsauce _(– 2 Esslöffel Fischsauce)_ |
| [panzanella-italienischer-brotsalat.md](../apps/web/src/content/recipes/panzanella-italienischer-brotsalat.md) | – ∅ – 1 Knoblauchzehen, fein gehackt _(– 1 Knoblauchzehen, fein gehackt)_ | 1 ∅ Knoblauchzehen, fein gehackt _(– 1 Knoblauchzehen, fein gehackt)_ |
| [pasta-mit-cherrytomaten.md](../apps/web/src/content/recipes/pasta-mit-cherrytomaten.md) | – ∅ – 1 Knoblauchzehe _(– 1 Knoblauchzehe)_ | 1 ∅ Knoblauchzehe _(– 1 Knoblauchzehe)_ |
| [pulled-mushrooms.md](../apps/web/src/content/recipes/pulled-mushrooms.md) | – ∅ – 250g Austernpilze, an Spitzen festhalten und mit Gabel einstechen und quasi abschaben. _(– 250g Austernpilze, an Spitzen festhalten und mit Gabel einstechen und quasi abschaben.)_ | 250 **g** Austernpilze, an Spitzen festhalten und mit Gabel einstechen und quasi abschaben. _(– 250g Austernpilze, an Spitzen festhalten und mit Gabel einstechen und quasi abschaben.)_ |
| [pulled-mushrooms.md](../apps/web/src/content/recipes/pulled-mushrooms.md) | – ∅ – 1 Teelöffel Zwiebelpulver _(– 1 Teelöffel Zwiebelpulver)_ | 1 **TL** Zwiebelpulver _(– 1 Teelöffel Zwiebelpulver)_ |
| [pulled-mushrooms.md](../apps/web/src/content/recipes/pulled-mushrooms.md) | – ∅ – 1/2 Teelöffel Knoblauchpulver _(– 1/2 Teelöffel Knoblauchpulver)_ | 0.5 **TL** Knoblauchpulver _(– 1/2 Teelöffel Knoblauchpulver)_ |
| [pulled-mushrooms.md](../apps/web/src/content/recipes/pulled-mushrooms.md) | – ∅ – 1 Teelöffel Paprika, geräuchert _(– 1 Teelöffel Paprika, geräuchert)_ | 1 **TL** Paprika, geräuchert _(– 1 Teelöffel Paprika, geräuchert)_ |
| [pulled-mushrooms.md](../apps/web/src/content/recipes/pulled-mushrooms.md) | – ∅ – 1 Teelöffel Kreuzkümmel _(– 1 Teelöffel Kreuzkümmel)_ | 1 **TL** Kreuzkümmel _(– 1 Teelöffel Kreuzkümmel)_ |
| [pulled-mushrooms.md](../apps/web/src/content/recipes/pulled-mushrooms.md) | – ∅ – 1 Esslöffel Sojasauce _(– 1 Esslöffel Sojasauce)_ | 1 **EL** Sojasauce _(– 1 Esslöffel Sojasauce)_ |
| [pulled-mushrooms.md](../apps/web/src/content/recipes/pulled-mushrooms.md) | – ∅ – 1 Esslöffel Ahornsirup _(– 1 Esslöffel Ahornsirup)_ | 1 **EL** Ahornsirup _(– 1 Esslöffel Ahornsirup)_ |
| [pulled-mushrooms.md](../apps/web/src/content/recipes/pulled-mushrooms.md) | – ∅ – 2 Teelöffel Tomatenmark _(– 2 Teelöffel Tomatenmark)_ | 2 **TL** Tomatenmark _(– 2 Teelöffel Tomatenmark)_ |
| [pulled-mushrooms.md](../apps/web/src/content/recipes/pulled-mushrooms.md) | – ∅ – 1 Esslöffel Öl _(– 1 Esslöffel Öl)_ | 1 **EL** Öl _(– 1 Esslöffel Öl)_ |
| [sauce-hollondaise.md](../apps/web/src/content/recipes/sauce-hollondaise.md) | – ∅ – 2 g Wasser _(– 2 g Wasser)_ | 2 **g** Wasser _(– 2 g Wasser)_ |
| [sauce-hollondaise.md](../apps/web/src/content/recipes/sauce-hollondaise.md) | – ∅ – 1 g Zucker _(– 1 g Zucker)_ | 1 **g** Zucker _(– 1 g Zucker)_ |
| [sauce-hollondaise.md](../apps/web/src/content/recipes/sauce-hollondaise.md) | – ∅ – 1 Prise Salz _(– 1 Prise Salz)_ | 1 **Prise** Salz _(– 1 Prise Salz)_ |
| [sauce-hollondaise.md](../apps/web/src/content/recipes/sauce-hollondaise.md) | – ∅ – 3.5 g Zitronensaft _(– 3.5 g Zitronensaft)_ | 3.5 **g** Zitronensaft _(– 3.5 g Zitronensaft)_ |
| [sauce-hollondaise.md](../apps/web/src/content/recipes/sauce-hollondaise.md) | – ∅ – 90 g Butter _(– 90 g Butter)_ | 90 **g** Butter _(– 90 g Butter)_ |
| [spatzli-mit-tomaten.md](../apps/web/src/content/recipes/spatzli-mit-tomaten.md) | – ∅ – 1 kg frische Tomaten, gehackt _(– 1 kg frische Tomaten, gehackt)_ | 1 **kg** frische Tomaten, gehackt _(– 1 kg frische Tomaten, gehackt)_ |
| [spatzli-mit-tomaten.md](../apps/web/src/content/recipes/spatzli-mit-tomaten.md) | – ∅ – 1 Esslöffel Butter _(– 1 Esslöffel Butter)_ | 1 **EL** Butter _(– 1 Esslöffel Butter)_ |
| [spatzli.md](../apps/web/src/content/recipes/spatzli.md) | – ∅ – 1 Prise Paprikapulver _(– 1 Prise Paprikapulver)_ | 1 **Prise** Paprikapulver _(– 1 Prise Paprikapulver)_ |
| [spatzli.md](../apps/web/src/content/recipes/spatzli.md) | – ∅ – 1 Prise Cayenne _(– 1 Prise Cayenne)_ | 1 **Prise** Cayenne _(– 1 Prise Cayenne)_ |
| [spatzli.md](../apps/web/src/content/recipes/spatzli.md) | – ∅ – 3 Eier verquirlt _(– 3 Eier verquirlt)_ | 3 ∅ Eier verquirlt _(– 3 Eier verquirlt)_ |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | – ∅ – ca. 5 cm Ingwer _(– ca. 5 cm Ingwer)_ | 5 **cm** Ingwer _(ca.)_ |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | – ∅ – 1 Noriblatt (optional) _(– 1 Noriblatt (optional))_ | 1 ∅ Noriblatt (optional) _(– 1 Noriblatt (optional))_ |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | – ∅ – ca. 1 Esslöffel Ahornsirup (optional) _(– ca. 1 Esslöffel Ahornsirup (optional))_ | 1 **EL** Ahornsirup (optional) _(ca.)_ |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | – ∅ – 4 g Salz _(– 4 g Salz)_ | 4 **g** Salz _(– 4 g Salz)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 1 cm Ingwer, sehr fein gehackt _(– 1 cm Ingwer, sehr fein gehackt)_ | 1 **cm** Ingwer, sehr fein gehackt _(– 1 cm Ingwer, sehr fein gehackt)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 1 Knoblauchzehe, sehr fein gehackt (nur nötig, falls keine Koriandersauce da ist) _(– 1 Knoblauchzehe, sehr fein gehackt (nur nötig, falls keine Koriandersauce da ist))_ | 1 ∅ Knoblauchzehe, sehr fein gehackt (nur nötig, falls keine Koriandersauce da ist) _(– 1 Knoblauchzehe, sehr fein gehackt (nur nötig, falls keine Koriandersauce da ist))_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 1 Chili (nur nötig, falls keine Sriracha-Sauce da ist) _(– 1 Chili (nur nötig, falls keine Sriracha-Sauce da ist))_ | 1 ∅ Chili (nur nötig, falls keine Sriracha-Sauce da ist) _(– 1 Chili (nur nötig, falls keine Sriracha-Sauce da ist))_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 1 Esslöffel Ahornsirup _(– 1 Esslöffel Ahornsirup)_ | 1 **EL** Ahornsirup _(– 1 Esslöffel Ahornsirup)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 2 Esslöffel Reisessig _(– 2 Esslöffel Reisessig)_ | 2 **EL** Reisessig _(– 2 Esslöffel Reisessig)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 1 Teelöffel Zwiebelpulver _(– 1 Teelöffel Zwiebelpulver)_ | 1 **TL** Zwiebelpulver _(– 1 Teelöffel Zwiebelpulver)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 1/2 Teelöffel Knoblauchpulver _(– 1/2 Teelöffel Knoblauchpulver)_ | 0.5 **TL** Knoblauchpulver _(– 1/2 Teelöffel Knoblauchpulver)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 1 Teelöffel Paprika, geräuchert _(– 1 Teelöffel Paprika, geräuchert)_ | 1 **TL** Paprika, geräuchert _(– 1 Teelöffel Paprika, geräuchert)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 1 Teelöffel Kreuzkümmel _(– 1 Teelöffel Kreuzkümmel)_ | 1 **TL** Kreuzkümmel _(– 1 Teelöffel Kreuzkümmel)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 1 Esslöffel Sojasauce _(– 1 Esslöffel Sojasauce)_ | 1 **EL** Sojasauce _(– 1 Esslöffel Sojasauce)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 1 Esslöffel Ahornsirup _(– 1 Esslöffel Ahornsirup)_ | 1 **EL** Ahornsirup _(– 1 Esslöffel Ahornsirup)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 2 Teelöffel Tomatenmark _(– 2 Teelöffel Tomatenmark)_ | 2 **TL** Tomatenmark _(– 2 Teelöffel Tomatenmark)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 1 Esslöffel Öl _(– 1 Esslöffel Öl)_ | 1 **EL** Öl _(– 1 Esslöffel Öl)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 3 Knoblauchzehen, sehr fein gehackt _(– 3 Knoblauchzehen, sehr fein gehackt)_ | 3 ∅ Knoblauchzehen, sehr fein gehackt _(– 3 Knoblauchzehen, sehr fein gehackt)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – 30 g Zitronensaft _(– 30 g Zitronensaft)_ | 30 **g** Zitronensaft _(– 30 g Zitronensaft)_ |
| [vegi-bolognese.md](../apps/web/src/content/recipes/vegi-bolognese.md) | – ∅ – 1 Zwiebel, fein gewürfelt _(– 1 Zwiebel, fein gewürfelt)_ | 1 ∅ Zwiebel, fein gewürfelt _(– 1 Zwiebel, fein gewürfelt)_ |
| [vegi-bolognese.md](../apps/web/src/content/recipes/vegi-bolognese.md) | – ∅ – 1 Karotte, fein gewürfelt _(– 1 Karotte, fein gewürfelt)_ | 1 ∅ Karotte, fein gewürfelt _(– 1 Karotte, fein gewürfelt)_ |

### Menge/Einheit aus Name (62)

| Rezept | Vorher | Nachher |
|---|---|---|
| [auberginen-curry.md](../apps/web/src/content/recipes/auberginen-curry.md) | – ∅ ca. 5 bis 6 cm Ingwer _(ca. 5 bis 6 cm Ingwer)_ | 6 **cm** Ingwer _(ca., 5–6)_ |
| [auberginen-curry.md](../apps/web/src/content/recipes/auberginen-curry.md) | – ∅ ca. 60 ml Weissweinessig _(ca. 60 ml Weissweinessig)_ | 60 **ml** Weissweinessig _(ca.)_ |
| [auberginen-curry.md](../apps/web/src/content/recipes/auberginen-curry.md) | – ∅ ca. 30 ml Wasser _(ca. 30 ml Wasser)_ | 30 **ml** Wasser _(ca.)_ |
| [auberginen-risotto-mit-tomatenpuree.md](../apps/web/src/content/recipes/auberginen-risotto-mit-tomatenpuree.md) | – ∅ 350g Risottoreis _(350g Risottoreis)_ | 350 **g** Risottoreis _(350g Risottoreis)_ |
| [bbq-sauce.md](../apps/web/src/content/recipes/bbq-sauce.md) | – ∅ ca. 3 g Knoblauchpulver _(ca. 3 g Knoblauchpulver)_ | 3 **g** Knoblauchpulver _(ca.)_ |
| [bechamel.md](../apps/web/src/content/recipes/bechamel.md) | – ∅ ca. 1 Liter Milch _(ca. 1 Liter Milch)_ | 1 **l** Milch _(ca.)_ |
| [brokkolini-auf-selbstgemachten-pilzketchup.md](../apps/web/src/content/recipes/brokkolini-auf-selbstgemachten-pilzketchup.md) | – ∅ ½ Nori-Blatt im Mixer- fein zerkleinern und davon 2 TL verwenden _(½ Nori-Blatt im Mixer- fein zerkleinern und davon 2 TL verwenden)_ | 0.5 ∅ Nori-Blatt im Mixer- fein zerkleinern und davon 2 TL verwenden _(½ Nori-Blatt im Mixer- fein zerkleinern und davon 2 TL verwenden)_ |
| [brokkolini-auf-selbstgemachten-pilzketchup.md](../apps/web/src/content/recipes/brokkolini-auf-selbstgemachten-pilzketchup.md) | – ∅ 1½ EL Röstzwiebeln, grob zerkrümelt _(1½ EL Röstzwiebeln, grob zerkrümelt)_ | 1.5 **EL** Röstzwiebeln, grob zerkrümelt _(1½ EL Röstzwiebeln, grob zerkrümelt)_ |
| [bulgursalat.md](../apps/web/src/content/recipes/bulgursalat.md) | – ∅ ca. 300 g Tomaten, entkernt und sehr klein gewürfelt _(ca. 300 g Tomaten, entkernt und sehr klein gewürfelt)_ | 300 **g** Tomaten, entkernt und sehr klein gewürfelt _(ca.)_ |
| [gefullte-auberginenrollen-mit-curry-kokos-dal.md](../apps/web/src/content/recipes/gefullte-auberginenrollen-mit-curry-kokos-dal.md) | – ∅ ½ TL gemahlene Kurkuma _(½ TL gemahlene Kurkuma)_ | 0.5 **TL** gemahlene Kurkuma _(½ TL gemahlene Kurkuma)_ |
| [kartoffelstock.md](../apps/web/src/content/recipes/kartoffelstock.md) | – ∅ 1kg Mehlig Kochende Kartoffeln, geschält und in grobe Stücke _(1kg Mehlig Kochende Kartoffeln, geschält und in grobe Stücke)_ | 1 **kg** Mehlig Kochende Kartoffeln, geschält und in grobe Stücke _(1kg Mehlig Kochende Kartoffeln, geschält und in grobe Stücke)_ |
| [kindertaugliches-rotwein-ragout.md](../apps/web/src/content/recipes/kindertaugliches-rotwein-ragout.md) | – ∅ 2–3 Knoblauchzehen, gequetscht _(2–3 Knoblauchzehen, gequetscht)_ | 3 ∅ Knoblauchzehen, gequetscht _(2–3)_ |
| [kindertaugliches-rotwein-ragout.md](../apps/web/src/content/recipes/kindertaugliches-rotwein-ragout.md) | – ∅ 1–2 TL Mehl zum Bestäuben des Gemüses (als Binder) _(1–2 TL Mehl zum Bestäuben des Gemüses (als Binder))_ | 2 **TL** Mehl zum Bestäuben des Gemüses (als Binder) _(1–2)_ |
| [kurbisrisotto.md](../apps/web/src/content/recipes/kurbisrisotto.md) | – ∅ 20g Butter _(20g Butter)_ | 20 **g** Butter _(20g Butter)_ |
| [kurbisrisotto.md](../apps/web/src/content/recipes/kurbisrisotto.md) | – ∅ 50g Parmesan _(50g Parmesan)_ | 50 **g** Parmesan _(50g Parmesan)_ |
| [lahmacun.md](../apps/web/src/content/recipes/lahmacun.md) | – ∅ ca. 100 g Tomaten (gerieben oder fein gehackt), oder eine halbe Büchse Tomaten _(ca. 100 g Tomaten (gerieben oder fein gehackt), oder eine halbe Büchse Tomaten)_ | 100 **g** Tomaten (gerieben oder fein gehackt), oder eine halbe Büchse Tomaten _(ca.)_ |
| [paitan-style-vegi-ramen-lemon-mediteranian.md](../apps/web/src/content/recipes/paitan-style-vegi-ramen-lemon-mediteranian.md) | – ∅ 0.5l Gemüsebrühe, selbstgemachte, ohne Salz _(0.5l Gemüsebrühe, selbstgemachte, ohne Salz)_ | 0.5 **l** Gemüsebrühe, selbstgemachte, ohne Salz _(0.5l Gemüsebrühe, selbstgemachte, ohne Salz)_ |
| [paitan-style-vegi-ramen-lemon-mediteranian.md](../apps/web/src/content/recipes/paitan-style-vegi-ramen-lemon-mediteranian.md) | – ∅ 5g Shiitake, für Dashi _(5g Shiitake, für Dashi)_ | 5 **g** Shiitake, für Dashi _(5g Shiitake, für Dashi)_ |
| [paitan-style-vegi-ramen-lemon-mediteranian.md](../apps/web/src/content/recipes/paitan-style-vegi-ramen-lemon-mediteranian.md) | – ∅ 5g Kombu, für Dashi _(5g Kombu, für Dashi)_ | 5 **g** Kombu, für Dashi _(5g Kombu, für Dashi)_ |
| [panzanella-mit-linsen-und-gegrillten-pfirsichen.md](../apps/web/src/content/recipes/panzanella-mit-linsen-und-gegrillten-pfirsichen.md) | – ∅ 100g brot, altes, in würfel geschnitten _(100g brot, altes, in würfel geschnitten)_ | 100 **g** brot, altes, in würfel geschnitten _(100g brot, altes, in würfel geschnitten)_ |
| [panzanella-mit-linsen-und-gegrillten-pfirsichen.md](../apps/web/src/content/recipes/panzanella-mit-linsen-und-gegrillten-pfirsichen.md) | – ∅ 10g parmesan _(10g parmesan)_ | 10 **g** parmesan _(10g parmesan)_ |
| [panzanella-mit-linsen-und-gegrillten-pfirsichen.md](../apps/web/src/content/recipes/panzanella-mit-linsen-und-gegrillten-pfirsichen.md) | – ∅ 200g Tomaten, verschieden Sorten _(200g Tomaten, verschieden Sorten)_ | 200 **g** Tomaten, verschieden Sorten _(200g Tomaten, verschieden Sorten)_ |
| [panzanella-mit-linsen-und-gegrillten-pfirsichen.md](../apps/web/src/content/recipes/panzanella-mit-linsen-und-gegrillten-pfirsichen.md) | – ∅ 10g basilikum _(10g basilikum)_ | 10 **g** basilikum _(10g basilikum)_ |
| [pasta-mit-safrankarotten-sauce.md](../apps/web/src/content/recipes/pasta-mit-safrankarotten-sauce.md) | – ∅ 1.5dl Gemüsebrühe _(1.5dl Gemüsebrühe)_ | 1.5 **dl** Gemüsebrühe _(1.5dl Gemüsebrühe)_ |
| [persischer-shish-andaz-walnussauberginen-eintopf.md](../apps/web/src/content/recipes/persischer-shish-andaz-walnussauberginen-eintopf.md) | – ∅ ½ TL Zimt _(½ TL Zimt)_ | 0.5 **TL** Zimt _(½ TL Zimt)_ |
| [persischer-shish-andaz-walnussauberginen-eintopf.md](../apps/web/src/content/recipes/persischer-shish-andaz-walnussauberginen-eintopf.md) | – ∅ ½ TL gemahlener schwarzer Pfeffer _(½ TL gemahlener schwarzer Pfeffer)_ | 0.5 **TL** gemahlener schwarzer Pfeffer _(½ TL gemahlener schwarzer Pfeffer)_ |
| [persischer-shish-andaz-walnussauberginen-eintopf.md](../apps/web/src/content/recipes/persischer-shish-andaz-walnussauberginen-eintopf.md) | – ∅ ¼ TL Kurkuma _(¼ TL Kurkuma)_ | 0.25 **TL** Kurkuma _(¼ TL Kurkuma)_ |
| [pesto-rustico.md](../apps/web/src/content/recipes/pesto-rustico.md) | – ∅ 30g Pecorino _(30g Pecorino)_ | 30 **g** Pecorino _(30g Pecorino)_ |
| [pickled-anything.md](../apps/web/src/content/recipes/pickled-anything.md) | – ∅ 120g Essig _(120g Essig)_ | 120 **g** Essig _(120g Essig)_ |
| [pilzlasagne-optional-mit-spinat.md](../apps/web/src/content/recipes/pilzlasagne-optional-mit-spinat.md) | – ∅ 2-3 Eiertomaten, geviertelt (200 g) _(2-3 Eiertomaten, geviertelt (200 g))_ | 3 ∅ Eiertomaten, geviertelt (200 g) _(2–3)_ |
| [pilzlasagne-optional-mit-spinat.md](../apps/web/src/content/recipes/pilzlasagne-optional-mit-spinat.md) | – ∅ 75g Tomatenmark _(75g Tomatenmark)_ | 75 **g** Tomatenmark _(75g Tomatenmark)_ |
| [pilzlasagne-optional-mit-spinat.md](../apps/web/src/content/recipes/pilzlasagne-optional-mit-spinat.md) | – ∅ 5g Basilikumblätter, fein gehackt _(5g Basilikumblätter, fein gehackt)_ | 5 **g** Basilikumblätter, fein gehackt _(5g Basilikumblätter, fein gehackt)_ |
| [pilzsauce-tine.md](../apps/web/src/content/recipes/pilzsauce-tine.md) | – ∅ 25g Bratbutter _(25g Bratbutter)_ | 25 **g** Bratbutter _(25g Bratbutter)_ |
| [rahmwirsing-mit-pasta-oder-gnocchi.md](../apps/web/src/content/recipes/rahmwirsing-mit-pasta-oder-gnocchi.md) | – ∅ ¼ TL gemahlene Muskatnuss _(¼ TL gemahlene Muskatnuss)_ | 0.25 **TL** gemahlene Muskatnuss _(¼ TL gemahlene Muskatnuss)_ |
| [rahmwirsing-mit-pasta-oder-gnocchi.md](../apps/web/src/content/recipes/rahmwirsing-mit-pasta-oder-gnocchi.md) | – ∅ ½ TL Kreuzkümmel, im Mörser zerstossen _(½ TL Kreuzkümmel, im Mörser zerstossen)_ | 0.5 **TL** Kreuzkümmel, im Mörser zerstossen _(½ TL Kreuzkümmel, im Mörser zerstossen)_ |
| [rayu-chiliol.md](../apps/web/src/content/recipes/rayu-chiliol.md) | – ∅ ca. 50 g Chiliflocken, idealerweise ganze getrocknete Chilis, die zuerst entkernt wurden. _(ca. 50 g Chiliflocken, idealerweise ganze getrocknete Chilis, die zuerst entkernt wurden.)_ | 50 **g** Chiliflocken, idealerweise ganze getrocknete Chilis, die zuerst entkernt wurden. _(ca.)_ |
| [risotto-cacio-e-pepe-mit-limette.md](../apps/web/src/content/recipes/risotto-cacio-e-pepe-mit-limette.md) | – ∅ 680g Brühe, direkt beigeben, das restliche nach und nach _(680g Brühe, direkt beigeben, das restliche nach und nach)_ | 680 **g** Brühe, direkt beigeben, das restliche nach und nach _(680g Brühe, direkt beigeben, das restliche nach und nach)_ |
| [risotto-mit-lauch-und-fenchel.md](../apps/web/src/content/recipes/risotto-mit-lauch-und-fenchel.md) | – ∅ ca. 1dl Weisswein _(ca. 1dl Weisswein)_ | 1 **dl** Weisswein _(ca.)_ |
| [risotto-ohne-ruhren.md](../apps/web/src/content/recipes/risotto-ohne-ruhren.md) | – ∅ 350g Reis (175 g pro Person) _(350g Reis (175 g pro Person))_ | 350 **g** Reis (175 g pro Person) _(350g Reis (175 g pro Person))_ |
| [risotto-ohne-ruhren.md](../apps/web/src/content/recipes/risotto-ohne-ruhren.md) | – ∅ 790g Gemüsebrühe _(790g Gemüsebrühe)_ | 790 **g** Gemüsebrühe _(790g Gemüsebrühe)_ |
| [risotto-ohne-ruhren.md](../apps/web/src/content/recipes/risotto-ohne-ruhren.md) | – ∅ 4g salz _(4g salz)_ | 4 **g** salz _(4g salz)_ |
| [risotto-ohne-ruhren.md](../apps/web/src/content/recipes/risotto-ohne-ruhren.md) | – ∅ 15g Butter, zum Unterheben _(15g Butter, zum Unterheben)_ | 15 **g** Butter, zum Unterheben _(15g Butter, zum Unterheben)_ |
| [risotto-ohne-ruhren.md](../apps/web/src/content/recipes/risotto-ohne-ruhren.md) | – ∅ 100g Parmesan, zum Unterheben _(100g Parmesan, zum Unterheben)_ | 100 **g** Parmesan, zum Unterheben _(100g Parmesan, zum Unterheben)_ |
| [sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md](../apps/web/src/content/recipes/sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md) | – ∅ 25g Starter _(25g Starter)_ | 25 **g** Starter _(25g Starter)_ |
| [sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md](../apps/web/src/content/recipes/sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md) | – ∅ 20g Vollkornmehl (Roggen) _(20g Vollkornmehl (Roggen))_ | 20 **g** Vollkornmehl (Roggen) _(20g Vollkornmehl (Roggen))_ |
| [sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md](../apps/web/src/content/recipes/sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md) | – ∅ 20g Weissmehl, Weizen oder Dinkel _(20g Weissmehl, Weizen oder Dinkel)_ | 20 **g** Weissmehl, Weizen oder Dinkel _(20g Weissmehl, Weizen oder Dinkel)_ |
| [sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md](../apps/web/src/content/recipes/sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md) | – ∅ 40g Wasser, 25 Grad warm _(40g Wasser, 25 Grad warm)_ | 40 **g** Wasser, 25 Grad warm _(40g Wasser, 25 Grad warm)_ |
| [sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md](../apps/web/src/content/recipes/sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md) | – ∅ 78.5g Starter, frischer _(78.5g Starter, frischer)_ | 78.5 **g** Starter, frischer _(78.5g Starter, frischer)_ |
| [sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md](../apps/web/src/content/recipes/sauerteig-brot-weizenweissmehl-und-roggenvollkorn.md) | – ∅ 10g salz _(10g salz)_ | 10 **g** salz _(10g salz)_ |
| [soupless-tantanmen-sichuan-style-mit-vegetarischem-hack.md](../apps/web/src/content/recipes/soupless-tantanmen-sichuan-style-mit-vegetarischem-hack.md) | – ∅ 100g vegetarischer Hack (alternativ: Sojahack, Tofu, Planted Chicken, Bulgur, Linsen... ) _(100g vegetarischer Hack (alternativ: Sojahack, Tofu, Planted Chicken, Bulgur, Linsen... ))_ | 100 **g** vegetarischer Hack (alternativ: Sojahack, Tofu, Planted Chicken, Bulgur, Linsen... ) _(100g vegetarischer Hack (alternativ: Sojahack, Tofu, Planted Chicken, Bulgur, Linsen... ))_ |
| [soupless-tantanmen-sichuan-style-mit-vegetarischem-hack.md](../apps/web/src/content/recipes/soupless-tantanmen-sichuan-style-mit-vegetarischem-hack.md) | – ∅ 50g mais aus der dose _(50g mais aus der dose)_ | 50 **g** mais aus der dose _(50g mais aus der dose)_ |
| [soupless-tantanmen-sichuan-style-mit-vegetarischem-hack.md](../apps/web/src/content/recipes/soupless-tantanmen-sichuan-style-mit-vegetarischem-hack.md) | – ∅ 5g Erdnüsse, gestossen _(5g Erdnüsse, gestossen)_ | 5 **g** Erdnüsse, gestossen _(5g Erdnüsse, gestossen)_ |
| [spatzli-mit-tomaten.md](../apps/web/src/content/recipes/spatzli-mit-tomaten.md) | – ∅ 2 Lorbeerblätter _(– 2 Lorbeerblätter)_ | 2 ∅ Lorbeerblätter _(– 2 Lorbeerblätter)_ |
| [tacos-mit-panierten-pilzen-oder-tofuschnitzeln-und-hot-sauce.md](../apps/web/src/content/recipes/tacos-mit-panierten-pilzen-oder-tofuschnitzeln-und-hot-sauce.md) | – ∅ 200g Austernpilze _(200g Austernpilze)_ | 200 **g** Austernpilze _(200g Austernpilze)_ |
| [vegane-schnitzel-mit-saitan-und-jackfruit.md](../apps/web/src/content/recipes/vegane-schnitzel-mit-saitan-und-jackfruit.md) | – ∅ 180g Weizengluten _(180g Weizengluten)_ | 180 **g** Weizengluten _(180g Weizengluten)_ |
| [vegane-schnitzel-mit-saitan-und-jackfruit.md](../apps/web/src/content/recipes/vegane-schnitzel-mit-saitan-und-jackfruit.md) | – ∅ 30g Apfelessig _(30g Apfelessig)_ | 30 **g** Apfelessig _(30g Apfelessig)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | – ∅ ca. 5 bis 6 cm Ingwer _(ca. 5 bis 6 cm Ingwer)_ | 6 **cm** Ingwer _(ca., 5–6)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | – ∅ ca. 60 ml Weissweinessig _(ca. 60 ml Weissweinessig)_ | 60 **ml** Weissweinessig _(ca.)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | – ∅ ca. 30 ml Wasser _(ca. 30 ml Wasser)_ | 30 **ml** Wasser _(ca.)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | – ∅ ca. 2 Esslöffel Tomatenkonzentrat _(ca. 2 Esslöffel Tomatenkonzentrat)_ | 2 **EL** Tomatenkonzentrat _(ca.)_ |
| [vegiburger-mit-patty-auf-pilzbasis.md](../apps/web/src/content/recipes/vegiburger-mit-patty-auf-pilzbasis.md) | – ∅ 3g Xanthan (optional) _(3g Xanthan (optional))_ | 3 **g** Xanthan (optional) _(3g Xanthan (optional))_ |
| [vegiburger-mit-patty-auf-pilzbasis.md](../apps/web/src/content/recipes/vegiburger-mit-patty-auf-pilzbasis.md) | – ∅ 1–2 TL Zitronen- oder Apfelessig (ca. 5–10 ml) _(1–2 TL Zitronen- oder Apfelessig (ca. 5–10 ml))_ | 2 **TL** Zitronen- oder Apfelessig (ca. 5–10 ml) _(1–2)_ |

### Zutat als Einheit (33)

| Rezept | Vorher | Nachher |
|---|---|---|
| [11-pflanzen-orzo.md](../apps/web/src/content/recipes/11-pflanzen-orzo.md) | 2 **Paprika** (verschiedene Farben), entkernt und dünn geschnitten _(2 Paprika (verschiedene Farben), entkernt und dünn geschnitten)_ | 2 ∅ Paprika (verschiedene Farben), entkernt und dünn geschnitten _(2 Paprika (verschiedene Farben), entkernt und dünn geschnitten)_ |
| [arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md](../apps/web/src/content/recipes/arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md) | 2 **Knoblauchzehen** sehr fein gehakt _(2 Knoblauchzehen sehr fein gehakt)_ | 2 ∅ Knoblauchzehen sehr fein gehakt _(2 Knoblauchzehen sehr fein gehakt)_ |
| [auberginen-curry.md](../apps/web/src/content/recipes/auberginen-curry.md) | 2 **Chili** de Arbol _(2 Chili de Arbol)_ | 2 ∅ Chili de Arbol _(2 Chili de Arbol)_ |
| [chicken-with-cashew-nuts.md](../apps/web/src/content/recipes/chicken-with-cashew-nuts.md) | 1 **Peperoni** (am besten Grün, Gelb, Rot) in grobe Stücke von ca 2 bis 3 cm. _(1 Peperoni (am besten Grün, Gelb, Rot) in grobe Stücke von ca 2 bis 3 cm.)_ | 1 ∅ Peperoni (am besten Grün, Gelb, Rot) in grobe Stücke von ca 2 bis 3 cm. _(1 Peperoni (am besten Grün, Gelb, Rot) in grobe Stücke von ca 2 bis 3 cm.)_ |
| [chicken-with-cashew-nuts.md](../apps/web/src/content/recipes/chicken-with-cashew-nuts.md) | 1 **Brokkoli** (Optional) _(1 Brokkoli (optional))_ | 1 ∅ Brokkoli (Optional) _(1 Brokkoli (optional))_ |
| [chili-sin-carne.md](../apps/web/src/content/recipes/chili-sin-carne.md) | 3 **Chilis** (bzw. je nach gewünschter schärfe) _(3 Chilis (bzw. je nach gewünschter schärfe))_ | 3 ∅ Chilis (bzw. je nach gewünschter schärfe) _(3 Chilis (bzw. je nach gewünschter schärfe))_ |
| [chilicrisp-chiliol-mit-gehackten-erdnussen.md](../apps/web/src/content/recipes/chilicrisp-chiliol-mit-gehackten-erdnussen.md) | 5 **Wacholderbeeren** (Optional) _(5 Wacholderbeeren (optional))_ | 5 ∅ Wacholderbeeren (Optional) _(5 Wacholderbeeren (optional))_ |
| [deconstructed-falafel.md](../apps/web/src/content/recipes/deconstructed-falafel.md) | 1 **Knoblauchzehe** fein gehackt _(1 Knoblauchzehe fein gehackt)_ | 1 ∅ Knoblauchzehe fein gehackt _(1 Knoblauchzehe fein gehackt)_ |
| [falafal-mit-salaten.md](../apps/web/src/content/recipes/falafal-mit-salaten.md) | 2 **Tomaten** fein gehackt _(2 Tomaten fein gehackt)_ | 2 ∅ Tomaten fein gehackt _(2 Tomaten fein gehackt)_ |
| [gemischter-kichererbsensalat-mit-tahini-dressing.md](../apps/web/src/content/recipes/gemischter-kichererbsensalat-mit-tahini-dressing.md) | 2 **Zitronen** (saft) _(2 Zitronen (Saft))_ | 2 ∅ Zitronen (saft) _(2 Zitronen (Saft))_ |
| [gong-bao-ji-ding-meets-chicken-with-cashew-nuts.md](../apps/web/src/content/recipes/gong-bao-ji-ding-meets-chicken-with-cashew-nuts.md) | 1 **Peperoni** (am besten Grün, Gelb, Rot) in grobe Stücke von ca 2 bis 3 cm. _(1 Peperoni (am besten Grün, Gelb, Rot) in grobe Stücke von ca 2 bis 3 cm.)_ | 1 ∅ Peperoni (am besten Grün, Gelb, Rot) in grobe Stücke von ca 2 bis 3 cm. _(1 Peperoni (am besten Grün, Gelb, Rot) in grobe Stücke von ca 2 bis 3 cm.)_ |
| [green-curry.md](../apps/web/src/content/recipes/green-curry.md) | 1 **Brokkoli** (ca. 8-10 Minuten mitkochen) _(1 Brokkoli (ca. 8-10 Minuten mitkochen))_ | 1 ∅ Brokkoli (ca. 8-10 Minuten mitkochen) _(1 Brokkoli (ca. 8-10 Minuten mitkochen))_ |
| [in-miso-geschmorte-weisse-spargeln.md](../apps/web/src/content/recipes/in-miso-geschmorte-weisse-spargeln.md) | 8 **Spargeln** (weisse) _(8 Spargeln (weisse))_ | 8 ∅ Spargeln (weisse) _(8 Spargeln (weisse))_ |
| [kichererbsen-spinat.md](../apps/web/src/content/recipes/kichererbsen-spinat.md) | 4 **Knoblauchzehen** in Scheiben geschnitten _(4 Knoblauchzehen in Scheiben geschnitten)_ | 4 ∅ Knoblauchzehen in Scheiben geschnitten _(4 Knoblauchzehen in Scheiben geschnitten)_ |
| [lahmacun.md](../apps/web/src/content/recipes/lahmacun.md) | 1 **Spitzpaprika** oder Peperoni, sehr fein gehackt (optional) _(1 Spitzpaprika oder Peperoni, sehr fein gehackt (optional))_ | 1 ∅ Spitzpaprika oder Peperoni, sehr fein gehackt (optional) _(1 Spitzpaprika oder Peperoni, sehr fein gehackt (optional))_ |
| [lahmacun.md](../apps/web/src/content/recipes/lahmacun.md) | 2 **Zwiebel** (gerieben, oder gemixt) _(2 Zwiebel (gerieben, oder gemixt))_ | 2 ∅ Zwiebel (gerieben, oder gemixt) _(2 Zwiebel (gerieben, oder gemixt))_ |
| [papayasalat-mit-kohlrabi-anstatt-papaya.md](../apps/web/src/content/recipes/papayasalat-mit-kohlrabi-anstatt-papaya.md) | 1 **Limette** (saft) _(1 Limette (saft))_ | 1 ∅ Limette (saft) _(1 Limette (saft))_ |
| [pilzsauce-mit-getrockneten-pilzen.md](../apps/web/src/content/recipes/pilzsauce-mit-getrockneten-pilzen.md) | 1 **Zwiebel** fein gehackt _(1 Zwiebel fein gehackt)_ | 1 ∅ Zwiebel fein gehackt _(1 Zwiebel fein gehackt)_ |
| [pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md](../apps/web/src/content/recipes/pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md) | 2 **Pelati** (aus der Dose, ca. 300g) _(2 Pelati (aus der Dose, ca. 300g))_ | 2 ∅ Pelati (aus der Dose, ca. 300g) _(2 Pelati (aus der Dose, ca. 300g))_ |
| [reisbowl.md](../apps/web/src/content/recipes/reisbowl.md) | 1 **Brokkoli** und/oder Blumenkohl, Röschen abgetrennt _(1 Brokkoli und/oder Blumenkohl, Röschen abgetrennt)_ | 1 ∅ Brokkoli und/oder Blumenkohl, Röschen abgetrennt _(1 Brokkoli und/oder Blumenkohl, Röschen abgetrennt)_ |
| [shakshuka.md](../apps/web/src/content/recipes/shakshuka.md) | 1 **Chili** (Optional) _(1 Chili (optional))_ | 1 ∅ Chili (Optional) _(1 Chili (optional))_ |
| [spaghettoni-aglio-e-olio.md](../apps/web/src/content/recipes/spaghettoni-aglio-e-olio.md) | 1 **Knoblauchzehe** pro Portion Spaghetti, sehr fein gehakt _(1 Knoblauchzehe pro Portion Spaghetti, sehr fein gehakt)_ | 1 ∅ Knoblauchzehe pro Portion Spaghetti, sehr fein gehakt _(1 Knoblauchzehe pro Portion Spaghetti, sehr fein gehakt)_ |
| [spaghettoni-mit-gerostetem-blumenkohl.md](../apps/web/src/content/recipes/spaghettoni-mit-gerostetem-blumenkohl.md) | 1 **Blumenkohl** (klein), in kleinen Röschen _(1 Blumenkohl (klein), in kleinen Röschen)_ | 1 ∅ Blumenkohl (klein), in kleinen Röschen _(1 Blumenkohl (klein), in kleinen Röschen)_ |
| [susskartoffel-chill.md](../apps/web/src/content/recipes/susskartoffel-chill.md) | 2 **Zwiebeln** in grobe Würfel _(2 Zwiebeln in grobe Würfel)_ | 2 ∅ Zwiebeln in grobe Würfel _(2 Zwiebeln in grobe Würfel)_ |
| [susskartoffel-chill.md](../apps/web/src/content/recipes/susskartoffel-chill.md) | 3 **Knoblauchzehen** in feine Scheiben _(3 Knoblauchzehen in feine Scheiben)_ | 3 ∅ Knoblauchzehen in feine Scheiben _(3 Knoblauchzehen in feine Scheiben)_ |
| [tomatensauce-mit-gerostetem-tomaten-und-peperoni.md](../apps/web/src/content/recipes/tomatensauce-mit-gerostetem-tomaten-und-peperoni.md) | 1 **Peperoni** (Optional) _(1 Peperoni (Optional))_ | 1 ∅ Peperoni (Optional) _(1 Peperoni (Optional))_ |
| [vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md](../apps/web/src/content/recipes/vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md) | 1 **Eigelb** (Optional) _(1 Eigelb (optional))_ | 1 ∅ Eigelb (Optional) _(1 Eigelb (optional))_ |
| [vegetarische-paella.md](../apps/web/src/content/recipes/vegetarische-paella.md) | 1 **Zwiebel** fein gewürfelt _(1 Zwiebel fein gewürfelt)_ | 1 ∅ Zwiebel fein gewürfelt _(1 Zwiebel fein gewürfelt)_ |
| [vegetarische-paella.md](../apps/web/src/content/recipes/vegetarische-paella.md) | 2 **Tomaten** (alternativ 1 Tomate aus der Dose oder etwas Tomatenkonzentrat) _(2 Tomaten (alternativ 1 Tomate aus der Dose oder etwas Tomatenkonzentrat))_ | 2 ∅ Tomaten (alternativ 1 Tomate aus der Dose oder etwas Tomatenkonzentrat) _(2 Tomaten (alternativ 1 Tomate aus der Dose oder etwas Tomatenkonzentrat))_ |
| [vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md](../apps/web/src/content/recipes/vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md) | 3 **Kartoffeln** geviertelt _(3 Kartoffeln geviertelt)_ | 3 ∅ Kartoffeln geviertelt _(3 Kartoffeln geviertelt)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 1 **Tofu** in kleinen Würfeln (zu vor ca. 30 Minuten gepresst und in Salzwasser eingelegt) _(1 Tofu in kleinen Würfeln (zu vor ca. 30 Minuten gepresst und in Salzwasser eingelegt))_ | 1 ∅ Tofu in kleinen Würfeln (zu vor ca. 30 Minuten gepresst und in Salzwasser eingelegt) _(1 Tofu in kleinen Würfeln (zu vor ca. 30 Minuten gepresst und in Salzwasser eingelegt))_ |
| [vegi-bolognese.md](../apps/web/src/content/recipes/vegi-bolognese.md) | 2 **Lorberblätter** (Optional) _(2 Lorberblätter (optional))_ | 2 ∅ Lorberblätter (Optional) _(2 Lorberblätter (optional))_ |
| [warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md](../apps/web/src/content/recipes/warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md) | 1 **Brokkoli** und/oder Blumenkohl _(1 Brokkoli und/oder Blumenkohl)_ | 1 ∅ Brokkoli und/oder Blumenkohl _(1 Brokkoli und/oder Blumenkohl)_ |

### Adjektiv als Einheit (33)

| Rezept | Vorher | Nachher |
|---|---|---|
| [allarrabbiata.md](../apps/web/src/content/recipes/allarrabbiata.md) | 2 **frische** Chilis (bzw. je nach gewünschter Schärfe/Geschmack) _(2 frische Chilis (bzw. je nach gewünschter Schärfe/Geschmack))_ | 2 ∅ frische Chilis (bzw. je nach gewünschter Schärfe/Geschmack) _(2 frische Chilis (bzw. je nach gewünschter Schärfe/Geschmack))_ |
| [auberginen-curry.md](../apps/web/src/content/recipes/auberginen-curry.md) | 6 **frische** Tomaten, püriert oder 1 kleine Büchse Pelati _(6 frische Tomaten, püriert oder 1 kleine Büchse Pelati)_ | 6 ∅ frische Tomaten, püriert oder 1 kleine Büchse Pelati _(6 frische Tomaten, püriert oder 1 kleine Büchse Pelati)_ |
| [avocado-creme-zb-fur-tacos.md](../apps/web/src/content/recipes/avocado-creme-zb-fur-tacos.md) | 10 **frischer** Koriander _(10 frischer Koriander)_ | 10 ∅ frischer Koriander _(10 frischer Koriander)_ |
| [bbq-sauce-chinesisch-inspiriert.md](../apps/web/src/content/recipes/bbq-sauce-chinesisch-inspiriert.md) | 16 **Brauner** Zucker (oder 14 g Zucker + 2 g Ahornsirup) _(16 Brauner Zucker (oder 14 g Zucker + 2 g Ahornsirup))_ | 16 ∅ Brauner Zucker (oder 14 g Zucker + 2 g Ahornsirup) _(16 Brauner Zucker (oder 14 g Zucker + 2 g Ahornsirup))_ |
| [bbq-sauce.md](../apps/web/src/content/recipes/bbq-sauce.md) | 12.5 **Brauner** Zucker (oder 12 g Zucker + 1 g Ahornsirup) _(12.5 Brauner Zucker (oder 12 g Zucker + 1 g Ahornsirup))_ | 12.5 ∅ Brauner Zucker (oder 12 g Zucker + 1 g Ahornsirup) _(12.5 Brauner Zucker (oder 12 g Zucker + 1 g Ahornsirup))_ |
| [blumenkohlsalat-mit-kichererbsen.md](../apps/web/src/content/recipes/blumenkohlsalat-mit-kichererbsen.md) | 1 **rote** Zwiebel, in 1 cm dicke Scheiben geschnitten _(1 rote Zwiebel, in 1 cm dicke Scheiben geschnitten)_ | 1 ∅ rote Zwiebel, in 1 cm dicke Scheiben geschnitten _(1 rote Zwiebel, in 1 cm dicke Scheiben geschnitten)_ |
| [clear-style-ramen-mediterranean-lemon.md](../apps/web/src/content/recipes/clear-style-ramen-mediterranean-lemon.md) | 3 **getrocknete** Tomaten _(3 getrocknete Tomaten)_ | 3 ∅ getrocknete Tomaten _(3 getrocknete Tomaten)_ |
| [familienmenu-einfaches-linsendahl.md](../apps/web/src/content/recipes/familienmenu-einfaches-linsendahl.md) | 2 **rote** Zwiebeln _(2 rote Zwiebeln)_ | 2 ∅ rote Zwiebeln _(2 rote Zwiebeln)_ |
| [fenchel-mit-tofu-an-zitronensauce.md](../apps/web/src/content/recipes/fenchel-mit-tofu-an-zitronensauce.md) | 1 **rote** Zwiebel, sehr fein gehackt _(1 rote Zwiebel, sehr fein gehackt)_ | 1 ∅ rote Zwiebel, sehr fein gehackt _(1 rote Zwiebel, sehr fein gehackt)_ |
| [garlic-tofu-a-la-garlic-shrimps-chili-ol.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-chili-ol.md) | 1 **frische** Chili, halbiert, entkernt in feine Ringe _(1 frische Chili, halbiert, entkernt in feine Ringe)_ | 1 ∅ frische Chili, halbiert, entkernt in feine Ringe _(1 frische Chili, halbiert, entkernt in feine Ringe)_ |
| [gefullte-auberginenrollen-mit-curry-kokos-dal.md](../apps/web/src/content/recipes/gefullte-auberginenrollen-mit-curry-kokos-dal.md) | 2 **rote** Chilischoten, fein gehackt _(2 rote Chilischoten, fein gehackt)_ | 2 ∅ rote Chilischoten, fein gehackt _(2 rote Chilischoten, fein gehackt)_ |
| [gefullte-auberginenrollen-mit-curry-kokos-dal.md](../apps/web/src/content/recipes/gefullte-auberginenrollen-mit-curry-kokos-dal.md) | 30 **frische** Curryblätter (nach Belieben) _(30 frische Curryblätter (nach Belieben))_ | 30 ∅ frische Curryblätter (nach Belieben) _(30 frische Curryblätter (nach Belieben))_ |
| [gemischter-kichererbsensalat-mit-tahini-dressing.md](../apps/web/src/content/recipes/gemischter-kichererbsensalat-mit-tahini-dressing.md) | 2 **libanesische** Gurken, entkernt und gewürfelt _(2 libanesische Gurken, entkernt und gewürfelt)_ | 2 ∅ libanesische Gurken, entkernt und gewürfelt _(2 libanesische Gurken, entkernt und gewürfelt)_ |
| [gemischter-kichererbsensalat-mit-tahini-dressing.md](../apps/web/src/content/recipes/gemischter-kichererbsensalat-mit-tahini-dressing.md) | 1 **rote** Zwiebel, gewürfelt _(1 rote Zwiebel, gewürfelt)_ | 1 ∅ rote Zwiebel, gewürfelt _(1 rote Zwiebel, gewürfelt)_ |
| [ginger-sesame-tofu.md](../apps/web/src/content/recipes/ginger-sesame-tofu.md) | 1 **rote** Peperoni, in groben Stücken _(1 rote Peperoni, in groben Stücken)_ | 1 ∅ rote Peperoni, in groben Stücken _(1 rote Peperoni, in groben Stücken)_ |
| [ginger-sesame-tofu.md](../apps/web/src/content/recipes/ginger-sesame-tofu.md) | 1 **rote** Zwiebel, in groben Stücken _(1 rote Zwiebel, in groben Stücken)_ | 1 ∅ rote Zwiebel, in groben Stücken _(1 rote Zwiebel, in groben Stücken)_ |
| [kindertaugliches-rotwein-ragout.md](../apps/web/src/content/recipes/kindertaugliches-rotwein-ragout.md) | 1 **rote** Paprika, in mittel grosse Stücke _(1 rote Paprika, in mittel grosse Stücke)_ | 1 ∅ rote Paprika, in mittel grosse Stücke _(1 rote Paprika, in mittel grosse Stücke)_ |
| [panzanella-mit-linsen-und-gegrillten-pfirsichen.md](../apps/web/src/content/recipes/panzanella-mit-linsen-und-gegrillten-pfirsichen.md) | 1 **rote** Zwiebel, in feine Ringe, 15 Minuten in Eiswasser _(1 rote Zwiebel, in feine Ringe, 15 Minuten in Eiswasser)_ | 1 ∅ rote Zwiebel, in feine Ringe, 15 Minuten in Eiswasser _(1 rote Zwiebel, in feine Ringe, 15 Minuten in Eiswasser)_ |
| [pilzlasagne-optional-mit-spinat.md](../apps/web/src/content/recipes/pilzlasagne-optional-mit-spinat.md) | 2 **getrocknete** rote Chilischoten, grob gehackt (entkernt, wenn es weniger scharf sein soll) _(2 getrocknete rote Chilischoten, grob gehackt (entkernt, wenn es weniger scharf sein soll))_ | 2 ∅ getrocknete rote Chilischoten, grob gehackt (entkernt, wenn es weniger scharf sein soll) _(2 getrocknete rote Chilischoten, grob gehackt (entkernt, wenn es weniger scharf sein soll))_ |
| [pizza-chiliol.md](../apps/web/src/content/recipes/pizza-chiliol.md) | 10 **getrocknete** Chilis (Arbol), in Mixer zu Flocken verarbeitet _(10 getrocknete Chilis (Arbol), in Mixer zu Flocken verarbeitet)_ | 10 ∅ getrocknete Chilis (Arbol), in Mixer zu Flocken verarbeitet _(10 getrocknete Chilis (Arbol), in Mixer zu Flocken verarbeitet)_ |
| [rayu-chiliol.md](../apps/web/src/content/recipes/rayu-chiliol.md) | 1 **rote** Zwiebel, halbiert, und in ringe _(1 rote Zwiebel, halbiert, und in ringe)_ | 1 ∅ rote Zwiebel, halbiert, und in ringe _(1 rote Zwiebel, halbiert, und in ringe)_ |
| [risotto-mit-rotkabis-orange-und-mascarpone-safran-creme.md](../apps/web/src/content/recipes/risotto-mit-rotkabis-orange-und-mascarpone-safran-creme.md) | 1 **rote** Zwiebel _(1 rote Zwiebel)_ | 1 ∅ rote Zwiebel _(1 rote Zwiebel)_ |
| [risotto-mit-spargeln.md](../apps/web/src/content/recipes/risotto-mit-spargeln.md) | 5 **Grüne** Spargeln _(5 Grüne Spargeln)_ | 5 ∅ Grüne Spargeln _(5 Grüne Spargeln)_ |
| [shakshuka.md](../apps/web/src/content/recipes/shakshuka.md) | 1 **gelbe** Spitzpaprika, halbiert, in feine Streifen _(1 gelbe Spitzpaprika, halbiert, in feine Streifen)_ | 1 ∅ gelbe Spitzpaprika, halbiert, in feine Streifen _(1 gelbe Spitzpaprika, halbiert, in feine Streifen)_ |
| [spaghettoni-aglio-e-olio.md](../apps/web/src/content/recipes/spaghettoni-aglio-e-olio.md) | 1 **frische** Chili (Optional) _(1 frische Chili (Optional))_ | 1 ∅ frische Chili (Optional) _(1 frische Chili (Optional))_ |
| [spatzli-mit-tomaten.md](../apps/web/src/content/recipes/spatzli-mit-tomaten.md) | 1 **getrocknete** Chili, entkernt _(1 getrocknete Chili, entkernt)_ | 1 ∅ getrocknete Chili, entkernt _(1 getrocknete Chili, entkernt)_ |
| [stroganoff-mit-pilzen.md](../apps/web/src/content/recipes/stroganoff-mit-pilzen.md) | 1 **rote** Zwiebel, halbiert, dann in feine Scheiben/Ringe _(1 rote Zwiebel, halbiert, dann in feine Scheiben/Ringe)_ | 1 ∅ rote Zwiebel, halbiert, dann in feine Scheiben/Ringe _(1 rote Zwiebel, halbiert, dann in feine Scheiben/Ringe)_ |
| [susskartoffel-chill.md](../apps/web/src/content/recipes/susskartoffel-chill.md) | 3 **frische** Chilis _(3 frische Chilis)_ | 3 ∅ frische Chilis _(3 frische Chilis)_ |
| [vegetarische-capuns.md](../apps/web/src/content/recipes/vegetarische-capuns.md) | 2 **frische** Eier _(2 frische Eier)_ | 2 ∅ frische Eier _(2 frische Eier)_ |
| [vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md](../apps/web/src/content/recipes/vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md) | 4 **Rote** Zwiebeln, fein gehackt _(4 Rote Zwiebeln fein gehackt)_ | 4 ∅ Rote Zwiebeln, fein gehackt _(4 Rote Zwiebeln fein gehackt)_ |
| [vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md](../apps/web/src/content/recipes/vegetarisches-tatar-mit-konfierten-tomaten-und-auberginen.md) | 1 **rote** Zwiebel, sehr fein gehackt _(1 rote Zwiebel, sehr fein gehackt)_ | 1 ∅ rote Zwiebel, sehr fein gehackt _(1 rote Zwiebel, sehr fein gehackt)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 2 **grüne** Kardamomkapseln _(2 grüne Kardamomkapseln)_ | 2 ∅ grüne Kardamomkapseln _(2 grüne Kardamomkapseln)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 1 **frische** Tomate _(1 frische Tomate)_ | 1 ∅ frische Tomate _(1 frische Tomate)_ |

### Grösse als Einheit (31)

| Rezept | Vorher | Nachher |
|---|---|---|
| [arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md](../apps/web/src/content/recipes/arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md) | 3 **grosse** Prisen Salz _(3 grosse Prisen Salz)_ | 3 **Prise** Salz _(grosse)_ |
| [baked-beans-griechisch-inspiriert.md](../apps/web/src/content/recipes/baked-beans-griechisch-inspiriert.md) | 1 **grosse** Zwiebel Rot, fein gewürfelt _(1 grosse Zwiebel Rot, fein gewürfelt)_ | 1 ∅ Zwiebel Rot, fein gewürfelt _(grosse)_ |
| [chicken-with-cashew-nuts.md](../apps/web/src/content/recipes/chicken-with-cashew-nuts.md) | 1 **grosse** Zwiebel in grobe Stücke _(1 grosse Zwiebel in grobe Stücke)_ | 1 ∅ Zwiebel in grobe Stücke _(grosse)_ |
| [chicken-with-cashew-nuts.md](../apps/web/src/content/recipes/chicken-with-cashew-nuts.md) | 8 **grosse** getrocknete Chilis, entkernt, in 1 cm Stücke _(8 grosse getrocknete Chilis, entkernt, in 1 cm Stücke)_ | 8 ∅ getrocknete Chilis, entkernt, in 1 cm Stücke _(grosse)_ |
| [chilicrisp-chiliol-mit-gehackten-erdnussen.md](../apps/web/src/content/recipes/chilicrisp-chiliol-mit-gehackten-erdnussen.md) | 2 **kleine** Zimtstangen _(2 kleine Zimtstangen)_ | 2 ∅ Zimtstangen _(kleine)_ |
| [chilicrisp-chiliol-mit-gehackten-erdnussen.md](../apps/web/src/content/recipes/chilicrisp-chiliol-mit-gehackten-erdnussen.md) | 1 **mittelere** Zwiebel, fein gehackt _(1 mittelere Zwiebel, fein gehackt)_ | 1 ∅ Zwiebel, fein gehackt _(mittelere)_ |
| [empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md](../apps/web/src/content/recipes/empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md) | 1 **kleine** Zwiebel, fein gehackt _(1 kleine Zwiebel, fein gehackt)_ | 1 ∅ Zwiebel, fein gehackt _(kleine)_ |
| [empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md](../apps/web/src/content/recipes/empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md) | 2 **grosse** Prisen Salz _(2 grosse Prisen Salz)_ | 2 **Prise** Salz _(grosse)_ |
| [falafal-mit-salaten.md](../apps/web/src/content/recipes/falafal-mit-salaten.md) | 2 **kleine** Gurken, klein Gewürfelt _(2 kleine Gurken, klein Gewürfelt)_ | 2 ∅ Gurken, klein Gewürfelt _(kleine)_ |
| [gong-bao-ji-ding-meets-chicken-with-cashew-nuts.md](../apps/web/src/content/recipes/gong-bao-ji-ding-meets-chicken-with-cashew-nuts.md) | 1 **grosse** Zwiebel in grobe Stücke _(1 grosse Zwiebel in grobe Stücke)_ | 1 ∅ Zwiebel in grobe Stücke _(grosse)_ |
| [gong-bao-ji-ding-meets-chicken-with-cashew-nuts.md](../apps/web/src/content/recipes/gong-bao-ji-ding-meets-chicken-with-cashew-nuts.md) | 8 **grosse** getrocknete Chilis, entkernt, in 1 cm Stücke _(8 grosse getrocknete Chilis, entkernt, in 1 cm Stücke)_ | 8 ∅ getrocknete Chilis, entkernt, in 1 cm Stücke _(grosse)_ |
| [homemade-ketchup.md](../apps/web/src/content/recipes/homemade-ketchup.md) | 1 **kleine** Zwiebel, grob gehackt _(1 kleine Zwiebel, grob gehackt)_ | 1 ∅ Zwiebel, grob gehackt _(kleine)_ |
| [im-ganzen-gerosteter-blumenkohl.md](../apps/web/src/content/recipes/im-ganzen-gerosteter-blumenkohl.md) | 1 **kleine** Knoblauchzehe, zerdrückt _(1 kleine Knoblauchzehe, zerdrückt)_ | 1 ∅ Knoblauchzehe, zerdrückt _(kleine)_ |
| [karotten-auf-bohnenpuree.md](../apps/web/src/content/recipes/karotten-auf-bohnenpuree.md) | 1 **grosse** Zwiebeln, fein geschnitten _(1 grosse Zwiebeln, fein geschnitten)_ | 1 ∅ Zwiebeln, fein geschnitten _(grosse)_ |
| [kichererbsen-spinat.md](../apps/web/src/content/recipes/kichererbsen-spinat.md) | 1 **kleine** Zwiebeln, fein gehakt _(1 kleine Zwiebeln, fein gehakt)_ | 1 ∅ Zwiebeln, fein gehakt _(kleine)_ |
| [papayasalat-mit-kohlrabi-anstatt-papaya.md](../apps/web/src/content/recipes/papayasalat-mit-kohlrabi-anstatt-papaya.md) | 1 **grosser** Kohlrabi, in Julienne geschnitten _(1 grosser Kohlrabi, in Julienne geschnitten)_ | 1 ∅ Kohlrabi, in Julienne geschnitten _(grosser)_ |
| [pasta-mit-karamellisierten-zwiebeln.md](../apps/web/src/content/recipes/pasta-mit-karamellisierten-zwiebeln.md) | 1 **grosse** Zwiebel, dünn geschnitten _(1 grosse Zwiebel, dünn geschnitten)_ | 1 ∅ Zwiebel, dünn geschnitten _(grosse)_ |
| [risotto-mit-frischen-steinpilzen.md](../apps/web/src/content/recipes/risotto-mit-frischen-steinpilzen.md) | 2 **grosse** Steinpilze, Stile gewürfelt, Kappe in Scheiben _(2 grosse Steinpilze, Stile gewürfelt, Kappe in Scheiben)_ | 2 ∅ Steinpilze, Stile gewürfelt, Kappe in Scheiben _(grosse)_ |
| [risotto-mit-lauch-und-fenchel.md](../apps/web/src/content/recipes/risotto-mit-lauch-und-fenchel.md) | 1 **grosse** Zwiebel _(1 grosse Zwiebel)_ | 1 ∅ Zwiebel _(grosse)_ |
| [stroganoff-mit-pilzen.md](../apps/web/src/content/recipes/stroganoff-mit-pilzen.md) | 2 **grosse** Prisen Salz _(2 grosse Prisen Salz)_ | 2 **Prise** Salz _(grosse)_ |
| [stroganoff-mit-pilzen.md](../apps/web/src/content/recipes/stroganoff-mit-pilzen.md) | 3 **kleine** Essiggurken, in kleinen Scheiben _(3 kleine Essiggurken, in kleinen Scheiben)_ | 3 ∅ Essiggurken, in kleinen Scheiben _(kleine)_ |
| [susskartoffel-chill.md](../apps/web/src/content/recipes/susskartoffel-chill.md) | 1 **kleine** Zimtstange _(1 kleine Zimtstange)_ | 1 ∅ Zimtstange _(kleine)_ |
| [vegetarische-capuns.md](../apps/web/src/content/recipes/vegetarische-capuns.md) | 10 **grosse** Mangoldblätter, blanchiert (alternativ Weinblätter oder Wirzblätter verwenden) _(10 grosse Mangoldblätter, blanchiert (alternativ Weinblätter oder Wirzblätter verwenden))_ | 10 ∅ Mangoldblätter, blanchiert (alternativ Weinblätter oder Wirzblätter verwenden) _(grosse)_ |
| [vegetarische-hacktatschli.md](../apps/web/src/content/recipes/vegetarische-hacktatschli.md) | 1 **grosser** Bund Petersilie, sehr fein gehackt _(1 grosser Bund Petersilie, sehr fein gehackt)_ | 1 **Bund** Petersilie, sehr fein gehackt _(grosser)_ |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | 1 **kleine** Zimtstange, in Pfanne kurz geröstet _(1 kleine Zimtstange, in Pfanne kurz geröstet)_ | 1 ∅ Zimtstange, in Pfanne kurz geröstet _(kleine)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | 1 **kleiner** Schuss Ahornsirup _(1 kleiner Schuss Ahornsirup)_ | 1 **Schuss** Ahornsirup _(kleiner)_ |
| [vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md](../apps/web/src/content/recipes/vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md) | 2 **kleine** Dosen Mais oder 1 Mais ganz in ca. 2 cm dicke Scheiben geschnitten _(2 kleine Dosen Mais oder 1 Mais ganz in ca. 2 cm dicke Scheiben geschnitten)_ | 2 **Dose** Mais oder 1 Mais ganz in ca. 2 cm dicke Scheiben geschnitten _(kleine)_ |
| [vegetarischer-shepards-pie.md](../apps/web/src/content/recipes/vegetarischer-shepards-pie.md) | 1 **grosse** Zwiebeln, fein gehackt _(1 grosse Zwiebeln, fein gehackt)_ | 1 ∅ Zwiebeln, fein gehackt _(grosse)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 1 **kleine** Zimtstange _(1 kleine Zimtstange)_ | 1 ∅ Zimtstange _(kleine)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 2 **mittlere** Zwiebeln sehr fein gewürfelt, oder gemixt _(2 mittlere Zwiebeln sehr fein gewürfelt, oder gemixt)_ | 2 ∅ Zwiebeln sehr fein gewürfelt, oder gemixt _(mittlere)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 1 **grosse** Prise Salz _(1 grosse Prise Salz)_ | 1 **Prise** Salz _(grosse)_ |

### Mengenbereich (30)

| Rezept | Vorher | Nachher |
|---|---|---|
| [auberginen-curry.md](../apps/web/src/content/recipes/auberginen-curry.md) | 1 **bis** 2 Teelöffel Zucker _(1 bis 2 Teelöffel Zucker)_ | 2 **TL** Zucker _(1–2)_ |
| [baguettes-fur-bahnmi.md](../apps/web/src/content/recipes/baguettes-fur-bahnmi.md) | 5 **bis** 6 g Hefe _(5 bis 6 g Hefe)_ | 6 **g** Hefe _(5–6)_ |
| [baked-beans.md](../apps/web/src/content/recipes/baked-beans.md) | 1 **bis** 2 grosse Zwiebeln Rot oder Weiss, fein gewürfelt _(1 bis 2 grosse Zwiebeln Rot oder Weiss, fein gewürfelt)_ | 2 ∅ Zwiebeln Rot oder Weiss, fein gewürfelt _(1–2, grosse)_ |
| [bratkartoffeln-im-ofen.md](../apps/web/src/content/recipes/bratkartoffeln-im-ofen.md) | 3 **bis** 4 Esslöffel Olivenöl _(3 bis 4 Esslöffel Olivenöl)_ | 4 **EL** Olivenöl _(3–4)_ |
| [bratkartoffeln-im-ofen.md](../apps/web/src/content/recipes/bratkartoffeln-im-ofen.md) | 3 **bis** 4 Knoblauchzehen _(3 bis 4 Knoblauchzehen)_ | 4 ∅ Knoblauchzehen _(3–4)_ |
| [bratkartoffeln-im-ofen.md](../apps/web/src/content/recipes/bratkartoffeln-im-ofen.md) | 1 **bis** 2 Zweige Rosmarin _(1 bis 2 Zweige Rosmarin)_ | 2 **Zweig** Rosmarin _(1–2)_ |
| [empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md](../apps/web/src/content/recipes/empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md) | 1 **bis** 2 Limetten (Saft), nach Geschmack _(1 bis 2 Limetten (Saft), nach Geschmack)_ | 2 ∅ Limetten (Saft), nach Geschmack _(1–2)_ |
| [focaccia.md](../apps/web/src/content/recipes/focaccia.md) | 2 **bis** 3 Zwiebeln, dünn geschnitten _(2 bis 3 Zwiebeln, dünn geschnitten)_ | 3 ∅ Zwiebeln, dünn geschnitten _(2–3)_ |
| [garlic-tofu-a-la-garlic-shrimps-chili-ol.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-chili-ol.md) | 1 **bis** 2 Räuchertofu oder normaler fester Tofu, in kleine Würfel _(1 bis 2 Räuchertofu oder normaler fester Tofu, in kleine Würfel)_ | 2 ∅ Räuchertofu oder normaler fester Tofu, in kleine Würfel _(1–2)_ |
| [gedunstete-pilze-in-weisswein-sauce-inspiriert-von-moules-frites.md](../apps/web/src/content/recipes/gedunstete-pilze-in-weisswein-sauce-inspiriert-von-moules-frites.md) | 2 **bis** 3 getrocknete Shiitakepilze, eingeweicht, in kleine Würfel _(2 bis 3 getrocknete Shiitakepilze, eingeweicht, in kleine Würfel)_ | 3 ∅ getrocknete Shiitakepilze, eingeweicht, in kleine Würfel _(2–3)_ |
| [gedunstete-pilze-in-weisswein-sauce-inspiriert-von-moules-frites.md](../apps/web/src/content/recipes/gedunstete-pilze-in-weisswein-sauce-inspiriert-von-moules-frites.md) | 1 **bis** 2 dl Rahm (optional) _(1 bis 2 dl Rahm (optional))_ | 2 **dl** Rahm (optional) _(1–2)_ |
| [gurken-salat-chinesisch.md](../apps/web/src/content/recipes/gurken-salat-chinesisch.md) | 1 **bis** 2 Esslöffel kaltes Wasser _(1 bis 2 Esslöffel kaltes Wasser)_ | 2 **EL** kaltes Wasser _(1–2)_ |
| [lahmacun.md](../apps/web/src/content/recipes/lahmacun.md) | 1 **bis** 1 Teelöffel Misopaste (optional) _(1/2 bis 1 Teelöffel Misopaste (optional))_ | 1 **TL** Misopaste (optional) _(1/2–1)_ |
| [lahmacun.md](../apps/web/src/content/recipes/lahmacun.md) | 1 **bis** 1 Teelöffel Chilipulver _(1/2 bis 1 Teelöffel Chilipulver)_ | 1 **TL** Chilipulver _(1/2–1)_ |
| [lahmacun.md](../apps/web/src/content/recipes/lahmacun.md) | 1 **bis** 2 getrocknete Pilze, fein gehackt _(1 bis 2 getrocknete Pilze, fein gehackt)_ | 2 ∅ getrocknete Pilze, fein gehackt _(1–2)_ |
| [lahmacun.md](../apps/web/src/content/recipes/lahmacun.md) | 1 **bis** 1 1/2 Teelöffel Salz _(1 bis 1 1/2 Teelöffel Salz)_ | 1.5 **TL** Salz _(1–1 1/2)_ |
| [papayasalat-mit-kohlrabi-anstatt-papaya.md](../apps/web/src/content/recipes/papayasalat-mit-kohlrabi-anstatt-papaya.md) | 2 **bis** 3 Schlangenbohnen, in Stücke von ca. 4 cm _(2 bis 3 Schlangenbohnen, in Stücke von ca. 4 cm)_ | 3 ∅ Schlangenbohnen, in Stücke von ca. 4 cm _(2–3)_ |
| [papayasalat-mit-kohlrabi-anstatt-papaya.md](../apps/web/src/content/recipes/papayasalat-mit-kohlrabi-anstatt-papaya.md) | 2 **bis** 3 Esslöffel Fischsauce _(2 bis 3 Esslöffel Fischsauce)_ | 3 **EL** Fischsauce _(2–3)_ |
| [pilzsauce-mit-getrockneten-pilzen.md](../apps/web/src/content/recipes/pilzsauce-mit-getrockneten-pilzen.md) | 1 **bis** 2 Prisen Thymian _(1 bis 2 Prisen Thymian)_ | 2 **Prise** Thymian _(1–2)_ |
| [pilzsauce-tine.md](../apps/web/src/content/recipes/pilzsauce-tine.md) | 2 **bis** 3 dl Gemüsebrühe _(2 bis 3 dl Gemüsebrühe)_ | 3 **dl** Gemüsebrühe _(2–3)_ |
| [pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md](../apps/web/src/content/recipes/pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md) | 3 **bis** 4 g flüssiger Honig _(3 bis 4 g flüssiger Honig)_ | 4 **g** flüssiger Honig _(3–4)_ |
| [reisbowl.md](../apps/web/src/content/recipes/reisbowl.md) | 1 **bis** 2 Knoblauchzehen, in feine Scheiben _(1 bis 2 Knoblauchzehen, in feine Scheiben)_ | 2 ∅ Knoblauchzehen, in feine Scheiben _(1–2)_ |
| [risotto-mit-lauch-und-fenchel.md](../apps/web/src/content/recipes/risotto-mit-lauch-und-fenchel.md) | 2 **bis** 3 Knoblauchzehen _(2 bis 3 Knoblauchzehen)_ | 3 ∅ Knoblauchzehen _(2–3)_ |
| [risotto-mit-lauch-und-fenchel.md](../apps/web/src/content/recipes/risotto-mit-lauch-und-fenchel.md) | 1 **bis** 2 Esslöffel Butter (bzw. je nach gewünschten Geschmack) _(1 bis 2 Esslöffel Butter (bzw. je nach gewünschten Geschmack))_ | 2 **EL** Butter (bzw. je nach gewünschten Geschmack) _(1–2)_ |
| [spaghettoni-mit-breadcrumbs.md](../apps/web/src/content/recipes/spaghettoni-mit-breadcrumbs.md) | 1 **bis** 2 Scheiben Brot (alt, aber noch nicht komplett getrocknet), fein zerkleinert _(1 bis 2 Scheiben Brot (alt, aber noch nicht komplett getrocknet), fein zerkleinert)_ | 2 **Scheibe** Brot (alt, aber noch nicht komplett getrocknet), fein zerkleinert _(1–2)_ |
| [spatzli.md](../apps/web/src/content/recipes/spatzli.md) | 2 **bis** 3 Prisen Salz _(2 bis 3 Prisen Salz)_ | 3 **Prise** Salz _(2–3)_ |
| [vegetarische-paella.md](../apps/web/src/content/recipes/vegetarische-paella.md) | 6 **bis** 8 g Salz (3 bis 4 grosse Prisen) _(6 bis 8 g Salz (3 bis 4 grosse Prisen))_ | 8 **g** Salz (3 bis 4 grosse Prisen) _(6–8)_ |
| [vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md](../apps/web/src/content/recipes/vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md) | 1 **bis** 2 Tofu-Block, mariniert und gebacken _(1 bis 2 Tofu-Block, mariniert und gebacken)_ | 2 ∅ Tofu-Block, mariniert und gebacken _(1–2)_ |
| [vegetarisches-vindaloo.md](../apps/web/src/content/recipes/vegetarisches-vindaloo.md) | 1 **bis** 2 Lorbeerblätter _(1 bis 2 Lorbeerblätter)_ | 2 ∅ Lorbeerblätter _(1–2)_ |
| [warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md](../apps/web/src/content/recipes/warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md) | 1 **bis** 2 Knoblauchzehen fein gehackt, oder in Scheiben und fein geröstet _(1 bis 2 Knoblauchzehen fein gehackt, oder in Scheiben und fein geröstet)_ | 2 ∅ Knoblauchzehen fein gehackt, oder in Scheiben und fein geröstet _(1–2)_ |

### Bruch aus Rohtext (20)

| Rezept | Vorher | Nachher |
|---|---|---|
| [asia-brokkoli-salat-soja-und-sauer.md](../apps/web/src/content/recipes/asia-brokkoli-salat-soja-und-sauer.md) | 1 ∅ Chili, in feine Streifen _(1/2 Chili, in feine Streifen)_ | 0.5 ∅ Chili, in feine Streifen _(1/2 Chili, in feine Streifen)_ |
| [clear-style-ramen-mediterranean-lemon.md](../apps/web/src/content/recipes/clear-style-ramen-mediterranean-lemon.md) | 1 ∅ Knollensellerie, geröstet _(1/2 Knollensellerie, geröstet)_ | 0.5 ∅ Knollensellerie, geröstet _(1/2 Knollensellerie, geröstet)_ |
| [clear-style-ramen-mediterranean-lemon.md](../apps/web/src/content/recipes/clear-style-ramen-mediterranean-lemon.md) | 1 ∅ Zitrone, den Saft _(1/2 Zitrone, den Saft)_ | 0.5 ∅ Zitrone, den Saft _(1/2 Zitrone, den Saft)_ |
| [egg-florentine.md](../apps/web/src/content/recipes/egg-florentine.md) | 1 ∅ Knoblauchzehe _(1/2 Knoblauchzehe)_ | 0.5 ∅ Knoblauchzehe _(1/2 Knoblauchzehe)_ |
| [falafal-mit-salaten.md](../apps/web/src/content/recipes/falafal-mit-salaten.md) | 1 ∅ Zitrone _(1/2 Zitrone)_ | 0.5 ∅ Zitrone _(1/2 Zitrone)_ |
| [familienmenu-einfaches-linsendahl.md](../apps/web/src/content/recipes/familienmenu-einfaches-linsendahl.md) | 1 ∅ Zimtstange, zerstossen/gepulvert _(1/2 Zimtstange, zerstossen/gepulvert)_ | 0.5 ∅ Zimtstange, zerstossen/gepulvert _(1/2 Zimtstange, zerstossen/gepulvert)_ |
| [ganzer-blumenkohl-gerostet.md](../apps/web/src/content/recipes/ganzer-blumenkohl-gerostet.md) | 1 ∅ Zitrone,. Saft _(1/4 Zitrone,. Saft)_ | 0.25 ∅ Zitrone,. Saft _(1/4 Zitrone,. Saft)_ |
| [ganzer-blumenkohl-gerostet.md](../apps/web/src/content/recipes/ganzer-blumenkohl-gerostet.md) | 1 ∅ Zwiebel, fein gehackt _(1/2 Zwiebel, fein gehackt)_ | 0.5 ∅ Zwiebel, fein gehackt _(1/2 Zwiebel, fein gehackt)_ |
| [gemischter-kichererbsensalat-mit-tahini-dressing.md](../apps/web/src/content/recipes/gemischter-kichererbsensalat-mit-tahini-dressing.md) | 1 **Bund** Basilikum, zerrissen _(1/2 Bund Basilikum, zerrissen)_ | 0.5 **Bund** Basilikum, zerrissen _(1/2 Bund Basilikum, zerrissen)_ |
| [homemade-ketchup.md](../apps/web/src/content/recipes/homemade-ketchup.md) | 1 ∅ Paprika, geröstet und Geschält _(1/2 Paprika, geröstet und Geschält)_ | 0.5 ∅ Paprika, geröstet und Geschält _(1/2 Paprika, geröstet und Geschält)_ |
| [karotten-auf-bohnenpuree.md](../apps/web/src/content/recipes/karotten-auf-bohnenpuree.md) | 1 ∅ Zitronen, Saft _(1/2 Zitronen, Saft)_ | 0.5 ∅ Zitronen, Saft _(1/2 Zitronen, Saft)_ |
| [kindertaugliches-rotwein-ragout.md](../apps/web/src/content/recipes/kindertaugliches-rotwein-ragout.md) | 1 **TL** geräuchertes Paprikapulver _(1/4 TL geräuchertes Paprikapulver)_ | 0.25 **TL** geräuchertes Paprikapulver _(1/4 TL geräuchertes Paprikapulver)_ |
| [lahmacun.md](../apps/web/src/content/recipes/lahmacun.md) | 1 ∅ 1/2 Prise Zucker _(1 1/2 Prise Zucker)_ | 1.5 **Prise** Zucker _(1 1/2 Prise Zucker)_ |
| [lahmacun.md](../apps/web/src/content/recipes/lahmacun.md) | 1 **Bund** Petersilie, fein gehackt _(1/2 Bund Petersilie, fein gehackt)_ | 0.5 **Bund** Petersilie, fein gehackt _(1/2 Bund Petersilie, fein gehackt)_ |
| [lemonpasta-a-la-genarro.md](../apps/web/src/content/recipes/lemonpasta-a-la-genarro.md) | 1 ∅ Chili, in feinen Ringen _(1/2 Chili, in feinen Ringen)_ | 0.5 ∅ Chili, in feinen Ringen _(1/2 Chili, in feinen Ringen)_ |
| [nudeln-im-curry-mit-erdnuss-und-limetten.md](../apps/web/src/content/recipes/nudeln-im-curry-mit-erdnuss-und-limetten.md) | 1 ∅ Currypulver _(1/2 Currypulver)_ | 0.5 ∅ Currypulver _(1/2 Currypulver)_ |
| [nudeln-im-curry-mit-erdnuss-und-limetten.md](../apps/web/src/content/recipes/nudeln-im-curry-mit-erdnuss-und-limetten.md) | 1 **TL** Kurkuma _(1/2 TL Kurkuma)_ | 0.5 **TL** Kurkuma _(1/2 TL Kurkuma)_ |
| [pancake.md](../apps/web/src/content/recipes/pancake.md) | 1 ∅ 1/2 Teelöffel Backpulver _(1 1/2 Teelöffel Backpulver)_ | 1.5 **TL** Backpulver _(1 1/2 Teelöffel Backpulver)_ |
| [pancake.md](../apps/web/src/content/recipes/pancake.md) | 1 **Prise** Salz _(1/2 Prise Salz)_ | 0.5 **Prise** Salz _(1/2 Prise Salz)_ |
| [vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md](../apps/web/src/content/recipes/vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md) | 1 **Bund** Petersilie, fein gehackt _(1/2 Bund Petersilie, fein gehackt)_ | 0.5 **Bund** Petersilie, fein gehackt _(1/2 Bund Petersilie, fein gehackt)_ |

### Aufzählungsstrich entfernt (16)

| Rezept | Vorher | Nachher |
|---|---|---|
| [albondigas.md](../apps/web/src/content/recipes/albondigas.md) | – ∅ – etwas frische Petersilie. Stile sehr fein gehakt, Blätter fein gehakt zum dekorieren _(– etwas frische Petersilie. Stile sehr fein gehakt, Blätter fein gehakt zum dekorieren)_ | – ∅ etwas frische Petersilie. Stile sehr fein gehakt, Blätter fein gehakt zum dekorieren _(– etwas frische Petersilie. Stile sehr fein gehakt, Blätter fein gehakt zum dekorieren)_ |
| [albondigas.md](../apps/web/src/content/recipes/albondigas.md) | – ∅ – eine gute Prise Salz, bzw. nach Geschmack _(– eine gute Prise Salz, bzw. nach Geschmack)_ | – ∅ eine gute Prise Salz, bzw. nach Geschmack _(– eine gute Prise Salz, bzw. nach Geschmack)_ |
| [arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md](../apps/web/src/content/recipes/arancini-panierte-und-gefullte-risottoballchen-mit-sauce-allarrabbiata.md) | – ∅ – Kaltes Risottoreis, vom Vortag oder 2 bis 3 Stunden abgekühlt _(– Kaltes Risottoreis, vom Vortag oder 2 bis 3 Stunden abgekühlt)_ | – ∅ Kaltes Risottoreis, vom Vortag oder 2 bis 3 Stunden abgekühlt _(– Kaltes Risottoreis, vom Vortag oder 2 bis 3 Stunden abgekühlt)_ |
| [barlauchpesto.md](../apps/web/src/content/recipes/barlauchpesto.md) | – ∅ – Meersalz ca. 1 Teelöffel bzw. nach Geschmack _(– Meersalz ca. 1 Teelöffel bzw. nach Geschmack)_ | – ∅ Meersalz ca. 1 Teelöffel bzw. nach Geschmack _(– Meersalz ca. 1 Teelöffel bzw. nach Geschmack)_ |
| [barlauchpesto.md](../apps/web/src/content/recipes/barlauchpesto.md) | – ∅ – geröstete Pinienkerne _(– geröstete Pinienkerne)_ | – ∅ geröstete Pinienkerne _(– geröstete Pinienkerne)_ |
| [chimichurri.md](../apps/web/src/content/recipes/chimichurri.md) | – ∅ – frische Chilis, fein gehackt _(– frische Chilis, fein gehackt)_ | – ∅ frische Chilis, fein gehackt _(– frische Chilis, fein gehackt)_ |
| [einfache-tonkatsu-sauce.md](../apps/web/src/content/recipes/einfache-tonkatsu-sauce.md) | – ∅ – etwas Sesamsamen (optional) _(– etwas Sesamsamen (optional))_ | – ∅ etwas Sesamsamen (optional) _(– etwas Sesamsamen (optional))_ |
| [empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md](../apps/web/src/content/recipes/empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md) | – ∅ – ein, zwei Prisen Oregano _(– ein, zwei Prisen Oregano)_ | – ∅ ein, zwei Prisen Oregano _(– ein, zwei Prisen Oregano)_ |
| [empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md](../apps/web/src/content/recipes/empanadas-aus-dem-ofen-mit-pilzfullung-chimichurri-und-tomatensalsa.md) | – ∅ – etwas Chiliflocken _(– etwas Chiliflocken)_ | – ∅ etwas Chiliflocken _(– etwas Chiliflocken)_ |
| [green-curry.md](../apps/web/src/content/recipes/green-curry.md) | – ∅ – Blumenkohl (ca. 8-10 Minuten mitkochen) _(– Blumenkohl (ca. 8-10 Minuten mitkochen))_ | – ∅ Blumenkohl (ca. 8-10 Minuten mitkochen) _(– Blumenkohl (ca. 8-10 Minuten mitkochen))_ |
| [susskartoffel-chill.md](../apps/web/src/content/recipes/susskartoffel-chill.md) | – ∅ – ein paar getrocknete Chilis _(– ein paar getrocknete Chilis)_ | – ∅ ein paar getrocknete Chilis _(– ein paar getrocknete Chilis)_ |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | – ∅ – Stängel der Koriander (optional) _(– Stängel der Koriander (optional))_ | – ∅ Stängel der Koriander (optional) _(– Stängel der Koriander (optional))_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – Koriander, gezupfte Blätter _(– Koriander, gezupfte Blätter)_ | – ∅ Koriander, gezupfte Blätter _(– Koriander, gezupfte Blätter)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – Zucchini, in dünne Scheiben, kurz angebraten _(– Zucchini, in dünne Scheiben, kurz angebraten)_ | – ∅ Zucchini, in dünne Scheiben, kurz angebraten _(– Zucchini, in dünne Scheiben, kurz angebraten)_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – etwas Minze (optional) _(– etwas Minze (optional))_ | – ∅ etwas Minze (optional) _(– etwas Minze (optional))_ |
| [vegetarische-reisnudelbowl-bun.md](../apps/web/src/content/recipes/vegetarische-reisnudelbowl-bun.md) | – ∅ – eine frische Chili oder Chiliflocken _(– eine frische Chili oder Chiliflocken)_ | – ∅ eine frische Chili oder Chiliflocken _(– eine frische Chili oder Chiliflocken)_ |

### Menge aus Einheit (Bereich) (8)

| Rezept | Vorher | Nachher |
|---|---|---|
| [5-minuten-scharfer-sesam-tofu.md](../apps/web/src/content/recipes/5-minuten-scharfer-sesam-tofu.md) | – **2-4 Zehen** Knoblauchzehen, gehackt _(fein gehackt)_ | 4 **Zehe** Knoblauchzehen, gehackt _(2–4, fein gehackt)_ |
| [5-minuten-scharfer-sesam-tofu.md](../apps/web/src/content/recipes/5-minuten-scharfer-sesam-tofu.md) | – **2-3 TL** Sesamsamen | 3 **TL** Sesamsamen _(2–3)_ |
| [5-minuten-scharfer-sesam-tofu.md](../apps/web/src/content/recipes/5-minuten-scharfer-sesam-tofu.md) | – **1-1,5 EL** Sesamöl _(heiß)_ | 1.5 **EL** Sesamöl _(1–1,5, heiß)_ |
| [5-minuten-scharfer-sesam-tofu.md](../apps/web/src/content/recipes/5-minuten-scharfer-sesam-tofu.md) | – **2-3 EL** Helle Sojasoße | 3 **EL** Helle Sojasoße _(2–3)_ |
| [5-minuten-scharfer-sesam-tofu.md](../apps/web/src/content/recipes/5-minuten-scharfer-sesam-tofu.md) | – **1-1,5 EL** Sesampaste | 1.5 **EL** Sesampaste _(1–1,5)_ |
| [knuspriger-tofu-in-wuerziger-sojasosse.md](../apps/web/src/content/recipes/knuspriger-tofu-in-wuerziger-sojasosse.md) | – **2-3 TL** Gochugaru (koreanische Chiliflocken) | 3 **TL** Gochugaru (koreanische Chiliflocken) _(2–3)_ |
| [knuspriger-tofu-in-wuerziger-sojasosse.md](../apps/web/src/content/recipes/knuspriger-tofu-in-wuerziger-sojasosse.md) | – **1-2 TL** Zucker | 2 **TL** Zucker _(1–2)_ |
| [knuspriger-tofu-in-wuerziger-sojasosse.md](../apps/web/src/content/recipes/knuspriger-tofu-in-wuerziger-sojasosse.md) | – **2-3 Zehen** Knoblauch _(fein gehackt)_ | 3 **Zehe** Knoblauch _(2–3, fein gehackt)_ |

### Menge aus Einheit (4)

| Rezept | Vorher | Nachher |
|---|---|---|
| [5-minuten-scharfer-sesam-tofu.md](../apps/web/src/content/recipes/5-minuten-scharfer-sesam-tofu.md) | – **1 Stück** Ingwer _(fein gerieben)_ | 1 **Stück** Ingwer _(fein gerieben)_ |
| [5-minuten-scharfer-sesam-tofu.md](../apps/web/src/content/recipes/5-minuten-scharfer-sesam-tofu.md) | – **1 Prise** Brauner Zucker oder Honig _(zur Süße)_ | 1 **Prise** Brauner Zucker oder Honig _(zur Süße)_ |
| [spinat-feta-schnell-quiche.md](../apps/web/src/content/recipes/spinat-feta-schnell-quiche.md) | – **eine Handvoll** Kirschtomaten _(halbiert)_ | 1 **Handvoll** Kirschtomaten _(halbiert)_ |
| [spinat-feta-schnell-quiche.md](../apps/web/src/content/recipes/spinat-feta-schnell-quiche.md) | – **eine Handvoll** Frühlingszwiebeln _(in Scheiben geschnitten)_ | 1 **Handvoll** Frühlingszwiebeln _(in Scheiben geschnitten)_ |

### Leere Einheit entfernt (3)

| Rezept | Vorher | Nachher |
|---|---|---|
| [aelplermagronen.md](../apps/web/src/content/recipes/aelplermagronen.md) | 2 ∅ Zwiebeln, in Ringe geschnitten | 2 ∅ Zwiebeln, in Ringe geschnitten |
| [zopf.md](../apps/web/src/content/recipes/zopf.md) | 1 ∅ Ei (M) | 1 ∅ Ei (M) |
| [zopf.md](../apps/web/src/content/recipes/zopf.md) | 1 ∅ Eigelb (zum Bestreichen) | 1 ∅ Eigelb (zum Bestreichen) |

### Leere Einheit entfernt + Leere Menge entfernt (2)

| Rezept | Vorher | Nachher |
|---|---|---|
| [aelplermagronen.md](../apps/web/src/content/recipes/aelplermagronen.md) | ∅ Pfeffer aus der Mühle | – ∅ Pfeffer aus der Mühle |
| [aelplermagronen.md](../apps/web/src/content/recipes/aelplermagronen.md) | ∅ Muskatnuss, frisch gerieben | – ∅ Muskatnuss, frisch gerieben |

### Adjektiv als Einheit + Bruch aus Rohtext (1)

| Rezept | Vorher | Nachher |
|---|---|---|
| [taco-mit-jackfruit-ribs-knoblauch-mayo-und-eingelegten-zwiebeln.md](../apps/web/src/content/recipes/taco-mit-jackfruit-ribs-knoblauch-mayo-und-eingelegten-zwiebeln.md) | 1 **frischer** Knoblauchzehe, gepresst oder 1/4 Teelöffel Knoblauchpulver _(1/2 frischer Knoblauchzehe, gepresst oder 1/4 Teelöffel Knoblauchpulver)_ | 0.5 ∅ frischer Knoblauchzehe, gepresst oder 1/4 Teelöffel Knoblauchpulver _(1/2 frischer Knoblauchzehe, gepresst oder 1/4 Teelöffel Knoblauchpulver)_ |

### Zutat als Einheit + Bruch aus Rohtext (1)

| Rezept | Vorher | Nachher |
|---|---|---|
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | 1 **Zwiebel** (in Ringe geschnitten) _(1/2 Zwiebel (in Ringe geschnitten))_ | 0.5 ∅ Zwiebel (in Ringe geschnitten) _(1/2 Zwiebel (in Ringe geschnitten))_ |

## Zutatennamen: Gruppierungs-Vorschlag

Noch **nichts** geändert. Gruppiert nach grober Kernform (Klammern/Zusätze nach Komma entfernt, Adjektive wie „frisch“, „helle“ ignoriert, Soße/Sosse → Sauce, Plural gekürzt). Falsch-Positive sind möglich (z. B. „Paprika“ Gemüse vs. Gewürz). Die vollständige Liste aller Namen steht unten.

| Kern | Gesamt | Varianten (Anzahl) |
|---|---:|---|
| salz | 163 | Salz (123) · Salz, nach Geschmack (32) · Salz (ca. 1 Teelöffel) (2) · salz (2) · Salz, zum Abschmecken (1) · Etwas Salz (1) · Salz, eine Prise (1) · Salz (3 bis 4 grosse Prisen) (1) |
| pfeffer | 127 | Pfeffer (54) · Pfeffer, nach Geschmack (30) · Pfeffer, bzw. nach Geschmack (18) · schwarzer Pfeffer (8) · Schwarzer Pfeffer (4) · Etwas Pfeffer (3) · schwarzer Pfeffer, bzw. nach Geschmack (1) · Pfeffer (optional) (1) · Schwarzer Pfeffer, gemörsert (1) · Pfeffer(Muskat) (1) · Pfeffer, zum Abschmecken (1) · gemahlener schwarzer Pfeffer (1) · Pfeffer, grosse (1) · Pfeffer, ein paar Umdrehungen (1) · etwas schwarzer Pfeffer (1) · Pfeffer, eine Prise (1) |
| knoblauchzeh | 94 | Knoblauchzehen (26) · Knoblauchzehe (11) · Knoblauchzehen, fein gehackt (11) · Knoblauchzehe, fein gehackt (5) · Knoblauchzehe, sehr fein gehackt (5) · Knoblauchzehen, sehr fein gehackt (4) · Knoblauchzehen, sehr fein gehakt (3) · Knoblauchzehen, fein gehakt (3) · Knoblauchzehen, in feinen Scheiben (3) · Knoblauchzehen, grob gehackt (2) · Knoblauchzehen, zerdrückt (2) · Knoblauchzehen, grob gehakt (2) · Knoblauchzehen, gehackt (1) · Knoblauchzehen, mit dem Messer zerdrückt (1) · Knoblauchzehe fein gehackt (1) · Knoblauchzehe, im ganzen, gequetscht (1) · Knoblauchzehe, fein gerieben (1) · Knoblauchzehe, zerdrückt (1) · Knoblauchzehen, fein geschnitten (1) · Knoblauchzehen, gequetscht (1) · Knoblauchzehe, in feinen Scheiben (1) · Knoblauchzehe, fein gehackt und gequetscht (1) · Knoblauchzehe, optional (1) · Knoblauchzehen, in feine Scheiben (1) · Knoblauchzehe, gepresst (1) · Knoblauchzehen, halbiert, dann in feine Scheiben (1) · frischer Knoblauchzehe, gepresst oder 1/4 Teelöffel Knoblauchpulver (1) · Knoblauchzehe, sehr fein gehackt (nur nötig, falls keine Koriandersauce da ist) (1) · Knoblauchzehen fein gehackt, oder in Scheiben und fein geröstet (1) |
| zwiebel | 87 | Zwiebel, fein gehackt (15) · Zwiebel (15) · Zwiebeln (7) · Rote Zwiebel (5) · Zwiebeln, sehr fein gewürfelt (3) · Zwiebeln, fein gehackt, oder kurz „gehäckselt“ im Mixer (2) · Zwiebeln, sehr fein gehackt (2) · Zwiebeln, fein gehackt (2) · Zwiebeln, fein gehakt (2) · rote Zwiebel, sehr fein gehackt (2) · Zwiebeln, in Ringe geschnitten (1) · Zwiebel, in Scheiben (1) · rote Zwiebel, in 1 cm dicke Scheiben geschnitten (1) · Zwiebel, grosse, fein gehackt (1) · Rote Zwiebel , fein gehackt (1) · Rote Zwiebeln (1) · Zwiebel, sehr fein gehackt (1) · rote Zwiebeln (1) · Zwiebeln, dünn geschnitten (1) · rote Zwiebel, gewürfelt (1) · rote Zwiebel, in groben Stücken (1) · Zwiebel, grob gehackt (1) · Zwiebeln, fein geschnitten (1) · Zwiebel, in Viertel schneiden (1) · Zwiebeln, fein gewürfelt (1) · Zwiebel (gerieben, oder gemixt) (1) · rote Zwiebel, in feine Ringe, 15 Minuten in Eiswasser (1) · Zwiebel, dünn geschnitten (1) · große Zwiebel, gehackt (1) · Rote Zwiebel, in feine Ringe geschnitten (1) · Zwiebel, geschält und geviertelt (1) · Zwiebel fein gehackt (1) · rote Zwiebel, halbiert, und in ringe (1) · rote Zwiebel (1) · rote Zwiebel, halbiert, dann in feine Scheiben/Ringe (1) · Rote Zwiebeln (eingelegt, siehe Rezept "Pickeled Anything" ) (1) · Rote Zwiebeln (eingelegte) (1) · Zwiebel, fein gehackt, kurz angedünstet (1) · Zwiebel (in Ringe geschnitten) (1) · Rote Zwiebeln, fein gehackt (1) · Zwiebel, fein gewürfelt (1) · rote Zwiebel, in Scheiben (1) |
| wasser | 71 | Wasser (51) · Wasser, 25 Grad warm (4) · Wasser für Dashi (2) · Wasser, zum benetzen/waschen der Hände (1) · Wasser oder Gemüsebrühe (1) · Wasser, nach belieben (1) · Wasser, nach gewünschter Konsistenz (1) · etwas Wasser oder Gemüsebrühe (1) · Wasser, falls zu Dickflüssig (1) · Wasser, heiss, aber nicht Kochend (1) · Wasser, je nach Konsistenz (1) · Wasser (lauwarm) (1) · Wasser, kochend (1) · Wasser (bzw. ein wenig mehr, je nach Konsistenz) (1) · Wasser, aufgefangenes Pilzwasser (1) · Etwas Wasser (1) · Wasser (aufgefangenes Wasser, der eingeweichten Pilze) (1) |
| olivenol | 68 | olivenöl (41) · Olivenöl (16) · Olivenöl, nach Geschmack (3) · Olivenöl, nach Konsistenz (1) · (30 ml) Olivenöl (1) · Etwas Olivenöl (1) · Olivenöl, zum Braten (1) · Olivenöl, bzw. je nach Konsistenz (1) · Olivenöl, bzw. nach Konsistenz (1) · Olivenöl, plus mehr für die Form (1) · Olivenöl zum andünsten (1) |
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
| essig | 12 | Essig (6) · Essig, schwarzer (1) · Essig (schwarz) (1) · Essig, bzw. nach Geschmack (1) · Essig (schwarzer Asia) (1) · Essig oder Limettensaft (1) · Essig (Weiss oder Reis) (1) |
| misopast | 12 | Misopaste (7) · Misopaste, optional (3) · Misopaste, sind ca. 3,2 g Salz) (1) · Misopaste (optional) (1) |
| reisessig | 12 | Reisessig (8) · Reisessig oder Limettensaft (2) · Reisessig oder weißer Essig (1) · Reisessig, (etwa.) (1) |
| ei | 11 | Ei (6) · Ei, verquirlt (1) · Ei, pochiert (1) · ein, zwei Prisen Oregano (1) · Ei, Ramenei, oder Onsen (1) · Ei (M) (1) |
| liquidsmok | 11 | Liquid Smoke (10) · Liquid Smoke (eher weniger) (1) |
| rosmari | 11 | Rosmarin (9) · Rosmarin (optional) (2) |
| schalott | 11 | Schalotte, sehr fein gehackt (3) · Schalotten, fein gehackt (2) · Schalotten, halbiert (1) · Schalotte, oder Zwiebel, klein (1) · Schalotte, fein gehackt (1) · Schalotten, geschält und fein gewürfelt (250 g) (1) · Schalotten, geschält und halbiert (1) · Schalotten, halbiert, kurz gerostet (1) |
| starter | 11 | Starter (9) · frischer Starter (1) · Starter, frischer (1) |
| zucchini | 11 | Zucchini (4) · Zucchini, in ½ cm dicke Scheiben geschnitten (1) · Zucchini, in Mundgerchte Streifen (1) · Zucchini, ausgehölt, Inhalt fein hacken und in Mischung einarbeiten (1) · Zucchini (ca. 4-5 Minuten mitkochen) (1) · Zucchini, halbiert, in grobe Stücke (1) · Zucchini, in ca. 0.5 cm dicken Scheiben (1) · Zucchini, in dünne Scheiben, kurz angebraten (1) |
| braunerzucker | 10 | Brauner Zucker (6) · Brauner Zucker oder Honig (1) · Brauner Zucker (oder 14 g Zucker + 2 g Ahornsirup) (1) · Brauner Zucker (oder 12 g Zucker + 1 g Ahornsirup) (1) · Brauner Zucker (oder Ahornsirup + normaler Zucker) (1) |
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
| plantedchick | 6 | Planted Chicken (4) · Planted Chicken, anbraten, mitkochen (1) · 1x Planted Chicken (1) |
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
| curryblatter | 2 | Curryblätter, gemörsert (1) · frische Curryblätter (nach Belieben) (1) |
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
| Paprika, geräuchert | 18 |
| Pfeffer, bzw. nach Geschmack | 18 |
| Olivenöl | 16 |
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
| Rosmarin | 9 |
| Senf | 9 |
| Starter | 9 |
| Backpulver | 8 |
| Kurkuma | 8 |
| Pelati | 8 |
| Rahm | 8 |
| Reisessig | 8 |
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
| Brauner Zucker | 6 |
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
| Planted Chicken | 4 |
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
| – 1 Stange Sellerie, fein gewürfelt | 1 |
| – 10 g+ getrocknete Shitake Pilze | 1 |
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
| 1x Planted Chicken | 1 |
| 2 Löffel Olivenöl | 1 |
| 8.g Reisessig | 1 |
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
| Brauner Zucker (oder 12 g Zucker + 1 g Ahornsirup) | 1 |
| Brauner Zucker (oder 14 g Zucker + 2 g Ahornsirup) | 1 |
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
| Curryblätter, gemörsert | 1 |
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
| fein gehakter Knoblauch (optional) | 1 |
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
| frische Curryblätter (nach Belieben) | 1 |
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
| Schuss Olivenöl | 1 |
| schwarze Bohnen, abgetropft (ca. 240 g), grob gehackt, 8 Minuten im Ofen bei 180 °C geröstet | 1 |
| schwarze Linsen, gekocht | 1 |
| schwarze Senfsamen | 1 |
| schwarzer Pfeffer, bzw. nach Geschmack | 1 |
| Schwarzer Pfeffer, gemörsert | 1 |
| Schwarzkümmel | 1 |
| Schwarztee, für etwas "Bitterkeit) | 1 |
| sehr reife Bananen | 1 |
| Selbstaufgehendes Mehl | 1 |
| Sellerie, fein gehackt | 1 |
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
