// d12-dlc.js: Datenbestand der Seite "Charting the Unknown" (erster DLC, Patch 2.04.00 vom 29.10.2026).
// Angelegt am 31.10.2026 (Bauagent B). Faktenbasis: _run_2026-10-31-dlc-inhalte/FAKTEN-DLC.md (Abschnitte C bis L)
// und fuer Erscheinen/Preis/Zugang _run_2026-10-29-dlc/FAKTEN.md. Nichts hier ist geraten: was keine Quelle
// belegt, steht als "nicht belegt" da.
//
// Feldvertrag (gilt fuer App-Renderer renderDlc() in index.html UND scripts/seo-parts/charting-the-unknown.mjs):
//   Wert = "Text" (belegt) | {v:"Text", c:"ok"|"unb"|"nb", q:"Quelle/Hinweis"} | [Wert, Wert, ...]
//   c: ok = belegt (offizielle Notice oder mind. zwei unabhaengige Guides), unb = unbestaetigt (nur eine Quelle,
//   wird grau mit Vermerk gezeigt), nb = nicht belegt (gesucht, nichts gefunden). Fehlt c, gilt "ok".
//   Eintraege mit eigenem c (Zeile ganz unbestaetigt) erben das auf alle Felder ohne eigenes c.
// Item-, Orts-, Boss- und Questnamen bleiben englisch (Spielschreibweise der Quellen); deutsch nur, wo die
// offizielle deutsche Notice den Begriff vorgibt. Zahlen im deutschen Format (2.000 statt 2,000).
// Die neue DLC-Ausruestung steht NICHT hier, sondern in WEAPONS (d01) und ARMOR (d02) mit dem Feld
// dlc:"Charting the Unknown"; die Seite filtert danach.
//
// Erweiterung Nachtlauf 01.11.2026 (Orchestrator B), alle Felder optional, Werte wie oben:
//   DLC_ISLANDS[i]: where (Lage), nexus (Abyss Nexus), unlock (Erschliessung/Freischaltung), info (Besonderheiten)
//   DLC_SHIPS[i]: vendor (Verkaeufer), crew (Besatzungsplaetze)
//   DLC_MOUNTS[i]: where (Fundort), trust (Vertrauen/Futter), stats (Werte)
//   DLC_QUESTS[i]: req (Voraussetzung), steps:[{name, d, reward, c, q}] (ersetzt subs in der Anzeige, wenn vorhanden)
//   DLC_GARDEN[i]: bq (Quelle der Bossnamen, Standard "GameRant"; bc:"ok" = Bossnamen belegt)
//   DLC_TRADE: Seehandel-Waren {name, buy, sell, note, c, q}            -> Zeilen-ID dlc-ware-<slug>
//   DLC_HOMES: Wohnsitze {name, where, how, note, c, q}                -> Zeilen-ID dlc-wohnsitz-<slug>
//   DLC_RELIC_SHOPS: Relic-Haendler {name, where, sells, unlock, c, q} -> Zeilen-ID dlc-relic-<slug>
//   Leere Arrays = Tabelle wird nicht gezeigt.
//
// Ausbau 05.11.2026 (Paket d-dlc-welt): Schrittbeschreibungen und neue Reihen in DLC_QUESTS aus den Missionstexten der Spieldaten
//   (quest.dlc_01), Piratenschiff-Steckbriefe aus item.dlc_01 ("Pirate Ship Alert"), Inselbeschreibungen aus knowledge.dlc_01;
//   DLC_ISLANDS[i].de (deutscher Inselname laut Spieltext); neue Gruppe "Romanze" im Renderer (who beginnt mit "Romanze").

const DLC_META = {
  name: "Charting the Unknown",
  full: "Crimson Desert Enhanced: Charting the Unknown",
  release: "29.10.2026, 22:00 UTC (23:00 CET in Germany)",
  patch: "2.04.00",
  hotfixes: "Hotfix for 2.04.00 as well as 2.04.02 through 2.04.07 (bug fixes, among others for development, diving, romance and facilities; 2.04.04 and 2.04.05 on 01.11.2026, 2.04.06 on 04.11.2026, 2.04.07 on 05.11.2026); followed by patch 2.04.08 on 06.11.2026 (underwater caves, Free Building, proposal quest, Leviakan's Scale) and patch 2.05.00 on 13.11.2026 (DLC for Mac, Free Building, diving, seafaring, Leviakan's Scale on Bergel Island, harpoon gun at the vendor)",
  price: "24.99 € in the Steam store (Pearl Abyss does not state a price itself)",
  platforms: "Steam (Windows and macOS), PlayStation 5, Xbox Series X|S, Epic Games Store; on Mac, per Pearl Abyss, only added with patch 2.05.00 (13.11.2026), purchase via the \"Buy DLC\" menu on the title screen; in the Mac App Store the game update 2.05.00 is still in preparation",
  checked: "13.11.2026",
  // Garten der Pruefungen: hoechstens so viele spielbare Charaktere je Lauf (offiziell, Patch-Notes 2.04.00)
  gardenChars: 3
};

// Zugang Schritt fuer Schritt. d = belegt, u = Zusatz mit eigener Quellenlage.
const DLC_ACCESS = [
  {t: "Buy the DLC and update the game", d: "The DLC is bought and downloaded via the \"Buy DLC\" menu on the title screen. Update the game to the latest version first (patch 2.04.00). Steam requires the base game Crimson Desert Enhanced."},
  {t: "Ocean and ships", d: "The ocean quest \"A Wider World\" begins after the main quest \"Howling Hill\" and once the Greymanes have expanded the Greymane Camp sufficiently. Per guides, this specifically means: complete the questline \"United Will\" including the later \"Camp Expansion\" (not the earlier quest of the same name in \"Return of the Comrades\")."},
  {t: "Diving", d: "Diving has no special requirement, also on the coast and in inland lakes.", u: {v: "Game8 requires Chapter 3, camp expansion and the ship; this only applies to the deep diving spots in the ocean.", c: "unb", q: "Game8"}},
  {t: "New stories for Kliff, Oongka and Damiane", d: "One separate questline each after the main quest \"Journey's End\", found in the Adventure Journal."},
  {t: "Garden of Trials and Dragonfall Castle", d: "Both after the main quest German \"Ende der Reise\"; for the castle, also free the outpost."},
  {t: "Free building", d: "After the camp at Howling Hill is finished and after the Greymanes faction quest \"Request from Luke\" in \"Grounds of Sunrise\". Menu: Decorate, house floor plan, Free Building."},
  {t: "Manage facilities", d: "Liberate the region, complete its faction quest, camp established. A purple lease notification then appears; leasing is done via the map, \"Facilities\" tab, Lease."}
];
const DLC_WARN = [
  {t: "Kliff only", d: "Greymanes faction quests cannot be reliably continued with Damiane or Oongka (officially known bug). Therefore play the DLC series \"A Wider World\" as Kliff. The romance series also run internally as Greymanes faction quests and should therefore be affected as well (own conclusion, not tested)."},
  {t: "Save files", d: "Save files from an environment with the DLC can be neither loaded nor used via Cross-Save without the DLC."}
];

// C1 Schiffe. stats = Health / Inventar / Tempo / Beschleunigung / Handling.
const DLC_SHIPS = [
  {name: "Humble Rowboat", price: ["2,000 camp funds in Vellua", {v: "6,000 in Steinwacht Harbor, 8,000 in Delesyia, 10,000 in Demeniss Harbor", c: "unb", q: "th.gl"}], vendor: "Ship managers in Vellua, Demeniss Harbor, Delesyia and Steinwacht Harbor", obtain: ["Buy from the ship manager", {v: "In the game data the boat is only called \"Ferry\".", c: "unb", q: "th.gl"}], stats: {v: "100 / 6 / 1 / 1 / 1", c: "unb", q: "Power Up Gaming"}},
  {name: "Small Greymane Ship", price: "no purchase price", vendor: {v: "no vendor", c: "nb"}, obtain: "Self-built: dispatch \"Construction of a Small Sailing Ship\" in Vellua, quest \"A Call from Beyond the Horizon\"", stats: {v: "5.100 / 14 / 3 / 1 / 1", c: "unb", q: "Power Up Gaming; in the source table a value is missing in this row, the column assignment is uncertain"}},
  {name: "Small Hernandian Ship", price: "40,000 camp funds", vendor: "Hopkins, ship manager in Vellua (Grace's Realm)", obtain: "Buy from the ship manager", stats: {v: "5.000 / 14 / 1 / 1 / 1", c: "unb", q: "Power Up Gaming"}},
  {name: "Medium Hernandian Ship", price: "1,200,000 camp funds", vendor: "Hopkins, ship manager in Vellua (Grace's Realm)", obtain: "Buy from the ship manager", stats: {v: "7.500 / 22 / 2 / 1 / 1", c: "unb", q: "Power Up Gaming"}},
  {name: "Large Hernandian Ship", price: "6,000,000 camp funds", vendor: "Hopkins, ship manager in Vellua (Grace's Realm)", obtain: "Buy from the ship manager", stats: [{v: "10.000 / 36 / 2 / 2 / 1", c: "unb", q: "Power Up Gaming"}, {v: "per GameRant the best ship in all stats and in crew slots", c: "unb", q: "GameRant"}]},
  {name: "Small Demenissian Ship", c: "unb", q: "th.gl", price: "40,000 camp funds", vendor: "Cruise (German \"Cruze\"), ship manager in Demeniss Harbor", obtain: "Buy from the ship manager", stats: {v: "not confirmed", c: "nb"}},
  {name: "Medium Demenissian Ship", c: "unb", q: "th.gl", price: "1,200,000 camp funds", vendor: "Cruise (German \"Cruze\"), ship manager in Demeniss Harbor", obtain: "Buy from the ship manager", stats: {v: "not confirmed", c: "nb"}},
  {name: "Large Demenissian Ship", c: "unb", q: "th.gl", price: "6,000,000 camp funds (th.gl vendor list, IGN, Mobalytics; game8 lists 60,000,000, but 6,000,000 in the same table for the Large Hernandian Ship, so an extra zero)", vendor: "Cruise (German \"Cruze\"), ship manager in Demeniss Harbor", obtain: "Buy from the ship manager", stats: {v: "not confirmed", c: "nb"}},
  {name: "Small Delesyian Ship", price: {v: "40,000 camp funds", c: "unb", q: "th.gl"}, vendor: "Dwight, ship manager in Steinwacht Harbor (south of Tauhafen)", obtain: "Buy from the ship manager", stats: {v: "not confirmed", c: "nb"}, c: "unb", q: "per th.gl only"},
  {name: "Medium Delesyian Ship", c: "unb", q: "th.gl", price: "1,200,000 camp funds", vendor: "Barrett, ship manager in Delesyia", obtain: "Buy from the ship manager", stats: {v: "not confirmed", c: "nb"}},
  {name: "Large Delesyian Ship", c: "unb", q: "th.gl", price: "6,000,000 camp funds (th.gl vendor list, IGN, Mobalytics; game8 lists 60,000,000, but 6,000,000 in the same table for the Large Hernandian Ship, so an extra zero)", vendor: "Barrett, ship manager in Delesyia", obtain: "Buy from the ship manager", stats: {v: "not confirmed", c: "nb"}},
  // 02.11.2026: sieben Schiffe nur aus den Spieldaten (Riding_*-Datensätze in characterinfo.dlc_01), ohne Händler; Erwerb nicht belegt.
  {name: "Medium Greymane Ship", c: "unb", q: "Spieldaten", price: {v: "not confirmed", c: "nb"}, vendor: {v: "not confirmed", c: "nb"}, obtain: [{v: "Acquisition not confirmed. The game data knows the construction dispatches \"Shipbuilding\" and \"Construction of a Large Sailing Ship\", without naming a ship.", c: "nb"}, "Game text: main transport ship of the Greymanes with plenty of cargo space and heavy armament."], stats: {v: "not confirmed", c: "nb"}},
  {name: "Large Greymane Ship", c: "unb", q: "Spieldaten", price: {v: "not confirmed", c: "nb"}, vendor: {v: "not confirmed", c: "nb"}, obtain: [{v: "Acquisition not confirmed. The game data knows the construction dispatches \"Shipbuilding\" and \"Construction of a Large Sailing Ship\", without naming a ship.", c: "nb"}, "Game text: large main transport ship of the Greymanes with a great deal of cargo space and heavy armament."], stats: {v: "not confirmed", c: "nb"}},
  {name: "Phantom Ship", c: "unb", q: "Spieldaten, KeenGamer", price: {v: "no purchase price, self-build only: 750,000 camp funds", c: "unb", q: "KeenGamer"}, vendor: {v: "no vendor, self-build only from a blueprint", c: "unb", q: "KeenGamer"}, obtain: [{v: "Sink the hostile ghost ship in the Sea of Silence area (the German game calls it German \"Das Jahr des Schweigens\"; southeast of Delesyia) and pick up the treasure map from the wreckage; on Iliya Island dig up the chest with the Blueprint: Ghost Ship with the shovel and read the blueprint. Then the dispatch \"Construction of a Ghost Ship\" appears in Steinwacht Harbor: 10 companions, 4 days 4 hrs, 750,000 Camp Funds, 45,000 Camp Stone, 45,000 Camp Wood, 90,000 Camp Provisions, Natural Pearl x5, Giant Jellyfish Skin x10, Obsidian x30.", c: "unb", q: "KeenGamer"}, "The game data knows the blueprint as the item \"Blueprint: Ghost Ship\" and the dispatch \"Construction of a Ghost Ship\". Game text: legendary sailing ship, around which sailors' yarns of the dead are woven."], stats: {v: "not confirmed", c: "nb"}},
  {name: "Assault Ship of the East", c: "unb", q: "Spieldaten, KeenGamer", price: {v: "no purchase price, self-build only: 750,000 camp funds", c: "unb", q: "KeenGamer"}, vendor: {v: "no vendor, self-build only from a blueprint", c: "unb", q: "KeenGamer"}, obtain: [{v: "On Samora Island, read the books \"In Search of the Legendary Ship\" and \"Ship of the East\" in the temple, then collect four pieces of the Blueprint of the Unknown Ship: two at the shipwreck near the Great Rock area (whirlpool near the Sea of Silence area, named German \"Das Jahr des Schweigens\" in the German game; dive), one in the Bravgork Shipyard (Regent's Heights, in the unfinished pirate ship behind the stairs) and one in the beach camp in the southeast of Estra Island (on a table in the tent). Combine the pieces in the inventory with \"Restore\" and read them; the dispatch \"Construction of an Unknown Ship\" runs in Steinwacht Harbor: 10 companions, 4 days 4 hrs, 750,000 Camp Funds, 45,000 Camp Stone, 45,000 Camp Wood, 90,000 Camp Provisions, Natural Pearl x5, Giant Hydrothermal Salamander Skin x10, Amber x10. In the inventory the ship is called \"Mysterious Ship\" until it is completed.", c: "unb", q: "KeenGamer"}, "The game data knows the four blueprint pieces (Blueprint of the Unknown Ship: Part 1 to 4) and the dispatch. Game text: legendary sailing ship with an iron-reinforced turtle shell that sank a fleet of the dead single-handedly."], stats: {v: "12,000 / not stated / 5 / 4 / 4; side cannons Dragon Ship Cannon, bow cannon Turtle Head Bow Cannon", c: "unb", q: "KeenGamer"}},
  {name: "Flagship of the East", c: "unb", q: "Spieldaten", price: {v: "not confirmed", c: "nb"}, vendor: {v: "not confirmed", c: "nb"}, obtain: [{v: "The game data knows the \"Blueprint of the Unfinished Ship\" in two parts (Part 1 and 2), the mission objectives \"Reconstruct the Blueprint of the Unfinished Ship\" and \"Build the Unfinished Ship\" and the dispatch \"Construction of the Unfinished Ship\". Locations of the parts, place and cost of the dispatch are not confirmed.", c: "nb"}, "Game text: Jian's unfulfilled dream of a flagship for Pailune, balanced and without weakness."], stats: {v: "not confirmed", c: "nb"}},
  {name: "The Drunken Catfish", c: "unb", q: "Spieldaten", price: {v: "not confirmed", c: "nb"}, vendor: {v: "not confirmed", c: "nb"}, obtain: [{v: "The game data knows the blueprint \"Blueprint: The Drunken Catfish\" and the dispatch \"Construction: Drunken Catfish\". How to get the blueprint and what the dispatch costs is not confirmed; whether the fight against the pirate ship (quest \"Pirate Ship: The Drunken Catfish\") yields it is likewise not confirmed.", c: "nb"}, "Game text: the ship of the catfish man (Crogg), designed solely out of revenge; the blueprint is roughly drawn over the schematics of a warship from Demeniss."], stats: {v: "not confirmed", c: "nb"}},
  {name: "Large Delesyian Naval Ship", c: "unb", q: "Spieldaten", price: {v: "not confirmed", c: "nb"}, vendor: {v: "not confirmed", c: "nb"}, obtain: [{v: "Acquisition not confirmed.", c: "nb"}, "Game text: large sailing ship of the navy of the Republic of Delesyia, a combat ship with multiple cannons that protects waterways and merchant ships."], stats: {v: "not confirmed", c: "nb"}}
];
const DLC_SHIP_NOTES = [
  "Ships can only be bought after you have your own Small Greymane Ship. Each harbor sells the ships of its region: Hernandian ships in Vellua, Demenissian ships in the harbor of Demeniss, Delesyian ships in Delesyia and the small one in Stonewatch Harbor.",
  {v: "The last seven ship cards (Medium and Large Greymane Ships, Ghost Ship, Storm Ship of the East, Command Ship of the East, The Drunken Catfish and the navy's Delesyian Navy Sailing Ship (L)) only appear in the game data, without a vendor. According to the game text, four of them are \"legendary\" ships that you build yourself from a blueprint (Ghost Ship, Storm Ship of the East, Command Ship of the East, The Drunken Catfish). For the Ghost Ship and the Storm Ship of the East, there is one acquisition method from one source each; for the other five, acquisition is not confirmed.", c: "unb", q: "KeenGamer, th.gl, Spieldaten"},
  "Official German names per the patch notes 2.04.06: Ghost Ship is called German \"Geisterschiff\" there, Storm Ship of the East German \"Sturmschiff des Ostens\" and The Drunken Catfish German \"trunkener Wels\". Fixed since then: the Kite Pirates could get inside the Storm Ship of the East, and defeating Ghost Ship and Drunken Catfish now guarantees that the reward goods are granted (the English notice words it the opposite, the German version is authoritative).",
  {v: "Stats of the Demenissian and Delesyian ships and crew slots per ship", c: "nb"}
];
// C2 Haendler, Waehrung, Folgequest
const DLC_SHIP_FACTS = [
  ["What are ships?", "A new means of transport. You can build a sailing ship yourself via a shipbuilding dispatch or buy it from ship managers; ship equipment is available from the ship managers in Demeniss and Delesyia."],
  ["Currency", "Ships cost camp funds, not Silver or Copper."],
  ["Vellua", "Hopkins in Grace's Realm sells and repairs ships and retrieves lost ships."],
  ["Demeniss and Delesyia", "Ship administrators at the Port of Demeniss (Cruise, Cruze in the German version) and at the Port of Delesyia (Barrett), plus a Vendor for ship equipment each (ship equipment shop): Juan at Demeniss Harbor, Joaquin at Delesyia Harbor."],
  ["Steinwacht-Hafen", "South of Tauhafen (Delesyia): another ship manager (Dwight) with the Delesyia Sailing Ship (S) and the ferry."],
  ["When to buy?", ["Only after your own Small Greymane Ship.", {v: "The vendors start selling once the dispatch to build a small sailing ship in Vellua has been completed in \"A Wider World\" (th.gl); Game8 names the follow-up quest \"Where the Wind Blows\" for this.", c: "unb", q: "th.gl, Game8"}]],
  ["Naval combat", "Cannons only fire with a gunner on board; the ship has its own health bar."],
  ["Sea trade", ["The sailing ship allows sea trade with new trade goods.", {v: "On Xamaca Island, Satyros Island and Samora Island, an island trading post each sells packaged island goods for Camp Funds (table below).", c: "unb", q: "th.gl"}, {v: "Where and at what price to sell the goods", c: "nb"}]],
  ["Wagon workshop", "Harbor areas now have a wagon workshop."]
];
// C3 Besatzung
const DLC_CREW = [
  {role: "First Mate", d: "Takes the helm when it is unmanned in combat."},
  {role: "Topman", d: "Sets the sails when you change speed."},
  {role: "Lookout", d: "Marks reefs and fish schools on the map."},
  {role: "Carpenter", d: "Repairs the ship; more carpenters repair faster."},
  {role: "Gunner", d: "Required to fire the cannons; each additional gunner operates one more cannon."},
  {role: "Sailor", d: "Fishes while the ship is stationary; required for development missions on islands."}
];
const DLC_CREW_NOTES = ["The crew can only be changed in port. Only that a role is filled counts, not who fills it."];
// C4 Schiffsbau per Entsendung
const DLC_SHIPBUILD = [
  ["Construction of a Small Sailing Ship", "The dispatch yields the Small Greymane Ship. A companion with Engineering is required."],
  ["Starting location", ["Vellua (Game8; the game data calls the dispatch \"small shipbuilding mission in Vellua\").", {v: "Output Lag names Pailune instead.", c: "unb", q: "Output Lag"}]],
  ["Cost and duration", {v: "Four sources give four different values; therefore no numbers are listed here.", c: "nb"}],
  ["Large Shipbuilding", {v: "2 days 10 hrs; 500,000 Camp Funds, 12,000 Camp Wood, 12,000 Camp Stone, 25,000 Camp Provisions; 20 companions (1 with Engineering); Shining Ore x100, Malachite x50, Hydrothermal Ore Deposit x45, Manganese x20. The source does not state which ship this produces.", c: "unb", q: "Game8"}],
  ["Shipbuilding", {v: "100,000 Camp Funds, 2,400 Camp Wood, 2,400 Camp Stone, 5,000 Camp Provisions, 7 companions, Glowing Ore x100, Malachite x50; the source does not state the duration, nor which ship is built.", c: "unb", q: "Game8"}],
  ["Legendary Ships", {v: "Ghost Ship and Eastern Storm Ship are built from a blueprint in Steinwacht Harbor: 10 companions each, 4 days 4 hrs, 750,000 Camp Funds, 45,000 Camp Stone, 45,000 Camp Wood, 90,000 Camp Provisions, 5 Nature Pearl, plus their own ingredients (see ship cards). The game data knows the dispatches for Eastern Command Ship and The Drunken Catfish, but costs and location are not confirmed.", c: "unb", q: "KeenGamer"}],
  ["Build or buy", {v: "Self-build costs fewer camp funds but needs more materials and time.", c: "unb", q: "Output Lag"}],
  ["Shipyard gear", {v: "All purchasable ships and the Greymane ships carry the Steel Ship Cannon and a sail of their type (e.g. Small Hernand Sail) from the shipyard. The Ghost Ship sails with Dark Spirit Ship Cannon, Dark Spirit Ship Cannon and Great Sail of the Wandering Vengeful Spirit, the two Ships of the East with the Dragon Ship Cannon.", c: "unb", q: "th.gl"}]
];

// D Schiffsteile. Kaufpreise doppelt belegt: Game8 in Silver, th.gl in Copper (1 Silver = 100 Copper). Boni nur laut Game8.
const DLC_SHIP_PARTS = [
  {name: "Bright Iron Prow Cannon", type: "Front Cannon", size: "Large", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "30 Silver (3,000 Copper)", bonus: {v: "none given", c: "unb", q: "Game8"}},
  {name: "Captain's Bow Cannon", type: "Front Cannon", size: "Large", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "240 Silver (24,000 Copper)", bonus: {v: "none given", c: "unb", q: "Game8"}},
  {name: "Iron Naval Cannon", type: "Side Cannon", size: "Large", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "30 Silver (3,000 Copper)", bonus: {v: "none given", c: "unb", q: "Game8"}},
  {name: "Gilded Naval Cannon", type: "Side Cannon", size: "Large", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "240 Silver (24,000 Copper)", bonus: {v: "none given", c: "unb", q: "Game8"}},
  {name: "Small Tideblessed Sail", type: "Sail", size: "Small", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "70 Silver (7,000 Copper)", bonus: {v: "Health +100, Speed +1", c: "unb", q: "Game8"}},
  {name: "Medium Tideblessed Sail", type: "Sail", size: "Medium", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "140 Silver (14,000 Copper)", bonus: {v: "Health +100, Speed +1", c: "unb", q: "Game8"}},
  {name: "Large Tideblessed Sail", type: "Sail", size: "Large", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "175 Silver (17,500 Copper)", bonus: {v: "Health +100, Speed +1", c: "unb", q: "Game8"}},
  {name: "Small Demenissian Sail", type: "Sail", size: "Small", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "110 Silver (11,000 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Medium Demenissian Sail", type: "Sail", size: "Medium", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "220 Silver (22,000 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Large Demenissian Sail", type: "Sail", size: "Large", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "275 Silver (27,500 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Small Delesyian Sail", type: "Sail", size: "Small", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "110 Silver (11,000 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Medium Delesyian Sail", type: "Sail", size: "Medium", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "220 Silver (22,000 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Large Delesyian Sail", type: "Sail", size: "Large", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "275 Silver (27,500 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Small Tidesworn Sail", type: "Sail", size: "Small", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "110 Silver (11,000 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Medium Tidesworn Sail", type: "Sail", size: "Medium", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "220 Silver (22,000 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Large Tidesworn Sail", type: "Sail", size: "Large", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "275 Silver (27,500 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Giant Golden Compass Sail", type: "Sail", size: "Special", vendor: "craftable only: manual from the chest behind the waterfall in Castaway's Shelter (Ocula Island), then at a workbench", price: "Materials: Natural Pearl x1, Shiny Ore x30, \"Giant Hydrothermal Salam\" (spelled this way, amount missing), Flawless Timber x200, Fleece x90", bonus: "Health +200, Speed +2", c: "unb", q: "Game8; size \"Special\" refers to the ship type \"Special Ship\", relation unclear"},
  {name: "Medium Gentle Wave Figurehead", type: "Figurehead", size: "Medium", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "125 Silver (12,500 Copper)", bonus: {v: "Health +400", c: "unb", q: "Game8"}},
  {name: "Large Gentle Wave Figurehead", type: "Figurehead", size: "Large", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "156 Silver (15,600 Copper)", bonus: {v: "Health +400", c: "unb", q: "Game8"}},
  {name: "Medium Gentle Wave Stern", type: "Stern", size: "Medium", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "140 Silver (14,000 Copper)", bonus: {v: "Health +100, Handling +1", c: "unb", q: "Game8"}},
  {name: "Large Gentle Wave Stern", type: "Stern", size: "Large", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "175 Silver (17,500 Copper)", bonus: {v: "Health +100, Handling +1", c: "unb", q: "Game8"}},
  {name: "Large Fair Wind Figurehead", type: "Figurehead", size: "Large", vendor: "both Ship Outfitters (Demeniss Port and Port Delesyia)", price: "250 Silver (25,000 Copper)", bonus: {v: "not confirmed", c: "nb"}, c: "unb", q: "th.gl"},
  {name: "Large Fair Wind Stern", type: "Stern", size: "Large", vendor: "both Ship Outfitters (Demeniss Port and Port Delesyia)", price: "275 Silver (27,500 Copper)", bonus: {v: "not confirmed", c: "nb"}, c: "unb", q: "th.gl"},
  {name: "Long-Horned Fish Figurehead", type: "Figurehead", size: {v: "not confirmed", c: "nb"}, vendor: "Blueprint from Lafi (Relic Exchange, Port Delesyia) at trust 100, then craft", price: "50 Ancient Relics (blueprint)", bonus: {v: "not confirmed", c: "nb"}, c: "unb", q: "th.gl"},
  {name: "Long-Horned Fish Stern", type: "Stern", size: {v: "not confirmed", c: "nb"}, vendor: "Blueprint from Lafi (Relic Exchange, Port Delesyia) at trust 100, then craft", price: "50 Ancient Relics (blueprint)", bonus: {v: "not confirmed", c: "nb"}, c: "unb", q: "th.gl"},
  {name: "Large Tidewish Sail", type: "Sail", size: "Large", vendor: "Blueprint from Lafi (Relic Exchange, Port Delesyia), then craft", price: "12 Ancient Relics (blueprint)", bonus: {v: "not confirmed", c: "nb"}, c: "unb", q: "th.gl"},
  {name: "Chain-Breaking Wolf Figurehead", type: "Figurehead", size: {v: "not confirmed", c: "nb"}, vendor: "Blueprint in a chest in the cave behind a waterfall on the south side of Samora Island (entrance via dash attack), then craft", price: {v: "not confirmed", c: "nb"}, bonus: "Ship Health +1,000", c: "unb", q: "Mobalytics"},
  {name: "Medium Fair Wind Figurehead", type: "Figurehead", size: "Medium", vendor: "Twitch drop week 2 (DLC only)", price: "Twitch drop", bonus: {v: "not confirmed", c: "nb"}},
  {name: "Medium Fair Wind Stern", type: "Stern", size: "Medium", vendor: "Twitch drop week 2 (DLC only)", price: "Twitch drop", bonus: {v: "not confirmed", c: "nb"}},
  {name: "Medium Fair Wind Sail", type: "Sail", size: "Medium", vendor: "Twitch drop week 2 (DLC only)", price: "Twitch drop", bonus: {v: "not confirmed", c: "nb"}}
];
const DLC_PART_NOTES = [
  "It is officially confirmed that ship equipment is sold by the ship managers in Demeniss and Delesyia. A ship is required before parts can be equipped. Game8 gives the purchase prices in Silver and the game data database th.gl in Copper, and they match (1 Silver = 100 Copper).",
  {v: "Only Game8 lists the bonuses of the purchasable parts (page version 31.10.2026).", c: "unb", q: "Game8"},
  {v: "Relic Vendor Lafi in Port Delesyia sells blueprints for ship parts (Long-Horned Fish Figurehead and Stern, Large Tidewish Sail).", c: "unb", q: "th.gl"},
  "The Fair Wind parts in size Medium are Twitch drops; the Large versions of the figurehead and stern are sold by the outfitters."
];

// E Inseln. Namen aus der Regionsliste der MapGenie-Karte und den Spieldaten (th.gl); eine zweite Quelle hebt
// den Namen auf belegt. 17 Inseln = alle Inseln der DLC-Regionsdatei region.dlc_01.paloc. Red Hangs Island steht in der
// Hauptspiel-Datei region.paloc und ist deshalb nur ein Hinweis in DLC_ISLAND_FACTS (Lücken-Audit 03.11.2026).
// Winding Island bewusst NICHT als Insel: nur aus einem Questnamen bekannt. Slugs nicht aendern
// (Abhakliste cd_r2_dlc_inseln haengt daran).
const DLC_ISLANDS = [
  {name: "Auronui Island", de: "", where: "Southeast of Vellua", unlock: "First undeveloped island of the \"A Wider World\" series; development mission \"Footsteps in Unfamiliar Lands\" at the anchorage", info: ["Relic Vendor Reyard (archaeologist, returns here after every expedition).", "Cave with the Forgotten Treasure Map (quest \"Secret of the Winding Island\").", {v: "Extensive coral reefs.", c: "unb", q: "th.gl"}, "Game text: two rocky islands with dense greenery, a small sandy beach and coral reefs in clear, shallow water."]},
  {name: "Samora Island", de: "", where: {v: "East of Delesyia.", c: "unb", q: "KeenGamer"}, info: ["Relic Vendor Cartaine with occupation and pet outfits.", "Location of the Naval Officer's Hat; waterfall caves.", "Occupied by pirate gangs (mission \"Pirates Occupying the Island\"); after defeating Welsmensch the island is liberated (mission \"The Stolen Relic\", part of \"The Remote Island\").", "Per bounty posters, the pirate ships \"The Grim Wind\" (fleet of three ships) and \"The Drunken Catfish\" (quest \"Bounty Posters: Pirate Ships on the Ocean\") sail near the island. Game8 also places \"Scream of the Siren\" here, while the bounty poster names Saeon Island.", {v: "Island trading post (Harris); the surrounding waters are full of pirates. Ocean ruins of the \"Ocean Ruins\" challenge.", c: "unb", q: "th.gl"}, "Game text: The inhabitants have guarded the seal of the giant serpent for generations."]},
  {name: "Satyros Island", de: "", where: {v: "Per Mobalytics, the southern of two closely neighboring islands in the far southwest, with a village at the waterfall.", c: "unb", q: "Mobalytics"}, info: ["Relic Vendor with Abyss Gear blueprints and pet clothing.", {v: "Island boss Satyros, chief of the Satyrs (quest \"Isolated Island Chief\"), with the Satyr Spear as loot. The Relic Vendor is Evander; also an Island Trading Post (Killiian) and Ocean Ruins.", c: "unb", q: "th.gl"}, "The island is ruled by the Satyros (mission \"A Tribe That Hunts Intruders\"). Game text: island of worshippers of raw strength with dense forests and waterfalls, but deadly dangers in the rough terrain; named after the chieftain and strongest warrior Satyros."]},
  {name: "Ocula Island", de: "", where: ["In the southeastern ocean", "Reachable by boat from Samora Island: a game data challenge requires the trip in under 10 minutes."], info: [{v: "Castaway's Shelter with the manual for the Giant Golden Compass Sail; location of the Spiral Spear.", c: "unb", q: "Game8, Mobalytics (one detail each)"}, "Per the bounty profile, the pirate fleet German \"Die Teufelsbeute\" (four warships) cruises near the island.", "Game text: island with a lake between rugged rock ridges and dense forests, narrow white sandy beaches and the atmosphere of a hidden retreat."]},
  {name: "Cloven Hoof Isle", de: "", where: {v: "East of Delesyia, two landmasses", c: "unb", q: "Mobalytics"}, info: [{v: "Stairs up to the rock peaks, whose origin nobody knows.", c: "unb", q: "th.gl"}, {v: "Buried chest with the Horn of the Protector.", c: "unb", q: "Mobalytics"}, "Game text: the island is shaped like a split hoof; the only human traces are debris from a washed-up wreck and a staircase to the rocky peaks."]},
  {name: "Navrah Island", de: "", info: ["Spelling per the game text and the MapGenie map; Mobalytics writes \"Navra\".", {v: "Center of the island: buried chest with the Silverwave Longsword, among stone piles near the Abyss Nexus (th.gl map and Game8, checked 03.12.2026; Mobalytics and KeenGamer name the northern part of the east coast).", c: "ok"}, "Game text: a huge shipwreck lies at the center, with countless more wrecks all around; there are no signs of human life, apparently no one made it here alive."]},
  {name: "Razanui Island", de: "", info: [{v: "Abandoned island of the island boss Reggis the Isleguard, a man-eating giant imp (quest \"Predator of the Abandoned Island\"); Ocean Ruins.", c: "unb", q: "th.gl"}, "A pirate gang holds the island (mission \"Pirate Siege Ring\"); the Razanui Bone Nest is located in the area. Game text: island of bone mountains, once the lair of notorious pirates, now only the roars of starving monsters echo."]},
  {name: "Bergel Island", de: "", where: {v: "South of Delesyia; the route to Estra Island passes Bergel to the southeast.", c: "unb", q: "KeenGamer"}, info: [{v: "Cave of Sorrow with the boss Rohan Cooper (quest of the same name); Ocean Ruins.", c: "unb", q: "th.gl"}, {v: "Obsidian deposit to mine (5 Obsidian each).", c: "unb", q: "KeenGamer"}, "Game text: serpent statues and an altar of unknown origin testify to a watch over a slumbering evil; the site looks deliberately destroyed and lies in the dense fog of the island."]},
  {name: "Iliya Island", de: "", where: {v: "South of Delesyia: from the South Sea continue south through the Central Waters.", c: "unb", q: "KeenGamer"}, info: [{v: "Two Ocean Ruins (at the rocky hill and at the cliff).", c: "unb", q: "th.gl"}, {v: "The chest with the blueprint: Ghost Ship is here (treasure map from the sunken Phantom Ship).", c: "unb", q: "KeenGamer"}, "Game text: island with the weathered remains of a once-mighty civilization."]},
  {name: "Phragma Island", de: "", info: [{v: "Ocean Ruins.", c: "unb", q: "th.gl"}, "Game text: island with three towering rock spires; in calm seas you can walk between the peaks as if over the water."]},
  {name: "Carcano Island", de: "", info: [{v: "Ocean Ruins.", c: "unb", q: "th.gl"}, "Game text: Reefs form a vast ring whose shape no human hand could create."]},
  {name: "Nirakan Island", de: "", info: [{v: "Ocean Ruins.", c: "unb", q: "th.gl"}, "Per bounty poster, the pirate fleet \"The Bloody Stake\" (four ships) sails near the island. Game text: island shaped like a shark tooth, with no signs of civilization apart from washed-up wrecks, with untouched nature."]},
  {name: "Xamaca Island", de: "", info: [{v: "Remote island far from the mainland with an Island Trading Post (Ludic).", c: "unb", q: "th.gl"}, "Game text: gently curved coasts reminiscent of a vacation paradise; the wrecks all around show how treacherous the waters are."]},
  {name: "Drangar Island", de: "", info: ["Per bounty poster, the pirate ship \"The Sea Claw\" cruises south of the island (quest \"Bounty Posters: Pirate Ships on the Ocean\"). Game text: rocky island where a massive rock mountain rises alone from the sandy beach; a staircase-like structure stands there, but it seems no one has been here for a long time."]},
  {name: "Estra Island", de: "", where: {v: "Far south: from Delesyia through the South Sea, southeast past Bergel Island and on further south; beach camp in the southeast.", c: "unb", q: "KeenGamer"}, info: [{v: "At the beach camp, a part of the unknown ship's blueprint lies on a table in the tent (path to the Storm Ship of the East).", c: "unb", q: "KeenGamer"}, "Per bounty poster, the pirate ship \"Revenge of the Sea\" sails west of the island. Game text: wide rocky plateaus merge into a curved coastline, green rock ridges shape a peaceful landscape."]},
  {name: "Saeon Island", de: "", info: ["Per bounty poster, the pirate ship German \"Der Schrei der Sirene\" cruises near the island (quest German \"Kopfgeldsteckbriefe: Piratenschiffe auf dem Ozean\"). Game text: island with a huge rock cave; on the coast stand tombstone-shaped rocks with perfectly round, strikingly precise holes, plus remains of an old shipwreck and two skeletons."]},
  {name: "Spagnola Island", de: "", info: ["Per bounty posters, the pirate fleets German \"Die scharlachrote Witwe\" (nearby) and German \"Der schwarze Krummsäbel\" (south) cruise near the island. Game text: island of sand and rock; in the middle of the beach, huge rocks rise like a jagged ridge, and the contrast of light sand and dark stone looks bizarre."]}
];
const DLC_ISLAND_FACTS = [
  ["Pywel's Great Ocean", ["New sea region in the south and southeast (Great Ocean of Pywel) with the sub-areas East Sea of Pywel and South Sea of Pywel.", "Officially there are \"several yet undeveloped islands\" with development missions; Pearl Abyss does not give a number."]],
  ["Number of islands", "17 new islands: that is how many the DLC region file of the game data lists, and Game8 also gives 17 (not to be confused with the 17 new residences). The MapGenie map additionally counts Red Hangs Island, which belongs to the base game according to the game data."],
  ["Red Hangs Island (base game)", ["Not a DLC island, but located in the Shark area near the coast of Delesyia.", {v: "In the South Sea of Pywel; the Sharks stay near the hydrothermal vents, good for taming a Shark.", c: "unb", q: "Sportskeeda"}, {v: "Location of the Wailing Sea Greathammer.", c: "unb", q: "Mobalytics"}]],
  ["Access", "Liberate the island, then send the Greymanes there via dispatch; the island then appears in the \"Facilities\" map tab."],
  ["Development in detail", {v: "3 Deckhands on board, ship within the facility's range, Auronui takes 12 hrs; the mission can only be completed on the island or the ship, otherwise it gets stuck at 100%.", c: "unb", q: "Output Lag"}],
  ["Hotfixes", "\"Footsteps in Unfamiliar Lands\" can be started from the starting location since the hotfix to 2.04.00; since 2.04.02 the exploration notification starts missions directly from the menu."],
  ["Pirate islands", ["Islands near Delesyia held by pirates can be liberated and claimed as a base.", {v: "This includes the questline \"Remote Islands\": liberate an island village overrun by pirates and bring the residents to safety.", c: "unb", q: "th.gl"}]],
  ["Abyss Nexus and Cressets", ["The ocean also has Abyss Nexus for fast travel and Abyss puzzles.", {v: "At least one Abyss Nexus on each island, plus Abyss Cressets.", c: "unb", q: "Game8"}]],
  ["Ocean Ruins", {v: "Challenge \"Ocean Ruins\" (Ties of the Waves) with 9 ruins on Samora, Iliya (two), Razanui, Phragma, Bergel, Carcano, Satyros and Nirakan Island; each yields 2 to 3 Abyss Artifacts and Ancient Relics.", c: "unb", q: "th.gl"}],
  ["Treasure Maps", ["Officially \"numerous treasure maps\"; a shovel is needed for buried chests.", {v: "The Forgotten Treasure Maps are numbered (at least up to #39). They are available in quests, on the pirate ships of \"Outlaws of the Ocean\" and from Relic Vendors, partly only from trust 100.", c: "unb", q: "th.gl"}]],
  ["Ports", "Vellua (south of Hernand), Port of Demeniss, Port of Delesyia and Stoneward Harbor (south of Dewhaven)."],
  ["Underwater Areas", ["Great Trench, Great Rocky Reef and Rocky Reef, Sea Serpent Kelp Forest, hydrothermal vents, Great Coral Reef.", {v: "Other names on the map: Belcross Kelp Forest, Central Waters, Coral Reef, Coral Reef Colony, Coral Sea, Dead Coral Sea, Great Hydrothermal Vents, Sea of Silence (German game text German \"Das Jahr des Schweigens\"; the German patch notes 2.04.08 say German \"Meer des Schweigens\", Mobalytics \"Silent Sea\"), Seafloor Plain, Trench. Also Forgotten Ocean Ruins and Great Ocean's Scar Cave.", c: "unb", q: "MapGenie, Mobalytics"}]],
  ["Winding Island", {v: "Known only from the quest name \"Secret of the Winding Island\"; IGN places the quest on Auronui. There is no island of this name on the map, so it is not listed here as a separate island.", c: "unb", q: "IGN, MapGenie"}]
];

// F Tauchen
const DLC_DIVE = [
  ["Breath Gauge", "A breath gauge is new. Maximum breath capacity determines how long you can dive."],
  ["Increase Breath", "Refine the diving suit; new dishes briefly regenerate breath."],
  ["Charter's Helm and Suit", ["+120 maximum breath each (pre-order set \"Explorer's Diving Suit Set\").", {v: "As duration: 2 minutes each, 4 in total (Mobalytics, Sportskeeda) versus \"almost 5 minutes\" (GameRant); you use it up faster at depth.", c: "unb", q: "Sources contradict each other"}]],
  ["Diving suit without pre-order", ["Relic Vendors sell finished pieces and blueprints: Sulivan in Demeniss Port sells the Marine Charter's Diving Set.", {v: "Sulivan sells the normal and the light version (Light) of helmet, suit, gloves and boots for 5 and 7 Ancient Relics respectively; Reyard on Auronui sells blueprints for Charter Assistant's Diving Helm and Suit (7 each).", c: "unb", q: "th.gl"}]],
  ["A.T.A.G.", ["New sea exploration gear lets the A.T.A.G. dive.", {v: "Name and recipe", c: "nb"}]],
  ["Breathing Apparatus", ["Explorer's Breathing Device as a blueprint from Reyard (Auronui), the stronger Propulsion Breathing Device from Sulivan (Demeniss Port); effect in the \"Other equipment\" table.", {v: "The blueprints cost 3 and 30 Ancient Relics respectively.", c: "unb", q: "th.gl"}]],
  ["Ancient Relics", "New currency from wrecks, chests, ocean bosses and island liberations; displayed at the top right like Silver. Not mentioned in the official notes."],
  ["Shattered Ancient Relic", {v: "2 pieces make 1 Ancient Relic at a forge.", c: "unb", q: "Game8"}],
  ["Relic Vendor", ["Five Relic Exchanges: Reyard (Auronui), Sulivan (Demeniss Port), Lafi (Port Delesyia), Cartaine (Samora) and Evander (Satyros Island); inventory in the table below.", "This is the 'Relic Collector' from patch notes 2.04.00: the game data list all five under the group \"Reliktsammler\" (German \"Reliktsammler\"); they trade relics found while exploring for items.", {v: "Unlocked after \"A Wider World\" and the liberation of Auronui, at the anchorage.", c: "unb", q: "Game8"}]],
  ["Underwater Detection", {v: "While sailing: white pulses, yellow for loot, blue circle at the location.", c: "unb", q: "Game8"}],
  ["Underwater World", "Ruins, treasure chests, creatures and wrecks underwater."],
  ["Air Bubbles", "Air Pockets in ruins and caves refill breath."],
  ["Hazards", ["Jellyfish, including electric and poisonous types. Diving too deep or past the boundary shows \"Cannot enter this region\" with a countdown.", {v: "When the countdown runs out, a Kraken pulls the character into the depths in a cutscene.", c: "unb", q: "TheGamer"}, {v: "Whirlpools.", c: "unb", q: "Output Lag"}]],
  ["Challenge \"Swimming\"", {v: "\"Into the Deep\" with 10 underwater objectives; each gives a Sealed Abyss Artifact and Ancient Relics.", c: "unb", q: "th.gl"}],
  ["Map", "The map shows where vehicles and pets can be summoned (air, land, water)."],
  ["Hotfix 2.04.02", "Interactions while diving with lantern repaired."]
];

// G Reittiere
const DLC_MOUNTS = [
  {name: "Shark", de: "", where: ["Common around the islands, e.g. at Red Hangs Island.", {v: "Also southeast off Delesyia.", c: "unb", q: "Sportskeeda"}], how: ["Stun with Force Palm, climb on, taming minigame as with the horse, then register. Bring diving gear; feeding does not tame Sharks. Game8 advises against weapons; two other guides name the Harpoon Gun (from \"Where the Wind Blows\") for tiring them out.", {v: "Only tire with the Harpoon Gun, do not kill; in the minigame follow the real tail fin, not the icon. If all Sharks are dead, travel away and come back.", c: "unb", q: "Sportskeeda"}]},
  {name: "Orca", de: "", where: "Rarer than Sharks, in the same areas", how: ["Tame like the Shark (Force Palm)."]},
  {name: "Sea Turtle", de: "", where: {v: "not confirmed", c: "nb"}, how: ["Confirmed as a mount.", {v: "Taming method", c: "nb"}]},
  {name: "Sun Fish", de: "", where: {v: "not confirmed", c: "nb"}, how: ["Confirmed as a mount.", {v: "Per Output Lag, it is fed instead of subdued; fittingly, Sulivan sells the document \"Sun Fish Feed and Preferences\". Which feed is not confirmed.", c: "unb", q: "Output Lag, th.gl"}]},
  {name: "Electric Ray", de: "", c: "unb", q: "Game8", where: {v: "not confirmed", c: "nb"}, how: ["Mount and feed Fish Fillet until trust reaches 100."]},
  {name: "Golden Shark", de: "", where: [{v: "South of Dewhaven, east of the Sea Serpent Kelp Forest, approx. 220 m deep.", c: "unb", q: "GameRant"}], how: ["Legendary sea creature in the deep waters of the ocean.", {v: "Axiom Force on the head, then riding minigame.", c: "unb", q: "GameRant"}]},
  {name: "Pink Manta Ray", de: "", c: "unb", q: "Spieldaten, Game8", where: [{v: "North of the Sea of Dead Corals at an undiscovered landmark that must be discovered first.", c: "unb", q: "Game8"}, "Game text: The creature is said to appear in the deep waters of the great ocean."], how: ["The game data contain the task 'Tame the Pink Manta Ray' and describe a creature that is said to form a bond with humans through the vibrations of the heart, guides lost ships with its huge pink wings, and only responds to the call of pure souls.", {v: "Taming method", c: "nb"}]},
  {name: "Pink Dolphin", de: "", c: "unb", q: "GameRant, Xbox Play, GamerHour", where: [{v: "Large coral region in the far southwest, in a group of dolphins at about 60 m depth.", c: "unb", q: "GameRant, Xbox Play"}, {v: "East of Rosenui Island, usually between 18:00 and 6:00 in-game time. The game data does not know an island of this name (only Razanui and Auronui).", c: "unb", q: "GamerHour"}], how: ["Mount and feed 3 Fish Fillets until trust is full. Bring a diving suit and a harpoon gun against Sharks, the dolphin does not fight on its own.", {v: "Ability: Underwater Locating (LB + RB or L2 + R2) for hidden loot and chests.", c: "unb", q: "Xbox Play"}]},
  {name: "Ocean Drifter", de: "", c: "unb", q: "Spieldaten, Game8", where: [{v: "In a treasure chest in the Forgotten Ocean Ruins near Razanui Island; it contains the item Ancient Storage Crate.", c: "unb", q: "Game8"}], how: ["Cannot be tamed: per item text, the item Ancient Storage Crate awakens the sleeping Ocean Glider, which allows free, fast movement beneath the water surface. Game8 lists it among the mounts."]}
];
const DLC_MOUNT_FACTS = [
  ["Official", "Various underwater animals: subdue or feed depending on species to gain trust, then register as a mount. No official list exists."],
  ["Ships and small boats", "Also count as vehicles (bought with Camp Funds, see Ships)."],
  ["Map Fog", "How far the map fog clears now depends on the vehicle."],
  ["Shark in action", {v: "Sharks swim very fast underwater, bite other fish, and the catch can be collected directly from their back.", c: "unb", q: "Sportskeeda"}],
  ["Twitch Drops Week 1", "Pet Parrot (180 min watch time) and Braised Meat x10 (60 min); Parrot Pirate Hat and Pirate Lantern are in the \"Other Gear\" table. If you have claiming problems, the week 1 rewards remain available until 11.11.2026, 23:59 UTC."],
  ["Mount equipment", "Gear for vehicles and pets (e.g. the Bear Dverkhan Armor) is in the \"New DLC Gear\" section."]
];

// H Quests. subs = Unterquests in Reihenfolge laut Game8. steps = dieselben Schritte mit Belohnung; Belohnungen je Schritt
// nennen Game8 und die Spieldaten-Datenbank th.gl (th.gl fuehrt nur Schritte mit Belohnung). Schritt ohne c = in beiden.
const DLC_QUESTS = [
  {name: "Beyond the Margins", who: "Kliff", start: "Tavern in Pailune City", req: "Main quest \"End of the Journey\"", subs: {v: "A Moment's Respite; Familiar Faces; Teachings to Light the Way; Where Rumors Gather; Witches of the East; Beyond the Sandstorm; The Buried Neighbors; The Lost Child; The Missing Calf; Village in Darkness; Distorted Light; Veil of Darkness; Path of the Mapmaker", c: "unb", q: "Game8"}, steps: [
    {name: "A Moment's Respite", d: "After the tragedy, radiant peace reigns in Pailune again; the path leads there.", c: "unb", q: "Game8; description from the game data"},
    {name: "Familiar Faces", d: ["A strange energy stirs in Pailune; talk to the companions first.", {v: "Fight against Matthias on the stairs of Pailune Castle.", c: "unb", q: "Game8"}], reward: "Greymane Aspirant's Combat Armor"},
    {name: "Teachings to Light the Way", d: ["T'rukan is terrorizing people again; follow the abbot's call and go to Jijeong Temple.", {v: "Fight against T'rukan in the arena in Serpent Marsh.", c: "unb", q: "Game8"}], reward: "Manifestation of the Ultimate (Abyss Gear)"},
    {name: "Where Rumors Gather", d: "To fathom the unknown darkness, go to the place where the strange rumors gather.", c: "unb", q: "Game8; description from the game data"},
    {name: "Witches of the East", d: "At the edge of the desert, follow the traces of precious bonds that fatefully come together again.", reward: "Glowing Seed x100"},
    {name: "Beyond the Sandstorm", d: "With the help of the Witches of the East, the hidden land behind the sandstorm barrier is reached; find the way through the desert in the light of the Marker Stones, solve problems and track down the source of the dark power.", c: "unb", q: "Game8; description from the game data"},
    {name: "The Buried Neighbors", d: "Seek out residents groaning in the darkness and listen to what happened.", reward: {v: "Maddin Survey Records, Lukumiya Survey Records", c: "unb", q: "th.gl"}},
    {name: "The Lost Child", d: "Hear a faint sobbing in the sandstorm at the desert's edge and follow it.", reward: {v: "Faraj Survey Records", c: "unb", q: "th.gl"}},
    {name: "The Missing Calf", d: "A stunned resident stands in the desert after a violent sandstorm; listen to their plight.", reward: {v: "Hazran Survey Records", c: "unb", q: "th.gl"}},
    {name: "Village in Darkness", d: "Antumbra priests have occupied the village of Yasmin.", reward: {v: "Yasmin Survey Records", c: "unb", q: "th.gl"}},
    {name: "Distorted Light", d: "A Marker Stone meant to guide travelers through the sandstorm is corrupted and shines in the wrong direction; purify the stone.", reward: {v: "Remnants of Paradise Survey Records", c: "unb", q: "th.gl"}},
    {name: "Veil of Darkness", d: ["Displaced Marker Stones point to a place that is not on the map; use Sebastian's hints to find out what Antumbra is hiding.", {v: "Fight against Kharzek in Silent Burial Ground west of the sandstorm area.", c: "unb", q: "Game8"}], reward: ["Enforcer of Revelation (Abyss Gear), Abyss Artifact", {v: "plus Silent Burial Ground Survey Records", c: "unb", q: "th.gl"}]},
    {name: "Path of the Mapmaker", d: "After defeating Kharzek, the survey of the last unexplored areas is complete; return to Sebastian to complete the desert map.", c: "unb", q: "Game8; description from the game data"}
  ], rewards: ["Greymane Apprentice Combat Armor, Ascended Incarnate, Glowing Seed x100, Revelation's End, Abyss Artifact, plus Survey Records of the locations passed through", {v: "Matthias as a dispatchable companion.", c: "unb", q: "Game8"}]},
  {name: "From the Ashes", who: "Damiane", start: {v: "Countess Azerian at the east gate of Demeniss", c: "unb", q: "Game8"}, req: "Main quest \"End of the Journey\"", subs: {v: "What Was Regained and What Remained; Demeniss in Turmoil; Azerian's Whereabouts; Flames; Schemes; Wavering Favor of the People; Casting a Shadow; A Secret Call; The Politician's Path", c: "unb", q: "Game8 (spells it \"Upheaveal\")"}, steps: [
    {name: "Reclaimed and Remaining", d: "Walk through the streets of Demeniss, where the most diverse voices echo.", c: "unb", q: "Game8; description from the game data"},
    {name: "Demeniss in Upheaval", d: "Ask Countess Azerian for advice on how Demeniss can fare better.", c: "unb", q: "Game8 (spelled \"Upheaveal\"); description from the game data"},
    {name: "Countess Azerian's Whereabouts", d: "Azerian has left the estate and has not returned; follow her trail.", c: "unb", q: "Game8; description from the game data"},
    {name: "Judgment of Fire", d: "Trouble in the Demeniss storehouse; go to the fire site. The abduction of Azerian and the explosion are the prelude to a large conspiracy.", c: "unb", q: "Game8 spells it \"Judgement\"; description from the game data"},
    {name: "Schemes", d: "Follow the clues left behind about Azerian's whereabouts.", reward: {v: "Secret Orders, Assembly Sabotage Plan (documents)", c: "unb", q: "th.gl"}},
    {name: "Wavering Sentiment", d: "Walk through Demeniss, marked by chaos, and listen to the citizens' voices.", c: "unb", q: "Game8; description from the game data"},
    {name: "Chasing a Shadow", d: ["Follow the kidnappers' escape route to find Countess Azerian's location.", {v: "Fight against Pyromaniac Geago in Schmorstein Castle.", c: "unb", q: "Game8"}], reward: "Ashen Lightning (Abyss Gear), Abyss Artifact"},
    {name: "Secret Summons", d: "False rumors keep spreading and public opinion is turning; return to the Azerian estate and collect your thoughts.", reward: ["Demenissian Council Set", {v: "individually: Robes, Cloak, Boots, Gloves, plus the document Edict of King Thorel", c: "unb", q: "th.gl"}]},
    {name: "Path of the Politician", d: "Announce King Thorel's last will to the city from the speaker's podium on the square.", c: "unb", q: "Game8; description from the game data"}
  ], rewards: "Ashen Lightning, Abyss Artifact, Demenissian Council Set", note: {v: "Whether the official quest \"Politiker\" (prerequisite for the Flame Knights' Castle) is \"Path of the Politician\" is open.", c: "nb"}},
  {name: "Forged Resolve", who: "Oongka", start: {v: "Workshop in Greymane Camp, Wynstan", c: "unb", q: "Game8"}, req: "Main quest \"End of the Journey\"", subs: {v: "A New Path; To Scholastein; Strange Workshop; Clumsy Hands, Firm Will; The Cracked Door; Fateful Encounter; Scattered Fragments; Twisted Fate; The Engineer's Path; A Mysterious Attack", c: "unb", q: "Game8"}, steps: [
    {name: "A New Path", d: "Deep inner unrest: reconsider your own situation and examine what is missing.", c: "unb", q: "Game8; description from the game data"},
    {name: "To Scholastone", d: "Head to Scholastein with firm resolve, where new knowledge awaits.", c: "unb", q: "Game8; description from the game data"},
    {name: "Unfamiliar Workshop", d: "Scholastein Institute reached with Grimrick's help; find the Dean to begin studying.", c: "unb", q: "Game8; description from the game data"},
    {name: "Faltering Hands, Iron Will", d: "The broken Power Regulator is repaired thanks to Vargus' hints; with the basic knowledge of Engineering, the actual tech research begins.", reward: {v: "Skyway Rocket Backpack", c: "unb", q: "th.gl"}},
    {name: "Fractured Door", d: "Vargus is nowhere to be found when it comes to improving the Hand Cannon; check the annex.", c: "unb", q: "Game8; description from the game data"},
    {name: "Fateful Encounter", d: "Vargus' transport device has taken you to an unfamiliar place; look around and find a way back.", reward: {v: "Crafting recipe: Reinforced Hand Cannon", c: "unb", q: "th.gl"}},
    {name: "The Scattered Pieces", d: "Search Marni's estate for material to maximize the blaster's performance.", reward: "Improved Fatum Hand Cannon"},
    {name: "Twisted Fate", d: ["The fallen companions lie beyond the rift; face the unknown being that appeared in the ruins of Pailune.", {v: "Fight against Goyen at the throne of Pailune Castle, two phases.", c: "unb", q: "Game8"}], reward: ["Echo of the Storm", {v: "Game8 spells it \"Storm Echo\".", c: "unb", q: "Game8 vs. th.gl"}]},
    {name: "Path of the Engineer", d: "After returning through countless dimensions to Scholastein, report to Vargus on the device's test results and the other dimensions.", c: "unb", q: "Game8; description from the game data"},
    {name: "Unidentified Attack", d: ["Return to the camp with the new knowledge from Scholastein, meet the companions and hear the news.", {v: "At Yann's abandoned wagon northeast of the Crimson Desert region: fight the Stoneback Crab Scrap Queen, then Iron Tyrant Harkan.", c: "unb", q: "Game8"}], reward: "Trajectory of Radiance, Abyss Artifact"}
  ], rewards: "Improved Fatum Hand Cannon, Echo of the Storm, Trajectory of Radiance, Abyss Artifact"},
  {name: "A Wider World", de: "", who: "Greymanes, Ocean", start: "after \"Howling Hill\" and Camp expansion", subs: "A Call from Beyond the Horizon; Where the Wind Blows; A Beginning Beyond the Waves; Footsteps in Unfamiliar Lands; Secret of the Winding Island", steps: [
    {name: "A Call from Beyond the Horizon", d: ["In the calmed camp, the companions have gathered for a conversation; go over and ask.", "Dispatch \"Building a Small Sailing Ship\" in Vellua, requires a companion with Engineering."], reward: "Small Greymane Ship"},
    {name: "Where the Wind Blows", d: "The ship for the journey is ready; watch for news in the port town and get ready to set sail.", reward: "Harpoon Gun"},
    {name: "A Beginning Beyond the Waves", d: "Set sail with the ship and search for the unknown island in the south that the companions told about."},
    {name: "Footsteps in Unfamiliar Lands", d: ["Establish a foundation for the continued journey on the unfamiliar island.", "Development mission on Auronui Island; can be started from the starting location since the hotfix for 2.04.00."]},
    {name: "Secret of the Winding Island", d: ["There is still much to discover on the island; follow the winding paths and investigate every corner.", "Cave on Auronui Island."], reward: "Forgotten Treasure Map"},
    {name: "Signpost of the Great Ocean", d: "A first outpost stands on the island; plan the upcoming voyages with the companions.", reward: "5 Ancient Relics", c: "unb", q: "th.gl; position in the sequence not confirmed"}
  ], rewards: "Small Greymane Ship, Harpoon Gun, Forgotten Treasure Map, Ancient Relics"},
  {name: "Remote Islands", who: "Faction quest, Ocean", c: "unb", q: "th.gl", subs: {v: "not confirmed", c: "nb"}, steps: [
    {name: "The Seaborne Village", d: "Reach an island village occupied by pirates, defeat the pirates and bring the frightened residents to safety. The completion text names Samora Island as the pirate base and Catfish Man as the enemy."}
  ], rewards: "Abyss Artifact, 5 Ancient Relics, Baptism of Fire"},
  {name: "Mistbound Sea", de: "", who: "Faction quest, Ocean", c: "unb", q: "th.gl", subs: "The Stolen Relic; Ancient Shrine; Catastrophe of Ancient Times; The Stilled Sea", steps: [
    {name: "Catastrophe of Ancient Times", d: "An ancient weapon has awakened in the depths and makes the sea tremble; follow the metallic roar across the island and defeat the mechanical sea serpent (Leviakan)."}
  ], rewards: "Abyss Artifact, 20 Ancient Relics, Protector's Gaze (classification 21.11.2026: The series has four steps, they are now listed here as sub-quests. Confirmed via Game8, walkthrough of 03.11.2026, and camzillasmom, who explicitly counts four quests. The three other steps have their own cards in this list, so their sequence is not duplicated here.)"},
  {name: "Isolated Island Chief", who: "Faction quest, Satyros Island", c: "unb", q: "th.gl", subs: {v: "not confirmed", c: "nb"}, steps: [
    {name: "The Tribe's Foremost", d: "On the island that turns away every stranger, defeat Chief Satyros, the strongest warrior of his tribe."}
  ], rewards: "Satyr Spear, 5 Ancient Relics, Abyss Artifact"},
  {name: "Predator of the Abandoned Island", who: "Faction quest, Razanui Island", c: "unb", q: "th.gl", subs: {v: "not confirmed", c: "nb"}, steps: [
    {name: "Unending Hunger", d: "The huge man-eating monster that so far existed only in rumors has shown itself; defeat the predator Reggis the Isleguard, driven by insatiable hunger."}
  ], rewards: "Abyss Artifact, 5 Ancient Relics, Spreading Feathers"},
  {name: "Cave of Sorrow", who: "Faction quest, Bergel Island", c: "unb", q: "th.gl", subs: {v: "not confirmed", c: "nb"}, steps: [
    {name: "A Vengeful Spirit at Sea", d: "A mournful cry echoes from a dark, damp cave; defeat the creature that appears there (Rohan Cooper)."}
  ], rewards: "Naval Officer's Armor, Mirage Cascade, 5 Ancient Relics, Abyss Artifact, note from Rohan Cooper"},
  {name: "Vestiges of the Void", who: "Faction quest, Crimson Desert region", c: "unb", q: "th.gl (Questname)", subs: {v: "not confirmed", c: "nb"}, steps: [
    {name: "The Golden Wraith", d: "Deep in the ruins, a knight in blindingly golden armor blocks the way; defeat the Knight of Void, possessed by the Void."}
  ], rewards: ["Longsword of the Void, Abyss Artifact", {v: "The Void armor lies in a chest in the boss area.", c: "unb", q: "Mobalytics, GameRant"}]},
  {name: "Shield of Hernand", who: "Greymanes", c: "unb", q: "Game8", subs: "Guardian of Peace; Cornerstone of Peace", steps: [
    {name: "Guardian of Peace", d: "The peace in Hernand still feels unfamiliar, but knowing it was preserved warms the heart; travel to Hernand and take in the mood in the village."},
    {name: "Cornerstone of Peace", d: "Dragonstorm Castle is meant to become Hernand's stronghold of peace; repair the castle's buildings to stand up to the bandits."}
  ], rewards: "Dragonfall Castle (gift from Duke Celeste)", note: {v: "The order of the two steps comes from Game8; the text of \"Guardian of Peace\" reads as if it comes after the castle expansion.", c: "unb", q: "Game8, Spieldaten"}},
  {name: "Renewed Vitality", who: "Greymanes", c: "unb", q: "Game8", subs: "The Stilled Saw; The Saw Turns Again", steps: [
    {name: "The Stilled Saw", d: "The Scheitheim Sawmill seems to be in trouble; learn more at the notice board."},
    {name: "The Saw Turns Again", d: "Get the struggling Scheitheim Sawmill back on track (manage the facility)."}
  ], rewards: "Lease of the Timberham Sawmill"},
  {name: "Garden of Trials", de: "", who: "Greymanes", subs: "At the Threshold of a New Ordeal", steps: [
    {name: "The Gardener's Invitation", d: "Someone sent a letter by carrier pigeon; read the letter. The invitation leads to the Garden of Trials."},
    {name: "At the Threshold of a New Ordeal", d: "Follow the invitation and go to the Archive of the Axiom."}
  ], rewards: "Access to the Garden of Trials"},
  {name: "A Memory Beyond Ashes", who: "Faction Charting the Unknown", c: "unb", q: "Game8", subs: {v: "not confirmed", c: "nb"}, rewards: "Unlocks the castle-building dispatch of Flame Knights Castle; since patch 2.07.00 also the ownership condition of the castle (previously “From the Ashes”)"},
  {name: "Outlaws of the Ocean", who: "Great Ocean, pirate ships", c: "unb", q: "Game8, th.gl", subs: "Pirate Ship: The Siren's Cry; Pirate Ship: The Black Blossom; Pirate Ship: The Red Shield; Pirate Ship: The Avenger; Pirate Ship: Faunus; Pirate Ship: The Grim Wind; Pirate Ship: The Scarlet Widow; Pirate Ship: The Bloody Stake; Pirate Ship: The Devil's Plunder; Pirate Ship: The Black Scimitar; Pirate Ship: The Sea's Revenge; Pirate Ship: The Death Blossom; Pirate Ship: The Sea Claw; Pirate Ship: The Drunken Catfish", steps: [
    {name: "Pirate Ship: The Siren's Cry", d: "Per bounty poster in the game data, sighted near Saeon Island (Game8 names Samora Island): small armed ship with striped sails and two crossed swords."},
    {name: "Pirate Ship: The Black Bloom", d: "Wanted poster: spotted in the southern sea of Vellua, large heavily armed ship with black sails and red flowers.", reward: "Forgotten Treasure Map #1"},
    {name: "Pirate Ship: The Crimson Shield", reward: "Forgotten Treasure Map #2"},
    {name: "Pirate Ship: The Vengeance", reward: "Forgotten Treasure Map #3"},
    {name: "Pirate Ship: Faunus", reward: "Forgotten Treasure Map #4"},
    {name: "Pirate Ship: The Grim Wind", d: "Wanted poster: spotted near Samora Island, fleet of three heavily armed ships with striped sails and a sword emblem.", reward: "Forgotten Treasure Map #5"},
    {name: "Pirate Ship: The Scarlet Widow", d: "Wanted poster: spotted near Spagnola Island, fleet of three heavily armed ships with red sails and white spears.", reward: "Forgotten Treasure Map #39"},
    {name: "Pirate Ship: The Bloodied Stake", d: "Wanted poster: spotted near Nirakan Island, fleet of four heavily armed ships with red striped sails and an orange blade.", reward: "Forgotten Treasure Map #23"},
    {name: "Pirate Ship: The Devils' Plunder", d: "Wanted poster: spotted near Ocula Island, fleet of four heavily armed warships with red striped sails and a human face profile.", reward: "Forgotten Treasure Map #24"},
    {name: "Pirate Ship: The Black Curved Blade", d: "Wanted poster: spotted south of Spagnola Island, fleet of four large heavily armed ships with black striped sails and the emblem of a bird of prey.", reward: "Forgotten Treasure Map #36"},
    {name: "Pirate Ship: The Sea's Vengeance", d: "Wanted poster: spotted west of Estra Island, medium-sized armed ship with red sails and a giant octopus. Reward not confirmed."},
    {name: "Pirate Ship: The Death Blossom", d: "Wanted poster: spotted east of Red Slopes Island, medium-sized armed ship with black sails and two axes. Reward not confirmed."},
    {name: "Pirate Ship: The Sea Claw", d: "Wanted poster: spotted south of Drangar Island, small armed ship with black sails and a giant squid. Reward not confirmed."},
    {name: "Pirate Ship: The Drunken Catfish", d: "Wanted poster: spotted near Samora Island, heavily armed warship with ornate sails and an anchor. It is Welsmensch's ship; a blueprint \"Blueprint: The Drunken Catfish\" exists, whether this fight yields it is not confirmed."}
  ], rewards: "One Forgotten Treasure Map per pirate ship (confirmed for the first ten recorded ships, not confirmed for the four added ones)"},
  {name: "Tales of the Ocean Residents", who: "Great Ocean", c: "unb", q: "th.gl, Game8", subs: "Ronnie's Bar Snack; Food from the Heart; The Secret to Rich Flavors; The Ingredient of Inspiration; For a Better Tomorrow; The Heart That Couldn't Leave", steps: [
    {name: "Ronnie's Bar Snack", d: "The cook Ronnie needs scallops for new bar snacks (Game8 writes \"Ronnie's Special Bar Snack\").", reward: "Medium Bag"},
    {name: "Food from the Heart", d: "A man in Vellua harbor seems downcast; hear what he has to say.", reward: "Medium Bag, Forgotten Treasure Map #31"},
    {name: "The Secret to Rich Flavors", d: "A man cooking in Delesyia harbor seems lost in thought.", reward: "Medium Bag"},
    {name: "The Ingredient of Inspiration", d: "Visit the troubled-looking artist in Steinwacht harbor.", reward: "Medium Bag"},
    {name: "For a Better Tomorrow", d: "Talk to the troubled man in Demeniss Harbor.", reward: "Medium Bag"},
    {name: "The Heart That Couldn't Leave", d: "A man in Dewhaven Castle seems deeply worried; find out what is troubling him.", reward: "Medium Bag"}
  ], rewards: "Medium Bags, Forgotten Treasure Map #31"},
  {name: "Besetzte Inseln und Küsten", who: "Great Ocean, island missions", subs: "Pirates Occupying the Island; The Stolen Relic; Veil of the Outlaws; Pirate Siege Ring; A Tribe That Hunts Intruders", steps: [
    {name: "Seized by Pirates", d: "Pirate gangs have appeared all over Samora Island and taken control of the area; retake the occupied coastal areas and key strongholds."},
    {name: "The Stolen Relic", d: "Catfish Man is defeated and Samora Island is liberated; talk to the island chief."},
    {name: "Outlaw's Veil", d: "A pirate gang holds the Outlaw Rapids."},
    {name: "Pirate Siege Line", d: "A pirate gang holds Razanui Island."},
    {name: "A tribe that hunts intruders", d: "Satyros Island is ruled by the Satyros."}
  ], rewards: {v: "not confirmed", c: "nb"}, note: "Grouping of this wiki: The game data lists these missions as island commissions, with no order or assignment to a faction quest. \"The Island Village on the Sea\" (Samora, Welsmensch) is listed under \"The Remote Island\"."},
  {name: "Weitere Missionen auf See", who: "Great Ocean, individual missions", subs: "Windswept Harbor; The Sea Grown Calm; Restless Souls; Ancient Temple", steps: [
    {name: "The Windswept Harbor", d: "The companions who arrived in Delesyia seem downcast; ask what problems came up during the transport of supplies."},
    {name: "The Stilled Sea", d: "The raging sea has calmed; bring the news to the islanders and return to the companions in Delesyia."},
    {name: "Sleepless Souls", d: "Rumor has it that a phantom ship haunts the ocean somewhere amid thick fog."},
    {name: "Ancient Shrine", d: "Go to the temple in the coral region that Milo told you about and search for the relic."}
  ], rewards: {v: "not confirmed", c: "nb"}, note: "Grouping of this wiki. The game data does not state which questline these four missions belong to or in what order they come."},
  {name: "Demeniss und die Flammenritter", who: "Damiane", subs: "A Flicker in the Dark; An Oath on Ashes", steps: [
    {name: "A Flicker in the Dark", d: "While Damiane Demeniss helps with the fresh start, word spreads that someone is looking for her; go to Demeniss Castle and sort out the situation."},
    {name: "Vow Raised from Ash", d: "The reclaimed fief still bears the scars Caliburn left behind; repair the Flame Knights' castle and rebuild the home you will protect as heir of the Spencer family."}
  ], rewards: {v: "not confirmed", c: "nb"}, note: "Grouping of this wiki. Whether the missions belong to German \"Aus der Asche\" or to German \"Erinnerung jenseits der Asche\" is not confirmed."},
  {name: "Romanze: Bari", who: "Romanze, Bari", subs: "The Guarded Heart; Longing for an Ordinary Life; An Unpredictable Heart; Kind Words", steps: [
    {name: "The Heart Held Within", d: "Visit Bari and find out in conversation what thoughts lie behind her curt remarks."},
    {name: "Longing for the Ordinary", d: "Bari's answer apparently wasn't so bad after all: her long-awaited letter has arrived; read the letter."},
    {name: "An Unpredictable Heart", d: "With the secret Bari entrusted only to you, find a way to help the young man and ease her sorrow."},
    {name: "Kind Words", d: "The time has come to confess to Bari what you have long carried in your heart. This mission has two objectives: \"Reveal your feelings to Bari\", then \"Propose to Bari\". The proposal is not a separate task (game data)."}
  ], rewards: {v: "not confirmed", c: "nb"}, note: ["Series \"Beyond the Words\" (German \"Wahre Gefühle hinter den Worten\").", {v: "Series name assigned to Bari.", c: "unb", q: "Game Overdrive"}, {v: "The order of the steps is inferred from the completion texts in the game data and matches Game Overdrive; it is not official.", c: "unb", q: "erschlossen"}, "Requirements: completed Witch's Sanctum quests (patch notes), normal trust 100 before the first flirt, letter by pigeon, new quests near 50, 75 and 100 on the expanded tier (multiple guides). The series starts via letters after milestones; flirting is the prerequisite."]},
  {name: "Romanze: Elowen", who: "Romanze, Elowen", subs: "About Knowledge; A New Question; A Toast to the Evening; The Answer Before Your Eyes", steps: [
    {name: "On Knowing", d: "Visit Elowen and talk with her about what usually occupies her."},
    {name: "New Questions", d: "After the conversation about wisdom, a letter from Elowen has arrived; perhaps there is a chance to teach her something new. Read the letter."},
    {name: "An Evening Toast", d: "Prepare a special gift for Elowen that might soften her steadfast reason."},
    {name: "Known Answers", d: "Both already sensed each other's feelings; tell Elowen your true feelings openly. This mission has two objectives: \"Express your feelings to Elowen\", then \"Propose to Elowen\". The proposal is not a separate task (game data)."}
  ], rewards: {v: "not confirmed", c: "nb"}, note: ["Series \"Missing Final Page\" (German \"Ein Buch ohne letzte Seite\"), assignment to Elowen inferred.", {v: "The order of the steps is inferred from the completion texts in the game data and matches Game Overdrive; it is not official.", c: "unb", q: "erschlossen"}, "Requirements: completed Witch's Sanctum quests (patch notes), normal trust 100 before the first flirt, letter by pigeon, new quests near 50, 75 and 100 on the expanded tier (multiple guides). The series starts via letters after milestones; flirting is the prerequisite."]},
  {name: "Romanze: Lyselia", who: "Romanze, Lyselia", subs: "The Call of the Cave; Beyond the Known World; Starry Night; The World Before Us", steps: [
    {name: "The Cave's Calling", d: "Visit Lyselia in the cave and approach her carefully."},
    {name: "A World Beyond", d: "As feelings for Lyselia grow, a letter arrives from her; read the letter."},
    {name: "One Starry Night", d: "Hopefully Lyselia will fondly remember the shared night sky; the wish to get to know her better grows."},
    {name: "Life Ahead of Us", d: "Lyselia has mustered her courage and stepped out into the world; watch the starry sky together. This mission has two objectives: \"Confess your feelings to Lyselia\", then \"Propose to Lyselia\". The proposal is not a separate task (game data)."}
  ], rewards: {v: "not confirmed", c: "nb"}, note: ["Series \"Brave Steps\" (German \"Der erste mutige Schritt\"), assignment to Lyselia inferred.", {v: "The order of the steps is inferred from the completion texts in the game data and matches Game Overdrive; it is not official.", c: "unb", q: "erschlossen"}, "Requirements: completed Witch's Sanctum quests (patch notes), normal trust 100 before the first flirt, letter by pigeon, new quests near 50, 75 and 100 on the expanded tier (multiple guides). The series starts via letters after milestones; flirting is the prerequisite."]},
  {name: "Romanze: Areciel", who: "Romanze, Areciel", subs: "Resilience in the Sandstorm; The Undrawn Blade; Power Yet Unleashed; Someone to Lean On", steps: [
    {name: "Resilience in the Sandstorm", d: "Visit Areciel and ask why she trains relentlessly without a break."},
    {name: "The Undrawn Blade", d: "While thinking about how to bring Areciel a moment of rest, a letter from her arrives; read the letter."},
    {name: "Power Yet Unleashed", d: "Areciel would have the strength to intervene, yet has to look on; talk to her where she watches the events from afar."},
    {name: "Someone to Lean On", d: "Be a refuge where Areciel, who always had to appear strong, can lower her guard; confess your feelings to her. This mission has two objectives: \"Express your feelings to Areciel\", then \"Propose to Areciel\". The proposal is not a separate task (game data)."}
  ], rewards: {v: "not confirmed", c: "nb"}, note: ["Series \"Courage to Be Vulnerable\" (German \"Der Mut, Schwäche zu zeigen\").", {v: "Series name assigned to Areciel.", c: "unb", q: "Game Overdrive"}, {v: "The order of the steps is inferred from the completion texts in the game data and matches Game Overdrive; it is not official.", c: "unb", q: "erschlossen"}, "Requirements: completed Witch's Sanctum quests (patch notes), normal trust 100 before the first flirt, letter by pigeon, new quests near 50, 75 and 100 on the expanded tier (multiple guides). The series starts via letters after milestones; flirting is the prerequisite."]}
];
const DLC_QUEST_NOTES = [
  "Official: a separate quest each for Kliff, Oongka and Damiane after \"End of the Journey\" in the Adventure Journal. The patch notes do not name the three lines; the names come from the guides and appear the same way in the game data.",
  "Steps without a gray note are named by both Game8 and the game data database th.gl; th.gl lists only steps with a reward, the remaining steps have so far been named only by Game8.",
  {v: "New challenges in the Adventure Journal: Voyage (\"Beyond the Horizon\", 8 objectives at sea), Swimming (\"Into the Deep\", 10 underwater objectives), Scenic View (\"Echoes of the Deep\", 20 viewpoints), Ocean Ruins (\"Ties of the Waves\", 9 ruins) and Management (\"The Fruits of Endeavor\", 6 facility objectives). Voyage and Swimming together give 18 new Sealed Abyss Artifacts.", c: "unb", q: "th.gl"},
  {v: "Only games.gg mentions a journal category \"Charting the Unknown\" with 14 quests.", c: "unb", q: "games.gg"},
  "Step descriptions (05.11.2026): in our own words based on the mission texts in the game data (quest.dlc_01). Step names appear there exactly as given; the game data does not state order or membership in a questline, they come from Game8 and th.gl (gray, with note).",
  "New: German \"Besetzte Inseln und Küsten\", German \"Weitere Missionen auf See\", German \"Demeniss und die Flammenritter\" and the four romance questlines (Bari, Elowen, Lyselia, Areciel) group missions that the game data lists without assignment; the grouping comes from this wiki.",
  "The four vendor jobs in the game data (German \"Insel-Handelsposten\", German \"Relikt-Austausch\", German \"Schiffsverwaltungsbüro\", German \"Schiffsausrüstungsladen\") are not quests, but the descriptions of the vendors Harris, Sulivan, Cruise and Joaquin; they are listed under ships and relic vendors."
];

// I Bosse. w = Name im Boss-Bestand des Wikis, falls vorhanden.
const DLC_BOSSES = [
  {name: "Knight of Void", where: "Buried Corridor (per Mobalytics in Trivana Sound): hidden cave behind an illusion wall in the Crimson Desert region, north of the \"R\" in \"Crimson\" on the map. Quest \"Vestiges of the Void\".", drop: ["Longsword of Void, Abyss Artifact; Protective Plate Armor of the World in a chest in the boss area", {v: "Spelling in the game data \"of Void\" (th.gl, GameRant), Mobalytics spells it \"of the Void\".", c: "unb", q: "th.gl, GameRant vs. Mobalytics"}]},
  {name: "Satyros", where: ["Island boss, chief of the Satyrs: the southern of two closely spaced islands in the far southwest (village by the waterfall); on the northern island a bone nest with another encounter.", {v: "Name, Satyros Island and the quest \"Isolated Island Chief\" are given by th.gl.", c: "unb", q: "th.gl"}], drop: "Satyr Spear, 5 Ancient Relics, 1 Abyss Artifact"},
  {name: "Leviakan", where: ["Great Ocean enemy, mentioned in hotfix 2.04.02 (\"Leviakan would stop moving\").", {v: "An ancient mechanical sea serpent, awakened on a foggy island and once sealed in a sunken temple; quest \"Mistbound Sea\".", c: "unb", q: "th.gl"}], drop: [{v: "Guardian's Gaze, 20 Ancient Relics, Abyss Artifact (quest reward)", c: "unb", q: "th.gl"}, "Since Patch 2.04.08 (06.11.2026) also drops Leviathan's Scale as loot; since Patch 2.05.00 (13.11.2026) it is received after defeating Leviathan on Bergel Island (official patch notes)."]},
  {name: "Reggis the Isleguard", c: "unb", q: "th.gl", where: "Razanui Island: a man-eating giant imp that pirates once tamed; also attacks ships. Quest \"Predator of the Abandoned Island\".", drop: "Unfurled Feathers, 5 Ancient Relics, Abyss Artifact (quest reward)"},
  {name: "Rohan Cooper", c: "unb", q: "th.gl", where: "Cave of Sorrow on Bergel Island: the restless ghost of the son of a naval officer from Demeniss. Quest \"Cave of Sorrow\".", drop: "Naval Officer's Armor, Mirage Cascade, 5 Ancient Relics, Abyss Artifact (quest reward)"},
  {name: "The Dancing Catfish Crusher", c: "unb", q: "th.gl", where: "Great Ocean boss: a destruction machine that Sir Catfish had built with Helm technology. Location not confirmed.", drop: {v: "not confirmed", c: "nb"}},
  {name: "Matthias", w: "Matthias", c: "unb", q: "Game8", where: "Pailune Castle, stairs; Kliff's quest 'Familiar Faces'", drop: "Companion that can be dispatched afterward", note: {v: "Matthias is already a boss in the main game (Chapter 2, \"For Honor\"); whether there is a separate DLC variant or just a repeat encounter is not confirmed.", c: "nb"}},
  {name: "T'rukan", c: "unb", q: "Game8", where: "Arena in Serpent Marsh; Kliff's quest 'Teachings to Light the Way'", drop: "Ascended Incarnate (quest reward)"},
  {name: "Kharzek, Archon of Antumbra", where: [{v: "Silent Burial Ground west of the sandstorm area; Kliff's quest 'Veil of Darkness'.", c: "unb", q: "Game8"}, {v: "German version per th.gl and crimsondb.gg: German \"Kharzek, der Antumbra-Großarchon\"; internally the game data lists German \"Antumbra-Archon, Kharzek\".", c: "unb", q: "th.gl, crimsondb.gg"}], drop: "Revelation's End, Abyss Artifact (quest reward)"},
  {name: "Geago the Flamecrazed", where: {v: "Scorchrock Castle; Damiane's quest 'Chasing a Shadow'", c: "unb", q: "Game8"}, drop: "Ashen Blitz, Abyss Artifact (quest reward)"},
  {name: "Goyen", w: "Goyen", c: "unb", q: "Game8", where: "Pailune Castle (throne), two phases; Oongka's quest 'Twisted Fate'", drop: "Storm's Echo (quest reward)", note: {v: "The name also exists as a boss in the main game; whether it is the same variant is unclear.", c: "nb"}},
  {name: "Scrap Metal Queen Stoneback Crab", where: [{v: "A war machine that Harkan built from scrap, modeled on the Queen Stoneback Crab.", c: "unb", q: "th.gl"}, {v: "At Yann's abandoned wagon northeast of the Crimson Desert region; Oongka's quest \"Unidentified Attack\".", c: "unb", q: "Game8"}], drop: {v: "not confirmed", c: "nb"}},
  {name: "Iron Tyrant Harkan", where: {v: "Directly after the Scrap Metal Queen Stoneback Crab, same quest", c: "unb", q: "Game8"}, drop: "Radiant Flash, Abyss Artifact (quest reward from 'Unidentified Attack')"},
  {name: "Sea serpents (Seeschlangen)", where: "Enemy class in the ocean, mentioned in Hotfix 2.04.02.", drop: {v: "not confirmed", c: "nb"}}
];
const DLC_BOSS_NOTES = [
  "Official: \"several new, powerful bosses\", a rematch against some of them is possible via a memory fragment. Pearl Abyss does not name them; listed here are the names confirmed by guides and the th.gl game data database.",
  {v: "th.gl lists its own group \"Bosses: Great Ocean\" with Leviakan, Satyros, Reggis the Isleguard, Rohan Cooper and The Dancing Catfish Crusher.", c: "unb", q: "th.gl"},
  "In the Garden of Trials, you only fight bosses already known from the main game."
];

// J Garten der Pruefungen. b = Bossnamen laut GameRant, Schreibweise hier wie im Boss-Bestand des Wikis.
const DLC_GARDEN_RULES = [
  ["Unlocking", "After the main quest 'End of the Journey'; entry quest 'Garden of Trials: At the Threshold of a New Ordeal'."],
  ["Location", ["In the Abyss near the Axiom Archive: Abyss Nexus Axiom Archive (Path of Providence above Hernand), choose the group there at a pedestal or cube.", {v: "Contact: White Crow.", c: "unb", q: "GameRant"}]],
  ["Rules", "10 groups in freely selectable order, solo or with up to 3 characters (Kliff, Oongka, Damiane). If one falls, the next keeps fighting. Dishes do not heal."],
  ["Reward per group", "Each completed group improves an existing ability."],
  ["Completion reward", "Lumen Longsword at the rear pillar after all 10 groups are completed."],
  ["Group selectable?", {v: "A group is supposedly selectable only once its bosses in the open world are defeated; Output Lag explicitly calls this a guess.", c: "unb", q: "Output Lag"}],
  ["Skill tree", {v: "All 10 improved abilities unlock 'Ascend' in the skill tree.", c: "unb", q: "Games Horizon"}],
  ["Achievement", {v: "„Trial by flower“.", c: "unb", q: "Output Lag"}]
];
const DLC_GARDEN = [
  {n: 1, name: "Battlefield Piercers", b: ["Gwen Kraber", "Half Moon Reaper", "Antumbra's Spear"], reward: "Ascend Stab (shorter cooldown for Slash)"},
  {n: 2, name: "The Deathbringers", b: ["Walter Lanford", "The Crimson Warden", "Samara the Sandwatcher"], reward: "Perfection of the Dodge Slash", bc: "ok"},
  {n: 3, name: "Marni's Relics", b: ["Marni's Clockwork Mantis", "Mechanicus", "Dreadnought"], reward: "Ascended Elements (lower Spirit cost when imbuing elements)"},
  {n: 4, name: "Earth-Trampling Giants", b: ["The Raging Tempest", "Bradie Gu", "Mazzul, the Dark Justiciar"], reward: "Ascended Lariat (lower Spirit cost)"},
  {n: 5, name: "Harbingers of Death", b: ["Reed Devil", "Draven the Crowcaller", "Hexe Marie"], reward: "Ascended Flight (less stamina while flying)"},
  {n: 6, name: "The Ironbound Warriors", b: ["Saigord the Staglord", "White Bearclaw", "Cassius Morten"], reward: "Ascended Turning Slash (lower Spirit cost)"},
  {n: 7, name: "Anomalous Beings", b: ["Kailok the Hornsplitter", "Sizlek the Insatiable", "Master Du"], reward: "Ascended Evasive Roll (lower Spirit cost)"},
  {n: 8, name: "Earth-Shattering Beasts", b: ["Kearush the Slayer", "White Horn", "Ogre"], reward: "Regeneration (HP and Spirit on unarmed hits)"},
  {n: 9, name: "The Soul-Consumed", b: ["Awakened Ludvig", "Awakened Lucian Bastier", "Lava Myurdin (Phase 2)"], reward: "Perfection of the Charge Slash"},
  {n: 10, name: "The Apparition Bearers", b: ["Giath", "Fortain the Cursed Knight", "Antumbra's Sword"], reward: "Ascended Forward Slash (less stamina)"}
];
const DLC_GARDEN_NOTE = {v: "Group names and rewards are confirmed. Only GameRant names the bosses of the groups (Sportskeeda also for group 2); they are therefore unconfirmed except for group 2. Spellings that differ in the source (e.g. \"Crowcaller\", \"White Horn, Shepherd of Souls\", \"Lava-Myurdin\") are listed here under the name from the wiki's boss list.", c: "unb", q: "GameRant"};

// K Burgen, Wohnen, Verwaltung, Soziales. g = Gruppe.
const DLC_LIVING = [
  {g: "Castles", t: "Drakesfall Castle", d: ["Customizable; after 'End of the Journey' and liberating the outpost.", {v: "Gifted by Duke Celeste via German \"Schild von Hernand\"; castle construction dispatch 30,000 camp funds, 20 companions (1 with Construction), 15 game days. Location not stated.", c: "unb", q: "Game8"}, "Since patch 2.07.00, castle construction takes 7 in-game days (the 15 in-game days date from before the patch). Since then, the castle's furnishing shop also sells the furniture previously offered at Flame Knights Castle."]},
  {g: "Castles", t: "Flame Knight's Castle (Castle of the Flame Knights)", d: ["Customizable; after Damiane's quest 'Politiker' and liberating the outpost.", {v: "Located in Demeniss; liberating it unlocks \"A Memory Beyond Ashes\"; castle construction 100,000 Camp Funds, 10,000 Camp Weapons, 40,000 Camp Stone, 40,000 Camp Wood, 10,000 Camp Provisions, 20 companions (1 with Construction), 15 game days.", c: "unb", q: "Game8 (spells it 'Flame Knights' Castle' like th.gl)"}, "Since patch 2.07.00, the ownership condition is the quest “A Memory Beyond Ashes” instead of “From the Ashes”; a castle construction already in progress may be cancelled as a result. Castle construction has taken 7 in-game days since then.", "Cannon Blacksmith: While he is at the castle, he sells the Steel Blaster and the Bismuth Two-Handed Cannon. Once the housing system is available there, both can be bought at the Greymanes Equipment Shop or the Camp Equipment Shop, which can be placed in the castle (patch 2.07.00; previously he left the castle and his wares were gone)."]},
  {g: "Castles", t: "Third castle?", d: {v: "The feature overview mentions three castles, the patch notes name two, no guide finds a third. Scorchrock Castle is only a quest location, not a customizable castle.", c: "nb"}},
  {g: "Housing", t: "Free building", d: "Design the floor plan yourself, place walls and windows freely (decorating, house layout, free building); for the requirement see Access."},
  {g: "Housing", t: "17 new residences", d: ["Built via dispatch; the spouse lives in the assigned residence, the map shows the owner's icon.", {v: "Names and locations of the residences", c: "nb"}]},
  {g: "Housing", t: "New housing objects", d: "Paths, trees, flower beds, cat watchtowers, dog cushions; cat watchtowers from the new cat watchtower Vendor."},
  {g: "Management", t: "Map tab 'Furnishing'", d: "Lease liberated outposts and run them as a restaurant, sawmill, blacksmith or tailor shop. The facilities keep running even when you are far away; special customers occasionally show up. Greymanes outposts are now blue on the map."},
  {g: "Management", t: "Examples", d: ["Restaurant in Vellua, blacksmith in the Zargan Tankworks, sawmill Timberham Sawmill (Hernand).", {v: "Per Game8, the sawmill lease runs via 'Renewed Vitality' or 'The Stilled Saw'.", c: "unb", q: "Game8"}, {v: "Tailor shop location", c: "nb"}]},
  {g: "Management", t: "Operation", d: "Assign staff with matching skills, set goods and prices, place facility items; a rising Recognition Level unlocks recipes."},
  {g: "Management", t: "Challenge 'Management'", d: {v: "\"The Fruits of Endeavor\" with 6 facility objectives; the rewards are facility items: Fisherman's Pride, Rowboat Bookshelf, Captain's Bed of Dignity, Captain's Chair of Dignity, Golden Bottled Ship and Fancy Gilded Ship's Wheel.", c: "unb", q: "th.gl"}},
  {g: "Management", t: "Rent and yield", d: ["Hotfix 2.04.02 fixed abnormally rising yields.", {v: "Rent and yield figures", c: "nb"}]},
  {g: "Social", t: "Romance and marriage", d: "Flirting first requires normal Trust 100 (several guides), otherwise each attempt costs 10 Trust. Via \"Interact\" and \"Flirt\"; at Trust 100 on the advanced tier a marriage proposal is possible. Witches need their completed Sanctum quests for this. The spouse travels with you, regularly gives gifts and can be adjusted at the hairdresser. Divorce is possible, \"but it comes at a price\"."},
  {g: "Social", t: "Candidates", d: ["The witches are possible partners: Elowen, Bari, Lyselia and Areciel (game data and several guides). Only Kliff can marry them (Game8, VICE, matches the game data; Pearl Abyss does not confirm this). Plus NPCs with a heart icon. Flirting below the maximum costs 10 trust each (several guides); multiple romances, but only one marriage.", {v: "Oongka and Damiane first need a residence.", c: "unb", q: "Game8"}]},
  {g: "Social", t: "Romance hotfixes", d: "2.04.02: spouse followed into the water and behaved abnormally in combat. 2.04.03: no gifts after the wedding, items were returned instead of handed over, multiple selection on \"Gift\". 2.04.04: parts of the gifting menu in Korean. 2.04.05: quests for the proposal could not be continued for some Witches. 2.04.06: crash back to the title screen when gifting multiple items."},
  {g: "Social", t: "Festival at camp", d: ["Mission for a festival: NPCs with enough Trust visit the camp, certain visitors can be hired as honorary Greymanes.", {v: "Dispatch \"Festival Preparations\" at Ross in camp: 3 members, 18 game hours, 13,000 wood, 43,000 food, 35,000 camp funds; the festival then lasts 1 day 8 hours. Complete the build orders \"Pond\" and \"Insect Holders\" in Pailune camp beforehand.", c: "unb", q: "Game8"}, "Since patch 2.07.00, up to 100 Honorary Greymanes can be recruited (previously 30). Since hotfix 2.07.02 they have additional skills such as logging and crafting (patch notes 2.07.02; what these skills do exactly is not confirmed yet)."]},
  {g: "Social", t: "Dice game", d: ["New minigame in Demeniss and Delesyia.", "Played with three dice: the sum of the three pips counts, and whoever rolls the highest sum takes the entire stake (game text).", {v: "Exact locations and stakes", c: "nb"}]},
  {g: "Social", t: "Legendary insects", d: ["Three new legendary insects including their own insect camp.", {v: "Golden Butterfly (near a temple in the middle of a rugged rock region), Golden Jewel Beetle and Golden Rhinoceros Beetle (very rare, in places with ancient mystical energy).", c: "unb", q: "th.gl"}, {v: "Exact locations", c: "nb"}]},
  {g: "Social", t: "Hairdresser and outfits", d: "Hairdressers in larger cities; change the Greymanes outfit at the Greymanes administration office."}
];

// Hinweise im Ausruestungsblock (keine Waffen-/Ruestungszeilen; die stehen datengetrieben aus WEAPONS/ARMOR).
const DLC_GEAR_TOOLS = ["Frying Pan", "Ladle", "Frying Pan Lid", "Jar Lid", "Kitchen Knife"];
const DLC_GEAR_TOOLS_DE = {"Frying Pan": "Bratpfanne", "Ladle": "Schöpfkelle", "Frying Pan Lid": "Pfannendeckel", "Jar Lid": "Krugdeckel", "Kitchen Knife": "Küchenmesser"};
const DLC_GEAR_NOTES = [
  "Officially new: armor, weapons, equipment for vehicles and pets, and Abyss Gear, without individual names. All guides were explicitly incomplete on 02.11.2026, three days after release; individual pages were rechecked on 05.11.2026.",
  "Pre-order bonus: \"Charter's Diving Set\" for Kliff and Oongka, \"Charter's Light Diving Set\" for Damiane; claim via Pause, Others, Add-ons, Receive. Without a pre-order, diving gear pieces are available from Relic vendors.",
  "Twitch Drops week 1 (29.10. to 04.11.2026, also without DLC): Pirate's Sword and Pirate Eyepatch after 120 minutes of watch time. If you have claiming problems, the week 1 rewards remain available until 11.11.2026, 23:59 UTC."
];

// Seehandel-Waren, Wohnsitze, Relic-Haendler (Nachtlauf 01.11.2026; Felder siehe Dateikopf, leer = ausgeblendet)
const DLC_TRADE = [
  {name: "Packaged Red Seaweed Bundle", c: "unb", q: "th.gl", buy: "Island Trading Post (Ludic), Xamaca Island: 1,289 Camp Funds", sell: {v: "not confirmed", c: "nb"}},
  {name: "Packaged Kelp Bundle", c: "unb", q: "th.gl", buy: "Island Trading Post (Ludic), Xamaca Island: 1,521 Camp Funds", sell: {v: "not confirmed", c: "nb"}},
  {name: "Packaged Special Abalone", c: "unb", q: "th.gl", buy: "Island Trading Post (Ludic), Xamaca Island: 3,161 Camp Funds", sell: {v: "not confirmed", c: "nb"}},
  {name: "Packaged Premium Mussels", c: "unb", q: "th.gl", buy: "Island Trading Post (Killiian), Satyros Island: 1,321 Camp Funds", sell: {v: "not confirmed", c: "nb"}},
  {name: "Packaged Premium Sea Pineapples", c: "unb", q: "th.gl", buy: "Island Trading Post (Killiian), Satyros Island: 1,594 Camp Funds", sell: {v: "not confirmed", c: "nb"}},
  {name: "Packaged Premium Scallops", c: "unb", q: "th.gl", buy: "Island Trading Post (Killiian), Satyros Island: 1,622 Camp Funds", sell: {v: "not confirmed", c: "nb"}},
  {name: "Packaged Pearl Remembrance Lamp", c: "unb", q: "th.gl", buy: "Island Trading Post (Harris), Samora Island: 31,992 Camp Funds", sell: {v: "not confirmed", c: "nb"}},
  {name: "Packaged Octopus-legged Candlestick", c: "unb", q: "th.gl", buy: "Island Trading Post (Harris), Samora Island: 10,397 Camp Funds", sell: {v: "not confirmed", c: "nb"}},
  {name: "Packaged Blue Coral Lamp", c: "unb", q: "th.gl", buy: "Island Trading Post (Harris), Samora Island: 12,790 Camp Funds", sell: {v: "not confirmed", c: "nb"}}
];
const DLC_HOMES = [
];
const DLC_RELIC_SHOPS = [
  {name: "Reyard", where: "Auronui Island (archaeologist)", sells: ["Blueprint for the Explorer's Breathing Device", {v: "Prices in Ancient Relics. Blueprints Charter Assistant's Diving Helm and Suit (7 each), Recipe: Jellyfish Salad (4), Alchemy Formula: Luftis's Lesser Elixir (6) and Luftis's Elixir (12), Forgotten Treasure Maps #22, #34 and #27 (2 to 50), document Thoughts on the Shiny Ore", c: "unb", q: "th.gl"}], unlock: [{v: "After \"A Wider World\" and the liberation of Auronui, at the anchorage.", c: "unb", q: "Game8"}, {v: "Two treasure maps only from trust 100.", c: "unb", q: "th.gl"}]},
  {name: "Sulivan", where: "Demeniss Port (archaeologist)", sells: ["Marine Charter's Diving Set, blueprint for the Propulsion Breathing Device", {v: "Prices in Ancient Relics. Helm, suit, gloves and boots each in normal and Light (5 and 7 respectively), Propulsion blueprint 30, Forgotten Treasure Maps #9 and #26, documents such as \"Sun Fish Feed and Preferences\"", c: "unb", q: "th.gl"}], unlock: {v: "Treasure maps only from trust 100.", c: "unb", q: "th.gl"}},
  {name: "Rafi", where: "Port Delesyia (relic collector, \"Relic Collector\")", sells: ["Furniture blueprints", "Since Patch 2.05.00 (13.11.2026), per the official patch notes, in the relic shop of Delesyia: the book \"Furnishing the Throne Room\". The notes do not name a vendor; Rafi is the only relic shop recorded in the wiki in Delesyia.", {v: "Prices in Ancient Relics. Captain's Carpet of Dignity, three Ancient Runic Stone Sconces, ship part blueprints (Long-Horned Fish Figurehead and Stern 50 each, Large Tidewish Sail 12), Alchemy Formula: Lucaris's Lesser Elixir and Lucaris's Elixir, Forgotten Treasure Map #33, documents", c: "unb", q: "th.gl"}], unlock: {v: "Ship part blueprints and treasure map only from trust 100.", c: "unb", q: "th.gl"}},
  {name: "Cartaine", where: "Samora Island (archaeologist of the Samora ruins)", sells: ["Profession and pet outfits", {v: "Prices in Ancient Relics. Cook's, Architect's and Fisherman's Outfits (9 to 20), cat and dog outfits (only with a matching pet), Recipe: Knife-Cut Clam Noodles and Grilled Cheese Clams, Alchemy Formula: Fluva's Lesser Elixir and Fluva's Elixir, Forgotten Treasure Maps #16 and #6", c: "unb", q: "th.gl"}], unlock: {v: "Treasure maps only from trust 100.", c: "unb", q: "th.gl"}},
  {name: "Evander", where: "Satyros Island (researches the satyrs' murals)", sells: ["Abyss Gear blueprints and pet clothing", {v: "Prices in Ancient Relics. Gear Blueprints Writhebolt, Radiant Flash, Power Overload, Venomous Fangs, Rushing Wind and Storm's Echo (22 to 27), Scholastone and Ludeon outfits for cat and dog, Forgotten Treasure Maps #37 and #38", c: "unb", q: "th.gl"}], unlock: {v: "Treasure maps only from trust 100. The name Evander is confirmed by the game data (archaeologist who studies the satyr murals).", c: "unb", q: "th.gl"}}
];

// L Was noch offen ist
const DLC_OPEN = [
  "Weapons and armor: Since 05.11.2026, 17 more weapons, 16 armor pieces and Oongka's Headband from the game data (dataset dlc_01) are in the wiki. The location is not confirmed for 12 of these weapons and 12 of these pieces (Game8 individual pages exist only for 5 weapons and 5 armor pieces). Missing: a second source for the stats of the remaining DLC weapons and armor pieces (so far only th.gl), sockets and character assignment of most DLC weapons, additional effects of most new armor pieces.",
  "Other items: Besides the DLC gear, more entries are in the game data (recorded since 05.11.2026: mount armor, accessories, elixirs, seafood dishes, sea crates); for many of them, location and thus DLC affiliation are not confirmed.",
  "Void set: the wiki now follows the game data database th.gl and GameRant (\"of Void\", e.g. German \"Plattenhelm der Leere\"); Mobalytics writes \"of the Void\". Numeric values of the Void pieces so far only appear at th.gl, no source mentions a set bonus.",
  "A second source for the attack value of the Lumen Longsword (th.gl: 64 at +10).",
  "Cost and duration of the dispatch German \"Bau eines kleinen Segelschiffs\"; which ship German \"Schiffbau\" and German \"Bau eines großen Segelschiffs\" yield; how to get the Medium and Large Greymane Ships, Command Ship of the East, The Drunken Catfish and the Delesyia Navy Sailing Ship (L) (one source each for Ghost Ship and Storm Ship of the East).",
  "Stats of the Demenissian and Delesyian ships, crew slots per ship, cannon stats, bonuses of the Fair Wind parts and the blueprint parts.",
  "Exact position of the islands on the map (the game data gives no coordinates; route information from one source exists for only five islands) and the contents of Phragma, Carcano, Saeon, Drangar and Spagnola; solutions of the treasure maps.",
  "Where and at what price to sell the new trade goods (no source found in the 05.11.2026 cross-check), sea routes.",
  "Refinement levels and materials of the diving suit, names of the breathing dishes, how to obtain the A.T.A.G. marine exploration gear (names so far only per th.gl).",
  "Taming method of Sea Turtle, food for the Sun Fish, trust thresholds except for the Sleeper Ray, stats of the underwater mounts.",
  "Rewards for the steps of \"New Beginning Beyond the Waves\", \"Shield of Hernand\", \"New Vigor\" and the four added pirate ships; the steps of \"Memory Beyond the Ashes\"; official order of the Romance missions; order and prerequisites of the island missions; the three pirate ships Crimson Shield, Vengeance and Faunus have no bounty text in the game data.",
  "Location of Dancing Catfish Armor; second source for the boss names in the Garden of Trials.",
  "Third castle from the feature overview, location of Dragonfall Castle, location of the tailor shop, rent and yield of the facilities, the 17 residences.",
  "Locations and stakes of the dice game, locations of the three legendary insects, full list of romance candidates, price of the divorce, point values on the extended tier, value of a gold bar.",
  "Combat everyday tools (Frying Pan and co.): location or how to obtain, plus a second source for stats and weapon type (so far only th.gl).",
  "Whether the Twitch Drop items are still obtainable another way after the event ends (11.11.2026).",
  "Effect of the nine seafood dishes (Hearty tier) and recipe locations of six of them, breath value of the Luftis elixirs, formulas of the three Greater elixirs of Luftis, Fluva and Lucaris, locations of the nine new accessories, locations of the four mount armors."
];

// Quellen (t = Anzeige, url = Link)
const DLC_SOURCES = [
  {t: "Patch Notes 2.04.00", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=140"},
  {t: "Feature overview", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=137"},
  {t: "Pre-order bonus", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=129"},
  {t: "Hotfix for 2.04.00", url: "https://crimsondesert.pearlabyss.com/en-US/News/Notice/Detail?_boardNo=145"},
  {t: "Hotfix 2.04.02", url: "https://crimsondesert.pearlabyss.com/en-US/News/Notice/Detail?_boardNo=146"},
  {t: "Hotfix 2.04.03", url: "https://crimsondesert.pearlabyss.com/en-US/News/Notice/Detail?_boardNo=147"},
  {t: "Hotfix 2.04.04", url: "https://crimsondesert.pearlabyss.com/en-US/News/Notice/Detail?_boardNo=148"},
  {t: "Hotfix 2.04.05", url: "https://crimsondesert.pearlabyss.com/en-US/News/Notice/Detail?_boardNo=149"},
  {t: "Hotfix 2.04.06", url: "https://crimsondesert.pearlabyss.com/en-US/News/Notice/Detail?_boardNo=150"},
  {t: "Hotfix 2.04.07", url: "https://crimsondesert.pearlabyss.com/en-US/News/Notice/Detail?_boardNo=151"},
  {t: "Patch 2.04.08", url: "https://crimsondesert.pearlabyss.com/en-US/News/Notice/Detail?_boardNo=152"},
  {t: "Patch 2.05.00", url: "https://crimsondesert.pearlabyss.com/en-US/News/Notice/Detail?_boardNo=157"},
  {t: "Game8 Ships", url: "https://game8.co/games/Crimson-Desert/archives/635788"},
  {t: "KeenGamer Phantom Ship", url: "https://www.keengamer.com/articles/guides/crimson-desert-how-to-get-the-legendary-phantom-ship/"},
  {t: "KeenGamer Assault Ship of the East", url: "https://www.keengamer.com/articles/guides/crimson-desert-how-to-get-the-legendary-assault-ship-of-the-east/"},
  {t: "KeenGamer ship building", url: "https://www.keengamer.com/articles/guides/crimson-desert-dlc-shipbuilding-guide-all-ships-and-upgrades/"},
  {t: "Game8 Ship Parts", url: "https://game8.co/games/Crimson-Desert/archives/636449"},
  {t: "Game8 Quests", url: "https://game8.co/games/Crimson-Desert/archives/635794"},
  {t: "Game8 Castles", url: "https://game8.co/games/Crimson-Desert/archives/635872"},
  {t: "Game8 Mounts", url: "https://game8.co/games/Crimson-Desert/archives/635858"},
  {t: "Game8 DLC Map", url: "https://game8.co/games/Crimson-Desert/archives/636448"},
  {t: "th.gl Quests", url: "https://crimsondesert.th.gl/db/journal"},
  {t: "th.gl Vendors", url: "https://crimsondesert.th.gl/db/vendors"},
  {t: "th.gl Bestiary", url: "https://crimsondesert.th.gl/db/bestiary"},
  {t: "MapGenie Map", url: "https://mapgenie.io/crimson-desert/maps/pywel"},
  {t: "GameRant Ships", url: "https://gamerant.com/crimson-desert-all-ships-guide-chartering-the-unknown/"},
  {t: "GameRant Garden of Trials", url: "https://gamerant.com/crimson-desert-all-garden-of-trials-bosses-rewards/"},
  {t: "GameRant Ancient Relics", url: "https://gamerant.com/crimson-desert-ancient-relics-guide/"},
  {t: "Power Up Gaming Ships", url: "https://powerupgaming.co.uk/2026/10/30/how-to-unlock-upgrade-ships-in-crimson-desert-charting-the-unknown/"},
  {t: "Output Lag Diving and Islands", url: "https://outputlag.com/guides/crimson-desert-diving-underwater-mounts-islands-treasure-charting-the-unknown/"},
  {t: "Output Lag Facilities", url: "https://outputlag.com/guides/crimson-desert-stronghold-facilities-housing-castles-charting-the-unknown/"},
  {t: "Sportskeeda Shark", url: "https://www.sportskeeda.com/esports/how-get-new-shark-mount-crimson-desert-dlc"},
  {t: "TheGamer Kraken", url: "https://www.thegamer.com/crimson-desert-charting-the-unknown-dlc-kraken-secret-encounter-easter-egg/"},
  {t: "Mobalytics Underwater", url: "https://mobalytics.gg/gamebase/guides/crimson-desert-underwater-exploration"},
  {t: "Mobalytics hidden gear", url: "https://mobalytics.gg/gamebase/guides/crimson-desert-hidden-weapons-and-gear"},
  {t: "IGN faction quests", url: "https://www.ign.com/wikis/crimson-desert/Charting_the_Unknown_Faction_Quests"}
];

// ===== Bereich Orchestrator A (Nachtlauf 01.11.2026): weitere DLC-Ausrüstung =====
// Ausrüstung aus dem DLC, die keinen Platz in WEAPONS (d01), ARMOR (d02) oder ACCESSORIES (d05) hat:
// Reittier-, Haustier- und Wagenausrüstung, Taucher-Zubehör, Kampf-Alltagswerkzeuge mit Werten usw.
// Feldvertrag: {name, kind, slot, char, stats, source, req, c, q} (Werte wie oben: Text oder {v,c,q}; c ok|unb|nb).
// Nur Orchestrator A schreibt zwischen diesen beiden Markern; Renderer (App + SEO) baut Orchestrator B.
const DLC_GEAR_EXTRA = [
  {name: "Bear Dverkhan Armor", kind: "Reittier-Ausrüstung", slot: "Rüstung für das Bärenreittier", char: "Bärenreittier", stats: [{v: "23 ATK, 120 DEF"}, {v: "600 health", c: "unb", q: "Mobalytics only"}], source: "Chest in a cave behind a waterfall on Samora Island (Mobalytics, checked 01.11.2026); the item is listed in the game data as armor for a special vehicle (th.gl)", req: "Through the waterfall with a thrust attack; a Bear mount", q: "ATK and DEF per Mobalytics and th.gl"},
  {name: "Explorer's Breathing Device", kind: "Taucher-Zubehör", slot: {v: "Backpack", c: "unb", q: "Mobalytics"}, stats: {v: "More max breath capacity and higher swimming speed, figures not confirmed", c: "unb", q: "Mobalytics"}, source: "Blueprint from relic exchange Vendor Reyard on Auronui Island for 3 Ancient Relics, then craft it (th.gl, GameRant, Mobalytics, checked 01.11.2026; only th.gl gives the price)", req: "Ancient Relics; the Vendor appears after liberating Auronui Island in \"A Wider World\""},
  {name: "Propulsion Breathing Device", kind: "Taucher-Zubehör", stats: {v: "Upgrade for the Explorer's Breathing Device: +600 seconds of breath capacity, higher swim speed and an underwater propulsion that consumes stamina while the sprint button is held", c: "unb", q: "Mobalytics, only source"}, source: "Blueprint from relic exchange Vendor Sulivan in Demeniss Port for 30 Ancient Relics; it is crafted from the Explorer's Breathing Device (th.gl, GameRant, Mobalytics, checked 01.11.2026; only th.gl gives the price)", req: "Ancient Relics and an Explorer's Breathing Device", q: "Name per th.gl and GameRant; Mobalytics writes Propulsion-Type Breathing Device"},
  {name: "Enhanced Propulsion Breathing Device", kind: "Taucher-Zubehör", stats: {v: "Upgrade of the propulsion breathing apparatus: larger oxygen supply for longer dive time, thrusters on both wing tips increase swimming speed (item description), numbers not confirmed", c: "unb", q: "th.gl game data, checked 05.11.2026"}, source: "Crafted from the Propulsion Breathing Device (th.gl, checked 01.11.2026); recipe and blueprint not confirmed", c: "unb", q: "th.gl game data, only source"},
  {name: "Charter Assistant's Diving Helm und Diving Suit (Blaupausen)", kind: "Taucher-Zubehör", source: "One blueprint each from Relic Exchange Vendor Reyard on Auronui Island for 7 Ancient Relics (th.gl, checked 01.11.2026)", stats: {v: "Stats and material not confirmed", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "A.T.A.G. Marine Exploration Plating, Pack und Feet", kind: "Taucher-Zubehör (A.T.A.G.)", slot: "A.T.A.G.-Rüstung, -Rucksack und -Füße", stats: [{v: "With this marine exploration equipment, the A.T.A.G. can be used and dive underwater (Pearl Abyss, patch notes 2.04.00)", c: "ok"}, {v: "80 DEF each", c: "unb", q: "th.gl Spieldaten"}], source: {v: "Acquisition and recipe not confirmed", c: "nb"}, c: "unb", q: "Names per th.gl (game data), existence official"},
  {name: "Wagen-Laderäume (Cargo Hold)", kind: "Wagenausrüstung", slot: "Laderaum", stats: "Wandering Merchant's, Meticulous Carpenter's, Seasoned Comrade's, Rugged Traveler's, The Laughing Marionette's, Renowned Magnate's, Elegant Noble's and Noble Delegation's Cargo Hold; all also craftable", source: "Wagon Workshop in Hernand (Wandering Merchant's, 800 Copper), Pailune (Meticulous Carpenter's, 2,500 Copper) and Demeniss (The Laughing Marionette's, 4,000 Copper); the rest only via crafting (th.gl, checked 01.11.2026)", req: "New wagon workshop per patch notes 2.04.00", c: "unb", q: "Names and prices per th.gl game data; the wagon gear itself is official"},
  {name: "Wagen-Kutschbock (Wagon Seat)", kind: "Wagenausrüstung", slot: "Kutschbock", stats: "Meticulous Carpenter's, The Laughing Marionette's, Seasoned Comrade's, Noble Delegation's, Wandering Merchant's, Renowned Magnate's, Eccentric Doctor's, Eccentric Lord's and Old Nobility's Wagon Seat; all also craftable", source: "Wagon Workshop in Hernand (Seasoned Comrade's, 750 Copper), Pailune (Meticulous Carpenter's, 2,300 Copper) and Demeniss (The Laughing Marionette's, 4,000 Copper); the rest only via crafting (th.gl, checked 01.11.2026)", c: "unb", q: "th.gl game data, only source"},
  {name: "Wagenräder (Wheel)", kind: "Wagenausrüstung", slot: "Räder", stats: "Seasoned Comrade's, Meticulous Carpenter's, The Laughing Marionette's, Renowned Magnate's, Wandering Merchant's, Elegant Noble's and Noble Delegation's Wheel; all also craftable", source: "Wagon Workshop in Hernand (Seasoned Comrade's, 600 Copper), Pailune (Meticulous Carpenter's, 2,000 Copper) and Demeniss (The Laughing Marionette's, 3,500 Copper); the rest only via crafting (th.gl, checked 01.11.2026)", c: "unb", q: "th.gl game data, only source"},
  {name: "Wagon Lantern", kind: "Wagenausrüstung", slot: "Wagenlaterne", source: "Crafting only (th.gl, checked 01.11.2026)", stats: {v: "Brightly illuminates the road ahead of the wagon, even on dark paths (item description), numbers not confirmed", c: "unb", q: "th.gl game data, checked 05.11.2026"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Skyway Rocket Pack", kind: "Ausrüstung (Rucksack)", char: "Oongka (laut Itembeschreibung kann ihn kaum ein anderer Graumähne bändigen)", slot: "Rucksack", source: "Reward of the quest \"Faltering Hands, Iron Will\" in Oongka's \"Forged Resolve\" questline (th.gl, checked 01.11.2026); improved version of the Kuku Rocket Pack", stats: {v: "More thrust than the Kuku Rocket Pack, figures not confirmed", c: "unb", q: "Item description per th.gl"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Pirate Eyepatch", kind: "Ausrüstung (Twitch-Drop)", slot: {v: "Glasses", c: "unb", q: "th.gl Spieldaten"}, source: "Twitch drop week 1 (29.10.2026 22:00 UTC to 04.11.2026 23:59 UTC; available until 11.11.2026 23:59 UTC if there are claiming issues) after 120 minutes of watch time, together with the Pirate's Sword (Pearl Abyss drops page and Notice 136, checked 01.11.2026)", req: "One Crimson Desert Edition is enough, the DLC is not required; Steam directly in game, PlayStation, Xbox and Epic via code", stats: {v: "Stats not confirmed", c: "nb"}},
  {name: "Oongka's Circlet", de: "", kind: "Ausrüstung (Brille)", slot: {v: "Glasses", c: "unb", q: "th.gl Spieldaten"}, char: "Oongka (laut Itemname)", source: "Per game text a gift from Master Du; quest and location not confirmed (game data dlc_01 and th.gl checked 05.11.2026)", stats: {v: "Game text: The headband contains the power Master Du gathered through long ascetic training; unleashed, it triggers a series of blinding light explosions that set everything in front of the wearer ablaze. Values not confirmed (th.gl lists Tier 5 and no values)", c: "unb", q: "Game data, only source"}, c: "unb", q: "Game data (dlc_01) and th.gl, only sources"},
  {name: "Pirate Lantern", kind: "Werkzeug (Laterne)", source: "Twitch drop week 1 (available until 11.11.2026 23:59 UTC if there are claiming issues) after 60 minutes of watch time, together with Braised Meat x10 (Pearl Abyss drops page and Notice 136, checked 01.11.2026)", req: "One Crimson Desert Edition is enough, the DLC is not required", stats: {v: "Decorative lantern made of metal and yellow glass with soft light (item description), no stats in the game data", c: "unb", q: "th.gl game data, checked 05.11.2026"}},
  {name: "Parrot Pirate Hat", kind: "Haustier-Ausrüstung", slot: {v: "Pet headgear (Pet Helm) for the Pet Parrot", c: "unb", q: "th.gl Spieldaten"}, source: "Twitch drop week 1 (available until 11.11.2026 23:59 UTC if there are claiming issues) after 180 minutes of watch time, together with the Pet Parrot (Pearl Abyss drops page and Notice 136, checked 01.11.2026)", req: "One Crimson Desert Edition is enough, the DLC is not required", stats: {v: "Stats not confirmed", c: "nb"}},
  {name: "Haustier-Outfits bei Cartaine (Cook's, Worker's, Fishing)", kind: "Haustier-Ausrüstung", char: "Katze (Feline) und Hund (Canine)", stats: "Feline/Cook's Hat for Dogs and Outfit, Feline/Work Cap for Dogs and Outfit, Feline/Fishing Hat for Dogs and Outfit", source: "Relic Exchange Vendor Cartaine on Samora Island: hat 5, outfit 9 Ancient Relics (th.gl, checked 01.11.2026; GameRant and Mobalytics also say that Cartaine carries cat and dog outfits)", req: "Only offered once you have a matching pet", c: "unb", q: "Individual names and prices per th.gl only"},
  {name: "Haustier-Outfits bei Evander (Scholastone, Ludeon)", kind: "Haustier-Ausrüstung", char: "Katze (Feline) und Hund (Canine)", stats: "Feline/Scholastone Honorary Scholar Cap for Dogs and Outfit, Feline/Ludeon Plate Helmet for Dogs and Outfit", source: "Relic Exchange Vendor Evander on Satyros Island: Scholastone Cap 5 and outfit 9, Ludeon Hat 7 and outfit 12 Ancient Relics (th.gl, checked 01.11.2026; GameRant and Mobalytics also mention pet clothing at this vendor)", req: "Only offered once you have a matching pet", c: "unb", q: "Individual names and prices per th.gl only"},
  {name: "Feline und Canine Charter's Diving Helm und Suit", kind: "Haustier-Ausrüstung", char: "Katze (Feline) und Hund (Canine)", source: "Crafting only (th.gl, checked 01.11.2026); blueprint not confirmed. Per Patch 2.05.00 (13.11.2026), the Explorer's Diving Helmet and Explorer's Diving Suit (dogs) can now be crafted at the workbench (official patch notes)", stats: {v: "Stats not confirmed", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Solar Transference", kind: "Abyss-Ausrüstung (vorgesockelt)", slot: "Im Lumen-Schwert", source: "Pre-socketed in the Lumen Sword (Game8, checked 01.11.2026); also in the game data as Abyss Gear (th.gl)", stats: {v: "Effect not confirmed", c: "nb"}},
  {name: "Ascended Incarnate", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "An apparition of T'rukan performs a devastating strike with bonus damage", c: "unb", q: "th.gl Spieldaten"}, source: "Boss T'rukan in the arena in Serpent Marsh, quest \"Teachings to Light the Way\" in Kliff's questline \"Beyond the Margins\" (Game8, Sportskeeda, th.gl, checked 01.11.2026)", req: "Kliff's DLC questline after the main quest \"End of the Journey\"", slot: {v: "not confirmed", c: "nb"}},
  {name: "Revelation's End", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Summons a giant hammer filled with evil power and smashes it down on the enemy", c: "unb", q: "th.gl Spieldaten"}, source: "Boss Kharzek, Archon of Antumbra, in Silent Burial Ground, quest \"Veil of Darkness\" in Kliff's questline \"Beyond the Margins\", plus 1 Abyss Artifact (Game8, Sportskeeda, th.gl, checked 01.11.2026)", req: "Kliff's DLC questline after the main quest \"End of the Journey\"", slot: {v: "not confirmed", c: "nb"}},
  {name: "Ashen Blitz", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Instantly unleashes raw power and hits enemies with a devastating blow", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"Chasing a Shadow\" in Damiane's questline \"From the Ashes\" (boss Geago the Flamecrazed), plus 1 Abyss Artifact (Game8, th.gl, checked 01.11.2026)", req: "Damiane's DLC questline after the main quest \"End of the Journey\"", slot: {v: "not confirmed", c: "nb"}},
  {name: "Storm's Echo", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Summons a piercing storm wind that blows enemies away", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"Twisted Fate\" in Oongka's questline \"Forged Resolve\" (th.gl, checked 01.11.2026); Gear Blueprint also from Evander (Relic Exchange, Satyros Island) for 27 Ancient Relics (th.gl)", req: "Oongka's DLC questline after the main quest \"End of the Journey\"", slot: {v: "not confirmed", c: "nb"}, c: "unb", q: "Name strittig: th.gl Storm's Echo, Game8 Storm Echo"},
  {name: "Radiant Flash", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Creates a blinding flash of light that damages enemies", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"Unidentified Attack\" in Oongka's questline \"Forged Resolve\" (th.gl; Game8 lists Radiant Flash in the reward list of the questline, checked 01.11.2026); Gear Blueprint also from Evander (Satyros Island) for 27 Ancient Relics (th.gl)", req: "Oongka's DLC questline after the main quest \"End of the Journey\"", slot: {v: "not confirmed", c: "nb"}},
  {name: "Mirage Cascade", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "A mirage hits enemies on a star-shaped path with a relentless hail of attacks", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"A Vengeful Spirit at Sea\" (Cave of Sorrow questline), together with the Naval Officer's Armor (th.gl, checked 01.11.2026)", slot: {v: "not confirmed", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Unfurled Feathers", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Fires splitting feathers whose damage jumps to nearby enemies", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"Unending Hunger\" (Predator of the Abandoned Island questline), plus Abyss Artifact and 5 Ancient Relics (th.gl, checked 01.11.2026)", slot: {v: "not confirmed", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Guardian's Gaze", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Fires a guardian beam at enemies", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"Catastrophe of Ancient Times\" (Mistbound Sea questline), plus Abyss Artifact and 20 Ancient Relics (th.gl, checked 01.11.2026)", slot: {v: "not confirmed", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Trial by Fire", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Fires homing projectiles that damage every enemy they hit", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"The Seaborne Village\" (Remote Islands questline), plus Abyss Artifact and 5 Ancient Relics (th.gl, checked 01.11.2026)", slot: {v: "not confirmed", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Writhebolt", kind: "Abyss-Ausrüstung (Blaupause)", stats: {v: "A blade swing that deals lightning damage to all enemies around", c: "unb", q: "th.gl Spieldaten"}, source: "Gear Blueprint from Relic Exchange Vendor Evander on Satyros Island for 24 Ancient Relics, then craft it (th.gl, checked 01.11.2026; GameRant and Mobalytics also mention Abyss Gear blueprints at this vendor)", slot: {v: "not confirmed", c: "nb"}, c: "unb", q: "Name, effect and price per th.gl only"},
  {name: "Power Overload", kind: "Abyss-Ausrüstung (Blaupause)", stats: {v: "Creates a constantly expanding electric field that damages enemies inside it", c: "unb", q: "th.gl Spieldaten"}, source: "Gear Blueprint from Evander (Relic Exchange, Satyros Island) for 22 Ancient Relics, then craft it (th.gl, checked 01.11.2026)", slot: {v: "not confirmed", c: "nb"}, c: "unb", q: "Name, effect and price per th.gl only"},
  {name: "Venomous Fangs", kind: "Abyss-Ausrüstung (Blaupause)", stats: {v: "Releases a poison mist that pursues enemies and deals poison damage", c: "unb", q: "th.gl Spieldaten"}, source: "Gear Blueprint from Evander (Relic Exchange, Satyros Island) for 24 Ancient Relics, then craft it (th.gl, checked 01.11.2026)", slot: {v: "not confirmed", c: "nb"}, c: "unb", q: "Name, effect and price per th.gl only"},
  {name: "Rushing Wind", kind: "Abyss-Ausrüstung (Blaupause)", stats: {v: "Fires a wind orb that pursues enemies and deals damage", c: "unb", q: "th.gl Spieldaten"}, source: "Gear Blueprint from Evander (Relic Exchange, Satyros Island) for 22 Ancient Relics, then craft it (th.gl, checked 01.11.2026)", slot: {v: "not confirmed", c: "nb"}, c: "unb", q: "Name, effect and price per th.gl only"},
  {name: "Beldrak Warthog Armor", de: "", kind: "Reittier-Ausrüstung", slot: "Rüstung für das Warzenschwein-Reittier", char: "Warzenschwein-Reittier", stats: {v: "23 ATK, 120 DEF, 600 HP", c: "unb", q: "th.gl Spieldaten"}, source: {v: "Per a single guide, in a chest among shipwreck parts in the southern sea of Pywel, at a depth of approx. 162 m, approx. 410 m from the small islands southeast of the map label German \"Seetangwald\" in the Belcross Sea; diving required. Armor for the legendary warthog mount (English: Rock Tusk Warthog) (Sportskeeda, not accessible on 16.11.2026; only source, unconfirmed). Listed in the game data as armor for a special transport (item value 5,000), plate armor for a warthog (item description) (th.gl, checked 05.11.2026)", c: "unb", q: "th.gl Spieldaten"}, req: {v: "Whether the item belongs to the DLC is not confirmed; the game file is in the DLC part of the game data", c: "unb", q: "Spieldaten"}, c: "unb", q: "Stats and existence per th.gl only, only source"},
  {name: "Ibex Shadowleaf Armor", de: "", kind: "Reittier-Ausrüstung", slot: "Rüstung für das Steinbock-Reittier", char: "Steinbock-Reittier", stats: {v: "23 ATK, 120 DEF, 600 HP", c: "unb", q: "th.gl Spieldaten"}, source: {v: "Per a single guide, in a chest in a sunken ruin in the southeast corner of the southern sea of Pywel near Razanui island: swim out approx. 500 m from the westernmost island and dive approx. 164 m deep, go into the ruin and surface through a ceiling opening into a room, where the chest stands on the left side. Armor for the legendary ibex mount (English: Icicle Edge Alpine Ibex) (Sportskeeda, not accessible on 16.11.2026; only source, unconfirmed). Listed in the game data as armor for a special transport (item value 8,500), made of interwoven bark that camouflages among trees (item description) (th.gl, checked 05.11.2026)", c: "unb", q: "th.gl Spieldaten"}, req: {v: "Whether the item belongs to the DLC is not confirmed; the game file is in the DLC part of the game data", c: "unb", q: "Spieldaten"}, c: "unb", q: "Stats and existence per th.gl only, only source"},
  {name: "Pororin Petal Deer Saddle", de: "", kind: "Reittier-Ausrüstung", slot: "Rüstung für das Hirsch-Reittier", char: "Hirsch-Reittier", stats: {v: "23 ATK, 120 DEF, 600 HP", c: "unb", q: "th.gl Spieldaten"}, source: {v: "According to a single guide, in a chest in a small, easy-to-miss underwater cave in the southern sea of Pywel, about 500 m from the small island south of the Steel Mountains map label, at a depth of around 92 m; at the end of the cave, surface into a cavern, where the chest is. Saddle for the legendary Deer mount (English: Snowwhite Deer) (Sportskeeda, not accessible on 16.11.2026; only source, unconfirmed). Listed in the game data as armor for a special mount (item value 4,800), saddle with floral decoration around the antlers and chest (item description) (th.gl, checked 05.11.2026)", c: "unb", q: "th.gl Spieldaten"}, req: {v: "Whether the item belongs to the DLC is not confirmed; the game file is in the DLC part of the game data", c: "unb", q: "Spieldaten"}, c: "unb", q: "Stats and existence per th.gl only, only source"},
  {name: "Brynndor Wolf Armor", de: "", kind: "Reittier-Ausrüstung", slot: "Rüstung für das Wolf-Reittier", char: "Wolf-Reittier", stats: {v: "23 ATK, 120 DEF, 600 HP", c: "unb", q: "th.gl Spieldaten"}, source: {v: "According to a single guide, in a chest in a secret cave behind a waterfall on Iliya Island in the southern sea of Pywel; break through the waterfall with an attack and go into the cave. Armor for the legendary Wolf mount (English: Silver Fang) (Sportskeeda, not accessible on 16.11.2026; only source, unconfirmed). Listed in the game data as armor for a special mount (item value 5,000), leather armor tailored to a wolf (item description) (th.gl, checked 05.11.2026)", c: "unb", q: "th.gl Spieldaten"}, req: {v: "Whether the item belongs to the DLC is not confirmed; the game file is in the DLC part of the game data", c: "unb", q: "Spieldaten"}, c: "unb", q: "Stats and existence per th.gl only, only source"},
  {name: "Machine Gun Pack", de: "", kind: "Ausrüstung (Rucksack)", slot: "Rucksack", stats: {v: "Combat backpack with a built-in machine gun and ammunition system on a metal frame, so you are quickly ready for combat even on the move (item description), numbers not confirmed", c: "unb", q: "th.gl game data, checked 05.11.2026"}, source: {v: "Location not confirmed. Per th.gl, it is used to craft the Kuku Backpack (tier 3)", c: "unb", q: "th.gl Spieldaten"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Binoculars", de: "", kind: "Werkzeug (Fernglas)", stats: {v: "Expands the field of view to spot distant dangers and clues early (item description)", c: "unb", q: "th.gl game data, checked 05.11.2026"}, source: {v: "Location not confirmed. Listed on th.gl under provisions and miscellaneous", c: "nb"}, req: {v: "Whether the binoculars belong to the DLC is not confirmed; the item number is in the range of the base game patches. The game has no icon for it.", c: "unb", q: "Spieldaten"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Wooden Roller Mop", de: "", kind: "Werkzeug (Haushalt)", slot: {v: "Wischmopp (Mop)", c: "unb", q: "th.gl Spieldaten"}, stats: {v: "Cleaning tool for wiping the floor with a cloth roll (item description), no values in the game data", c: "unb", q: "th.gl game data, checked 05.11.2026"}, source: {v: "Location not confirmed", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Giant Jellyfish Skin", de: "", kind: "Material (Abyss-Ausrüstung und Schiffsteile)", stats: {v: "Translucent skin of a giant jellyfish. Ingredient for most of the new Abyss Gear blueprints (among others German \"Bebender Blitz\", German \"Flugbahn des Glanzes\", German \"Jagd der Giftzähne\", German \"Tobender Lebensodem\", German \"Echo des Sturms\") and for pirate sails; item value 3,000", c: "unb", q: "th.gl game data, checked 05.11.2026"}, source: {v: "Obtained by skinning Giant Jellyfish, per one database. They often swim in the Great Deep Sea Trench east of Delesyia Port in the East Sea of Pywel; another location is the Great Coral Region in the South Sea. Skinning bonuses improve the yield (VULKK, not accessible on 16.11.2026; only source, unconfirmed)", c: "unb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Honeycomb Grouper", de: "", kind: "Zutat (Meeresfisch)", stats: {v: "Saltwater fish with a honeycomb pattern, prized for its fine, subtly sweet taste (item description). Ingredient for many Hearty fish dishes, item value 19,200", c: "unb", q: "th.gl game data, checked 05.11.2026"}, source: {v: "Location not confirmed. The game has no icon for it", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "The Sea's Treasures (zwölf Kisten und Collection)", de: "", kind: "Beute-Behälter (Meer)", stats: {v: "The 'Collection' chest contains all twelve sub-chests at 100% each: Ingredients, Fiber, Crafted Ornaments, Meat, Spices, Processed Foods, Delicacies, Premium Goods, Luxury Goods, Artwork, Armor and Munitions. Example Ingredients: Flour, Finely Ground Salt, Well-Aged Cheese, Pine Resin", c: "unb", q: "th.gl game data, checked 05.11.2026"}, source: {v: "Can be found while exploring the sea (item description); exact location not confirmed", c: "unb", q: "Spieldaten"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Rare Ocean Relic", de: "", kind: "Beute-Behälter (Meer)", stats: {v: "Contents with quantity and drop rate: Shiny Ore 5 to 7, 50%; Malachite 2 to 4, 20%; Silver Pouch 2 to 4, 16%; Manganese 2 to 3, 5%; Hydrothermal Ore Deposit 1 to 2, 2%; Obsidian 1 to 2, 2%; Golden Coral 1 to 2, 2%; Amber 1 to 2, 1%; Soft Coral 1 to 2, 1%; Natural Pearl 1, 1%. For Malachite, Shiny Ore and Manganese Nodule see Materials & Items, section Sea Materials", c: "unb", q: "gaming.tools (game version 2.04.00) for quantities and rates, th.gl for the contents, checked 05.11.2026"}, source: {v: "Can be found while exploring the sea (item description); exact location not confirmed", c: "unb", q: "Spieldaten"}, c: "unb", q: "th.gl and gaming.tools (databases, not independent)"},
  {name: "Pirate's Loot", de: "", kind: "Beute-Behälter (Meer)", stats: {v: "Contents: Silver Pouch and blueprints for pirate sails (Pirate Gang Sail, Siren's Cry, Sea Claw, Death Blossom, Sea's Vengeance, Black Bloom, Crimson Shield, Vengeance and more)", c: "unb", q: "th.gl game data, checked 05.11.2026"}, source: {v: "Obtained by defeating a pirate ship (item description)", c: "unb", q: "Spieldaten"}, c: "unb", q: "th.gl game data, only source"}
];
// ===== Ende Bereich Orchestrator A =====

// 01.11.2026: Icons für DLC-Tabellen (Schiffsteile, Handelswaren, weitere Ausrüstung) aus den Spieldateien,
// Item-Tabelle -> Icon, KI-Mix 2x. Schiffe und Unterwasser-Reittiere seit 02.11.2026 über ihre Charakterdatensätze (siehe unten).
const DLC_IMGS={
  "Bright Iron Prow Cannon":"cd_assets/dlc/item-1006297.webp",
  "Captain's Bow Cannon":"cd_assets/dlc/item-1006624.webp",
  "Iron Naval Cannon":"cd_assets/dlc/item-1005569.webp",
  "Gilded Naval Cannon":"cd_assets/dlc/item-1005919.webp",
  "Small Tideblessed Sail":"cd_assets/dlc/item-1005572.webp",
  "Medium Tideblessed Sail":"cd_assets/dlc/item-1005576.webp",
  "Large Tideblessed Sail":"cd_assets/dlc/item-1005580.webp",
  "Small Demenissian Sail":"cd_assets/dlc/item-1006753.webp",
  "Medium Demenissian Sail":"cd_assets/dlc/item-1006758.webp",
  "Large Demenissian Sail":"cd_assets/dlc/item-1006774.webp",
  "Small Delesyian Sail":"cd_assets/dlc/item-1006750.webp",
  "Medium Delesyian Sail":"cd_assets/dlc/item-1006759.webp",
  "Large Delesyian Sail":"cd_assets/dlc/item-1006775.webp",
  "Small Tidesworn Sail":"cd_assets/dlc/item-1005573.webp",
  "Medium Tidesworn Sail":"cd_assets/dlc/item-1005577.webp",
  "Large Tidesworn Sail":"cd_assets/dlc/item-1005581.webp",
  "Giant Golden Compass Sail":"cd_assets/dlc/item-1006962.webp",
  "Medium Gentle Wave Figurehead":"cd_assets/dlc/item-1005584.webp",
  "Large Gentle Wave Figurehead":"cd_assets/dlc/item-1006021.webp",
  "Medium Gentle Wave Stern":"cd_assets/dlc/item-1005590.webp",
  "Large Gentle Wave Stern":"cd_assets/dlc/item-1006868.webp",
  "Large Fair Wind Figurehead":"cd_assets/dlc/item-1006022.webp",
  "Large Fair Wind Stern":"cd_assets/dlc/item-1006869.webp",
  "Large Tidewish Sail":"cd_assets/dlc/item-1006764.webp",
  "Medium Fair Wind Figurehead":"cd_assets/dlc/item-1005585.webp",
  "Medium Fair Wind Stern":"cd_assets/dlc/item-1005591.webp",
  "Medium Fair Wind Sail":"cd_assets/dlc/item-1006234.webp",
  "Packaged Red Seaweed Bundle":"cd_assets/dlc/item-1006055.webp",
  "Packaged Kelp Bundle":"cd_assets/dlc/item-1006056.webp",
  "Packaged Special Abalone":"cd_assets/dlc/item-1006057.webp",
  "Packaged Premium Mussels":"cd_assets/dlc/item-1006058.webp",
  "Packaged Premium Sea Pineapples":"cd_assets/dlc/item-1006059.webp",
  "Packaged Premium Scallops":"cd_assets/dlc/item-1006060.webp",
  "Packaged Pearl Remembrance Lamp":"cd_assets/dlc/item-1006243.webp",
  "Packaged Octopus-legged Candlestick":"cd_assets/dlc/item-1006244.webp",
  "Packaged Blue Coral Lamp":"cd_assets/dlc/item-1006245.webp",
  "Bear Dverkhan Armor":"cd_assets/dlc/item-1004428.webp",
  "Explorer's Breathing Device":"cd_assets/dlc/item-1005479.webp",
  "Propulsion Breathing Device":"cd_assets/dlc/item-1005439.webp",
  "Enhanced Propulsion Breathing Device":"cd_assets/dlc/item-1006523.webp",
  "Wagon Lantern":"cd_assets/dlc/item-1005799.webp",
  "Skyway Rocket Pack":"cd_assets/dlc/item-1004823.webp",
  "Pirate Eyepatch":"cd_assets/dlc/item-1005305.webp",
  "Parrot Pirate Hat":"cd_assets/dlc/item-1004909.webp",
  "Solar Transference":"cd_assets/dlc/item-1004203.webp",
  "Ascended Incarnate":"cd_assets/dlc/item-1006123.webp",
  "Revelation's End":"cd_assets/dlc/item-1006110.webp",
  "Ashen Blitz":"cd_assets/dlc/item-1006113.webp",
  "Storm's Echo":"cd_assets/dlc/item-1006125.webp",
  "Radiant Flash":"cd_assets/dlc/item-1006114.webp",
  "Mirage Cascade":"cd_assets/dlc/item-1006122.webp",
  "Unfurled Feathers":"cd_assets/dlc/item-1006120.webp",
  "Guardian's Gaze":"cd_assets/dlc/item-1006121.webp",
  "Trial by Fire":"cd_assets/dlc/item-1006117.webp",
  "Writhebolt":"cd_assets/dlc/item-1006109.webp",
  "Power Overload":"cd_assets/dlc/item-1006115.webp",
  "Venomous Fangs":"cd_assets/dlc/item-1006116.webp",
  "Rushing Wind":"cd_assets/dlc/item-1006119.webp",
  // 02.11.2026: Pirate Lantern (Icon aus dem Itemdatensatz), drei Schiffsteile (Medium-Variante, passend zu die Blaupausen),
  // die ersten 11 Schiffe (Riding_*-Datensätze in characterinfo.dlc_01) und 5 Unterwasser-Reittiere (Porträts der Charakterdatensätze).
  // Sea Turtle: Die Spieldaten führen das Reittier nur allgemein (Actor_Vehicle_Turtle_Hired, Skill_OceanTurtle_Shield), ohne Art.
  // Bild = Porträt der Unechten Karettschildkröte (Animal_Caretta_Wild_32300), optisch abgeglichen mit dem Trailerbild bei game8 (rötliche Flossen).
  "Pirate Lantern":"cd_assets/dlc/item-1005306.webp",
  "Long-Horned Fish Figurehead":"cd_assets/dlc/item-1006685.webp",
  "Long-Horned Fish Stern":"cd_assets/dlc/item-1006687.webp",
  "Chain-Breaking Wolf Figurehead":"cd_assets/dlc/item-1005588.webp",
  "Humble Rowboat":"cd_assets/dlc/ship-humble-rowboat.webp",
  "Small Greymane Ship":"cd_assets/dlc/ship-small-greymane.webp",
  "Small Hernandian Ship":"cd_assets/dlc/ship-small-hernandian.webp",
  "Medium Hernandian Ship":"cd_assets/dlc/ship-medium-hernandian.webp",
  "Large Hernandian Ship":"cd_assets/dlc/ship-large-hernandian.webp",
  "Small Demenissian Ship":"cd_assets/dlc/ship-small-demenissian.webp",
  "Medium Demenissian Ship":"cd_assets/dlc/ship-medium-demenissian.webp",
  "Large Demenissian Ship":"cd_assets/dlc/ship-large-demenissian.webp",
  "Small Delesyian Ship":"cd_assets/dlc/ship-small-delesyian.webp",
  "Medium Delesyian Ship":"cd_assets/dlc/ship-medium-delesyian.webp",
  "Large Delesyian Ship":"cd_assets/dlc/ship-large-delesyian.webp",
  // 02.11.2026 b: die sieben Schiffe ohne Händler (Fahrzeug-Icons aus characterinfo.dlc_01). Large Delesyian Naval Ship: Wissensbild
  // (Knowledge_Riding_Ship_Navy), weil der Datensatz nur auf das generische Icon Big_Ship_01 mit weißen Segeln verweist.
  "Medium Greymane Ship":"cd_assets/dlc/ship-medium-greymane.webp",
  "Large Greymane Ship":"cd_assets/dlc/ship-large-greymane.webp",
  "Phantom Ship":"cd_assets/dlc/ship-phantom.webp",
  "Assault Ship of the East":"cd_assets/dlc/ship-assault-east.webp",
  "Flagship of the East":"cd_assets/dlc/ship-flagship-east.webp",
  "The Drunken Catfish":"cd_assets/dlc/ship-drunken-catfish.webp",
  "Large Delesyian Naval Ship":"cd_assets/dlc/ship-large-delesyian-naval-wissen.webp",
  "Shark":"cd_assets/dlc/mount-shark.webp",
  "Orca":"cd_assets/dlc/mount-orca.webp",
  "Sun Fish":"cd_assets/dlc/mount-sunfish.webp",
  "Electric Ray":"cd_assets/dlc/mount-electric-ray.webp",
  "Golden Shark":"cd_assets/dlc/mount-golden-shark.webp",
  "Sea Turtle":"cd_assets/dlc/mount-sea-turtle.webp",
  "Dolphin":"cd_assets/dlc/mount-dolphin.webp",
  "Pink Dolphin":"cd_assets/dlc/mount-pink-dolphin.webp",
  "Manta Ray":"cd_assets/dlc/mount-manta-ray.webp",
  "Pink Manta Ray":"cd_assets/dlc/mount-pink-manta-ray.webp",
  "Spotted Seal":"cd_assets/dlc/mount-spotted-seal.webp",
  "Hammerhead Shark":"cd_assets/dlc/mount-hammerhead-shark.webp",
  "Eagle Ray":"cd_assets/dlc/mount-eagle-ray.webp",
  "Beldrak Warthog Armor":"cd_assets/dlc/item-1004407.webp",
  "Ibex Shadowleaf Armor":"cd_assets/dlc/item-1004429.webp",
  "Pororin Petal Deer Saddle":"cd_assets/dlc/item-1004501.webp",
  "Brynndor Wolf Armor":"cd_assets/dlc/item-1004878.webp",
  "Machine Gun Pack":"cd_assets/dlc/item-1005304.webp",
  "Wooden Roller Mop":"cd_assets/dlc/item-1004911.webp",
  "Giant Jellyfish Skin":"cd_assets/dlc/item-1006282.webp"
};
// 02.11.2026 b: Icons der Sammeleinträge in DLC_GEAR_EXTRA, je Eintrag [Itemname, Bild]. Weg: Item-Datensatz (iteminfo) -> Icon-Slot-Hash
// -> PNG, Namen gegen item*.paloc geprüft. Gleiche Bilddatei nur einmal: Das Spiel gibt Feline und Canine bei Cook's, Worker's, Fishing,
// Scholastone und Ludeon dieselbe Icon-Datei. Charter Assistant's: die beiden Produkt-Icons (PetArmor_Diving_Helm/_Armor_Cat), nicht das
// allgemeine Blaupausen-Papier. _dlcImg liefert für diese Namen das erste Bild (Gruppenregel _dlcAllImg).
const DLC_SET_IMGS={
  "Charter Assistant's Diving Helm und Diving Suit (Blaupausen)":[["Charter Assistant's Diving Helm","cd_assets/dlc/item-1005359.webp"],["Charter Assistant's Diving Suit","cd_assets/dlc/item-1005360.webp"]],
  "A.T.A.G. Marine Exploration Plating, Pack und Feet":[["A.T.A.G. Marine Exploration Plating","cd_assets/dlc/item-1005566.webp"],["A.T.A.G. Marine Exploration Pack","cd_assets/dlc/item-1005567.webp"],["A.T.A.G. Marine Exploration Feet","cd_assets/dlc/item-1005568.webp"]],
  "Wagen-Laderäume (Cargo Hold)":[["Wandering Merchant's Cargo Hold","cd_assets/dlc/item-1005776.webp"],["Meticulous Carpenter's Cargo Hold","cd_assets/dlc/item-1005777.webp"],["Seasoned Comrade's Cargo Hold","cd_assets/dlc/item-1005778.webp"],["Rugged Traveler's Cargo Hold","cd_assets/dlc/item-1005779.webp"],["The Laughing Marionette's Cargo Hold","cd_assets/dlc/item-1005780.webp"],["Renowned Magnate's Cargo Hold","cd_assets/dlc/item-1005781.webp"],["Elegant Noble's Cargo Hold","cd_assets/dlc/item-1005782.webp"],["Noble Delegation's Cargo Hold","cd_assets/dlc/item-1005783.webp"]],
  "Wagen-Kutschbock (Wagon Seat)":[["Meticulous Carpenter's Wagon Seat","cd_assets/dlc/item-1005802.webp"],["The Laughing Marionette's Wagon Seat","cd_assets/dlc/item-1005784.webp"],["Seasoned Comrade's Wagon Seat","cd_assets/dlc/item-1005785.webp"],["Noble Delegation's Wagon Seat","cd_assets/dlc/item-1005786.webp"],["Wandering Merchant's Wagon Seat","cd_assets/dlc/item-1005787.webp"],["Renowned Magnate's Wagon Seat","cd_assets/dlc/item-1005788.webp"],["Eccentric Doctor's Wagon Seat","cd_assets/dlc/item-1005789.webp"],["Eccentric Lord's Wagon Seat","cd_assets/dlc/item-1005790.webp"],["Elegant Noble's Wagon Seat","cd_assets/dlc/item-1005791.webp"]],
  "Wagenräder (Wheel)":[["Seasoned Comrade's Wheel","cd_assets/dlc/item-1005792.webp"],["Meticulous Carpenter's Wheel","cd_assets/dlc/item-1005793.webp"],["The Laughing Marionette's Wheel","cd_assets/dlc/item-1005794.webp"],["Renowned Magnate's Wheel","cd_assets/dlc/item-1005795.webp"],["Wandering Merchant's Wheel","cd_assets/dlc/item-1005796.webp"],["Elegant Noble's Wheel","cd_assets/dlc/item-1005797.webp"],["Noble Delegation's Wheel","cd_assets/dlc/item-1005798.webp"]],
  "Haustier-Outfits bei Cartaine (Cook's, Worker's, Fishing)":[["Feline/Canine Cook's Cloth Hat","cd_assets/dlc/item-1004874.webp"],["Feline/Canine Cook's Cloth Outfit","cd_assets/dlc/item-1004875.webp"],["Feline/Canine Worker's Cloth Hat","cd_assets/dlc/item-1005442.webp"],["Feline/Canine Worker's Cloth Outfit","cd_assets/dlc/item-1005443.webp"],["Feline/Canine Fishing Hat","cd_assets/dlc/item-1006524.webp"],["Feline/Canine Fishing Outfit","cd_assets/dlc/item-1006525.webp"]],
  "Haustier-Outfits bei Evander (Scholastone, Ludeon)":[["Feline/Canine Scholastone Honorary Scholar Cap","cd_assets/dlc/item-1004511.webp"],["Feline/Canine Scholastone Honorary Scholar Outfit","cd_assets/dlc/item-1004512.webp"],["Feline/Canine Ludeon Plate Hat","cd_assets/dlc/item-1004876.webp"],["Feline/Canine Ludeon Plate Outfit","cd_assets/dlc/item-1004877.webp"]],
  "Feline und Canine Charter's Diving Helm und Suit":[["Feline Charter's Diving Helm","cd_assets/dlc/item-1005359.webp"],["Feline Charter's Diving Suit","cd_assets/dlc/item-1005360.webp"],["Canine Charter's Diving Helm","cd_assets/dlc/item-1005361.webp"],["Canine Charter's Diving Suit","cd_assets/dlc/item-1005362.webp"]]
};
// 05.11.2026: vier weitere Steckbriefe (The Sea's Vengeance, The Death Blossom, The Sea Claw, The Drunken Catfish), Textur cd_t0000_boardpaper_0387/0388/0390/0391 (dlc_01, schiffe-roh-png), gleiche Aufbereitung (512 px, WebP).
// 02.11.2026 b: Steckbriefe („Pirate Ship Alert“) der Piratenschiffe, Schlüssel = Schritt in DLC_QUESTS. Weg: knowledgeinfo.dlc_01
// Knowledge_WantedPaper_PirateShip_00xx und missioninfo.dlc_01 Mission_Ocean_Wanted_Normal_Monster_ship_xx -> dasselbe Icon
// ItemIcon_Prefab_CD_T0000_BoardPaper_03xx; flache Plakat-Textur, auf 512 px verkleinert. Zeigt Seekarte, Route und Wappen, kein Schiffsbild.
const DLC_QUEST_IMGS={
  "Pirate Ship: The Siren's Cry":"cd_assets/dlc/pirate-sirens-cry.webp",
  "Pirate Ship: The Black Bloom":"cd_assets/dlc/pirate-black-bloom.webp",
  "Pirate Ship: The Crimson Shield":"cd_assets/dlc/pirate-crimson-shield.webp",
  "Pirate Ship: The Vengeance":"cd_assets/dlc/pirate-vengeance.webp",
  "Pirate Ship: Faunus":"cd_assets/dlc/pirate-faunus.webp",
  "Pirate Ship: The Grim Wind":"cd_assets/dlc/pirate-grim-wind.webp",
  "Pirate Ship: The Scarlet Widow":"cd_assets/dlc/pirate-scarlet-widow.webp",
  "Pirate Ship: The Bloodied Stake":"cd_assets/dlc/pirate-bloodied-stake.webp",
  "Pirate Ship: The Devils' Plunder":"cd_assets/dlc/pirate-devils-plunder.webp",
  "Pirate Ship: The Black Curved Blade":"cd_assets/dlc/pirate-black-curved-blade.webp",
  "Pirate Ship: The Sea's Vengeance":"cd_assets/dlc/pirate-sea-vengeance.webp",
  "Pirate Ship: The Death Blossom":"cd_assets/dlc/pirate-death-blossom.webp",
  "Pirate Ship: The Sea Claw":"cd_assets/dlc/pirate-sea-claw.webp",
  "Pirate Ship: The Drunken Catfish":"cd_assets/dlc/pirate-drunken-catfish.webp"
};

// 01.11.2026: Bilder der DLC-Bosse aus den Spieldateien (Wissens- und Questbilder, 512 px). Matthias und Goyen nehmen
// das Bild aus BOSS_IMGS (Feld w). 02.11.2026: Dancing Catfish Crusher, Geago, Scrap Metal Queen und Seeschlangen über die
// Wissenseinträge in knowledgeinfo.dlc_01 ergänzt (die Seeschlange ist im Spiel ein Tier, Animal_SeaKrait, kein Boss-Datensatz).
// Harkan: Datei boss_landspider_scrapqueen_goblin (Pilot der Scrap Metal Queen), Zuordnung über den Dateinamen.
const DLC_BOSS_IMGS={
  "Knight of Void":"cd_assets/dlc/boss-knight-of-void.webp",
  "Satyros":"cd_assets/dlc/boss-satyros.webp",
  "Leviakan":"cd_assets/dlc/boss-leviakan.webp",
  "Reggis the Isleguard":"cd_assets/dlc/boss-reggis.webp",
  "Rohan Cooper":"cd_assets/dlc/boss-rohan-cooper.webp",
  "T'rukan":"cd_assets/dlc/boss-trukan.webp",
  "Kharzek, Archon of Antumbra":"cd_assets/dlc/boss-kharzek.webp",
  "Iron Tyrant Harkan":"cd_assets/dlc/boss-harkan.webp",
  "The Dancing Catfish Crusher":"cd_assets/dlc/boss-catfish-crusher.webp",
  "Geago the Flamecrazed":"cd_assets/dlc/boss-geago.webp",
  "Scrap Metal Queen Stoneback Crab":"cd_assets/dlc/boss-scrap-metal-queen.webp",
  "Sea serpents (Seeschlangen)":"cd_assets/dlc/boss-sea-serpent.webp"
};
