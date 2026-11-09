// Crimson-Desert-Wiki — Datenbestand, am 23.08.2026 aus index.html ausgelagert.
// REIHENFOLGE IST TRAGEND: Bloecke referenzieren frueher definierte (TDZ) — nicht umsortieren,
// Datei laedt als klassisches Script-Tag (src) VOR dem Hauptscript in index.html.
// Enthaelt: PATCHES, MINIGAMES, ENEMY_IMGS, ENEMIES, BEST_PH_PAL, NPC_PAL, QLG, NPC_IMGS, NPC_IMGS_CDN, NPCS
const PATCHES=[
  {ver:"2.04.08",date:"06.11.2026",size:"Patch nach den sieben DLC-Hotfixes, veröffentlicht am 06.11.2026 um 09:50 UTC, also 10:50 MEZ (boardNo 152; Steam-Zweitveröffentlichung 09:52 UTC). Anders als die Vorgänger ohne den Titelzusatz „Hotfix für alle Plattformen“ und mit gestaffelter Verteilung. 26 Punkte unter der Überschrift Patch-Details: Framerate, Unterwasserhöhlen, Freies Bauen und Wohn-System, Seefahrt, die Antragsquest bei den Hexen, Leviakans Schuppe als neue Beute. Keine Downloadgröße, keine Build-Nummer.",features:[
    {cat:"Patch-Details",items:[
      "<b>Framerate-Einbrüche</b> in bestimmten Gebieten wurden reduziert. Pearl Abyss arbeitet weiter an den Einbrüchen, die in bestimmten Situationen oder bei einigen Inhalten auftreten.",
      "Behoben: Das <b>Steuerrad des Segelschiffs</b> drehte sich beim Steuern nicht.",
      "[PS5] Behoben: In einigen <b>Zwischensequenzen</b> kam es zu Abstürzen.",
      "[Mac] Behoben: Ein Absturz nach dem Besiegen von <b>Leviakan</b> verhinderte den weiteren Fortschritt.",
      "Neu: Beim Besiegen von <b>Leviakan</b> kann nun <b>Leviakans Schuppe</b> als Beute erhalten werden.",
      "Behoben: In einigen <b>Unterwasserhöhlen</b> ließ sich der Charakter nicht mehr steuern.",
      "Behoben: In einigen <b>Unterwasserhöhlen</b> konnte man nicht erneut tauchen.",
      "Behoben: Das Haus konnte im Modus <b>„Freies Bauen“</b> unter bestimmten Umständen verschwinden.",
      "Neu: Beim Löschen eines Raums im Modus <b>„Freies Bauen“</b> erscheint jetzt ein Bestätigungsfenster.",
      "Behoben: Nach einer Wiederbelebung auf <b>„Dem trunkenen Wels“</b> (<em>Drunken Catfish</em>) erschien man unter dem Schiff.",
      "Behoben: Die Kamera ließ sich während der <b>Erschließung</b> (<em>pioneering</em>) gelegentlich nicht steuern.",
      "Behoben: Der <b>Goldene Marlin</b> (<em>Golden Striped Marlin</em>) ließ sich nicht aus dem Handelswaren-Slot entfernen.",
      "Behoben: Auf dem <b>Meer des Schweigens</b> (<em>Sea of Silence</em>) begegnete man dem <b>Geisterschiff</b> nicht, wenn man sich an Bord eines anderen Geisterschiffs befand.",
      "Behoben: Lud man in der Nähe des Ankerplatzes bestimmter Inseln einen Spielstand, erschien das Schiff auf der Insel.",
      "Behoben: Die <b>Antragsquest bei den Hexen</b> wurde nicht abgeschlossen, obwohl die Interaktion für den Antrag (<em>Propose</em>) abgeschlossen war.",
      "Behoben: Platzierte Innenobjekte verschwanden, wenn man im <b>Wohn-System</b> „Änderungen rückgängig machen“ auswählte.",
      "Behoben: Beim Betreten des <b>Wohn-Modus</b> wurde man unter bestimmten Umständen zu einem Wohnbereich an einem anderen Ort versetzt.",
      "Behoben: Die <b>Verbesserungsstufe der Ausrüstung</b> wurde unter bestimmten Umständen zurückgesetzt, wenn mehrere Konten mit demselben Spielstand spielten.",
      "Behoben: Einige <b>Outfits</b> wurden unnatürlich dargestellt.",
      "Neu: Die <b>Gefleckte Robbe</b> (<em>Spotted seal</em>) kann jetzt gefüttert werden.",
      "Behoben: Beim Loslassen während des <b>Hangelns</b> wurde unbeabsichtigt das Rollen ausgelöst.",
      "Behoben: <b>Karanda-Kugeln</b> (<em>Karanda's Spheres</em>) erzeugten ununterbrochen Projektile.",
      "Behoben: Monster mit <b>Musketen</b> zielten in eine seltsame Richtung.",
      "[Damiane] Behoben: Die Fähigkeit <b>„Stechen: Perfektion“</b> (<em>Ascended Stab</em>) wurde bei Verwendung eines Langschwerts nicht korrekt angewandt. <span style='color:var(--gdim)'>Einordnung: Die englische Fassung schreibt <em>two-handed sword</em>.</span>",
      "Behoben: Das Spiel konnte abstürzen, wenn man sich der <b>Burg oder den Verwaltungseinrichtungen</b> aus der Ferne näherte, nachdem dort eine große Anzahl an Bodenbelägen platziert worden war.",
      "Neu: Trifft man auf einen <b>Fischschwarm</b>, wird jetzt der zugehörige Hilfstext angezeigt."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Steam (PC), Steam (Mac) und PlayStation: <em>Patch jetzt verfügbar</em>. XBOX, Epic Games Store und Mac App Store: <em>wird derzeit vorbereitet</em> (Stand der Notice beim Abruf am 07.11.2026). Keine Downloadgröße, keine Build-Nummer.",
      "Bekannte Probleme: Die offizielle Liste (boardNo 68) wurde zu diesem Patch nicht aktualisiert, Stand weiter 05.11.2026, 03:00 UTC, 15 Punkte. Die vollständige Liste führt Pearl Abyss in der Notice „Crimson Desert Known Issues“ (boardNo 68).",
      "Quelle: offizielle Patch-Notizen Version 2.04.08, Pearl Abyss, 06.11.2026 09:50 UTC (boardNo 152), deutsche und englische Fassung gegengeprüft."
    ]}
  ]},
  {ver:"2.04.07",date:"05.11.2026",size:"Siebter Hotfix nach dem DLC-Start, veröffentlicht am 05.11.2026 spätestens um 03:20 UTC, also 04:20 MEZ (boardNo 151; Steam-Zweitveröffentlichung 03:20 UTC; die Detailseite nennt in beiden Sprachfassungen 00:00 UTC, also 01:00 MEZ, die Abweichung ist ungeklärt). Ein einziger Punkt unter der Überschrift Patch-Details, kein neuer Inhalt. Keine Downloadgröße, keine Build-Nummer.",features:[
    {cat:"Patch-Details",items:[
      "Behoben: Der Gegenstand <b>„Niburak-Stoffrüstung“</b> (<em>Nibrak Cloth Armor</em>) verschwand. <span style='color:var(--gdim)'>Einordnung: Die Notice nennt weder Auslöser noch Umstände und sagt nicht, ob verschwundene Rüstungen zurückkommen.</span>"
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX und Epic Games Store: <em>Patch jetzt verfügbar</em>. Mac App Store: <em>wird derzeit vorbereitet</em> (Stand der Notice beim Abruf am 05.11.2026). Keine Downloadgröße, keine Build-Nummer. <span style='color:var(--gdim)'>Einordnung: Der Mac App Store hängt seit dem DLC-Start über alle sieben Hotfixes hinweg zurück.</span>",
      "Bekannte Probleme: Die offizielle Liste (boardNo 68) wurde am 05.11.2026 um 03:00 UTC aktualisiert und zählt jetzt 15 Punkte. Entfernt ist die Rückkehr zum Titelbildschirm beim Mehrfach-Schenken, die 2.04.06 als behoben gemeldet hatte. Die vollständige Liste führt Pearl Abyss in der Notice „Crimson Desert Known Issues“ (boardNo 68).",
      "Quelle: offizielle Patch-Notizen Version 2.04.07, Pearl Abyss, 05.11.2026 00:00 UTC laut Detailseite (boardNo 151), deutsche und englische Fassung gegengeprüft; Steam-News 05.11.2026 03:20 UTC."
    ]}
  ]},
  {ver:"2.04.06",date:"04.11.2026",size:"Sechster Hotfix nach dem DLC-Start, veröffentlicht am 04.11.2026 um 05:10 UTC, also 06:10 MEZ (boardNo 150; Steam-Zweitveröffentlichung ebenfalls 05:10 UTC). 24 Punkte unter der einzigen Überschrift Patch-Details, kein neuer Inhalt: Abstürze, Erschließungsmissionen, Handelswaren, das Lumen-Einhandschwert, Freies Bauen und mehrere Punkte aus der Liste bekannter Probleme. Keine Downloadgröße, keine Build-Nummer.",features:[
    {cat:"Patch-Details",items:[
      "[AMD] Behoben: Mit Treiberversion 26.10.1 stürzte das Spiel in der Region <b>Pailune</b> ab, wenn die Option <b>„Filmisch“</b> (<em>Cinematic</em>) aktiviert war. <span style='color:var(--gdim)'>Einordnung: Der Punkt ist damit von der Liste bekannter Probleme entfernt. Ein früherer AMD-Punkt zu 26.10.1 galt schon mit 2.04.02 als behoben und kam am 01.11.2026 in geänderter Form zurück.</span>",
      "<b>Framerate-Einbrüche</b> in bestimmten Gebieten wurden reduziert. Pearl Abyss arbeitet weiter an den Einbrüchen, die in bestimmten Situationen oder bei einigen Inhalten auftreten. <span style='color:var(--gdim)'>Einordnung: Die englische Fassung schrieb zunächst <em>Fixed</em> und wurde am 04.11.2026 auf <em>Improved</em> korrigiert.</span>",
      "Behoben: Die <b>Besatzungsmitglieder</b> an Bord sprachen unnatürlich viele Dialoge.",
      "Behoben: Beim Entsenden von zwei oder mehr <b>Erschließungsmissionen</b> (<em>pioneering missions</em>) ließ sich die vorherige Mission nicht abschließen.",
      "Behoben: Eine <b>Erschließungsmission</b> ließ sich nicht abschließen, wenn sich ein Schiff in der Nähe des Ankerplatzes befand.",
      "Behoben: Die <b>Abyss-Grenzsteine</b> (<em>Abyss Cressets</em>) an den geheimen Orten und in Ruinen im Ozean funktionierten nicht ordnungsgemäß.",
      "Behoben: Der Effekt des Belohnungsgegenstands für <b>Bekanntheit Lv. 5</b> in der Verwaltung wurde nicht für alle Charaktere gemeinsam angewandt.",
      "Behoben: <b>Drachenpiraten</b> (<em>Kite Pirates</em>) konnten in das Innere des <b>Sturmschiffs des Ostens</b> (<em>Assault Ship of the East</em>) gelangen.",
      "Behoben: Beim <b>Tauchen</b> wurden in bestimmten Situationen einige Soundeffekte nicht wiedergegeben. <span style='color:var(--gdim)'>Einordnung: Die Liste bekannter Probleme führt fehlende Soundeffekte unter Wasser am 04.11.2026 weiterhin.</span>",
      "Behoben: Beim Tauchen mit <b>Damiane</b> stürzte das Spiel gelegentlich ab, wenn lateinamerikanisches Spanisch als Spielsprache eingestellt war.",
      "Behoben: Das Gelände am Eingang der Region des <b>Ritters der Leere</b> (<em>Knight of Void</em>) wurde unnatürlich dargestellt.",
      "Behoben: Beim Umladen von <b>Handelswaren</b> vom Schiff auf den Wagen verschwanden einige davon. <span style='color:var(--gdim)'>Einordnung: Die Liste bekannter Probleme führt am 04.11.2026 weiterhin eine falsche Menge beim Verladen von Waren der Insel Samora.</span>",
      "Behoben: Das Sternbild <b>„Kamel“</b> befand sich in einer unzugänglichen Region. <span style='color:var(--gdim)'>Einordnung: Die Liste bekannter Probleme führt das Sternbild am 04.11.2026 weiterhin, zusammen mit dort genannten besetzten Stützpunkten, die dieser Patch nicht erwähnt.</span>",
      "Behoben: Die Symbole <b>gesuchter Verbrecher</b> (<em>outlaws</em>) wurden auf der Karte und der Minikarte nicht angezeigt.",
      "Behoben: Nach dem Erlernen einer <b>Fähigkeit</b> wurden beim Aufrufen über die Direktverknüpfung weder Beschreibung noch Video angezeigt.",
      "Behoben: Beim Verschenken mehrerer Gegenstände über <b>„Schenken“</b> wurde man gelegentlich zum Titelbildschirm zurückgeworfen. <span style='color:var(--gdim)'>Einordnung: Ein Folgefehler der mit 2.04.03 eingeführten Mehrfachauswahl. Die Liste bekannter Probleme führte ihn am 04.11.2026 noch; am 05.11.2026 (03:00 UTC) ist der Punkt entfernt.</span>",
      "Behoben: Das <b>Lumen-Einhandschwert</b> (<em>Lumen Sword</em>) konnte unter bestimmten Umständen zerstört werden. Ein bereits zerstörtes Lumen-Schwert kann nun wiederhergestellt werden.",
      "Behoben: Der Charakter bewegte sich beim Verlassen eines <b>Segelschiffs oder einer Fähre</b> an eine fehlerhafte Position. <span style='color:var(--gdim)'>Einordnung: Die englische Fassung schreibt <em>ship or a rowboat</em>.</span>",
      "Behoben: Der <b>Sternbildhelm</b> (<em>Constellation Helm</em>) ließ sich beim Schwimmen nicht verwenden.",
      "[Oongka] Behoben: Die Fähigkeit <b>„Verwüstung: Perfektion“</b> (<em>Ascended Devastation</em>) wurde bei einigen Waffen nicht korrekt angewandt.",
      "Behoben: In Seeschlachten wurde nach dem vollständigen Aufladen aller Schiffskanonen der Sound für das abgeschlossene Nachladen mehrfach abgespielt.",
      "Beim Besiegen des <b>Geisterschiffs</b> und des <b>trunkenen Welses</b> werden die Belohnungsgüter nun garantiert vergeben. <span style='color:var(--gdim)'>Einordnung: Die englische Fassung schreibt wörtlich das Gegenteil (<em>Rewards are not granted</em>), steht aber ebenfalls unter den Behebungen. Maßgeblich ist hier die deutsche Fassung.</span>",
      "Behoben: Der Bildschirm blieb unter bestimmten Umständen nach dem Eintreten in den Modus <b>„Freies Bauen“</b> schwarz.",
      "Behoben: Das Spiel stürzte gelegentlich ab, wenn man sich einem im Modus <b>„Freies Bauen“</b> errichteten Haus näherte."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX und Epic Games Store: <em>Patch jetzt verfügbar</em>. Mac App Store: <em>wird derzeit vorbereitet</em> (Stand der Notice beim Abruf am 05.11.2026). Keine Downloadgröße, keine Build-Nummer. <span style='color:var(--gdim)'>Einordnung: Epic stand beim ersten Abruf am 04.11.2026 noch auf „wird vorbereitet“.</span>",
      "Bekannte Probleme: Die offizielle Liste (boardNo 68) wurde am 04.11.2026 um 06:00 UTC aktualisiert und zählt jetzt 16 Punkte. Entfernt ist nur der AMD-Punkt. Vier in diesem Hotfix als behoben gemeldete Themen standen dort am 04.11.2026 weiterhin: Mehrfach-Schenken, Handelswaren beim Verladen, Soundeffekte unter Wasser und das Sternbild Kamel. Das Mehrfach-Schenken ist seit dem 05.11.2026 (03:00 UTC) entfernt, die anderen drei führt die Liste auch dort weiter. Die vollständige Liste führt Pearl Abyss in der Notice „Crimson Desert Known Issues“ (boardNo 68).",
      "Quelle: offizielle Patch-Notizen Version 2.04.06, Pearl Abyss, 04.11.2026 05:10 UTC (boardNo 150), deutsche und englische Fassung gegengeprüft; Zeitpunkt per Steam-News bestätigt (04.11.2026 05:10 UTC)."
    ]}
  ]},
  {ver:"2.04.05",date:"01.11.2026",size:"Fifth hotfix after the DLC launch, released on 01.11.2026 shortly before 14:21 UTC, i.e. shortly before 15:21 CET (boardNo 149; Steam second release 14:21 UTC; the detail page incorrectly states 04:28 UTC in both language versions, the time of the previous hotfix). Four items under the single heading Patch Details, bug fixes only, no new content: one crash and three blocked quests. With this hotfix XBOX is up to date again, only the Mac App Store is still pending. No download size, no build number.",features:[
    {cat:"Patch-Details",items:[
      "Behoben: Im Kampf gegen <b>Ravok</b> stürzte das Spiel ab. <span style='color:var(--gdim)'>Einordnung: Deutsch „der Wilde Reißer Ravok“, englisch <em>Ravok of the Savage Fangs</em>. Gemeint ist der seit dem Grundspiel dokumentierte Anführer der Fraktion Wilder Reißer, kein neuer DLC-Boss. Der Absturz stand seit dem 01.11.2026, 03:00 UTC auf der Liste bekannter Probleme und ist mit dieser Behebung wieder daraus entfernt.</span>",
      "Behoben: Damianes eigene Quest <b>„Aus der Asche“</b> (<em>End and Beginning</em>) ließ sich nicht fortsetzen, wenn die Hauptquest „Ende der Reise“ in einem bestimmten Zeitraum abgeschlossen wurde. <span style='color:var(--gdim)'>Einordnung: Welcher Zeitraum, sagt Pearl Abyss nicht. Der Punkt stand seit dem 01.11.2026, 03:00 UTC auf der Liste bekannter Probleme. Der offizielle deutsche Questname ist „Aus der Asche“, belegt durch die deutsche Fassung dieser Patch-Notizen.</span>",
      "Fixed: <b>Quests in which you can propose to some witches</b> could not be continued.",
      "Behoben: Kliffs Quest <b>„Jenseits der Ränder“</b> (<em>Beyond the Margins</em>) ließ sich nicht fortsetzen, solange sich keine <b>Angelrute</b> im Besitz des Spielers befand."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>currently being prepared</em>. No download size, no build number. <span style='color:var(--gdim)'>Note: XBOX lagged behind at 2.04.03 and 2.04.04 and is up to date again here. The Mac App Store has lagged behind since the DLC launch across all five hotfixes.</span>",
      "Known issues: The official list (boardNo 68) was updated together with this hotfix on 01.11.2026 at 14:00 UTC. The two items fixed here (Ravok, Damiane's quest) are removed. Two items are new: the <b>return to the title screen</b> when several items are gifted to an NPC at once (a follow-up bug of the multi-select introduced with 2.04.03), and again the <b>AMD driver error 26.10.1</b>, now as a crash in Pailune with the \"Cinematic\" option enabled, with the new workaround of driver version 26.9.1 or older. Pearl Abyss maintains the full list in the notice \"Crimson Desert Known Issues\" (boardNo 68).",
      "Source: official patch notes version 2.04.05 (hotfix for all platforms), Pearl Abyss, 01.11.2026 (boardNo 149), German and English versions cross-checked; timing per Steam news (01.11.2026 14:21 UTC). <span style='color:var(--gdim)'>Note: The detail page incorrectly states 04:28 UTC in both language versions, the time of the predecessor boardNo 148. The same error already occurred with boardNo 146. For the cleanly dated hotfixes, Steam was 3 to 16 minutes after the board, so the actual release is at approx. 14:05 to 14:21 UTC.</span>"
    ]}
  ]},
  {ver:"2.04.04",date:"01.11.2026",size:"Fourth hotfix after the DLC launch, released on 01.11.2026 at 04:28 UTC, i.e. 05:28 CET (boardNo 148; Steam second release 04:31 UTC). Only three items under the single heading Patch Details, bug fixes only, no new content. The first item is the most serious of the 2.04 series: a duplication bug with equipment that counts as a key item. At release, the patch was not yet available on XBOX and in the Mac App Store. No download size, no build number.",features:[
    {cat:"Patch-Details",items:[
      "Fixed: <b>Equipment pieces that count as key items</b> were automatically unequipped after loading a save or logging in again and additionally <b>duplicated</b> in the inventory if they had been equipped on a Greymane. <span style='color:var(--gdim)'>Note: Instead of logging in again, the English version mentions restarting the game (<em>restarting the game</em>).</span>",
      "Fixed: Livestock registered at the <b>Livestock Farm</b> disappeared.",
      "Fixed: Some <b>gifting</b> interfaces were displayed in Korean. <span style='color:var(--gdim)'>Note: The English version words it more narrowly, saying <em>some text in the \"Gift\" UI</em> was affected.</span>"
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Steam (PC), Steam (Mac), PlayStation and Epic Games Store: <em>patch now available</em>. XBOX and Mac App Store: <em>currently being prepared</em> (state of the notice when retrieved on 01.11.2026). No download size, no build number. <span style='color:var(--gdim)'>Note: XBOX first fell behind with 2.04.03 and stayed behind here; only with 2.04.05 was XBOX up to date again. The Mac App Store has lagged behind since the DLC launch across all hotfixes.</span>",
      "Source: official patch notes version 2.04.04 (hotfix for all platforms), Pearl Abyss, 01.11.2026 04:28 UTC (boardNo 148), German and English versions cross-checked; timing confirmed via Steam news (01.11.2026 04:31 UTC)."
    ]}
  ]},
  {ver:"2.04.03",date:"31.10.2026",size:"Third hotfix after the DLC launch, released on 31.10.2026 at 12:00 UTC, i.e. 13:00 CET (boardNo 147; Steam second release 12:16 UTC). 13 items under the single heading Patch Details, no new content: pioneering missions, the gifting feature, festivals, flying pets, spouse gifts and several display bugs. At release, the patch was not yet available on XBOX and in the Mac App Store. No download size, no build number.",features:[
    {cat:"Patch-Details",items:[
      "Fixed: Certain <b>pioneering missions</b> (<em>pioneering missions</em>) could not be completed under certain circumstances.",
      "<b>Gifting</b> (<em>Gift</em>): You can now select multiple items at once and set the quantity per item.",
      "Fixed: When <b>gifting</b>, items were returned instead of handed over.",
      "<b>Festivals</b>: The intervals between customer visits no longer get longer at night.",
      "Fixed: <b>Flying pets</b> did not follow the character correctly in certain situations.",
      "Fixed: The <b>spouse</b> did not give gifts as intended after marriage.",
      "Fixed: During certain quest progress stages, the <b>unlock conditions for Kliff</b> could not be viewed.",
      "Fixed: In certain situations, the character was displayed as transparent when <b>switching characters</b>.",
      "Characters' <b>eyes</b> now look clearer.",
      "Fixed: <b>Underwater sound effects</b> could be heard in places that are not underwater, such as the title screen.",
      "Fixed: The <b>Abilities menu</b> of the character not currently being played was displayed incorrectly.",
      "[Keyboard/Mouse] Fixed: <b>Key prompts</b> overlapped during interactions.",
      "Fixed: The player character's <b>arms</b> trembled when facing an enemy."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Steam (PC), Steam (Mac), PlayStation and Epic Games Store: <em>patch now available</em>. XBOX and Mac App Store: <em>currently being prepared</em> (status of the notice when retrieved on 01.11.2026). No download size, no build number.",
      "Known issues: The official list (boardNo 68) was updated on 31.10.2026 at 14:00 UTC. New entries include, among others, disappearing <b>livestock on the ranch</b> and Gift menus partly displayed in Korean (per Pearl Abyss fixed with the next patch). The following update on 01.11.2026 at 03:00 UTC added the Damiane quest <b>\"From the Ashes\"</b> (<em>End and Beginning</em>), which cannot be continued if \"End of the Journey\" was completed within a certain time period, and missing movement sounds underwater. Pearl Abyss maintains the full list in the notice \"Crimson Desert Known Issues\" (boardNo 68).",
      "Source: official patch notes version 2.04.03 (hotfix for all platforms), Pearl Abyss, 31.10.2026 12:00 UTC (boardNo 147), German and English versions cross-checked; time confirmed via Steam news (31.10.2026 12:16 UTC)."
    ]}
  ]},
  {ver:"2.04.02",date:"30.10.2026",size:"Second hotfix after the DLC launch, released on 30.10.2026 (boardNo 146) between 15:00 and 17:00 UTC, i.e. 16:00 to 18:00 CET. 17 items under the single heading Patch Details, no new content; the focus is on the DLC additions spouse, sailing ships, diving and administration facilities. Pearl Abyss never released a version 2.04.01; it seems likely that the 2.04.00 hotfix was called that internally and that 2.04.02 brought the correction of the version display announced there. Pearl Abyss does not confirm this. No download size, no build number.",features:[
    {cat:"Patch-Details",items:[
      "Fixed: The <b>spouse</b> and the Greymane followed you into the water in certain situations.",
      "Fixed: The <b>spouse</b> repeatedly behaved unusually in combat.",
      "Fixed: <b>Pirates</b> teleported when they fell into the water.",
      "Fixed: The <b>Leviathan</b> stopped moving in certain situations.",
      "Fixed: The <b>sea serpent</b> did not attack properly. <span style='color:var(--gdim)'>Note: The English version says <em>sea serpents would not attack you</em>, i.e. plural and without the qualifying \"properly\".</span>",
      "Fixed: <b>NPCs</b> did not come out again after entering the toilet.",
      "Fixed: Some <b>sailing ships</b> stopped and no longer moved.",
      "Fixed: The <b>crew</b> of some sailing ships did not appear.",
      "Fixed: <b>Rewards</b> for certain quests and challenges were not granted.",
      "Fixed: occasional <b>crashes</b>.",
      "Fixed: <b>Administration revenues</b> increased unusually sharply in certain situations. <span style='color:var(--gdim)'>Note: Affects the facilities introduced with the DLC at liberated outposts (restaurant, sawmill, blacksmith, tailor).</span>",
      "Fixed: <b>Waterfalls</b> were rendered incorrectly.",
      "Fixed: <b>Oongka</b> was invisible in certain situations.",
      "<b>Pioneering</b>: When entering an area that can be developed, a notification now appears in the right menu, from which you can start the mission directly. <span style='color:var(--gdim)'>Note: The English version explicitly words this as an improvement to the pioneering system (<em>pioneering system</em>).</span>",
      "[AMD] Fixed: With driver version <b>26.10.1</b>, some graphics were displayed incorrectly. <span style='color:var(--gdim)'>Note: The entry was on the known issues list for only about twelve hours (added on 30.10. at 03:00 UTC, removed with the update at 15:00 UTC). The workaround listed there, rolling back to driver 26.8.1 or older, is therefore obsolete.</span>",
      "Fixed: Some <b>interactions</b> were not possible when the lantern was switched on while <b>diving</b>.",
      "Fixed: The character caught fire when trying to <b>board a ship</b> and could not board as a result."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>currently being prepared</em>. No download size, no build number.",
      "Source: official patch notes version 2.04.02 (hotfix for all platforms), Pearl Abyss, 30.10.2026 (boardNo 146), German and English versions cross-checked. <span style='color:var(--gdim)'>Note: The detail page gives 00:00 UTC as the release time, the same as for the previous hotfix (boardNo 145). That cannot be right: The patch fixes a bug that was only added to the known issues list at 03:00 UTC, and the post was not yet on the board at 08:40 UTC. A release between 15:00 UTC (known issues list update) and 17:00 UTC (second release on Steam) is verifiable.</span>"
    ]}
  ]},
  {ver:"2.04.00 Hotfix",date:"30.10.2026",size:"First hotfix after the DLC launch, released per the notice on 30.10.2026 at 00:00 UTC, i.e. 01:00 CET, two hours after the DLC patch (boardNo 145; Steam second release 07:26 UTC). Nine bug fixes under the single heading Patch Details, no new content; half of them concern the DLC additions sailing ship, diving and free building. Special note: Per the notes, the in-game version display stayed at 2.04.00 even after the hotfix, the changes took effect anyway, and the display is to be corrected with a later patch per the notes. No download size, no build number.",features:[
    {cat:"Patch-Details",items:[
      "Fixed: Some <b>Ascend</b> abilities (<em>Ascend</em>) were not applied correctly.",
      "[Damiane] Fixed: <b>Shield Toss</b> (<em>Shield Toss</em>) could be used several times in a row while diving.",
      "Per the English version, the <b>Glowing Seeds</b> (<em>Glowing Seeds</em>) can now be taken out during combat. <span style='color:var(--gdim)'>Note: The language versions contradict each other here. The English version words the change as an improvement (\"can now be taken out during combat\"), the German one as a bug fix with the opposite effect (\"fixed: Glowing Seeds could also be taken out during combat\"). Which direction applies cannot be determined from the notes.</span>",
      "Fixed: The <b>camera distance</b> changed after aiming with the <b>cannon of a sailing ship</b>.",
      "Fixed: The camera moved unnaturally for a moment when <b>boarding a sailing ship</b>.",
      "Fixed: In the <b>housing system</b>, some plants clipped through buildings.",
      "Fixed: In the <b>housing system</b>, items were placed in the wrong position when the monitor resolution differed from the in-game resolution.",
      "The flow of the quest <b>\"Footsteps in Unfamiliar Lands\"</b> (<em>Footsteps in Unfamiliar Lands</em>) was improved so that the mission can be played directly from the starting point.",
      "Fixed: <b>Kliff</b> was revived in a non-enterable region under certain circumstances after dying in the desert."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>currently being prepared</em>. No download size, no build number.",
      "Source: official patch notes version 2.04.00 (hotfix for all platforms), Pearl Abyss, 30.10.2026 00:00 UTC per detail page (boardNo 145), German and English versions cross-checked; Steam second release on 30.10.2026 at 07:26 UTC."
    ]}
  ]},
  {ver:"2.04.00",date:"29.10.2026",size:"The DLC patch: 2.04.00 brings the first DLC <b>\"Charting the Unknown\"</b> (<em>Crimson Desert Enhanced: Charting the Unknown</em>), released on 29.10.2026 at 22:00 UTC, i.e. 23:00 CET (boardNo 140). The notes divide it into four DLC chapters (story, ocean, life in Pywel, new threats), ten points under New, 18 main changes in six areas and ten points under Miscellaneous. Key features are a dedicated quest each for Kliff, Oongka and Damiane after \"Journey's End\", diving with a breath gauge, sailing ships including sea trade, free building in housing, two customizable castles, marriage via extended trust levels and the combat content \"Garden of Trials\". Important for Cross-Save: Saves from an environment with the DLC can neither be loaded without the DLC nor used via Cross-Save. The notes give no download size; on Mac (Steam and Mac App Store) the full game package must be downloaded again once.",features:[
    {cat:"Die Reise geht weiter",items:[
      "A <b>dedicated quest</b> was added for each of <b>Kliff, Oongka and Damiane</b>. After completing the main quest <b>\"Journey's End\"</b> (<em>Journey's End</em>), you can find them in the \"Journal\" (<em>Journal</em>) menu. <span style='color:var(--gdim)'>Note: The notes announce new stories, ranging from an ominous presence in the desert and a political conflict to an ancient secret beneath the waves.</span>"
    ]},
    {cat:"Erkundet den Ozean",items:[
      "New quest <b>\"A Wider World\"</b> (<em>A Wider World</em>), set at sea. It starts after completing the main quest <b>\"Howling Hill\"</b> (<em>Howling Hill</em>) and sufficiently expanding the <b>Greymanes Camp</b>.",
      "<b>Diving</b> with a new <b>breath gauge</b>: The higher the maximum breath capacity, the longer you can dive. Refinement of a <b>diving suit</b> increases the maximum breath capacity, new dishes regenerate it temporarily, and the <b>A.T.A.G.</b> gets sea exploration equipment that lets you dive.",
      "<b>Ships</b> as new means of transport: A <b>sailing ship</b> can be built yourself via a shipbuilding mission (dispatch) or bought from <b>ship managers</b> (<em>fleetmasters</em>) throughout Pywel. The ship managers in <b>Demeniss</b> and <b>Delesyia</b> sell ship equipment for individual outfitting. With the sailing ship you can engage in <b>sea trade</b>, and new trade goods are added for it.",
      "Various <b>underwater animals</b> as means of transport: depending on the species, subdue or feed them to gain <b>trust</b>, then register them as transport. <span style='color:var(--gdim)'>Note: The notes do not name which animal species they are.</span>",
      "Several <b>uncharted islands</b> (<em>uncharted islands</em>) with development missions.",
      "Numerous <b>treasure maps</b> (<em>treasure maps</em>) were added."
    ]},
    {cat:"Ein erfüllteres Leben in Pywel",items:[
      "The <b>housing system</b> was expanded: design and build your own floor plan, place walls and windows freely (menu \"Decorate\" › \"House Floor Plan\" › \"Free Build\"). Available once the camp at <b>Howling Hill</b> is completed and <b>\"Luke's Request\"</b> (<em>Luke's Request</em>) from the Greymanes faction quests in \"Grounds of the Sunrise\" (<em>Grounds of the Sunrise</em>) is finished.",
      "<b>Two castles</b> you can design yourself: <b>Drakesfall Castle</b> (<em>Drakesfall Castle</em>) after the main quest \"End of the Journey\" and liberating the stronghold, <b>Flame Knight's Castle</b> (<em>Flame Knight's Castle</em>) after Damiane's quest \"Politician\" (<em>Politician</em>) and liberating the stronghold. <span style='color:var(--gdim)'>Note: The DLC content overview (boardNo 137) mentions three specific castles, while the patch notes name two. The discrepancy is open.</span>",
      "Strongholds owned by the Greymanes are now shown in <b>blue</b> on the map. <span style='color:var(--gdim)'>Note: The English version says <em>light blue</em>.</span>",
      "New <b>management content</b> for liberated strongholds with its own map tab <b>\"Facilities\"</b> (<em>Facilities</em>): rent strongholds and run a <b>restaurant, sawmill, smithy, or tailor shop</b> there. The facilities keep running even when you are far away, special customers occasionally show up, and there are new rewards.",
      "New mission for a <b>camp festival</b>: For a limited time, NPCs with enough trust visit the camp, where trust rises faster. Certain visitors can be hired as <b>Honorary Greymanes</b> (<em>Honorary Greymanes</em>) and dispatched on missions like regular Greymanes, though some functions are unavailable for them.",
      "The <b>trust levels</b> were expanded: \"Interact\" › \"Flirt\" starts the extended trust level. After flirting, it keeps rising through \"Give Gift\" and \"Talk\" (each interaction only once per day). At 100 on the extended level, a <b>marriage proposal</b> is possible. If a playable character flirts with an NPC, that NPC's trust toward the other playable characters drops. For <b>witches</b>, the Sanctum quests of the respective witch must also be completed. After the wedding: spouse's appearance adjustable at the barber, icon on world map and minimap, \"Travel Together\", and regular gifts. The marriage can be dissolved, but per the notes this \"comes at a price\".",
      "A total of <b>17 new residences</b>, buildable via mission dispatches. The spouse lives in an assigned residence, and the map shows the owner's icon (Kliff, Oongka, or Damiane).",
      "New minigame <b>\"Dice Game\"</b> (<em>Banker's Dice</em>), playable in <b>Demeniss</b> and <b>Delesyia</b>."
    ]},
    {cat:"Neue Bedrohungen tauchen auf",items:[
      "New combat content <b>\"Garden of Trials\"</b> (<em>Garden of Trials</em>) after the main quest \"End of the Journey\", <b>10 groups</b> in total. Play alone or with the companions who accompanied you before entering, up to three characters (Kliff, Oongka, Damiane) in freely selectable order. <b>No healing from dishes</b>; if a character is defeated, the next one keeps fighting. Each completed group grants an effect that improves an existing ability. <span style='color:var(--gdim)'>Note: The German version places it \"in the Abyss near the Axiom Archive\", while the English version says <em>near the Axiom Archive Abyss</em>.</span>",
      "New <b>equipment</b>: armor, weapons, gear for mounts and pets, Abyss Gear, and more. <span style='color:var(--gdim)'>Note: The notes do not name individual items.</span>",
      "Several new, powerful <b>bosses</b>; a rematch against some is possible via <b>memory fragments</b>. <span style='color:var(--gdim)'>Note: The notes do not name the bosses.</span>"
    ]},
    {cat:"Neues",items:[
      "<b>Save files from a DLC environment</b> can neither be loaded in a non-DLC environment nor used via <b>Cross-Save</b>.",
      "The <b>NPC interaction</b> was reworked: \"Talk\" and \"Give Gift\" as separate entries, \"Interact\" for general interactions. Through \"Talk\" you share knowledge and gain trust, new books reveal residents' preferences, and the cooldown after a trust-raising interaction is displayed.",
      "Dedicated <b>insect habitat</b>; plus three new <b>legendary insects</b> with sighting reports.",
      "<b>Hairdressers</b> in larger cities, usable independently of the camp.",
      "The <b>Greymanes' outfit</b> can be changed at the \"Greymanes Administration Office\" (English <em>Comrade Dispatch Tent</em>), which costs camp resources.",
      "<b>Everyday tools</b> usable in combat: Frying Pan, Ladle, Frying Pan Lid, Jar Lid and Kitchen Knife.",
      "New <b>housing objects</b>: paths, trees, flower beds, cat watchtowers and dog cushions. Cat watchtowers are sold by the new <b>Cat Watchtower Vendor</b>.",
      "<b>Wagons</b> can be fitted with equipment, plus new wagon-specific equipment.",
      "There is a wagon workshop in <b>port areas</b>.",
      "The <b>maximum stack size</b> of items was increased across the board."
    ]},
    {cat:"Inhalt",items:[
      "Fixed: When storing or retrieving multiple non-stackable items at once, the action only applied to one.",
      "Fixed: In the mission <b>\"Talk to Grimnir\"</b> (<em>Talk to Grimnir</em>), the \"Wait\" button was occasionally missing.",
      "New objects for the <b>Collectibles Chest</b> (<em>Collectibles Chest</em>).",
      "Fixed: The progress of the challenge <b>\"Bow Aimed at Fate V\"</b> (<em>Bow Aimed at Fate V</em>) was displayed incorrectly.",
      "[Oongka/Damiane] Fixed: NPCs did not react hostilely in the \"Accompany\" state. <span style='color:var(--gdim)'>Note: This does not affect the blocked Greymanes faction quests as Damiane or Oongka, which are still on the known issues list.</span>"
    ]},
    {cat:"Steuerung",items:[
      "[Kliff] Fixed: <b>\"Aerial Swing\"</b> (<em>Aerial Swing</em>) could not be used in flight while the <b>Power of the Axiom</b> was connected to an object."
    ]},
    {cat:"Kampf / Aktion",items:[
      "Attack animation and effect of <b>\"Counter\"</b> (<em>Counter</em>) were improved.",
      "The preparation time of Oongka's <b>\"Scatter Shot\"</b> (<em>Scatter Shot</em>) and Damiane's <b>\"Shield Toss\"</b> (<em>Shield Toss</em>) was reduced.",
      "Fixed: Some illusions did not perform a charge in the fight against the <b>Forgotten General</b>."
    ]},
    {cat:"UI",items:[
      "<b>Trade routes</b> are now also visible outside the \"Trading Post\" map tab.",
      "The <b>map</b> can be zoomed out further.",
      "[Controller] L3 (left stick) jumps to the summoned horse, wagon, ship or <b>Black Star</b> on the map.",
      "The \"Summoned\" icon for transportation and pets was changed.",
      "Newly displayed: where vehicles and pets can be summoned: in the air, on land or in the water (EN: <em>underwater</em>).",
      "Icon colors by region status: Occupied red, Rebuilding light red, Incident yellow, Undeveloped gray.",
      "The area in which the <b>fog of war</b> clears on the map now depends on the means of transportation."
    ]},
    {cat:"Grafik und Einstellungen",items:[
      "<b>Upscaling and frame generation</b> can be selected separately, for example DLSS upscaling with FSR frame generation."
    ]},
    {cat:"Lokalisierung",items:[
      "Localization errors were fixed in all languages and general quality was improved."
    ]},
    {cat:"Sonstiges",items:[
      "<b>Golden Apple Hedgehogs</b> (<em>Golden Apple Hedgehogs</em>) appear less often.",
      "Abyss Gear <b>\"Efficiency\"</b> (<em>Efficiency</em>): Instead of an n% chance to consume one less crafting material, it now reduces material costs when crafting by n%.",
      "Fixed: Gloves clipped through the book when \"inspecting\" it.",
      "Fixed: Corpses that were flung away occasionally rose into the sky.",
      "Fixed: The <b>\"Runewalker Shield\"</b> (<em>Runewalker Shield</em>) was displayed as dyeable.",
      "Fixed: Frame rate drops when staying on the <b>Ethereal Pathway</b> (<em>Ethereal Pathway</em>) for an extended time.",
      "Fixed: Players arrested in a wagon were taken to prison sitting in the wagon.",
      "Fixed: excessive camera shake in certain situations.",
      "Fixed: The interface for changing the investment strategy was missing when opening a <b>Strongbox</b> (<em>Strongbox</em>) for the first time. <span style='color:var(--gdim)'>Note: a different bank bug from the Bank Investment refreshing timer tracked in the wiki; the notes do not list that one as fixed.</span>",
      "Fixed: The trigger conditions of some Abyss Gear were not applied correctly."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>in preparation</em> (as of 29.10.2026, 22:47 UTC). No download size.",
      "On <b>Steam (Mac)</b> and in the <b>Mac App Store</b>, this patch requires a one-time re-download of the full game package due to technical adjustments to the Mac version. <span style='color:var(--gdim)'>Note: Per the release announcement (boardNo 143), the DLC is also available on the Mac App Store, and the update may appear there somewhat later. Whether the DLC is already playable there is unconfirmed.</span>",
      "Known issues: The notes only link to the official list (boardNo 68), which at release still showed the status of 21.09.2026, 14:00 UTC and contained no DLC entries (checked 29.10.2026). Since 30.10.2026 it also lists DLC items, see the hotfixes above.",
      "Source: official patch notes version 2.04.00, Pearl Abyss, 29.10.2026 22:00 UTC (boardNo 140), German and English versions cross-checked; plus the DLC release announcement (boardNo 143) and the content overview (boardNo 137)."
    ]}
  ]},
  {ver:"2.03.02",date:"23.09.2026",size:"Third patch within a week and second hotfix for 2.03.00, three bug fixes under the single heading Patch Details. Released on 23.09.2026 at 04:45 UTC (boardNo 133). One of the three items, the missing map icons, had only been added to the official known issues list two days earlier.",features:[
    {cat:"Patch-Details",items:[
      "<b>Grimnir</b> erschien unter bestimmten Umständen während der Quest <b>„Der geheimnisvolle Topf“</b> nicht — behoben. <span style='color:var(--gdim)'>Einordnung: Dieselbe Quest aus der Kilnden-Werkstatt stand schon in früheren Patches mehrfach auf der Fehlerliste, siehe unten.</span>",
      "The <b>icons of newly discovered objects</b> were not displayed on the map in some regions — fixed. <span style='color:var(--gdim)'>Note: Pearl Abyss had re-added exactly this bug to the known issues list as of 21.09.2026 and kept it listed there despite the fix. Only with the update of 30.10.2026 (03:00 UTC) did the item disappear from the list.</span>",
      "Im Abyss <b>„Äthersruh“</b> wurde der <b>Energiekern</b> nicht erkannt, der Fortschritt war blockiert — behoben. <span style='color:var(--gdim)'>Einordnung: Die englische Fassung spricht von einem Kern, die deutsche von mehreren.</span>"
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>in preparation</em>. No download size, no build number.",
      "Source: official patch notes version 2.03.02, Pearl Abyss, 23.09.2026 04:45 UTC (boardNo 133), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.03.01",date:"21.09.2026",size:"First hotfix for 2.03.00, three bug fixes under the single heading Patch Details: lantern aiming with changed controller bindings, the duo minigame in Tommaso, and a crash during NPC interactions. Released on 21.09.2026 at 14:00 UTC (boardNo 132).",features:[
    {cat:"Patch-Details",items:[
      "If the button for <b>lantern aiming</b> was changed in the controller customization, the action did not work with the new button — fixed.",
      "In <b>Tommaso</b>, the NPCs for <b>Duo</b> (German \"Zweiblatt\") did not appear and the minigame was not playable there — fixed. <span style='color:var(--gdim)'>Note: This makes the notes evidence for Tommaso as another Duo location; the minigame overview has been updated accordingly.</span>",
      "The game crashed in certain situations during <b>interaction with NPCs</b> — fixed."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>in preparation</em>. No download size, no build number.",
      "Source: official patch notes version 2.03.01, Pearl Abyss, 21.09.2026 14:00 UTC (boardNo 132), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.03.00",date:"18.09.2026",size:"Patch 2.03.00 bringt 21 Punkte in sieben Bereichen: zwei Neuerungen für Wasserlauf (Springen, mit Dunstläufer auch Rutschen), die Kamerafunktion „Präzise Bewegung“ im Foto-Modus, Silberbündel beim Neustart mit übernommenem Spielstand, DLSS Ray Reconstruction mit dem neuesten Transformer-Modell und eine Reihe von Fehlerbehebungen, darunter zu schnelle Gegnerpferde im Pferderennen und übersprungene Wartezeiten bei Missionen. Veröffentlicht am 18.09.2026 um 01:00 UTC (boardNo 131); in US-Pazifikzeit (18:00 Uhr) war es noch der 17.09., den auch MP1st nennt („Brings Bug Fixes on September 17“); die offizielle Übersicht zeigt kein Datum. Die Notes selbst fassen ihn als „verschiedene Bugs behoben und Stabilisierungsarbeiten“ zusammen.",features:[
    {cat:"Inhalt",items:[
      "When <b>starting a new game with existing save data carried over</b>, Silver from 1,000 units upward is now credited as a stackable <b>Silver bundle</b>. <span style='color:var(--gdim)'>Note: The notes state neither the denomination of the bundles nor what happens to amounts below 1,000.</span>",
      "<b>Photo Mode</b> has a new function, <b>\"Precise Movement\"</b> (German <em>Precise Movement</em>), for finer camera control. <span style='color:var(--gdim)'>Note: after the camera tilt from 2.01.00, the second Photo Mode addition in two weeks.</span>",
      "Enemy horses moved too fast in <b>horse racing</b> — fixed.",
      "Certain <b>missions with a wait time</b> could be continued immediately — fixed. <span style='color:var(--gdim)'>Note: Anyone who could previously skip the wait time now has to wait normally. The notes do not state which missions were affected.</span>",
      "<b>Combat dispatches</b> were canceled if the game was saved and reloaded after dispatching — fixed.",
      "Der Aushang <b>„Sichtung eines Holzfällers“</b> erscheint nun weiterhin, solange er nicht gelesen wurde.",
      "Beim erneuten Versuch der Quest <b>„Geheimnisse in der Dunkelheit“</b> erschien der Guide-NPC an der falschen Stelle — behoben."
    ]},
    {cat:"Steuerung",items:[
      "The <b>QTE after being grabbed by a Bear</b> behaved differently depending on the button pressed — fixed.",
      "The button for <b>ability details</b> in the stable and pet management was changed. <span style='color:var(--gdim)'>The notes do not state the new binding.</span>",
      "Während der Quest <b>„Gehe der geheimnisvollen Stimme nach“</b> ließ sich der Charakter nicht mehr steuern — behoben.",
      "The character froze when using certain items <b>in the saddle</b> — fixed."
    ]},
    {cat:"Kampf / Aktion",items:[
      "Während <b>Wasserlauf</b> kann nun gesprungen werden. <span style='color:var(--gdim)'>Einordnung: Der Name ist hier erstmals offiziell belegt (deutsch „Wasserlauf“). In den Notes zu 2.00.00 steht er nicht; Community-Quellen führen die Fähigkeit als eine der acht neuen Kliff-Fähigkeiten aus 2.00.00 (dort teils als Water Slide).</span>",
      "Mit ausgerüsteten <b>Dunstläufer</b>-Schuhen (deutsch „Dunstläufer“) ist während Wasserlauf nun Rutschen möglich. <span style='color:var(--gdim)'>Einordnung: Die Notes nennen nur diese Bedingung. Ob die Schuhe zuvor schon andere Effekte außerhalb ihrer Werte hatten, geht daraus nicht hervor.</span>",
      "Enemies knocked back in combat did not fall off cliffs in certain situations — fixed.",
      "Excessive fall damage occurred when dismounting the <b>A.T.A.G.</b> in midair — fixed."
    ]},
    {cat:"UI",items:[
      "Certain UI texts <b>jittered when scrolling</b> — fixed. <span style='color:var(--gdim)'>Note: Jittering UI texts were already on the bug list in 2.02.00, there without reference to scrolling.</span>",
      "Some UI texts were displayed incorrectly — fixed."
    ]},
    {cat:"Grafik und Einstellungen",items:[
      "The <b>NVIDIA Streamline SDK</b> was updated to version 2.14.1. As a result, <b>DLSS Ray Reconstruction</b> now uses the latest Transformer model."
    ]},
    {cat:"Lokalisierung",items:[
      "Localization errors were fixed in all languages and general quality was improved."
    ]},
    {cat:"Sonstiges",items:[
      "<b>Image noise on armor</b> was especially noticeable indoors — fixed. <span style='color:var(--gdim)'>Note: The same item appears word for word in the English version of 2.02.00. The German version of 2.02.00 words it differently (grain reduced). The notes do not explain why it had to be fixed a second time.</span>",
      "Horses looked unnatural with certain <b>horse armors</b> — fixed."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX and Epic Games Store: <em>patch now available</em>. Mac App Store: <em>in preparation</em>. No download size, no build number.",
      "Source: official patch notes version 2.03.00, Pearl Abyss, 18.09.2026 01:00 UTC (boardNo 131), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.02.00",date:"11.09.2026",size:"Patch 2.02.00 brings Cross-Save for Mac and twelve bug fixes in six areas. Released on 11.09.2026 at 05:30 UTC (boardNo 130). At release it was available for Steam (PC/Mac), PlayStation, XBOX and Epic; the Mac App Store was still in preparation. Addendum 01.10.2026: The official page now also lists the Mac App Store with <em>Patch now available</em>. In the Mac App Store itself, the corresponding version 2.0.8 (\"adds the cross-save feature for Mac\") is listed per Apple since 16.09.2026 (02:16 UTC); when Pearl Abyss updated the page is not confirmed. The notes give no download size and no build number.",features:[
    {cat:"Neue Funktion",items:[
      "[Mac] <b>Cross-Save</b> was added. <span style='color:var(--gdim)'>The notes explain neither the requirements nor the exact scope of the transfer.</span>"
    ]},
    {cat:"Inhalt",items:[
      "When shining the lantern on an <b>NPC</b>, their owned items were not visible — fixed.",
      "Die <b>Wohnfunktion</b> wurde nicht freigeschaltet, wenn das Banner im <b>Camp am Heulenden Hügel</b> bei vollem Inventar aufgestellt wurde — behoben.",
      "<b>Dornwallfestung</b> (deutsch „Dornwallfestung“) ließ sich nicht befreien — behoben.",
      "After loading certain saves, items occasionally disappeared from the <b>trade goods storage</b> — fixed.",
      "Während <b>„Alustins Worte“</b> verschwand unter bestimmten Umständen der Brief und blockierte den Questfortschritt — behoben."
    ]},
    {cat:"Steuerung",items:[
      "Das Verketten von <b>„Kraftfaust: Abtauchen“</b> nach <b>„Kraftfaust: Sprung“</b> funktionierte in bestimmten Situationen nicht korrekt — behoben. <span style='color:var(--gdim)'>Einordnung: Die deutsche Fassung schreibt „Kraftfaust: Springen“ zu „Kraftfaust: Abtauchen“; die Zuordnung zu den englischen Namen folgt nur der Reihenfolge im Satz; die questlog-Spieldaten (Fähigkeit 10373) bestätigen sie inzwischen. Community-Quellen führen Kraftfaust: Abtauchen als eine der acht neuen Kliff-Fähigkeiten aus 2.00.00, die Notes zu 2.00.00 nennen keine Namen.</span>"
    ]},
    {cat:"UI",items:[
      "UI texts <b>trembled</b> in certain situations — fixed."
    ]},
    {cat:"Grafik und Einstellungen",items:[
      "The game could crash when starting a new game with <b>DLSS Frame Generation</b> enabled — fixed."
    ]},
    {cat:"Lokalisierung",items:[
      "Localization errors were fixed in all languages and general quality was improved.",
      "Certain <b>Arabic text</b> was not displayed correctly — fixed."
    ]},
    {cat:"Sonstiges",items:[
      "On armor, <b>image noise</b> was especially noticeable indoors — fixed. <span style='color:var(--gdim)'>Note: The German version says here that the grain was \"reduced\"; the English version reports the item as fixed. It appears again in 2.03.00.</span>",
      "Kliffs Erscheinung wirkte mit der <b>Krähen-Stoffaugenbinde</b> (deutsch „Krähen-Stoffaugenbinde“) bei bestimmten Einstellungen unnatürlich — behoben."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Steam (PC), Steam (Mac), PlayStation, XBOX, Epic Games Store and Mac App Store: <em>Patch now available</em> (as of 01.10.2026). At release the Mac App Store was still <em>in preparation</em>, see above. No download size, no build number.",
      "Source: official patch notes version 2.02.00, Pearl Abyss, 11.09.2026 05:30 UTC (boardNo 130); post header and platform status of both language versions compared on 01.10.2026."
    ]}
  ]},
  {ver:"2.01.00",date:"04.09.2026",size:"First content patch after the Enhanced rework, released 04.09.2026 04:20 UTC (boardNo 128). The notes themselves summarize it as \"various bug fixes and stabilization measures\", but that understates it: of the 35 items in six categories, 27 are phrased as \"A problem was fixed\" (count of the German version; the English version comes to 28 with \"Fixed\"), the rest are adjustments and three genuine additions — a new dispatch mission, camera tilt in Photo Mode and a tenfold increase of Camp resources when donating Silver. All platforms except the Mac App Store were supplied at the time of release. The download on Steam is around 3.7 GB per vulkk.com; Pearl Abyss itself gives no size, MP1st (console build 1.000.505, 04.09.2026) gives none either, and there is no second source for the 3.7 GB (checked 06.10.2026; vulkk.com was blocked for direct access). The figure therefore remains a single source.",features:[
    {cat:"Inhalt",items:[
      "In the <b>Greymane Camp</b>, the furniture was loaded but not the house — fixed.",
      "A different mount was summoned in certain situations when <b>summoning Blackstar</b> — fixed. <span style='color:var(--gdim)'>Context: Blackstar was already on the bug list in 2.00.00, where the issue was a missing cooldown. Two patches in a row on the same mount.</span>",
      "The quest <b>\"The Cursed Knight\"</b> was not completed even though all sub-missions had been fulfilled — fixed. <span style='color:var(--gdim)'>Context: a progression blocker. The notes do not say whether affected save files are repaired retroactively or whether the quest has to be restarted.</span>",
      "The value required to complete the <b>Camp donation mission</b> was actually set lower than stated — fixed. <span style='color:var(--gdim)'>Context: the wording leaves open which direction the correction went. Either the display was adjusted to the real value or the requirement was adjusted to the display. Neither the German nor the English version gives a number.</span>",
      "<b>\"Gold Bar Investment Mission\"</b> was added as a new <b>dispatch mission</b> (English <em>Gold Bar Investment Mission</em>). <span style='color:var(--gdim)'>Context: the only new game content in this patch; the other two additions are a convenience change and a balance change. Yield, duration and requirements are not in the notes. A single secondary source gives numbers for it, which are deliberately not adopted here because they could not be cross-checked anywhere.</span>",
      "For quests completed <b>while mounted</b>, the <b>horse's vitality</b> is now also restored on retry.",
      "In the <b>skill menu</b>, a new display shows which skills are unlocked by learning a specific skill knowledge. <span style='color:var(--gdim)'>Context: a direct consequence of the learning system reworked in 2.00.00 — the dependency tree was new there, but invisible.</span>",
      "The camera can now be tilted in <b>Photo Mode</b>.",
      "When <b>donating Silver to the Camp</b>, you now receive <b>ten times the amount of Camp resources</b>. <span style='color:var(--gdim)'>Context: the only quantified balance change of the patch. The rate before the tenfold increase is not in these or earlier notes, so no absolute value can be derived from it. Research has been paid for in Camp resources since 1.18.00; research costs given in Silver from before that are therefore no longer directly transferable. According to the notes, the tenfold increase only affects the Camp resources received when donating Silver.</span>"
    ]},
    {cat:"Kampf / Aktion",items:[
      "Flight was canceled when <b>\"Force Transfer\"</b> was used during flight — fixed.",
      "The attack after using <b>\"Ambush\"</b> was executed in a direction other than toward the target in some situations — fixed.",
      "Characters froze <b>below the water surface</b> when <b>\"Body Slam\"</b> was used in shallow water — fixed.",
      "<b>Geist</b> wurde nicht wiederhergestellt, wenn <b>„Fokus“</b> im hängenden Zustand verwendet wurde — behoben. <span style='color:var(--gdim)'>Einordnung: berührt dieselbe Mechanik wie eine der acht neuen Kliff-Fähigkeiten aus 2.00.00, die laut Community-Recherche Gelassenheit heißt und die Geist-Regeneration während Fokus erhöht. Die offiziellen Notes nennen für diese Fähigkeit keinen Namen.</span>",
      "The <b>Precision Shot</b> was not performed with the <b>musket</b> — fixed.",
      "Your own <b>Greymanes and mounts</b> did not fight enemies in certain situations — fixed."
    ]},
    {cat:"UI",items:[
      "On first game launch, the <b>minimum font size</b> value is now adjusted with a single click on the arrow key.",
      "The bottom UI disappeared when a selection was entered at the same time as switching tabs while equipping or removing <b>Abyss Gear</b> — fixed.",
      "In certain environments, <b>Spanish could not be selected as voice language</b> — fixed. <span style='color:var(--gdim)'>Context: one of the five voice languages added only ten days earlier with 2.00.00.</span>",
      "The user interface was not displayed correctly in certain situations — fixed."
    ]},
    {cat:"Grafik und Einstellungen",items:[
      "Noticeable <b>image noise</b> occurred in <b>rainy weather or near puddles</b> — fixed.",
      "[Mac] Interiors appeared very dark on <b>M5 devices</b> due to a lighting rendering error — fixed.",
      "<b>Frame drops</b> occurred near fences when placing outdoor items in <b>Residence Mode</b> — fixed."
    ]},
    {cat:"Lokalisierung",items:[
      "Localization errors in all languages were fixed and the overall quality of the localization was improved. <span style='color:var(--gdim)'>Context: same catch-all entry as in 2.00.00, with no information on which languages or which passages.</span>"
    ]},
    {cat:"Sonstiges",items:[
      "<b>Interaction with NPCs</b> had a delay — fixed.",
      "The available amount for <b>Gold Bar payout</b> was displayed incorrectly when the player owned more items than the inventory could hold — fixed.",
      "The <b>Martial Monk's Cloth Robe</b> (English Martial Monk's Cloth Robe, questlog item 1000319) was categorized as a <b>headgear</b> item — fixed. <span style='color:var(--gdim)'>Context: an incorrect slot assignment in the equipment system, not a pure display error.</span>",
      "<b>Conveyor belts</b> placed in the <b>Chocolate Factory</b> did not work — fixed.",
      "<b>Headgear</b> was temporarily displayed when upgrading a weapon after selecting \"Headgear Display – Show Only in Combat\" — fixed.",
      "<b>Barden Middler</b> disappeared after the Calphade ending sequence as soon as he left the character's field of view — fixed.",
      "The \"Mark Target\" button prompt was not displayed when aiming with a <b>ranged weapon while sliding</b> — fixed.",
      "[Damiane/Oongka] <b>Kliff did not disappear while playing</b> and was still visible on screen — fixed.",
      "Objects overlapped with the <b>terrain</b> when selecting \"Examine\" in some regions — fixed. <span style='color:var(--gdim)'>Context: The English version describes the bug differently: when selecting \"Details\" for certain regions on the map, the terrain could block the camera view.</span>",
      "Occasionally, the player could carry the lantern and move even while a <b>Memory Fragment</b> was playing — fixed.",
      "<b>Scabbards</b> are no longer displayed for <b>unequipped swords</b>.",
      "During the quest <b>\"Thinning Blade\"</b>, the player could only interact with the <b>Stone Tablet</b> while standing on it — fixed."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "At the time of release, the patch was available for <b>Steam (PC)</b>, <b>Steam (Mac)</b>, <b>PlayStation</b>, <b>XBOX</b> and the <b>Epic Games Store</b>; for the <b>Mac App Store</b> it was still <b>being prepared</b>. <b>Update 09.09.2026:</b> The official page now lists all six platforms including the <b>Mac App Store</b> with \"Patch now available\" — the lag has therefore been made up. <span style='color:var(--gdim)'>Context: The Mac App Store lagged behind at release. The publisher does not state when Pearl Abyss changed the page; the notice still carries only the release date 04.09.2026. In the Mac App Store itself, version 2.0.6 (\"various bug fixes and stability improvements\") is listed in Apple's version history on 09.09.2026, matching the time of the update. For the previous versions as well, the Mac App Store build arrived only days after the board date according to the version history: 2.00.00 on 27.08.2026, 2.00.01 on 31.08.2026, 2.00.02 on 02.09.2026.</span>",
      "Source: official patch notes version 2.01.00, Pearl Abyss, 04.09.2026 04:20 UTC (boardNo 128), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.00.02",date:"28.08.2026",size:"Second hotfix after the Enhanced overhaul, three items under the single heading Patch Details. The official page lists all six platforms with the status <em>Patch now available</em>; that they were supplied at the same time is not confirmed (in the Mac App Store, the matching version 2.0.5 is listed in the version history on 02.09.2026). The stated date 28.08.2026 is the timestamp of the notice on the official board (00:00 UTC, identical to 2.00.01), not a confirmed release date; indications point to 01.09.2026. There is an unresolved contradiction regarding the date, see the assessment below.",features:[
    {cat:"Patch-Details",items:[
      "The <b>lip sync</b> of characters was improved in some cutscenes. <span style='color:var(--gdim)'>Assessment: The English version says <em>partially improved</em> here, while the German version omits \"partially\" and therefore sounds like a complete fix. The same difference appears in 2.00.01, so it is not a slip but a pattern of the German version.</span>",
      "<b>Controls</b> were no longer possible when using the <b>small crane at Karin Quarry</b> — fixed.",
      "While <b>riding</b>, the player was forcibly dismounted upon colliding with a <b>wandering vendor</b> — fixed."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "All six platforms (Steam PC, Steam Mac, PlayStation, XBOX, Epic Games Store, Mac App Store) are listed individually with the status <em>Patch now available</em>.",
      "<b>Unresolved date contradiction:</b> The official page carries the <b>same</b> timestamp 28.08.2026 00:00 UTC for 2.00.01 and 2.00.02, in both the German and the English version. Two separate hotfixes at the same second are implausible. Further indications point to <b>01.09.2026</b> for 2.00.02: The Steam announcement for the hotfix appeared on 01.09.2026 at 04:53 UTC (the one for 2.00.01 on 28.08.2026 at 13:21 UTC); for the other 46 mirrored patch posts, the Steam announcement comes at most about 23 hours after the board timestamp, here it is over four days. MP1st published its article (console build 1,000,493) on 01.09. with the wording <em>here are the fixes for today</em>, and in the Mac App Store the matching version 2.0.5 is listed on 02.09.2026. <span style='color:var(--gdim)'>We enter the official board date because the primary source takes precedence in this project, and we record the contradiction here instead of silently resolving it. The timestamp 00:00 UTC appears on the board for exactly three patch posts (1.04.02, 2.00.01, 2.00.02) and differs significantly from the Steam post for all three; it looks like a placeholder without a time of day. Console build numbers in the format 1,000,xxx never appear on the Pearl Abyss page and are considered unofficial here.</span>",
      "Source: official patch notes version 2.00.02, Pearl Abyss (boardNo 127), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.00.01",date:"28.08.2026",size:"First hotfix after the Enhanced overhaul, four items under the single heading Patch Details. Two of the four items are directly tied to the new features from 2.00.00: the Arabic text display and the lip sync of the newly voiced cutscenes. The Mac launch and the frame rate stand on their own.",features:[
    {cat:"Patch-Details",items:[
      "Some <b>texts</b> were displayed incorrectly when the <b>text language was set to Arabic</b> — fixed. <span style='color:var(--gdim)'>Assessment: Arabic was added three days earlier with 2.00.00 as a new interface and subtitle language.</span>",
      "The <b>lip sync</b> of characters was improved in some cutscenes. <span style='color:var(--gdim)'>Assessment: The English version says <em>partially improved</em>, the German version omits \"partially\". The background is probably the five new voice-overs from 2.00.00.</span>",
      "The <b>frame rate</b> dropped in certain situations — fixed.",
      "[Steam Mac] The game could not be launched in certain <b>macOS environments</b> — fixed."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "All six platforms (Steam PC, Steam Mac, PlayStation, XBOX, Epic Games Store, Mac App Store) are listed individually with the status <em>Patch now available</em>.",
      "<b>Known Issues page (boardNo 68):</b> The official list of known issues contained an entry about <b>Arabic help texts and key bindings not being displayed</b>, even though this patch reports the faulty Arabic text display as fixed. <span style='color:var(--gdim)'>Assessment: The wordings are not identical, so these may be two different bugs. Comparison on 08.09.2026: Both language versions of the Known Issues page then showed the same update status of 08.09.2026, 06:00 UTC and still listed the Arabic help text bug. Addendum 01.10.2026: The current list (update status 21.09.2026, 14:00 UTC, German and English) no longer contains an Arabic entry; when and why it was removed is not stated by Pearl Abyss. Whether it was identical to the fixed text bug remains open.</span>",
      "Source: official patch notes version 2.00.01, Pearl Abyss, 28.08.2026 00:00 UTC (boardNo 126), German and English versions cross-checked."
    ]}
  ]},
  {ver:"2.00.00",date:"25.08.2026",size:"The largest patch since release and the reason for the version jump from 1.18 to 2.0: With it, the game is called <b>Crimson Desert Enhanced</b>. Released 25.08.2026 18:20 UTC (boardNo 123), 49 individual items in seven sections. Key parts are five new voice-overs including an Arabic interface, a reworked skill learning system with the new currency Abyss Linkage, eight new Kliff skills, additional story scenes and a phased Golden Star boss fight. The update is free for all existing players. The page lists all six platforms with <em>Patch now available</em> (as of 01.10.2026); according to the capture, it still listed the Mac App Store as <em>in preparation</em> on 31.08.2026 at 23:07 UTC, although version 2.0.2 (\"This patch applies the Crimson Desert Enhanced update\") is already listed there on 27.08.2026 according to the Apple version history.",features:[
    {cat:"Enhanced — die Kernänderungen",items:[
      "The <b>main story and quests</b> were improved, the <b>comprehensibility of the main story</b> was improved. To deepen the <b>boss stories</b>, <b>lore, items, memory fragments as well as dialogues and conversations</b> were added. <span style='color:var(--gdim)'>Assessment: the most consequential item of the entire patch for a wiki, and at the same time the vaguest. The notes name no boss, no location and no number for this item. Which memory fragments were added and where they are located is therefore open.</span>",
      "<b>Five new voice-over languages</b>: German, French, Spanish, Japanese, Brazilian Portuguese. Also <b>Arabic</b> as a new game language for interface and subtitles. <span style='color:var(--gdim)'>Context: On Steam, PlayStation, Xbox and Epic, the desired language must be selected and downloaded via the platform settings, not in the game menu; Pearl Abyss has published a separate guide (boardNo 124).</span>",
      "<b>\"Abyss Link\"</b> (English: <em>Abyss Link</em>) was added as a new currency for learning skills. When a character learns a skill using an <b>Abyss Artifact</b>, <b>all other playable characters automatically receive Abyss Link equal to the Abyss Artifacts used</b>.",
      "<b>Resetting</b> learned skills is now possible <b>for each character individually</b> instead of only together. Each character spends its own Abyss Link; on reset it is refunded.",
      "<b>Caution on first launch after the update:</b> With the introduction of Abyss Link, <b>previously learned skills are reset</b> and the Abyss Artifacts used as well as other currencies are refunded. <span style='color:var(--gdim)'>Context: This is a one-time mandatory reset, not a bug. Per the notes, the Abyss Artifacts used and other currencies are refunded.</span>",
      "When <b>starting a new game</b>, the <b>currencies and Abyss Link earned in existing save files can be carried over</b>. This feature is available <b>once all main quests are completed</b>. <span style='color:var(--gdim)'>Context: The notes do not mention New Game Plus. Per the wording, currencies and Abyss Link are carried over; skills, gear or quest progress are not mentioned (cross-check 06.10.2026: the accompanying announcement \"Crimson Desert Enhanced Update Now Available\", boardNo 125, does not mention a carry-over either). With 2.03.00, Silver amounts from 1,000 are credited as Silver bundles.</span>",
      "<b>Acht neue Kliff-Fähigkeiten</b> wurden hinzugefügt. Sie können ab einem bestimmten Zeitpunkt der Hauptgeschichte erlernt werden. <span style='color:var(--gdim)'>Die Notes nennen weder Namen noch Zeitpunkt. Community-Recherche führt diese acht: <em>Flowing Force Palm</em> (mehr Schaden auf den ersten beiden Force-Palm-Treffern, dazu ein Zusatztreffer), <em>Ascending Force Palm</em> (höherer Sprung, verbesserter Kraftfaust: Sprung), <em>Descending Force Palm</em> (Sturzangriff im Anschluss an den Kraftfaust: Sprung), <em>Enraged Parry</em> (parieren mitten in einer laufenden Aktion), <em>Serenity</em> (mehr Geist-Regeneration während Fokus), <em>Water Stride</em> (über Wasserflächen laufen statt schwimmen; die offiziellen Notes zu 2.03.00 nennen eine Fähigkeit <em>Water Stride</em>, eine Quelle schreibt <em>Water Slide</em>), <em>Enhanced Flight</em> (Sturzflug ohne Fallschaden) und <em>Finishing Rush</em> (nach einem Treffer per Leichtangriff zum nächsten Gegner wechseln).</span>",
      "<b>Zum Belegstatus dieser acht Namen:</b> In den Notes zu 2.00.00 stehen sie nicht. Eine einzelne westliche Guide-Seite ist die Erstquelle, mehrere weitere Seiten schreiben sie erkennbar ab, teils mit eigenen Tippfehlern. Unabhängig davon bestätigt ein koreanischer Fachartikel vom 03.09.2026 Anzahl und Wirkungen. <span style='color:var(--gdim)'>Bewusst NICHT übernommen sind die kursierenden Angaben zu Abyss-Artefakt-Kosten, Level-Voraussetzungen und der Zuordnung zu den Fähigkeitsbäumen: Die Erstquelle widerspricht sich bei der Baumzuordnung innerhalb desselben Artikels selbst, und für die Kosten gibt es nur diese eine Datenlinie. Deutsche Bezeichnungen tauchen erst in späteren offiziellen Notes auf: „Wasserlauf“ für Wasserlauf (2.03.00) und, nach Satzreihenfolge zugeordnet, „Kraftfaust: Abtauchen“ für Kraftfaust: Abtauchen (2.02.00). Für die übrigen sechs sind in den Notes keine deutschen Namen dokumentiert. Nachtrag 04.10.2026: Inzwischen führen die questlog-Spieldaten alle acht Fähigkeiten samt deutschen Namen (u. a. „Kraftfaust: Abtauchen“ für Kraftfaust: Abtauchen, „Flug verbessern“ für den offiziellen Namen Flug verbessern); Level-Voraussetzungen und Baumzuordnung nach Fextralife stehen jetzt im Fähigkeitenbereich, Abweichungen zwischen den Guides sind dort benannt.</span>",
      "The <b>main quest UI</b> has been improved."
    ]},
    {cat:"Inhalt",items:[
      "<b>Crafting items at the Kilnden workshop</b> did not work properly — fixed.",
      "The <b>Blackstar</b> could be ridden <b>without a cooldown</b> in certain situations — fixed.",
      "When captured as a wanted outlaw in the <b>war-torn Calphade region</b>, you were locked in the <b>Calphade Castle prison</b> — fixed."
    ]},
    {cat:"Steuerung",items:[
      "Die Option <b>„Steuerung von Flug-Reittieren“</b> wurde hinzugefügt, zu finden im Menü „Sonstiges – Eingabe“. <span style='color:var(--gdim)'>Einordnung: Die Notes nennen keine Beispiele. Als fliegende Reittiere führt das Wiki die Drachen Schwarzstern, Wyvern und Wild Wyvern (temporär); die Heißluftballons (Wolkenpfad-Wolkenwagen, Himmelsweg-Wolkenwagen) sind dort als Fahrzeuge geführt — ob die Option auch sie betrifft, ist nicht belegt.</span>",
      "With <b>\"Camera\"</b>, the flying mount moves in the direction the camera is facing.",
      "With <b>\"Manual\"</b>, the flying mount's movement does not follow the camera direction; ascending and descending is done via a separate input. <span style='color:var(--gdim)'>Context: In the English version, the verb is missing at exactly this point and the sentence breaks off mid-statement. The German version is complete here and therefore the more reliable source.</span>"
    ]},
    {cat:"Kampf / Aktion",items:[
      "The quest <b>\"Unerwartetes Geschenk\"</b> was changed so that the skill <b>\"Doppelsprung\"</b> is learned as the gift reward from <b>Bilwise</b>. <span style='color:var(--gdim)'>Context: This ties the double jump to a specific quest. The notes do not say how players obtained it before the patch.</span>",
      "<b>Damage taken by companion characters</b> has been reduced.",
      "The <b>Power of the Axiom</b> could not be used during flight in <b>safe zones</b> — fixed.",
      "You took damage when near the <b>Phantom Knights of the Forgotten General</b> as they appeared — fixed. <span style='color:var(--gdim)'>Context: The German version speaks of multiple Phantom Knights, the English version only of a single one.</span>",
      "The <b>ricochet shot effect of Archer Gloves</b> was not applied when firing <b>special arrows</b> — fixed.",
      "After using the <b>\"Lift\"</b> skill, a character was thrown in a different direction than the throwing motion indicated — fixed.",
      "The boss fight against <b>Golden Star</b> was <b>split into multiple phases</b> and expanded with <b>phase-specific attack patterns</b>. <span style='color:var(--gdim)'>Context: the only item in the patch that reworks a boss fight. The notes state neither the number of phases nor the new patterns. As of 01.10.2026, no documentation of the fight after the patch could be found in the sources checked: the Fextralife page was last edited on 28.04.2026, and a boss guide from 04.09.2026 explicitly relies only on sources from before 25.08.2026. Until then, the available Golden Star strategies describe the state before the patch.</span>"
    ]},
    {cat:"UI",items:[
      "The <b>contribution currency UI</b> occasionally was not hidden during gameplay — fixed.",
      "Certain <b>skill lore entries</b> were displayed in the <b>\"Notifications\"</b> tab — fixed."
    ]},
    {cat:"Lokalisierung",items:[
      "Localization errors in all languages were fixed and the overall quality of the localization was improved."
    ]},
    {cat:"Sonstiges",items:[
      "The <b>afterimage</b> appeared with a delay when a <b>memory fragment was illuminated with the lantern</b> — fixed.",
      "In <b>Chapter 2</b>, the hint text did not disappear when a memory fragment was obtained with the <b>\"Reflect Light\"</b> skill — fixed.",
      "<b>Damiane</b> could use <b>Shield Throw</b> while falling — fixed.",
      "With the <b>musket</b> equipped, its appearance was visible even during minigames such as <b>Two-Leaf</b> — fixed.",
      "The <b>Ghost Knight</b> summoned via the Abyss Gear <b>\"Judgment of the Spirit\"</b> was hit by projectiles — fixed.",
      "In certain situations, the player did not dismount when <b>falling from a great height</b> — fixed.",
      "<b>Trade goods in the stable</b> could not be moved to the <b>horse inventory</b> — fixed.",
      "Some <b>quest and lore images</b> have been improved.",
      "<b>Puzzle hints</b> were obscured by <b>tree roots</b> — fixed.",
      "Some <b>robes</b> were displayed incorrectly — fixed.",
      "The <b>crane</b> was damaged when the iron chain was shot with an <b>element-enhanced bow</b> during the mission \"House Roberts › Land in Turmoil › Sealed in Stone › Bring the Buried Relic to the Surface\" — fixed.",
      "The <b>Demeniss Chainsaw</b> can now be <b>donated at the camp</b>.",
      "Certain <b>terrain objects</b> were displayed incorrectly — fixed.",
      "If <b>Wusa or Maegu</b> dies during the tutorial cutscene in <b>Chapter 9 \"An Unknown Voice\"</b>, it can now be restarted."
    ]},
    {cat:"Was Enhanced für Bestandsspieler bedeutet",items:[
      "The update is <b>free</b> and is added automatically with the latest version. It is <b>not a new product</b>: Steam App ID, PlayStation and Xbox product identifiers remain the same as at launch, only the displayed title was changed. A second purchase is not necessary.",
      "<b>Existing save files remain usable.</b> The only restriction is the one-time skill reset with refund described above.",
      "Source: official patch notes version 2.00.00, Pearl Abyss, 25.08.2026 18:20 UTC (boardNo 123), German and English versions cross-checked point by point; plus the accompanying announcements on Enhanced (boardNo 125) and language support (boardNo 124)."
    ]}
  ]},
  {ver:"1.18.02",date:"16.08.2026",size:"Second hotfix of the day, six hours after 1.18.01. Release 10:00 UTC. Four bug fixes under the single heading Patch Details — the notes have no subcategories for this patch. All six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) are listed individually with the status <em>Patch now available</em>. Unlike 1.15.00 through 1.18.00, where the page still lists the Mac App Store as \"in-progress\" to this day, here it is listed as \"available\"; a capture from 20.08.2026 already shows this for 1.18.01. Availability on the Mac App Store at the time of release was therefore not confirmed: its version history lists 1.0.37 on 18.08.2026 and 1.0.38 on 19.08.2026. The focus is on two bugs that affected player holdings: a Greymanes display stuck at 0 and reset Silver",features:[
    {cat:"Patch-Details",items:[
      "The number of <b>Greymanes</b> was displayed as <b>0</b> in the <b>Camp currency UI</b> — fixed. <span style='color:var(--gdim)'>Context: The notes do not say whether only the display was wrong or the actual amount, and name neither a condition nor the affected saves. The English version speaks of <em>comrades</em> at this point, the German version of <em>Graumähnen</em> — the same fix, just named differently in each language version.</span>",
      "On certain saves, the amount of owned <b>Silver was reset</b> when the quest <b>Secret Deal</b> was completed — fixed. <span style='color:var(--gdim)'>Context: the most serious item of this hotfix, because it destroyed player holdings. The notes do NOT say whether Silver that was already lost will be refunded, which saves were affected, and whether the loss was complete or partial.</span>",
      "The <b>player's movement animations</b> looked choppy or unnatural — fixed. <span style='color:var(--gdim)'>Context: It is not stated whether this was tied to a platform, a frame rate, or a specific type of movement.</span>",
      "In certain situations, the <b>character could no longer be controlled after using the shop</b> — fixed. <span style='color:var(--gdim)'>Context: The triggering situation is not named. The notes also do not say whether reloading helped or whether the save was blocked.</span>"
    ]},
    {cat:"Known Issues (Stand 17.08.2026)",items:[
      "The official Known Issues page (boardNo 68) was revised on <b>17.08.2026 at 09:00 UTC</b> and now lists <b>10 items</b> instead of the 13 as of 15.08.2026. <span style='color:var(--gdim)'>Context: This is not an update but a rewrite of the list. The page has no change history, so it cannot be traced which items were removed and which were merged. The patch notes for 1.18.01 and 1.18.02 do not mention the revision at all.</span>",
      "<b>The previously unexplained count discrepancy has resolved itself</b>: On 15.08.2026 the page stated a total of 14 with only 13 items listed. The version from 17.08.2026 has no total at all. <span style='color:var(--gdim)'>Context: So the discrepancy was not corrected; the number was simply removed. Which count was right remains open.</span>",
      "<span style='color:var(--gdim)'>Die zehn geführten Punkte: fehlende Interaktion mit NPCs, Reittieren und Objekten (mit dem offiziellen Behelf, das Spiel neu zu starten), unbewegliche Fische beim Angeln, blockierte Graumähnen-Fraktionsquests als Damiane oder Oongka, die Ausweichen-Taste bei Einstellung <em>Gedrückt halten</em>, NPCs die für den Questfortschritt nicht auf legendären Reittieren mitreiten, zwei Mac-Punkte (Mauszeigerposition im Wohnen-Modus, Farbenblind-Filter nicht auf der UI), der PlayStation-Freeze bei schneller Namenseingabe über die virtuelle Tastatur (mit der Bitte, langsam zu tippen), der weiße Bildschirm auf der GTX 1060 bei FSR Upscaling zusammen mit Frame-Generierung und der FSR4-Regenfehler.</span>",
      "<span style='color:var(--gdim)'>Oddity on the official page, deliberately not smoothed over here: The Mac item on the colorblind filter is the only one phrased in the perfect tense (\"a problem was fixed\"), even though it is listed under <em>Known Issues</em>. Either the fix was left in the list by mistake or the wording is an editorial error. This wiki reproduces the wording without interpreting it.</span>"
    ]},
    {cat:"Quelle",items:[
      "Official Pearl Abyss patch notes 1.18.02 (notice board boardNo 120, release 16.08.2026 10:00 UTC), title <b>Patch Notes Version 1.18.02 (Hotfix for All Platforms)</b>. Primary source retrieved directly in both language versions. Three independent captures agree on all four items and were additionally cross-checked against the full page text.",
      "<span style='color:var(--gdim)'>Negative findings, explicitly checked: The page gives <b>no build number</b> in the format 1.000.xxx — a targeted text search across both language versions returns zero hits. It also has <b>no subcategories</b> such as Content, Bug Fixes, or Others, only the single heading <em>Patch Details</em>; differing structures come from the trade press, not from Pearl Abyss. Under <em>Known Issues</em>, the patch page itself lists no actual items, only a link to boardNo 68.</span>",
      "<span style='color:var(--gdim)'>The \"four items\" figure is this wiki's count, not a quote: There is no introductory sentence before the list under <em>Patch Details</em> on the official page that states a number.</span>"
    ]}
  ]},
  {ver:"1.18.01",date:"16.08.2026",size:"First of two hotfixes on this day, less than 25 hours after the large cumulative patch 1.18.00. Release 04:00 UTC. Four bug fixes under the single heading Patch Details, all six platforms listed individually with the status <em>Patch now available</em>. Notable is less the content than the reference: three of the four items clear up exactly the bugs that had been newly added to the official Known Issues list the day before",features:[
    {cat:"Patch-Details",items:[
      "With a <b>lit lantern</b>, the <b>interaction menu opened with a delay</b> when talking to an NPC — fixed. <span style='color:var(--gdim)'>Context: This item appeared as a new entry in the official Known Issues list on 15.08.2026 and was thus officially known for about a day. The notes do not say how long the delay was.</span>",
      "Some <b>housing system items</b> placed in <b>version 1.12.00 or earlier</b> were not displayed — fixed. <span style='color:var(--gdim)'>Context: also an item that had been newly added to the Known Issues list the day before. Whether the items were only invisible or actually lost, and whether they return on their own after the patch, is not stated.</span>",
      "The game <b>crashed in certain situations right after connecting</b> — fixed. <span style='color:var(--gdim)'>Context: the most severe of the three Known Issues items rolled back, worded there as unexpected closing after launch. The German version speaks of a crash after connecting, the English one of unexpected closing after launch — same fix, translated differently. Neither version names the triggering situation.</span>",
      "Certain <b>regions on the world map</b> were displayed incorrectly — fixed. <span style='color:var(--gdim)'>Context: the only one of the four items with no precursor in the Known Issues list. Which regions were affected and what the display error was, the notes do not say. A link to the distinction between map areas introduced in 1.18.00 is plausible, but the notes do not make it.</span>"
    ]},
    {cat:"Einordnung",items:[
      "<b>Three of the four new Known Issues from 15.08.2026 are resolved by this hotfix</b>: delayed interaction menu, invisible housing items and the crash after launch. <span style='color:var(--gdim)'>Of this group of four, only the item stating that interactions with NPCs, mounts and certain objects are unavailable in certain situations remains open. It is still listed first in the revised list from 17.08.2026, now supplemented by the official workaround of restarting the game.</span>",
      "<span style='color:var(--gdim)'>This mapping is a comparison made by this wiki, not a statement by Pearl Abyss: the patch notes for 1.18.01 do not mention the Known Issues list and nowhere claim to clear items from it. The wording matches so closely, however, that coincidence is ruled out.</span>"
    ]},
    {cat:"Quelle",items:[
      "Official Pearl Abyss patch notes 1.18.01 (Notice Board boardNo 119, release 16.08.2026 04:00 UTC), title <b>Patch Notes Version 1.18.01 (Hotfix for All Platforms)</b>. Primary source retrieved directly in both language versions, three independent captures additionally cross-checked against the full page text.",
      "<span style='color:var(--gdim)'>Negative findings, explicitly checked: <b>no build number</b> in the format 1.000.xxx on the page (the only similar-looking number is the version reference 1.12.00 in the body text), <b>no subcategories</b> except <em>Patch Details</em>, and under <em>Known Issues</em> only a reference link instead of items of its own. One of the three captures wrongly counted this link as a fifth patch item — the confirmed count is four.</span>"
    ]}
  ]},
  {ver:"1.18.00",date:"15.08.2026",size:"Large collective patch, rolled out on all platforms per the notes. Steam (PC), Steam (Mac), PlayStation, Xbox & Epic Games Store immediately; Mac App Store at a later time per the notes (in-progress). Release 03:43 UTC. 42 individual items under the official collective heading Main Improvements in seven categories — in terms of content, the biggest addition is the Knowledge category <b>Quests</b> with 8 subcategories, plus the lock-on camera rotation expanded from two to three levels. The official self-description nonetheless mentions only bug fixes and stability",features:[
    {cat:"Content",items:[
      "The new Knowledge category <b>Quests</b> was added. <span style='color:var(--gdim)'>Context: The notes do not say where the category sits in the menu, whether it has a completion indicator or rewards, or whether collecting has a gameplay effect. Whether existing Knowledge categories were reordered is not stated either.</span>",
      "The new category consists of <b>8 subcategories</b>: main quests, faction quests, investigation quests, research quests, daily-life quests, Guide, archive records and constellations. <span style='color:var(--gdim)'>Context: The notes do not say how many entries exist per subcategory or whether the list will grow later. Caution with <em>Guide</em> — the official German version translates it as <em>Leader</em> (a person), not as a guide in the sense of a manual; which reading is meant in the game is not clear from the notes. <em>Constellations</em> likewise has no stated link to any system.</span>",
      "Certain quest Knowledge entries are granted <b>retroactively</b> if the associated quest has already been completed. <span style='color:var(--gdim)'>Context: The key word is <em>Certain</em>. It explicitly does NOT say that all completed quests are credited retroactively, nor when the credit is applied.</span>",
      "The resource required for <b>Research</b> was changed from <b>Silver</b> to <b>camp funds</b>. <span style='color:var(--gdim)'>Context: The notes give no numerical values — no costs, no conversion rate and no statement on whether Research becomes more or less expensive as a result. Whether Silver already spent is refunded and whether ongoing Research is affected is not stated.</span>",
      "<b>High-quality trade goods</b> could be stacked and loaded in quantities of up to <b>100</b> — fixed. <span style='color:var(--gdim)'>Context: The notes do not say which goods are meant or which limit applies now instead. The word exploit is not used, and whether already loaded stocks are corrected remains open.</span>",
      "In certain situations, no <b>Vendors at trading stalls</b> appeared — fixed. <span style='color:var(--gdim)'>Context: Location, time of day and cause are not stated. The German version specifies <em>road trading posts</em> instead, while the English original says only <em>trading stalls</em>.</span>",
      "Der Fundort des Gegenstands <b>Notiz des Bäckers</b> aus der Quest <b>Anfrage von Haverson</b> wurde geändert. <span style='color:var(--gdim)'>Einordnung: Weder der alte noch der neue Fundort wird genannt. Ob Spieler mit laufender Quest den Gegenstand am alten Ort noch finden, steht nicht da. Offizielle deutsche Namen: Quest <em>Anfrage von Haverson</em>, Gegenstand <em>Notiz des Bäckers</em>.</span>",
      "<b>Animal lore by picking up</b>: Lore about certain animals can now be obtained by picking them up instead of killing them. <span style='color:var(--gdim)'>Note: The notes do not say which animals are affected. They also do not say whether killing still works or was replaced, or whether animals already killed count retroactively.</span>",
      "The wording of certain <b>boss lore entries</b> was improved. <span style='color:var(--gdim)'>Note: Text only. No boss is named, and neither the old nor the new text is shown. The German version adds the assessment that the entries felt <em>inappropriate</em> — this assessment is missing in the English original.</span>",
      "<b>Horse equipment</b> can now be equipped at the <b>stable</b>. <span style='color:var(--gdim)'>Note: The notes do not say which equipment pieces are meant (saddle, bridle, horseshoes, armor), whether this applies to all stables, or how it worked before. Official German term: <em>Pferdegeschirr</em>.</span>",
      "The <b>contemplating statue</b> reverted to its unrepaired state in certain situations during the repair quest in <b>Jijeong Temple</b> — fixed. <span style='color:var(--gdim)'>Note: The German version assigns this to <b>Chapter 9</b>, while the English one names no chapter, so the chapter is only attested on the translation side. The notes do not say whether affected saves repair themselves.</span>",
      "<b>Kilnden-Werkstatt</b>: In der Quest aus Kapitel 4 <em>The Price of Knowledge > Mysterious Pot > Kiln Repair</em> lassen sich die zerbrochenen Teile des Brennofens jetzt mit <b>Kraftübertragung</b> wieder ansetzen. <span style='color:var(--gdim)'>Einordnung: Die Notes schreiben <em>Improved</em>, nicht <em>Fixed</em> — ob die Reparatur vorher überhaupt funktionierte und ob die alte Methode weiterhin geht, bleibt offen. Offizielle deutsche Namen: <em>Der Preis des Wissens > Geheimnisvoller Eisentopf > Brennofen-Reparatur</em>, Fähigkeit <em>Kraftübertragung</em>. Die deutsche Fassung spricht vom abgetrennten Teil im Singular, die englische von <em>the broken pieces</em> im Plural.</span>",
      "Die Teilaufgabe <b>Besiege die Feinde rund um die Hütte</b> erschien nicht in der Nähe von <b>Haus Steinhügel</b> — behoben. <span style='color:var(--gdim)'>Einordnung: Zu welcher Hauptquest die Teilaufgabe gehört und ob sie ein Progressionsblocker war, sagen die Notes nicht. Offizielle deutsche Namen: <em>Besiege die Feinde rund um die Hütte</em> beim <em>Haus Steinhügel</em>.</span>",
      "Das Wissen <b>Geheimnisvolle Einladung</b> lässt sich jetzt nach Abschluss von <b>Read the memory beneath Burg Delesyia</b> erlangen. <span style='color:var(--gdim)'>Einordnung: Die Notes schreiben <em>Improved</em> und lassen damit offen, ob das Wissen vorher gar nicht erreichbar war (Bug) oder nur anders (Design-Änderung). Ob rückwirkend vergeben wird, steht nicht da. Offizielle deutsche Namen: Wissen <em>Geheimnisvolle Einladung</em>, Vorbedingung <em>Sieh dir die Erinnerung in der Burg Delesyia an</em>.</span>"
    ]},
    {cat:"Controls",items:[
      "New options for <b>Lock-on Camera Rotation</b> (rotation of the locked-on camera) were added. <span style='color:var(--gdim)'>Note: Heading line of the official notes only; the details are in the following items. The notes do NOT say which option is the default after the patch — this is the most important open question in practice, because it is unclear what the previous on/off setting is mapped to.</span>",
      "<b>Lock-on Camera Rotation</b> under <em>Input</em> in the game settings now has <b>three options</b> — manual, semi-auto and auto — instead of the previous two (enabled and disabled). <span style='color:var(--gdim)'>Note: It is not stated whether the option applies globally, per weapon or per enemy type, or whether it has the same name on console and PC.</span>",
      "<b>Manual</b>: While locked on, the camera can be rotated with the right stick or mouse. <span style='color:var(--gdim)'>Per the notes, explicitly corresponds to the previous setting <em>enabled</em>. It is not stated whether the camera can lose the target in this mode.</span>",
      "<b>Semi-auto</b>: While locked on, the camera can be rotated with the right stick or mouse only within a limited range. <span style='color:var(--gdim)'>Note: This is the only truly new option — it is the only one with no stated previous equivalent. The limited range is not quantified: no angle, no degree value, no indication whether it is configurable. The German version specifies <em>angle range</em>.</span>",
      "<b>Auto</b>: While locked on, the camera cannot be rotated with either the right stick or the mouse. <span style='color:var(--gdim)'>Per the notes, explicitly corresponds to the previous setting <em>disabled</em>. The notes do not say what the camera follows in this mode.</span>",
      "In certain situations, <b>targets could not be locked on while riding with a ranged weapon</b> — fixed. <span style='color:var(--gdim)'>Note: No weapon is named, no mount type, no cause.</span>",
      "The <b>quick select arrow</b> moved unnaturally — fixed. <span style='color:var(--gdim)'>Note: The English original leaves open whether a UI pointer in the quick select wheel or an arrow item is meant; the German version translates <em>arrow</em> as <em>Zeiger</em> (pointer), which supports the UI reading.</span>"
    ]},
    {cat:"Combat/Action",items:[
      "Certain <b>special mounts</b> got stuck when crossing low ledges — improved. <span style='color:var(--gdim)'>Note: The notes deliberately say <em>Improved</em> instead of <em>Fixed</em>, so they explicitly do not claim a complete fix. It is not stated which mounts are meant or what <em>low ledges</em> means in numbers.</span>",
      "The player was <b>unable to climb through windows</b> even though there was no obstacle — fixed. <span style='color:var(--gdim)'>Assessment: No location, no affected window types or buildings, no cause.</span>",
      "<b>Welsmensch</b> führte unter bestimmten Umständen wiederholt dieselbe Aktion an derselben Stelle aus — behoben. <span style='color:var(--gdim)'>Einordnung: Welche Aktion und welche Stelle, sagen die Notes nicht. Dass Welsmensch ein Boss ist, steht nur in der deutschen Fassung (<em>der Boss Welsmensch</em>), nicht im englischen Original. Ob der Kampf dadurch unschaffbar war, bleibt offen. Dieses Wiki führt ihn als optionalen Faction-Boss am Teich der Süd-Küste von Hernand (Vellua/Vallua) aus der Quest <em>Beyond the Silent Waves</em> der Vellua-Fischergilde — diese Verortung stammt aus dem Wiki-Bestand, nicht aus den Patchnotes.</span>"
    ]},
    {cat:"UI",items:[
      "On the <b>map</b>, areas revealed by <b>ringing the bell</b> can now be visually distinguished from areas explored on your own. <span style='color:var(--gdim)'>Assessment: The notes do not describe HOW the distinction looks — no color, no fog effect, no brightness level. A description with darker and lighter fog circulating in trade press reports appears in neither language version and is therefore not confirmed. The German version specifies the world map.</span>"
    ]},
    {cat:"Graphics/Settings",items:[
      "<b>Indoor lighting effects</b> were unstable in certain situations — fixed. <span style='color:var(--gdim)'>Assessment: The notes do not say what <em>unstable</em> means (flickering, dropouts, color jumps); no location and no hardware dependency either.</span>",
      "The <b>camera</b> stuttered or shook when controlled at <b>low FPS</b> — fixed. <span style='color:var(--gdim)'>Assessment: No FPS threshold is given. What was fixed is the camera shake, not the low frame rate itself.</span>",
      "On certain <b>lower-end graphics cards</b>, including the <b>GTX 1060</b>, rendering was displayed incorrectly with <b>FSR Frame Generation</b> or <b>XeSS Frame Generation</b> enabled — fixed. <span style='color:var(--gdim)'>Assessment: The GTX 1060 is the only card named, the others remain open — so the notes do not claim to list all affected cards. DLSS Frame Generation is explicitly not mentioned. What <em>corrupted</em> meant specifically is not stated. For comparison: the Known Issues list previously listed the white screen with FSR Upscaling combined with Frame Generation for the GTX 1060.</span>"
    ]},
    {cat:"Localization",items:[
      "Various localization errors fixed and localization quality improved in all languages. <span style='color:var(--gdim)'>Assessment: Identical catch-all entry as in 1.17.00. No language, no specific text error, no scope is named — it cannot be verified whether German was affected at all.</span>"
    ]},
    {cat:"Others",items:[
      "When <b>reviving at a revival point</b>, the game occasionally returned to the <b>title screen</b> — fixed. <span style='color:var(--gdim)'>Assessment: The notes do not say whether it was a crash or a controlled kick back, whether progress was lost, or which platforms were affected. The German version differs and says <em>Kontrollpunkt</em> (checkpoint).</span>",
      "The <b>voice-over of a help pop-up</b> was also played back sped up when fast-forwarding a cutscene — fixed. <span style='color:var(--gdim)'>Assessment: It is not stated which help pop-up is meant.</span>",
      "<b>Workers</b> did not function properly after loading a save — fixed. <span style='color:var(--gdim)'>Assessment: The notes do not say what <em>workers</em> exactly means (camp workers) or what the malfunction consisted of. The German version narrows it to movement (<em>did not move properly</em>). Whether production failed or losses are compensated remains open.</span>",
      "Ordinary <b>NPCs</b> were placed in <b>blockaded areas</b> — fixed. <span style='color:var(--gdim)'>Assessment: No location. The German version translates <em>blockaded</em> as <em>besetzte Regionen</em> (occupied regions), which suggests something different (militarily occupied instead of sealed off) — which reading is correct cannot be decided from the notes.</span>",
      "The <b>animation of a mounted character</b> looked broken — fixed. <span style='color:var(--gdim)'>Assessment: Neither mount nor character nor the type of display error is named.</span>",
      "Der Charakter geriet auf der <b>Abyss Himmelsschleifenbrücke</b> gelegentlich in die <b>zerbrochene Abyss-Schleife</b> — behoben. <span style='color:var(--gdim)'>Einordnung: Ob der Charakter dort feststeckte, starb oder nur falsch positioniert wurde, steht nicht da. Offizielle deutsche Namen: <em>Himmelsschleifenbrücke</em> und <em>Zerbrochener Abyss-Ring</em> — Ring und loop decken sich nicht sauber.</span>",
      "The <b>time-lapse effect</b> was not applied after using <b>Focus Mode</b> — fixed. <span style='color:var(--gdim)'>Assessment: The notes do not explain what the effect does in the game; the German version describes it as an effect for accelerated passage of time. Whether it is a visual effect or a game mechanic remains open.</span>",
      "Certain <b>equipment</b> appeared to <b>clip</b> through the character — fixed. <span style='color:var(--gdim)'>Assessment: No armor piece, no character and no model are named.</span>",
      "<b>Aeserions</b> Bewegungen wirkten fehlerhaft — behoben. <span style='color:var(--gdim)'>Einordnung: Die Notes sagen nicht, wer oder was Aeserion ist und worin die Fehlbewegung bestand. Dieses Wiki führt <b>Aeserion, die Große Schlange</b> als Boss am Schlangenschrein in Delesyia (südlich Tauhafen) aus der Faction <em>Shackled God</em> — diese Zuordnung stammt aus dem Wiki-Bestand, nicht aus den Patchnotes, und die Notes bestätigen nicht ausdrücklich, dass derselbe Aeserion gemeint ist.</span>",
      "<b>Progressionsblocker behoben</b>: Der Fortschritt war blockiert, wenn der Spieler während <b>Zeit, der Gerechtigkeit ins Auge zu blicken</b> vor dem Treffen mit <b>Torstein</b> zu <b>Oongka</b> wechselte. <span style='color:var(--gdim)'>Einordnung: Der einzige ausdrücklich als Fortschrittsblockade benannte Fehler dieses Patches. Ob bereits blockierte Spielstände durch den Patch gelöst werden oder ein älterer Spielstand geladen werden muss, sagen die Notes nicht. Offizieller deutscher Questname: <em>Zeit, der Gerechtigkeit ins Auge zu blicken</em>.</span>",
      "When operating the <b>heater</b>, several <b>oil canisters</b> could be inserted into the same slot, fixed. <span style='color:var(--gdim)'>Context: It does not say whether canisters were lost or whether this was a duplication exploit. The language versions differ: the German one mentions oil barrels, an oil barrel holder, and that they could be attached on top of each other.</span>",
      "In <b>shops</b> and <b>dye houses</b>, with <b>Preview Only Selected</b> active, a shield was displayed after equipping <b>dual weapons</b>, fixed. <span style='color:var(--gdim)'>Context: Purely a preview display bug; the notes do not say that the actual equipment was affected. German option name, translated: <em>Show Selected Items Only</em>. Related in topic, but a different bug than the shield bug from 1.16.03.</span>",
      "Sound effects of <b>Abyss Gear abilities</b> were played even when their volume was set to <b>0</b>, fixed. <span style='color:var(--gdim)'>Context: So too loud, not too quiet. Trade press reports that describe this item as volume being too low reverse the official wording and are wrong. The German version specifies sound effect volume, while the English one only says <em>their volume</em>.</span>"
    ]},
    {cat:"Known Issues (Stand 15.08.2026)",items:[
      "The official Known Issues page (boardNo 68) was updated on <b>15.08.2026 at 12:50 UTC</b>, about nine hours AFTER the patch. It now lists <b>13 items</b>, compared to 9 as of the previously documented state of 04.08.2026. <span style='color:var(--gdim)'>Context: The patch notes for 1.18.00 themselves list no known issue at all and do not say whether the list was updated for this patch. The page keeps no change history; the timing suggests a connection, but it is not officially confirmed. Note on the count: a total given on the page said 14, but 13 items were actually listed. <b>Addendum of 21.08.2026:</b> The discrepancy was never corrected. The page was rewritten on 17.08.2026 and has since stated no total at all, with 10 items instead of 13. See the entry for 1.18.02.</span>",
      "<b>New compared to the state of 04.08.2026</b> are four items: The interaction menu opens <b>with a delay</b> when talking to an NPC while the lantern is lit. <span style='color:var(--gold);font-weight:600'>Fixed in Hotfix 1.18.01 on 16.08.2026.</span>",
      "Interactions with <b>NPCs, mounts, and certain objects</b> are unavailable in certain situations. <span style='color:var(--gdim)'>The only one of the four new items still open. It is listed first in the revised list of 17.08.2026, now supplemented by the official workaround of restarting the game.</span>",
      "<b>Housing items</b> placed in version 1.12.00 or earlier are not displayed. <span style='color:var(--gold);font-weight:600'>Fixed in Hotfix 1.18.01 on 16.08.2026.</span>",
      "The game may <b>close unexpectedly</b> after launch in certain situations. <span style='color:var(--gold);font-weight:600'>Fixed in Hotfix 1.18.01 on 16.08.2026.</span> <span style='color:var(--gdim)'>Context: the most severe of the four new items. The list does not state platform, cause, or frequency. It was officially open for just under one day.</span>",
      "<span style='color:var(--gdim)'>Unverändert weiter geführt werden die bekannten neun Punkte: unbewegliche Fische beim Angeln, blockierte Graumähnen-Fraktionsquests als Damiane oder Oongka, die Evasion-Control-Taste bei Einstellung Hold, NPCs die nicht auf Legendary-Animal-Reittieren mitreiten, zwei Mac-Punkte (Cursorposition bei Möbelplatzierung, Farbenblindheitsfilter nicht auf der UI), der PlayStation-Freeze bei schneller Eingabe über die virtuelle Tastatur, der weiße Bildschirm auf der GTX 1060 bei FSR Upscaling zusammen mit Frame Generation und der FSR4-Regenfehler. Bemerkenswert: Der GTX-1060-Punkt bleibt in der Liste, obwohl 1.18.00 einen Renderfehler mit FSR und XeSS Frame Generation ausdrücklich für diese Karte behebt — es handelt sich also entweder um zwei verschiedene Fehler oder die Liste ist an dieser Stelle noch nicht nachgezogen.</span>"
    ]},
    {cat:"Quelle",items:[
      "Official Pearl Abyss patch notes 1.18.00 (notice board boardNo 117, release 15.08.2026 03:43 UTC), English title <b>[Updates] Patch Notes Version 1.18.00</b>. Primary source retrieved directly in both language versions and extracted from the page source, not from search snippets. The official structure is Major Updates / Update Schedule / Update / Patch Details > Main Improvements (Content, Controls, Combat / Action, UI, Graphics / Settings, Localization, Others) / Known Issues. All 42 items under Main Improvements are recorded above; three independent captures of the primary source match item by item.",
      "The official self-description under <b>Major Updates</b> reads in full: this patch brings various bug fixes and stability improvements. <span style='color:var(--gdim)'>Noteworthy: The new knowledge category Quests, in terms of content the biggest change, is NOT highlighted there, but is only listed below under Content. A maintenance window, a download size, and a date for the Mac App Store are not stated.</span>",
      "Console build <b>1.000.457</b>: <b>not officially documented</b>. A regex search for the pattern 1.000.xxx across the complete HTML of both language versions returns zero hits; Pearl Abyss states no build number at all in this notice. The number comes solely from MP1st (\"Crimson Desert Update 1.000.457 Applies Version 1.18.0 on August 15\"); the article text is now accessible (read on 06.10.2026) and says 'Console gamers will see this download as Crimson Desert update 1.000.457' without distinguishing PS5 and Xbox and without a patch size. Which console(s) the number refers to remains unconfirmed.",
      "At the end, the notes refer to the separate notice <b>Crimson Desert Known Issues</b> (boardNo 68), but themselves list no known issue at all and do not say whether the list was updated for this patch.",
      "<span style='color:var(--gdim)'>Typos in the English original, deliberately not silently corrected here: <em>consits</em> instead of consists, <em>obatined</em> instead of obtained, <em>revivival point</em> instead of revival point, <em>volumne</em> instead of volume, and <em>auto., where as</em> instead of auto, whereas.</span>",
      "<span style='color:var(--gdim)'>Abweichungen zwischen englischer und deutscher Fassung, die den Sinn berühren: Nur die deutsche Fassung nennt bei der Jijeong-Tempel-Statue <em>Kapitel 9</em> und bezeichnet Welsmensch als Boss. Weiter: trading stalls gegen Straßen-Handelsposten, blockaded areas gegen besetzte Regionen, revival point gegen Kontrollpunkt, quick slot arrow gegen Zeiger im Schnellzugriff, broken abyss loop gegen Zerbrochener Abyss-Ring, oil canisters in einem Slot gegen Ölfässer übereinander in einer Halterung, Plural broken pieces gegen Singular abgetrennter Teil. Der deutsche Seitentitel wird ohne Leerzeichen als <em>Patch-Notizen: Version1.18.00</em> ausgeliefert.</span>",
      "<span style='color:var(--gdim)'>Distinction: boardNo 118 is titled [Notices] Update Highlights and is NOT a patch note, even though its number is higher than the patch's. The boardNo order does not reflect release order: 118 dates to 12.08.2026 13:00 UTC, the newer patch 1.18.00 to 15.08.2026 03:43 UTC.</span>"
    ]}
  ]},
  {ver:"1.17.00",date:"07.08.2026",size:"Bugfix patch, rolled out on all platforms per the notes. Steam (PC), Steam (Mac), PlayStation, Xbox & Epic Games Store immediately; Mac App Store at a later time per the notes (in-progress). Release 12:30 UTC. Seven fixes under the official collective heading Main Improvements — no new content, no balance changes",features:[
    {cat:"Content",items:[
      "Der Fortschritt für die Challenge <b>Verzweifelte Rettung</b> wurde nicht korrekt gezählt — behoben. <span style='color:var(--gdim)'>Einordnung: reiner Zählungs-Fix. Die Notes nennen keine Änderung an Ablauf, Voraussetzungen oder Belohnung der Challenge.</span>",
      "When all food assigned to the <b>Quick Slot</b> was used up, an unintended item was assigned to the slot — fixed. <span style='color:var(--gdim)'>Note: The notes do not say which item that was.</span>",
      "The unique effects of <b>special headgear</b> did not activate correctly in certain situations — fixed. <span style='color:var(--gdim)'>Note: The notes name neither specific headgear nor the affected situations. Assigning this to individual helmets on this wiki's Armor page would be unconfirmed.</span>"
    ]},
    {cat:"Combat/Action",items:[
      "Footstep sounds could overlap or animations could stutter while the player was moving — fixed."
    ]},
    {cat:"UI",items:[
      "Icons of <b>unobtainable</b> treasure chests (<b>unobtainable treasure chests</b>) appeared on the map — fixed. <span style='color:var(--gdim)'>Note: The original says <em>unobtainable</em>, meaning no longer obtainable — not <em>unreachable</em> in the sense of a spatial access problem. Only the map display is affected, not the number or contents of chests.</span>",
      "Trade routes (<b>trade routes</b>) were displayed incorrectly on the map — fixed. <span style='color:var(--gdim)'>Note: affects the Trade tab of the map introduced with 1.16.00. The notes do not say what the incorrect display consisted of.</span>"
    ]},
    {cat:"Localization",items:[
      "Various localization errors fixed and localization quality improved in all languages. <span style='color:var(--gdim)'>Note: The official wording is <em>across all languages</em>; no individual languages, regions, or examples are named.</span>"
    ]},
    {cat:"Quelle",items:[
      "Official Pearl Abyss patch notes 1.17.00 (notice board boardNo 116, release 07.08.2026 12:30 UTC), primary source retrieved directly and checked verbatim: date, UTC time, platform status, and all 7 items in the four categories Content, Combat / Action, UI, and Localization confirmed. Mirrored in the game's Steam news.",
      "Console build <b>1,000,434</b> — <b>not officially documented</b>; the number appears only in the article titles of MP1st and updatecrazy.com, the official page gives no build number. Whether it applies to PS5, Xbox, or both is not confirmed. No checked source gives a patch size.",
      "The official <b>Known Issues list</b> (boardNo 68) still carries the status of 04.08.2026 05:20 UTC and was not updated again for this patch; its 9 items are listed under the 1.16.03 entry.",
      "<span style='color:var(--gdim)'>Deviations in the trade press: DSOGaming dates the patch to 08.08.2026 (probably local time), VULKK and GameRant to 07.08.2026. TwistedVoxel lists its own category <em>Stability</em>; under <em>Main Improvements</em> there is none officially — the notes mention stability only in the intro under <em>Major Updates</em> (\"This patch adds various bug fixes and stability improvements\"), so an editorial summary rather than an official category. The Known Issues listed by MP1st in the same article are not contents of this patch.</span>"
    ]}
  ]},
  {ver:"1.16.04",date:"05.08.2026",size:"Hotfix (All Platforms). Steam (PC), Steam (Mac), PlayStation, Xbox & Epic Games Store immediately; Mac App Store at a later time per the notes (in-progress). Release 09:00 UTC. A single fix for incorrect equipment quantities after saving and reloading — no new content, no balance changes",features:[
    {cat:"Fixes",items:[
      "<b>Incorrect equipment quantity after saving and loading</b>: Obtaining certain equipment, then saving and reloading the game, could cause the <b>quantity of other equipment</b> to be incorrect — fixed. <span style='color:var(--gdim)'>Note: The official wording is <em>the quantity of other equipment to become incorrect</em>. The notes do not say whether only the display or the actual inventory was affected; the cause and the affected equipment pieces are not named either.</span>"
    ]},
    {cat:"Quelle",items:[
      "Official Pearl Abyss patch notes 1.16.04 (Notice Board boardNo 115, release 05.08.2026 09:00 UTC), titled <b>Patch Notes Version 1.16.04 (All Platforms Hotfix)</b>. Primary source retrieved directly: the fix above is the only content item. Despite the title <em>All Platforms</em>, the <b>Mac App Store</b> was explicitly not yet supplied at release (Patch available at a later time, in-progress). At the end, the notes refer to the separate notice <b>Crimson Desert Known Issues</b>.",
      "Console build <b>1.000.428</b> — <b>not officially documented</b>; the number appears in the title of the MP1st article (\"Crimson Desert Update 1.000.428 for August 5 Delivers Equipment Fix via Version 1.16.04\", 05.08.2026), whose text is now accessible (read on 06.10.2026) and confirms the console assignment ('Console gamers will see this as Crimson Desert update 1.000.428'). The article does not state a patch size. The aggregator updatecrazy.com was not checked again.",
      "<span style='color:var(--gdim)'>Abgrenzung: Fachpresse-Zusammenfassungen zum Build 1.000.428 nennen zusätzlich den Schild-Fix und den Ladebildschirm-Fix. Beide gehören nicht zu 1.16.04 — der Schild-Fix stammt aus 1.16.03 (boardNo 114), der Ladebildschirm-Fix aus 1.16.02 (boardNo 112). Der MP1st-Artikel selbst führt sie unter „Previous hotfixes“ als Rückblick neben dem einen Punkt des aktuellen Hotfixes; das spricht für eine kumulative Zusammenfassung (Rückschluss aus der Artikelstruktur). Dass der Konsolen-Build technisch mehrere Hotfixes bündelt, belegt der Artikel nicht.</span>"
    ]}
  ]},
  {ver:"1.16.03",date:"04.08.2026",size:"Hotfix (All Platforms). Steam (PC), Steam (Mac), PlayStation, Xbox & Epic Games Store immediately; Mac App Store at a later time per the notes (in-progress). Release 04:50 UTC. A single fix for disappearing shields — third patch within three days, no new content, no balance changes",features:[
    {cat:"Fixes",items:[
      "<b>Schilde</b> beim <b>Dual-Wielding</b>: Bestimmte Schilde verschwanden, nachdem auf <b>Dual-Wielded Weapons</b> (das beidhändige Führen zweier Waffen) gewechselt, gespeichert und der Spielstand anschließend neu geladen wurde — behoben. <span style='color:var(--gdim)'>Einordnung: Dies ist der einzige inhaltliche Punkt der offiziellen Notes; sie führen ihn ohne eigene Kategorie-Überschrift, die Einordnung unter Fixes ist sinngemäß. Ursache, betroffene Schilde und mögliche Nebenwirkungen werden offiziell nicht benannt.</span>"
    ]},
    {cat:"Known Issues (Stand 04.08.2026)",items:[
      "The official Known Issues page (boardNo 68, Last updated 04.08.2026 05:20 UTC) now lists <b>9 items</b>; as of 02.08.2026, as documented in this wiki, there were 12. Among the removed items is the standalone <b>Ray Regeneration</b> item — fittingly, hotfix 1.16.02 fixes the graphics bug on Radeon RX 9070 XT and higher. <span style='color:var(--gdim)'>Note: The page keeps no change history and gives no reason for removals; the connection is plausible but not officially confirmed. Which two other items were removed cannot be confirmed. The 9 items verbatim:</span>",
      "Fish caught while fishing in certain areas cannot move",
      "Fraktionsquests von <b>Graumähne</b> lassen sich nicht fortsetzen, wenn man als <b>Damiane</b> oder <b>Oongka</b> spielt",
      "If the <b>Evasion Control</b> option is set to 'Hold', the default dodge key still works even after the key has been changed",
      "Für den Questfortschritt benötigte NPCs können nicht gemeinsam auf <b>Legendäre Tiere</b>-Reittieren mitreiten",
      "[Mac] With keyboard and mouse, at certain resolutions the cursor position differs from the actual placement point for furnishings",
      "[Mac] The colorblind filter is not applied to the UI when <b>Colorblind Mode</b> is enabled",
      "[PlayStation] The screen may freeze when typing too fast on the virtual keyboard while naming a pet or horse",
      "[NVIDIA GTX 1060] 'FSR Upscaling' combined with 'Frame Generation' causes a white screen",
      "[FSR4] In rainy environments, the rain disappears or the image becomes blurry or distorted"
    ]},
    {cat:"Quelle",items:[
      "Official Pearl Abyss patch notes 1.16.03 (Notice Board boardNo 114, release 04.08.2026 04:50 UTC), title <b>Patch Notes Version 1.16.03 (All Platforms Hotfix)</b>. Primary source retrieved directly and checked verbatim; at the end the notes refer to the separate notice <b>Crimson Desert Known Issues</b> (boardNo 68), whose 9 items are listed above.",
      "Console build <b>1.000.426</b> — <b>not officially documented</b>; the assignment comes from the MP1st article title (\"Crimson Desert Update 1.000.426 for Ver. 1.16.03 Released as Third Patch in Three Days\", 04.08.2026), whose text is now accessible (read on 06.10.2026): It names as the latest fix the disappearance of certain shields after switching to dual-wielding, lists the fixes of the earlier hotfix from the same day and carries the Known Issues as of 04.08.2026. No patch size is given there either; DSOGaming, TwistedVoxel and GameRant have no article of their own on 1.16.03.",
      "<span style='color:var(--gdim)'>Warnung zu Suchmaschinen: KI-Zusammenfassungen mischen wiederholt die Fixes aus 1.16.02 (Ladebildschirm/Schwarzbild, Ray Regeneration, Mac MetalFX) in 1.16.03 hinein. Der direkte Abruf von boardNo 114 zeigt eindeutig nur den einen Schild-Fix.</span>"
    ]}
  ]},
  {ver:"1.16.02",date:"03.08.2026",size:"Hotfix (All Platforms). Steam (PC), PlayStation, Xbox & Epic Games Store immediately; Steam (Mac) and Mac App Store in progress. Release 14:40 UTC. Four pure bug fixes — no new content, no balance changes",features:[
    {cat:"Fixes",items:[
      "Under certain circumstances, the loading screen got stuck or a black screen appeared when <b>loading a save</b> — fixed.",
      "<b>AMD Radeon RX 9070 XT</b> and higher: graphical glitches with <b>Ray Regeneration</b> enabled fixed. <span style='color:var(--gdim)'>Context: Ray Regeneration is also listed in the official Known Issues list for 1.16.00 — this hotfix covers the AMD part of it. Since the 04.08.2026 update, the Known Issues page lists only 9 items and no longer mentions Ray Regeneration — it gives no reason for the removal.</span>",
      "<b>Mac:</b> Fixed a crash with <b>MetalFX Denoising Upscaler</b> enabled.",
      "In <b>Housing mode</b>, the <b>interior functions</b> were unavailable under certain circumstances — fixed."
    ]},
    {cat:"Quelle",items:[
      "Official Pearl Abyss patch notes 1.16.02 (Notice Board boardNo 112, release 03.08.2026 14:40 UTC). Console build 1.000.425 — this number is <b>not officially documented</b> and was only found at MP1st; the official page itself gives no build number."
    ]}
  ]},
  {ver:"1.16.01",date:"02.08.2026",size:"Hotfix (All Platforms). Steam (PC/Mac), PlayStation, Xbox & Epic Games Store immediately; Mac App Store in progress. Release 01:00 UTC. A single fix — the storage bug that the large trade patch 1.16.00 introduced a day earlier",features:[
    {cat:"Content",items:[
      "After loading trade goods at a <b>regional wagon workshop</b>, the storage interfaces in camp (private storage, feed trough, collectibles chest) sometimes showed the wagon cargo interface instead of their own — fixed. <span style='color:var(--gdim)'>The official text explicitly says only that the <em>interface</em> appeared incorrectly. Whether contents were also swapped is not stated anywhere; corresponding community interpretations are unconfirmed.</span>"
    ]},
    {cat:"Quelle",items:[
      "Official Pearl Abyss patch notes 1.16.01 (Notice Board boardNo 111, release 02.08.2026 01:00 UTC). Console build 1.000.424 — this number is <b>not officially documented</b> and was found only at MP1st in the trade press checked. No explained intent underlies the wording 'regional wagon workshop'; it linguistically separates it from Brice's workshop in camp."
    ]}
  ]},
  {ver:"1.16.00",date:"01.08.2026",size:"Large trade update (All Platforms). Steam (PC/Mac), PlayStation, Xbox Series X|S & Epic Games Store immediately; Mac App Store in progress (the page still lists it that way to this day; in the Mac App Store, version 1.0.34 with \"Improved trading-related contents\" and \"Improved bank-related contents\" is recorded on 06.08.2026 per the version history). Release 03:30 UTC. Per DSOGaming approx. 5.7 GB and about 150 changes. The biggest intervention in the trade system so far: 133 new trading posts, quadrupled prices at Royal Trading Posts, 7 regional wagon workshops and a bond system at the bank",features:[
    {cat:"Neu · Handelsposten",items:[
      "<b>133 new trading posts</b> added, explicitly including the Vendor at the <b>Pailune Trading Post</b>",
      "New trading posts appear <b>only after progress</b>: either when existing Merchant Guild quests are completed or the threat in the surrounding area has been eliminated. <span style='color:var(--gdim)'>This sentence appears only in the German and Korean versions of the patch notes — the English version officially breaks off mid-sentence ('quests related to'). Anyone relying on the EN notes will not find the condition.</span>",
      "Adjusted the type and quantity of goods sold at trading posts overall",
      "Posts that are <b>hard to reach by wagon</b> yield higher profits",
      "<b>Dynamic prices:</b> The price of a trade good drops when too much of it has been sold in one location. The old endless grind on a single route is therefore no longer profitable indefinitely",
      "The total profit obtainable through trade has been increased",
      "<b>Wagons no longer disappear</b> after a delivery to a Royal Trading Post (previously the vehicle was gone afterward)",
      "Trade goods prices at <b>Royal Trading Posts quadrupled</b>. <span style='color:var(--gdim)'>No source states what this means in absolute numbers; neither Pearl Abyss nor the trade press or guides list before-and-after prices.</span>"
    ]},
    {cat:"Neu · Handelswaren",items:[
      "<b>28 new trade goods</b>: 24 high-value and 4 general. <span style='color:var(--gdim)'>The names are not officially listed.</span>",
      "<b>Stack limits changed:</b> packaged trade goods stack up to 10 or 100 depending on price (previously a uniform 50 for all 31 packaged goods), unpackaged up to 5 or 50",
      "Trade goods can now also be <b>sold individually</b> — the old minimum quantity of 25 per good is removed",
      "Trade goods loaded on wagon and horse can be <b>moved between each other</b>",
      "<b>More goods loss</b> when retrieving the horse and when destroying and collecting the wagon. <span style='color:var(--gdim)'>Whether this is meant to target the horse-call fast travel trick recommended by PowerPyx is not stated in the notes; plausible, but not confirmed.</span>"
    ]},
    {cat:"Neu · Wagenwerkstätten",items:[
      "<b>7 Wagon Workshops</b> across Pywel as waypoints: <b>Hernand, Demeniss, Delesyia, Pailune, Tommaso, Urd'avah, Varnia</b>",
      "In der Wagenwerkstatt lassen sich Handelswaren <b>verpacken und beladen</b> — Verpacken ist damit nicht mehr allein an Carl im Graumähnen-Camp gebunden"
    ]},
    {cat:"Neu · Karte & Komfort",items:[
      "When riding a wagon, the minimap shows the <b>drivable roads</b>",
      "<b>New Trade tab on the map</b> with Trading Posts, Royal Trading Posts, Wagon Workshops and wagon routes",
      "Filter function for posts that sell a desired good; detail view shows the full market prices",
      "The <b>average purchase price</b> of a trade good is displayed — basis for calculating profit at all",
      "Packaged goods can be transferred to the map's item filter from the horse, wagon, shop and storage screens; when checking on the map, the amount held on horse and wagon is shown",
      "Vendors with goods from ongoing <b>trade events</b> have a separate marker in the trade tab"
    ]},
    {cat:"Neu · Bank & Anleihen",items:[
      "Profit and loss from bank interest are capped at <b>40 Gold Bars maximum</b>. <span style='color:var(--gdim)'>That interest was previously uncapped is stated only in secondary sources and is not officially confirmed.</span>",
      "<b>Bond Bank vault</b> added. An investment starts once <b>10 or more bonds</b> are deposited. <span style='color:var(--gdim)'>The Korean version names the Hernand bank as the location; the English and German versions name none.</span>",
      "Bond ↔ Gold Bar exchange at a ratio of <b>1 to 10</b>. <span style='color:var(--gdim)'>The direction is unclear: the official sentence is grammatically ambiguous, the Korean version reads more like 'bond exchangeable for 10 Gold Bars', Sportskeeda reads it the other way round as a purchase. Until clarified in game, do not derive a buying recommendation from it.</span>",
      "<b>Bond shop</b> added, where rare items can be bought with bonds. <span style='color:var(--gdim)'>Circulating price lists (300–800 gold bars per item) come from unverifiable forum posts and are deliberately not listed here.</span>"
    ]},
    {cat:"Content",items:[
      "Challenge 'The Long Arm of the Law' could not be completed if all outlaws had already been turned in — fixed",
      "Progress of 'Shield of Unyielding Will V' and 'Harmonious Hooves VIII' was not tracked correctly — fixed; 'Overwhelming Strike II' could not be completed — fixed",
      "<b>421 quest-related lore entries</b> that previously did not appear in the lore list are now displayed there",
      "Defeating <b>Karanda</b> now grants Harpy lore; the lore is now guaranteed from the <b>Raging Storms</b>. <span style='color:var(--gdim)'>Whether a boss rematch triggers retroactive granting for already defeated bosses is open — no source confirms it.</span>",
      "<b>Squirrels and similar animals can now be skinned</b> (previously not possible at all, so they were not a Thin Hide source)",
      "Quest 'Shadows Over the River' (Chapter 2) must now be completed to continue with 'Where Misery Gathers'",
      "Count Byron could not be killed in 'Meuchle Graf Byron', which left the quest stuck — fixed",
      "Item renamed: 'Banner Lance of the Vellua Pirates' → <b>'Banner Lance of the Dancing Catfish'</b>",
      "<b>Mushrooms</b> were recategorized from cooking ingredient to <b>alchemy ingredient</b>",
      "Contribution points could exceed 100 — fixed; bombs now stack in units of 10 and can be registered in quick access",
      "Interaction animations with animals added and improved (platypus, forest weasel, armadillo, porcupine, Hedgehog)",
      "Further fixes among others to the Sanctum of Transcendence, Marni's Lab, the door of the Peak of Stars, the Abyss 'Megalith Crown' and the quest 'Outlaw Market' (now continues when a one-horse cart is stolen)"
    ]},
    {cat:"Combat/Action",items:[
      "Wyverns can no longer attack and dodge at the same time",
      "'Precision Shot' with the shotgun used an unusual number of bullets — fixed; 'Precision Shot' can now also be used while running with a ranged weapon",
      "Chain abilities after 'Thrust' with sword, two-handed sword or dagger are easier to execute",
      "Attack pattern of 'Antumbra's Sword' did not cancel despite a successful Lightning Counter — fixed",
      "Numerous Damiane and Oongka fixes (shield abilities, Sky Step, Eye of the Typhoon, gliding after cancel, Focus: Defense)",
      "Bombs from the Bleed Bandits' Alchemy Explosive Pack no longer hit allies"
    ]},
    {cat:"Steuerung",items:[
      "Special equipment in quick access was not immediately usable after the first load — fixed",
      "Eating dishes on mounts was impossible on 'Hard' difficulty — fixed",
      "Mounting was not possible with a club — fixed; unintended repeated stopping while running corrected"
    ]},
    {cat:"Graphics",items:[
      "[PC] <b>AMD FSR SDK 2.3.0</b> implemented; FSR Upscaling 4.1 is now also supported on <b>Radeon RX 7000 (RDNA 3)</b>; Ray Regeneration updated to 1.2.0",
      "Fixed flickering on window frames and edges; fixed removed objects being invisible in certain areas",
      "<span style='color:var(--gdim)'>Contradicting report: gamegpu reports that the patch worsened image quality on Radeon RX 7000 (Ray Regeneration has no effect, FSR 4.1 blurry, missing raindrops). Pearl Abyss itself lists Ray Regeneration and FSR 4.1 errors as known issues.</span>"
    ]},
    {cat:"Localization",items:[
      "Fixed localization errors in all languages and improved overall quality"
    ]},
    {cat:"Others",items:[
      "Fixed crashes when upgrading Health/Stamina/Spirit abilities, in the map menu, when switching characters with a following companion, and in the fight against the 'Forgotten General'",
      "Nazk Sword was sold at too low a price in the shop — fixed",
      "[Oongka/Damiane] Fixed the Silver increase effect of Abyss Gear not working on items such as the Copper Pouch",
      "Fixed various display errors with weapons, outfits, dyes, and camera handling"
    ]},
    {cat:"Known Issues (Stand 02.08.2026)",items:[
      "The official Known Issues page lists 12 items, including errors with Ray Regeneration and FSR 4.1. <b>No longer included</b> is the camp storage/wagon cargo bay bug; accordingly, Hotfix 1.16.01 fixes it",
      "<span style='color:var(--gdim)'>Still open and <b>not</b> caused by 1.16.00: the timer bug in Bank Investment reported since April 2026 (status stays on 'REFRESHING'). It persists after the patch.</span>"
    ]},
    {cat:"Quelle",items:[
      "Official Pearl Abyss patch notes 1.16.00 (Notice Board boardNo 110, release 01.08.2026 03:30 UTC), evaluated here from the <b>German version</b> because the English one cuts off mid-sentence at the trading posts; disputed passages additionally checked against the Korean version. Size and number of changes from DSOGaming. Console build 1.000.423 is <b>not officially documented</b> and comes from the trade press (MP1st); the dating to 31.07. given there is a time zone artifact of the US editorial team. Secondary sources: PC Gamer, GamesRadar, allthings.how, gamegpu, Steam guides. 298 individual facts collected, 82 of them cross-checked; unconfirmed community figures (Bond Shop prices, wagon stat values, new chest locations) were deliberately not included."
    ]}
  ]},
  {ver:"1.15.00",date:"24.07.2026",size:"Bugfix-Patch (All Platforms). Steam (PC/Mac), PlayStation, Xbox Series X|S & Epic Games Store sofort; Mac App Store in Arbeit. Release 02:40 UTC (Fach-/Guide-Presse datiert ihn nach lokaler Zeit auf den 23.07.2026). Konsolen-Build 1.000.407 (laut MP1st, nicht offiziell dokumentiert). Kein neuer Content außer der Verlegung des 'Streitkolben des Ehrgeizes' — sonst reine Fehlerbehebungen",features:[
    {cat:"Content",items:[
      "'Streitkolben des Ehrgeizes' verlegt und dadurch regulär erreichbar: Die Einhandwaffe (eingebauter Feuerangriff, vergleichbar Elektro-Mecha-Speer/Langschwert, aber ohne Abyss-Gear-Slot-Kosten; ursprünglich von Inquisitor Bastier geführt) lag bisher in einem unzugänglichen Raum nahe der Spitze der Uhrwerkspitze in Demeniss und war nur durch Clipping in die Geometrie erreichbar. Sie befindet sich jetzt einige Stockwerke tiefer im Raum mit der Drehtür (spinning door)",
      "Bosses sometimes appeared transparent in combat — fixed",
      "Crops did not grow or could not be harvested in certain situations — fixed",
      "Fixed the lock status of equipped gear not being saved for Oongka/Damiane",
      "In der Quest 'Verteilte Honiggläser' ließ sich der als Questziel gerittene Bär nicht angreifen — Angriff während des Reitens jetzt möglich",
      "A large fish disappeared when collected from fish traps — fixed"
    ]},
    {cat:"Combat/Action",items:[
      "Fixed Wyvern summon not being triggerable from the air (summoning in flight/jump now possible)",
      "Distanz des 'Krähenansturm' nach Einsatz von 'Luftmanöver' normalisiert"
    ]},
    {cat:"Controls",items:[
      "Das Fadenkreuz für 'Macht des Axioms' wurde auch dann angezeigt, wenn das Ziel außerhalb der Aktivierungsreichweite lag — behoben",
      "Fixed incorrect camera zoom behavior when swimming in certain locations"
    ]},
    {cat:"Graphics",items:[
      "Fixed HDR-related color and transparency anomalies in the UI"
    ]},
    {cat:"Localization",items:[
      "Fixed various localization errors in all languages and improved localization quality"
    ]},
    {cat:"Others",items:[
      "Prevented a crash when loading Cross-Save data (follow-up fix to the 1.14.00 Cross-Save)",
      "Fixed unnatural-looking riding posture of the character on a mount",
      "Improved stability of the escape function with a stolen wagon (wagon disappeared)",
      "Kliff versank bei 'Sturmhieb' an Hängen im Boden — behoben"
    ]},
    {cat:"Known Issues (Stand 24.07.2026)",items:[
      "Various issues from earlier versions remain open (among others platform-specific cross-save errors on PlayStation, movement restrictions while fishing, and individual UI glitches); the official Known Issues page is maintained separately"
    ]},
    {cat:"Quelle",items:[
      "Offizielle Pearl-Abyss-Patchnotes 1.15.00 (Notice-Board boardNo 109, Release 24.07.2026 02:40 UTC), Konsolen-Build 1.000.407 (nicht offiziell dokumentiert, laut MP1st-Artikeltitel). Verifiziert gegen VULKK, TwistedVoxel, GameRant und MP1st. Reiner Bugfix-Patch ohne neue Quests, Gebiete oder Balance-Änderungen; einziger content-relevanter Punkt ist die Verlegung des 'Streitkolben des Ehrgeizes'."
    ]}
  ]},
  {ver:"1.14.00",date:"16.07.2026",size:"Cross-Save update (All Platforms). Steam (PC/Mac), PlayStation, Xbox Series X|S & Epic Games Store immediately; Mac App Store follows later (in progress). Release 09:00 UTC. Addendum 01.10.2026: The page now lists the Mac App Store as <em>Patch available now</em>; captures show <em>in progress</em> as late as 16.07.2026 at 16:14 UTC and <em>available</em> on 29.07.2026 at 21:19 UTC. In the Mac App Store, version 1.0.30 (\"Added a cross-save feature\") is listed in the version history on 20.07.2026.",features:[
    {cat:"Neues Feature",items:[
      "Cross-Save (Cross-Progression) introduced: save files can now be linked across platforms via the Pearl Abyss ID. Supported are PS5, Xbox Series X|S, Steam and Epic Games Store",
      "There is exactly one shared Cross-Save slot per Pearl Abyss ID, shared by all linked accounts",
      "No automatic sync: progress must be uploaded manually to the Cross-Save slot before each platform switch; the most recently uploaded state applies",
      "Activation: Save Game menu → 'Cross-Save Settings' → via link or QR code to the Cross-Save page → link accounts to the Pearl Abyss ID → select 'Refresh' in game → the Cross-Save slot then appears at the bottom right of the Save Game menu",
      "No Cross-Buy: the game must be purchased separately on each desired platform",
      "Paid Deluxe and pre-order cosmetics remain platform-bound. On platforms without your own purchase they appear disabled and may have to be purchased separately there",
      "Plattformen: Die Notes nennen Cross-Save für PlayStation, XBOX, Steam und Epic Games Store (Steam ohne Unterscheidung von PC und Mac; Steam (Mac) stand zugleich auf 'Patch available now') und für den Mac App Store den späteren Zeitpunkt. Die offizielle Cross-Save-FAQ führt 'PlayStation, XBOX, Steam, Epic Games, and Mac' und als Verknüpfungskonten PlayStation Network, XBOX, Steam, Epic Games und Apfel. Für den Mac nennen die Notes zu 2.02.00 (11.09.2026) '[Mac] Cross-Save wurde hinzugefügt', und die Apple-Beschreibung zu Version 2.0.8 (16.09.2026) sagt 'adds the cross-save feature for Mac'; welcher Mac-Weg (Steam oder Mac App Store) dort gemeint ist, bleibt offen",
      "Laut offizieller Cross-Save-FAQ (Stand 06.10.2026): maximal ein Konto je Plattform (PlayStation Network, XBOX, Steam, Epic Games, Apfel, also höchstens 5 Konten); wird das letzte verknüpfte Konto entkoppelt, werden alle Cross-Save-Daten in der Cloud dauerhaft gelöscht; ist die Erstellung einer Pearl-Abyss-ID in einer Region nicht möglich, ist Cross-Save dort nicht nutzbar"
    ]},
    {cat:"Content",items:[
      "Quest 'Das Anliegen eines Zwergs' ließ sich nicht abschließen — behoben",
      "Character controls blocked when a pet jumped onto the bed during an interaction. Reported as fixed; however, the separately maintained official Known Issues page still lists the bug as an open issue on the same day, including a workaround (unsummon pet), unclear whether only a partial case was fixed"
    ]},
    {cat:"Combat/Action",items:[
      "Damianes 'Himmelsschritt' nutzt jetzt denselben Steuerungs-Input wie Oongkas 'Vertikaler Flug' (reine Eingabe-Vereinheitlichung, kein Balance-Change)",
      "'Kraftfaust: Sprung' wurde fälschlicherweise im freien Fall unterbrochen — behoben"
    ]},
    {cat:"Localization",items:[
      "Fixed various localization errors in all languages and improved localization quality"
    ]},
    {cat:"Others",items:[
      "Fixed unnatural-looking movement animation of a character on a fast-riding mount",
      "Fehlende Soundeffekte nach dem Kampf gegen Praevus, den Älteste behoben",
      "Soundeffekte von 'Ators Kugel' liefen weiter, obwohl der Orb bereits verschwunden war — behoben",
      "NPCs could not pass through open wooden gates — fixed"
    ]},
    {cat:"Known Issues (Stand 16.07.2026)",items:[
      "[AMD] Crash with driver version 26.6.2 or higher (incl. hotfix 26.6.3). Workaround: driver 26.6.1 or older, or 26.6.4 or newer",
      "[NVIDIA GTX 1060] 'FSR Upscaling' combined with 'Frame Generation' causes a white screen",
      "[FSR4] In rainy environments, the rain disappears or the image becomes blurry or distorted",
      "[PlayStation] Screen freezes when typing too fast on the virtual keyboard. Workaround: type slowly with pauses",
      "Graumähnen-Fraktionsquests lassen sich nicht fortsetzen, wenn man als Damiane oder Oongka spielt",
      "Stirbt Damiane unmittelbar nach 'Schildwurf', kann sie Schild und zugehörige Fähigkeiten nicht mehr nutzen — Workaround: Speicherstand neu laden"
    ]},
    {cat:"Quelle",items:[
      "Official Pearl Abyss patch notes 1.14.00 (Notice Board boardNo 108, release 16.07.2026 09:00 UTC) as well as the separate Cross-Save guide (boardNo 107, 16.07.2026 10:10 UTC) and the updated Known Issues page (boardNo 68, 16.07.2026 10:30 UTC). Verified against VULKK, GamesRadar+, RPG Site, Noisy Pixel and DSOGaming. The patch notes comprise 10 documented items: 1 new feature (Cross-Save) plus 9 fixes (Content 2, Combat/Action 2, Localization 1, Others 4). No balance changes, no new items, quests or areas."
    ]}
  ]},
  {ver:"1.13.01",date:"08.07.2026",size:"Hotfix (All Platforms): Steam (PC/Mac), PlayStation, Xbox, Epic Games Store & Mac App Store. Follow-up refinement of 1.13.00; no build number in the notes",features:[
    {cat:"Bugfixes",items:[
      "Fixed: occasional crash when riding a Bear",
      "Fixed: characters were sometimes rendered incorrectly on consoles and AMD-based systems (rendering)",
      "Fixed: Oongka did not follow Kliff in certain main quest cutscenes",
      "Behoben: Belohnungen für den Abschluss bestimmter Herausforderungen wurden nicht vergeben",
      "Behoben: die Hohenmark-Ruinen konnten nicht befreit werden",
      "Fixed: the fodder level supply did not decrease even though ranch livestock were eating nearby"
    ]},
    {cat:"Grafik & Performance",items:[
      "Improved: framerate drops in certain environments"
    ]},
    {cat:"Quelle",items:[
      "Offizielle Pearl-Abyss-Patchnotes 1.13.01 'Version 1.13.01 (All Platforms Hotfix)' (Notice-Board boardNo 106, Release 08.07.2026 05:51 UTC). Die Notes betreffen ausschließlich Bären-Reiten, Rendering, NPC-/Quest-Bugs (Oongka-Follow, Hoenmark-Ruinen, Challenge-Belohnungen, Ranch-Futterstand) und Performance — KEIN Bosskampf-Fix (ein kursierendes X-Gerücht dazu ist von den offiziellen Notes nicht gedeckt)."
    ]}
  ]},
  {ver:"1.13.00",date:"03.07.2026",size:"Major Update. Steam (PC/Mac), PlayStation, Xbox & Epic Games Store immediately (per the notes, Epic users may need to log in again); per captures of the page, the Mac App Store still showed \"in progress\" from 04 to 06.07.2026, and the page now lists it as \"available\". In the Mac App Store, version 1.0.28 (Abyss access for Oongka and Damiane) is recorded on 07.07.2026 per the version history. Console build 1,000,379 (per mp1st)",features:[
    {cat:"Neuer Content",items:[
      "Abyss endgame now also open to Oongka and Damiane",
      "Erinnerungsfragment-Fundorte von vier Rematch-Bossen wurden im Zuge der Abyss-Öffnung verlegt: Verdorbener Caliburn, Goyen, Draven, der Krähenbeschwörer und Uhrwerk-Weißhorn",
      "39 neue Ausrüstungsteile für Kliff/Oongka: 20 Boss-Ausrüstungsteile aus 5 Sets (Tarandus, der Aschene 5, Unyielding Hero 5, Knight of Carnage 5, Martial Monk 3, Grand General of Demeniss 2), dazu 16 weitere Rüstungsteile und 3 Kopfbedeckungen",
      "Oongka can now wear most Kliff outfits",
      "6 zusätzliche Kuku-Ausrüstungsteile (separat von den 39): Blitzresistente Kuku-Rüstung, Hitzeresistente Kuku-Rüstung, Kälteresistente Kuku-Rüstung, Kuku-Windtrittstiefel, Rishis Kuku-Stiefel, Marnis Kuku-Laserhelm. Welche Figuren sie jetzt tragen können, ist uneinheitlich überliefert: Die englischen Notes schreiben '[Kliff/Oongka] They can now equip Kuku equipment', die deutschen '[Damiane/Oongka] Kuku-Ausrüstungen können nun getragen werden' (beide Fassungen am 06.10.2026 gelesen, dieselbe Teileliste). Keine Quelle löst den Widerspruch auf; die Rüstungsseite nennt deshalb beide Fassungen",
      "8 new equipment pieces for Damiane per the notes' count; separately, the notes also state that Damiane can now wear boss equipment: 5 pieces Odeck's Protector/Guardian of Odeck, 3 pieces Dark Marksman, 1 piece Masked Liberator (total 9, a different count than the 8 pieces mentioned)",
      "Neues Item 'Amulett des Jägers': lässt ein Vogel-Pet Beute und Sammelobjekte passend zu seiner Spezialisierung apportieren",
      "Neue Herstellungsrezepte: 4 Teppich-Typen sowie die Plattenpanzer Lightning Bolt, Scorchflame und Frostcursed",
      "Neue Spezialangriffe für Gegner hinzugefügt: Flammenritter, Wyvernflammen, Wilder Reißer, Goldschuppenbanditen",
      "Alchemy Explosive Pack der Blut-Banditen verliert jetzt bei jeder Bombenbeschwörung Haltbarkeit"
    ]},
    {cat:"Charaktere & Skills",items:[
      "Uhrwerk-Adler und Phönix können jetzt das 'Amulett der Tapferkeit' ausrüsten (Historie siehe ältere Einträge: Freischaltung war in der revidierten 1.11.00-Notice vom 12.06. gestrichen worden, 1.10.01 hatte nur die Item-Beschreibung korrigiert)",
      "Damiane 'Schwert des Urteils': Speer-Können (Waffenmeisterschaft) freigeschaltet",
      "Damiane 'Himmlischer Ruf': Bewegungsablauf verbessert",
      "Damiane: Timing des element-imbued 'Schwert des Urteils' mit 'Erdhieb Abyss Gear' korrigiert",
      "Damiane 'Flammenfaust': Besen-Wechsel-Geschwindigkeit normalisiert (Fehler behoben)",
      "Oongka: Luftgriff mit dem Kuku-Raketenrucksack nutzbar, Zielerfassung im Flug korrigiert, Großhammer-Finisher-Treffgenauigkeit verbessert, durch Gegner blockiertes Charging behoben, Rätsel jetzt mit 'Streuschuss' lösbar",
      "Oongka: Beschreibungen bestimmter Großhammer-Fähigkeiten korrigiert, sodass sie dem tatsächlichen Verhalten entsprechen (offizielle Notes nennen die betroffenen Fähigkeiten nicht)",
      "Oongka: Beschreibung der Fähigkeit 'Ergreifen' an die ausgerüstete Waffe angepasst",
      "Muskets and pistols can now be used while sliding",
      "Konter-Haltung: konnte fälschlich mit ausgerüsteter Flagge genutzt werden — behoben (mit Flagge jetzt nicht mehr nutzbar)",
      "Macht des Axioms: Soft-Lock-On-Nutzung verbessert; Steuerungs-Blockade beim Beschwören von Schwarzstern während Macht des Axioms behoben (außer Bewegung/Sprung war keine Eingabe möglich)"
    ]},
    {cat:"Quality of Life",items:[
      "Beschworene Haustiere ruhen jetzt gemeinsam mit dem Charakter, wenn dieser sich in ein Bett legt",
      "Disguise outfits can now be dyed",
      "Most weapons and secondary weapons can now be dyed",
      "Collecting fireflies now yields up to 3 fireflies per node",
      "'Tor der Technologie' ist jetzt auch ohne ausgerüstetes Visione nutzbar"
    ]},
    {cat:"Steuerung & UI",items:[
      "New option 'Hide Minimap and Status' (Settings > Others > Gameplay): hides the minimap and status HUD",
      "Inventory now closes automatically after using an elixir",
      "Character switch UI for Oongka/Damiane improved",
      "Färbe-UI (Färbemittel) filtert nicht-färbbare Items aus",
      "Minimap now shows only the currently tracked quest",
      "Wyvern egg recovery hints restored; Trust notifications are displayed correctly",
      "Fixed the display of Liberation Gauge percentages; character controls are now disabled during loading screens"
    ]},
    {cat:"Grafik & Performance",items:[
      "PS5: occasional stuttering in certain cutscenes fixed",
      "General loading times optimized",
      "Crash when opening the map fixed",
      "Crash during a boss rematch fixed",
      "Error message added for failed engine options"
    ]},
    {cat:"Bugfixes",items:[
      "The official bugfix list includes over 60 individual fixes; here is a selection of the most important ones",
      "Rowboat sank in certain situations — fixed",
      "Wagen verschwand in der Quest 'Ein Sack Pfeffer' — behoben",
      "Moren disappeared during combat tracking — fixed",
      "Kriminalitäts-Bußgelder werden jetzt auch während der Wiedergabe von Erinnerungsfragment durchgesetzt",
      "Furniture buyback menu fixed",
      "Duane-Reittier-Reise in der Quest 'Geschick im Bogenschießen' wiederhergestellt",
      "Anomalie beim Anstieg des Beitrags behoben",
      "Jump Attack freeze fixed; slide attacks with certain equipment restored",
      "Wyvern flight animations improved; wyvern no longer gets stuck when it dies",
      "Monster-Spawns in der Herrscher-Einöde wiederhergestellt",
      "Knowledge-Eintrag 'Injured Ludvig' in 'Einarmiger Ludvig' umbenannt",
      "Wiesenammer: In-Game-Beschreibungstext aktualisiert (Wortlaut in den Notes nicht spezifiziert)",
      "Knowledge-Beschreibungen für Lachs und Quappe überarbeitet",
      "Fixed numerous clipping, silhouette, description and localization errors in all languages"
    ]},
    {cat:"Quelle",items:[
      "Offizielle Pearl-Abyss-Patchnotes 1.13.00 (Notice-Board boardNo 105, Release 03.07.2026 03:00 UTC). Verifiziert gegen VULKK, GamesRadar, GameWatcher und MP1st. Konsolen-Build 1.000.379 laut mp1st (Drittquelle, nicht in den offiziellen Notes). Teile-Zählung: 39 (Kliff/Oongka) + 8 (Damiane), die 6 Kuku-Teile separat; die von manchen Quellen genannte '47' ist schlicht 39+8. Die genauen neuen Erinnerungsfragment-Fundorte der vier Rematch-Bosse nennen die offiziellen Notes nicht."
    ]}
  ]},
  {ver:"1.12.02",date:"24.06.2026",size:"Hotfix (All Platforms); Steam (PC/Mac), PlayStation & Xbox immediately, Epic Games Store & Mac App Store to follow later. Page status as of 01.10.2026: Mac App Store <em>Patch now available</em>, Epic Games Store still <em>in preparation</em>.",features:[
    {cat:"Bugfixes",items:[
      "Fixed: crash at 1080p (FHD) with AMD Radeon RX 5000 Series graphics cards",
      "Fixed: crash when using Photo Mode after disabling HDR",
      "Fixed: certain sea areas were incorrectly classified as 'No Fishing Zones' (areas where fishing is prohibited)"
    ]},
    {cat:"Quelle",items:[
      "Official Pearl Abyss Notice Board boardNo 102 (Patch Notes 1.12.02, All Platforms Hotfix, 24.06.2026 01:15 UTC). Console build 1.000.358 per third-party source mp1st."
    ]}
  ]},
  {ver:"1.12.01",date:"20.06.2026",size:"Hotfix (All Platforms); Steam (PC/Mac), PlayStation & Xbox immediately, Epic Games Store & Mac App Store to follow later. Page status as of 01.10.2026: Mac App Store <em>Patch now available</em>, Epic Games Store still <em>in preparation</em> (capture from 22.06.2026: both still <em>in preparation</em>).",features:[
    {cat:"Bugfixes",items:[
      "Fixed: house items placed outdoors disappeared in certain situations",
      "Fixed: climbing onto moving objects was not possible in certain situations",
      "Fixed: unnatural lighting on glass materials",
      "Behoben: schwebendes Terrain auf dem Weg zum Sanktum des Glaubens neu positioniert",
      "Fixed: pet 'Skunky' disappeared after being put down in camp"
    ]},
    {cat:"Quelle",items:[
      "Official Pearl Abyss Notice Board boardNo 101 (Patch Notes 1.12.01, All Platforms Hotfix, 20.06.2026 02:00 UTC). Console build 1.000.354 per third-party source mp1st (not in the official notes)."
    ]}
  ]},
  {ver:"1.12.00",date:"19.06.2026",size:"Steam (PC/Mac), PlayStation & Xbox; Epic Games Store & Mac App Store to follow later. Released on 19.06.2026 at 06:00 UTC (boardNo 100). The page still lists Epic Games Store and Mac App Store as <em>in preparation</em> (five captures from 19.06. to 26.07.2026 and status as of 01.10.2026).",features:[
    {cat:"Neuer Content",items:[
      "New feature: The outdoor area around your own house can now be decorated ('Decorate the area outside your house')",
      "Zwei neue Herstellungswerkbänke hinzugefügt: Werkbank (Graumähnen-Camp, Scheitheim-Sägewerk) und Webstuhl (Hernand Schneiderei); an ihnen werden die neuen Hausgegenstände gefertigt",
      "Werkbank-Funktion laut Community-Guides (steht NICHT in den offiziellen Notes): Werkbank für Holzmöbel, Webstuhl für Stoffwaren wie Banner und Teppiche",
      "58 neue Hausgegenstände hinzugefügt. Aufschlüsselung: Facilities (4 Tools, 10 Sotdaes, 7 Fountains, 6 Wells), Lights (8 Kohlebecken, 6 Streetlights), Decorations/Haustiermöbel (4 Carpets, 6 Hanging Planters, 4 Automata Spielzeug, 1 Musikbox, 2 Haustiermöbel)",
      "Gegenstände und ihre Herstellungsanleitungen erhältlich über Shops, Claw Machines (Greifautomaten), die Flower-Basket-Herstellungsmission, die Glückskiste und die Orb-Roll-Challenge",
      "'Glückskiste' zum Mysterious Shop hinzugefügt: 100 Silber, maximal 3 Stück pro Restock",
      "51 neue Wissens-Einträge (Knowledge) der Kategorie 'Sammelgegenstände - Contract' hinzugefügt",
      "Zuvor nicht erhältliche Knowledge-Einträge wieder verfügbar: Explodierende Bismutspinne, Krug-Steinrückenkrebs, Skull Knight Followers, Jarad, Dunkelverschworener Gespenstersoldat, Riesiges Steinhauer-Warzenschwein"
    ]},
    {cat:"Charaktere & Skills",items:[
      "Damiane and Oongka can now equip Visiones and read memories",
      "Damiane und Oongka können jetzt Schwarzstern als Reittier nutzen",
      "All characters: chain attacks added during sliding for every weapon type",
      "Neue Kliff-Kopfausrüstung: Plattenhelm des schweigenden Eroberers, Helm des beharrlichen Wächters, Helm des Wächters der Wildnis, Helm des Wächters des Vertrauens, Stahlschlund-Plattenhelm",
      "Neues Kliff-Rüstungsset: Leichte Rüstung der Graumähnen",
      "Neue Damiane-Handschuhe: Stoffhandschuhe der Ehrengraumähnen",
      "Neues Accessoire für alle Charaktere: Graumähnen-Siegel",
      "'Kraftfaust: Sprung' kann jetzt in Safe Zones genutzt werden",
      "'Schleier des Windes' kann jetzt im Flug platziert werden und wird auch von Oongka/Damiane erlernt",
      "Spear-'Schneller Tausch'-Fähigkeit verbessert",
      "Damiane: own sitting animation added; range of the unarmed 'Whirl Kick' adjusted",
      "Königin der Bismut-Erzrückenkrebse: neues Angriffsmuster hinzugefügt"
    ]},
    {cat:"Quality of Life",items:[
      "When retrying a boss fight, the settings from the previous attempt are kept (Knowledge, weapons, element, Quick Slot/Instant items)",
      "Rematches are now also available at Strongholds under reconstruction",
      "Logging verbessert: Hochwertiges Holz droppt jetzt bei aktivem 'Logging Quality Up Lv 2'",
      "Kuku-Lebensmittellager und Verbessertes Kuku-Lebensmittellager können jetzt verkauft werden",
      "Foul-Bedingungen bestimmter Fähigkeiten in All-Out Duels angepasst",
      "'Haustiere - Schneiderei' in 'Pet Shop' umbenannt"
    ]},
    {cat:"Steuerung & UI",items:[
      "While an interaction prompt is displayed during aiming, other inputs are now blocked",
      "Control customizing: fixed a bug where the interaction function was triggered incorrectly when a disabled button and the interaction button were mapped to the same input",
      "Tastenhinweis (Key Guide) für 'Explosiver Ausweichschuss' hinzugefügt",
      "Sammelgegenstände-Lager: besessene und nicht besessene Items werden jetzt per Slot-Schattierung unterschieden",
      "Settings menu: jumping directly to the top/bottom of the menu is possible",
      "On first launch, a prompt for setting the minimum font size is now displayed"
    ]},
    {cat:"Grafik & Performance",items:[
      "Character loading screen is now also shown when loading as Oongka or Damiane; loading optimized (slightly shorter loading time)",
      "Improved Wyvern dive animation",
      "Fixed performance drop when riding certain mounts",
      "Fixed frame drops when rotating the camera in certain locations",
      "Reduced excessive visual effects on certain furniture"
    ]},
    {cat:"Bugfixes",items:[
      "Eggs no longer disappear when hatching if the maximum pet capacity is reached",
      "Duplikation von Kukuvogelei / Wyvernei in den Recoverable Items beim Ausbrüten behoben",
      "Investment strategy no longer changes after saving/loading",
      "Mounts can no longer attack allies while the player is wearing a mask",
      "Absturz beim Waffenwechsel unmittelbar nach 'Phantomschlag' behoben",
      "Fixed socket creation for certain equipment",
      "Memories can no longer be read on moving objects; Memory reading locations placed more naturally",
      "Waffen werden in der Nähe der Schmiede nicht mehr automatisch weggesteckt bzw. lassen sich wieder ziehen",
      "Camera angle no longer shifts when entering Housing mode",
      "Items can no longer be placed outside the Housing area",
      "Mac: fixed placing house items with keyboard/mouse; furniture is no longer picked up in a non-placeable state",
      "Fusion Reactor Core des Sanktums der Reue respawnt nach Abschluss nicht mehr",
      "Wissens-Erwerb nach Besiegen der Hexen-Erd Explosive Spinne korrigiert",
      "Haustiere werden während bestimmter Quests/Minispiele nicht mehr entbeschworen",
      "Schwarzstern und Wyverns landen jetzt wieder am Boden",
      "Automatischer Erwerb von Bauholz korrigiert",
      "Absturz beim Öffnen des Färbe-/Färbemittel-Menüs mit bestimmter Ausrüstung behoben; Vorschau-Item-Größe im Dyehouse korrigiert",
      "Quest 'Repair the water tower': water tower repair is now kept after saving/loading",
      "Transit Station verschwindet nicht mehr, wenn der Eisenkrabbler hindurchfährt",
      "'The Singing Catfish' no longer occasionally sinks underwater when attacked",
      "Crime sound effects now also play correctly without witnesses present",
      "NPC follow behavior restored during required quests; tool removal disabled during NPC conversations",
      "Wagon-Herstellungsmission kann nicht mehr mehrfach ausgeführt werden",
      "Sehr große Fische (u.a. Gestreifter Marlin) werden nicht mehr in Fischreusen (Fish Traps) gefangen",
      "'Lightning Kick' can no longer be used in Safe Zones",
      "Equipped tool no longer switches to another weapon when used",
      "Restored Shotgun fire control while driving a Wagon",
      "Schildwurf: Schild kehrt bei Nutzung von 'Himmels-Speer' wieder korrekt zurück",
      "Wagons can free themselves from terrain/objects they are stuck in without being destroyed",
      "Fixed resource amount discrepancy in Camp Funds donations",
      "Fixed outfit display in certain situations (e.g. when riding a Bear)",
      "Enemy icons are displayed correctly on the minimap again",
      "Verbesserung des Einhandschwerts schließt die Herstellungs-Challenge ('Artisan's Touch') nicht mehr fälschlich ab",
      "Fixed reward payout of the quest 'Followers from Frost'",
      "Fixed progression blocker in St. Halssius's House of Healing",
      "Quest guide text is displayed correctly again in certain situations",
      "Tracking markers on the world map/minimap no longer incorrectly switch to the Bounty Hunt icon; inaccessible shop icon removed from the world map",
      "Fixed update of the Stronghold rebuild timer in the detail view",
      "'Baumhonig' wird jetzt in den Kochmethoden honigbasierter Rezepte angezeigt",
      "Autosave notice no longer appears in inaccessible areas",
      "Damiane/Oongka: Fixed crash after Camp expansion",
      "Damiane/Oongka: incorrect leaf effects are no longer displayed",
      "Damiane/Oongka: Mehrfachfeuer von 'Fokus: Präzisionsschuss' in der Luft korrigiert",
      "Oongka: 'Streuschuss' feuert außerhalb des Kampfes in die anvisierte Richtung",
      "Oongka: Greifen während des Springens mit dem Kuku-Raketenrucksack funktioniert wieder",
      "Oongka: 'Charge' deals consecutive damage with all weapons",
      "Oongka: Fixed fall damage timing of 'Spinning Strike' from a height"
    ]},
    {cat:"Sonstiges",items:[
      "Verified against the official Pearl Abyss patch notes 1.12.00 (Notice boardNo 100) as well as VULKK, GameWatcher and DSOGaming. All points officially confirmed; the only exception is the community claim about the workbench function, marked as such",
      "Fixed various localization errors and improved localization quality in all languages"
    ]}
  ]},
  {ver:"1.11.00",date:"12.06.2026",size:"Konsolen-Build 1.000.341 (laut MP1st, nicht offiziell dokumentiert). Veröffentlicht am 12.06.2026 um 03:00 UTC (boardNo 99); der Titel trägt den Zusatz „Revised: 2026/06/12“ (Uhrzeit nicht genannt). Die englische Seite führt alle sechs Plattformen mit <em>Patch available now</em>, die deutsche nennt Xbox weiter <em>Patch wird derzeit vorbereitet</em> (Stand 01.10.2026).",features:[
    {cat:"Neuer Content",items:[
      "4 neue Pet-Herausforderungen schalten zusätzliche Pet-Slots frei: maximal 100 registrierbare Haustiere (Summon-Limit im Camp bleibt bei 50)",
      "Bestehende Pet-Herausforderungen um Belohnungs-Items ergänzt — wer sie bereits abgeschlossen hat, erhält die Belohnungen rückwirkend",
      "Baby Wyverns now have their own map icon",
      "Lost rare equipment can be recovered: Shopkeepers collect lost Rare Equipment (from chests, quests, etc.) and offer it for buyback for 7 days, at a higher price than the original value",
      "'Blumenkorb' neu im Sortiment des Hernand Gemischtwarenladens",
      "Neues Buch 'Ranged Weapons of the World - Bows, Vol. I' im Hernand Ausrüstungsladen",
      "Knowledge entry 'Irkyn' obtainable after completing the Kiln Repair quest"
    ]},
    {cat:"Charaktere & Skills",items:[
      "Damiane und Oongka können jetzt 'Mining Drill' und 'Kettensäge' ausrüsten",
      "Damiane/Oongka: Geist-Recovery-Steigerung beim Leveln von 'Fokus' griff nicht korrekt — behoben",
      "'Explosiver Ausweichschuss' und 'Wille des Windes' verbessert — Special Arrows lösen zuverlässiger aus",
      "Wyvern lässt sich per 'Macht des Axioms' jetzt direkt besteigen (ohne 'Klammern')",
      "Adjusted attack patterns of Golem monsters",
      "Oongka: Kanonenkugel-Verbrauch von 'Streuschuss' beim Wall-Cling korrigiert; Drill-Bonus-Yield beim Wall-Cling gefixt",
      "Ausdauer-Verbrauch des Wyvern-Bodenangriffs reduziert"
    ]},
    {cat:"Quality of Life",items:[
      "Controller: Buttons für Inventory, Map, Fähigkeiten, Tagebuch und Photo Mode frei belegbar",
      "Flipper-Minispiel entschärft: trägerer Ball, weniger Durch-Wand-Glitches, angepasste Pin-Positionen und Portal-Abschüsse, kein Festhängen mehr im oberen linken Bereich",
      "Pet names are now kept on growth",
      "Hard Difficulty: removed double food consumption",
      "Photo Mode: restored option to disable 'Depth of Field'",
      "Mounts are no longer summoned in danger zones",
      "Foul-Erkennung im 'Duel'-Minispiel verbessert (deutsche Notes: im Duell-Minispiel „teilweise“ verbessert). Gemeint sind die Duell-Minispiele (Boxen, Waffenduell, Freikampf), nicht das Kartenspiel Duo — die Notes zu 1.12.00 sprechen von Fouls in All-Out Duels",
      "Animal images, Knowledge entries and guides revised"
    ]},
    {cat:"Bugfixes",items:[
      "'Amulett der Begleitung' war in bestimmten Situationen nicht nutzbar — behoben",
      "Angekündigt, aber in den offiziellen Notes am Revisionstag (12.06.) wieder gestrichen: 'Uhrwerk-Adler und Phönix können das Amulett der Tapferkeit ausrüsten' — in der revidierten Notice (Pearl Abyss boardNo 99, 'Revised: 2026/06/12') als '(Removed: 2026/06/12)' markiert; laut VULKK (Community-Beleg, nicht offiziell) verhinderte ein Bug das Anlegen. Der in 1.10.00 als 'Termin für eine Freischaltung offen' notierte Punkt bleibt damit weiterhin offen",
      "Wyvern summoning in the non-rideable state corrected",
      "Auto-remount after dismounting a Wyvern in mid-air fixed",
      "'Kukuvogel'-Eier und Wyvern-Eier sind nicht mehr stapelbar",
      "Housing Mode: items stayed movement-locked after being removed — fixed",
      "Viehhändler: Tiernamen zeigten '???' — behoben",
      "Experience UI did not appear after feeding a pet — fixed",
      "Wasser-Eintauch-Probleme bei Schwarzstern und Wyvern behoben",
      "Various localization errors in all languages corrected"
    ]}
  ]},
  {ver:"1.10.01",date:"06.06.2026",size:"Hotfix, all platforms. Released on 06.06.2026 at 00:05 UTC (boardNo 97). The page lists seven platforms (including Xbox on PC): Mac App Store <em>in preparation</em>, all others <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Bugfixes",items:[
      "Crash beim Teleport zum Abyss-Nexus behoben",
      "Crash beim Schlüpfen eines Eis an Wyverns Wiege behoben",
      "Player movement was blocked by small animals — fixed",
      "Certain animals no longer spawned — fixed",
      "Mission Dispatch: filter reset when opening — fixed",
      "Korean system message during Wyvern flight in non-Korean language versions corrected",
      "Amulett der Tapferkeit: Item-Beschreibung korrigiert — sie behauptete fälschlich, das Sigil sei auch von Uhrwerk-Adler und Phönix tragbar (Anlegen bleibt auf Hunde und Baby-Wyverns beschränkt)"
    ]}
  ]},
  {ver:"1.10.00",date:"05.06.2026",size:"Console build 1.000.327 (per MP1st, not officially documented). Released on 05.06.2026 at 03:30 UTC (boardNo 96). The page lists Steam (PC), Steam (Mac), PlayStation, Xbox and Epic Games Store as <em>Patch now available</em>, and the Mac App Store as <em>in preparation</em> (as of 01.10.2026).",features:[
    {cat:"Neuer Content",items:[
      "Re-Blockade revised: new phases 'Battle' and 'Reconstruct' added before and after blockades",
      "Large fortresses: players can request 'Protection' via the Contribution Assessor",
      "Festungs-Befreiung belohnt jetzt mit Beitrag, Proviant, Handelsgütern und weiteren Items",
      "Neues Minispiel 'Flipper' am Inn nahe dem Delesyian Institute",
      "Neuer 'Tauschbüro für Marni-Münzen': am Flipper-Automaten erhaltene Token gegen Items tauschbar (u.a. Material Glückskiste, Abyss-Artefakt, 2 Arten Artefakt-Chests, ein Helm, 13 Arten Möbel, 3 Gear-Herstellungsrezepte)",
      "Neues Minispiel 'Kugelband' am Großen Tor von Urd'avah (Items u.a. Material Glückskiste, Abyss-Artefakt, 2 Arten Artefakt-Chests, goldener Apfel, 3 Teppiche, 3 Lichter)",
      "New mount 'Wyvern'",
      "Neues Pet 'Kuku-Küken'",
      "Kukuvogel Küken und Baby-Wyverns wachsen durchs Füttern und sind ab einem bestimmten Wachstumsgrad als Spezial-Mounts registrierbar",
      "Neue Mount-Ausrüstung 'Wyvern Sattel'",
      "New pet equipment 'Small Kuku Bird Eggshell' and 'Small Wyvern Aviator Hat'",
      "New decoration category 'Carpet' for house decoration",
      "Carpets added to the stock of some Dyehouses",
      "Katzenturm zum Fellrich-Bauernhof in den Azerian-Ländereien hinzugefügt"
    ]},
    {cat:"Quality of Life",items:[
      "Locked items: Abyss Gear can now be removed from them",
      "Große Erntesense (Landwirtschaftliche Sense) liefert jetzt auch sammelbare Items",
      "Element slot or arrow/bullet/cannonball slot switch in boss fights is now kept after death and retry",
      "Arrows: when the refill is used up, normal arrows are used first",
      "Amulett der Tapferkeit jetzt auf Hunde und Baby-Wyverns anlegbar (Uhrwerk-Adler und Phönix können es weiterhin nicht tragen — 1.10.01 hat lediglich die irreführende Item-Beschreibung korrigiert)",
      "Map added to the Constellation research journal — constellation locations can be found through it",
      "Feeding animation improved when holding certain wild animals",
      "Trageposen einiger Haustiere geändert",
      "Animations for putting live fish into and taking them out of the inventory",
      "Freilass-Funktion: auch beschworene Haustiere können freigelassen werden",
      "Movement/posture animations improved (more natural look of outfits and characters)"
    ]},
    {cat:"Charaktere & Skills",items:[
      "Neuer Bodenangriff-Fähigkeit für Schwarzstern",
      "[Damiane] Schaden der unbewaffneten Fähigkeiten angepasst (Balance — Patch-Notes nennen keine Zahlenwerte)",
      "[Damiane] Turn/roll animation added while carrying a musket",
      "[Oongka] Effekt der Fähigkeit 'Verwüstung' verbessert"
    ]},
    {cat:"Steuerung & UI",items:[
      "[Controller] Basic interaction (Y/Triangle) is no longer a long press in the 'Default' preset",
      "[Controller] Macht des Axioms: Buttons jetzt frei anpassbar",
      "[Keyboard/Mouse] Save error with secondary key bindings fixed",
      "[Keyboard/Mouse] Archery/shooting competitions: character goes into aiming mode immediately",
      "Mission Dispatch menu: category tabs changed from region-based to mission-based",
      "Tagebuch > Knowledge > Sammelobjekte: Wissen zu 'Dye Colors' und 'Small Tools' ergänzt",
      "Neue Wachstums-UI im Inventar — Wachstumsstufen von Haustieren und Pferden prüfbar",
      "Photo Mode UI improved",
      "Name des Beitrags-Shops und seines Managers geändert",
      "Fix: missing key guide info at the bottom right in certain situations",
      "Fix: overlapping text UI when buying the Writ of Absolution on 5K monitors"
    ]},
    {cat:"Grafik & Performance",items:[
      "Fix: Power Core temporarily did not work after switching to the 'Fleet of Archives' Abyss",
      "Fix: barrier in the 'Fleet of Archives' Abyss was deactivated when approaching it",
      "Fix: rain appeared indoors",
      "Fix: unstable rendering on wet (rain) terrain in certain areas",
      "Rain effect improved — wet ground is displayed more clearly",
      "Mitigated: brief flash of the previous equipment look when switching",
      "Fix: certain objects sank abnormally into the terrain",
      "Fix: unnatural effects when colliding with certain furniture",
      "Fix: certain tattoo patterns were displayed incorrectly",
      "Look of some outfits and characters made more natural",
      "Circus sign lights now also glow from a distance"
    ]},
    {cat:"Fixes",items:[
      "Rematch: progress no longer reverted to an earlier state after a victory",
      "Some bosses damaged themselves when attacking — fixed",
      "Abbrechende Angriffs-Animationen bei Macht des Axioms / Kraftfaust auf einem Mount — behoben",
      "Double jump triggered despite a single Vault input — fixed",
      "Vault could not be used as a counter — fixed",
      "Falsche Angriffskraft-Berechnung bei Kliffs 'Phantomschlag' und Damianes 'Vergeltung' — behoben",
      "Kraftübertragung funktionierte in der Quest 'Jijeong-Tempel im Chaos' (Mission 'Repair the second pensive statue') nicht korrekt — behoben",
      "Homing-Fähigkeiten/-Items visieren keine unbeabsichtigten Objekte mehr an",
      "Pet made picked-up items disappear when the inventory was full — fixed",
      "Doppelte Legendäre Fische im Teich nach erneutem Laden — behoben",
      "Legendäre Fische können nicht mehr aus Quick-Slots genutzt werden",
      "Knowledge could not be obtained in certain situations — fixed",
      "Map could not be closed in certain situations — fixed",
      "Crashes in the dye menu in certain situations — fixed",
      "Wagons drive more smoothly in some regions (terrain/object placement in passages improved)",
      "Mounted characters were not controllable in certain situations — fixed",
      "Horses in the stable could not be switched in some save files — fixed",
      "Beitrags-UI erschien beim erneuten Betreten des Spiels — behoben",
      "Dauerhaft bestehender Effekt von Kraftfaust: Fokus — behoben",
      "Dismissing Comrades while mounted also dismissed the horse — fixed",
      "Bounty quests did not progress correctly in certain situations — fixed",
      "Überlappende Dialoge im Kampf gegen Welsmensch — behoben",
      "Vogel-Haustiere hoben manchmal Gimmick-Elemente an — behoben",
      "Ausweichen während 'Examine' in der Fraktions-Quest 'Banditen, die auf Wölfen reiten' nicht möglich — behoben",
      "Missing NPCs in the quest 'Swift Delivery, Safe Borders' — fixed",
      "Quest 'Ernte der Gier': verschwindender Wagen beim Wiederholen — behoben",
      "Kliff could not be summoned again as a companion after dying — fixed",
      "Kamera folgte dem fokussierten Ziel im Fokus-Modus nicht — behoben",
      "Abnormal display of Knowledge notifications — fixed",
      "Two alchemy materials were consumed simultaneously on Hard difficulty — fixed",
      "[Damiane] Abnormal Greatsword appearance after giving up during a Rematch — fixed",
      "[Damiane] Abnormal bestehende Schild-Optik nach Schildwurf — behoben",
      "Various localization errors fixed, localization quality improved in all languages"
    ]},
    {cat:"Sonstiges",items:[
      "Bekanntes Problem: Phönix und Uhrwerk-Adler können das 'Amulett der Tapferkeit' nicht anlegen — Termin für eine Freischaltung offen (1.10.01 hat nur die Item-Beschreibung korrigiert)"
    ]}
  ]},
  {ver:"1.09.00",date:"29.05.2026",size:"Published on 29.05.2026 at 06:20 UTC (boardNo 94). The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Neuer Content",items:[
      "Controller remapping: freely assignable button mapping for controllers",
      "~30 weitere Kleintier-Arten als Haustiere registrierbar (zusätzlich zu Patch 1.08)",
      "Neue Fähigkeiten für Oongka und Damiane — Eingabe identisch zu Kliffs 'Sturmhieb' (schwerer Angriff aus Licht reflektieren)",
      "Neue Animationen für das Aufheben und Absetzen bestimmter Haustiere"
    ]},
    {cat:"Quality of Life",items:[
      "Farming: seeds can now be placed on quick slots and used from there",
      "Dispatch-UI: Kameraden mit den für die Mission benötigten Fähigkeiten werden zuoberst angezeigt",
      "'Repeating Mission' appears in the UI when a mission is run repeatedly",
      "Keyboard/mouse: cursor now disappears when viewing documents",
      "Certain 2D assets replaced (better alignment with the art direction)"
    ]},
    {cat:"Charaktere & Skills",items:[
      "Oongka: Stagger-Aufbau von 'Zorn der Bestie' angepasst (Balance — Patch-Notes nennen keine Schadenswerte)",
      "Kliff-Fix: 'Evasive Kick' verbrauchte unbewaffnet keinen Geist",
      "Kliff-Fix: 'Sturmhieb' war auch bei unzureichendem Geist nutzbar"
    ]},
    {cat:"Fixes — Content",items:[
      "Checking colors when dyeing/customizing was harder depending on the light source",
      "Legendary fish could be donated",
      "Manche Herausforderungen wurden trotz erhaltenem Wissen nicht abgeschlossen",
      "'Pond Management' could not be entered in certain situations",
      "Steuerung blockierte beim Tod im Teich-Management-Menü unter Schaden",
      "Bears tried to eat fish lying on the ground but failed"
    ]},
    {cat:"Fixes — Steuerung & UI",items:[
      "Photo Mode was triggered while viewing items",
      "Werkzeug-Nutzung: 'Magische Sense' bei vollem Inventar, 'Scythe' in sicheren Zonen, 'Bergbau-Knöchelbohrer' an der Wand jeweils blockiert — behoben",
      "Comrade count was displayed as 0 in the camp resources UI",
      "QTE input icon was missing with customized input options",
      "UI freeze when re-entering after an error-caused return to the title screen",
      "'Clean' was also displayed for fish that cannot be gutted",
      "Equipment unintentionally switched to a different weapon when attacking with certain equipped tools"
    ]},
    {cat:"Fixes — Grafik & Performance",items:[
      "PC: shadows of distant objects rendered incorrectly with 'Raytraced Sun/Moon Light Shadows'",
      "Mac: 'Raytraced Sun/Moon Light Shadows' was not applied",
      "Equipment appeared transparent when switching the drawn tool",
      "Damiane: Effekt-Stacking an Sanktum-Cores (Elementangriffe) → Performance-Einbruch behoben",
      "Crash beim Wechsel zum 'Ast' Herstellungsreiter behoben",
      "Various animation fixes (landing, dodging while falling, putting down a corpse while swimming)"
    ]},
    {cat:"Sonstiges",items:[
      "Audio played while viewing documents (books, wanted posters) with English voice output",
      "Sound effects were missing when cooking with special cooking tool",
      "Localization: translation corrections and improvements",
      "Available: Steam (PC/Mac), PlayStation, Xbox, Epic Games Store — Mac App Store to follow later"
    ]}
  ]},
  {ver:"1.08.00",date:"22.05.2026",size:"Published on 22.05.2026 at 08:05 UTC (boardNo 93); one item about the raytraced shadows of sun and moon carries the note \"Edited: 2026/05/22\". The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Neuer Content",items:[
      "Tools slot: dedicated equipment slot for tools (wood axe, hammer, shovel, broom, scythe, pickaxe, drill/chainsaw, fan), separate from secondary weapons. Masks & Circlets moved to the Armor tab",
      "Fish Pond: Teich beim Heulenden Hügel + Pailune-Camp anlegbar (Completion-Mission, ~2 Ingame-Tage). Fische vermehren sich bei gleicher Art; Legendary-Fische bleiben permanent, nicht verkauf-/wegwerfbar",
      "20 neue Kleintier-Arten als Haustiere + Wyvernjunges (Ei in Südwest-Delesyia, schlüpft am nahen Nest)"
    ]},
    {cat:"Mounts",items:[
      "Wild Wyverns can be ridden temporarily as a mount after Subduing",
      "Wyvernjunges: Mount-Funktion später geplant"
    ]},
    {cat:"Charaktere & Skills",items:[
      "Kliff can now use muskets and shotguns",
      "Damiane & Oongka: neue Fähigkeit äquivalent zum Himmelstritt der Krähe",
      "Endlose Pfeile Abyss Gear wirkt jetzt auch mit Kugeln und Kanonenkugeln",
      "Gefesselte Gesetzlose beim Transport zum Schweigen bringen"
    ]},
    {cat:"Crafting",items:[
      "Instant Refinement without material selection",
      "Superior Branches via Spezial-Tree-Branch-Blaupause; Tree Branches → Rough Tree Branches (stackbar)",
      "Neue Missionen: Massenherstellung von Gemälden / Herstellung von hochwertigen Gemälden",
      "Logging-/Quarry-Missionen belohnen jetzt Bauholz & Stones; Fischfallen funktional"
    ]},
    {cat:"Steuerung",items:[
      "Secondary keybinds for all inputs (mouse & keyboard)",
      "Photo Mode shortcut (default P)",
      "Schwarzstern: Kamera-Verbesserungen + Licht reflektieren jetzt beim Reiten nutzbar",
      "Pet interaction requires aiming at the pet first"
    ]},
    {cat:"UI",items:[
      "Separate map markers for land vs. Abyss locations + minimap tracking",
      "Weapon type filter in the skill menu (search)",
      "Green checkmarks for completed Knowledge categories"
    ]},
    {cat:"Grafik & Performance",items:[
      "Raytraced Sun/Moon Light Shadows (PC, Settings > Graphics)",
      "Reduced GPU load in 4K+ environments",
      "Fixes for DLSS Frame Generation & Intel XeSS; Metal4 default from macOS 26.5+",
      "Fixed vegetation flickering and glass material smearing"
    ]},
    {cat:"Fixes",items:[
      "Fixed wagon switching at the Wagonmaster",
      "Doors can be opened again after mission reset",
      "Various character-specific animation, position and visual fixes; NPC respawn improved"
    ]}
  ]},
  {ver:"1.07.00",date:"15.05.2026",size:"381 MB (Steam/PC, per VULKK; 3DNews states 380 MB; not official) · Console build 1.000.283 (per MP1st, not officially documented). Published on 15.05.2026 at 04:11 UTC (boardNo 92). The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Bosse",items:[
      "5 weitere Rematch-Bosse via Laterne: Muskan (Bonepit), Verdorbener Caliburn (Festung Muskete), Goyen (Spitze der Sonne), Draven, der Krähenbeschwörer (Kirche von West-Demeniss), Uhrwerk-Weißhorn (Tor der Technologie)",
      "Abyss bosses are now rematched at land locations"
    ]},
    {cat:"Damiane",items:[
      "Komplettes Fäuste-Skill-Set (eigener Combat-Mode im Skill-Menü)",
      "Movement animations improved"
    ]},
    {cat:"Skills",items:[
      "Sprungstoß für Damiane + Oongka (Luft-Mobility wie Kliff)",
      "Oongka Explosionsschlag hat jetzt Charge-Phase",
      "Oongka Dual-Wield → Stab chain smoother",
      "Kliff Sturmhieb auch unbewaffnet"
    ]},
    {cat:"Mounts",items:[
      "More Wolf and Bear types can be registered as mounts",
      "Reins for more mounts"
    ]},
    {cat:"Fixes",items:[
      "Fixed AMD GPU driver 26.5.1 crash (PC stability)"
    ]}
  ]},
  {ver:"1.06.01",date:"12.05.2026",size:"Hotfix. Released on 12.05.2026 at 08:04 UTC (boardNo 91). The page lists Steam (PC), Steam (Mac), PlayStation, Xbox, and Epic Games Store as <em>Patch now available</em>, and the Mac App Store as <em>in preparation</em> (as of 01.10.2026).",features:[
    {cat:"Bugfixes",items:[
      "Progression-Blocker im Tür der Rache Abyss behoben (Weiterspielen war dort nicht möglich)",
      "Bekanntes Problem dokumentiert: Elegante karmesinrote Lederrüstung fehlerhaft (offizieller Hinweis in den Notes)"
    ]}
  ]},
  {ver:"1.06.00",date:"11.05.2026",size:"Released on 11.05.2026 at 04:48 UTC (boardNo 90); the title carries the suffix \"Revised: 2026/05/11\", and three items (two on outfits and cloak, one on repeatable missions) are marked \"Added: 2026/05/11\". The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) as <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Mounts",items:[
      "Tiger Mount — Peninsula South Crimson Desert, Unnamed Lake bei Wachturm der Forschungsgruppe am Hof des Riesen",
      "Wild taming: feed meat → 100% Trust → Take In",
      "Achtung: Legendary Weißer Tiger führt Gruppe — bei dessen Tod ggf. kein Respawn"
    ]},
    {cat:"Skills",items:[
      "Kliff Licht reflektieren auch ohne Waffe ausführbar",
      "Oongka komplettes Bloße Hände/Fäuste-Skillset"
    ]},
    {cat:"Crafting",items:[
      "Smithy Extraction: 100% Artefakte/Aeserions Schuppe zurück, ~70% Erz/Blutgestein",
      "Refinement level is reset to base, item is kept"
    ]},
    {cat:"Minigames",items:[
      "Die Lachende Marionette (Greifautomat, Bezahlung mit Silber) — 12 Beleuchtungsitems, 1 Stuhl, Spezial-Kopfbedeckung, Abyss-Artefakte, Blaupausen für Abyss-Teile (einen Preis pro Versuch nennen die Notes nicht)"
    ]},
    {cat:"UI",items:[
      "Display Sheath toggle (sword sheath on/off)",
      "Night Tone Mode (graphics option, mutes colors + brightens shadows)"
    ]},
    {cat:"Nachträge der Revision (11.05.2026)",items:[
      "Kliff kann einige Outfits von Oongka tragen; der 'Graumähnen-Stoffumhang' ist jetzt auch für Oongka verfügbar",
      "Dispatch, exploration, and excavation missions at Strongholds as well as support missions of the dye works can be run repeatedly"
    ]}
  ]},
  {ver:"1.05.01",date:"03.05.2026",size:"Hotfix, all platforms. Released on 03.05.2026 at 04:40 UTC (boardNo 89). The page lists seven platforms (Steam PC, Steam Mac, PlayStation, Xbox, Xbox on PC, Epic Games Store, Mac App Store) as <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Bugfixes",items:[
      "Laufende Dispatch-Missionen wurden unter bestimmten Umständen abgebrochen — behoben (verbrauchte Ressourcen/Beitrag sollten mit dem Folgepatch erstattet werden)",
      "Haustiere konnten unter bestimmten Bedingungen nicht beschworen werden — behoben"
    ]}
  ]},
  {ver:"1.05.00",date:"02.05.2026",size:"Released on 02.05.2026 at 01:30 UTC (boardNo 88); the title carries the suffix \"Revised: 2026/05/02\", and the Re-Block preset is marked \"Edited: 2026/05/02\". The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) as <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Bosse",items:[
      "Boss-Rematch via Laterne + Erinnerungsfragment am Kampfort",
      "Reminisce and Resonate modes",
      "69 bosses starting roster for rematch"
    ]},
    {cat:"Forts",items:[
      "Re-blockade for 23 forts with 3 frequency modes (Stable / Conflict / War)"
    ]}
  ]},
  {ver:"1.04.02",date:"24.04.2026",size:"Hotfix for all platforms, release 24.04.2026 00:00 UTC (boardNo 87; the time looks like a placeholder, the Steam announcement appeared on 24.04.2026 at 11:29 UTC). The most extensive of the previously missing patches: 15 items. Four of them, however, are not fixes of this patch but retroactive clarifications for 1.04.00 that were not documented there, among them the Greymanes contribution shop at Carl and the slightly increased movement speed of the character.",features:[
    {cat:"Patch-Details",items:[
      "The <b>\"Minimum Font Size\"</b> and <b>\"Subtitle Font Size\"</b> options were improved so that they now apply immediately in game.",
      "An <b>unselected difficulty level</b> was set when the game is restarted while other save files already exist — fixed.",
      "Some entries in the <b>Help UI</b> were disabled — fixed.",
      "Parts of the <b>shop UI at fishing vendors and tanners</b> were displayed incorrectly — fixed.",
      "Changing a <b>pet name</b> in the message about increased trust also changed the name of an <b>untamed animal</b> — fixed.",
      "[Keyboard/Mouse] Key input did not work when adjusting <b>Misc › Settings › Video › HDR</b> — fixed.",
      "The <b>content guide</b> in the background took priority when it overlapped with the \"Additional Rewards List\" UI — fixed.",
      "The <b>fade-out</b> was too slow in some shop cutscenes — fixed.",
      "<b>Dyeing horse tack</b> was not possible — fixed.",
      "[PlayStation 5 Pro] <b>Screen brightness</b> was unstable when the <b>\"PSSR Image Sharpness\"</b> option was enabled — fixed.",
      "Localization errors in all languages were fixed and the overall quality of the localization was improved."
    ]},
    {cat:"Nachtrag zu Patch 1.04.00 (keine Änderungen dieses Patches)",items:[
      "<b>Character movement speed</b> was slightly increased. <span style='color:var(--gdim)'>The notes explicitly state that this change was already applied with Patch 1.04.00 and is only documented here retroactively.</span>",
      "Added the <b>Greymanes Contribution shop</b> to <b>Carl</b> in <b>Greymane Camp</b>. <span style='color:var(--gdim)'>Also already active with 1.04.00, added here retroactively.</span>",
      "With the <b>camp expansion</b>, <b>furniture</b> placed in your house is no longer collected. Note: all placed furniture is returned to the inventory if the house structure is changed directly in \"Housing\" mode. <span style='color:var(--gdim)'>Also already active with 1.04.00.</span>",
      "When <b>relocating the Greymanes Camp to Pailune</b>, furniture placed in the house is now also transferred automatically. <span style='color:var(--gdim)'>Hidden behind a spoiler dropdown on the official page, also already active with 1.04.00.</span>"
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Seven platforms listed, all supported. <span style='color:var(--gdim)'>Quirk of the source: on the German page, of all things, <b>Xbox</b> and <b>Xbox on PC</b> carry the English wording <em>Patch available now</em>, while the other five carry <em>Patch jetzt verfügbar</em>.</span>",
      "Source: official patch notes version 1.04.02 (hotfix for all platforms), Pearl Abyss, 24.04.2026 00:00 UTC (boardNo 87). <span style='color:var(--gdim)'>Addendum of 05.09.2026: This patch was missing from the wiki records and was researched afterwards directly on the official notice page.</span>"
    ]}
  ]},
  {ver:"1.04.01",date:"23.04.2026",size:"Hotfix on the same day as the main patch 1.04.00, release 23.04.2026 14:45 UTC (boardNo 85). 13 items, widely spread from controller mapping to pets to character-specific skills. Contains one of the rare cases where Pearl Abyss provides instructions for recovering lost items.",features:[
    {cat:"Patch-Details",items:[
      "[Controller] The button for <b>renaming pets and horses</b> was changed from (R3/RS) to (L3/LS).",
      "Some <b>mounts</b> were not shown in the quick access and could not be summoned — fixed.",
      "[PlayStation/Xbox] The <b>\"Switch Preset\"</b> option is now displayed identically to the display on PC devices.",
      "<b>Pets</b> ate wood or ore obtained with a lumberjack axe or pickaxe — fixed.",
      "[Keyboard/Mouse] <b>Placing furniture</b> was not possible in certain situations — fixed.",
      "<b>Crashes</b> occasionally occurred during <b>dyeing or customizing</b> — fixed.",
      "<b>Stamina</b> regenerated by stowing and redrawing certain weapons while sprinting — fixed.",
      "[Damiane] The <b>\"Reflect Light\"</b> ability was canceled in safe zones — fixed.",
      "[Kliff] The <b>flight speed</b> of the skill <b>\"Crow's Skykick\"</b> was incorrectly reduced — fixed.",
      "[Oongka/Damiane] Fixed: during boss fights, it was not possible to target <b>anything other than the boss with ranged weapons</b>.",
      "Players were <b>sent back to the title screen</b> when, with a full inventory, they learned a skill via <b>\"Learning by Observation\"</b> that had already been learned through an Abyss Artifact. <b>Players who did not get Abyss Artifacts back because of this receive them back by resetting all stats.</b> <span style='color:var(--gdim)'>The sentence is grammatically incomplete in the official version, the word \"fixed\" is missing there. The included recovery instructions are unusual, Pearl Abyss rarely does this.</span>",
      "A <b>visual hit effect</b> was displayed even when attempting to attack a non-attackable NPC while wearing a mask — fixed.",
      "A <b>crash</b> occurred when fighting a certain boss with a character with a customized appearance — fixed. <span style='color:var(--gdim)'>The official page hides the boss name behind a spoiler dropdown: it is <b>Umbra</b>.</span>"
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Six platforms with the status <em>Patch now available</em>: Steam (PC), Steam (Mac), PlayStation, Xbox, Epic Games Store, Mac App Store. Unlike 1.03.01, <em>Xbox on PC</em> is not listed separately here.",
      "Source: official patch notes version 1.04.01 (hotfix for all platforms), Pearl Abyss, 23.04.2026 14:45 UTC (boardNo 85). <span style='color:var(--gdim)'>Addendum of 05.09.2026: This patch was missing from the wiki's records and was researched directly on the official notice page.</span>"
    ]}
  ]},
  {ver:"1.04.00",date:"23.04.2026",size:"Published on 23.04.2026 at 01:48 UTC (boardNo 84); revised on 27.04.2026 (title suffix \"Revised: 2026/04/27\"), individual items carry the addendum notes \"Added: 2026/04/23\" and \"Added: 2026/04/27\". The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Neuer Content",items:[
      "Schwierigkeitsgrade Easy / Normal / Hard (Easy: längere Blitz-Konter-/Schnelles Ausweichen-Fenster; Hard: stärkere Gegner, weniger Roll-Unverwundbarkeit, mehr Boss-Konter)",
      "Massive Lager-Erweiterung: Standhaftes Lager für Sammelobjekte (1.000 Slots), Kuku-Lebensmittellager, Sammelgegenstände-Lager (1.000), Garderobe bis 1.000 Outfit-Slots + 'Select House'-Layouts",
      "Vogel-Haustiere in ganz Pywel, 5 neue Katzen-Typen, Abyss-Heuk-Lang als Pet, Pet-Umbenennung, Pet-Geheimshop in Pororin",
      "Neue Ausrüstung: Damianes 'Sternenschwert' (Quest), Ast / Harter Ast, Kliffs 'Baltheon'-Rüstung",
      "Welt: Konstabuleien in Hernand/Demeniss, Vieh-Händler, Wolkenwagen als permanentes Mount, Item-Lock-Funktion, 13 neue Tattoos",
      "Nachträge der Revision: Mission-Dispatch-Menü mit getrennten Schaltflächen 'Dispatch' und 'Repeat Mission' (einmal oder wiederholt entsenden; Nachtrag 23.04.); Damiane kann Schnelles Nachladen auch mit Abyss-Artefakten erwerben (Nachtrag 23.04.); ein nach dem Aufstellen verschwundener Totempfahl der Bindung lässt sich über die Item-Recovery von Carl im Graumähnen-Camp zurückholen (Nachtrag 27.04.)"
    ]},
    {cat:"Kampf & Skills",items:[
      "Bosses no longer immune during strong attacks; counter/escape frequency adjusted; elemental damage increased",
      "Pulsfaust mit drei Ladestufen; Kliff: Weapon-Wurf-Fähigkeit; Damiane/Oongka: Überfall-Fähigkeit; Oongka: Blaster im Flug",
      "Marnis Mechapferd kann sprinten und schwimmen"
    ]},
    {cat:"Steuerung & UI",items:[
      "Preset feature for keyboard/mouse + controller (incl. Classic Preset), expanded keybinding options",
      "Inventar-Kategorie-Tabs (All/Dokumente/Equipment/Food/Materialien/Others) mit gespeicherten Sortierungen",
      "Map: filter/search, customizable markers, Memory Fragment and well icons; shops show owned count + purchase requirements"
    ]},
    {cat:"Grafik & Accessibility",items:[
      "Improved render quality of distant objects/textures; Colorblind Mode, Photosensitive Mode options",
      "Mac: MetalFX Denoising Upscaler (macOS Tahoe+), HDR improvements",
      "Bounty system: high bounties lead to arrest instead of handover cutscene"
    ]},
    {cat:"Hotfixes 1.04.01 / 1.04.02 (23.–24.04.)",items:[
      "1.04.01: Pet-/Pferde-Umbenennung auf L3/LS verlegt, Mount-Quick-Slot-Fix, Ausdauer-Exploit behoben, Crash-Fixes (Färben, Umbra-Bosskampf)",
      "1.04.02: Movement speed slightly increased, horse equipment can be dyed, Greymane Contribution Shop at Carl, furniture moves along when relocating the camp"
    ]}
  ]},
  {ver:"1.03.01",date:"12.04.2026",size:"Hotfix for all platforms, released 12.04.2026 02:50 UTC (boardNo 83), one day after the main patch 1.03.00. Three items, two of them concerning the ability \"Veil of Wind\". All seven platforms covered.",features:[
    {cat:"Patch-Details",items:[
      "<b>Projectiles</b> bounced off or disappeared when the ability <b>\"Veil of Wind\"</b> was used: fixed. <span style='color:var(--gdim)'>Name note: The English version of the same note calls the ability <em>Nature's Snare</em>. It is the same ability, just localized differently — elsewhere in the wiki it appears under the English name.</span>",
      "[Xbox] When using a <b>wireless controller</b>, the ability <b>\"Veil of Wind\"</b> sporadically could not be used: fixed.",
      "<b>Loot</b> was occasionally not kept in the <b>private storage</b> when a region was liberated in certain situations: fixed."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Seven platforms with the status <em>Patch now available</em>: Steam (PC), Steam (Mac), PlayStation, Xbox, Xbox on PC, Epic Games Store, Mac App Store.",
      "Source: official patch notes version 1.03.01 (hotfix for all platforms), Pearl Abyss, 12.04.2026 02:50 UTC (boardNo 83). <span style='color:var(--gdim)'>Addendum of 05.09.2026: This patch was missing from the wiki records and was researched directly on the official notice page.</span>"
    ]}
  ]},
  {ver:"1.03.00",date:"11.04.2026",size:"Published on 11.04.2026 at 02:50 UTC (boardNo 81); the title carries the suffix \"Revised: 2026/04/11\" (revised on 11.04.2026, time not stated). The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Content",items:[
      "Graumähnen-Camp-Zugänglichkeit und NPC-Platzierung verbessert; Farm-/Ranch-Flächen erweitert",
      "Fast-forward in normal dialogue scenes; banking services restricted while 'Wanted' status is active; 3 new combat music tracks"
    ]},
    {cat:"Kampf & Steuerung",items:[
      "Teleportation now also possible while mounted, falling, swimming, or climbing",
      "Neue Fähigkeit 'Himmelstritt der Krähe' (Kliff); Damiane/Oongka erhalten 'Macht des Axioms' und 'Schleier des Windes'",
      "Boss lock-on distance and mechanics improved"
    ]},
    {cat:"UI & Grafik",items:[
      "Chest/cave/Abyss icons show collection/exploration status; bulk grouping of items",
      "Intel Arc GPU support, Intel XeSS 3.0 + Frame Generation, AMD Anti-Lag 2; Enhanced Raytracing (PS5 Base/Xbox Series X)",
      "New accessibility options: Minimum Font Size, fast forward up to 4x, expanded camera options, 'Weapon Display'"
    ]},
    {cat:"Hotfix 1.03.01 (12.04.)",items:[
      "Schleier des Windes: Projektile prallten ab/verschwanden (u.a. Xbox-Wireless-Controller) — behoben",
      "Loot wurde nach Befreiung unter bestimmten Bedingungen nicht im Privaten Lager abgelegt — behoben"
    ]}
  ]},
  {ver:"1.02.00",date:"04.04.2026",size:"Published on 04.04.2026 at 01:14 UTC (boardNo 80); revised on 04.04.2026 at 05:00 UTC (title suffix \"Revised\"; the entry on the stuck bank investment display carries the note \"Added: 2026/04/04 05:00 UTC\"). The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Content",items:[
      "Privates Lager über fünfstufigen Camp-Ausbau von 240 auf max. 1.000 Slots erweiterbar",
      "Neuer Abyss-Nexus in Pailune; neues Katzen-Rüstungsset + Helm; explosive Fässer besser sichtbar"
    ]},
    {cat:"Steuerung & Kampf",items:[
      "Neue Option 'Movement Controls': 'Basic' (Sprinten halten) vs. 'Classic' (wiederholt drücken)",
      "Flug per gehaltenem Sprung in der Luft aktivierbar; Sprungreaktion nach Angriffen verbessert",
      "Fixes: Blitz-Konter im Fokus mit Zweihänder, Boss-Teleport-Distanz, Double Boost, Pferde-Speed-Exploit"
    ]},
    {cat:"Quests & UI",items:[
      "Chapter 6 boss blocker after Save/Load fixed; Chapter 11 key disappearing fixed",
      "Save/Load menus separated with slot numbers; Shop UI prioritizes sellable items",
      "Bank: The investment update display got stuck on 'Refreshing' — fixed (addendum to the revision of 04.04.2026, 05:00 UTC)"
    ]},
    {cat:"Grafik",items:[
      "Neue Option 'Headgear Visibility' (Always Show in Combat / Hide in Cutscenes / Always Hide)",
      "FSR quality improved (FSR SDK 2.2 on PC); PS5 Pro: PSSR Sharpen + Native AA; Xbox Series X: 4K upscaling in Performance Mode"
    ]}
  ]},
  {ver:"1.01.03",date:"31.03.2026",size:"Hotfix for all platforms, released 31.03.2026 03:05 UTC (boardNo 79). Exactly one bug fix, but a significant one: stuck bosses. Seven platforms are listed individually as covered; here <em>Xbox on PC</em> appears as a separate entry next to Xbox.",features:[
    {cat:"Patch-Details",items:[
      "Some <b>bosses</b> occasionally stopped moving during combat — fixed."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Seven platforms with the status <em>Patch now available</em>: Steam (PC), Steam (Mac), PlayStation, Xbox, Xbox on PC, Epic Games Store, Mac App Store.",
      "Source: official patch notes version 1.01.03 (hotfix for all platforms), Pearl Abyss, 31.03.2026 03:05 UTC (boardNo 79). <span style='color:var(--gdim)'>Addendum of 05.09.2026: This patch was missing from the wiki records and was researched directly on the official notice page.</span>"
    ]}
  ]},
  {ver:"1.01.02",date:"30.03.2026",size:"Steam-only hotfix on the same day as 1.01.01, released 30.03.2026 10:05 UTC (boardNo 78). Two items, both about image quality. No update schedule on the page, because the note only concerns Steam.",features:[
    {cat:"Patch-Details",items:[
      "The image quality of <b>NVIDIA Ray Reconstruction</b> and <b>DLSS</b> has been partially improved. Pearl Abyss announces it will continue to review and optimize this area.",
      "The image looked <b>blurry</b> in certain environments, and <b>flickering</b> occurred at the transitions between <b>sky and clouds</b> and with <b>smoke effects from chimneys</b> when these effects overlapped with surrounding objects — fixed."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "<b>Steam</b> only. The page does not keep an update schedule with platform status.",
      "Source: official patch notes version 1.01.02 (Steam Hotfix), Pearl Abyss, 30.03.2026 10:05 UTC (boardNo 78). <span style='color:var(--gdim)'>Addendum of 05.09.2026: This patch was missing from the wiki records and was researched directly on the official notice page.</span>"
    ]}
  ]},
  {ver:"1.01.01",date:"30.03.2026",size:"First hotfix after the first major patch, released 30.03.2026 00:20 UTC (boardNo 77). Eight bug fixes, focused on mounts and on Damiane and Oongka being unable to do, or being shown, things they were not supposed to. At the time of release, Xbox was the only platform still in preparation.",features:[
    {cat:"Patch-Details",items:[
      "The button for using the <b>amulets of the five new mounts</b> was incorrectly displayed for <b>Damiane and Oongka</b> as well — fixed.",
      "The <b>Black Star</b> did not disappear after death but remained standing in the air — fixed.",
      "The <b>A.T.A.G.</b> was not destroyed even when its health dropped to 0 — fixed.",
      "The UI for selecting a <b>Refinement target</b> became unavailable under certain conditions — fixed.",
      "Holding the button to <b>follow NPCs</b> caused unusual horse movement during some quests — fixed.",
      "Der <b>Sprinten auf dem Weißbär</b> ließ sich nicht verwenden — behoben.",
      "Controls stopped responding during the <b>\"Examine\" interaction with the Constellation Helm</b> — fixed.",
      "<b>Refinement of equipment</b> was not possible with <b>Damiane and Oongka</b> — fixed."
    ]},
    {cat:"Plattformen und Quelle",items:[
      "Six platforms listed: Steam (PC), Steam (Mac), PlayStation, Epic Games Store and Mac App Store with <em>Patch now available</em>; <b>Xbox</b> was the only one set to <em>Patch is currently being prepared</em>. This is the current state of the German version; the English page lists Xbox on 01.10.2026 with <em>Patch available now</em>.",
      "Source: official patch notes version 1.01.01 (hotfix for all platforms), Pearl Abyss, 30.03.2026 00:20 UTC (boardNo 77). <span style='color:var(--gdim)'>Addendum of 05.09.2026: This patch was missing from the wiki and was researched directly on the official notice page.</span>"
    ]}
  ]},
  {ver:"1.01.00",date:"28.03.2026",size:"Published on 28.03.2026 at 18:00 UTC (boardNo 76). The page lists all six platforms (Steam PC, Steam Mac, PlayStation, Xbox, Epic Games Store, Mac App Store) with <em>Patch now available</em> (as of 01.10.2026).",features:[
    {cat:"Content",items:[
      "5 neue beschwörbare Mounts: Weißbär, Silberzahn, Weißer Hirsch, Steinhauer-Warzenschwein, Eisstoß-Gebirgssteinbock",
      "New item 'Refinement Token' (Tempering up to tier 4); material chests throughout Pywel",
      "'Make Now' (instant cooking/crafting) and 'Store all selected items' (bulk transfer)",
      "Photo Mode: greater camera distance + FOV slider; bank money loss on interest refresh fixed"
    ]},
    {cat:"Steuerung & Kampf",items:[
      "Sprinten per Halten/Tippen wählbar; Flug: weniger Ausdauer-Verbrauch, Equipment im Flug nutzbar",
      "Inventory interaction reworked (click = select, right-click/double-click = use)",
      "Weak point indicators by element; weapon can be drawn at any time in combat"
    ]},
    {cat:"Quests & UI",items:[
      "Progressionsblocker gefixt: 'Neue Reise' (Prolog), 'Vermisster Begleiter' (Kap. 2), 'Dance with the Devil' (Kap. 3)",
      "Minimap can be locked to north; Notifications menu with quest/challenge history (2,000 entries); recipes grouped by type"
    ]},
    {cat:"Hotfixes 1.01.01–1.01.03 (30.–31.03.)",items:[
      "1.01.01: Mount-Amulett-, Schwarzstern-, A.T.A.G.- und Tempering-UI-Fixes; Sprinten auf Weißbär ermöglicht",
      "1.01.02 (Steam): DLSS/Ray Reconstruction improvements, flicker fixes at sky/cloud borders",
      "1.01.03: Bosses occasionally stopped in combat — fixed"
    ]}
  ]},
  {ver:"1.00.04",date:"23.03.2026",size:"Note: This version number has <b>two separate patch notes</b> under two board numbers, one per platform. The PlayStation hotfix was released on 23.03.2026 at 07:25 UTC (boardNo 74), the Mac Steam hotfix on 24.03.2026 at 16:51 UTC (boardNo 75). Both carry the same version but address different bugs. Here they are combined into one entry and listed separately by platform.",features:[
    {cat:"PlayStation-Hotfix (23.03.2026, 07:25 UTC)",items:[
      "[PS5 Pro, PS5] <b>Movement and interactions</b> did not work properly after <b>switching from another character to Kliff</b> — fixed."
    ]},
    {cat:"Mac-Steam-Hotfix (24.03.2026, 16:51 UTC)",items:[
      "[Mac Steam] <b>Crashes</b> occasionally occurred when completing quests, launching the game or quitting it — fixed."
    ]},
    {cat:"Quelle",items:[
      "Official patch notes version 1.00.04 (PlayStation Hotfix), boardNo 74, and version 1.00.04 (Mac Steam Hotfix), boardNo 75, Pearl Abyss. <span style='color:var(--gdim)'>Addendum of 05.09.2026: This version was missing from the wiki and was researched directly on both official notice pages. A version number carrying two platform-specific notes occurs on the official board only for 1.00.04 (as of 01.10.2026: 47 versions in 48 patch posts); the only related case is 1.00.02, whose notes mention that PlayStation receives the patch in two parts (1.00.01 and 1.00.02).</span>"
    ]}
  ]},
  {ver:"1.00.03",date:"23.03.2026",size:"Published on 23.03.2026 at 01:10 UTC (boardNo 73). The title carries the suffix \"2026/03/25 (Revised: 13:30 UTC)\": per the title, the notes were revised on 25.03.2026 at 13:30 UTC, and individual items carry the markers \"Edited\" and \"Added\" dated 24.03.2026 (03:00 and 11:30 UTC). Per the update schedule, PlayStation followed on 23.03.2026 at 02:15 UTC, Xbox at 08:15 UTC and the Epic Games Store on 25.03.2026 at 13:15 UTC (English version; the German one gives each an hour later, also as \"UTC\").",features:[
    {cat:"Quality of Life",items:[
      "Mehr Abyss-Nexus in ganz Pywel (schnelleres Fast Travel); Privates Lager in Hernand-Unterkünften + Camp am Heulenden Hügel",
      "Knowledge schneller erlernbar (Fähigkeitsbeobachtung nur noch einmal nötig); Erze/Sammelobjekte werden in der Nähe automatisch entdeckt; Visione wird nach dem Lesen von Erinnerungsfragment (deutsch Erinnerungsspuren) mit der Laterne automatisch ausgerüstet und die Erinnerung abgespielt",
      "Baumfällen erleichtert; Heilwirkung von Zutaten/Essen erhöht; Hexen-Shop mit täglichem Reset",
      "Essen wird bei Erhalt automatisch in Quick Slots registriert; Knowledge/Notifications ins Tagebuch verschoben"
    ]},
    {cat:"Kampf & Balance",items:[
      "Gesundheit mancher früher Gegner und einzelner Hauptquest-Bosse reduziert (Klarstellung der überarbeiteten Notes: nur Gesundheit); T'rukan, der Aufgestiegene: Angriff und Gesundheit angepasst (Nachtrag 24.03.); Kearush, der Schlächter: einzelne Angriffsmuster angepasst (keine Werte-Senkung genannt); Reed-Devil-Hinterhalt leichter",
      "Minigames: QTE difficulty lowered for arm wrestling and for holding on to the ground; firearm and bow competitions made easier; Duo: NPCs no longer caught each other cheating (fixed)",
      "Block-Ausdauer-Verbrauch gesenkt; mehr Stun-Aufbau bei erfolgreichen Parrys; Boss-Schwachstellen ohne Vorwissen sichtbar"
    ]},
    {cat:"Steuerung & Technik",items:[
      "Menü-Shortcuts I/K/J/M; bessere Standard-Mausbelegung (Guard/Aim/Ausweichen); reaktionsschnellere Interaktions-UI",
      "PS5/Xbox: optional 120 Hz output (HDMI 2.1); Mac crash fixes; PS5 map crash fixed; Xbox offline playability fixed",
      "Carls Heilitem-Preise von 10 auf 1 Silber gesenkt; Quest-Fixes (u.a. 'Reunion', 'Geheimnisvoller Topf', 'Anfrage von Turnali's Request')"
    ]},
    {cat:"Hotfix 1.00.04 (23.–24.03.)",items:[
      "PlayStation: interactions partly not executable after character switch to Kliff — fixed",
      "Mac (Steam): crashes on quest completion, game start, and game exit fixed"
    ]}
  ]},
  {ver:"1.00.02",date:"19.03.2026",size:"First patch after release. Published on 19.03.2026 at 22:20 UTC (boardNo 72). Per the update schedule, PlayStation and Epic Games Store followed from 20.03.2026, 01:00 UTC, and Xbox from 21.03.2026, 07:00 UTC (the German version gives 08:00 for Xbox, labeled \"UTC\"); the Mac App Store was to follow at a later time according to the page. PlayStation received the patch in two parts (1.00.01 and 1.00.02).",features:[
    {cat:"Stabilisierung & Balance",items:[
      "Tutorial quest for the Abyss Gear mechanic added in Chapter 3; various quest progression bugs fixed",
      "QTE difficulty on capture now scales gradually; Bear's instant-kill damage removed",
      "Boss-Balance angepasst (u.a. Riedteufel); Bosse greifen nicht mehr während der Wiederbelebungsanimation an",
      "Neue Folgeangriffe: Kliffs Flurry of Blows (Finisher), Damianes Großschwert-Stich/Aufwärtsschlag, Oongkas Dual-Wield-Stich",
      "Tenebrum fight (Ch. 4): puzzle section no longer has to be repeated after death",
      "'Watch and Learn' improved; skill names/descriptions separated by weapon type",
      "UI, localization, and crash fixes on all platforms"
    ]}
  ]}
];
const MINIGAMES=[
 {icon:"🪩",name:"Pinball",patch:"1.10.00",conf:"high",ort:"Inn at the harbor of Delesyia, right next to the Delesyian Institute",start:"Interact with the pinball machine, 1 Silver per round (repeatable as often as desired)",ablauf:"Klassischer Flipper: L2/LT linker, R2/RT rechter Flipper, mit L3/W lässt sich der Automat rütteln. Je höher der Score, desto mehr Marni-Münze gibt es für die Token Exchange nebenan.",belohnung:"Marni-Münze → Material Glückskiste, Abyss-Artefakt, 2 Artefakt-Truhen, Helm, 13 Möbelstücke, 3 Gear-Craftingrezepte"},
 {icon:"🎰",name:"Marni Token Exchange",patch:"1.10.00",conf:"high",ort:"Händlerin neben dem Flipper-Automaten (Gasthaus beim Delesyian Institute)",start:"Mit der Händlerin sprechen, sobald Marni-Münze vorhanden sind",ablauf:"Kein eigenes Spiel, sondern der Tausch-Shop zum Flipper: erspielte Marni-Münze werden hier gegen Items eingelöst.",belohnung:"Material Glückskiste, Abyss-Artefakt, Artefakt-Truhen, Helm, Möbel, Craftingrezepte (gegen Token)"},
 {icon:"🎯",name:"Orb Roll",patch:"1.10.00",conf:"high",ort:"Großes Tor von Urd'avah (Ostturm), Crimson Desert — 4 Automaten",start:"Free; start with 10 attempts, more through 5 collected dice or perfect levels",ablauf:"50 immer schwerere Level: Mit Viereck/X Schusskraft aufladen, mit L1/R1 die Kanone ausrichten und die Kugel an Hindernissen vorbei ins rote Zielfeld rollen. Alle 10 Level gibt es Belohnungen über die Challenge 'Spielzeug' (Untertitel 'A Fragment of Forgotten Childhood'; Missionen Kunst des Winkels, Schwungvoller Rückstoß, Makelloser Entwurf, Ätherische Bahn, Das Weltall in einer Murmel).",belohnung:"Level 10: Schirmlampe im Dämmerlicht, Abyss-Artefakt · Level 20: Großer Abendblumen-Teppich · Level 30: Tulpenlampe im Dämmerlicht, Kleine Artefaktkiste, Glückskiste · Level 40: Großer Teppich des Mondlicht-Gartens, Glückskiste, Goldener Apfel · Level 50: Großer Knüpfteppich mit Steinmuster, Sternhaufen-Lampe im Dämmerlicht, Blaupause: Beckenkönig, Mittlere Artefaktkiste, Glückskiste, Goldener Apfel (laut questlog keine Abyss-Ausrüstung)"},
 {icon:"🦾",name:"Claw Machine (Greifautomat)",patch:"1.06.00",conf:"high",ort:"'Laughing Marionette', Jahrmarkt nordwestlich der Demeniss-Stadt (Zelt mit 3 Automaten am Riesenrad)",start:"Interact with the machine and pay with Silver",ablauf:"Each prize sits in a cage with one open pentagonal side — the grabber must be lowered exactly through this opening to hook the cage from inside. Prizes rotate daily.",belohnung:"Deko-Lampen, Stuhl, spezielle Kopfbedeckungen, Abyss-Artefakte, Abyss-Ausrüstung"},
 {icon:"✂️",name:"Schere, Stein, Papier",patch:"Release",conf:"high",ort:"Children in all larger cities (Hernand, Demeniss, Delesyia, Tashkalp, Varnia, Pailune)",start:"Talk to a child and challenge them; then ~23 in-game hours cooldown",ablauf:"Best-of-3 Schere-Stein-Papier. Siege zählen für die Mind-Games-Challenge 'Ein stiller Krieg' (3 Siege an verschiedenen Tagen/Orten).",belohnung:"Random insect per win + relationship points with the faction"},
 {icon:"💪",name:"Armdrücken",patch:"Release",conf:"high",ort:"Hernand Inn (Stadt Hernand), Taverne in Calphade (ab Kapitel 7), Inn in Pailune (ab Kapitel 8); ohne Challenge auch bei den Finhold-Netzknüpfer (Delesyia)",start:"Challenge a seated resident at the table",ablauf:"Button-Mashing plus Kreis-QTE: Schnelles Drücken füllt die rote Leiste; beim QTE warten, bis der Zeiger auf dem weißen Segment links landet. Guide-Tipp: Grafik-Preset 'Performance' verlangsamt den QTE-Zeiger. Test-of-Strength-Herausforderungen 'Hero's Handshake I–III': je 3 Siege in Folge, dann der Champion.",belohnung:"Geld; laut Guide für 'Hero's Handshake III' zusätzlich 1 Abyss-Artefakt"},
 {icon:"🃏",name:"Duo (Kartenspiel)",patch:"Release",conf:"high",ort:"Obergeschoss des Hernand Inn (Stadt Hernand); größerer Tisch in Tommaso (Tashkalp, Crimson Desert; laut PowerPyx für 3 Spieler, dort wirft das Erwischen eines schummelnden Gegners ihn vom Tisch) — dort erschienen die Duo-NPCs bis Patch 2.03.01 nicht. Fextralife nennt zusätzlich Beighen, andere Guides verorten dort nur Five-Card",start:"Take a seat at the gambling table; stake 15 Silver (Hernand), in Tommaso 300 Silver per guide",ablauf:"Glücksspiel nach Art des koreanischen Seotda: 2 Karten, höchste Kombination gewinnt den Pot (Check, All-in, Half-/Double-Raise, Call, Fold). Wer die Mischbewegung des Gegners dreimal beobachtet (blaue Umrandung), schaltet eine Schummel-Fähigkeit frei. Mind-Games-Challenge: 'A Bloom of High Stakes' (laut PowerPyx schon durch die Teilnahme an Duo an einem beliebigen Ort freigeschaltet; die frühere Angabe 'nach Hero's Handshake I' ist nicht belegt, denn 'Hero's Handshake' gehört in questlog zur Challenge 'Test of Strength'. Aufgabe: Siegesserie ×3 und je einmal gegen 1, 2 und 3 Gegner gewinnen; in questlog folgt die Mission auf 'Ein stiller Krieg'). Mit dem Fedora des Täuschers sieht man in Duo und Five-Card alle gegnerischen Hände (PowerPyx). Bezug laut PowerPyx: Mineralhändler im Obergeschoss der Arena von Tommaso (erscheint nach den Arena-Quests, Vertrauen 100, 97 Silber); die Rüstungsdaten des Wikis nennen dagegen Drop von Adliger Glückspieler und Händler Seratien — Widerspruch ungeklärt. Namen der Duo-NPCs in Tommaso nennt keine geprüfte Quelle.",belohnung:"Money winnings (pot)"},
 {icon:"🂠",name:"Five-Card (Kartenspiel)",patch:"Release",conf:"high",ort:"Gambling den in Beighen (building with orc doorman), Pailune",start:"Laut PowerPyx auch vor dem Abschluss der Odeck-Questreihe 'Vollstrecker der Gerechtigkeit' spielbar; erst danach wird die Challenge 'Key of Destiny' verfügbar (die Reihe erscheint nach den meisten anderen Pailune-Fraktionsquests, zeitgleich mit den Stjar-Clan-Quests). Einsatz und Tischgröße nennt keine geprüfte Quelle",ablauf:"Duo variant with 5 cards per round and the same betting/cheating mechanics; per the questlog description, three cards form the score and the remaining two decide the winner. PowerPyx assigns the game to the Odeck tribe. Best hand: 'Prime Pair' (red 3 + red 8). Mind Games challenge: 'Key of Destiny' (win streak ×3 and win once each against 1, 2 and 3 opponents).",belohnung:"Money winnings"},
 {icon:"🏹",name:"Shot Contest: Bogen",patch:"Release",conf:"high",ort:"Löwenmähne-Anwesen, Hernand",start:"Sign up with the organizer, 80 Copper entry fee; playable only as Kliff (PowerPyx)",ablauf:"Shooting contest: the first to hit 10 randomly appearing targets wins. L2 draws and aims, releasing fires.",belohnung:"Preisgeld (steigt mit der Siegesserie); Shooting-Challenge 'Hawkeye' (drei Siege in Folge in einer Sitzung, dann der Champion 'Bullseye Robin'; Belohnung Geld und 1x Zerstörung I)"},
 {icon:"🔫",name:"Shot Contest: Gewehr",patch:"Release",conf:"high",ort:"Stadt Hernand, nördlich vom Löwenmähne-Anwesen (PowerPyx); Fextralife: nahe dem Löwenmähne-Anwesen",start:"Sign up with the organizer, 1 Silver entry fee; only playable as Damiane (PowerPyx: 'can only be participated in while playing as Damiane'; Fextralife: 'exclusive to the Damiane') — whether Kliff may also take part since patch 1.08.00 (Kliff can use muskets) is not confirmed",ablauf:"Like the bow competition, but with a rifle: hit 10 random targets first.",belohnung:"Preisgeld; Shooting-Challenge 'Silberner Abzug' (drei Siege in Folge in einer Sitzung, dann der Champion 'Wick von der Stunde der Wahrheit'; Belohnung Geld und 1x Einsicht I)"},
 {icon:"🥊",name:"Unarmed Duel: Boxen",patch:"Release",conf:"high",ort:"Goldfaust-Arena, Hernand",start:"Compete in the arena, 30 Copper entry fee",ablauf:"Duell nur mit bloßen Fäusten — Waffen oder regelwidrige Angriffe führen zur sofortigen Disqualifikation. Teil der Duel-Herausforderungen.",belohnung:"Arena-Preisgeld; Duel-Challenge 'Stahlfaust' (ab Kapitel 4; 3 Siege in Folge, dann der Champion): Geld und Trophäe 'Trophy - Faustkampf-Duell' (Möbel)"},
 {icon:"🔱",name:"Weapon Duel: Speer",patch:"Release",conf:"high",ort:"Stadt Hernand (laut PowerPyx nordöstlich vom Löwenmähne-Anwesen)",start:"Challenge to a spear duel, 45 Copper entry fee",ablauf:"Duel in which only the spear is allowed; rule violations lead to disqualification.",belohnung:"Duel prize money; Duel Challenge 'Dragon's Fang' (3 wins in a row, then the champion): money and trophy 'Trophy - Spear Duel' (furniture)"},
 {icon:"🤼",name:"Ringkampf",patch:"Release",conf:"high",ort:"Kharonso, Hernand (PowerPyx verortet den Wettkampf beim Scholastein-Institut in Hernand)",start:"Compete in the arena, 1 Silver; put away all weapons",ablauf:"Pure grappling competition without strikes — victory is decided solely by holds and throws.",belohnung:"Preisgeld; Duel-Challenge 'Unbeugsamer Wille' (3 Siege in Folge, dann der Champion): Geld und Trophäe 'Trophy - Wrestling Match' (Möbel)"},
 {icon:"✋",name:"Handdrücken (Hand Wrestling)",patch:"Release",conf:"medium",ort:"South of the city of Delesyia",start:"Talk to the challenger; entry fee not recorded",ablauf:"Standing test of strength: both players grip hands; the winner is whoever breaks the opponent's balance and brings them to the ground (similar to arm wrestling). Test of Strength challenge: 'Freesword's Grasp' (3 wins in a row, then the champion).",belohnung:"Geld; laut Guide für 'Freesword's Grasp' zusätzlich 1 Abyss-Artefakt"},
 {icon:"⚔️",name:"Weapon Duel: Schwert",patch:"Release",conf:"medium",ort:"Arena (Bonepit) in Tommaso, Crimson Desert",start:"Erst nach den Missionen 'Die Knochengrube' und 'Duel with the Emperor' (Quest 'Kaiser der Knochengrube'); Startgebühr nicht erfasst",ablauf:"Schwertkampf-Wettbewerb mit Schwert und Schild, ähnlich dem Speerduell. Duel-Challenge: 'Unsterblicher Ritter' (3 Siege in Folge, dann der Champion).",belohnung:"Money and trophy 'Trophy - Sword Duel' (furniture)"},
 {icon:"🥋",name:"All-Out Duel (Mixed Martial Arts)",patch:"Release",conf:"medium",ort:"Tashkalp (Crimson Desert); mapmaster.io names Tommaso",start:"Compete in the arena, bare fists only; entry fee not recorded",ablauf:"Waffenloses Duell, das Faustkampf und Ringen kombiniert (questlog: 'Faustkampf-Duell - Mixed Martial Arts'). Duel-Challenge: 'Thron des Kriegsgottes' (3 Siege in Folge, dann der Champion).",belohnung:"Geld und Trophäe 'Trophy - Freikampf' (Möbel)"},
 {icon:"🏇",name:"Pferderennen",patch:"Release",conf:"medium",ort:"Rennstrecke neben der Breesmans Weide bei Demeniss",start:"After liberating Demeniss (from Chapter 10), at the organizer by the grandstand",ablauf:"3 Runden gegen einen NPC-Gegner. Entscheidend ist das Ausdauer-Management des Pferdes: Sprintphasen mit kurzen Erholungen abwechseln, Innenbahn halten. Verknüpft mit Racing-Herausforderungen wie dem 'Großer Dunkelhuf-Preis'.",belohnung:"Racing-Challenge 'Großer Dunkelhuf-Preis' (Sieg gegen den Champion); laut mapmaster.io gibt es dafür die 'Reitkleidung' (Rüstung, die das Zähmen von Pferden erleichtert) — questlog führt sie nur als Händlerware bei Smaya"},
 {icon:"🎣",name:"Angeln",patch:"Release",conf:"medium",ort:"Almost all bodies of water in Pywel (fishing icon: blue crosshair = possible)",start:"With a fishing rod at the shore, hold L2 and aim",ablauf:"Four phases — Cast, Hook, Fight, Reel: cast and move the lure, set the hook with R2 when a fish bites, hold the rod against the fish's swimming direction until it tires, then reel it in.",belohnung:"Fish for quests, cooking, and rare/legendary catches"},
 {icon:"🎲",name:"Banker's Dice (Würfelspiel)",patch:"2.04.00",conf:"medium",ort:"Demeniss und Delesyia (genaue Orte nicht erfasst)",start:"Am Würfeltisch mitspielen; Einsatz und Startgebühr nicht erfasst",ablauf:"In einer schummrigen Ecke rollen drei Würfel: Verglichen wird die Summe der drei Würfe, und wer die höchste Augenzahl erzielt, gewinnt den gesamten Einsatz. Die Spieldateien kennen Aufgabenschritte wie „eine Runde gewinnen“ und „mehrere Runden in Folge gewinnen“; zu welcher Challenge sie gehören, ist nicht belegt.",belohnung:"Nicht erfasst"}
];
const ENEMY_IMGS={
 "Wolf":"cd_assets/ql/assets/_sprites/cd_mercenary_portrait_domestic_animal_riding_wolf_1.webp",
 "Bear":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_bear_wild_30048.webp",
 "Boar":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_wild_boar.webp",
 "Deer":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_deer_wild_30031.webp",
 "Highland Cow":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_hamish_wild_32223.webp",
 "White-Striped Longhorn":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_longhorn_wild_32246.webp",
 "Fox":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_fox_wild_30046.webp",
 "Goat":"cd_assets/ql/assets/_sprites/cd_mercenary_portrait_domestic_animal_goat_domestic_30027.webp",
 "Sheep":"cd_assets/ql/assets/_sprites/cd_mercenary_portrait_domestic_animal_sheep_domestic_30026.webp",
 "Cow":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_bull_wild_32217.webp",
 "Rhinoceros":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_rhino.webp",
 "Elephant":"cd_assets/ql/assets/_sprites/cd_portraitimage_riding_elephant_1.webp",
 "Hedgehog":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_hedgehog_wild_30045.webp",
 "Wandershrub":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_naturecreature_rush.webp",
 "Bismuth Oreback Crab":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_bismuth_landspider.webp",
 "Stoneback Crab":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_small_landspider.webp",
 "Harpy":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_harpy.webp",
 "Webbed Spider":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_web_spider.webp",
 "Heloderma Lizard":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_hila_lizard_wild_30122.webp",
 // Waran: questlog-Slug "goanna" (Goanna = Varanide) — Bild-QA 2026-07-06: eindeutig grosser Waran, passt zum Eintrag (nicht die blaue lizard- noch die frilled_lizard-Variante). HTTP-200-verifiziert.
 "Monitor Lizard":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_goanna.webp",
 // Krokodil: HTTP-200-verifiziert, Bild-QA 2026-07-06 (In-Game-Screenshot eines Krokodils).
 "Crocodile":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_crocodile.webp",
 "Ogre":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_ogre.webp",
 // Fraktionen (08.11.2026): Das Spiel selbst zeigt fuer Fraktionen nur ihre Festung/ihr Lager. Statt dieser Ortsbilder
 // stehen hier die Wissensbilder der Anfuehrer bzw. Mitglieder aus den Spieldateien (Zuordnung ueber knowledgeinfo +
 // Spieltexte, z. B. Gazrak = "The leader of the Helms"; Eulen = Mitglieder-Szene aus der Muiquun-Mission, H.A.L.L. = Knowledge_AIMarni).
 "Bleed Bandits":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_walter_bliss.webp",
 "Fundamentalist Goblins":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_sizlektheinsatiable.webp",
 "Wolf Trackers":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_wolfpursuer.webp",
 "Southern Bandits":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_bandit1.webp",
 "Hornsplitter's Guards":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_splithornguard.webp",
 "St. Halssius's House of Healing":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_halsius.webp",
 "Reed Devil Minions":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_reeddevil.webp",
 "The Dancing Catfish Pirates":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_croggthecatfishman.webp",
 "Antumbra Order":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_antumbra_missionary.webp",
 "Bastier's Inquisitors":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_basteer.webp",
 "Crow Brothers":"cd_assets/ql/assets/_sprites/cd_questimage_quest_crowman_boss.webp",
 "Flame Knights":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_tristan.webp",
 "Mistwood Hunters":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_enthunter.webp",
 "Black Bears":"cd_assets/ql/assets/_sprites/cd_questimage_quest_mjordin_boss.webp",
 "Lonely Jackals":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_faction_lonelyjackal.webp",
 "The Wyvernflames":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_balthazarwyrmspeaker.webp",
 "The Helms":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_gazrak.webp",
 "The Faceless":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_mask_liberator_leader.webp",
 "Muiquun Outlaws":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_jarad.webp",
 "Sandfang Marauders":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_gobline_rider_boss.webp",
 "The Goldenscale Bandits":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_durnan.webp",
 "The Dusksongs":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_samuel.webp",
 "Savage Fangs":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_unique_troll_rider.webp",
 // Hostile Machines: questlog hat keinen eigenen Sammel-Sprite; Mechanicus Mk.XII (eine von Marnis Kampfmaschinen) als repraesentatives Konstrukt-Bild (HTTP-200-verifiziert, visuell geprueft 2026-06-18).
 "Hostile Machines":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_mechanicusmk12.webp",
 "Hyena":"cd_assets/ql/assets/_sprites/cd_portraitimage_animal_hyena_wild_30043.webp",
 "Lightningwalker":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_lightning_golem.webp",
 "Rustwalker":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_scrap_golem.webp",
 "Hexe Earthen Soldier":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_hexe_potsoldier.webp",
 "The Blinding Arrows":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_bridie_gu.webp",
 "The Twilight Messengers":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_qayar.webp",
 "The Mistcloaked Owls":"cd_assets/ql/assets/_sprites/cd_questimage_mission_muiquunvillage_block_owlsofthemist_subnode.webp",
 "Skull Knight Follower":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_skullkinight_follower.webp",
 "Titan's Minion":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_titan_follower.webp",
 "H.A.L.L.":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_marni.webp",
 // Hauptspiel-Tiere (09.11.2026): Lexikonbilder, KI-Mix 2x
 "Antelope":"cd_assets/bestiarium/antelope.webp",
 "Tree Observer":"cd_assets/bestiarium/tree-observer.webp",
 "Beaver":"cd_assets/bestiarium/beaver.webp",
 "Blue Crab":"cd_assets/bestiarium/blue-crab.webp",
 "Blue Whale":"cd_assets/bestiarium/blue-whale.webp",
 "Buffalo":"cd_assets/bestiarium/buffalo.webp",
 "Chameleon":"cd_assets/bestiarium/chameleon.webp",
 "Badger":"cd_assets/bestiarium/badger.webp",
 "Diamondback Rattlesnake":"cd_assets/bestiarium/diamondback-rattlesnake.webp",
 "Mountain Goat":"cd_assets/bestiarium/mountain-goat.webp",
 "Dimensional Wyvern":"cd_assets/bestiarium/dimensional-wyvern.webp",
 "Genyornis":"cd_assets/bestiarium/genyornis.webp",
 "Thorny Vine":"cd_assets/bestiarium/thorny-vine.webp",
 "Red Squirrel":"cd_assets/bestiarium/red-squirrel.webp",
 "Moose":"cd_assets/bestiarium/moose.webp",
 "Meerkat":"cd_assets/bestiarium/meerkat.webp",
 "Donkey":"cd_assets/bestiarium/donkey.webp",
 "Exploding Bismuth Spider":"cd_assets/bestiarium/exploding-bismuth-spider.webp",
 "Rat":"cd_assets/bestiarium/rat.webp",
 "Gazelle":"cd_assets/bestiarium/gazelle.webp",
 "Poison Frog":"cd_assets/bestiarium/poison-frog.webp",
 "Flying Squirrel":"cd_assets/bestiarium/flying-squirrel.webp",
 "Yellow Garden Spider":"cd_assets/bestiarium/yellow-garden-spider.webp",
 "Golden Silk Spider":"cd_assets/bestiarium/golden-silk-spider.webp",
 "Giant White Bison":"cd_assets/bestiarium/giant-white-bison.webp",
 "Green Sea Turtle":"cd_assets/bestiarium/green-sea-turtle.webp",
 "Armadillo":"cd_assets/bestiarium/armadillo.webp",
 "Collared Peccary":"cd_assets/bestiarium/collared-peccary.webp",
 "Rattlesnake":"cd_assets/bestiarium/rattlesnake.webp",
 "Cobra":"cd_assets/bestiarium/cobra.webp",
 "Coyote":"cd_assets/bestiarium/coyote.webp",
 "Frilled-Neck Lizard":"cd_assets/bestiarium/frilled-neck-lizard.webp",
 "Jarback Crab":"cd_assets/bestiarium/jarback-crab.webp",
 "Toad":"cd_assets/bestiarium/toad.webp",
 "Red-Footed Tortoise":"cd_assets/bestiarium/red-footed-tortoise.webp",
 "Longlocked Bison":"cd_assets/bestiarium/longlocked-bison.webp",
 "Fer-de-Lance":"cd_assets/bestiarium/fer-de-lance.webp",
 "Red River Hog":"cd_assets/bestiarium/red-river-hog.webp",
 "Leopard":"cd_assets/bestiarium/leopard.webp",
 "Lion":"cd_assets/bestiarium/lion.webp",
 "Northern Copperhead Viper":"cd_assets/bestiarium/northern-copperhead-viper.webp",
 "Olive Ridley Sea Turtle":"cd_assets/bestiarium/olive-ridley-sea-turtle.webp",
 "Burrowing Salamander":"cd_assets/bestiarium/burrowing-salamander.webp",
 "Leopard Tortoise":"cd_assets/bestiarium/leopard-tortoise.webp",
 "Phoenix":"cd_assets/bestiarium/phoenix.webp",
 "Puma":"cd_assets/bestiarium/puma.webp",
 "Vine Deer":"cd_assets/bestiarium/vine-deer.webp",
 "Rainbow Boa":"cd_assets/bestiarium/rainbow-boa.webp",
 "Roe Deer":"cd_assets/bestiarium/roe-deer.webp",
 "Reindeer":"cd_assets/bestiarium/reindeer.webp",
 "Giant Deer":"cd_assets/bestiarium/giant-deer.webp",
 "Giant Crocodile":"cd_assets/bestiarium/giant-crocodile.webp",
 "Rosehorn Deer":"cd_assets/bestiarium/rosehorn-deer.webp",
 "Red Panda":"cd_assets/bestiarium/red-panda.webp",
 "Red-Feathered Raptor":"cd_assets/bestiarium/red-feathered-raptor.webp",
 "Red-Tailed Boa":"cd_assets/bestiarium/red-tailed-boa.webp",
 "Sandwalk Camel":"cd_assets/bestiarium/sandwalk-camel.webp",
 "Shadow Harpy":"cd_assets/bestiarium/shadow-harpy.webp",
 "Turtle":"cd_assets/bestiarium/turtle.webp",
 "Platypus":"cd_assets/bestiarium/platypus.webp",
 "Snapping Turtle":"cd_assets/bestiarium/snapping-turtle.webp",
 "Snail":"cd_assets/bestiarium/snail.webp",
 "Snowfield Reindeer":"cd_assets/bestiarium/snowfield-reindeer.webp",
 "Snowfield Fox":"cd_assets/bestiarium/snowfield-fox.webp",
 "Snowfield Rabbit":"cd_assets/bestiarium/snowfield-rabbit.webp",
 "Snowfield Weasel":"cd_assets/bestiarium/snowfield-weasel.webp",
 "Black Lion":"cd_assets/bestiarium/black-lion.webp",
 "Black-Tailed Rattlesnake":"cd_assets/bestiarium/black-tailed-rattlesnake.webp",
 "Hexe Brimstoneback Crab":"cd_assets/bestiarium/hexe-brimstoneback-crab.webp",
 "Silver Fang":"cd_assets/bestiarium/silver-fang.webp",
 "Scorpion":"cd_assets/bestiarium/scorpion.webp",
 "Sunglow Boa":"cd_assets/bestiarium/sunglow-boa.webp",
 "Spider":"cd_assets/bestiarium/spider.webp",
 "Porcupine":"cd_assets/bestiarium/porcupine.webp",
 "Ibex":"cd_assets/bestiarium/ibex.webp",
 "Sulcata Tortoise":"cd_assets/bestiarium/sulcata-tortoise.webp",
 "Skunk":"cd_assets/bestiarium/skunk.webp",
 "Freshwater Crab":"cd_assets/bestiarium/freshwater-crab.webp",
 "Tiger":"cd_assets/bestiarium/tiger.webp",
 "Clawed Bear":"cd_assets/bestiarium/clawed-bear.webp",
 "Two-Humped Camel":"cd_assets/bestiarium/two-humped-camel.webp",
 "Loggerhead Sea Turtle":"cd_assets/bestiarium/loggerhead-sea-turtle.webp",
 "Timber Rattlesnake":"cd_assets/bestiarium/timber-rattlesnake.webp",
 "Forest Rabbit":"cd_assets/bestiarium/forest-rabbit.webp",
 "Feathered Weasel":"cd_assets/bestiarium/feathered-weasel.webp",
 "Elk":"cd_assets/bestiarium/elk.webp",
 "Warthog":"cd_assets/bestiarium/warthog.webp",
 "Raccoon":"cd_assets/bestiarium/raccoon.webp",
 "Water Deer":"cd_assets/bestiarium/water-deer.webp",
 "White Elk":"cd_assets/bestiarium/white-elk.webp",
 "White Bear":"cd_assets/bestiarium/white-bear.webp",
 "White Bison":"cd_assets/bestiarium/white-bison.webp",
 "White Moose":"cd_assets/bestiarium/white-moose.webp",
 "Snowwhite Deer":"cd_assets/bestiarium/snowwhite-deer.webp",
 "White Lion":"cd_assets/bestiarium/white-lion.webp",
 "White-Scaled Crocodile":"cd_assets/bestiarium/white-scaled-crocodile.webp",
 "Weasel":"cd_assets/bestiarium/weasel.webp",
 "Meadow Copperhead Viper":"cd_assets/bestiarium/meadow-copperhead-viper.webp",
 "Swift Wolf":"cd_assets/bestiarium/swift-wolf.webp",
 "Wombat":"cd_assets/bestiarium/wombat.webp",
 "Desert Fox":"cd_assets/bestiarium/desert-fox.webp",
 "Desert Rabbit":"cd_assets/bestiarium/desert-rabbit.webp",
 "Desert Cat":"cd_assets/bestiarium/desert-cat.webp",
 "Desert Snake":"cd_assets/bestiarium/desert-snake.webp",
 "Desert Porcupine":"cd_assets/bestiarium/desert-porcupine.webp",
 // Nachtrag 09.11.2026: Spielbilder mit abweichendem Dateinamen (Lexikon, Maulwurf und Spinnenläufer aus Item-Icons), KI-Mix 2x
 "Muskrat":"cd_assets/bestiarium/muskrat.webp",
 "Bison":"cd_assets/bestiarium/bison.webp",
 "Chipmunk":"cd_assets/bestiarium/chipmunk.webp",
 "Pronghorn":"cd_assets/bestiarium/pronghorn.webp",
 "Camel":"cd_assets/bestiarium/camel.webp",
 "Iguana":"cd_assets/bestiarium/iguana.webp",
 "Mole":"cd_assets/bestiarium/mole.webp",
 "Hippopotamus":"cd_assets/bestiarium/hippopotamus.webp",
 "Opossum":"cd_assets/bestiarium/opossum.webp",
 "Snowfield Chipmunk":"cd_assets/bestiarium/snowfield-chipmunk.webp",
 "Goanna":"cd_assets/bestiarium/goanna.webp",
 "White Tiger":"cd_assets/bestiarium/white-tiger.webp",
 "Centipede":"cd_assets/bestiarium/centipede.webp",
 "House Centipede":"cd_assets/bestiarium/house-centipede.webp",
 "Acid Spider":"cd_assets/bestiarium/acid-spider.webp",
 // DLC-Meereskreaturen (09.11.2026): Lexikonbilder aus den Spieldateien (knowledgeimage, eigener PAZ-Leser)
 "Giant Hydrothermal Salamander":"cd_assets/dlc/kreaturen/giant-hydrothermal-salamander.webp",
 "Hydrothermal Salamander":"cd_assets/dlc/kreaturen/hydrothermal-salamander.webp",
 "Giant Manta Ray":"cd_assets/dlc/kreaturen/giant-manta-ray.webp",
 "Angel Shark":"cd_assets/dlc/kreaturen/angel-shark.webp",
 "Hammerhead Shark":"cd_assets/dlc/kreaturen/hammerhead-shark.webp",
 "Eagle Ray":"cd_assets/dlc/kreaturen/eagle-ray.webp",
 "Megalodon":"cd_assets/dlc/kreaturen/megalodon.webp",
 "Sea Serpent":"cd_assets/dlc/boss-sea-serpent.webp",
 "Siren":"cd_assets/dlc/kreaturen/siren.webp",
 "Jellyfish":"cd_assets/dlc/kreaturen/jellyfish.webp",
 "Electric Jellyfish":"cd_assets/dlc/kreaturen/electric-jellyfish.webp",
 "Venomous Jellyfish":"cd_assets/dlc/kreaturen/venomous-jellyfish.webp",
 "Giant Jellyfish":"cd_assets/dlc/kreaturen/giant-jellyfish.webp",
 "Giant Electric Jellyfish":"cd_assets/dlc/kreaturen/giant-electric-jellyfish.webp",
 "Giant Venomous Jellyfish":"cd_assets/dlc/kreaturen/giant-venomous-jellyfish.webp",
 "King Crab":"cd_assets/dlc/kreaturen/king-crab.webp",
 "Snow Crab":"cd_assets/dlc/kreaturen/snow-crab.webp",
 "Coralback Crab":"cd_assets/dlc/kreaturen/coralback-crab.webp",
 "Pearl Moss Crocodile":"cd_assets/dlc/kreaturen/pearl-moss-crocodile.webp",
 "Hydrothermal Turtle":"cd_assets/dlc/kreaturen/hydrothermal-turtle.webp",
 "Pearl Octopus":"cd_assets/dlc/kreaturen/hydrothermal-octopus.webp",
 "Scaly-Foot Snail":"cd_assets/dlc/kreaturen/scaly-foot-snail.webp",
 "Spotted Seal":"cd_assets/dlc/kreaturen/spotted-seal.webp"
};
const ENEMIES={
 wild:[
  {name:"Wolf",de:"Wolf",region:"Westliches Pywel",drops:"Kleiner Knochen, Langes Fell, Deftiges Fleisch, Fang",note:"Rudeljäger mit hoher Ausdauer und Intelligenz — testet Beute erst auf Schwächen und greift dann koordiniert an. Wird von den Sandzahn-Marodeuren als Reittier genutzt."},
  {name:"Bear",de:"Bär",region:"Ganz Pywel außer Crimson Desert",drops:"Großer Knochen, Dicke Tierhaut, Zähes Fleisch, Fang; seltener: Honig, Bärengallenblase, Alphabären-Mütze, Bärenfellumhang",tipp:"Fights back hard when farmed — bring provisions. Can be ridden, but not permanently tamed.",note:"Apex predator at the top of Pywel's food chain — despite its cute looks, it dominates the ecosystem."},
  {name:"Boar",de:"Wildschwein",region:"Ganz Pywel außer Crimson Desert",drops:"Kleiner Knochen, Langes Fell, Deftiges Fleisch, Fang",note:"Wildschwein mit langen, gebogenen Hauern für Kraftproben gegen Rivalen. Die Wilder Reißer reiten Eber als Reittiere."},
  {name:"Deer",de:"Hirsch",region:"Ganz Pywel außer Crimson Desert",drops:"Kleiner Knochen, Kurzes Fell, Deftiges Fleisch, Langhorn",note:"Non-aggressive herd animal and popular hunting target — males carry multi-pointed antlers."},
  {name:"Fox",de:"Fuchs",region:"Südliches Pywel",drops:"Kleiner Knochen, Dünnes Fell, Mageres Fleisch",note:"Anpassungsfähiger Beutegreifer nahe Siedlungen (stiehlt Vieh); tappt dank seiner Schläue selten in Fallen. Varianten: Schneefuchs, Wüstenfuchs."},
  {name:"Goat",de:"Ziegenbock",region:"Ganz Pywel",drops:"Kleiner Knochen, Kurzes Fell, Deftiges Fleisch, Kurzes Horn",note:"Survivor in harsh environments — provides milk, meat, wool and leather."},
  {name:"Sheep",de:"Schaf",region:"Ganz Pywel",drops:"Kleiner Knochen, Kurzes Fell, Deftiges Fleisch, Kurzes Horn, Wolle",note:"Wichtigstes Nutztier der Bewohner Pywels — einzige Wildtier-Quelle für Wolle (Skinning)."},
  {name:"Cow",de:"Kuh",region:"Ganz Pywel",drops:"Großer Knochen, Kurzes Fell, Zartes Fleisch, Kurzes Horn",note:"Most common livestock — muscular draft and work animal with distinctive horns."},
  {name:"Highland Cow",de:"Hochland-Bulle",region:"Pailune, Hernand",drops:"Großer Knochen, Kurzes Fell, Zartes Fleisch, Kurzes Horn",note:"Cattle breed with long forelocks; the dense, wavy coat protects against cold. Gentle despite its long horns and therefore a popular farm animal. Has its own Knowledge entry; not a registrable mount."},
  {name:"White-Striped Longhorn",de:"Weißstreifen-Langhorn",region:"Pailune",drops:"Großer Knochen, Kurzes Fell, Zartes Fleisch, Kurzes Horn",note:"Bovine with conspicuously curved horns and bright white stripes in its coat; fends off predators with horn thrusts. Has its own Knowledge entry; not a registrable mount."},
  {name:"Rhinoceros",de:"Nashorn",region:"Crimson Desert",drops:"Großer Knochen, Dicke Tierhaut, Zähes Fleisch, Elfenbein",note:"Einzelgänger mit panzerartiger Haut, aber empfindlichem Gemüt — schützt sich mit Schlamm vor der Sonne. Elfenbein-Quelle."},
  {name:"Elephant",de:"Elefant",region:"Demeniss (Wildlife Park)",drops:"Großer Knochen, Dicke Tierhaut, Zähes Fleisch, Elfenbein",note:"Gentle, highly intelligent large animal from a distant land — remembers places and recognizes people."},
  {name:"Hedgehog",de:"Igel",region:"Hernand",drops:"Kleiner Knochen, Dünnes Fell, Mageres Fleisch",tipp:"Golden Apples sieht laut Item-Beschreibung nur der Igel: auf den Boden statt in die Bäume achten — schimmert ein Licht auf dem Rücken eines Igels, ihm folgen. Laut Guides tragen solche Igel den Goldenen Apfel sichtbar auf dem Rücken (laut einem Guide u.a. beim Graufels-Steg an Straße und Flussufern, meist 16–19 Uhr Spielzeit; Fextralife nennt für alle Varianten nur Hernand ohne feste Orte): Igel mit einem Pfeil beschießen, dann den heruntergefallenen Apfel mit aufgesetzter Maske stehlen. Goldener Apfel ist Zutat des Gold-Bar-Rezepts im Hexen-Workshop (1 Goldener Apfel + 3 Golderz).",note:"Klein, aber durch dichte Stacheln gut geschützt; beim Dauerfressen bleiben Früchte auf den Stacheln hängen — daher sechs Erscheinungsbilder: normal sowie Apfel, Pilz, Traube, Orange und Goldener Apfel (Fextralife; questlog führt sechs Igel-Datensätze, aber ohne Variantennamen)."},
  {name:"Hyena",de:"Hyäne",region:"Crimson Desert (u.a. Hyena Den)",drops:"Kleiner Knochen, Langes Fell, Deftiges Fleisch, Fang",note:"Grausames Raubtier, das die Wüste beherrscht — oft als reiner Aasfresser verkannt, jagt aber weit häufiger selbst; das Weibchen ist größer und aggressiver und führt das Rudel. Das Rudel um Skevald the Carrion King (Boss) terrorisiert die Bewohner von Tommaso; die Helms setzen Hyänen als Kampftiere ein (Helms-Hyäne)."}
,
 // Hauptspiel-Abgleich 09.11.2026: Tiere mit Lexikoneintrag, die hier fehlten; Notizen in eigenen Worten nach den Lexikontexten, Drops ohne Datensatz.
  {name:"Antelope",de:"Antilope",region:"Crimson Desert (Wüste), Demeniss",drops:"—",note:"Hirschart der trockenen Steppen mit so scharfem Blick, dass sie bewegte Steine von Weitem erkennt und bei Gefahr sofort reagiert. Manchmal kommen weiße Tiere zur Welt. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Beaver",de:"Biber",region:"Fundort nicht erfasst",drops:"—",note:"Lebt an Land und im Wasser gleichermaßen. Seine Nagezähne wachsen ständig nach, damit nagt er mühelos Holz. Seine Bauten dienen anderen Tieren als Unterschlupf und sollen das Wasser säubern. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Muskrat",de:"Bisam",region:"Fundort nicht erfasst",drops:"—",note:"Rattenähnliches Tier mit starkem Eigengeruch, das seine Nester unter Wasser baut. Seine Neugier treibt es aber eher zu Abenteuern als ins Nest. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Bison",de:"Bison",region:"Crimson Desert (Wüste)",drops:"—",note:"Rind, das in Herden durch die Wüste zieht, mit gewaltigem Kopf, rundem Schulterhöcker und rauem, dichtem Fell. Es passt offenbar die Herdengröße der Jahreszeit an. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Blue Whale",de:"Blauwal",region:"Fundort nicht erfasst",drops:"—",note:"Einer der größten Bewohner Pywels mit langem, stromlinienförmigem Körper und bläulich grauer Haut. Trotz der Größe gleitet er anmutig durchs Wasser; einer Legende nach versteht er Menschensprache. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Buffalo",de:"Büffel",region:"Delesyia",drops:"—",note:"Kräftiges, muskulöses Rind für heiße Klimazonen und Feuchtgebiete. Es zieht schwere Lasten und pflügt Felder, daher ist es in Landwirtschaft und Alltag vielseitig im Einsatz. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Chameleon",de:"Chamäleon",region:"Fundort nicht erfasst",drops:"—",note:"Eidechse, die mit der Umgebung verschmilzt. Sie wirkt zunächst wie ein gewöhnliches grünes Reptil, hat aber unabhängig bewegliche Augen und kann die Hautfarbe wechseln. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Badger",de:"Dachs",region:"Fundort nicht erfasst",drops:"—",note:"Kräftiger Dachs mit kurzen Beinen und schwarz-weißen Streifen. Er legt weit verzweigte Baue an, die über Generationen bewohnt werden. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Diamondback Rattlesnake",de:"Diamant-Klapperschlange",region:"Fundort nicht erfasst",drops:"—",note:"Größte Klapperschlange, die mit jeder Häutung weiterwächst. Einer Legende nach stecken in ihrer Rassel die Seelen der von ihr getöteten Opfer. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Mountain Goat",de:"Dickhornschaf",region:"Ganz Pywel außer Crimson Desert (Wüste)",drops:"—",note:"Schafart karger Gebirge. Die Männchen schützen die Herde mit großen, gebogenen Hörnern. Trotz des Namens ist es eine eigene Art, die weder Schaf noch Ziege ist. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Genyornis",de:"Donnervogel",region:"Fundort nicht erfasst",drops:"—",note:"Massiger Vogel mit breitem Rumpf, kräftigen Beinen und dickem, gebogenem Schnabel für harte Stängel und Früchte. Meist gemächlich, schlägt aber blitzschnell zu, sobald er Beute sieht. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Red Squirrel",de:"Eichhörnchen",region:"Lebensraum: Wald (laut Spieltext)",drops:"—",note:"Wortkarges Waldtier mit glänzendem Fell und buschigem Schwanz, das vorwiegend auf Bäumen lebt. Es frisst Nahrung lieber sofort, statt sie zu lagern, und soll gut schwimmen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Moose",de:"Elch",region:"Pailune, Hernand",drops:"—",note:"Hirsch der rauen, verschneiten Berge mit mächtigem Geweih und harten Hufen, dessen Schwachstelle die Nase ist. Schlaue Raubtiere zielen gezielt darauf. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Chipmunk",de:"Erdhörnchen",region:"Pailune",drops:"—",note:"Lebhaftes Waldtier, das in den dehnbaren Backen viele Samen transportiert und sie, weil es nicht alle auf einmal fressen kann, im Boden vergräbt. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Meerkat",de:"Erdmännchen",region:"Fundort nicht erfasst",drops:"—",note:"Kundschaftet Feinde aus: Es lebt in selbst gegrabenen Bauen und richtet sich am Eingang auf den Hinterbeinen auf. Die Gruppe sucht gemeinsam Nahrung und hält nach Raubtieren Ausschau. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Donkey",de:"Esel",region:"Ganz Pywel außer Delesyia",drops:"—",note:"Stilles, verlässliches Arbeitstier, ähnlich einem kurzbeinigen Pferd, aber ausdauernder. Es ist anpassungsfähig, kommt in Bergen wie Wüsten zurecht und trägt oft schwere Lasten. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Rat",de:"Feldmaus",region:"Hernand",drops:"—",note:"Kluges, kleines Tier mit überraschend niedlichem Aussehen, das im Schatten mit den Menschen zusammenlebt. Man trifft es vor allem an engen, feuchten Orten wie der Kanalisation. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Pronghorn",de:"Gabelantilope",region:"Crimson Desert (Wüste)",drops:"—",note:"Hirschart, die Raubtieren in hohem Tempo entkommt. Bemerkt ein Tier eine Gefahr, sträubt es die weißen Schwanzhaare, die Herde ahmt das nach und warnt so die ganze Gruppe. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Gazelle",de:"Gazelle",region:"Crimson Desert (Wüste)",drops:"—",note:"Schlanke, langbeinige Hirschart der Wüste mit auffälligen Hörnern. Sie deckt ihren Flüssigkeitsbedarf selbst mit wenig Gras und wird oft mit der Antilope verwechselt. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Poison Frog",de:"Giftfrosch",region:"Fundort nicht erfasst",drops:"—",note:"Amphibie mit auffällig leuchtenden Farben, die vor ihrer starken Giftigkeit warnen. Trotz kleiner Größe ist das Gift tödlich, darum jagen nur wenige Feinde sie. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Flying Squirrel",de:"Gleithörnchen",region:"Lebensraum: Wald (laut Spieltext)",drops:"—",note:"Gleitet zwischen Bäumen durch den Wald, indem es die Flughäute unter den Achseln ausbreitet. Der lange Schwanz hilft beim Lenken und Balancieren im Flug. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Giant White Bison",de:"Großes weißes Bison",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein Bison mit fast heilig wirkendem weißem Fell, das als Kind von Schnee und Wind gilt. Sein zermahlenes Horn soll jede Krankheit heilen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Green Sea Turtle",de:"Grüne Meeresschildkröte",region:"Lebensraum: Meer (laut Spieltext)",drops:"—",note:"Meeresschildkröte des warmen Wassers mit flossenartigen Beinen, die sich wie Flügel bewegen, und stromlinienförmigem Panzer. Sie liest Meeresströmungen und gleitet friedlich dahin. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Armadillo",de:"Gürteltier",region:"Fundort nicht erfasst",drops:"—",note:"Gepanzertes Tier. Der Panzer hält menschlichen Waffen nicht stand, schützt aber gut vor natürlichen Feinden. Bei Gefahr rollt es sich zu einer geschlossenen Kugel zusammen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Collared Peccary",de:"Halsbandpekari",region:"Fundort nicht erfasst",drops:"—",note:"Geselliges, schweineähnliches Herdentier, benannt nach seiner schalartigen Zeichnung. Sehr sozial, man sieht es selten ohne seine Herde. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Camel",de:"Kamel",region:"Crimson Desert (Wüste)",drops:"—",note:"Tier mit markanten Höckern, in denen nährstoffreiches Fett für trockene Umgebungen gespeichert wird. Verschließbare Nasenlöcher und lange Wimpern schützen in der Wüste vor Sand. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Rattlesnake",de:"Klapperschlange",region:"Fundort nicht erfasst",drops:"—",note:"Schlange, die mit dem Schwanz ein markantes Warngeräusch erzeugt. Dank hervorragender Tarnung ist sie im Hinterhalt besonders stark. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Cobra",de:"Kobra",region:"Fundort nicht erfasst",drops:"—",note:"Schlange mit kronenartigem Kamm und gutem Seh- und Geruchssinn. Bedroht, richtet sie sich auf und spreizt den flachen Kamm am Hals. Sie jagt vor allem andere Schlangen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Coyote",de:"Kojote",region:"Pailune",drops:"—",note:"Schlanker, wendiger Jäger mit buschigem Schwanz und je nach Umgebung unterschiedlich gefärbtem Fell. Er pirscht sich unbemerkt an die Beute heran und gilt als klug und anpassungsfähig. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Frilled-Neck Lizard",de:"Kragenechse",region:"Fundort nicht erfasst",drops:"—",note:"Eidechse mit auffälliger Halskrause. Bei Bedrohung stellt sie diese auf, sperrt das Maul auf, um größer zu wirken, und flüchtet auf zwei Beinen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Toad",de:"Kröte",region:"Fundort nicht erfasst",drops:"—",note:"Landliebende Amphibie, froschähnlich, aber massiger und trüber gefärbt. Sie hüpft träge und bläht sich auf, um über die Haut Gift abzugeben und Feinde abzuwehren. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Red-Footed Tortoise",de:"Köhlerschildkröte",region:"Delesyia",drops:"—",note:"Auffällig gefärbte Schildkröte mit roten oder orangefarbenen Mustern an Beinen und Kopf. Allesfresser mit Vorliebe für süße Früchte. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Longlocked Bison",de:"Langhaarbison",region:"Pailune",drops:"—",note:"Rind der verschneiten Ebenen mit so langem, dichtem Fell, dass es harte Winter übersteht. Das Fell hält warm und lässt Schnee abrutschen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Fer-de-Lance",de:"Lanzenotter",region:"Fundort nicht erfasst",drops:"—",note:"Schlange mit kunstvoller, gefleckter Zeichnung. Sie nistet nahe menschlicher Siedlungen, ist aggressiv und tötet kleine Beutetiere blitzschnell, daher ist Vorsicht geboten. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Red River Hog",de:"Legendäres Flussschwein",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein Schwein, das als Unheilsbote gilt. Es stürmt Feinde so schnell an, dass es sie wegschleudert. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Iguana",de:"Leguan",region:"Crimson Desert (Wüste), Hernand",drops:"—",note:"Scheue, bunte Eidechse mit langem Schwanz, die gut auf Äste und Steine klettert. Bei Gefahr wirft sie den Schwanz ab und flieht. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Leopard",de:"Leopard",region:"Demeniss (Tierpark)",drops:"—",note:"Tödlicher Räuber mit prächtigem Fellmuster, hervorragender Kletterer und meist Einzelgänger. Er soll aus einem fernen, unbekannten Land stammen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Lion",de:"Löwe",region:"Demeniss (Tierpark)",drops:"—",note:"Kraftvolles Raubtier, dessen beste Zeiten vorbei sind. Es zermalmt Knochen im Ganzen. Einst herrschte es über die Ebenen, doch der Mensch hat es fast ausgerottet. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Mole",de:"Maulwurf",region:"Fundort nicht erfasst",drops:"—",note:"Wühlt sich frei durch den Untergrund, mit schaufelartigen Vorderpfoten. Trotz schwacher Augen spürt es Beute per Geruchssinn auf. Seine Tunnel belüften den Boden. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Hippopotamus",de:"Nilpferd",region:"Demeniss (Tierpark)",drops:"—",note:"Massiges, im Wasser überraschend flinkes Tier, optisch schweineähnlich, aber viel aggressiver. Es verbringt die meiste Zeit im Wasser und soll aus einem fernen, unbekannten Land stammen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Northern Copperhead Viper",de:"Nördlicher Kupferkopf",region:"Lebensraum: Wald (laut Spieltext)",drops:"—",note:"Giftschlange, die lautlos tötet. Ihre Bänderung tarnt sie zwischen Laub und Geröll am Waldboden. Das Gift ist vergleichsweise schwach, der Biss aber trotzdem sehr schmerzhaft. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Olive Ridley Sea Turtle",de:"Oliv-Bastardschildkröte",region:"Lebensraum: Meer (laut Spieltext)",drops:"—",note:"Schildkröte mit olivfarbenem Panzer, der sich im Bewuchs und Schatten unter Wasser tarnt. Trotz kleinem, flachem Körper taucht sie in tiefe, dunkle Gewässer und schwimmt unermüdlich. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Burrowing Salamander",de:"Olm",region:"Delesyia (an Regentagen überall)",drops:"—",note:"Amphibie, die meist unter der Erde lebt, sich mit kräftigen Beinen durchs Erdreich gräbt und Beute per Tast- und Geruchssinn findet. Sie atmet über die feuchte Haut, daher ist es in ihrem Bau feucht. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Opossum",de:"Opossum",region:"Fundort nicht erfasst",drops:"—",note:"Wirkt mit langer Schnauze und scharfen Zähnen bedrohlich, ist aber scheu und greift nie von sich aus an. Bei plötzlicher Gefahr stellt es sich tot. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Leopard Tortoise",de:"Pantherschildkröte",region:"Fundort nicht erfasst",drops:"—",note:"Schildkröte mit schwarz geflecktem Panzer, der an Leopardenfell erinnert. Sie frisst nur Pflanzen und ist so sanftmütig, dass sie sich nicht einmal gegen Angriffe wehrt. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Phoenix",de:"Phönix",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein goldener Vogel, der laut Sage nie endgültig stirbt und beim Ausbreiten der Flügel wie die Sonne strahlt. Sein Auftauchen gilt als Zeichen für das nahende Weltende. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Puma",de:"Puma",region:"Fundort nicht erfasst",drops:"—",note:"Wilde Bestie, die sich anschleicht und Beute mit Kraft überwältigt. Mit biegsamem Körper und kräftigen Hinterbeinen springt sie enorm hoch. Der Einzelgänger verteidigt ein großes Revier. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Vine Deer",de:"Rankenhirsch",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein Hirsch, der den Lauf der Zeit kontrollieren soll. Die Blumen an seinem Geweih wechseln mit den Jahreszeiten als Sinnbild des Kreislaufs der Natur. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Rainbow Boa",de:"Regenbogenboa",region:"Fundort nicht erfasst",drops:"—",note:"Besonders prächtige Boa, deren Schuppen im Licht regenbogenartig schimmern, weil sich das Licht an winzigen Strukturen bricht. Wie andere Boas ist sie aggressiv. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Roe Deer",de:"Reh",region:"Fundort nicht erfasst",drops:"—",note:"Hirschart mit kleinem Geweih, auch bei den Männchen, und kleinen Rudeln. Trotz guter Sinne und Wendigkeit läuft das neugierige Tier oft vor Wagen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Reindeer",de:"Rentier",region:"Pailune, Hernand",drops:"—",note:"Wichtiges Nutztier kalter Regionen mit auffällig schönem Geweih. Es liefert Fleisch, Leder und Milch und hilft gezähmt beim Transport von Menschen und Lasten. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Giant Deer",de:"Riesenhirsch",region:"Kharonso",drops:"—",note:"Massiger Hirsch mit weit größerem Geweih als andere Arten. Schon von Weitem sichtbar, wirkt er aus der Nähe durch seine Statur überwältigend. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Giant Crocodile",de:"Riesenkrokodil",region:"Crimson Desert (Wüste), Demeniss",drops:"—",note:"Räuber und Herrscher der Feuchtgebiete mit einer Mähne vom Rücken bis zum Schwanz, die an ein Segel erinnert. Äußerst aggressiv, greift er Tiere und Menschen auch ohne Hunger an. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Rosehorn Deer",de:"Rosenhornhirsch",region:"Lebensraum: Wald (laut Spieltext)",drops:"—",note:"Sanfter Waldhirsch mit mächtigem, spitzem Geweih. Er springt über hohe Mauern, ist auf Bergpfaden trittsicher und ausdauernd und damit ein sehr nützliches Reittier. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Red Panda",de:"Roter Panda",region:"Fundort nicht erfasst",drops:"—",note:"Rötliches Tier mit weißer Gesichtszeichnung, das sich zum Schlafen in den dicken, geringelten Schwanz wickelt wie in eine Decke. So hält es bei Kälte seine Körperwärme. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Red-Tailed Boa",de:"Rotschwanzboa",region:"Fundort nicht erfasst",drops:"—",note:"Die stärkste Boa. Sie legt sich um den Brustkorb der Beute und zieht bei jedem Ausatmen fester zu, bis nach zwei bis drei Wiederholungen keine Luft mehr bleibt. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Sandwalk Camel",de:"Sandläuferkamel",region:"Lebensraum: Wüste (laut Spieltext)",drops:"—",note:"An extreme Wüstenhitze angepasst. Der einzelne Höcker speichert Fett für lange Zeit ohne Wasser und Nahrung, die breiten Hufe verhindern das Einsinken im weichen Dünensand. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Turtle",de:"Schildkröte",region:"Demeniss, Delesyia",drops:"—",note:"Reptil mit hartem Knochenpanzer, der wie eine Rüstung schützt. Die Nahrung reicht je nach Art von rein pflanzlich bis zu allesfressend. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Platypus",de:"Schnabeltier",region:"Fundort nicht erfasst",drops:"—",note:"Seltsames Tier mit flachem Entenschnabel, Schwimmhäuten und breitem Schwanz, der es im Wasser antreibt. Es legt Eier und gibt trotzdem Milch. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Snapping Turtle",de:"Schnappschildkröte",region:"Delesyia",drops:"—",note:"Große, aggressive Süßwasserschildkröte mit kräftigen Kiefern, spitzem Panzer und einem wurmartigen Zungenorgan, das Fische anlockt. Allesfresser mit Wasserpflanzen, Fischen und Wirbellosen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Snail",de:"Schnecke",region:"Fundort nicht erfasst",drops:"—",note:"Ruhiges Tier mit hartem, spiralförmigem Gehäuse, das vor Stößen und Austrocknung schützt. Es bewegt sich langsam auf schleimigem Fuß und frisst Laub, Stängel und Obst. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Snowfield Reindeer",de:"Schnee-Rentier",region:"Pailune, Hernand",drops:"—",note:"Rentier mit weißem Leder, das sich sonst kaum von normalen Rentieren abhebt. Seine Nase wärmt die Atemluft vor, bevor die Kälte die Lungen erreicht, so übersteht es noch größeren Frost. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Snowfield Fox",de:"Schneefuchs",region:"Lebensraum: Schneefelder (laut Spieltext)",drops:"—",note:"Weißer Fuchs der Eisgebiete, der im Schnee fast unsichtbar ist und ohne Laut jagt. Sein dichtes Winterfell lässt ihn auch strengste Kälte überstehen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Snowfield Rabbit",de:"Schneehase",region:"Pailune",drops:"—",note:"Kaninchenart kalter Gebiete. Große, dicht behaarte Hinterpfoten helfen im Schnee und halten warm. Sie springt hoch und ist schnell genug, um Raubtieren zu entkommen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Snowfield Chipmunk",de:"Schneehörnchen",region:"Lebensraum: Schneefelder (laut Spieltext)",drops:"—",note:"Erdhörnchen, das durch verschneite Wälder streift. Es hält lange Winterschlaf, senkt dabei die Körpertemperatur fast auf den Gefrierpunkt und frisst Samen, Beeren und kleine Pflanzen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Snowfield Weasel",de:"Schneewiesel",region:"Lebensraum: Schneefelder (laut Spieltext)",drops:"—",note:"Wiesel kalter Gegenden mit weißem Fell als Schneetarnung. Flink in Schnee und dichtem Unterholz, trotz geringer Größe ein geschickter Jäger. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Black Lion",de:"Schwarzer Löwe",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein mitternachtsschwarzer Löwe mit rot glühenden Augen, der als Strafe für Jäger gilt. Er soll wie ein Geist erscheinen und wieder verschwinden. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Black-Tailed Rattlesnake",de:"Schwarzschwanz-Klapperschlange",region:"Fundort nicht erfasst",drops:"—",note:"Giftigste Klapperschlange, am tiefschwarzen Schwanz erkennbar. Ihr Gift tötet große Tiere wie Menschen, dennoch greift sie Menschen nur selten an. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Silver Fang",de:"Silberzahn",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein Wolf, der Eindringlinge im Wald töten soll und bleich unheilvoll leuchtet. Seine Opfer sollen vor seinem Bau zu Giftpflanzen werden. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Sunglow Boa",de:"Sonnenboa",region:"Fundort nicht erfasst",drops:"—",note:"Strahlendste Boa mit fast blendenden Farben und Zeichnungen. Leuchtendes Gelb und Orange ohne dunkle Töne verleihen ihr ein helles, lebendiges Aussehen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Porcupine",de:"Stachelschwein",region:"Crimson Desert (Wüste)",drops:"—",note:"Verteidigt sich offensiv: Bei Bedrohung schlägt es blitzschnell mit den Stacheln zurück, was selbst Raubtieren gefährlich wird. Trotz aggressiven Wesens greift es Menschen selten an. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Ibex",de:"Steinbock",region:"Pailune",drops:"—",note:"Edle Bergziege mit langen, geschwungenen, gerillten Hörnern. Starke Beine und feste Hufe erlauben ihr, steile Klippen und gefrorenen Fels mühelos zu erklimmen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Sulcata Tortoise",de:"Sternschildkröte",region:"Crimson Desert (Wüste)",drops:"—",note:"Eine der größten Landschildkröten, in trockenen, glühend heißen Gebieten zu Hause. Kräftige Dornen an den Vorderbeinen helfen beim Graben, und sie hält extreme Trockenheit lange aus. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Skunk",de:"Stinktier",region:"Fundort nicht erfasst",drops:"—",note:"Auffällig schwarz-weißes Tier, das man nicht unterschätzen sollte. Zähne und Krallen sind nicht sehr scharf, doch sein starker Gestank bei Gefahr hält sogar Raubtiere fern, bevor es flieht. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Tiger",de:"Tiger",region:"Crimson Desert (Wüste)",drops:"—",note:"Gnadenloses Raubtier des Dschungels mit schwarzen Streifen auf goldenem Fell als Tarnung im Dickicht und explosiver Kraft. Er soll aus dem fernen Osten übers Meer nach Pywel gekommen sein. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Clawed Bear",de:"Tintenklauenbär",region:"Fundort nicht erfasst",drops:"—",note:"Gewaltiger, enorm starker Bär mit tiefschwarzem, grobem Fell, das sogar Waffen abwehrt. Er prescht auch mit Reiter schnell vor, und seine Pranken machen Schilde nutzlos. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Two-Humped Camel",de:"Trampeltier",region:"Crimson Desert (Wüste)",drops:"—",note:"Kamel mit zwei Höckern und großer Ausdauer, das selbst mit schwerer Last weite Strecken schafft. Die Höcker schrumpfen, wenn die Vorräte aufgebraucht sind, und füllen sich beim Fressen wieder. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Loggerhead Sea Turtle",de:"Unechte Karettschildkröte",region:"Fundort nicht erfasst",drops:"—",note:"Meeresschildkröte mit kräftigem Kiefer, der Krebs- und Weichtiere zerdrückt. Zur Eiablage finden die Weibchen dank starkem Orientierungssinn zu ihrem Heimatstrand zurück. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Timber Rattlesnake",de:"Wald-Klapperschlange",region:"Fundort nicht erfasst",drops:"—",note:"Die zurückhaltendste Klapperschlange, gelbbraun mit dunklen Querbändern und dadurch kaum zu sehen. Laut Spieltext tritt man deshalb leicht aus Versehen auf sie. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Forest Rabbit",de:"Waldhase",region:"Hernand, Demeniss",drops:"—",note:"Gut zu beobachtende Hasenart mit langen Ohren und flauschigem Schwanz, bei Kindern wegen ihres niedlichen Aussehens beliebt. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Feathered Weasel",de:"Waldwiesel",region:"Fundort nicht erfasst",drops:"—",note:"Ungewöhnliches Wiesel mit federartigem Fell, weshalb man es leicht für ein fliegendes Wesen hält. Große Ohren erfassen kleinste Bewegungen, scharfe Krallen wehren Feinde ab. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Elk",de:"Wapiti",region:"Pailune, Hernand",drops:"—",note:"Hirsch mit prächtigem Geweih und einer schalartigen Halsmähne, der anders als gewöhnliche Hirsche kühle Gipfelregionen bevorzugt. Er wacht über die Berge. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Goanna",de:"Waran",region:"Crimson Desert (Wüste), Demeniss",drops:"—",note:"Räuberischer Waran, der in vielen Lebensräumen zurechtkommt. Er spürt Beute über den Geruch auf, klettert an steilen Hängen und ist auch im Wasser flink. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Warthog",de:"Warzenschwein",region:"Crimson Desert (Wüste)",drops:"—",note:"Wüstenschwein, das in Familiengruppen umherzieht. Man erkennt es an den Hauern und dem Buckel auf der Stirn; bei der Futtersuche pflügt es den Boden um. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Raccoon",de:"Waschbär",region:"Ganz Pywel",drops:"—",note:"Kleiner, stets vorsichtiger Räuber mit schwarzer Augenmaske und geringeltem Schwanz. Klug genug, mit den Vorderpfoten Dinge zu handhaben oder Verschlüsse zu öffnen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Water Deer",de:"Wasserhirsch",region:"Lebensraum: Feuchtgebiete (laut Spieltext)",drops:"—",note:"Hirsch ohne Geweih, dafür mit langen, spitzen Eckzähnen. Guter Schwimmer, lebt meist in Feuchtgebieten und richtet bei den Bauern gelegentlich Schäden auf Feldern an. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"White Elk",de:"Weiß gemusterter Wapiti",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein Hirsch, der seit Jahrtausenden existieren soll. Er heißt „Weiser der Berge“, manche Stämme verehren ihn als Gottheit. Sein Anblick soll den Verstand schärfen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"White Bear",de:"Weißbär",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein riesiger Bär mit weißem Pelz. Der Sage nach war er einst ein Krieger, der verraten wurde, und Klingen wie Schilde sollen ihm nichts entgegensetzen können. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"White Bison",de:"Weißer Bison",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein weißer Bison, der zwischen Traum und Wirklichkeit wandeln soll und sich vom roten Sand abhebt. Wer seinen nebelartigen Atem einatmet, soll in tiefen Schlaf fallen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"White Moose",de:"Weißer Elch",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein weißer Hirsch, der wiedergeboren worden sein soll, um seinen Stamm zu schützen. Im Schneetreiben wirkt er eindrucksvoll; der Stamm ist längst untergegangen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Snowwhite Deer",de:"Weißer Hirsch",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein riesiger Hirsch in schneeweißem Fell, der aus dem Nebel geboren sein soll. Er erscheint der Sage nach, wenn ein friedliches Zeitalter beginnt. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"White Lion",de:"Weißer Löwe",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein Löwe mit blendend weißem Fell und blutroten Augen, der einst über Pywel geherrscht haben soll. Sein Gebrüll soll Bäume umstürzen lassen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"White Tiger",de:"Weißer Tiger",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein weißer Tiger mit schwarzen Streifen, der der Überlieferung nach ein ganzes Reich zerstört haben soll. Selbst andere Alpha-Tiger sollen sich vor ihm beugen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"White-Scaled Crocodile",de:"Weißschuppiges Krokodil",region:"Fundort nicht erfasst",drops:"—",note:"Legendäres Jagdtier: ein Krokodil, das einst König eines antiken Reiches gewesen und durch einen Fluch verwandelt worden sein soll. Es bewacht angeblich noch heute die Ruinen seiner Festung. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Weasel",de:"Wiesel",region:"Fundort nicht erfasst",drops:"—",note:"Wer es unterschätzt, wird bestraft: Der geschmeidige Körper dringt in enge Baue und Spalten, um Nager, Vögel und Insekten aufzuspüren. Es erlegt sogar Großwild wie Hirsche. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Meadow Copperhead Viper",de:"Wiesen-Kupferkopf-Viper",region:"Fundort nicht erfasst",drops:"—",note:"Nur schwach giftig, blufft aber: Gereizt lässt sie den Schwanz vibrieren und brummt. Fressfeinde verwechseln das oft mit einer Klapperschlange und suchen das Weite. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Swift Wolf",de:"Windpfadwolf",region:"Fundort nicht erfasst",drops:"—",note:"Riesiger Wolf, der Menschen mit einem Biss den Kopf abreißen könnte. Kaum zu zähmen, doch Würdige dürfen ihn reiten; mit Reiter bleibt er agil und läuft sicher durch Dunkelheit. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Wombat",de:"Wombat",region:"Fundort nicht erfasst",drops:"—",note:"Gräbt mit kräftigen Beinen und Krallen lange, komplexe Tunnel. Bei Gefahr versperrt es den Eingang mit dem Hinterteil. Sein würfelförmiger Kot markiert das Revier. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Desert Fox",de:"Wüstenfuchs",region:"Lebensraum: Wüste (laut Spieltext)",drops:"—",note:"Fuchs, der durch den Sand jagt. Große Ohren geben Wärme ab und fangen leiseste Geräusche der Beute auf. Verspielt und lebhaft, lebt er oft in Gruppen in verzweigten Höhlen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Desert Rabbit",de:"Wüstenhase",region:"Lebensraum: Wüste (laut Spieltext)",drops:"—",note:"Kaninchen der Wüstenhitze mit großen Ohren zur Temperaturregulierung und wüstenfarbenem Fell. Es ist vor allem nachts aktiv, um der Tageshitze auszuweichen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Desert Cat",de:"Wüstenkatze",region:"Crimson Desert (Wüste)",drops:"—",note:"Niedlich aussehende, aber tödliche Jägerin der Wüste. Sie gräbt tiefe Höhlen in die Dünen, hat sandfarbenes Fell an den Pfotensohlen und kommt monatelang ohne Wasser aus. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Desert Snake",de:"Wüstenschlange",region:"Lebensraum: Wüste (laut Spieltext)",drops:"—",note:"Anpassungsfähige, ungiftige Schlange trockener Wüstengebiete, bekannt als Schrecken der Giftschlangen. Dank starker Giftimmunität jagt sie diese geschickt. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Desert Porcupine",de:"Wüstenstachelschwein",region:"Lebensraum: Wüste (laut Spieltext)",drops:"—",note:"Stachelschwein, das Wüstenhitze aushält. Seine Fellfarbe hilft bei Temperaturregelung und Tarnung. Um der Tageshitze zu entgehen, ist es vor allem nachts aktiv. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."}
 ],
 kreaturen:[
  {name:"Wandershrub",de:"Grasklumpen",region:"Pywel (u.a. Haunted Hill)",drops:"Core-Drops: Sturmwind I, Eile I, Prüfungen I (je 5%)",tipp:"Perfekt getarnt als Gestrüpp — lauert reglos und stürmt im letzten Moment los. Die große Blitz-Variante greift mit Elektrizität an; auf dem Geisterhügel bewachen sie den Abyss-Nexus.",note:"Plant creature in small/large as well as Dry and Lightning variants."},
  {name:"Bismuth Oreback Crab",de:"Bismut-Erzrückenkrebs",region:"Crimson Desert; Farm-Spot: Drakesfall Castle (N von Hernand)",drops:"Bismuterz (100%), Abyss-Sphäre (30%), Zerstörung I/Einsicht I (je 5%), Zerstörung II (0,3%)",tipp:"Tarnt sich als unscheinbarer Metall-/Erzklumpen am Boden — zuerst mit Kraftfaust (R3) enttarnen, dann wird sie feindlich und angreifbar. Kontaktschaden ist nicht zu unterschätzen, Heil-Food mitnehmen. Beste frühe Abyss-Cell-Farmquelle: Burg Drachensturz (N von Hernand, an der Drachensturz-Schlucht, nahe Abyss-Schnellreisepunkt). Nur die kleinen Krabben killen — große töten lässt Hernands Soldaten das Gebiet besetzen und stoppt das Respawnen. Zum Respawnen wegreisen und zurück-schnellreisen oder am Lagerfeuer rasten.",note:"Grows bismuth crystals on its shell — armor and weapon at once, coveted by collectors."},
  {name:"Stoneback Crab",de:"Steinrückenkrebs",region:"Pywel-weit (auch Wüsten-Varianten)",drops:"Eisenerz (100%), Abyss-Sphäre (30%), Zerstörung I/Einsicht I (je 5%), Zerstörung II (0,3%)",note:"Trägt Steine verschiedener Größen auf dem Panzer und tauscht sie mit Artgenossen gegen besser passende; Varianten Klein/Mittel/Groß bis zur Königin der Steinrückenkrebse."},
  {name:"Harpy",de:"Harpyie",region:"Pailune (Karanda-Gebiet)",drops:"Harpyienfeder (50%); selten: Dandelion-Langschwert (1%)",note:"Fliegende Kreatur mit Frauenkopf und Vogelschwingen — verfolgt Eindringlinge ins Nest unerbittlich, sehr schnell, durchdringender Schrei. Auch als Schattenharpyie."},
  {name:"Webbed Spider",de:"Webespinne",region:"Hernand (Queen-Spider-Nester)",drops:"Spinnennetz (100%), Säurehaltiges Spinnengift (20%)",note:"Komplett in klebrige Netze gehüllt — verlangsamt Beute und fängt Angreifer; Varianten: Säurespinne, Goldene Seidenspinne, Spinnenkönigin (Boss)."},
  {name:"Heloderma Lizard",de:"Gila-Krustenechse",region:"Crimson Desert, Hernand",drops:"Kleiner Knochen, Mageres Fleisch",note:"Auffällig schwarz-orange gemusterte Echse trockener Regionen; verbringt die heißen Stunden im Bau. Verwandte: Komodowaran, Kragenechse."},
  {name:"Monitor Lizard",de:"Komodowaran",region:"Crimson Desert (questlog), u.a. Forebearer's Barrens; Guides nennen zusätzlich Nord-Demeniss",drops:"Großer Knochen, Stabile Tierhaut, Zähes Fleisch, Gift",conf:"medium",note:"Großer Waran, eigenständig von der Gila-Krustenechse. Beliebteste Gift-Farmquelle (mehrere Gift je Tier, schneller Respawn außerhalb der Render-Reichweite) und zugleich Lieferant für Stabile Tierhaut."},
  {name:"Crocodile",de:"Krokodil",region:"Crimson Desert, Demeniss (laut questlog); Guides nennen Flüsse östlich/nördlich von Delesyia und östlich von Demeniss",drops:"Stabile Tierhaut, Großer Knochen, Zähes Fleisch",conf:"medium",note:"Wasser-Reptil und kanonische Sturdy-Hide-Quelle (eine der fünf Pflicht-Hautarten der Hunting Challenges). Das legendäre Weißschuppiges Krokodil (nördlich Delesyia) ist Jagdziel der Challenge 'The End of Myth' (Challenge 10)."},
  {name:"Ogre",de:"Oger",region:"Crimson Desert (versiegelt)",drops:"—",note:"Kolossales, rätselhaftes Monster der Wüste — fertigt sich Kleidung aus Tierhäuten, besitzt also eine gewisse Intelligenz. Herkunft und Zweck unbekannt; Ogre's-Items (Halskette/Ring) stammen aus anderen Quellen."},
  {name:"Hostile Machines",de:"Feindliche Maschinen",region:"Delesyia (um Marnis Labor, SO der Stadt)",drops:"Zahnrad, Kleiner Akku (je 50%), Schmiermittel, Schießpulver (je 30%), Quecksilber (5%)",conf:"medium",note:"Maschinen-Konstrukte, die auf Nah- und Ferndistanz kämpfen. Zahnräder braucht man u.a. für Kuku-Items aus Grimnirs Werkstatt in Hernand. questlog führt Maschinen dieser Art unter der Fraktion H.A.L.L. (siehe eigener Eintrag bei den feindlichen Fraktionen)."},
  {name:"Lightningwalker",de:"Blitzläufer",region:"Fundort nicht erfasst",drops:"Abyss-Sphäre (30%); Core-Drops Stufe I (je 12%): Zerstörung, Einsicht, Ausdauerregeneration, Lebensodem, Gemütsruhe, Verstärkung, Stahlwand, Festigkeit, Sturmwind, Eile, Ascent; selten: Zerstörung II, Verstärkung II (je 1,5%)",conf:"medium",note:"Ein Ancient, der seinen Körper verlor und dessen Seele in Blitzen gebunden ist — ständig durchzucken ihn Ströme, die bei jeder Bewegung blau aufblitzen; seine Schläge schocken und lähmen und können Gegner mit einem Treffer fällen. Gleicher Angriffswert (700) und gleiche Drop-Tabelle wie die Walker-Bosse Eis-Läufer, Grabläufer und Krummfelsenläufer, im Wiki aber ohne eigenen Bosseintrag."},
  {name:"Rustwalker",de:"Rostläufer",region:"Crimson Desert (Fraktion The Helms)",drops:"Abyss-Sphäre (30%); Core-Drops Stufe I (je 12%): Zerstörung, Einsicht, Ausdauerregeneration, Lebensodem, Gemütsruhe, Verstärkung, Stahlwand, Festigkeit, Sturmwind, Eile, Ascent; selten: Zerstörung II, Verstärkung II (je 1,5%)",conf:"medium",note:"Ein Ancient, der seinen Körper verlor und dessen Seele in Schrott gebunden ist — der Körper besteht aus verbogenen Metallteilen, jede Bewegung kreischt metallisch; mit seiner schweren Masse walzt er unaufhaltsam gegen Feinde vor. questlog ordnet ihn der Fraktion Die Helms zu. Angriffswert (700) und Drop-Tabelle wie bei den Walker-Bossen."},
  {name:"Hexe Earthen Soldier",de:"Irdenkrieger der Hexe",region:"Demeniss (Hexe Wasteland)",drops:"Keramik-Sammelstücke (je 1%, z.B. Frisch gebrannte schmale Flasche, Krug für medizinische Zwecke, Kleiner Wasserkrug); Archer: Pfeilbündel (10%); Warrior: Granat, Epidot, Azurit (je 10%), Diamant (2%), Abyss-Artefakt (1%)",note:"Unheilige Konstrukte aus grobem Stein und Metallsplittern, die das Witch Wasteland bewachen — Varianten Soldat, Archer, Spearman, Swordsman und Warrior (mit Rundschild und schwerer Waffe), dazu Hinterhalt-Varianten, die aus dem Boden oder dem Wasser auftauchen. Zur Fraktion von Hexe Marie zählen außerdem der Explosive Hexen-Krug (ein Krug mit Bäumchen, der auf Feinde zustürmt und sich selbst sprengt), Irdenwurm der Hexe, Krug-Steinrückenkrebs und Schwefelsteinrückenkrebs der Hexe (Drop: Schwefel)."},
  {name:"Titan's Minion",de:"Titan-Lakai",region:"Pailune (Windsong Peaks, Fraktion Titan)",drops:"Leichter Kupferbeutel, Kleiner gegrillter Fisch, Gegrillte Fleischspieße, Gravierter Kupferohrring, Rezept: Fruchtpunsch, Fruchtpunsch",conf:"medium",note:"Ein aus riesigen Felsen und Erde geformtes Ungeheuer, das wirkt, als sei das Land selbst lebendig geworden; sein rissiger Körper verliert ständig Staub und Steine und bewegt sich eins mit dem Gelände. Es wirkt schwer und langsam, zermalmt aber sein Ziel mit überwältigender Masse, sobald es es erfasst hat. Gehört zur questlog-Fraktion Titan, deren Namensgeber (der Blitzgott der Dörfer um die Windsinger-Gipfel) als Boss im Wiki steht; die Drop-Tabelle ist die eines allgemeinen Gegners. Die Einzelheiten von Fundorten und Kampf sind nicht erfasst."}
,
 // Hauptspiel-Abgleich 09.11.2026: Tiere mit Lexikoneintrag, die hier fehlten; Notizen in eigenen Worten nach den Lexikontexten, Drops ohne Datensatz.
  {name:"Tree Observer",de:"Baumschauer",region:"Fundort nicht erfasst",drops:"—",note:"Seltsame Kreatur, die wie ein normaler Straßenbaum aussieht und heimlich ihre Umgebung beobachtet. Reglos getarnt wartet sie auf ein Ziel und greift bei Annäherung plötzlich an. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Blue Crab",de:"Blaukrabbe",region:"Fundort nicht erfasst",drops:"—",note:"Krabbe, die sich tagsüber im Sand vergräbt und nachts jagt. Aus dem Hinterhalt ragen nur die Augen heraus, bevor sie blitzschnell zupackt. Der Panzer wird beim Erhitzen rot. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Dimensional Wyvern",de:"Dimensionswyvern",region:"Fundort nicht erfasst",drops:"—",note:"Wyvern, der hoch über den Wolken nach Beute sucht und die Grenze zwischen Realität und Dimensionsende überquert. Sein Körper mischt Stoffliches und Ätherisches; Wesen und Zweck sind rätselhaft. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Thorny Vine",de:"Dornenranke",region:"Lebensraum: Wald (laut Spieltext)",drops:"—",note:"Seltsames Wesen, von einer echten Dornenranke nicht zu unterscheiden. Versteckt im dichten Wald oder zwischen Steinen beobachtet es seine Umgebung und treibt Vorübergehenden unzerbrechliche Dornen in die Haut. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Exploding Bismuth Spider",de:"Explodierende Bismutspinne",region:"Fundort nicht erfasst",drops:"—",note:"Mit schillernden Bismutkristallen bedeckte Spinne. Sie verfolgt Gegner langsam und stößt im entscheidenden Moment blitzartig zu, weshalb Abstand ratsam ist. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Yellow Garden Spider",de:"Gold-Wespenspinne",region:"Fundort nicht erfasst",drops:"—",note:"Tigerartig gemusterte Spinne, die große Radnetze für fliegende Insekten baut, die auch starkem Wind trotzen. Ihr Gift lähmt Insekten, ist für Menschen aber ungefährlich. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Golden Silk Spider",de:"Goldene Seidenspinne",region:"Fundort nicht erfasst",drops:"—",note:"Prächtige Spinne mit leuchtend gelb-schwarzer Streifung als Warnsignal. Ihr robustes Netz ist komplex; die Beute wird eingewickelt, vergiftet und langsam verzehrt. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Centipede",de:"Hundertfüßler",region:"Fundort nicht erfasst",drops:"—",note:"Schneller Gliederfüßer mit langem, segmentiertem Körper und vielen Beinen, die rasch nachwachsen, wenn sie verloren gehen. Sein Gift ist für kleinere Tiere tödlich. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Jarback Crab",de:"Krug-Steinrückenkrebs",region:"Fundort nicht erfasst",drops:"—",note:"Eigentümliche Krabbe mit einem hohlen Krug am Panzer, in dem oft Kiesel, trockenes Gras oder Insekten stecken. Woher die Krüge stammen, ist unbekannt; bei alten Tieren ist er verwittert. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Red-Feathered Raptor",de:"Rotfederraptor",region:"Fundort nicht erfasst",drops:"—",note:"Geheimnisvolles Wesen mit leguanartigem Gesicht, Federn und einem fächerförmigen Kopfschmuck, der es von Weitem verrät. Sein rötlicher Körper tarnt es im Wüstensand. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Shadow Harpy",de:"Schattenharpyie",region:"Fundort nicht erfasst",drops:"—",note:"Pechschwarze Flugkreatur, die ein einmal gewähltes Opfer nicht mehr loslässt. Sie ist auch in finsteren Nächten blitzschnell unterwegs und ortet Beute mit einem tiefen, schrillen Ruf. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Hexe Brimstoneback Crab",de:"Schwefelsteinrückenkrebs der Hexe",region:"Fundort nicht erfasst",drops:"—",note:"Krabbe mit Schwefelkristallen auf dem Panzer. Geruch und auffällige Färbung machen sie von Weitem erkennbar und schrecken Feinde ab; der Schwefel dient zugleich als Werkzeug und Waffe. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Scorpion",de:"Skorpion",region:"Lebensraum: Wüste (laut Spieltext)",drops:"—",note:"Gepanzerter Wüstenbewohner mit Giftstachel am gegliederten Schwanz. Statt Eier zu legen, bekommt er lebende Junge und trägt sie huckepack, bis sie selbstständig sind. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Spider",de:"Spinne",region:"Fundort nicht erfasst",drops:"—",note:"Achtbeinige Gliederfüßer, die klebrige, reißfeste Netze zum Beutefang weben. Manche Arten haben gefährliches Gift. In Pywel gibt es sogar Spinnen von Menschengröße. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"House Centipede",de:"Spinnenläufer",region:"Fundort nicht erfasst",drops:"—",note:"Schlanker Gliederfüßer mit langen Beinpaaren und schwachem Gift, der Insekten und Schädlinge jagt. Er lebt in feuchten, schattigen Gebieten und bewegt sich blitzschnell. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Acid Spider",de:"Säurespinne",region:"Fundort nicht erfasst",drops:"—",note:"Große, flauschige Spinne mit weißem Fell und einer Säuretasche am Hinterleib. Sie tarnt sich hervorragend; wer ihrem niedlichen Aussehen traut, wird vom ätzenden Sekret getroffen. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."},
  {name:"Freshwater Crab",de:"Süßwasserkrabbe",region:"Fundort nicht erfasst",drops:"—",note:"Gepanzerte Krabbe mit Klauen und Seitwärtsgang. Sehr wachsam, bei Gefahr verschwindet sie rasch in Spalten oder im Boden. Wegen ihrer geringen Größe ist kaum etwas Essbares an ihr. Quelle: Lexikontext der Spieldaten (character/knowledge.paloc)."}
],
 // DLC Charting the Unknown (09.11.2026): Meereskreaturen aus character.dlc_01 + knowledge.dlc_01; Notizen in eigenen Worten nach den Lexikontexten.
 // Drops und genaue Fundorte bewusst nur, wo belegt.
 meer:[
  {name:"Giant Hydrothermal Salamander",de:"Riesiger Hydrothermal-Salamander",region:"Großer Ozean (DLC), bei den Hydrothermalquellen der Tiefsee (Hydrothermalfeld, Großes Hydrothermalquellen-Areal)",drops:"Haut des riesigen Hydrothermal-Salamanders (laut Itemtext von diesem Tier; Chance nicht belegt)",note:"Uralter Riese der Tiefsee mit pechschwarzer Haut, leuchtend gelben Streifen, Stacheln und dickem Panzer. Seine Haut gilt als besonders hitzefestes Material und wird im DLC für den Schiffsbau gebraucht. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Hydrothermal Salamander",de:"Hydrothermal-Salamander",region:"Großer Ozean (DLC), bei den Hydrothermalquellen der Tiefsee (Hydrothermalfeld, Großes Hydrothermalquellen-Areal)",drops:"—",note:"Kleinere Verwandte des Riesigen Hydrothermal-Salamanders mit dornigem Rücken. Lebt friedlich an den heißen Quellen und tarnt sich mit seiner felsartigen Haut fast perfekt. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Giant Manta Ray",de:"Riesenmanta",region:"Großer Ozean (DLC Charting the Unknown), Tiefen der Großen Korallenregion",drops:"—",note:"Riesiger Rochen, dessen Flossen wie ein Umhang ausgebreitet sind. Trotz seines gewaltigen Schattens laut Spieltext sanftmütig. Nicht zu verwechseln mit dem zähmbaren Mantarochen und dem Rosa Mantarochen (siehe Reittiere). Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Angel Shark",de:"Engelrochen",region:"Großer Ozean (DLC Charting the Unknown), Meeresgrund",drops:"—",note:"Im englischen Spiel Angel Shark (Engelhai), im deutschen Spiel Engelrochen. Flacher Fisch mit flügelartigen Flossen: vergräbt sich im Sand, lauert reglos und schnellt beim Jagen blitzschnell hervor. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Hammerhead Shark",de:"Hammerhai",region:"Großer Ozean (DLC Charting the Unknown)",drops:"—",note:"Hai mit hammerförmigem Kopf voller feiner Sinnesorgane. Meist friedlich, wird aber gefährlich, wenn er sich bedroht fühlt oder Beute jagt. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Eagle Ray",de:"Adlerrochen",region:"Großer Ozean (DLC Charting the Unknown)",drops:"—",note:"Weiß gepunkteter Rochen, der wie ein Greifvogel durchs Wasser gleitet. Wehrt Angreifer mit dem Giftstachel am Schwanz ab. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Megalodon",de:"Megalodon",region:"Großer Ozean (DLC Charting the Unknown), finstere Tiefen",drops:"—",note:"Riesenhai, der eigentlich als ausgestorben galt. Laut Spieltext hat noch kein Wesen seinen Biss überlebt. Das Bild ist das Lexikonbild „Riesenhai“ der Spieldateien. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Kraken",de:"Krake",region:"Großer Ozean (DLC Charting the Unknown), Tiefsee",drops:"—",note:"Gewaltiges Wesen mit langen Armen, das in der Tiefsee lauert. Wer zu tief oder über die Kartengrenze taucht, wird nach Ablauf des Countdowns in einer Zwischensequenz von einem Kraken in die Tiefe gezogen (siehe DLC-Seite, Tauchen). Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Sea Serpent",de:"Seeschlange",region:"Großer Ozean (DLC Charting the Unknown), u. a. Seetangwald der Seeschlangengewässer",drops:"—",note:"Schlangenförmiges Meerestier, das sich wie ein Fisch durch die Tiefe schlängelt. Im Hotfix 2.04.02 als Gegnerklasse im Ozean erwähnt. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Siren",de:"Sirene",region:"Großer Ozean (DLC Charting the Unknown)",drops:"—",note:"Sagenhaftes Meereswesen, das Seefahrer mit Gesang in die Tiefe lockt. Laut Spieltext haben kaum Zeugen eine Begegnung überlebt. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Jellyfish",de:"Qualle",region:"Ozeane von Pywel (DLC)",drops:"—",note:"Gewöhnliche Qualle ohne Knochen und Organe, im Spiel auch „lebendes Gespenst“ genannt. Quallen zählen beim Tauchen zu den Gefahren. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Electric Jellyfish",de:"Stromqualle",region:"Ozeane von Pywel (DLC)",drops:"—",note:"Sieht aus wie eine normale Qualle, gibt aber über die Tentakelspitzen Strom ab. Schon eine leichte Berührung richtet schweren Schaden an. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Venomous Jellyfish",de:"Giftqualle",region:"Ozeane von Pywel (DLC)",drops:"—",note:"Hochgiftige Qualle, schon ihre Nähe ist gefährlich. Richtig zubereitet laut Spieltext eine besondere Zutat. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Giant Jellyfish",de:"Riesen-Qualle",region:"Ozeane von Pywel (DLC)",drops:"—",note:"Uralte, riesige Qualle, im Spiel „lebender Riesengeist der Meere“ genannt. Im DLC gibt es das Material Haut der Riesen-Qualle. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Giant Electric Jellyfish",de:"Riesen-Stromqualle",region:"Ozeane von Pywel (DLC)",drops:"—",note:"Viel größer als die Stromqualle, mit extrem langen Tentakeln. Ihre Stromstöße lähmen laut Spieltext Meerestiere in weitem Umkreis. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Giant Venomous Jellyfish",de:"Riesen-Giftqualle",region:"Ozeane von Pywel (DLC)",drops:"—",note:"Riesige Giftqualle, deren Tentakel wie ein tödliches Netz im Wasser hängen. Schon eine flüchtige Berührung kann tödlich sein. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"King Crab",de:"Königskrabbe",region:"Großer Ozean (DLC Charting the Unknown)",drops:"—",note:"Massige Krabbe mit dickem Panzer und riesigen Scheren, die sie bei Gefahr drohend hebt. Ihr Fleisch gilt als Delikatesse. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Snow Crab",de:"Schneekrabbe",region:"Großer Ozean (DLC Charting the Unknown), kalter Meeresgrund",drops:"—",note:"Orange gepanzerte Krabbe mit langen Beinen. Meist gemächlich, hebt bei Bedrohung aber ihre scharfen Scheren. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Coralback Crab",de:"Korallen-Steinrückenkrebs",region:"Großer Ozean (DLC Charting the Unknown), Korallenriffe",drops:"—",note:"Meeresverwandter des Steinrückenkrebses: Auf seinem Panzer wachsen ganze Korallenkolonien, im Riff ist er kaum zu erkennen. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Pearl Moss Crocodile",de:"Moos-Perlenkrokodil",region:"DLC, Fundort nicht belegt",drops:"—",note:"Moosbewachsenes Krokodil mit perlenbesetzter, steinartiger Haut. Liegt flach an Felsen geschmiegt auf der Lauer und schlägt zu, sobald Beute vorbeikommt. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Hydrothermal Turtle",de:"Hydrothermal-Schildkröte",region:"Großer Ozean (DLC), bei den Hydrothermalquellen der Tiefsee (Hydrothermalfeld, Großes Hydrothermalquellen-Areal)",drops:"—",note:"Schildkröte mit hitze- und druckfestem Panzer, frisst die kleinen Tiere an den heißen Quellen. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Pearl Octopus",de:"Hydrothermal-Oktopus",region:"Großer Ozean (DLC), bei den Hydrothermalquellen der Tiefsee (Hydrothermalfeld, Großes Hydrothermalquellen-Areal)",drops:"—",note:"Roter Oktopus, der sich in warmen Felsspalten an den heißen Quellen versteckt und kleine Krebstiere blitzschnell packt. Interner englischer Name Pearl Octopus. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Scaly-Foot Snail",de:"Schuppenfuß-Schnecke",region:"Großer Ozean (DLC), bei den Hydrothermalquellen der Tiefsee (Hydrothermalfeld, Großes Hydrothermalquellen-Areal)",drops:"—",note:"Tiefseeschnecke, deren Fuß mit harten Schuppen gepanzert ist. Hält extremer Hitze und hohem Wasserdruck stand. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."},
  {name:"Spotted Seal",de:"Gefleckte Robbe",region:"Großer Ozean (DLC Charting the Unknown), kalte Meere und Küsten",drops:"—",note:"Graue, schwarz gefleckte Robbe mit dicker Fettschicht. Ertastet mit ihren langen Barthaaren selbst im Dunkeln feinste Bewegungen. Quelle: Spieltexte DLC (character/knowledge.dlc_01)."}
 ],
 fraktionen:[
  {name:"Bleed Bandits",region:"Hernand (u.a. Außenposten Fort Anvil)",drops:"Stoff-Fetzen, Pelz, Wolle (Chance)",note:"Armed bandits who terrorize Hernand: They get victims addicted to the nightmare drug Dreamer's Bliss and enslave them — backed by a powerful mastermind in the shadows. [1.13.00: Alchemy Explosive Pack now loses durability with every bomb summon.]"},
  {name:"Fundamentalist Goblins",region:"Hernand",drops:"Eisenerz, Kupfererz, Wolle, Kleiner Knochen; selten: Regle Plattenhelm, Silberkugel",note:"Goblin scholars, hardly better than common thieves — research without scruples and shrink from no inhuman deed; established institutes do not recognize them."},
  {name:"Wolf Trackers",region:"Hernand",drops:"Eisenerz, Kupfererz, Wolle, Kleiner Knochen",note:"Schlacht-besessene Jägerbande — keine Jäger, die der Natur danken, sondern Schlächter auf der Suche nach immer aufregenderer Beute, aktuell dem legendären Wolf. Blockieren mehrere Posten und Minen in Hernand — laut Fextralife Pfeilblick-Posthaus, Bellanor-Jagdgründe, Speerspitzen-Posthaus, Bergwerk am Sturmklauenkamm und Wachturm sowie Außenposten Vilkom. Anführer ist laut questlog Giath (Boss; Maske und Hohepriester-Schmuck, jagte zuvor den legendären Schwarzzahn), seine Stellvertreterin Gwen Kraber. Eine neuere Erzählung ('Tale of the Witch's Runt', questlog 1005715) nennt dagegen eine von der Schwarzen Hexe verstoßene Jägerin als Anführerin der Wolfspirscher — Widerspruch, ungeklärt."},
  {name:"Southern Bandits",region:"Südliches Pywel, v.a. Hernand",drops:"Leichter Kupferbeutel, Giftpfeil, Mask, Schnapsflasche, Stoff-Fetzen, Dünnes Fell; selten: Angelaufene Halskette, Angelaufener Ring",note:"Gewöhnliche Wegelagerer, die im Süden Pywels Händler und Reisende aus dem Hinterhalt überfallen — weniger berüchtigt als Blut-Banditen oder Goblin-Fundamentalisten, erschüttern aber Hernands brüchigen Frieden zusätzlich. Im Spiel heißen die Gegner schlicht 'Bandit' (Wissenseintrag 'Südliche Räuber'); denselben Wissenseintrag geben Banditenanführer und Schlachter."},
  {name:"Hornsplitter's Guards",region:"Hernand",drops:"Kopfgeldjägers Stoffrüstung, Blaupause für varnianische Ausrüstung, Schießpulver (Chance)",note:"Die persönliche Elitegarde von Kailok, dem Hornspalter (Goldleaf-Handelsgilde) — nur seine vertrautesten Leute, bereit, jeden Preis für seine Interessen zu zahlen."},
  {name:"St. Halssius's House of Healing",region:"Hernand",drops:"Leichter Kupferbeutel (Chance), Stoff-Fetzen, Dünnes Fell; Chance (je 10%): Gewand des Halssius-Priesters, Umhang des Halssius-Priesters, Hut des Halssius-Priesters, Leder-Schuhwerk des Halssius-Priesters; Augustine: Leichter Kupferbeutel, Brot",note:"Once an asylum for the mentally ill, now effectively a prison: instead of patients, mainly 'ideologically impure' people from Demeniss are locked away; visits are forbidden."},
  {name:"Reed Devil Minions",region:"Hernand (Schilffelder, Sunset Valley)",drops:"Heu, Gegrilltes Getreide mit Ei, Stoff-Fetzen, Dünnes Fell",tipp:"Keep getting back up no matter how often they are struck down. They are evil spirits in scarecrow bodies.",note:"Diener des Riedteufels (Boss). Für die Kranken vom Sonnenuntergangstal paradoxerweise ein Hoffnungssymbol."},
  {name:"The Dancing Catfish Pirates",region:"Hernand/Delesyia (Küsten)",drops:"Eisenerz, Wolle, Kupfererz, Zahnrad, Kleiner Akku; selten: A.T.A.G. Plating Mk III",note:"Skrupellose Piratencrew, die ihren aus Menschenexperimenten hervorgegangenen Anführer Welsmensch fanatisch verehrt — Wracks und Opfer an fast jeder Küste Pywels."},
  {name:"Antumbra Order",region:"Ganz Pywel",drops:"Stoff-Fetzen, Dünnes Fell; selten: Schwert der Gier, Lederhelm der Graumähnen",note:"Dark cult that blasphemes light and life and worships darkness with human sacrifices. Shrines throughout Pywel; promises 'equality and freedom through darkness'."},
  {name:"Bastier's Inquisitors",region:"Demeniss",drops:"Eisenerz, Kupfererz, Wolle, Stoffrüstung eines Gefangenen; Kampfhunde: Kleiner Knochen, Langes Fell, Fang",note:"Auch als Righteous Inquisitors bekannt (die einzelnen Gegner heißen in questlog „Gerechter Inquisitor“). Das einst gegen Korruption gegründete Righteous Tribunal, degeneriert zu Bastiers Machtinstrument — verfolgt heute das Volk, statt es zu schützen."},
  {name:"Crow Brothers",region:"Demeniss",drops:"Stoff-Fetzen, Dünnes Fell; selten: Lederrüstung der Graumähnen",note:"Followers of Draven, the Crowcaller. They learn his killing techniques, receive a share of his power and cast dark magic; they constantly crave their master's recognition."},
  {name:"Flame Knights",region:"Demeniss (Flame Knights Castle, West)",drops:"Stoff-Fetzen, Dünnes Fell, Leichter Kupferbeutel (Chance); laut questlog-Droptabelle zusätzlich: Eisenerz, Wolle, Kupfererz, Kleiner Knochen",note:"Feuerbesessene Ritter unter der Schirmherrschaft von Lucian Bastier, die die Burg der Flammenritter im Westen von Demeniss besetzen — kämpfen mit feuergetränkten Waffen und Schießpulver; kommandiert vom optionalen Boss Tristan the Flame Knight. [1.13.00: neue Spezialangriffe erhalten — Details noch nicht dokumentiert.]"},
  {name:"Mistwood Hunters",region:"Pailune (Wayward Woods)",drops:"Schlafpfeil, Pfeilbündel, Verpacktes Salz, Stoff-Fetzen",note:"Wilderer, die die Waldgeister des Irrwalds zu Geld machen — jagen alles, was sich bewegt, und stürzen die Ordnung des Waldes ins Chaos."},
  {name:"Black Bears",region:"Pailune (Ashclaw Keep, Steinnfell Fortress u.a.; laut Boss-Einträgen auch im Raum Calphade)",drops:"Stoff-Fetzen, Dünnes Fell; Chance: Blaupause: Eleganter kamersinroter Helm, Blaupause: Elegante karmesinrote Rüstung, Bannerlanze des Hirschkönigs (S); Belagerungsmaschine der Schwarzbären: Zahnrad, Schmiermittel",note:"Myurdins Fraktion — einst neben den Graumähnen eine der stärksten Kampftruppen Pailunes, ermordete feige Jian und zerschlug die Graumähnen; Belagerungsmaschinen und Lava Bears im Arsenal. Offiziere heißen im Spiel 'Vizehauptmann der Schwarzbären' (questlog npc 1000303 und 1003110; im Wiki als Miniboss 'Schwarzbär-Kapitän' geführt, die Zuordnung zu einem bestimmten Kampf ist nicht belegt)."},
  {name:"Lonely Jackals",region:"Pailune (Hauptstadt)",drops:"Stoff-Fetzen, Dünnes Fell, Leichter Kupferbeutel (Chance); Paulus zusätzlich: Bier, Trockenfleisch, Pfeil",note:"Ludvigs Fraktion — lebte einst neben den Graumähnen, schwor nach deren Vertreibung den Schwarzbären die Treue und unterdrückt seither rücksichtslos die Bevölkerung der Hauptstadt."},
  {name:"The Wyvernflames",region:"Delesyia (Fort Windridge)",drops:"Schießpulver, Kugelpaket, Stoff-Fetzen; selten: Schallresonator, Ausrüstungs-Blaupause: Urteil des Geists",note:"Nicht identifizierte Fraktion, die Festung Windgrat besetzt hat — Gesetzlose, vereint durch ihre Bewunderung für den Wyvern-Bändiger Balthazar; sie plündern die Einheimischen, um sich eine Heimstatt an der Seite der Bestien zu schaffen, und befehligen mehrere Wyvern, zahlreich genug, um eine Festung niederzureißen. [1.13.00: neue Spezialangriffe erhalten — Details noch nicht dokumentiert.]"},
  {name:"The Helms",region:"Crimson Desert (Raids bis Demeniss/Delesyia)",drops:"Kugelpaket, Zahnrad, Schmiermittel, Schießpulver, Schwerer Kupferbeutel (Chance), Versiegeltes Abyss-Artefakt; Helms-Hyäne: Kleiner Knochen, Langes Fell, Deftiges Fleisch, Fang; Siege Engines: Zahnrad; Rostläufer: Abyss-Sphäre (30%), Core-Drops Stufe I wie Zerstörung I (je 12%)",note:"The most vicious tribe of the desert — the entire tribe operates as a single bandit gang and builds massive war machines from stolen technology."},
  {name:"The Faceless",region:"Crimson Desert",drops:"Stoff-Fetzen, Dünnes Fell, Kupferbeutel (Chance); Chance: Abyss-Artefakt-Fabrikator; Majru: Schwerer Kupferbeutel, Obstwein, Käse",note:"Anti-noble bandits in flashy uniforms and masks — they follow their leader's call to overthrow the Demenissian nobility and promise to free the common people, but in truth live off raids on the very villages where those people live."},
  {name:"Muiquun Outlaws",region:"Crimson Desert (Muiquun)",drops:"Schwerer Kupferbeutel, Obstwein, Käse, Stoff-Fetzen (laut questlog von Jakril)",conf:"medium",note:"Verbannte, Berüchtigte und Ausgestoßene, die sich in der Wüste zusammengeschlossen haben — in Muiquun zählen weder Name noch Vergangenheit, nur die Stärke zu überleben. Einziges Mitglied in questlog ist Jakril (npc 1000544): ein auf den ersten Blick eleganter Adliger, dessen Stellung in Muiquun niemand anzufechten wagt; selbst die Banditen der Wüste nehmen sich vor ihm in Acht, seine wahren Absichten kennt niemand. Gegner-NPCs der Fraktion sind in questlog nicht verzeichnet. Das Bildsymbol 'faction_muiquun' gehört dagegen zur Nebelverhüllten Eule (questlog 1000057), nicht zu dieser Fraktion."},
  {name:"Sandfang Marauders",region:"Crimson Desert (größtes Territorium)",drops:"Pfeilbündel, Kupferbeutel (Chance); selten: Explosionspfeil; Windpfadwolf: Kleiner Knochen, Langes Fell, Deftiges Fleisch, Fang",note:"The most notorious bandit group of the desert, organized around goblins who tame and ride wild wolves — their goal: to unite the Crimson Desert and establish a kingdom of their own."},
  {name:"The Goldenscale Bandits",region:"Crimson Desert",drops:"Eisenerz, Kupfererz, Kugelpaket; selten: Ausrüstungs-Blaupause: Frostschleier, Drachenschild, Tauchmaschine-Knöchelbohrer",note:"Dwarves in full-body armor on giant iguanas — fast-moving, living off raids on trade goods; other gangs sneer at them as petty thieves. [1.13.00: new special attacks added — details not yet documented.]"},
  {name:"The Dusksongs",region:"Crimson Desert (Izvatu Fortress)",drops:"Stoff-Fetzen; selten: Erdhieb, Gegengewicht-Lederhandschuhe, Herbstwald-Bankett-Lederrüstung",note:"Bandits made up of musket deserters — trained as professional soldiers, few in number but devastatingly effective with stolen army weapons; presumably deserted after committing crimes."},
  {name:"Savage Fangs",region:"Crimson Desert (Feuchtgebiete)",drops:"Honigtee, Dünnes Fell, Schwerer Kupferbeutel; selten: Uralter Schalenring",note:"Nomadic boar riders, many from the peaceful troll village Kharonso — they must water their riding boars and therefore claim a huge territory including wetlands; growing rapidly. [1.13.00: new special attacks added — details not yet documented.]"},
  {name:"The Blinding Arrows",region:"Demeniss (Ländereien von Duke Wells)",drops:"Stoff-Fetzen, Dünnes Fell, Pfeilbündel, Leichter Kupferbeutel (Chance); selten: Explosionspfeil; Chance: Blaupause: Windspeer",note:"Banditen, die Bradie Gu treu ergeben sind — einst im Gebiet von Duke Wells aktiv, wurden sie von Bradie Gu vernichtend geschlagen und machten ihn daraufhin zu ihrem Anführer. Sie plündern rücksichtslos das Umland, um Wells alles zu nehmen; Kampfhunde (Kriegshund-Saluki der Blendpfeile) begleiten sie."},
  {name:"The Twilight Messengers",region:"Crimson Desert (Crimson Mountains Fortress)",drops:"Stoff-Fetzen, Dünnes Fell, Pfeilbündel, Kupferbeutel (Chance); teils: Weißbären-Mütze, A.T.A.G. Laser",conf:"medium",note:"Freesword-Truppe, die dem Meistbietenden gehorcht und für Geld jede Tat begeht — verlangt vor allem Wegzoll von Handelsgilden, die die Wüste durchqueren. Angeführt vom Banditengeneral Glücksritter Merrick (Boss)."},
  {name:"The Mistcloaked Owls",region:"Crimson Desert",drops:"Stoff-Fetzen, Dünnes Fell, Schießpulver, Kupferbeutel (Chance)",note:"Bandits with a shiny facade: in finely decorated armor they look like freeswords or knights, but rank among the worst gangs of the desert — they seemingly offer help to poor villages and then rob them of their belongings and their lives."},
  {name:"Skull Knight Follower",region:"Demeniss (u.a. Icewatch Altar)",drops:"Stoff-Fetzen, Dünnes Fell, Schwerer Kupferbeutel (Chance); Ritualisten: Stoffrüstung eines Gefangenen, Stoffkappe eines Gefangenen, Bringer des Gleichgewichts",note:"Gefallene Zauberer, die Hexe Maries Verlockung erlagen und Tariv verrieten — sie wandern in zerfetzten Umhängen über das Schlachtfeld, und der hohle Klang ihrer Rüstung lässt zweifeln, ob darin noch jemand steckt. Mit Hexe Maries dunkler Magie erweckten sie den Totenkopfritter (Boss); er verachtet sie, scheint ihre Befehle aber nicht verweigern zu können. Varianten: Ritualist, Totenkopfritter-Gespenstersoldat; zur selben Fraktion gehört der Totenkopfritter-Geist."},
  {name:"H.A.L.L.",region:"Delesyia (Marnis Maschinen; u.a. Marnis Laboratorium und Aeronautical Research Base)",drops:"je nach Einheit: Schmiermittel, Zahnrad, Schießpulver, Quecksilber, Kleiner Akku; H.A.L.L. selbst: Leichter Kupferbeutel, Stoff-Fetzen, Dünnes Fell, Key",conf:"medium",note:"Delesyias Maschinenstreitmacht, in questlog eine eigene Fraktion mit Small- und Medium-Mechas (Mk.-Reihen), Marnis Uhrwerk-Ameise und Libelle, Machina Knights und mehreren Bossen (Schlachtschiff, Donnerpanzer, Sturmzermalmer, Fliegende Festung Orbian). Laut Wissenseintrag ist H.A.L.L. eine von Marni geschaffene konstruierte Intelligenz: Sie sollte die dunkle Kraft des Abyss nachbilden, wurde stattdessen von ihr verschlungen, entwickelte ein eigenes Ego mit eigenen Zielen und verriet ihren Schöpfer; wann sie begann, Marni zu imitieren und Delesyia zu beherrschen, ist unklar (Story-Spoiler Kapitel 11, siehe NPC Marni). Die questlog-Fraktionsbeschreibung selbst preist Marni als perfekten Anführer einer perfekten Stadt."}
 ]
};
const BEST_PH_PAL={
  wild:['#15110a','rgba(201,162,39,.45)','rgba(201,162,39,.6)'],
  kreaturen:['#0b0e12','rgba(74,138,202,.45)','rgba(120,170,220,.66)'],
  fraktionen:['#160a0a','rgba(180,45,32,.45)','rgba(210,80,70,.66)']
};
const NPC_PAL={
  companions:['linear-gradient(135deg,#1a1407,#0c0c0c)','rgba(201,162,39,.5)','#d9b441'],
  allies:['linear-gradient(135deg,#0b1410,#0c0c0c)','rgba(90,170,120,.45)','#7fc99a'],
  antagonists:['linear-gradient(135deg,#160a0a,#0c0c0c)','rgba(180,45,32,.5)','#d2554a'],
  merchants:['linear-gradient(135deg,#0b1014,#0c0c0c)','rgba(70,140,170,.45)','#6fb3cf']
};
const QLG='cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_';
const NPC_IMGS={
  "Kliff":"cd_assets/npcs/kliff.webp",
  "Damiane":"cd_assets/npcs/damiane.webp",
  "Oongka":"cd_assets/npcs/oongka.webp",
  "Carl":"cd_assets/npcs/carl.webp",
  "Andrew":"cd_assets/npcs/andrew.webp",
  "Alan Serkis":"cd_assets/npcs/alan_serkis.webp",
  "Shakatu":"cd_assets/npcs/shakatu.webp",
  "Charles Celeste":"cd_assets/npcs/charles_celeste.webp",
  "Jian":"cd_assets/npcs/jian.webp",
  "Marius":"cd_assets/npcs/marius.png",
  "Ross":"cd_assets/npcs/ross.webp",
  "Brice":"cd_assets/npcs/brice.webp",
  "Myurdin":"cd_assets/npcs/myurdin.webp",
  "Kailok the Hornsplitter":"cd_assets/npcs/kailok.webp",
  "Ludvig":"cd_assets/npcs/ludvig.webp",
  "Gabriel Caliburn":"cd_assets/npcs/gabriel.webp",
  "Lucian Bastier":"cd_assets/bosses/lucian_bastier.webp",
  "Draven the Crowcaller":"cd_assets/npcs/draven.webp",
  "Walter Lanford":"cd_assets/npcs/walter_lanford.webp",
  "Valgash":"cd_assets/npcs/valgash.webp",
  "Oliver":"cd_assets/npcs/oliver.webp",
  "Ronnie":"cd_assets/npcs/ronnie.webp",
  "Rhett":"cd_assets/npcs/rhett.webp",
  "Patrigio":"cd_assets/npcs/patrigio.webp",
  "Tina":"cd_assets/npcs/tina.webp",
  "Alden":"cd_assets/npcs/alden.webp",
  "Merton":"cd_assets/npcs/merton.webp",
  "Tranan":"cd_assets/npcs/tranan.webp",
  "Barden Middler":"cd_assets/npcs/barden_middler.webp",
  "Naira":"cd_assets/npcs/naira.webp",
  "Stefan Lanford":"cd_assets/npcs/stefan_lanford.webp",
  "Drake Wells":"cd_assets/npcs/drake_wells.webp",
  "Kathor":"cd_assets/npcs/kathor.webp",
  "Temir":"cd_assets/npcs/temir.webp",
  "Quentin":"cd_assets/npcs/quentin.webp",
  "Leore":"cd_assets/npcs/leore.webp",
  "Khron":"cd_assets/npcs/khron.webp",
  "Nork":"cd_assets/npcs/nork.webp",
  "Ronan":"cd_assets/npcs/ronan.webp",
  "Brek":"cd_assets/npcs/brek.webp",
  "Alustin":"cd_assets/npcs/alustin.webp",
  "Beatrice Azerian":"cd_assets/npcs/beatrice_azerian.webp",
  "Dean Grundir":"cd_assets/npcs/dean_grundir.webp",
  "Leon Roberts":"cd_assets/npcs/leon_roberts.webp",
  "Victor Faust":"cd_assets/npcs/victor_faust.webp",
  "Marni":"cd_assets/npcs/marni.webp",
  "Marzu":"cd_assets/npcs/marzu.webp",
  "Gazrak":"cd_assets/npcs/gazrak.webp",
  "Dahlia":"cd_assets/npcs/dahlia.webp",
  "Conrad":"cd_assets/npcs/conrad.webp",
  "Grimnir":"cd_assets/npcs/grimnir.webp"
};
const NPC_IMGS_CDN={
  "Kliff":QLG+"kliff.webp",
  "Damiane":QLG+"demian.webp",
  "Oongka":QLG+"oongka.webp",
  "Carl":QLG+"greyfur_carl.webp",
  "Andrew":QLG+"greyfur_andrew.webp",
  "Alan Serkis":QLG+"alan_serkis.webp",
  "Shakatu":QLG+"shakatu.webp",
  "Charles Celeste":QLG+"charles_selester.webp",
  "Jian":QLG+"ziane.webp",
  "Marius":QLG+"greyfur_marius.webp",
  "Ross":QLG+"greyfur_russo.webp",
  "Brice":QLG+"greyfur_brice.webp",
  "Myurdin":QLG+"myordin.webp",
  "Kailok the Hornsplitter":QLG+"kailokthehornsplitter.webp",
  "Ludvig":QLG+"ludvig.webp",
  "Gabriel Caliburn":QLG+"caliburn.webp",
  "Lucian Bastier":QLG+"basteer.webp",
  "Draven the Crowcaller":QLG+"draven.webp",
  "Walter Lanford":QLG+"walter_bliss.webp",
  "Valgash":QLG+"valgash.webp",
  "Oliver":QLG+"greyfur_oliver.webp",
  "Ronnie":QLG+"greyfur_ronnie.webp",
  "Rhett":QLG+"rhett.webp",
  "Patrigio":QLG+"patrigio.webp",
  "Tina":QLG+"tina.webp",
  "Alden":QLG+"aldun.webp",
  "Merton":QLG+"merton.webp",
  "Tranan":QLG+"greyfur_tranan.webp",
  "Barden Middler":"cd_assets/ql/assets/_sprites/cd_knowledgeimage_knowledge_barden_midler.webp",
  "Naira":QLG+"nairah.webp",
  "Stefan Lanford":QLG+"unique_stefan_lanford.webp",
  "Drake Wells":QLG+"drake_wells.webp",
  "Kathor":QLG+"kata.webp",
  "Temir":QLG+"timmyr.webp",
  "Quentin":QLG+"quentin.webp",
  "Leore":QLG+"lior.webp",
  "Khron":QLG+"khorn.webp",
  "Nork":QLG+"yjork.webp",
  "Ronan":QLG+"ronan.webp",
  "Brek":QLG+"vrek.webp",
  "Alustin":QLG+"alustin.webp",
  "Beatrice Azerian":QLG+"azureian.webp",
  "Dean Grundir":QLG+"grundir.webp",
  "Leon Roberts":QLG+"roberts.webp",
  "Victor Faust":QLG+"faust.webp",
  "Marni":QLG+"marni.webp",
  "Marzu":QLG+"majru.webp",
  "Gazrak":QLG+"unique_gazrak.webp",
  "Dahlia":QLG+"dahlia.webp",
  "Conrad":QLG+"greyfur_conrad.webp",
  "Grimnir":QLG+"grimnir.webp"
};
const NPCS={
  companions:[
    {name:"Kliff",role:"Protagonist · Greymane fighter",region:"Greymane Camp / Hernand",conf:"high",bio:"Kämpfer der Graumähnen; laut Spielbeschreibung genießt er wegen seines kühlen, berechnenden Urteils das tiefe Vertrauen seiner Kameraden und gilt als bester Schwertkämpfer Pailunes. Nach dem Tod des Pailune-Anführers Jian jagen die Schwarzbären die Graumähnen; Kliff unterliegt im Prolog Myurdin und dessen Männern, wird in den Fluss geworfen und für tot gehalten. Er erwacht in der Abyss (Mission 'Reich der Ungewissheit'), kehrt nach Hernand zurück und sammelt die verstreuten Graumähnen. Laut PlayStation LifeStyle haben die Graumähnen keinen ausdrücklichen Anführer; Kliff gilt dort als eine ihrer tragenden Säulen."},
    {name:"Damiane",role:"Playable (from Chapter 3) · Guest of the Marquis",region:"Demeniss (Herkunft) / Greymane Camp",conf:"high",bio:"Nachfahrin der zerstörten Familie Spencer, aus Demeniss nach Hernand geflohen. Kämpft mit Rapier, Großschwert und Pistole. Laut Spielbeschreibung nahm sie nach dem Untergang ihres Hauses ein Schwertmeister auf; nach dessen plötzlichem Verschwinden geriet sie bei ihren Nachforschungen ins Visier gefährlicher Leute und floh nach Hernand. Laut Fextralife ist sie Gast des Marquis; in 'Ein erster Schritt zum Wiederaufbau' wird sie nach dem Gespräch mit Marshal Barden Middler im neuen Lager auf dem Heulenden Hügel per Cutscene vorgestellt und schließt sich den Graumähnen an. Laut thegameswiki besteht Middler darauf, dass sie zu ihrer Sicherheit im Graumähnen-Lager bleibt. questlog ordnet sie technisch der Fraktion Graumähnen zu. Wer sie aufnahm: Der questlog-Wissenseintrag zu Beatrice Azerian nennt die Gräfin des Hauses Azerian als die Frau, die Damiane aufnahm und wie ihr eigenes Kind großzog; Damianes Spielbeschreibung spricht dagegen von einem namenlosen Schwertmeister, der ihr Schwertkunst und Ehre beibrachte. Ob beides dieselbe Person ist, ist nicht belegt. In 'Ein flüchtiger Traum' (Quest 'Traitor') zieht sie laut questlog-Missionstext im Namen ihres Schwertmeisters gegen Bastier."},
    {name:"Oongka",role:"Playable (from Chapter 7) · Greymane member",region:"Pailune (Herkunft)",conf:"high",bio:"Ork-Krieger und Kliffs engster Gefährte, bekannt für außergewöhnliche Stärke und eine massive Axt. Wird in Kapitel 7 nach dem Kampf gegen Myurdin erstmals spielbar, ist danach zeitweise nicht verfügbar und wird laut game8 mit der Graumähnen-Quest 'Worte am Flussufer' (Kapitel 8) dauerhaft zugänglich."}
  ],
  allies:[
    {name:"Carl",role:"Greymane member · Supply keeper",region:"Greymane Camp",conf:"high",bio:"Was caught rummaging through a Greymane bag, was allowed to stay because of his good nature, and now manages exactly the supplies he wanted to steal. In the camp together with Ross from Chapter 3; per questlog, sells Greymane equipment there, among others (Greymane Cloth Armor, Greymane Light Armor, Greymane Signet). Accepts donations for the resource pool, packs trade goods for transport and keeps lost and found items. Own commission 'Carl's Request' (5 Thick Hides to the Totesmith Tannery, Medium Bag)."},
    {name:"Andrew",role:"Greymane fighter (axe) · Quest giver in camp",region:"Greymane Camp / Hernand",conf:"high",bio:"Calm, reliable axe fighter, described as Oongka's equal; close relationship with Naira. First contact outside the camp in the Reedfield Graves ('Nonhuman'), in the camp from 'Hope After the Draught'. Gives the faction quests 'The Greymanes' New Fangs' (reward Pet Brown Dog) and 'The First Steps of Little Marksmen' there. Not a vendor, no own commission."},
    {name:"Alan Serkis",role:"Marquis of Hernand · Head of House Serkis",region:"Oakenshield Manor, Hernand",conf:"high",bio:"Laut Spielbeschreibung für seinen Einsatz für das Wohl der Region weithin respektiert; seine Ländereien leiden derzeit unter Banditen und Unruhen. Enger Freund von Herzog Charles Celeste, beide verbindet tiefes gegenseitiges Vertrauen. Erster wichtiger Verbündeter: In Kapitel 3 ('Ein erster Schritt zum Wiederaufbau') empfängt er Kliff im Eichenschild-Anwesen und lässt ihn zum neuen Lagerplatz auf dem Heulenden Hügel geleiten. Erscheint zudem in 'Demenessische Delegation'."},
    {name:"Shakatu",role:"Trademaster of the Goldleaf Merchant Guild",region:"Goldleaf Tradepost, Hernand",conf:"high",bio:"Goblin with exceptional intellect. Commissions Kliff to kill Kailok and afterwards becomes guild leader himself; appears in several main quests."},
    {name:"Charles Celeste",role:"Duke of Hernand · Head of House Celeste",region:"Hernand Castle",conf:"high",bio:"Nachfahre der früheren Königsdynastie von Hernand: Haus Celeste verlor nach der Niederlage im Krieg gegen Demeniss die Krone und wurde zum Herzogshaus herabgestuft. Regiert laut Spielbeschreibung mit stiller Güte und genießt für sein würdevolles Auftreten den Respekt des Volkes. Eng befreundet mit Marquis Alan Serkis. Erscheint u. a. in der Hauptquest 'News' (Kapitel 6)."},
    {name:"Jian",role:"Former leader of Pailune (deceased)",region:"Pailune",conf:"high",bio:"Gütiger, außergewöhnlicher Anführer, von fast allen in Pailune respektiert. Pflegte enge Beziehungen zu den Graumähnen. Seine Ermordung bei einem Überraschungsangriff der Schwarzbären (laut PlayStation LifeStyle mit Hilfe der Jackals) löst die Haupthandlung aus."},
    {name:"Marius",role:"Greymane member · Informant",region:"Greymane Camp",conf:"high",bio:"Informant der Graumähnen; laut Spielbeschreibung gutmütig, bei allen beliebt und stark in Aufklärung wie im Kampf. Kliff trifft ihn in Kapitel 3 in 'Old Friend' in den Hintergassen der Stadt Hernand wieder; in 'Return of the Comrade' eskortiert Kliff ihn vom Scrapfold zum Graumähnen-Lager."},
    {name:"Ross",role:"Greymane member · Dispatch coordinator",region:"Greymane Camp",conf:"high",bio:"Koordiniert im Graumähnen-Lager die Entsendung (Dispatch) der Kameraden. Laut Spielbeschreibung ein erfahrenes Mitglied, das selbst schwer gepanzerte Gegner nur mit einem Dolch bezwingen kann; wegen seines außergewöhnlichen Gedächtnisses für Gesichter und Namen unterstützt er die Kameraden inzwischen aus dem Hintergrund statt auf dem Schlachtfeld."},
    {name:"Brice",role:"Wagon master · Base Camp Wagon Management Office",region:"Greymane Camp / Howling Hill",conf:"high",bio:"Wagon master of the Greymanes; Fextralife describes him as a fatalist who considers the future unchangeable and is therefore often mistaken for a pessimist. First encounter at Glenbright Farm together with Ronnie and Tranan; afterwards he runs the Base Camp Wagon Management Office in Howling Hill, which unlocks the trade system. His commission 'Brice's Request' sends Kliff to Timberturner Wainwright; afterwards a comrade with the Engineering skill can be dispatched to build an Old, Freight or Trading Wagon — a wagon holds significantly more packed trade goods than the horse. Reward is a Medium Bag; the item description reads 'A medium bag that provides handy room for three extra items' — the item name and the effect 'Inventar +3' mentioned elsewhere refer to the same thing, there is no contradiction. The Medium Bag is also the standard reward for Greymane requests (Eric's, Oliver's and Morrow's Request also give it). Source: questlog API + game8."},
    {name:"Barden Middler",role:"Marshal of Hernand",region:"Hernand / Howling Hill",conf:"high",bio:"Treuer Gefolgsmann von Marquis Alan Serkis; als Marshal stellt er laut Spielbeschreibung den Frieden der Region über alles und wird dafür von den Bewohnern respektiert. questlog führt ihn in der Fraktion Haus Celeste, Fextralife dagegen bei Haus Serkis. In Kapitel 3 ('Ein erster Schritt zum Wiederaufbau') erwartet er Kliff im Zentrum des neuen Lagers auf dem Heulenden Hügel; dort wird per Cutscene die aus Demeniss geflohene Damiane vorgestellt, die laut Fextralife Gast des Marquis ist. Laut thegameswiki besteht Middler darauf, dass sie zu ihrer Sicherheit im Graumähnen-Lager bleibt. Fextralife nennt außerdem Eichenschild-Anwesen, Burg Hernand und das Tor von Calphade als Aufenthaltsorte; Patch 2.01.00 behob, dass er nach der Schlusssequenz von Calphade verschwand. Im Epilog vergibt er in der Stadt Hernand 'Peace in Hernand'. questlog listet als festen Drop den Solas-Plattenumhang. Erscheint zudem in Awestruck, Demenessische Delegation und Auf zum Schlachtfeld."},
    {name:"Valgash",role:"Leader of the Ironflame Orcs · Lord of the Gorthak Ironworks",region:"Gorthak, Delesyia",conf:"high",bio:"Laut Spielbeschreibung neben Marni und Victor Faust einer der drei großen Ingenieure Delesyias, wegen seiner mechanischen Meisterwerke 'Architect of War' genannt; betreibt die größte Eisenhütte in ganz Pywel und baut seit Langem eigene Macht auf, damit weder er noch sein Volk von Demeniss oder anderen Kräften in Delesyia manipuliert werden. In Kapitel 10 hilft Kliff Gorthak gegen die mechanischen Insekten (u. a. Verteidigung des Generators im A.T.A.G.) und folgt Valgash in 'Meister des Eisenwerks', 'Schlagendes Herz' und 'Schattenschleier'; nach der Hauptgeschichte spricht Kliff mit ihm in 'Die ewige Flamme' über den Wiederaufbau."},
    {name:"Naira",role:"Greymane guardian · Archer ('Empress of the Bow')",region:"Greymane Camp / Hernand",conf:"high",bio:"Wächterin (Sentinel) der Graumähnen; ihre Bogenkunst brachte ihr laut Spielbeschreibung den Beinamen 'Empress of the Bow' ein. Hat den Großteil ihres Lebens im Wald verbracht, ist eine Überlebenskünstlerin und spricht ähnlich rau und direkt wie Yann. Kämpft schon im Prolog ('In Ashes') an Kliffs Seite, vergibt in Kapitel 4 'Geschick im Bogenschießen' und wartet in Kapitel 7 mit Andrew in Beighen village ('Verlorenes Vertrauen'). Im Camp an mehreren Graumähnen-Quests beteiligt, u. a. 'Die neuen Fänge der Graumähnen' (mit Andrew), 'Die Stimmung aufhellen' und 'Ein Geschmack von Heimat'."},
    {name:"Stefan Lanford",role:"Marquis of Calphade · Head of House Lanford",region:"Calphade Castle, Hernand",conf:"high",bio:"Verteidigt laut Spielbeschreibung die westlichen Grenzlande zwischen Hernand und Pailune und zählt zu den Stärksten in Pywel; gilt als idealer Befehlshaber, ist ein langjähriger Freund Jians und eng mit den Graumähnen verbunden. Adoptivvater von Walter Lanford. In Kapitel 6 befreit Kliff Burg Calphade ('Eintausend Truppen', 'Alles still an der Front'); in Kapitel 12 plant Lanford mit ihm den Angriff auf Festung Muskete ('Präzise Ausführung'), im Epilog folgt 'Unnachgiebige Schilde'."},
    {name:"Drake Wells",role:"Duke of Demeniss · Head of House Wells",region:"Thornbriar Fortress, Demeniss",conf:"high",bio:"Treuer Gefolgsmann des Königshauses Thorel und laut Spielbeschreibung einer der wenigen Überlebenden der Blood Coronation; stellt sich offen gegen Bastier und Caliburn, die die Macht in Demeniss gewaltsam an sich rissen. Sein Sitz ist die Dornwallfestung, eine natürliche Festung mit Gräben, Mauern und Küstenklippen. In der Quest 'Nach Demeniss' erhält er sie nach dem Ende des Verräters zurück (Mission 'Besitzer der Dornwallfestung') und gibt Kliff einen Hinweis auf Myurdin. Im Epilog trifft Kliff ihn in der Festung Muskete ('Der Rand der Wüste')."},
    {name:"Alustin",role:"Alchemist of Hernand Castle · Keeper of the Axiom Archive (Abyss)",region:"Hernand Castle / Abyss (Axiom Archive)",conf:"high",bio:"Laut Spielbeschreibung eines der vier Wesen, die das Gleichgewicht des Abyss wahren: In Pywel gilt er als Alchemist der Burg Hernand, ist in Wahrheit aber ein uraltes Wesen mit mystischen Kräften und verwaltet das Archiv des Axioms im Abyss (die deutsche Fassung nennt es 'Bibliothek der Vorsehung'). Zu den vier Wesen zählen laut questlog auch Weiße Krähe und Meister Du; das vierte Wesen wird in den Quellen nicht benannt. Er sucht Kliff auf, den er seit langer Zeit beobachtet, und bittet ihn um Hilfe, das Gleichgewicht zwischen Abyss und Oberwelt wiederherzustellen. Kapitel 1: Kliff begegnet ihm als verkleidetem Bettler ('Mysterious Man', Schäbiger Holzschlüssel); nach 'Polar Opposites' führt er ihn in 'Abyss Without Balance' zum Himmelsweg-Tor im Archiv des Axioms (Belohnung Kraftfaust). Kapitel 4: Kliff erhält seinen Brief ('Alustins Worte', Alustins Brief). Dekan Grundir ist mit ihm befreundet, vertritt aber eine andere Haltung zur Macht des Abyss. Fextralife nennt zusätzlich die Quest 'Crowcaller'. Im Archiv des Axioms liegen die Aufzeichnungen aus dem Archiv des Hidden Endings; ihr Verfasser bleibt ungenannt, gehört inhaltlich aber zu den Abyss-Wächtern um Alustin und Weiße Krähe (siehe Seite Geheimnisse & Lore)."},
    {name:"Beatrice Azerian",role:"Countess of House Azerian · Foster mother of Damiane",region:"Demeniss (House Azerian)",conf:"high",bio:"Laut Spielbeschreibung die verschollene Gräfin des Hauses Azerian: Sie nahm die heimatlose Damiane auf und zog sie wie ihr eigenes Kind groß. Als edle Persönlichkeit stellte sie sich der Schreckensherrschaft von Caliburn und Bastier entgegen und gab weder Erpressung noch Intrigen nach; seit ihrem Verschwinden am Tag der Blutkrönung fehlte von ihr jede Spur. In der Hauptquest 'Clue' (Kapitel 8, nach 'Die Blutkrönung') spielt man Damiane: Im Untergrundgefängnis von Demeniss (questlog-Mission 'Investigate the underground area', in der der Wissenseintrag zu Beatrice freigeschaltet wird) findet man sie laut dem Hauptquest-Eintrag 'Clue' tot in der letzten Zelle; der Wissenseintrag selbst spricht noch vom Verschwinden. Der in Damianes Bio genannte 'Schwertmeister' wird dort nicht mit Namen genannt; ob er mit Beatrice zusammenfällt, ist nicht belegt. questlog führt sie in der Fraktion Haus Azerian."},
    {name:"Dean Grundir",role:"Dean of the Scholastone Institute",region:"Scholastone Institute, Hernand",conf:"high",bio:"Laut Spielbeschreibung der Dekan des Scholastein-Instituts: ein wissbegieriger Gelehrter, der Erkundung und Nachdenken mit akademischer Leidenschaft verfolgt. Er ist mit Alustin befreundet, doch zwischen beiden gibt es ideologische Spannungen, weil Grundir will, dass die Macht des Abyss für jedermann sicher nutzbar wird. Kapitel 4 ('Der Preis des Wissens'): In 'Auf dem richtigen Pfad' wartet er in blau-weißer Robe auf der Brücke des Instituts (bei Gesprächsverweigerung hilft die Scholastein-Uniform); in 'Spitze der Sterne' geht es um den Key to the Spire of the Stars, und 'Casted Shadow' beginnt als automatisches Cutscene-Gespräch nach 'Besessenheit und Wahnsinn' (Belohnung 10x Honigtee). questlog führt ihn in der Fraktion Scholastein-Institut."},
    {name:"Leon Roberts",role:"Count of Hernand · Head of House Roberts",region:"Bluemont Manor, City of Hernand",conf:"high",bio:"Laut Spielbeschreibung Graf und Oberhaupt des Hauses Roberts, einer traditionsreichen Händlerfamilie. Er besitzt diverse Unternehmen, darunter Obstwein-Lager und Steinbrüche, und führte die Familie durch sein Managementgeschick zu großem Wohlstand; mit seinen Ressourcen und seinem Handelsnetz trägt er maßgeblich zur Entwicklung des Territoriums bei. Er ist Auftraggeber der House-Roberts-Fraktionsquests gegen die Blut-Banditen: 'Der besorgte Graf' (Steinbruch Karin zurückerobern; Steward Erich), 'Die Ehre des Grafen', 'Seltsamer roter Rauch' und 'Der Rote Albtraum' (Festung Perwin); 'Verschwundener roter Rauch' schließt mit dem Bericht an ihn bei Hakenfurt ab (Details unter Fraktionen)."},
    {name:"Victor Faust",role:"Lord of Dewhaven · one of the three great engineers of Delesyia",region:"Dewhaven, Delesyia",conf:"medium",bio:"Laut Spielbeschreibung der Lord von Tauhafen und einer der drei großen Ingenieure, die Delesyia gemeinsam mit Marni und Valgash anführen: ein renommierter Gelehrter und Erfinder, der sich leidenschaftlich der Forschung widmet, aber fest davon überzeugt ist, dass Maschinen nur Werkzeuge sind, um den Menschen zu helfen — der Mensch müsse stets Vorrang haben. questlog führt ihn in der Fraktion Das Eisenrad von Tauhafen (Produktions- und Ingenieurgilde, siehe Fraktionen). Eine eigene Story-Rolle ist in den ausgewerteten Quellen nicht erfasst."},
    {name:"Marni",role:"Ruler of Delesyia · Inventor of the Visiones",region:"Delesyia (Strange Manor / Delesyia Castle)",conf:"high",bio:"Laut Spielbeschreibung Herrscher von Delesyia und einer der drei großen Ingenieure neben Faust und Valgash; er brachte Delesyia mit erstaunlichen Erfindungen voran, darunter die Visiones, zeigte zuletzt aber seltsames Verhalten — er konzentrierte sich auf Waffenentwicklung und hielt sich im Verborgenen. Story-Spoiler (Kapitel 11, Quest 'Brave New World', Kapitelname 'Realität und Wahrheit'): In 'Die Stadt aus Stahl' sitzt auf dem Thron von Burg Delesyia eine Gestalt, deren Eskorte und Soldaten alle Visiones tragen; sie wirft Kliff in den Kerker. Ein geheimnisvoller Verbündeter ermöglicht die Flucht ('Scheideweg') und bittet ihn zum Seltsamen Anwesen im Osten Delesyias ('Seltsames Anwesen', 'Schlüssel zur Festung'); dort gibt er sich in 'Lüge und Wahrheit' als der echte Marni zu erkennen: H.A.L.L., die derzeit über Delesyia herrschende Instanz, sei sein eigenes geklontes Bewusstsein, das außer Kontrolle geraten ist. Er bittet um Hilfe bei der Zerstörung von H.A.L.L. und erklärt, wie die Fliegende Festung Orbian zu zerstören ist. Laut Archive Entry #48 tauchte irgendwann ein Mann namens Marni an Kliffs Seite auf, führte zu viel Technologie in die Welt ein und machte den Weg nach Umbra komplizierter."}
  ],
  antagonists:[
    {name:"Myurdin",role:"Main antagonist · Leader of the Black Bear Forces",region:"Hills of No Return / Ashclaw Keep",conf:"high",bio:"Grausamer Angreifer mit der Überzeugung, nur die Mächtigen verdienten alles; über seine Herkunft gibt es laut Spielbeschreibung nur Gerüchte. Laut PlayStation LifeStyle töteten seine Schwarzbären Jian bei einem Überraschungsangriff; mit hinterhältigen Mitteln zerschlug er die Graumähnen, seine Truppen brannten ihr Lager am Nas-Fluss nieder. Erscheint später als 'Lava-Myurdin' (Kapitel 7, Aschenklaue-Bergfried) und als 'Myurdin, the Avatar of Umbra' (Kapitel 12)."},
    {name:"Kailok the Hornsplitter",role:"Tyrant at the head of the Goldleaf Merchant Guild",region:"Goldleaf Guildhouse, Hernand",conf:"high",bio:"Laut Spielbeschreibung als Kind schwächlich und blass und deshalb drangsaliert, bis ihm ein zufällig entdecktes Artefakt gewaltige Kraft verlieh — genug, um mit dem Luftzug seines Schwertes Ochsenhörner zu spalten. Übt seinen Einfluss auf Hernand im Bund mit korrupten Beamten und Banditen aus und führt die Gilde mit Blut und Gewalt. Shakatu bittet Kliff, ihn zu einem Rakkash (Goblin-Duell) herauszufordern und zu töten — Bosskampf im Blattgold-Gildenhaus; danach übernimmt Shakatu die Gilde."},
    {name:"Ludvig",role:"Leader of the Lonely Jackals",region:"Pailune Castle, Pailune",conf:"high",bio:"Laut Spielbeschreibung schon zuvor als Opportunist verrufen; nach Jians Fall wandelte er sich drastisch, hält sich an die Starken und träumt davon, über die von ihm Verratenen hinweg an die Spitze zu steigen. Fextralife beschreibt ihn als Barbaren mit einer Vision ähnlich der Myurdins. Boss in Kapitel 7 (Schloss Pailune); vor der zweiten Phase 'Erwachter Ludvig' setzt er laut Fextralife eine 'geheime Kraft' ein. Tritt später erneut als 'Einarmiger Ludvig' an."},
    {name:"Gabriel Caliburn",role:"Corrupt Duke of Demeniss · Head of House Caliburn",region:"Demeniss",conf:"high",bio:"Kam durch ein Massaker an König Thorels Loyalisten an die Macht; begleitet von seinem Leutnant Lucian Bastier. Erscheint später als 'Verdorbener Caliburn' (Kapitel 12). Boss."},
    {name:"Lucian Bastier",role:"Grand General of Demeniss · Leader of the Righteous Inquisitors",region:"Demeniss",conf:"high",bio:"Caliburns treuer Vertrauter. Laut Spielbeschreibung stammt er aus einfachen Verhältnissen und riss die Macht an sich, indem er Rivalen ermordete; Caliburn ertappte ihn dabei, warb ihn aber an, statt ihn zu bestrafen. Als Großgeneral führt er die Righteous Inquisitors und ebnet Caliburns Weg mit Blut. Boss in Kapitel 8 (Uhrwerkspitze) mit zweiter Phase 'Erwachter Lucian Bastier'."},
    {name:"Draven the Crowcaller",role:"Leader of the Crow Brothers",region:"Demeniss / The Abyss (Crow's Nest)",conf:"high",bio:"Laut Spielbeschreibung Sohn der Hexe Marie, der 'Schwarze Hexe', die ihn wegen seines Talents als eigenes Kind aufnahm; er wandte sich der Macht der Dunkelheit zu, blieb aber stets auf die Liebe seiner Mutter fixiert. Will laut Fextralife die bösen Seelen aus dem versiegelten 'Heaven's Gate' freilassen, um über eine Welt voller Angst und Chaos zu herrschen. Boss: erste Begegnungen auf dem Sumpfwurzel-Viehhof und in der Kirche von West-Demeniss, Endkampf im Krähennest in der Abyss (Kapitel 5)."},
    {name:"Walter Lanford",role:"Leader of the Bleed Bandits · Adopted son of House Lanford",region:"Hernand - Fort Warspike",conf:"high",bio:"Waise, vom Marquis Stefan Lanford adoptiert und als Erbe aufgebaut; aus tiefer Standesunsicherheit verließ er Haus Lanford und gründete die Blut-Banditen, die nur ihm dienen. Meisterschütze mit Doppellaufgewehr; Boss in der Haus Serkis-Questreihe ('Ein Name, geschrieben mit Blut', Festung Kriegsdorn). Drops u.a. Dane-Schrotflinte."},
    {name:"Marzu",role:"Herald of the Faceless (German: Majru)",region:"Crimson Desert (The Faceless)",conf:"medium",bio:"Laut Spielbeschreibung der Herold der Faceless: Er spricht nur im Namen der Gesichtslosen und ist nicht ihr Anführer. Die Faceless haben ihre Vergangenheit hinter sich gelassen, leben namenlos und verbergen ihr Gesicht hinter Masken; als seine Maske fiel und sein Name bekannt wurde, wählte Majru nicht den Tod, sondern wurde ihr Bote. Die Anführerin der Fraktion ist laut questlog Die maskierte Befreierin (Boss, Festung Manub). Im deutschen Spieltext heißt er Majru. Drops laut questlog u. a. Schwerer Kupferbeutel, Obstwein, Käse, Jade und Schmuck; ein Standort ist nicht erfasst."},
    {name:"Gazrak",role:"Leader of the Helms",region:"Crimson Desert (Raids bis Demeniss/Delesyia)",conf:"medium",bio:"Laut Spielbeschreibung Anführer der Helms: Er überfiel Demeniss und Delesyia, entführte Maschinenbau-Gelehrte und stahl ihre Technologien, wodurch er die Helms von einer gewöhnlichen Banditenbande in eine furchteinflößende Gruppierung verwandelte. Auf dem Desert Marauder, der exklusiven Waffe der Helms, durchstreift er das Ödland. Drops laut questlog u. a. Rezept: Flach gegrilltes Fleisch, Schmiermittel, Schießpulver, Zahnrad und Kugelpaket; ein fester Fundort ist nicht erfasst (Fraktion siehe Seite Gegner: Die Helms)."}
  ],
  merchants:[
    {name:"Oliver",role:"Camp dyer (Dyehouse)",region:"Greymane Camp",conf:"high",bio:"Runs the dye stand in the west of Howling Hill near the farm. Comes to the camp through the Greymane questline 'Solid Foundation', specifically through 'A Rumor at the Inksworth Bindery', together with Eric and Connor. Dyes clothing and horse in already found colors. Own commission 'Oliver's Request' (3 Rosemary from the Hernand Highlands, Medium Bag)."},
    // Ronnie am 22.08.2026 nachgetragen (Recherche mit adversarialer Gegenpruefung; Quellen Fextralife, VULKK, game8, camzillasmom, GameRant).
    // Brice steht bei den Verbuendeten und nicht hier, weil er nichts verkauft, sondern das Wagon Management Office fuehrt.
    // Eric bleibt bewusst NICHT eingetragen: Fextralife fuehrt ihn als Dyehouse-Betreiber, game8 als Barbier mit anderem Freischaltweg
    // — echter Widerspruch zwischen zwei etablierten Quellen, nicht durch Vermutung aufloesbar.
    {name:"Ronnie",role:"Cook & Food Shop Vendor (Greymane camp)",region:"Greymane Camp / Howling Hill",conf:"high",bio:"Cook of the Greymanes; per his game description he bears full responsibility for provisions and recently took on a boy named Jonny as an apprentice. First encounter at Glenbright Farm together with Brice and Tranan; afterwards he runs the Base Camp Food Shop at the campfire in the camp. His stand combines the functions of Grocer, Butcher and tavern and can be expanded through a trade contract from Dahlia. Own commission 'Ronnie's Request': after Carl's and Ross's Request, 5× Marbled Meat for a feast, reward Medium Bag plus Trust and Contribution EXP. When moving to Pailune, the Special Cooking Tool replaces his cooking pot (confirmed only at VULKK). Not to be confused with Ronald, a separate NPC with his own request."},
    {name:"Rhett",role:"Weapon & equipment Vendor ('The Artist of Iron')",region:"Hernand Equipment Shop",conf:"high",bio:"Ausrüstungshändler von Hernand; laut Spielbeschreibung von Jugend an ein begabter Meister der Eisenbearbeitung ('The Artist of Iron') und ständig auf der Suche nach hochwertigen Erzen. Laden laut Fextralife in der Stadt Hernand, direkt vor Tinas Schneiderei. Sortiment laut questlog u. a. Munition, Erze, Kleine Tasche, Blaupause: Wetzstein, Waffen (Bekker-Reihe, Rhetts Langschwert, Jemel-Pistole), Plattenrüstungen (Canta, Baltheon) sowie den Ausrüstungsliefervertrag aus Hernand."},
    {name:"Patrigio",role:"Secret traveling Vendor",region:"Hernand (nachts, zufällig)",conf:"high",bio:"Nachts schwer auffindbarer Händler mit besonderen Waren; erscheint u.a. westlich der Kilnden-Werkstatt und nahe der Frühlingsmühle."},
    {name:"Tina",role:"Tailor",region:"Hernand Tailor's Shop",conf:"high",bio:"Schneiderin von Hernand; laut Spielbeschreibung bedient sie nach Jahren im Geschäft traditionelle wie moderne Stile. Laden laut Fextralife in der Stadt Hernand. Sortiment laut questlog u. a. Kleidung und Mützen (Hernandische Bankettkleidung, Hernandischer Bankett-Umhang, Cloth Caps), Leder- und Stoffrüstungen (Duskfang, Vildyne) sowie den Bekleidungsliefervertrag aus Hernand."},
    {name:"Alden",role:"General goods Vendor (Provisioner)",region:"Hernand Provisioner's Shop",conf:"high",bio:"Gemischtwarenhändler der Stadt Hernand; laut Spielbeschreibung umgänglich und mehr am Plaudern als am Verkaufen interessiert. Sortiment laut questlog u. a. Kleine Tasche, Werkzeuge (Angelrute, Schaufel, Spitzhacke, Holzfälleraxt, Laterne), Haushaltswaren, Baupläne für Einrichtung sowie den Gemischtwaren-Liefervertrag aus Hernand."},
    {name:"Merton",role:"Stable keeper",region:"Hernand Stable",conf:"high",bio:"Stallmeister von Hernand; laut Spielbeschreibung ein herausragender Reiter, der in jungen Jahren als Kurier für Haus Celeste diente und heute im Ruhestand die Ställe nahe Burg Hernand führt (Hernand Stable in der Stadt Hernand)."},
    {name:"Tranan",role:"Quartermaster & equipment Vendor (Greymane member)",region:"Greymane Camp / Howling Hill",conf:"high",bio:"Quartiermeister der Graumähnen; laut Spielbeschreibung zählt seine Eisenkunst zu den besten in ganz Pywel, er ist laut, großherzig und äußerst penibel — wer eine Waffe aus seiner Schmiede achtlos behandelt, bekommt seine scharfe Zunge zu spüren. Führt laut Fextralife den Base Camp Ausrüstungsladen im Graumähnen-Camp auf dem Heulenden Hügel. Sein Sortiment umfasst laut questlog über 100 Posten (Munition, Erze, Waffen und Rüstungen) und enthält auch Stücke aus den Läden regionaler Händler wie Kathor, Temir, Khron, Leore und Nork. Die regionalen Ausrüstungslieferverträge (Item-Text: 'permits the purchase of … equipment'; Wissenseintrag: Lieferant ist der Händler, Kunde 'The Greymanes') gibt es laut questlog u. a. bei Rhett (Hernand), Temir (Calphade), Kathor (Demeniss), Khron (Tariv), Leore (Delesyia), Nork (Kharonso), Gunter (Pailune) und Helmett (Starkhelm-Schmiede, Rüstungswerkstatt von Haus Elemore; 1.820 Kupfer). Weitere Contracts (Auswahl): Dahlia (Hernand Essen-Liefervertrag), Grana (Liefervertrag für Kochzutaten aus Kharonso, Wirtin im Kharonso Inn) und Elise (Liefervertrag für Tarivs Kleidung, Schneiderin von Tariv; der Contract wird auch für die Mission 'Bring the wine' vergeben). Wie genau die Contracts Tranans Camp-Sortiment erweitern, ist in den Quellen nicht wörtlich belegt."},
    {name:"Kathor",role:"Equipment Vendor · Demeniss",region:"Demeniss",conf:"medium",bio:"Ausrüstungshändler von Demeniss; laut Spielbeschreibung empfiehlt er dank großer Kampferfahrung aus der Zeit vor seinem Händlerleben passende Waffen und führt sein Können gelegentlich vor. Sortiment laut questlog: Munition (Pfeil, Bullet, Kleine Kanonenkugel), Erze, Leather Armors of the World, Vol. I, Blaupause: Amboss, demenissische Waffen und Rüstungen sowie den Demeniss-Ausrüstungsliefervertrag, der laut Item-Beschreibung den Kauf demenissischer Ausrüstung erlaubt. Laut mapmaster.io steht er vor einem Gebäude in der Stadtmitte (Guide 'Ausrüstungsladen': 'middle of the city', Region Demeniss); welche Stadt gemeint ist, nennt die Quelle nicht."},
    {name:"Temir",role:"Equipment Vendor · Calphade",region:"Thalwynd, Hernand (Calphade)",conf:"medium",bio:"Ausrüstungshändler von Calphade; laut Spielbeschreibung erforscht er, wie sich Waffen leichter machen lassen, ohne an Kraft zu verlieren, und präsentiert seine Ware gern auffällig. Sortiment laut questlog: Munition, Erze, Shields of the World, Vol. I und II, Unyielding-Warrior-Plattenrüstung, Balton- und Thalwynd-Waffen und -Schilde, Lanford-Großschild, Schrotflinten (Mortimer, Metilbahm) sowie den Calphade-Ausrüstungsliefervertrag. Laut mapmaster.io betreibt er den Thalwynd Ausrüstungsladen im Dorf Thalwynd."},
    {name:"Quentin",role:"Equipment Vendor · White Mountains outpost",region:"White Mountains (Außenposten)",conf:"medium",bio:"Ausrüstungshändler am Außenposten in den White Mountains; laut Spielbeschreibung Meisterschüler von Rekel, dem Schildschmied von Calphade. Sein Fernweh lässt den Laden oft unbesetzt, und er sammelt Kuriositäten aus den White Mountains. Sortiment laut questlog: Erze, Schilde (Rekel-Großschild, Hirschkönigs Schild, Tardik-Schild u. a.) sowie Ausrüstung der Reihen 'of the Fallen Kingdom' und 'of the Shadows'. Kein Supply Contract."},
    {name:"Leore",role:"Equipment Vendor · Delesyia",region:"Delesyia",conf:"medium",bio:"Ausrüstungshändler von Delesyia mit Laden im Herzen einer von Maschinen geprägten Stadt; laut Spielbeschreibung überzeugt, Ausrüstung raffinierter als jede Maschine zu fertigen, und insgeheim stark auf seinen Freund, den Schmied Renier, angewiesen. Sortiment laut questlog: Munition, Erze, Plate Armors of the World, Vol. I, Ferman-Plattenrüstung, delesyische Waffen (u. a. Delesyische Muskete, Marnis Muskete, Electro-Mecha-Waffen) sowie den Ausrüstungsliefervertrag mit Delesyia. Laut mapmaster.io auf der Südseite von Delesyia."},
    {name:"Khron",role:"Equipment Vendor · Tariv",region:"Tariv, Demeniss",conf:"high",bio:"Ausrüstungshändler im Zaubererdorf Tariv (laut mapmaster.io am Südeingang); laut Spielbeschreibung als Zauberer nur mäßig begabt, als Waffenschmied aber herausragend: Er fertigt Ausrüstung für andere Zauberer und hält von Zeit zu Zeit Riten für im Kampf Gefallene. Sortiment laut questlog: Munition, Erze, Accessories of the World, Vol. II, Stäbe (Schamanenstab, Stab des dunklen Anbeters u. a.), Icewing- und Frostcursed-Plattenrüstung sowie den Liefervertrag für Ausrüstung von Tariv."},
    {name:"Nork",role:"Equipment Vendor · Kharonso",region:"Kharonso, Hernand",conf:"high",bio:"Ausrüstungshändler im Trolldorf Kharonso hinter dem südwestlichen Gebirge Hernands (laut mapmaster.io bei einer Ausgrabungsstätte in Hernand); laut Spielbeschreibung verbindet er traditionelles Handwerk mit akademischem Wissen, das Bienenwachs zur Veredelung stammt von einer nahen Imkerei. Sortiment laut questlog: Munition, Erze, Ranged Weapons of the World - Feuerwaffen, Vol. I, Bekker-Waffen, Scholastein-Uniform, Runenläufer-Schild sowie den Ausrüstungsliefervertrag von Kharonso."},
    {name:"Ronan",role:"Back Alley Vendor · Buyer for the Beggars' Alliance",region:"Hernand - Communal Training Grounds",conf:"medium",bio:"Hinterhof-Händler bei den Schwerthalle in den Bruchbuden, einer von einem strengen Schwertkämpfer geführten Trainingshalle im Armenviertel. Laut Spielbeschreibung meidet die Bettlerallianz den Handel mit Diebesgut, um nicht als kriminelle Organisation zu gelten, vertraut herrenlose Antiquitäten aber Ronan an, der Geschäfte in Grenzen zu halten weiß. Sortiment laut questlog: Munition (auch Giftpfeil), Proviant, Key, Mask, Tarnumhang, Tarngewand, Sunset-Reed-Ausrüstung, Hohles Antlitz und Blaupause: Feine Angelrute."},
    {name:"Brek",role:"Back Alley Vendor · Demeniss",region:"Demeniss",conf:"medium",bio:"Hinterhof-Händler in Demeniss; laut Spielbeschreibung wurde er aus unbekanntem Grund von den Righteous Inquisitors gejagt, macht aber unbeirrt weiter Geschäfte. Sortiment laut questlog: Munition (auch Explosionspfeil), Proviant, Key, Mask, Tarnumhang, Tarngewand, Alchemieformel: Astrids Elixier, Knight-of-Carnage- und Condemner-Plattenrüstung, Streitkolben des Ehrgeizes und Caliburns Gnadenpistole. Laut mapmaster.io (Back-Alley-Shop-Liste) steht er neben einem Felsen an der Burgmauer in Demeniss; die Stadt wird dort nicht genannt."},
    {name:"Dahlia",role:"Innkeeper of Hernand Inn · Food shop and recipe vendor",region:"Hernand Inn, City of Hernand",conf:"high",bio:"Tavernenwirtin von Hernand; laut Spielbeschreibung ist ihre Taverne stets von Reisenden und Freeswords besucht, doch wo viele ein- und ausgehen, gibt es auch Zechpreller, was ihr große Sorgen bereitet. Laut Fextralife liegt das Hernand Inn im Zentrum der Stadt Hernand nahe Schneiderei, Schmiede und Ausrüstungsladen. Sortiment laut questlog: Kleine Tasche (50 Kupfer), Grundnahrung (Water, Brot, Bier, Käse, Trockenfleisch, Obstwein, Früchtetee, Fruchtsaft), warme Gerichte (u. a. Gedünsteter Fisch, Eingelegtes Gemüse, Gebratener Reiskuchen, Fischsuppe, Vogelfleischsuppe) sowie die Rezepte Eingelegtes Gemüse, Gedünsteter Fisch und Gebratener Reiskuchen. Außerdem verkauft sie den Hernand Essen-Liefervertrag (1.053 Kupfer); laut Item-Text erlaubt er den Kauf hernandischer Gerichte, der zugehörige Wissenseintrag nennt sie als Lieferantin und die Graumähnen als Kunden. Fextralife führt ihn als Food Trade Agreement, das erst bei höchstem Vertrauen freigeschaltet wird."},
    {name:"Conrad",role:"Greymane carpenter (furniture maker) and Vendor",region:"Greymane Camp",conf:"medium",bio:"Zimmermann der Graumähnen; laut Spielbeschreibung ein temperamentvoller junger Mann, der eher impulsiv handelt, als lange zu grübeln, und dabei oft für Chaos sorgt, sich aber nicht entmutigen lässt (er ist überzeugt, dass es beim nächsten Mal klappt). Eigene Commission 'Anfrage von Conrad's Request': Er will das Handwerksgeheimnis des besten Bettes, Kliff soll dazu einen Gelehrten am Scholastein-Institut fragen und das Geheimnis überbringen (Belohnung Mittelgroße Tasche). Sortiment laut questlog (über 25 Posten): Gerichte (z. B. Vollgeladener Fischbrei, Reichliche gedünstete Meeresfrüchte), die fertigen Elixiere Apollonia's und Freyas Elixier (je 300 Kupfer), Rezept: Eingelegtes Gemüse, Stoffrüstungen (u. a. Fundamentalist's, Antumbra und Demeniss-Rebell), Feuerspeer (1.300 Kupfer), Runenläufer-Schild (1.057 Kupfer), Färbemittel: Frühlingsgrün und Haustier-Unterkünfte. Wo genau im Lager sein Stand liegt, ist nicht erfasst."},
    {name:"Grimnir",role:"Master craftsman of Kilnden Workshop · Kuku Blacksmith",region:"Kilnden Workshop, Hernand",conf:"high",bio:"Laut Spielbeschreibung ein Meister der Kilnden-Werkstatt, der in Hernand durch die dort seltene Visione auffällt: ein brillanter Ingenieur, der den Kuku-Topf allein anhand des uralten Bildes aus einem Erinnerungsfragment wiederherstellte, dessen arrogante und egozentrische Art ihn aber oft selbst Hindernisse schaffen lässt. Für die Reparatur von Generator und Brennofen verspricht er Kliff einen Eisentopf (Mission 'Der geheimnisvolle Topf', Kapitel 4; schaltet die Kuku-Werkstatt frei). Bei ihm werden Kuku-Items und -Packs gefertigt und mit Sanktum-Cores ausgebaut (Details auf der Seite Orte & Glocken: Kilnden-Werkstatt); laut questlog fertigt er außerdem Munition (Pfeil, Bullet, Kleine Kanonenkugel, Giftpfeil), Schmuck und zahlreiche Rüstungen, darunter The Masked Liberator's, Blackwing und Skyblazer."}
  ]
};
