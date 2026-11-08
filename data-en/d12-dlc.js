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

const DLC_META = {
  name: "Charting the Unknown",
  full: "Crimson Desert Enhanced: Charting the Unknown",
  release: "29.10.2026, 22:00 UTC (23:00 CET in Germany)",
  patch: "2.04.00",
  hotfixes: "Hotfix for 2.04.00 and 2.04.02 to 2.04.05 (bug fixes, among others for Development, diving, romance, and facilities; 2.04.04 and 2.04.05 on 01.11.2026)",
  price: "€24.99 in the Steam store (Pearl Abyss does not state a price itself)",
  platforms: "Steam (Windows and macOS), PlayStation 5, Xbox Series X|S, Epic Games Store; per Pearl Abyss also on the Mac App Store, but game update 2.04.00 is still in preparation there",
  checked: "02.11.2026",
  recheck: "01.11.2026",
  // Garten der Pruefungen: hoechstens so viele spielbare Charaktere je Lauf (offiziell, Patch-Notes 2.04.00)
  gardenChars: 3
};

// Zugang Schritt fuer Schritt. d = belegt, u = Zusatz mit eigener Quellenlage.
const DLC_ACCESS = [
  {t: "Buy the DLC and update the game", d: "The DLC is bought and downloaded via the \"Buy DLC\" menu on the title screen. Update the game to the latest version first (Patch 2.04.00). Steam requires the base game Crimson Desert Enhanced."},
  {t: "Ocean and ships", d: "The ocean quest \"A Wider World\" starts after the main quest \"Howling Hill\" and sufficient expansion of the Greymanes' Greymane Camp. Per guides, this specifically means: complete the questline \"Gathered Will\" including the later \"Expanding the Camp\" (not the earlier quest of the same name in \"Embers of Return\")."},
  {t: "Tauchen", d: "Diving has no special requirements, also on the coast and in inland lakes.", u: {v: "Game8 requires Chapter 3, camp expansion, and the ship; this only applies to the deep diving spots in the ocean.", c: "unb", q: "Game8"}},
  {t: "New stories for Kliff, Oongka and Damiane", d: "One separate questline each after the main quest \"Journey's End\", found in the Adventure Journal."},
  {t: "Garden of Trials and Dragonfall Castle", d: "Both after the main quest \"End of the Journey\"; for the castle, also liberate the outpost."},
  {t: "Free building", d: "After finishing the camp at Howling Hill and the Greymanes faction quest \"Luke's Request\" in \"Grounds of Sunrise\". Menu: Decorate, House Layout, Free Building."},
  {t: "Manage facilities", d: "Liberate the region, complete its faction quest, camp built. Then a purple lease notification appears; leasing is done via map, \"Facility\" tab, Lease."}
];
const DLC_WARN = [
  {t: "Kliff only", d: "Greymanes faction quests cannot be reliably continued with Damiane or Oongka (officially known bug). Therefore play the DLC questline \"A Wider World\" as Kliff."},
  {t: "Save files", d: "Save files from an environment with the DLC can be neither loaded without the DLC nor used via Cross-Save."}
];

// C1 Schiffe. stats = Health / Inventar / Tempo / Beschleunigung / Handling.
const DLC_SHIPS = [
  {name: "Humble Rowboat", price: ["2.000 Camp Funds in Vellua", {v: "6,000 in Stoneward Harbor, 8,000 in Delesyia, 10,000 in Demeniss Port", c: "unb", q: "th.gl"}], vendor: "Ship managers in Vellua, Demeniss Port, Delesyia and Stoneward Harbor", obtain: ["Purchase from the ship manager", {v: "In the game data, the boat is only called \"Rowboat\".", c: "unb", q: "th.gl"}], stats: {v: "100 / 6 / 1 / 1 / 1", c: "unb", q: "Power Up Gaming"}},
  {name: "Small Greymane Ship", price: "no purchase price", vendor: {v: "no vendor", c: "nb"}, obtain: "Self-built: dispatch \"Small Shipbuilding\" in Vellua, quest \"A Call from Beyond the Horizon\"", stats: {v: "5.100 / 14 / 3 / 1 / 1", c: "unb", q: "Power Up Gaming; in the source table a value is missing in this row, the column assignment is uncertain"}},
  {name: "Small Hernandian Ship", price: "40.000 Camp Funds", vendor: "Hopkins, ship manager in Vellua (Grace Estate)", obtain: "Purchase from the ship manager", stats: {v: "5.000 / 14 / 1 / 1 / 1", c: "unb", q: "Power Up Gaming"}},
  {name: "Medium Hernandian Ship", price: "1.200.000 Camp Funds", vendor: "Hopkins, ship manager in Vellua (Grace Estate)", obtain: "Purchase from the ship manager", stats: {v: "7.500 / 22 / 2 / 1 / 1", c: "unb", q: "Power Up Gaming"}},
  {name: "Large Hernandian Ship", price: "6.000.000 Camp Funds", vendor: "Hopkins, ship manager in Vellua (Grace Estate)", obtain: "Purchase from the ship manager", stats: [{v: "10.000 / 36 / 2 / 2 / 1", c: "unb", q: "Power Up Gaming"}, {v: "per GameRant the best ship in all stats and in crew slots", c: "unb", q: "GameRant"}]},
  {name: "Small Demenissian Ship", c: "unb", q: "th.gl", price: "40.000 Camp Funds", vendor: "Ship manager in Demeniss Port", obtain: "Purchase from the ship manager", stats: {v: "nicht belegt", c: "nb"}},
  {name: "Medium Demenissian Ship", c: "unb", q: "th.gl", price: "1.200.000 Camp Funds", vendor: "Ship manager in Demeniss Port", obtain: "Purchase from the ship manager", stats: {v: "nicht belegt", c: "nb"}},
  {name: "Large Demenissian Ship", c: "unb", q: "th.gl", price: "6.000.000 Camp Funds", vendor: "Ship manager in Demeniss Port", obtain: "Purchase from the ship manager", stats: {v: "nicht belegt", c: "nb"}},
  {name: "Small Delesyian Ship", price: {v: "40.000 Camp Funds", c: "unb", q: "th.gl"}, vendor: "Ship manager in Stoneward Harbor (south of Dewhaven)", obtain: "Purchase from the ship manager", stats: {v: "nicht belegt", c: "nb"}, c: "unb", q: "only per th.gl"},
  {name: "Medium Delesyian Ship", c: "unb", q: "th.gl", price: "1.200.000 Camp Funds", vendor: "Ship manager in Delesyia", obtain: "Purchase from the ship manager", stats: {v: "nicht belegt", c: "nb"}},
  {name: "Large Delesyian Ship", c: "unb", q: "th.gl", price: "6.000.000 Camp Funds", vendor: "Ship manager in Delesyia", obtain: "Purchase from the ship manager", stats: {v: "nicht belegt", c: "nb"}},
  // 02.11.2026: sieben Schiffe nur aus den Spieldaten (Riding_*-Datensätze in characterinfo.dlc_01), ohne Händler; Erwerb nicht belegt.
  {name: "Medium Greymane Ship", c: "unb", q: "Spieldaten", price: {v: "nicht belegt", c: "nb"}, vendor: {v: "nicht belegt", c: "nb"}, obtain: {v: "nicht belegt", c: "nb"}, stats: {v: "nicht belegt", c: "nb"}},
  {name: "Large Greymane Ship", c: "unb", q: "Spieldaten", price: {v: "nicht belegt", c: "nb"}, vendor: {v: "nicht belegt", c: "nb"}, obtain: {v: "nicht belegt", c: "nb"}, stats: {v: "nicht belegt", c: "nb"}},
  {name: "Phantom Ship", c: "unb", q: "Spieldaten", price: {v: "nicht belegt", c: "nb"}, vendor: {v: "nicht belegt", c: "nb"}, obtain: {v: "nicht belegt", c: "nb"}, stats: {v: "nicht belegt", c: "nb"}},
  {name: "Assault Ship of the East", c: "unb", q: "Spieldaten", price: {v: "nicht belegt", c: "nb"}, vendor: {v: "nicht belegt", c: "nb"}, obtain: {v: "nicht belegt", c: "nb"}, stats: {v: "nicht belegt", c: "nb"}},
  {name: "Flagship of the East", c: "unb", q: "Spieldaten", price: {v: "nicht belegt", c: "nb"}, vendor: {v: "nicht belegt", c: "nb"}, obtain: {v: "nicht belegt", c: "nb"}, stats: {v: "nicht belegt", c: "nb"}},
  {name: "The Drunken Catfish", c: "unb", q: "Spieldaten", price: {v: "nicht belegt", c: "nb"}, vendor: {v: "nicht belegt", c: "nb"}, obtain: {v: "nicht belegt", c: "nb"}, stats: {v: "nicht belegt", c: "nb"}},
  {name: "Large Delesyian Naval Ship", c: "unb", q: "Spieldaten", price: {v: "nicht belegt", c: "nb"}, vendor: {v: "nicht belegt", c: "nb"}, obtain: {v: "nicht belegt", c: "nb"}, stats: {v: "nicht belegt", c: "nb"}}
];
const DLC_SHIP_NOTES = [
  "Ships can only be bought after your own Small Greymane Ship. Each port sells the ships of its region: Hernandian ships in Vellua, Demenissian ships in Demeniss Port, Delesyian ships in Delesyia, and the small one in Stoneward Harbor.",
  {v: "The last seven ship cards (Medium and Large Greymane Ship, Phantom Ship, Assault Ship of the East, Flagship of the East, The Drunken Catfish, and the navy's Large Delesyian Naval Ship) appear only in the game data, with no vendor. How to obtain them is not confirmed.", c: "unb", q: "th.gl, Spieldaten"},
  {v: "Stats of the Demenissian and Delesyian ships and crew slots per ship", c: "nb"}
];
// C2 Haendler, Waehrung, Folgequest
const DLC_SHIP_FACTS = [
  ["What are ships?", "A new means of transport. A sailing ship is built yourself via the shipbuilding dispatch or bought from ship managers; ship equipment is available from the ship managers in Demeniss and Delesyia."],
  ["Currency", "Ships cost Camp Funds, not Silver or Copper."],
  ["Vellua", "Hopkins at Grace Estate sells and repairs ships and retrieves lost ships."],
  ["Demeniss and Delesyia", ["Ship manager in the Port of Demeniss and the Port of Delesyia, plus a vendor for ship equipment (Ship Outfitter) at each; in Demeniss Port this is Juan.", {v: "The outfitter in Port Delesyia is called Joaquin.", c: "unb", q: "Game8"}]],
  ["Stoneward Harbor", "South of Dewhaven (Delesyia): another ship manager with the Small Delesyian Ship and the Rowboat."],
  ["When to buy?", ["Only after your own Small Greymane Ship.", {v: "The vendors sell once the dispatch for Small Shipbuilding in Vellua is completed in \"A Wider World\" (th.gl); Game8 names the follow-up quest \"Where the Wind Blows\" for this.", c: "unb", q: "th.gl, Game8"}]],
  ["Naval combat", "Cannons only fire with a Gunner on board; the ship has its own health bar."],
  ["Sea trade", ["With the sailing ship, you can engage in sea trade with new trade goods.", {v: "On Xamaca Island, Satyros Island, and Samora Island, one Island Trading Post each sells packaged island goods for Camp Funds (table below).", c: "unb", q: "th.gl"}, {v: "Where and at what price to sell the goods", c: "nb"}]],
  ["Wagon workshop", "Harbor areas now have a wagon workshop."]
];
// C3 Besatzung
const DLC_CREW = [
  {role: "First Mate", d: "Takes the helm if it is unoccupied in combat."},
  {role: "Rigger", d: "Sets the sails when you change speed."},
  {role: "Lookout", d: "Marks reefs and fish schools on the map."},
  {role: "Carpenter", d: "Repairs the ship; more Carpenters repair faster."},
  {role: "Gunner", d: "Required to fire the cannons; each additional Gunner operates one more cannon."},
  {role: "Deckhand", d: "Fishes while the ship is stationary; required for development missions on islands."}
];
const DLC_CREW_NOTES = ["The crew can only be changed in port. Only the fact that a role is filled counts, not who fills it."];
// C4 Schiffsbau per Entsendung
const DLC_SHIPBUILD = [
  ["Small Shipbuilding", "The dispatch yields the Small Greymane Ship. A companion with Engineering is required."],
  ["Starting location", ["Vellua (Game8; the game data calls the dispatch \"small shipbuilding mission in Vellua\").", {v: "Output Lag names Pailune instead.", c: "unb", q: "Output Lag"}]],
  ["Cost and duration", {v: "Four sources give four different values; therefore no numbers are listed here.", c: "nb"}],
  ["Large Shipbuilding", {v: "2 days 10 hrs; 500,000 Camp Funds, 12,000 Camp Wood, 12,000 Camp Stone, 25,000 Camp Provisions; 20 companions (1 with Engineering); Shiny Ore x100, Malachite x50, Hydrothermal Mineral Deposit x45, Manganese x20. The source does not say which ship is produced.", c: "unb", q: "Game8"}],
  ["Build or buy", {v: "Building it yourself costs fewer Camp Funds, but requires more materials and time.", c: "unb", q: "Output Lag"}],
  ["Shipyard gear", {v: "All purchasable ships and the Greymane ships come from the shipyard with the Steel Naval Cannon and a sail of their own type (e.g. Small Hernandian Sail). The Phantom Ship sails with Gloom Dead Naval Cannon, Gloom Dead Prow Cannon and Large Wraithdrift Sail, the two ships of the east with the Dragon Naval Cannon.", c: "unb", q: "th.gl"}]
];

// D Schiffsteile. Kaufpreise doppelt belegt: Game8 in Silver, th.gl in Copper (1 Silver = 100 Copper). Boni nur laut Game8.
const DLC_SHIP_PARTS = [
  {name: "Bright Iron Prow Cannon", type: "Front Cannon", size: "Large", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "30 Silver (3.000 Copper)", bonus: {v: "none given", c: "unb", q: "Game8"}},
  {name: "Captain's Bow Cannon", type: "Front Cannon", size: "Large", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "240 Silver (24.000 Copper)", bonus: {v: "none given", c: "unb", q: "Game8"}},
  {name: "Iron Naval Cannon", type: "Side Cannon", size: "Large", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "30 Silver (3.000 Copper)", bonus: {v: "none given", c: "unb", q: "Game8"}},
  {name: "Gilded Naval Cannon", type: "Side Cannon", size: "Large", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "240 Silver (24.000 Copper)", bonus: {v: "none given", c: "unb", q: "Game8"}},
  {name: "Small Tideblessed Sail", type: "Sail", size: "Small", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "70 Silver (7.000 Copper)", bonus: {v: "Health +100, Speed +1", c: "unb", q: "Game8"}},
  {name: "Medium Tideblessed Sail", type: "Sail", size: "Medium", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "140 Silver (14.000 Copper)", bonus: {v: "Health +100, Speed +1", c: "unb", q: "Game8"}},
  {name: "Large Tideblessed Sail", type: "Sail", size: "Large", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "175 Silver (17.500 Copper)", bonus: {v: "Health +100, Speed +1", c: "unb", q: "Game8"}},
  {name: "Small Demenissian Sail", type: "Sail", size: "Small", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "110 Silver (11.000 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Medium Demenissian Sail", type: "Sail", size: "Medium", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "220 Silver (22.000 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Large Demenissian Sail", type: "Sail", size: "Large", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "275 Silver (27.500 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Small Delesyian Sail", type: "Sail", size: "Small", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "110 Silver (11.000 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Medium Delesyian Sail", type: "Sail", size: "Medium", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "220 Silver (22.000 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Large Delesyian Sail", type: "Sail", size: "Large", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "275 Silver (27.500 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Small Tidesworn Sail", type: "Sail", size: "Small", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "110 Silver (11.000 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Medium Tidesworn Sail", type: "Sail", size: "Medium", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "220 Silver (22.000 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Large Tidesworn Sail", type: "Sail", size: "Large", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "275 Silver (27.500 Copper)", bonus: {v: "Health +100, Speed +2", c: "unb", q: "Game8"}},
  {name: "Giant Golden Compass Sail", type: "Sail", size: "Special", vendor: "craftable only: manual from the chest behind the waterfall in Castaway's Shelter (Ocula Island), then at a workbench", price: "Materials: Natural Pearl x1, Shiny Ore x30, \"Giant Hydrothermal Salam\" (spelled this way, amount missing), Flawless Timber x200, Fleece x90", bonus: "Health +200, Speed +2", c: "unb", q: "Game8; size \"Special\" refers to the ship type \"Special Ship\", relation unclear"},
  {name: "Medium Gentle Wave Figurehead", type: "Figurehead", size: "Medium", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "125 Silver (12.500 Copper)", bonus: {v: "Health +400", c: "unb", q: "Game8"}},
  {name: "Large Gentle Wave Figurehead", type: "Figurehead", size: "Large", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "156 Silver (15.600 Copper)", bonus: {v: "Health +400", c: "unb", q: "Game8"}},
  {name: "Medium Gentle Wave Stern", type: "Stern", size: "Medium", vendor: ["Ship Outfitter, Port Delesyia", {v: "Joaquin", c: "unb", q: "Game8"}], price: "140 Silver (14.000 Copper)", bonus: {v: "Health +100, Handling +1", c: "unb", q: "Game8"}},
  {name: "Large Gentle Wave Stern", type: "Stern", size: "Large", vendor: "Juan, Ship Outfitter in Demeniss Port", price: "175 Silver (17.500 Copper)", bonus: {v: "Health +100, Handling +1", c: "unb", q: "Game8"}},
  {name: "Large Fair Wind Figurehead", type: "Figurehead", size: "Large", vendor: "both Ship Outfitters (Demeniss Port and Port Delesyia)", price: "250 Silver (25.000 Copper)", bonus: {v: "nicht belegt", c: "nb"}, c: "unb", q: "th.gl"},
  {name: "Large Fair Wind Stern", type: "Stern", size: "Large", vendor: "both Ship Outfitters (Demeniss Port and Port Delesyia)", price: "275 Silver (27.500 Copper)", bonus: {v: "nicht belegt", c: "nb"}, c: "unb", q: "th.gl"},
  {name: "Long-Horned Fish Figurehead", type: "Figurehead", size: {v: "nicht belegt", c: "nb"}, vendor: "Blueprint from Rafi (Relic Exchange, Port Delesyia) at trust 100, then craft", price: "50 Ancient Relics (blueprint)", bonus: {v: "nicht belegt", c: "nb"}, c: "unb", q: "th.gl"},
  {name: "Long-Horned Fish Stern", type: "Stern", size: {v: "nicht belegt", c: "nb"}, vendor: "Blueprint from Rafi (Relic Exchange, Port Delesyia) at trust 100, then craft", price: "50 Ancient Relics (blueprint)", bonus: {v: "nicht belegt", c: "nb"}, c: "unb", q: "th.gl"},
  {name: "Large Tidewish Sail", type: "Sail", size: "Large", vendor: "Blueprint from Rafi (Relic Exchange, Port Delesyia), then craft", price: "12 Ancient Relics (blueprint)", bonus: {v: "nicht belegt", c: "nb"}, c: "unb", q: "th.gl"},
  {name: "Chain-Breaking Wolf Figurehead", type: "Figurehead", size: {v: "nicht belegt", c: "nb"}, vendor: "Blueprint in a chest in the cave behind a waterfall on the south side of Samora Island (entrance via dash attack), then craft", price: {v: "nicht belegt", c: "nb"}, bonus: "Ship Health +1,000", c: "unb", q: "Mobalytics"},
  {name: "Medium Fair Wind Figurehead", type: "Figurehead", size: "Medium", vendor: "Twitch drop week 2 (DLC only)", price: "Twitch drop", bonus: {v: "nicht belegt", c: "nb"}},
  {name: "Medium Fair Wind Stern", type: "Stern", size: "Medium", vendor: "Twitch drop week 2 (DLC only)", price: "Twitch drop", bonus: {v: "nicht belegt", c: "nb"}},
  {name: "Medium Fair Wind Sail", type: "Sail", size: "Medium", vendor: "Twitch drop week 2 (DLC only)", price: "Twitch drop", bonus: {v: "nicht belegt", c: "nb"}}
];
const DLC_PART_NOTES = [
  "It is officially confirmed that ship equipment is sold by the ship managers in Demeniss and Delesyia. A ship is required before parts can be equipped. Game8 gives the purchase prices in Silver and the game data database th.gl in Copper, and they match (1 Silver = 100 Copper).",
  {v: "Only Game8 lists the bonuses of the purchasable parts (page version 31.10.2026).", c: "unb", q: "Game8"},
  {v: "Relic Vendor Rafi in Port Delesyia sells blueprints for ship parts (Long-Horned Fish Figurehead and Stern, Large Tidewish Sail).", c: "unb", q: "th.gl"},
  "The Fair Wind parts in size Medium are Twitch drops; the Large versions of the figurehead and stern are sold by the outfitters."
];

// E Inseln. Namen aus der Regionsliste der MapGenie-Karte und den Spieldaten (th.gl); eine zweite Quelle hebt
// den Namen auf belegt. 17 Inseln = alle Inseln der DLC-Regionsdatei region.dlc_01.paloc. Red Hangs Island steht in der
// Hauptspiel-Datei region.paloc und ist deshalb nur ein Hinweis in DLC_ISLAND_FACTS (Lücken-Audit 03.11.2026).
// Winding Island bewusst NICHT als Insel: nur aus einem Questnamen bekannt. Slugs nicht aendern
// (Abhakliste cd_r2_dlc_inseln haengt daran).
const DLC_ISLANDS = [
  {name: "Auronui Island", where: "Southeast of Vellua", unlock: "First undeveloped island of the \"A Wider World\" series; development mission \"Footsteps in Unfamiliar Lands\" at the anchorage", info: ["Relic Vendor Reyard (archaeologist, returns here after every expedition).", "Cave with the Forgotten Treasure Map (quest \"Secret of the Winding Island\").", {v: "Extensive coral reefs.", c: "unb", q: "th.gl"}]},
  {name: "Samora Island", info: ["Relic Vendor Cartaine with occupation and pet outfits.", "Location of the Naval Officer's Hat; waterfall caves.", "Pirate ship \"The Siren's Cry\" (quest \"Outlaws of the Ocean\").", {v: "Island Trading Post (Harris); the surrounding waters are full of pirates. Ocean Ruins of the challenge \"Ocean Ruins\".", c: "unb", q: "th.gl"}]},
  {name: "Satyros Island", where: {v: "Per Mobalytics, the southern of two closely neighboring islands in the far southwest, with a village at the waterfall.", c: "unb", q: "Mobalytics"}, info: ["Relic Vendor with Abyss Gear blueprints and pet clothing.", {v: "Island boss Satyros, chief of the Satyrs (quest \"Isolated Island Chief\"), with the Satyros Spear as loot. The Relic Vendor is Evander; also an Island Trading Post (Killiian) and Ocean Ruins.", c: "unb", q: "th.gl"}]},
  {name: "Ocula Island", where: "In the southeastern ocean", info: [{v: "Castaway's Shelter with the manual for the Giant Golden Compass Sail; location of the Spiral Spear.", c: "unb", q: "Game8, Mobalytics (one detail each)"}]},
  {name: "Cloven Hoof Isle", where: {v: "East of Delesyia, two landmasses", c: "unb", q: "Mobalytics"}, info: [{v: "Stairs up to the rock peaks, whose origin nobody knows.", c: "unb", q: "th.gl"}, {v: "Buried chest with the Guardian's Horn.", c: "unb", q: "Mobalytics"}]},
  {name: "Navra Island", c: "unb", q: "Mobalytics versus MapGenie", info: ["The MapGenie map spells it \"Navrah Island\".", "East coast: buried chest with the Silverwave Longsword."]},
  {name: "Razanui Island", info: [{v: "Abandoned island of the island boss Reggis the Isleguard, a man-eating giant imp (quest \"Predator of the Abandoned Island\"); Ocean Ruins.", c: "unb", q: "th.gl"}]},
  {name: "Bergel Island", info: [{v: "Cave of Sorrow with the boss Rohan Cooper (quest of the same name); Ocean Ruins.", c: "unb", q: "th.gl"}]},
  {name: "Iliya Island", info: [{v: "Two Ocean Ruins (at the rocky hill and at the cliff).", c: "unb", q: "th.gl"}]},
  {name: "Phragma Island", info: [{v: "Ocean Ruins.", c: "unb", q: "th.gl"}]},
  {name: "Carcano Island", info: [{v: "Ocean Ruins.", c: "unb", q: "th.gl"}]},
  {name: "Nirakan Island", info: [{v: "Ocean Ruins.", c: "unb", q: "th.gl"}]},
  {name: "Xamaca Island", info: [{v: "Remote island far from the mainland with an Island Trading Post (Ludic).", c: "unb", q: "th.gl"}]},
  {name: "Drangar Island", c: "unb", q: "MapGenie", info: ["So far only confirmed as a name on the map."]},
  {name: "Estra Island", c: "unb", q: "MapGenie", info: ["So far only confirmed as a name on the map."]},
  {name: "Saeon Island", c: "unb", q: "MapGenie", info: ["So far only confirmed as a name on the map."]},
  {name: "Spagnola Island", c: "unb", q: "MapGenie", info: ["So far only confirmed as a name on the map."]}
];
const DLC_ISLAND_FACTS = [
  ["Pywel's Great Ocean", ["New sea region in the south and southeast (Great Ocean of Pywel) with the sub-areas East Sea of Pywel and South Sea of Pywel.", "Officially there are \"several yet undeveloped islands\" with development missions; Pearl Abyss does not give a number."]],
  ["Number of islands", "17 new islands: that is how many the DLC region file of the game data lists, and Game8 also gives 17 (not to be confused with the 17 new residences). The MapGenie map additionally counts Red Hangs Island, which belongs to the base game according to the game data."],
  ["Red Hangs Island (base game)", ["Not a DLC island, but located in the Shark area near the coast of Delesyia.", {v: "In the South Sea of Pywel; the Sharks stay near the hydrothermal vents, good for taming a Shark.", c: "unb", q: "Sportskeeda"}, {v: "Location of the Wailing Sea Greathammer.", c: "unb", q: "Mobalytics"}]],
  ["Erschließung", "Liberate the island, then send the Greymanes there via dispatch; the island then appears in the \"Facilities\" map tab."],
  ["Development in detail", {v: "3 Deckhands on board, ship within the facility's range, Auronui takes 12 hrs; the mission can only be completed on the island or the ship, otherwise it gets stuck at 100%.", c: "unb", q: "Output Lag"}],
  ["Hotfixes", "\"Footsteps in Unfamiliar Lands\" can be started from the starting location since the hotfix to 2.04.00; since 2.04.02 the exploration notification starts missions directly from the menu."],
  ["Pirate islands", ["Islands near Delesyia held by pirates can be liberated and claimed as a base.", {v: "This includes the questline \"Remote Islands\": liberate an island village overrun by pirates and bring the residents to safety.", c: "unb", q: "th.gl"}]],
  ["Abyss Nexus and Cressets", ["The ocean also has Abyss Nexus for fast travel and Abyss puzzles.", {v: "At least one Abyss Nexus on each island, plus Abyss Cressets.", c: "unb", q: "Game8"}]],
  ["Ocean Ruins", {v: "Challenge \"Ocean Ruins\" (Ties of the Waves) with 9 ruins on Samora, Iliya (two), Razanui, Phragma, Bergel, Carcano, Satyros and Nirakan Island; each yields 2 to 3 Abyss Artifacts and Ancient Relics.", c: "unb", q: "th.gl"}],
  ["Treasure Maps", ["Officially \"numerous treasure maps\"; a shovel is needed for buried chests.", {v: "The Forgotten Treasure Maps are numbered (at least up to #39). They are available in quests, on the pirate ships of \"Outlaws of the Ocean\" and from Relic Vendors, partly only from trust 100.", c: "unb", q: "th.gl"}]],
  ["Ports", "Vellua (south of Hernand), Port of Demeniss, Port of Delesyia and Stoneward Harbor (south of Dewhaven)."],
  ["Underwater Areas", ["Great Trench, Great Rocky Reef and Rocky Reef, Sea Serpent Kelp Forest, hydrothermal vents, Great Coral Reef.", {v: "Other names on the map: Belcross Kelp Forest, Central Waters, Coral Reef, Coral Reef Colony, Coral Sea, Dead Coral Sea, Great Hydrothermal Vents, Sea of Silence (\"Silent Sea\" per Mobalytics), Seafloor Plain, Trench. Also Forgotten Ocean Ruins and Great Ocean's Scar Cave.", c: "unb", q: "MapGenie, Mobalytics"}]],
  ["Winding Island", {v: "Known only from the quest name \"Secret of the Winding Island\"; IGN places the quest on Auronui. There is no island of this name on the map, so it is not listed here as a separate island.", c: "unb", q: "IGN, MapGenie"}]
];

// F Tauchen
const DLC_DIVE = [
  ["Breath Gauge", "A breath gauge is new. Maximum breath capacity determines how long you can dive."],
  ["Increase Breath", "Refine the diving suit; new dishes briefly regenerate breath."],
  ["Charter's Helm and Suit", ["+120 maximum breath each (pre-order set \"Explorer's Diving Suit Set\").", {v: "As duration: 2 minutes each, 4 in total (Mobalytics, Sportskeeda) versus \"almost 5 minutes\" (GameRant); you use it up faster at depth.", c: "unb", q: "Sources contradict each other"}]],
  ["Diving suit without pre-order", ["Relic vendors sell finished pieces and blueprints: Sulivan in Demeniss Port sells the Marine Charter's Diving Set.", {v: "Sulivan sells the normal and the light version (Light) of helmet, suit, gloves and boots for 5 and 7 Ancient Relics respectively; Reyard on Auronui sells blueprints for Charter Assistant's Diving Helm and Suit (7 each).", c: "unb", q: "th.gl"}]],
  ["A.T.A.G.", ["New sea exploration gear lets the A.T.A.G. dive.", {v: "Name and recipe", c: "nb"}]],
  ["Breathing Apparatus", ["Explorer's Breathing Device as a blueprint from Reyard (Auronui), the stronger Propulsion Breathing Device from Sulivan (Demeniss Port); effect in the \"Other equipment\" table.", {v: "The blueprints cost 3 and 30 Ancient Relics respectively.", c: "unb", q: "th.gl"}]],
  ["Ancient Relics", "New currency from wrecks, chests, ocean bosses and island liberations; displayed at the top right like Silver. Not mentioned in the official notes."],
  ["Shattered Ancient Relic", {v: "2 pieces make 1 Ancient Relic at a forge.", c: "unb", q: "Game8"}],
  ["Relic-Händler", ["Five Relic Exchanges: Reyard (Auronui), Sulivan (Demeniss Port), Rafi (Port Delesyia), Cartaine (Samora), plus one on Satyros Island; inventory in the table below.", {v: "Unlocked after \"A Wider World\" and the liberation of Auronui, at the anchorage.", c: "unb", q: "Game8"}]],
  ["Underwater Detection", {v: "While sailing: white pulses, yellow for loot, blue circle at the location.", c: "unb", q: "Game8"}],
  ["Underwater World", "Ruins, treasure chests, creatures and wrecks underwater."],
  ["Air Bubbles", "Air Pockets in ruins and caves refill breath."],
  ["Hazards", ["Jellyfish, including electric and poisonous types. Diving too deep or past the boundary shows \"Cannot enter this region\" with a countdown.", {v: "When the countdown runs out, a Kraken pulls the character into the depths in a cutscene.", c: "unb", q: "TheGamer"}, {v: "Whirlpools.", c: "unb", q: "Output Lag"}]],
  ["Challenge \"Swimming\"", {v: "\"Into the Deep\" with 10 underwater objectives; each gives a Sealed Abyss Artifact and Ancient Relics.", c: "unb", q: "th.gl"}],
  ["Karte", "The map shows where vehicles and pets can be summoned (air, land, water)."],
  ["Hotfix 2.04.02", "Interactions while diving with lantern repaired."]
];

// G Reittiere
const DLC_MOUNTS = [
  {name: "Shark", de: "Hai", where: ["Common around the islands, e.g. at Red Hangs Island.", {v: "Also southeast off Delesyia.", c: "unb", q: "Sportskeeda"}], how: ["Stun with Force Palm, climb on, taming minigame as with the horse, then register. Bring the Harpoon Gun (from \"Where the Wind Blows\") and diving gear; feeding does not tame Sharks.", {v: "Only tire with the Harpoon Gun, do not kill; in the minigame follow the real tail fin, not the icon. If all Sharks are dead, travel away and come back.", c: "unb", q: "Sportskeeda"}]},
  {name: "Orca", de: "Orca", where: "Rarer than Sharks, in the same areas", how: ["Tame like the Shark (Force Palm)."]},
  {name: "Sea Turtle", de: "Meeresschildkröte", where: {v: "nicht belegt", c: "nb"}, how: ["Confirmed as a mount.", {v: "Taming method", c: "nb"}]},
  {name: "Sun Fish", de: "Mondfisch", where: {v: "nicht belegt", c: "nb"}, how: ["Confirmed as a mount.", {v: "Per Output Lag, it is fed instead of subdued; fittingly, Sulivan sells the document \"Sunfish Feed and Preferences\". Which feed is not confirmed.", c: "unb", q: "Output Lag, th.gl"}]},
  {name: "Electric Ray", de: "Zitterrochen", c: "unb", q: "Game8", where: {v: "nicht belegt", c: "nb"}, how: ["Mount and feed Fish Fillet until trust reaches 100."]},
  {name: "Golden Shark", de: "Goldener Hai (legendär)", where: [{v: "South of Dewhaven, east of the Sea Serpent Kelp Forest, approx. 220 m deep.", c: "unb", q: "GameRant"}], how: ["Legendary sea creature in the deep waters of the ocean.", {v: "Axiom Force on the head, then riding minigame.", c: "unb", q: "GameRant"}]}
];
const DLC_MOUNT_FACTS = [
  ["Official", "Various underwater animals: subdue or feed depending on species to gain trust, then register as a mount. No official list exists."],
  ["Ships and small boats", "Also count as vehicles (bought with Camp Funds, see Ships)."],
  ["Map Fog", "How far the map fog clears now depends on the vehicle."],
  ["Shark in action", {v: "Sharks swim very fast underwater, bite other fish, and the catch can be collected directly from their back.", c: "unb", q: "Sportskeeda"}],
  ["Twitch Drops Week 1", "Pet Parrot (180 min watch time) and Braised Meat x10 (60 min); Parrot Pirate Hat and Pirate Lantern are in the \"Other Gear\" table."],
  ["Reittier-Ausrüstung", "Gear for vehicles and pets (e.g. the Bear Dverkhan Armor) is in the \"New DLC Gear\" section."]
];

// H Quests. subs = Unterquests in Reihenfolge laut Game8. steps = dieselben Schritte mit Belohnung; Belohnungen je Schritt
// nennen Game8 und die Spieldaten-Datenbank th.gl (th.gl fuehrt nur Schritte mit Belohnung). Schritt ohne c = in beiden.
const DLC_QUESTS = [
  {name: "Beyond the Margins", who: "Kliff", start: "Tavern in Pailune City", req: "Main quest \"End of the Journey\"", subs: {v: "A Moment's Respite; Familiar Faces; Teachings to Light the Way; Where Rumors Gather; Witches of the East; Beyond the Sandstorm; The Buried Neighbors; The Lost Child; The Missing Calf; Village in Darkness; Distorted Light; Veil of Darkness; Path of the Mapmaker", c: "unb", q: "Game8"}, steps: [
    {name: "A Moment's Respite", c: "unb", q: "Game8"},
    {name: "Familiar Faces", d: {v: "Fight against Matthias on the stairs of Pailune Castle.", c: "unb", q: "Game8"}, reward: "Greymane Apprentice Combat Armor"},
    {name: "Teachings to Light the Way", d: {v: "Fight against T'rukan in the arena in Serpent Marsh.", c: "unb", q: "Game8"}, reward: "Ascended Incarnate (Abyss Gear)"},
    {name: "Where Rumors Gather", c: "unb", q: "Game8"},
    {name: "Witches of the East", reward: "Glowing Seed x100"},
    {name: "Beyond the Sandstorm", c: "unb", q: "Game8"},
    {name: "The Buried Neighbors", reward: {v: "Maddin Survey Records, Lukumiya Survey Records", c: "unb", q: "th.gl"}},
    {name: "The Lost Child", reward: {v: "Faraj Survey Records", c: "unb", q: "th.gl"}},
    {name: "The Missing Calf", reward: {v: "Hazran Survey Records", c: "unb", q: "th.gl"}},
    {name: "Village in Darkness", reward: {v: "Yasmin Survey Records", c: "unb", q: "th.gl"}},
    {name: "Distorted Light", reward: {v: "Remnants of Paradise Survey Records", c: "unb", q: "th.gl"}},
    {name: "Veil of Darkness", d: {v: "Fight against Kharzek in Silent Burial Ground west of the sandstorm area.", c: "unb", q: "Game8"}, reward: ["Revelation's End (Abyss Gear), Abyss Artifact", {v: "plus Silent Burial Ground Survey Records", c: "unb", q: "th.gl"}]},
    {name: "Path of the Mapmaker", c: "unb", q: "Game8"}
  ], rewards: ["Greymane Apprentice Combat Armor, Ascended Incarnate, Glowing Seed x100, Revelation's End, Abyss Artifact, plus Survey Records of the locations passed through", {v: "Matthias as a dispatchable companion.", c: "unb", q: "Game8"}]},
  {name: "From the Ashes", who: "Damiane", start: {v: "Countess Azerian at the east gate of Demeniss", c: "unb", q: "Game8"}, req: "Main quest \"End of the Journey\"", subs: {v: "Reclaimed and Remaining; Demeniss in Upheaval; Countess Azerian's Whereabouts; Judgement of Fire; Schemes; Wavering Sentiment; Chasing a Shadow; Secret Summons; Path of the Politician", c: "unb", q: "Game8 (spells it \"Upheaveal\")"}, steps: [
    {name: "Reclaimed and Remaining", c: "unb", q: "Game8"},
    {name: "Demeniss in Upheaval", c: "unb", q: "Game8 (spells it \"Upheaveal\")"},
    {name: "Countess Azerian's Whereabouts", c: "unb", q: "Game8"},
    {name: "Judgement of Fire", c: "unb", q: "Game8"},
    {name: "Schemes", reward: {v: "Secret Orders, Assembly Sabotage Plan (documents)", c: "unb", q: "th.gl"}},
    {name: "Wavering Sentiment", c: "unb", q: "Game8"},
    {name: "Chasing a Shadow", d: {v: "Fight against Geago the Flamecrazed in Scorchrock Castle.", c: "unb", q: "Game8"}, reward: "Ashen Blitz (Abyss Gear), Abyss Artifact"},
    {name: "Secret Summons", reward: ["Demenissian Council Set", {v: "individually: Robes, Cloak, Boots, Gloves, plus the document Edict of King Thorel", c: "unb", q: "th.gl"}]},
    {name: "Path of the Politician", c: "unb", q: "Game8"}
  ], rewards: "Ashen Blitz, Abyss Artifact, Demenissian Council Set", note: {v: "Whether the official quest \"Politiker\" (prerequisite for the Flame Knights' Castle) is \"Path of the Politician\" is open.", c: "nb"}},
  {name: "Forged Resolve", who: "Oongka", start: {v: "Workshop in Greymane Camp, Wynstan", c: "unb", q: "Game8"}, req: "Main quest \"End of the Journey\"", subs: {v: "A New Path; To Scholastone; Unfamiliar Workshop; Faltering Hands, Iron Will; Fractured Door; Fateful Encounter; The Scattered Pieces; Twisted Fate; Path of the Engineer; Unidentified Attack", c: "unb", q: "Game8"}, steps: [
    {name: "A New Path", c: "unb", q: "Game8"},
    {name: "To Scholastone", c: "unb", q: "Game8"},
    {name: "Unfamiliar Workshop", c: "unb", q: "Game8"},
    {name: "Faltering Hands, Iron Will", reward: {v: "Skyway Rocket Pack", c: "unb", q: "th.gl"}},
    {name: "Fractured Door", c: "unb", q: "Game8"},
    {name: "Fateful Encounter", reward: {v: "Enhanced Blaster Blueprint", c: "unb", q: "th.gl"}},
    {name: "The Scattered Pieces", reward: "Enhanced Fatum Blaster"},
    {name: "Twisted Fate", d: {v: "Fight against Goyen at the throne of Pailune Castle, two phases.", c: "unb", q: "Game8"}, reward: ["Storm's Echo", {v: "Game8 spells it \"Storm Echo\".", c: "unb", q: "Game8 vs. th.gl"}]},
    {name: "Path of the Engineer", c: "unb", q: "Game8"},
    {name: "Unidentified Attack", d: {v: "At Yann's abandoned wagon northeast of the Crimson Desert region: fight against the Scrap Metal Queen Stoneback Crab and then Iron Tyrant Harkan.", c: "unb", q: "Game8"}, reward: "Radiant Flash, Abyss Artifact"}
  ], rewards: "Enhanced Fatum Blaster, Storm's Echo, Radiant Flash, Abyss Artifact"},
  {name: "A Wider World", de: "Auf in eine größere Welt", who: "Greymanes, Ocean", start: "after \"Howling Hill\" and Camp expansion", subs: "A Call from Beyond the Horizon; Where the Wind Blows; A Beginning Beyond the Waves; Footsteps in Unfamiliar Lands; Secret of the Winding Island", steps: [
    {name: "A Call from Beyond the Horizon", d: "Dispatch \"Small Shipbuilding\" in Vellua, requires a companion with Engineering.", reward: "Small Greymane Ship"},
    {name: "Where the Wind Blows", reward: "Harpoon Gun"},
    {name: "A Beginning Beyond the Waves"},
    {name: "Footsteps in Unfamiliar Lands", d: "Development mission on Auronui Island; since the hotfix to 2.04.00 it can be started from the starting location."},
    {name: "Secret of the Winding Island", d: "Cave on Auronui Island.", reward: "Forgotten Treasure Map"},
    {name: "Signpost of the Great Ocean", reward: "5 Ancient Relics", c: "unb", q: "th.gl; position in the sequence not confirmed"}
  ], rewards: "Small Greymane Ship, Harpoon Gun, Forgotten Treasure Map, Ancient Relics"},
  {name: "Remote Islands", who: "Faction quest, Ocean", c: "unb", q: "th.gl", subs: {v: "nicht belegt", c: "nb"}, steps: [
    {name: "Inseldorf befreien", d: "Liberate an island village overrun by pirates and bring the frightened residents to safety."}
  ], rewards: "Abyss Artifact, 5 Ancient Relics, Trial by Fire"},
  {name: "Mistbound Sea", who: "Faction quest, Ocean", c: "unb", q: "th.gl", subs: {v: "nicht belegt", c: "nb"}, steps: [
    {name: "Die mechanische Seeschlange", d: "An ancient weapon has awakened in the depths: follow the metallic roar across the island and defeat Leviakan."}
  ], rewards: "Abyss Artifact, 20 Ancient Relics, Guardian's Gaze"},
  {name: "Isolated Island Chief", who: "Faction quest, Satyros Island", c: "unb", q: "th.gl", subs: {v: "nicht belegt", c: "nb"}, steps: [
    {name: "Häuptling der Satyrn", d: "On the island that turns away every stranger, defeat Chief Satyros, the strongest warrior of his tribe."}
  ], rewards: "Satyros Spear, 5 Ancient Relics, Abyss Artifact"},
  {name: "Predator of the Abandoned Island", who: "Faction quest, Razanui Island", c: "unb", q: "th.gl", subs: {v: "nicht belegt", c: "nb"}, steps: [
    {name: "Der Menschenfresser", d: "Defeat the man-eating monster Reggis the Isleguard."}
  ], rewards: "Abyss Artifact, 5 Ancient Relics, Unfurled Feathers"},
  {name: "Cave of Sorrow", who: "Faction quest, Bergel Island", c: "unb", q: "th.gl", subs: {v: "nicht belegt", c: "nb"}, steps: [
    {name: "Klagen in der Höhle", d: "Follow the wailing in the dark, damp cave and defeat Rohan Cooper."}
  ], rewards: "Naval Officer's Armor, Mirage Cascade, 5 Ancient Relics, Abyss Artifact, note from Rohan Cooper"},
  {name: "Vestiges of the Void", who: "Faction quest, Crimson Desert region", c: "unb", q: "th.gl (Questname)", subs: {v: "nicht belegt", c: "nb"}, steps: [
    {name: "Der Ritter der Leere", d: "Deep in the ruins (Buried Corridor), defeat the Knight of Void."}
  ], rewards: ["Longsword of Void, Abyss Artifact", {v: "The Void armor lies in a chest in the boss area.", c: "unb", q: "Mobalytics, GameRant"}]},
  {name: "Shield of Hernand", who: "Graumähnen", c: "unb", q: "Game8", subs: "Guardian of Peace; Cornerstone of Peace", rewards: "Dragonfall Castle (gift from Duke Celeste)"},
  {name: "Renewed Vitality", who: "Graumähnen", c: "unb", q: "Game8", subs: "The Stilled Saw; The Saw Turns Again", rewards: "Lease of the Timberham Sawmill"},
  {name: "Garden of Trials", de: "Garten der Prüfungen", who: "Graumähnen", subs: "At the Threshold of a New Ordeal", rewards: "Access to the Garden of Trials"},
  {name: "A Memory Beyond Ashes", who: "Faction Charting the Unknown", c: "unb", q: "Game8", subs: {v: "nicht belegt", c: "nb"}, rewards: "Unlocks the castle-building dispatch of the Flame Knights' Castle"},
  {name: "Outlaws of the Ocean", who: "Great Ocean, pirate ships", c: "unb", q: "Game8, th.gl", subs: "Pirate Ship: The Siren's Cry; Pirate Ship: The Black Bloom; Pirate Ship: The Crimson Shield; Pirate Ship: The Vengeance; Pirate Ship: Faunus; Pirate Ship: The Grim Wind; Pirate Ship: The Scarlet Widow; Pirate Ship: The Bloodied Stake; Pirate Ship: The Devils' Plunder; Pirate Ship: The Black Curved Blade", steps: [
    {name: "Pirate Ship: The Siren's Cry", d: "Near Samora Island.", c: "unb", q: "Game8"},
    {name: "Pirate Ship: The Black Bloom", reward: "Forgotten Treasure Map #1"},
    {name: "Pirate Ship: The Crimson Shield", reward: "Forgotten Treasure Map #2"},
    {name: "Pirate Ship: The Vengeance", reward: "Forgotten Treasure Map #3"},
    {name: "Pirate Ship: Faunus", reward: "Forgotten Treasure Map #4"},
    {name: "Pirate Ship: The Grim Wind", reward: "Forgotten Treasure Map #5"},
    {name: "Pirate Ship: The Scarlet Widow", reward: "Forgotten Treasure Map #39"},
    {name: "Pirate Ship: The Bloodied Stake", reward: "Forgotten Treasure Map #23"},
    {name: "Pirate Ship: The Devils' Plunder", reward: "Forgotten Treasure Map #24"},
    {name: "Pirate Ship: The Black Curved Blade", reward: "Forgotten Treasure Map #36"}
  ], rewards: "One Forgotten Treasure Map per pirate ship"},
  {name: "Tales of the Ocean Residents", who: "Great Ocean", c: "unb", q: "th.gl, Game8", subs: "Ronnie's Bar Snack; Food from the Heart; The Secret to Rich Flavors; The Ingredient of Inspiration; For a Better Tomorrow; The Heart That Couldn't Leave", steps: [
    {name: "Ronnie's Bar Snack", d: "The cook Ronnie needs scallops for new bar snacks (Game8 writes \"Ronnie's Special Bar Snack\").", reward: "Medium Bag"},
    {name: "Food from the Heart", reward: "Medium Bag, Forgotten Treasure Map #31"},
    {name: "The Secret to Rich Flavors", reward: "Medium Bag"},
    {name: "The Ingredient of Inspiration", reward: "Medium Bag"},
    {name: "For a Better Tomorrow", reward: "Medium Bag"},
    {name: "The Heart That Couldn't Leave", reward: "Medium Bag"}
  ], rewards: "Medium Bags, Forgotten Treasure Map #31"}
];
const DLC_QUEST_NOTES = [
  "Official: a separate quest each for Kliff, Oongka and Damiane after \"End of the Journey\" in the Adventure Journal. The patch notes do not name the three lines; the names come from the guides and appear the same way in the game data.",
  "Steps without a gray note are named by both Game8 and the game data database th.gl; th.gl lists only steps with a reward, the remaining steps have so far been named only by Game8.",
  {v: "New challenges in the Adventure Journal: Voyage (\"Beyond the Horizon\", 8 objectives at sea), Swimming (\"Into the Deep\", 10 underwater objectives), Scenic View (\"Echoes of the Deep\", 20 viewpoints), Ocean Ruins (\"Ties of the Waves\", 9 ruins) and Management (\"The Fruits of Endeavor\", 6 facility objectives). Voyage and Swimming together give 18 new Sealed Abyss Artifacts.", c: "unb", q: "th.gl"},
  {v: "Only games.gg mentions a journal category \"Charting the Unknown\" with 14 quests.", c: "unb", q: "games.gg"}
];

// I Bosse. w = Name im Boss-Bestand des Wikis, falls vorhanden.
const DLC_BOSSES = [
  {name: "Knight of Void", where: "Buried Corridor (per Mobalytics in Trivana Sound): hidden cave behind an illusion wall in the Crimson Desert region, north of the \"R\" in \"Crimson\" on the map. Quest \"Vestiges of the Void\".", drop: ["Longsword of Void, Abyss Artifact; Plate Armor in a chest in the boss area", {v: "Spelling in the game data \"of Void\" (th.gl, GameRant), Mobalytics spells it \"of the Void\".", c: "unb", q: "th.gl, GameRant vs. Mobalytics"}]},
  {name: "Satyros", where: ["Island boss, chief of the Satyrs: the southern of two closely spaced islands in the far southwest (village by the waterfall); on the northern island a bone nest with another encounter.", {v: "Name, Satyros Island and the quest \"Isolated Island Chief\" are given by th.gl.", c: "unb", q: "th.gl"}], drop: "Satyros Spear, 5 Ancient Relics, 1 Abyss Artifact"},
  {name: "Leviakan", where: ["Great Ocean enemy, mentioned in hotfix 2.04.02 (\"Leviakan would stop moving\").", {v: "An ancient mechanical sea serpent, awakened on a foggy island and once sealed in a sunken temple; quest \"Mistbound Sea\".", c: "unb", q: "th.gl"}], drop: {v: "Guardian's Gaze, 20 Ancient Relics, Abyss Artifact (quest reward)", c: "unb", q: "th.gl"}},
  {name: "Reggis the Isleguard", c: "unb", q: "th.gl", where: "Razanui Island: a man-eating giant imp that pirates once tamed; also attacks ships. Quest \"Predator of the Abandoned Island\".", drop: "Unfurled Feathers, 5 Ancient Relics, Abyss Artifact (quest reward)"},
  {name: "Rohan Cooper", c: "unb", q: "th.gl", where: "Cave of Sorrow on Bergel Island: the restless ghost of the son of a naval officer from Demeniss. Quest \"Cave of Sorrow\".", drop: "Naval Officer's Armor, Mirage Cascade, 5 Ancient Relics, Abyss Artifact (quest reward)"},
  {name: "The Dancing Catfish Crusher", c: "unb", q: "th.gl", where: "Great Ocean boss: a destruction machine that Sir Catfish had built with Helm technology. Location not confirmed.", drop: {v: "nicht belegt", c: "nb"}},
  {name: "Matthias", w: "Matthias", c: "unb", q: "Game8", where: "Pailune Castle, stairs; Kliff's quest 'Familiar Faces'", drop: "Companion that can be dispatched afterward", note: {v: "Matthias is already a boss in the main game (Chapter 2, \"For Honor\"); whether there is a separate DLC variant or just a repeat encounter is not confirmed.", c: "nb"}},
  {name: "T'rukan", c: "unb", q: "Game8", where: "Arena in Serpent Marsh; Kliff's quest 'Teachings to Light the Way'", drop: "Ascended Incarnate (quest reward)"},
  {name: "Kharzek, Archon of Antumbra", where: [{v: "Silent Burial Ground west of the sandstorm area; Kliff's quest 'Veil of Darkness'.", c: "unb", q: "Game8"}, {v: "The game data spells it 'Archon of Antumbra, Kharzek'.", c: "unb", q: "th.gl"}], drop: "Revelation's End, Abyss Artifact (quest reward)"},
  {name: "Geago the Flamecrazed", where: {v: "Scorchrock Castle; Damiane's quest 'Chasing a Shadow'", c: "unb", q: "Game8"}, drop: "Ashen Blitz, Abyss Artifact (quest reward)"},
  {name: "Goyen", w: "Goyen", c: "unb", q: "Game8", where: "Pailune Castle (throne), two phases; Oongka's quest 'Twisted Fate'", drop: "Storm's Echo (quest reward)", note: {v: "The name also exists as a boss in the main game; whether it is the same variant is unclear.", c: "nb"}},
  {name: "Scrap Metal Queen Stoneback Crab", where: [{v: "A war machine that Harkan built from scrap, modeled on the Queen Stoneback Crab.", c: "unb", q: "th.gl"}, {v: "At Yann's abandoned wagon northeast of the Crimson Desert region; Oongka's quest \"Unidentified Attack\".", c: "unb", q: "Game8"}], drop: {v: "nicht belegt", c: "nb"}},
  {name: "Iron Tyrant Harkan", where: {v: "Directly after the Scrap Metal Queen Stoneback Crab, same quest", c: "unb", q: "Game8"}, drop: "Radiant Flash, Abyss Artifact (quest reward from 'Unidentified Attack')"},
  {name: "Sea serpents (Seeschlangen)", where: "Enemy class in the ocean, mentioned in Hotfix 2.04.02.", drop: {v: "nicht belegt", c: "nb"}}
];
const DLC_BOSS_NOTES = [
  "Official: \"several new, powerful bosses\", a rematch against some of them is possible via a memory fragment. Pearl Abyss does not name them; listed here are the names confirmed by guides and the th.gl game data database.",
  {v: "th.gl lists its own group \"Bosses: Great Ocean\" with Leviakan, Satyros, Reggis the Isleguard, Rohan Cooper and The Dancing Catfish Crusher.", c: "unb", q: "th.gl"},
  "In the Garden of Trials, you only fight bosses already known from the main game."
];

// J Garten der Pruefungen. b = Bossnamen laut GameRant, Schreibweise hier wie im Boss-Bestand des Wikis.
const DLC_GARDEN_RULES = [
  ["Freischaltung", "After the main quest 'End of the Journey'; entry quest 'Garden of Trials: At the Threshold of a New Ordeal'."],
  ["Ort", ["In the Abyss near the Axiom Archive: Abyss Nexus Axiom Archive (Path of Providence above Hernand), choose the group there at a pedestal or cube.", {v: "Contact: White Crow.", c: "unb", q: "GameRant"}]],
  ["Rules", "10 groups in freely selectable order, solo or with up to 3 characters (Kliff, Oongka, Damiane). If one falls, the next keeps fighting. Dishes do not heal."],
  ["Reward per group", "Each completed group improves an existing ability."],
  ["Completion reward", "Lumen Longsword at the rear pillar after all 10 groups are completed."],
  ["Group selectable?", {v: "A group is supposedly selectable only once its bosses in the open world are defeated; Output Lag explicitly calls this a guess.", c: "unb", q: "Output Lag"}],
  ["Skill tree", {v: "All 10 improved abilities unlock 'Ascend' in the skill tree.", c: "unb", q: "Games Horizon"}],
  ["Achievement", {v: "„Trial by flower“.", c: "unb", q: "Output Lag"}]
];
const DLC_GARDEN = [
  {n: 1, name: "Battlefield Piercers", b: ["Gwen Kraber", "Half Moon Reaper", "Antumbra's Spear"], reward: "Ascend Stab (shorter cooldown for Slash)"},
  {n: 2, name: "The Deathbringers", b: ["Walter Lanford", "The Crimson Warden", "Samara the Sandwatcher"], reward: "Ascended Evasive Slash", bc: "ok"},
  {n: 3, name: "Marni's Relics", b: ["Marni's Clockwork Mantis", "Mechanicus", "Dreadnought"], reward: "Ascended Elements (lower Spirit cost when imbuing elements)"},
  {n: 4, name: "Earth-Trampling Giants", b: ["The Raging Tempest", "Bradie Gu", "Mazzul, the Dark Justiciar"], reward: "Ascended Lariat (lower Spirit cost)"},
  {n: 5, name: "Harbingers of Death", b: ["Reed Devil", "Draven the Crowcaller", "Hexe Marie"], reward: "Ascended Flight (less stamina while flying)"},
  {n: 6, name: "The Ironbound Warriors", b: ["Saigord the Staglord", "White Bearclaw", "Cassius Morten"], reward: "Ascended Turning Slash (lower Spirit cost)"},
  {n: 7, name: "Anomalous Beings", b: ["Kailok the Hornsplitter", "Sizlek the Insatiable", "Master Du"], reward: "Ascended Evasive Roll (lower Spirit cost)"},
  {n: 8, name: "Earth-Shattering Beasts", b: ["Kearush the Slayer", "White Horn", "Ogre"], reward: "Regeneration (HP and Spirit on unarmed hits)"},
  {n: 9, name: "The Soul-Consumed", b: ["Awakened Ludvig", "Awakened Lucian Bastier", "Lava Myurdin (Phase 2)"], reward: "Ascended Blinding Flash Finisher"},
  {n: 10, name: "The Apparition Bearers", b: ["Giath", "Fortain the Cursed Knight", "Antumbra's Sword"], reward: "Ascended Forward Slash (less stamina)"}
];
const DLC_GARDEN_NOTE = {v: "Group names and rewards are confirmed. Only GameRant names the bosses of the groups (Sportskeeda also for group 2); they are therefore unconfirmed except for group 2. Spellings that differ in the source (e.g. \"Crowcaller\", \"White Horn, Shepherd of Souls\", \"Lava Myurdin\") are listed here under the name from the wiki's boss list.", c: "unb", q: "GameRant"};

// K Burgen, Wohnen, Verwaltung, Soziales. g = Gruppe.
const DLC_LIVING = [
  {g: "Castles", t: "Drakesfall Castle (Dragonfall Castle)", d: ["Customizable; after 'End of the Journey' and liberating the outpost.", {v: "Gifted by Duke Celeste via \"Shield of Hernand\"; castle construction dispatch 30,000 Camp Funds, 20 companions (1 with Construction), 15 game days. Location not stated.", c: "unb", q: "Game8"}]},
  {g: "Castles", t: "Flame Knight's Castle (Castle of the Flame Knights)", d: ["Customizable; after Damiane's quest 'Politiker' and liberating the outpost.", {v: "Located in Demeniss; liberating it unlocks \"A Memory Beyond Ashes\"; castle construction 100,000 Camp Funds, 10,000 Camp Weapons, 40,000 Camp Stone, 40,000 Camp Wood, 10,000 Camp Provisions, 20 companions (1 with Construction), 15 game days.", c: "unb", q: "Game8 (spells it 'Flame Knights' Castle' like th.gl)"}]},
  {g: "Castles", t: "Third castle?", d: {v: "The feature overview mentions three castles, the patch notes name two, no guide finds a third. Scorchrock Castle is only a quest location, not a customizable castle.", c: "nb"}},
  {g: "Housing", t: "Free building", d: "Design the floor plan yourself, place walls and windows freely (decorating, house layout, free building); for the requirement see Access."},
  {g: "Housing", t: "17 new residences", d: ["Built via dispatch; the spouse lives in the assigned residence, the map shows the owner's icon.", {v: "Names and locations of the residences", c: "nb"}]},
  {g: "Housing", t: "New housing objects", d: "Paths, trees, flower beds, cat watchtowers, dog cushions; cat watchtowers from the new cat watchtower Vendor."},
  {g: "Management", t: "Map tab 'Furnishing'", d: "Lease liberated outposts and run them as a restaurant, sawmill, blacksmith or tailor shop. The facilities keep running even when you are far away; special customers occasionally show up. Greymanes outposts are now blue on the map."},
  {g: "Management", t: "Examples", d: ["Restaurant in Vellua, blacksmith in the Zargan Tankworks, sawmill Timberham Sawmill (Hernand).", {v: "Per Game8, the sawmill lease runs via 'Renewed Vitality' or 'The Stilled Saw'.", c: "unb", q: "Game8"}, {v: "Tailor shop location", c: "nb"}]},
  {g: "Management", t: "Operation", d: "Assign staff with matching skills, set goods and prices, place facility items; a rising Recognition Level unlocks recipes."},
  {g: "Management", t: "Challenge 'Management'", d: {v: "\"The Fruits of Endeavor\" with 6 facility objectives; the rewards are facility items: Fisherman's Pride, Rowboat Bookshelf, Captain's Bed of Dignity, Captain's Chair of Dignity, Golden Bottled Ship and Fancy Gilded Ship's Wheel.", c: "unb", q: "th.gl"}},
  {g: "Management", t: "Rent and yield", d: ["Hotfix 2.04.02 fixed abnormally rising yields.", {v: "Rent and yield figures", c: "nb"}]},
  {g: "Social", t: "Romance and marriage", d: "Via \"Interact\" and \"Flirt\"; at Trust 100 on the advanced tier a marriage proposal is possible. Witches need their completed Sanctum quests for this. The spouse travels with you, regularly gives gifts and can be adjusted at the hairdresser. Divorce is possible, \"but it comes at a price\"."},
  {g: "Social", t: "Candidates", d: ["The witches are possible partners.", {v: "Namely Elowen, Bari, Lyselia and Areciel, only Kliff can marry them; more NPCs with a heart icon. Flirting below the maximum costs 10 Trust each; multiple romances, but only one marriage; Oongka and Damiane first need a residence.", c: "unb", q: "Game8"}]},
  {g: "Social", t: "Romance hotfixes", d: "2.04.02: spouse followed into the water and behaved abnormally in combat. 2.04.03: no gifts after the wedding, multiple selection on \"Gift\"."},
  {g: "Social", t: "Festival at camp", d: "Mission for a festival: NPCs with enough Trust visit the camp, certain visitors can be hired as honorary Greymanes."},
  {g: "Social", t: "Dice game (Banker's Dice)", d: ["New minigame in Demeniss and Delesyia.", {v: "Rules, exact locations and stakes", c: "nb"}]},
  {g: "Social", t: "Legendary insects", d: ["Three new legendary insects including their own insect camp.", {v: "Golden Butterfly (near a temple in the middle of a rugged rock region), Golden Jewel Beetle and Golden Rhinoceros Beetle (very rare, in places with ancient mystical energy).", c: "unb", q: "th.gl"}, {v: "Exact locations", c: "nb"}]},
  {g: "Social", t: "Hairdresser and outfits", d: "Hairdressers in larger cities; change the Greymanes outfit at the Greymanes administration office."}
];

// Hinweise im Ausruestungsblock (keine Waffen-/Ruestungszeilen; die stehen datengetrieben aus WEAPONS/ARMOR).
const DLC_GEAR_TOOLS = ["Frying Pan", "Ladle", "Frying Pan Lid", "Jar Lid", "Kitchen Knife"];
const DLC_GEAR_TOOLS_DE = {"Frying Pan": "Bratpfanne", "Ladle": "Schöpfkelle", "Frying Pan Lid": "Pfannendeckel", "Jar Lid": "Krugdeckel", "Kitchen Knife": "Küchenmesser"};
const DLC_GEAR_NOTES = [
  "Officially new: armor, weapons, equipment for vehicles and pets, and Abyss Gear, without individual names. All guides are explicitly incomplete two to three days after release.",
  "Pre-order bonus: \"Charter's Diving Set\" for Kliff and Oongka, \"Charter's Light Diving Set\" for Damiane; claim via Pause, Others, Add-ons, Receive. Without a pre-order, diving gear pieces are available from Relic vendors.",
  "Twitch Drops week 1 (29.10. to 04.11.2026, also without DLC): Pirate's Sword and Pirate Eyepatch after 120 minutes of watch time."
];

// Seehandel-Waren, Wohnsitze, Relic-Haendler (Nachtlauf 01.11.2026; Felder siehe Dateikopf, leer = ausgeblendet)
const DLC_TRADE = [
  {name: "Packaged Red Seaweed Bundle", c: "unb", q: "th.gl", buy: "Island Trading Post (Ludic), Xamaca Island: 1,289 Camp Funds", sell: {v: "nicht belegt", c: "nb"}},
  {name: "Packaged Kelp Bundle", c: "unb", q: "th.gl", buy: "Island Trading Post (Ludic), Xamaca Island: 1,521 Camp Funds", sell: {v: "nicht belegt", c: "nb"}},
  {name: "Packaged Special Abalone", c: "unb", q: "th.gl", buy: "Island Trading Post (Ludic), Xamaca Island: 3,161 Camp Funds", sell: {v: "nicht belegt", c: "nb"}},
  {name: "Packaged Premium Mussels", c: "unb", q: "th.gl", buy: "Island Trading Post (Killiian), Satyros Island: 1,321 Camp Funds", sell: {v: "nicht belegt", c: "nb"}},
  {name: "Packaged Premium Sea Pineapples", c: "unb", q: "th.gl", buy: "Island Trading Post (Killiian), Satyros Island: 1,594 Camp Funds", sell: {v: "nicht belegt", c: "nb"}},
  {name: "Packaged Premium Scallops", c: "unb", q: "th.gl", buy: "Island Trading Post (Killiian), Satyros Island: 1,622 Camp Funds", sell: {v: "nicht belegt", c: "nb"}},
  {name: "Packaged Pearl Remembrance Lamp", c: "unb", q: "th.gl", buy: "Island Trading Post (Harris), Samora Island: 31,992 Camp Funds", sell: {v: "nicht belegt", c: "nb"}},
  {name: "Packaged Octopus-legged Candlestick", c: "unb", q: "th.gl", buy: "Island Trading Post (Harris), Samora Island: 10,397 Camp Funds", sell: {v: "nicht belegt", c: "nb"}},
  {name: "Packaged Blue Coral Lamp", c: "unb", q: "th.gl", buy: "Island Trading Post (Harris), Samora Island: 12,790 Camp Funds", sell: {v: "nicht belegt", c: "nb"}}
];
const DLC_HOMES = [
];
const DLC_RELIC_SHOPS = [
  {name: "Reyard", where: "Auronui Island (archaeologist)", sells: ["Blueprint for the Explorer's Breathing Device", {v: "Prices in Ancient Relics. Blueprints Charter Assistant's Diving Helm and Suit (7 each), Recipe: Jellyfish Salad (4), Alchemy Formula: Luftis's Lesser Elixir (6) and Luftis's Elixir (12), Forgotten Treasure Maps #22, #34 and #27 (2 to 50), document Thoughts on the Shiny Ore", c: "unb", q: "th.gl"}], unlock: [{v: "After \"A Wider World\" and the liberation of Auronui, at the anchorage.", c: "unb", q: "Game8"}, {v: "Two treasure maps only from trust 100.", c: "unb", q: "th.gl"}]},
  {name: "Sulivan", where: "Demeniss Port (archaeologist)", sells: ["Marine Charter's Diving Set, blueprint for the Propulsion Breathing Device", {v: "Prices in Ancient Relics. Helm, suit, gloves and boots each in normal and Light (5 and 7 respectively), Propulsion blueprint 30, Forgotten Treasure Maps #9 and #26, documents such as \"Sunfish Feed and Preferences\"", c: "unb", q: "th.gl"}], unlock: {v: "Treasure maps only from trust 100.", c: "unb", q: "th.gl"}},
  {name: "Rafi", where: "Port Delesyia (collector)", sells: ["Furniture blueprints", {v: "Prices in Ancient Relics. Captain's Carpet of Dignity, three Ancient Runic Stone Sconces, ship part blueprints (Long-Horned Fish Figurehead and Stern 50 each, Large Tidewish Sail 12), Alchemy Formula: Lucaris's Lesser Elixir and Lucaris's Elixir, Forgotten Treasure Map #33, documents", c: "unb", q: "th.gl"}], unlock: {v: "Ship part blueprints and treasure map only from trust 100.", c: "unb", q: "th.gl"}},
  {name: "Cartaine", where: "Samora Island (archaeologist of the Samora ruins)", sells: ["Profession and pet outfits", {v: "Prices in Ancient Relics. Cook's, Architect's and Fisherman's Outfits (9 to 20), cat and dog outfits (only with a matching pet), Recipe: Knife-Cut Clam Noodles and Grilled Cheese Clams, Alchemy Formula: Fluva's Lesser Elixir and Fluva's Elixir, Forgotten Treasure Maps #16 and #6", c: "unb", q: "th.gl"}], unlock: {v: "Treasure maps only from trust 100.", c: "unb", q: "th.gl"}},
  {name: "Evander", where: "Satyros Island (researches the satyrs' murals)", sells: ["Abyss Gear blueprints and pet clothing", {v: "Prices in Ancient Relics. Gear Blueprints Writhebolt, Radiant Flash, Power Overload, Venomous Fangs, Rushing Wind and Storm's Echo (22 to 27), Scholastone and Ludeon outfits for cat and dog, Forgotten Treasure Maps #37 and #38", c: "unb", q: "th.gl"}], unlock: {v: "Treasure maps only from trust 100. The name Evander is only given by th.gl.", c: "unb", q: "th.gl"}}
];

// L Was noch offen ist
const DLC_OPEN = [
  "Complete weapon and armor list: Around 40 more items appear in the game data alongside the DLC gear, their location and thus their DLC affiliation are not confirmed. A second source for the stats of most DLC weapons (so far only th.gl), sockets of the DLC weapons.",
  "Void set: The wiki now follows the game data database th.gl and GameRant (\"of Void\", e.g. \"Plate Helm of Void\"); Mobalytics writes \"of the Void\". Numeric values of the Void pieces so far appear only at th.gl, no source mentions a set bonus.",
  "A second source for the attack value of the Lumen Longsword (th.gl: 64 at +10).",
  "Cost and duration of the dispatch \"Small Shipbuilding\"; which ship \"Large Shipbuilding\" yields and how to get Medium and Large Greymane Ship, Phantom Ship and the ships of the East.",
  "Stats of the Demenissian and Delesyian ships, crew slots per ship, cannon stats, bonuses of the Fair Wind parts and the blueprint parts.",
  "Location and contents of the islands that are so far known only as a map name (Drangar, Estra, Saeon, Spagnola); solutions to the treasure maps.",
  "Where and at what price the new trade goods are sold, sea routes.",
  "Refinement levels and materials of the diving suit, names of the breathing dishes, how to obtain the A.T.A.G. marine exploration gear (names so far only per th.gl).",
  "Taming method for Sea Turtle, food for the Sun Fish, trust thresholds except for the Electric Ray, stats of the underwater mounts.",
  "Steps and rewards of \"A Beginning Beyond the Waves\", \"Shield of Hernand\", \"Renewed Vitality\" and \"A Memory Beyond Ashes\"; all steps of the new island quests.",
  "Location of The Dancing Catfish Crusher; second source for the boss names in the Garden of Trials.",
  "Third castle from the feature overview, location of Dragonfall Castle, location of the tailor shop, rent and yield of the facilities, the 17 residences.",
  "Rules and locations of the dice game, locations of the three legendary insects, complete list of romance candidates.",
  "Combat everyday tools (Frying Pan and co.): location or how to obtain, plus a second source for stats and weapon type (so far only th.gl).",
  "Whether the Twitch Drop items are still obtainable another way after the event ends (11.11.2026)."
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
  {t: "Game8 Ships", url: "https://game8.co/games/Crimson-Desert/archives/635788"},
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
  {name: "Bear Dverkhan Armor", kind: "Reittier-Ausrüstung", slot: "Rüstung für das Bärenreittier", char: "Bärenreittier", stats: [{v: "23 ATK, 120 DEF"}, {v: "600 health", c: "unb", q: "Mobalytics only"}], source: "Chest in a cave behind a waterfall on Samora Island (Mobalytics, checked 01.11.2026); the item is listed in the game data as Special Mount Armor (th.gl)", req: "Through the waterfall with a thrust attack; a Bear mount", q: "ATK and DEF per Mobalytics and th.gl"},
  {name: "Explorer's Breathing Device", kind: "Taucher-Zubehör", slot: {v: "Backpack", c: "unb", q: "Mobalytics"}, stats: {v: "More max breath capacity and higher swimming speed, figures not confirmed", c: "unb", q: "Mobalytics"}, source: "Blueprint from relic exchange Vendor Reyard on Auronui Island for 3 Ancient Relics, then craft it (th.gl, GameRant, Mobalytics, checked 01.11.2026; only th.gl gives the price)", req: "Ancient Relics; the Vendor appears after liberating Auronui Island in \"A Wider World\""},
  {name: "Propulsion Breathing Device", kind: "Taucher-Zubehör", stats: {v: "Upgrade for the Explorer's Breathing Device: +600 seconds of breath capacity, higher swim speed and an underwater propulsion that consumes stamina while the sprint button is held", c: "unb", q: "Mobalytics, only source"}, source: "Blueprint from relic exchange Vendor Sulivan in Demeniss Port for 30 Ancient Relics; it is crafted from the Explorer's Breathing Device (th.gl, GameRant, Mobalytics, checked 01.11.2026; only th.gl gives the price)", req: "Ancient Relics and an Explorer's Breathing Device", q: "Name per th.gl and GameRant; Mobalytics writes Propulsion-Type Breathing Device"},
  {name: "Enhanced Propulsion Breathing Device", kind: "Taucher-Zubehör", stats: {v: "Stats not confirmed", c: "nb"}, source: "Crafted from the Propulsion Breathing Device (th.gl, checked 01.11.2026); recipe and blueprint not confirmed", c: "unb", q: "th.gl game data, only source"},
  {name: "Charter Assistant's Diving Helm und Diving Suit (Blaupausen)", kind: "Taucher-Zubehör", source: "One blueprint each from Relic Exchange Vendor Reyard on Auronui Island for 7 Ancient Relics (th.gl, checked 01.11.2026)", stats: {v: "Stats and material not confirmed", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "A.T.A.G. Marine Exploration Plating, Pack und Feet", kind: "Taucher-Zubehör (A.T.A.G.)", slot: "A.T.A.G.-Rüstung, -Rucksack und -Füße", stats: [{v: "With this marine exploration equipment, the A.T.A.G. can be used and dive underwater (Pearl Abyss, patch notes 2.04.00)", c: "ok"}, {v: "80 DEF each", c: "unb", q: "th.gl Spieldaten"}], source: {v: "Acquisition and recipe not confirmed", c: "nb"}, c: "unb", q: "Names per th.gl (game data), existence official"},
  {name: "Wagen-Laderäume (Cargo Hold)", kind: "Wagenausrüstung", slot: "Laderaum", stats: "Wandering Merchant's, Meticulous Carpenter's, Seasoned Comrade's, Rugged Traveler's, The Laughing Marionette's, Renowned Magnate's, Elegant Noble's and Noble Delegation's Cargo Hold; all also craftable", source: "Wagon Workshop in Hernand (Wandering Merchant's, 800 Copper), Pailune (Meticulous Carpenter's, 2,500 Copper) and Demeniss (The Laughing Marionette's, 4,000 Copper); the rest only via crafting (th.gl, checked 01.11.2026)", req: "New wagon workshop per patch notes 2.04.00", c: "unb", q: "Names and prices per th.gl game data; the wagon gear itself is official"},
  {name: "Wagen-Kutschbock (Wagon Seat)", kind: "Wagenausrüstung", slot: "Kutschbock", stats: "Meticulous Carpenter's, The Laughing Marionette's, Seasoned Comrade's, Noble Delegation's, Wandering Merchant's, Renowned Magnate's, Eccentric Doctor's, Eccentric Lord's and Elegant Noble's Wagon Seat; all also craftable", source: "Wagon Workshop in Hernand (Seasoned Comrade's, 750 Copper), Pailune (Meticulous Carpenter's, 2,300 Copper) and Demeniss (The Laughing Marionette's, 4,000 Copper); the rest only via crafting (th.gl, checked 01.11.2026)", c: "unb", q: "th.gl game data, only source"},
  {name: "Wagenräder (Wheel)", kind: "Wagenausrüstung", slot: "Räder", stats: "Seasoned Comrade's, Meticulous Carpenter's, The Laughing Marionette's, Renowned Magnate's, Wandering Merchant's, Elegant Noble's and Noble Delegation's Wheel; all also craftable", source: "Wagon Workshop in Hernand (Seasoned Comrade's, 600 Copper), Pailune (Meticulous Carpenter's, 2,000 Copper) and Demeniss (The Laughing Marionette's, 3,500 Copper); the rest only via crafting (th.gl, checked 01.11.2026)", c: "unb", q: "th.gl game data, only source"},
  {name: "Wagon Lantern", kind: "Wagenausrüstung", slot: "Wagenlaterne", source: "Crafting only (th.gl, checked 01.11.2026)", stats: {v: "Stats not confirmed", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Skyway Rocket Pack", kind: "Ausrüstung (Rucksack)", char: "Oongka (laut Itembeschreibung kann ihn kaum ein anderer Graumähne bändigen)", slot: "Rucksack", source: "Reward of the quest \"Faltering Hands, Iron Will\" in Oongka's \"Forged Resolve\" questline (th.gl, checked 01.11.2026); improved version of the Kuku Rocket Pack", stats: {v: "More thrust than the Kuku Rocket Pack, figures not confirmed", c: "unb", q: "Item description per th.gl"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Pirate Eyepatch", kind: "Ausrüstung (Twitch-Drop)", slot: {v: "Eyewear (Glasses)", c: "unb", q: "th.gl Spieldaten"}, source: "Twitch drop week 1 (29.10.2026 22:00 UTC to 04.11.2026 23:59 UTC) after 120 minutes of watch time, together with the Pirate's Sword (Pearl Abyss drops page and Notice 136, checked 01.11.2026)", req: "One Crimson Desert Edition is enough, the DLC is not required; Steam directly in game, PlayStation, Xbox and Epic via code", stats: {v: "Stats not confirmed", c: "nb"}},
  {name: "Pirate Lantern", kind: "Werkzeug (Laterne)", source: "Twitch drop week 1 after 60 minutes of watch time, together with Braised Meat x10 (Pearl Abyss drops page and Notice 136, checked 01.11.2026)", req: "One Crimson Desert Edition is enough, the DLC is not required", stats: {v: "Effect and stats not confirmed", c: "nb"}},
  {name: "Parrot Pirate Hat", kind: "Haustier-Ausrüstung", slot: {v: "Pet headgear (Pet Helm) for the Pet Parrot", c: "unb", q: "th.gl Spieldaten"}, source: "Twitch drop week 1 after 180 minutes of watch time, together with the Pet Parrot (Pearl Abyss drops page and Notice 136, checked 01.11.2026)", req: "One Crimson Desert Edition is enough, the DLC is not required", stats: {v: "Stats not confirmed", c: "nb"}},
  {name: "Haustier-Outfits bei Cartaine (Cook's, Worker's, Fishing)", kind: "Haustier-Ausrüstung", char: "Katze (Feline) und Hund (Canine)", stats: "Feline/Canine Cook's Cloth Hat and Outfit, Feline/Canine Worker's Cloth Hat and Outfit, Feline/Canine Fishing Hat and Outfit", source: "Relic Exchange Vendor Cartaine on Samora Island: hat 5, outfit 9 Ancient Relics (th.gl, checked 01.11.2026; GameRant and Mobalytics also say that Cartaine carries cat and dog outfits)", req: "Only offered once you have a matching pet", c: "unb", q: "Individual names and prices per th.gl only"},
  {name: "Haustier-Outfits bei Evander (Scholastone, Ludeon)", kind: "Haustier-Ausrüstung", char: "Katze (Feline) und Hund (Canine)", stats: "Feline/Canine Scholastone Honorary Scholar Cap and Outfit, Feline/Canine Ludeon Plate Hat and Outfit", source: "Relic Exchange Vendor Evander on Satyros Island: Scholastone Cap 5 and outfit 9, Ludeon Hat 7 and outfit 12 Ancient Relics (th.gl, checked 01.11.2026; GameRant and Mobalytics also mention pet clothing at this vendor)", req: "Only offered once you have a matching pet", c: "unb", q: "Individual names and prices per th.gl only"},
  {name: "Feline und Canine Charter's Diving Helm und Suit", kind: "Haustier-Ausrüstung", char: "Katze (Feline) und Hund (Canine)", source: "Crafting only (th.gl, checked 01.11.2026); blueprint not confirmed", stats: {v: "Stats not confirmed", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Solar Transference", kind: "Abyss-Ausrüstung (vorgesockelt)", slot: "Im Lumen Sword", source: "Pre-socketed in the Lumen Sword (Game8, checked 01.11.2026); also in the game data as Abyss Gear (th.gl)", stats: {v: "Effect not confirmed", c: "nb"}},
  {name: "Ascended Incarnate", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "An apparition of T'rukan performs a devastating strike with bonus damage", c: "unb", q: "th.gl Spieldaten"}, source: "Boss T'rukan in the arena in Serpent Marsh, quest \"Teachings to Light the Way\" in Kliff's questline \"Beyond the Margins\" (Game8, Sportskeeda, th.gl, checked 01.11.2026)", req: "Kliff's DLC questline after the main quest \"End of the Journey\"", slot: {v: "nicht belegt", c: "nb"}},
  {name: "Revelation's End", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Summons a giant hammer filled with evil power and smashes it down on the enemy", c: "unb", q: "th.gl Spieldaten"}, source: "Boss Kharzek, Archon of Antumbra, in Silent Burial Ground, quest \"Veil of Darkness\" in Kliff's questline \"Beyond the Margins\", plus 1 Abyss Artifact (Game8, Sportskeeda, th.gl, checked 01.11.2026)", req: "Kliff's DLC questline after the main quest \"End of the Journey\"", slot: {v: "nicht belegt", c: "nb"}},
  {name: "Ashen Blitz", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Instantly unleashes raw power and hits enemies with a devastating blow", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"Chasing a Shadow\" in Damiane's questline \"From the Ashes\" (boss Geago the Flamecrazed), plus 1 Abyss Artifact (Game8, th.gl, checked 01.11.2026)", req: "Damiane's DLC questline after the main quest \"End of the Journey\"", slot: {v: "nicht belegt", c: "nb"}},
  {name: "Storm's Echo", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Summons a piercing storm wind that blows enemies away", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"Twisted Fate\" in Oongka's questline \"Forged Resolve\" (th.gl, checked 01.11.2026); Gear Blueprint also from Evander (Relic Exchange, Satyros Island) for 27 Ancient Relics (th.gl)", req: "Oongka's DLC questline after the main quest \"End of the Journey\"", slot: {v: "nicht belegt", c: "nb"}, c: "unb", q: "Name strittig: th.gl Storm's Echo, Game8 Storm Echo"},
  {name: "Radiant Flash", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Creates a blinding flash of light that damages enemies", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"Unidentified Attack\" in Oongka's questline \"Forged Resolve\" (th.gl; Game8 lists Radiant Flash in the reward list of the questline, checked 01.11.2026); Gear Blueprint also from Evander (Satyros Island) for 27 Ancient Relics (th.gl)", req: "Oongka's DLC questline after the main quest \"End of the Journey\"", slot: {v: "nicht belegt", c: "nb"}},
  {name: "Mirage Cascade", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "A mirage hits enemies on a star-shaped path with a relentless hail of attacks", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"A Vengeful Spirit at Sea\" (Cave of Sorrow questline), together with the Naval Officer's Armor (th.gl, checked 01.11.2026)", slot: {v: "nicht belegt", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Unfurled Feathers", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Fires splitting feathers whose damage jumps to nearby enemies", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"Unending Hunger\" (Predator of the Abandoned Island questline), plus Abyss Artifact and 5 Ancient Relics (th.gl, checked 01.11.2026)", slot: {v: "nicht belegt", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Guardian's Gaze", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Fires a guardian beam at enemies", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"Catastrophe of Ancient Times\" (Mistbound Sea questline), plus Abyss Artifact and 20 Ancient Relics (th.gl, checked 01.11.2026)", slot: {v: "nicht belegt", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Trial by Fire", kind: "Abyss-Ausrüstung (Questbelohnung)", stats: {v: "Fires homing projectiles that damage every enemy they hit", c: "unb", q: "th.gl Spieldaten"}, source: "Quest \"The Seaborne Village\" (Remote Islands questline), plus Abyss Artifact and 5 Ancient Relics (th.gl, checked 01.11.2026)", slot: {v: "nicht belegt", c: "nb"}, c: "unb", q: "th.gl game data, only source"},
  {name: "Writhebolt", kind: "Abyss-Ausrüstung (Blaupause)", stats: {v: "A blade swing that deals lightning damage to all enemies around", c: "unb", q: "th.gl Spieldaten"}, source: "Gear Blueprint from Relic Exchange Vendor Evander on Satyros Island for 24 Ancient Relics, then craft it (th.gl, checked 01.11.2026; GameRant and Mobalytics also mention Abyss Gear blueprints at this vendor)", slot: {v: "nicht belegt", c: "nb"}, c: "unb", q: "Name, effect and price per th.gl only"},
  {name: "Power Overload", kind: "Abyss-Ausrüstung (Blaupause)", stats: {v: "Creates a constantly expanding electric field that damages enemies inside it", c: "unb", q: "th.gl Spieldaten"}, source: "Gear Blueprint from Evander (Relic Exchange, Satyros Island) for 22 Ancient Relics, then craft it (th.gl, checked 01.11.2026)", slot: {v: "nicht belegt", c: "nb"}, c: "unb", q: "Name, effect and price per th.gl only"},
  {name: "Venomous Fangs", kind: "Abyss-Ausrüstung (Blaupause)", stats: {v: "Releases a poison mist that pursues enemies and deals poison damage", c: "unb", q: "th.gl Spieldaten"}, source: "Gear Blueprint from Evander (Relic Exchange, Satyros Island) for 24 Ancient Relics, then craft it (th.gl, checked 01.11.2026)", slot: {v: "nicht belegt", c: "nb"}, c: "unb", q: "Name, effect and price per th.gl only"},
  {name: "Rushing Wind", kind: "Abyss-Ausrüstung (Blaupause)", stats: {v: "Fires a wind orb that pursues enemies and deals damage", c: "unb", q: "th.gl Spieldaten"}, source: "Gear Blueprint from Evander (Relic Exchange, Satyros Island) for 22 Ancient Relics, then craft it (th.gl, checked 01.11.2026)", slot: {v: "nicht belegt", c: "nb"}, c: "unb", q: "Name, effect and price per th.gl only"}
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
  // 02.11.2026: Pirate Lantern (Icon aus dem Itemdatensatz), drei Schiffsteile (Medium-Variante, passend zu den Blaupausen),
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
  "Sea Turtle":"cd_assets/dlc/mount-sea-turtle.webp"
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
  "Pirate Ship: The Black Curved Blade":"cd_assets/dlc/pirate-black-curved-blade.webp"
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
