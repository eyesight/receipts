# Rezept-Normalisierung – 2026-11-30

Modus: **DRY-RUN (nichts geschrieben)**  
Skript: `apps/web/src/scripts/admin/normalize-recipes.ts`

## Zusammenfassung

| | Anzahl |
|---|---:|
| Rezepte gesamt | 221 |
| Dateien mit Änderungen | 0 |
| davon Kategorie geändert | 0 |
| davon Tags geändert | 0 |
| Tags umgeschrieben (Gross/klein) | 0 |
| Tag-Duplikate entfernt | 0 |
| Tags per Synonym zusammengeführt | 0 |
| Kategorie-Tags entfernt | 0 |
| Tags ergänzt | 0 |
| Kategorie manuell festgelegt | 38 |
| Duplikate zusammengeführt (Datei wird gelöscht) | 0 |
| Review: mehrdeutige Kategorien | 0 |
| Review: unbekannte/fehlende Kategorien | 0 |
| Review: Kategorie passt evtl. nicht zum Inhalt | 0 |
| Review: Kategorie-Tags behalten (weichen von Kategorie ab) | 0 |
| Review: Synonym-Gruppen | 0 |
| Review: mögliche Duplikat-Paare | 0 (16 bekannte Varianten ausgeblendet) |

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
| [asia-brokkoli-salat-soja-und-sauer.md](../apps/web/src/content/recipes/asia-brokkoli-salat-soja-und-sauer.md) | Asia Brokkoli Salat – Soja und Sauer | Salat | Salat |  |
| [bananen-karotten-muffins.md](../apps/web/src/content/recipes/bananen-karotten-muffins.md) | Bananen-Karotten-Muffins | Backen | Backen |  |
| [bratkartoffeln-im-ofen.md](../apps/web/src/content/recipes/bratkartoffeln-im-ofen.md) | Bratkartoffeln im Ofen | Beilage | Beilage |  |
| [brokkolini-auf-selbstgemachten-pilzketchup.md](../apps/web/src/content/recipes/brokkolini-auf-selbstgemachten-pilzketchup.md) | Brokkolini auf selbstgemachten Pilzketchup | Vorspeise & Snack | Vorspeise & Snack |  |
| [bulgursalat.md](../apps/web/src/content/recipes/bulgursalat.md) | Bulgursalat | Salat | Salat |  |
| [clear-style-ramen-mediterranean-lemon.md](../apps/web/src/content/recipes/clear-style-ramen-mediterranean-lemon.md) | "Clear Style" Ramen – Mediterranean Lemon | Suppe & Eintopf | Suppe & Eintopf |  |
| [deconstructed-falafel.md](../apps/web/src/content/recipes/deconstructed-falafel.md) | Deconstructed Falafel | Hauptgericht | Hauptgericht |  |
| [dijon-senfsauce.md](../apps/web/src/content/recipes/dijon-senfsauce.md) | Dijon Senfsauce | Sauce & Dip | Sauce & Dip | Schritte identisch mit Pfeffersauce mit Sherry – vermutlich Import-Fehler |
| [falafal-mit-salaten.md](../apps/web/src/content/recipes/falafal-mit-salaten.md) | Falafal mit Salaten | Hauptgericht | Hauptgericht |  |
| [familienmenu-einfaches-linsendahl.md](../apps/web/src/content/recipes/familienmenu-einfaches-linsendahl.md) | Familienmenu: Einfaches Linsendahl | Hauptgericht | Hauptgericht |  |
| [flammkuchen.md](../apps/web/src/content/recipes/flammkuchen.md) | Flammkuchen | Hauptgericht | Hauptgericht |  |
| [focaccia.md](../apps/web/src/content/recipes/focaccia.md) | Focaccia | Brot & Gebäck | Brot & Gebäck |  |
| [garlic-tofu-a-la-garlic-shrimps-chili-ol.md](../apps/web/src/content/recipes/garlic-tofu-a-la-garlic-shrimps-chili-ol.md) | Garlic Tofu (a la Garlic Shrimps) – Chili-Öl | Hauptgericht | Hauptgericht |  |
| [gefullte-auberginenrollen-mit-curry-kokos-dal.md](../apps/web/src/content/recipes/gefullte-auberginenrollen-mit-curry-kokos-dal.md) | Gefüllte Auberginenrollen mit Curry-Kokos-Dal | Hauptgericht | Hauptgericht |  |
| [kisir.md](../apps/web/src/content/recipes/kisir.md) | Kisir | Salat | Salat |  |
| [orange-chicken.md](../apps/web/src/content/recipes/orange-chicken.md) | Orange "Chicken" | Hauptgericht | Hauptgericht |  |
| [paitan-style-vegi-ramen-lemon-mediteranian.md](../apps/web/src/content/recipes/paitan-style-vegi-ramen-lemon-mediteranian.md) | Paitan Style Vegi Ramen – Lemon Mediteranian | Suppe & Eintopf | Suppe & Eintopf |  |
| [pancake.md](../apps/web/src/content/recipes/pancake.md) | Pancake | Frühstück | Frühstück |  |
| [panzanella-italienischer-brotsalat.md](../apps/web/src/content/recipes/panzanella-italienischer-brotsalat.md) | Panzanella – Italienischer Brotsalat | Salat | Salat |  |
| [panzanella-mit-linsen-und-gegrillten-pfirsichen.md](../apps/web/src/content/recipes/panzanella-mit-linsen-und-gegrillten-pfirsichen.md) | Panzanella mit Linsen und gegrillten Pfirsichen | Salat | Salat |  |
| [papayasalat-mit-kohlrabi-anstatt-papaya.md](../apps/web/src/content/recipes/papayasalat-mit-kohlrabi-anstatt-papaya.md) | "Papayasalat" mit Kohlrabi anstatt Papaya | Salat | Salat |  |
| [patatas-bravas.md](../apps/web/src/content/recipes/patatas-bravas.md) | Patatas Bravas | Beilage | Beilage |  |
| [pilzsauce-mit-apfelstucken.md](../apps/web/src/content/recipes/pilzsauce-mit-apfelstucken.md) | Pilzsauce mit Apfelstücken | Sauce & Dip | Sauce & Dip |  |
| [pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md](../apps/web/src/content/recipes/pizzateig-fur-neapolitan-style-pizza-aus-dem-ofen-zuhause.md) | Pizzateig für Neapolitan-Style-Pizza aus dem Ofen zuhause | Brot & Gebäck | Brot & Gebäck |  |
| [polentaschnitten.md](../apps/web/src/content/recipes/polentaschnitten.md) | Polentaschnitten | Hauptgericht | Hauptgericht | Hauptgericht und Beilage |
| [ramen-tofu-by-vegantanmen.md](../apps/web/src/content/recipes/ramen-tofu-by-vegantanmen.md) | Ramen Tofu (by Vegantanmen) | Hauptgericht | Hauptgericht |  |
| [risotto-cacio-e-pepe-mit-limette.md](../apps/web/src/content/recipes/risotto-cacio-e-pepe-mit-limette.md) | Risotto Cacio e Pepe mit Limette | Hauptgericht | Hauptgericht |  |
| [sauerteig-starter.md](../apps/web/src/content/recipes/sauerteig-starter.md) | Sauerteig Starter | Backen | Backen |  |
| [schnittlauch-oder-kressebrot.md](../apps/web/src/content/recipes/schnittlauch-oder-kressebrot.md) | Schnittlauch oder Kressebrot | Brot & Gebäck | Brot & Gebäck |  |
| [spanische-aolio-mit-paprika.md](../apps/web/src/content/recipes/spanische-aolio-mit-paprika.md) | Spanische Aolio mit Paprika | Sauce & Dip | Sauce & Dip |  |
| [steinpilzcreme-mit-getrockneten-steinpilzen.md](../apps/web/src/content/recipes/steinpilzcreme-mit-getrockneten-steinpilzen.md) | Steinpilzcreme mit getrockneten Steinpilzen | Sauce & Dip | Sauce & Dip |  |
| [veganer-lachsersatz.md](../apps/web/src/content/recipes/veganer-lachsersatz.md) | Veganer Lachsersatz | Beilage | Beilage |  |
| [vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md](../apps/web/src/content/recipes/vegetarische-capuns-in-suppe-angerichtet-mit-orangenabrieb.md) | Vegetarische Capuns, in Suppe angerichtet, mit Orangenabrieb | Hauptgericht | Hauptgericht |  |
| [vegetarische-jackfruit-ribs.md](../apps/web/src/content/recipes/vegetarische-jackfruit-ribs.md) | Vegetarische Jackfruit «Ribs» | Hauptgericht | Hauptgericht |  |
| [vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md](../apps/web/src/content/recipes/vegetarische-pho-mit-austernpilzen-aus-dem-ofen.md) | Vegetarische Pho mit Austernpilzen aus dem Ofen | Suppe & Eintopf | Suppe & Eintopf |  |
| [vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md](../apps/web/src/content/recipes/vegetarische-suppe-inspiriert-von-peruanischer-chupe-di-camarones.md) | Vegetarische Suppe – inspiriert von Peruanischer Chupe di Camarones | Suppe & Eintopf | Suppe & Eintopf |  |
| [warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md](../apps/web/src/content/recipes/warmer-asia-brokkoli-salat-mit-sojamiso-sauce.md) | Warmer Asia Brokkoli Salat mit Soja/Miso-Sauce | Salat | Salat |  |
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

Keine offenen Zusammenführungen.

### 5. Mögliche Duplikate

Nur Hinweise, nichts wird gelöscht. Ähnlichkeit = Jaccard-Index über Wörter aus Titel, Zutatennamen bzw. Schritt-Texten (0–1). Paare aus KNOWN_DISTINCT sind ausgeblendet.

Keine neuen Kandidaten.
## Änderungen pro Datei
