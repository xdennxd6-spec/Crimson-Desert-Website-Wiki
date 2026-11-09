# Stilregeln für die englische Fassung des Crimson-Desert-Wikis

Stand 03.11.2026 (Phase 1). Gilt für alle Pakete unter `i18n/pakete/` und für `i18n/ui-en.json`.
Ziel ist der Ton englischer Gaming-Wikis (Fextralife, Game8, PowerPyx): knapp, sachlich, Spielbegriffe genau so,
wie sie im englischen Spiel heißen.

## Grundregeln

1. **Nichts hinzufügen, nichts weglassen.** Jede Aussage, jede Zahl, jede Quellenangabe und jeder Vorbehalt
   („laut questlog“, „nicht belegt“, „unbestätigt“) bleibt erhalten. Keine eigenen Spielfakten ergänzen, auch wenn
   sie bekannt scheinen.
2. **Namen bleiben, wie sie im Text stehen.** Item-, Waffen-, Boss-, Orts-, NPC-, Quest- und Skillnamen sind in
   den Daten schon englisch (Spielschreibweise) und werden nicht verändert, auch nicht in Anführungszeichen
   (`'The Abyss'`, „Rescue the freesword“ bleibt Wortlaut). Englische Namen, die der deutsche Text nur in
   deutscher Form nennt, kommen aus `i18n/glossar.json`.
3. **Glossar ist verbindlich.** `i18n-check` prüft es. Werte mit `?` sind unsicher und werden nicht erzwungen;
   dann den deutschen Begriff sinngemäß übersetzen und im Bericht nennen, nichts erfinden.
4. **Zahlen exakt übernehmen**, nur das Format anpassen: Tausenderpunkt wird Komma (`1.593` → `1,593`),
   Dezimalkomma wird Punkt (`12,5` → `12.5`), Datum `07.10.2026` bleibt wie es ist (Zahlen müssen gleich bleiben).
   `+0`, `+10`, `Lv.2`, `×14`, `x2` unverändert.
5. **HTML-Tags und Platzhalter** (`<b>`, `<br>`, `${...}`) unverändert und in derselben Anzahl übernehmen.
6. **Formeln, mit denen der Code rechnet, wortgleich wie im Glossar:**
   `ATK nach Refinement: +0 = 12, +10 = 34` → `ATK after Refinement: +0 = 12, +10 = 34`,
   `DEF nach Refinement: …` → `DEF after Refinement: …`, `Höchststufe (+10)` → `max level (+10)`.
   Die Itemkarte liest daraus den +0/+10-Schalter (Code-Patch in `scripts/gen-en.mjs` kennt genau diese Form).
7. **Kurz und im Wiki-Ton:** Satzfragmente bleiben Fragmente („Truhe im Valgrind Tomb“ → „Chest in Valgrind Tomb“).
   Imperativ für Anleitungen („Go to …“, „Solve …“). Keine Höflichkeitsformeln, kein Marketing.
8. **Amerikanisches Englisch** (armor, color, gray nur wo das Spiel es so schreibt; Spielnamen wie „Greymane“ bleiben).
9. **Abkürzungen:** `Kap. 5` → `Ch. 5`, `Kapitel 5` → `Chapter 5`, `z. B.` → `e.g.`, `u. a.` → `among others`,
   `ca.`/`~` → `approx.`/`~`, `NO-Pailune` → `NE Pailune`, `SW von Hernand` → `SW of Hernand`.
10. **Typische Begriffe:** Händler → Vendor (mehrere Namen: „Vendors: A, B“), Schmied → Blacksmith, Truhe → chest, Bauplan → blueprint,
    Rezept → recipe, Belohnung → reward, Fundort → location, Beute → loot, Drop bleibt drop, Questreihe → questline,
    Nebenquest → side quest, Fraktion → faction, Sockel → socket (Abyss-Ausrüstung; ein Sockel als Podest in Rätseln ist „pedestal“), Verfeinerung → Refinement, Silber → Silver,
    Abyss-Sockel → Abyss Gear socket, Krit.-Rate → Critical Rate, Angriffstempo → Attack Speed,
    „nicht erfasst“ → „not recorded“, „nicht belegt“ → „not confirmed“, „unbestätigt“ → „unconfirmed“,
    „laut questlog“ → „per questlog“, „geprüft 01.11.2026“ → „checked 01.11.2026“, „Bauplan nicht erfasst“ → „blueprint not recorded“,
    „Fundort des Bauplans nicht erfasst“ → „blueprint location not recorded“.
11. **Quellen- und Pflegevermerke** (z. B. „Am 07.10.2026 von … umbenannt“) werden mitübersetzt, nicht gestrichen.
12. **Keine Gedankenstriche erfinden.** Steht im Deutschen ` — `, darf er bleiben; neue Sätze ohne Gedankenstrich.
13. **Deutsche Zitate** (seit 08.11.2026): Nennt der Text einen deutschen Spielnamen ausdrücklich als deutsch
    (Deutsch „der Wilde Reißer Ravok“, DE 'Morgen in der neuen Heimstatt'), bleibt das Zitat deutsch, und direkt
    davor steht `German` bzw. `DE`: `German "der Wilde Reißer Ravok"`. Nur in dieser Form zählt `i18n-check` die
    deutschen Wörter darin nicht als Restwörter. Ein deutscher Questname ohne solchen Hinweis wird zum englischen
    Spielnamen (Glossar), der deutsche darf in Klammern mit `German` folgen.

## Beispielpaare

| Deutsch | Englisch |
|---|---|
| Drop: Draven the Crowcaller (Kap. 5) | Drop: Draven the Crowcaller (Ch. 5) |
| ATK nach Refinement: +0 = 10, +10 = 30 (questlog-Item 200072; Fextralife-Tabelle identisch). | ATK after Refinement: +0 = 10, +10 = 30 (questlog item 200072; Fextralife table matches). |
| Händler: Kathor, Tranan (questlog) | Vendors: Kathor, Tranan (questlog) |
| Crafting: Iron Ore ×14 + Copper Ore ×4 (Rezeptstufe +3) | Crafting: Iron Ore ×14 + Copper Ore ×4 (recipe tier +3) |
| Rezept: 10x Iron Ore + 2x Copper Ore (Rezeptstufe +2); Bauplan nicht erfasst (questlog) | Recipe: 10x Iron Ore + 2x Copper Ore (recipe tier +2); blueprint not recorded (questlog) |
| Missionsbelohnung: 'Chaos Forest' (Quest 'The Abyss') (questlog) | Mission reward: 'Chaos Forest' (Quest 'The Abyss') (questlog) |
| Truhe im Valgrind Tomb (am Eingang rechts ducken, Pfad bis zum Ende; Fextralife) | Chest in Valgrind Tomb (crouch to the right at the entrance, follow the path to the end; Fextralife) |
| Standard-Startwaffe (Kliff) | Default starting weapon (Kliff) |
| Fundort nicht erfasst | Location not recorded |
| Fundort und Händler nicht belegt | Location and vendor not confirmed |
| Kauf bei Händlern (~196 Bronze; Preis je nach Fraktions-Ruf) | Sold by vendors (~196 Bronze; price depends on faction reputation) |
| Schilde nutzen DEF statt ATK/Crit. | Shields use DEF instead of ATK/Crit. |
| Fraktions-Beitragsshop: Händler Haldwin, 30 Hernandian Contribution (questlog) | Faction contribution shop: Vendor Haldwin, 30 Hernandian Contribution (questlog) |
| Beute von Priest-Feinden (15 %, questlog) | Loot from Priest enemies (15%, questlog) |
| Icemoor Castle Ruins, West-Hernand: liegt am Fass neben der Truhe, nicht darin | Icemoor Castle Ruins, western Hernand: lies by the barrel next to the chest, not inside it |
| Am 07.10.2026 von „Lucon Shield“ auf den questlog-Namen umbenannt (ID 290508); Großer Schild. | Renamed from "Lucon Shield" to the questlog name on 07.10.2026 (ID 290508); large shield. |
| Sanctum of Atonement, nördlich des „A“ von „HERNAND“ auf der Karte (Fextralife) | Sanctum of Atonement, north of the "A" in "HERNAND" on the map (Fextralife) |
| Fundort nicht erfasst; getragen von Sir Catfish (ob es dabei droppt, ist nicht belegt) (questlog) | Location not recorded; carried by Sir Catfish (whether it drops is not confirmed) (questlog) |
| th.gl Spieldaten, Verfeinerung +10 | th.gl game data, Refinement +10 |

## Ablauf je Paket (Phase 2)

```bash
node scripts/i18n-fill.mjs 101-ruestungen --zeigen > /tmp/p.txt      # hash<TAB>de
# Übersetzen, Antwort als {"<hash>": "<en>"} speichern, z. B. /tmp/a.json
node scripts/i18n-fill.mjs 101-ruestungen /tmp/a.json
node scripts/i18n-check.mjs 101-ruestungen                           # Exit 0, sonst nachbessern
```
