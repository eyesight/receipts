# Regeln für den Essensplaner

Stand: 2027-01-01. Diese Datei hält fest, nach welchen Regeln der Planer
Vorschläge macht. Grundlage sind die Felder `rating` und `planning` im
Rezept-Frontmatter (siehe `apps/web/src/content/config.ts`).

Umgesetzt in `apps/web/src/lib/planner.ts` (Regeln) und
`apps/web/src/scripts/admin/plan.ts` (CLI). Keine KI: Filter, Gewichtung und
gewichteter Zufall.

## Benutzung

```sh
pnpm admin:plan                          # 4 Batch, 4 frisch (davon 1 neu)
pnpm admin:plan --batch 5 --fresh 3 --new 2
pnpm admin:plan --kids                   # kidFriendly "no" ausschliessen
pnpm admin:plan --date 2027-01-03        # anderes Plandatum
```

Alternativ per Klick im Dev-Server (`pnpm dev`): Seite `/plan` → „Neuen Plan
erstellen“ (öffnet `/admin/plan`). Gleiche Regeln und Optionen wie die CLI; im
statischen Build gibt es weder Button noch Seite.

Der Vorschlag lässt sich danach bearbeiten: einzelne Rezepte neu würfeln,
ein Rezept per Titelsuche selbst einsetzen oder alles neu würfeln. Erst beim
Übernehmen wird geschrieben:

- `rating.lastPlanned` = Plandatum bei jedem gewählten Rezept
- der Plan als `plans/<datum>.md` im Repo (Frontmatter mit den Slots, darunter
  eine lesbare Fassung)

Danach committen und pushen. Die Seite `/plan` zeigt dann den neuesten Plan
mit Bildern und Hinweisen, darunter die früheren Pläne. Nach dem Kochen fragt `pnpm admin:rate` genau
diese Rezepte ab (alles, was in den letzten 21 Tagen geplant war).

## Ablauf

Alle 14 Tage gibt es einen Plan mit zwei Arten von Slots:

- **Batch-Slots**: Gerichte für den Vorkoch-Abend, die eingefroren werden.
- **Frische Abende**: Gerichte, die am selben Tag frisch gekocht werden.

Beim Erstellen setzt der Planer für jedes gewählte Rezept `rating.lastPlanned`
auf das Plandatum. Damit kann `pnpm admin:rate` danach abfragen, was gekocht
wurde.

## Bewertungsstufen

| Status     | Bedeutung        | Öffentliche Seite      | Batch-Slots | Frische Abende        |
|------------|------------------|------------------------|-------------|-----------------------|
| `favorite` | Favorit          | sichtbar, Badge ★      | ja          | ja                    |
| `good`     | gut              | sichtbar, Badge ✓      | ja          | ja                    |
| `okay`     | geht so          | sichtbar, kein Badge   | nein        | selten                |
| `never`    | nie wieder       | ausgeblendet           | nein        | nein                  |
| `untested` | ungetestet       | sichtbar               | nein        | als „Neu ausprobieren“ |

`okay` ist für Gerichte, die essbar waren, aber nicht oft wiederkommen sollen.
Was beim nächsten Mal anders sein soll, gehört in `rating.notes`.

## Welche Rezepte überhaupt

Nur Abendessen:

- Batch-Slots: Kategorie „Hauptgericht“ oder „Suppe & Eintopf“
- Frische Abende und „Neu ausprobieren“: zusätzlich „Salat“

Saucen, Beilagen, Brot, Kuchen usw. werden nie vorgeschlagen (per Suche aber
von Hand einsetzbar).

`kidFriendly: no` ist standardmässig nur ein Hinweis im Plan. Mit `--kids`
werden solche Rezepte ganz ausgeschlossen.

## Batch-Slots

Ein Rezept kommt nur in einen Batch-Slot, wenn **beides** zutrifft:

- `rating.status` ist `good` oder `favorite`
- `planning.freezable` ist `yes` oder `partial`

Bei `partial` zeigt der Plan `planning.freezeNote` an, damit klar ist, was
frisch dazukommt.

Wie viele Rezepte gerade in Frage kommen, zeigt `pnpm admin:stats` unter
„Batch-Abend-Pool“.

## Gewichtung

Die Auswahl ist zufällig, aber gewichtet:

| Bedingung                                         | Gewicht      |
|---------------------------------------------------|--------------|
| `status: favorite`                                | 3            |
| `status: good`                                    | 1            |
| `status: okay` (nur frische Abende)               | 0.3          |
| `status: untested` (nur „Neu ausprobieren“)       | 1            |
| `lastPlanned` liegt 0–14 Tage zurück              | Gewicht × 0.2 |

Beispiel: Ein Favorit, der vor 10 Tagen geplant war, hat Gewicht 3 × 0.2 = 0.6.
Er bleibt also möglich, kommt aber deutlich seltener als ein gutes Rezept, das
länger nicht dran war (Gewicht 1).

Rezepte mit `status: okay` kommen nie in Batch-Slots. Für frische Abende
bleiben sie mit Gewicht 0.3 möglich, also etwa dreimal seltener als ein gutes
Rezept.

Rezepte mit `status: never` werden nie vorgeschlagen.

## „Neu ausprobieren“

Pro Plan kommen **1–2 Vorschläge** (Standard 1, `--new 2`) aus `status: untested` dazu, und zwar nur für
**frische Abende**, nie für Batch-Slots. Ungetestete Rezepte werden nicht auf
Vorrat gekocht, bevor wir wissen, ob sie uns schmecken.

## Abwechslung im Batch

Innerhalb der Batch-Slots möglichst verteilen. Die Gerichte werden
nacheinander gezogen; jedes weitere wird abgewertet (Gewicht × 0.25), wenn:

- **Protein**: sein Hauptprotein (erster Eintrag in `planning.protein`, ohne
  `keins`) schon im Batch ist.
- **Ofen**: es `ofen` nutzt und schon die Hälfte der Batch-Slots (aufgerundet)
  im Ofen ist. Herd, Topf und Slowcooker lassen sich parallel nutzen.

Das sind weiche Regeln: Wiederholungen werden seltener, aber nicht verboten.
Kommt es doch dazu, steht im Plan ein Hinweis („Protein doppelt im Batch“,
„viel Ofen im Batch“), und man kann das Rezept neu würfeln.

## Hinweise im Plan

Pro Rezept zeigt der Plan bei Bedarf: was bei `partial` frisch dazukommt
(`freezeNote`), die Anpassung fürs Kind (`kidNote`), „nicht kindertauglich“,
„vor N Tagen schon geplant“ und die Abwechslungs-Hinweise oben.
