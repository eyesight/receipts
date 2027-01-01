# Regeln für den Essensplaner

Stand: 2026-12-30. Der Planer ist noch **nicht gebaut**. Diese Datei hält fest,
nach welchen Regeln er später Vorschläge macht. Grundlage sind die Felder
`rating` und `planning` im Rezept-Frontmatter (siehe
`apps/web/src/content/config.ts`).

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
| `lastPlanned` liegt in den letzten 14 Tagen       | Gewicht × 0.2 |

Beispiel: Ein Favorit, der vor 10 Tagen geplant war, hat Gewicht 3 × 0.2 = 0.6.
Er bleibt also möglich, kommt aber deutlich seltener als ein gutes Rezept, das
länger nicht dran war (Gewicht 1).

Rezepte mit `status: okay` kommen nie in Batch-Slots. Für frische Abende
bleiben sie mit Gewicht 0.3 möglich, also etwa dreimal seltener als ein gutes
Rezept.

Rezepte mit `status: never` werden nie vorgeschlagen.

## „Neu ausprobieren“

Pro Plan kommen **1–2 Vorschläge** aus `status: untested` dazu, und zwar nur für
**frische Abende**, nie für Batch-Slots. Ungetestete Rezepte werden nicht auf
Vorrat gekocht, bevor wir wissen, ob sie uns schmecken.

## Abwechslung im Batch

Innerhalb der Batch-Slots möglichst verteilen:

- **Proteine** (`planning.protein`): nicht zweimal dasselbe Hauptprotein,
  solange es Alternativen gibt.
- **Methoden** (`planning.method`): nicht alles im Ofen. Ofen, Herd, Topf und
  Slowcooker lassen sich am selben Abend parallel nutzen.

Das sind weiche Regeln. Wenn der Pool zu klein ist, gewinnt die Gewichtung,
und der Plan weist auf die Wiederholung hin.

## Offene Punkte

- Wie viele Batch-Slots und frische Abende pro Plan?
- Zählt `kidFriendly: no` als Ausschluss oder nur als Hinweis?
