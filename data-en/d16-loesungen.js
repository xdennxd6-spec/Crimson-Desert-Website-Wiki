// d16-loesungen.js: Lösungsabschnitte für einzelne Quests, Orte, Items (Lauf quest-loesungen, 14.11.2026)
// Datenmodell und Einhängen in die App: data/d16-loesungen-app.js (Kopfkommentar), SEO-Fassung: scripts/seo-parts/_loesungen.mjs.
// Eintrag: { slug, de, en, art:"quest"|"ort"|"item"|"skill"|"thema", sec, ziel, tab?, kurz, voraussetzung:[...],
//   schritte:[{t,d,conf?}], belohnung:[...], hinweise:[{kind:"info"|"warn"|"miss", txt}], suchbegriffe:[...],
//   quellen:[{t,url,datum}], conf:"belegt"|"einzelquelle", seo:{seite, h3}, links?:[{sec, ziel, wo?}], abgrenzung?,
//   abgrenzungLink?:{sec, go?, text, seite?}, ort? (nur bei ziel:null) }
// Keine Kommentare mit Anführungszeichen oder Apostroph innerhalb der beiden Blöcke (gen-seo liest die Arrays per Klammerzählung).
const LOESUNGEN_PFLICHT = [
/* LOES-PFLICHT Anfang */
{slug:"der-weg-jenseits-des-sandsturms", de:"Beyond the Sandstorm", en:"Beyond the Sandstorm", art:"quest",
 sec:"dlc-quests", ziel:"dlc-q-beyond-the-margins",
 kurz:"Sixth step of Kliff's DLC questline Beyond the Edges. Once the Witches of the East have opened the sandstorm barrier, follow the light beams of the waystones through the storm, complete five tasks and turn them in to Sebastian.",
 voraussetzung:["Main quest End of the Journey completed (starts the Beyond the Edges questline)","Step The Witches of the East done: the witches open the sandstorm barrier","The skills Reflect Light and Axiom Force"],
 schritte:[
  {t:"Find a way through the sandstorm",d:"The map shows almost nothing in the sandstorm. Follow the light beams between the Marker Stones and throw Glowing Seeds to mark routes you have already walked."},
  {t:"The Five Tasks",d:"The quest objective requires five subtasks, which are all open at the same time per game data: Neighbors Shrouded by Sand, The Lost Child, The Group That Never Returned, Village Swallowed by Darkness and Distorted Light Beam."},
  {t:"Neighbors Veiled in Sand",d:"Talk to the villager in Lukumiya and go to Maddin. Get the medicine from the resident there and bring it to the villager at the well in Lukumiya."},
  {t:"The Lost Child",d:"The crying child waits at the waystone east of Maddin. First mark the way to Faraj with Glowing Seeds, then lead the child there. Walk at a steady pace and wait until it has caught up."},
  {t:"The Group That Never Returned",d:"Talk to the resident by the tree in Hazran. Put your weapons away and turn on the lantern, it shows the calf's trail. Defeat the enemies at the ruins and carry the calf back to Hazran."},
  {t:"Village Swallowed by Darkness",d:"Go to Yasmin village, which Antumbra Priests hold, and defeat all enemies there."},
  {t:"Distorted Light Beam",d:"Purify the corrupted waystones by removing the five black stakes: Reflect Light shows where a stake is stuck, Axiom Power pulls it out. One stake is in a destructible tree, one in a house whose entrance is blocked by a stone block (push the block away)."},
  {t:"Turn in to Sebastian",d:"After each task, travel to the Abyss Nexus at Pilgrim's Peak (EN) and report to Sebastian. Once all five are turned in, you document the land beyond the desert; next comes The Mastermind at the Tomb of Silence."}
 ],
 belohnung:["Scouting reports on Lukumiya, Maddin, Faraj, Hazran, Yasmin village and the Ruins of Paradise (game data)","The big rewards come across the whole Beyond the Edges questline"],
 hinweise:[
  {kind:"info",txt:"Per Showgamer, you cannot place your own map markers in the sandstorm. If you get lost, travel to a discovered Abyss Nexus and restart from there."},
  {kind:"warn",txt:"Don't run too far ahead of the child, or the task fails (Game8)."},
  {kind:"info",txt:"Per Xboxplay only: More stakes are behind breakable pots, in bismuth crystals (destroy with lightning attacks) and in a cellar behind thorns (burn free with fire or Reflect Light)."},
  {kind:"info",txt:"Rough location of the villages per Showgamer: Lukumiya north of Sebastian, Maddin far to the north, Hazran in the west, Yasmin in the northwest."},
  {kind:"info",txt:"Count clarified: Xboxplay lists four village tasks plus Distorted Light Beam, so five tasks like Game8, and four waystones, one of which has two stakes (five stakes as in the game data). Xboxplay calls the step optional, in the game data it is a fixed part of the 13 steps."}
 ],
 suchbegriffe:["beyond the sandstorm","sandstorm solution","path through the sandstorm","sandstorm barrier","marker stones","waystones","black pole","dark stake","distorted light beam","distorted light","neighbors veiled in sand","the lost child","the group that never returned","missing calf","village swallowed by darkness","lukumiya","maddin","faraj","hazran","yasmin","sebastian","pilgrim's peak"],
 quellen:[{t:"Game8: Beyond the Margins",url:"https://game8.co/games/Crimson-Desert/archives/635797",datum:"2026-11-14"},{t:"Xboxplay: Sandstorm",url:"https://xboxplay.games/crimson-desert/how-to-navigate-the-sandstorm-in-crimson-desert-77158",datum:"2026-11-14"},{t:"Showgamer: Silent Burial Ground",url:"https://showgamer.com/en/guides/7089-gayd-crimson-desert-kak-otkryt-bezmolvnyy-mogilnik",datum:"2026-11-15"},{t:"Whisper of the House: Beyond the Margins",url:"https://www.whisperofthehouse.com/crimson-desert/beyond-the-margins",datum:"2026-11-14"},{t:"Game data (gaming.tools): The Path Beyond the Sandstorm",url:"https://crimsondesert.gaming.tools/de/quests/mission_mapmakerstory_kliff_count",datum:"2026-11-14"},{t:"Game data (gaming.tools): Distorted Light Beam",url:"https://crimsondesert.gaming.tools/de/quests/mission_mapmakerstory_kliff_milestone",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"der-weg-jenseits-des-sandsturms", h3:"The Path Beyond the Sandstorm: Solution"}},
{slug:"uralter-tempel", de:"Ancient Shrine", en:"Ancient Shrine", art:"location",
 sec:"dlc-quests", ziel:"dlc-q-weitere-missionen-auf-see",
 kurz:"Sunken sanctuary near Phragma Island in the Southern Sea and second step of the DLC questline Sea of Mist. You dive in, open a rotating mechanism and retrieve the serpent relic.",
 voraussetzung:["The Remote Island questline completed (Samora Island liberated)","Step The Stolen Relic done, where Milo tells about the temple","A Ship and Diving"],
 schritte:[
  {t:"Sail to Phragma Island",d:"Sail to the Southern Sea to Phragma Island and follow the quest marker. The quest objective in the game reads: Set out for the underwater temple."},
  {t:"Dive to the entrance",d:"Dive near the island and follow the marker to an underwater ruin. The entrance is southeast of it, next to a large serpent statue, where a Pearl Moss Crocodile (EN) lurks."},
  {t:"Find the rotary lever",d:"Swim north in the temple to the rotating lever on the wall. Red sea urchins nearby hurt you, so push them away with Force Palm or Veil of Wind."},
  {t:"Open the floor",d:"Grab the protruding arm at the bottom right of the mechanism and turn it counterclockwise. A passage opens in the floor."},
  {t:"Through the round grate",d:"Swim through to the large round grate. Hold on, hold Resist (EN) and use Force Palm to get to the other side."},
  {t:"Take the serpent relic",d:"Surface, take the stairs to the platform and pick up the serpent relic. A cutscene starts."},
  {t:"Continue with Ancient Catastrophe",d:"Afterward a roar sounds from Bergel Island southwest of the temple. It kicks off the fight against Leviakan."}
 ],
 belohnung:["The serpent relic (quest objective); the sources name no separate reward for this step","For the whole Sea of Mist questline: Abyss Artifact, Ancient Relics and Guardian's Gaze"],
 hinweise:[
  {kind:"info",txt:"Approach: Game8 starts at Stoneward Harbor in Delesyia, PatchCrazy at Vellua Port (EN), both heading southeast. In the temple, Game8 swims northeast to the lever, PatchCrazy north. If in doubt, follow the quest marker."},
  {kind:"info",txt:"The wiki lists the temple in the quest list under More Missions at Sea. Per game data and Game8, it is step 2 of Sea of Mist: The Stolen Relic, Ancient Temple, Ancient Catastrophe, The Calmed Sea."},
  {kind:"info",txt:"The Ocean Ruins of Phragma Island are a separate DLC challenge with a puzzle and not this temple (Game8)."},
  {kind:"info",txt:"Ancient Relics for Sea of Mist: game data and Game8 from 3.11. list 20, the Game8 overview from 13.11. lists 5. For the fight against Leviakan, Game8 recommends the Power Transfer ability beforehand."}
 ],
 abgrenzung:"The Ancient Temple is an underwater location from the Charting the Unknown DLC. It has nothing to do with the 37 Ancient Ruins of the base game (Abyss Boundary Stone puzzles in Hernand, Pailune, Demeniss, Delesyia and the Crimson Desert region).",
 abgrenzungLink:{sec:"ruins", text:"To the Ancient Ruins", seite:"ruins"},
 suchbegriffe:["ancient temple","ancient shrine","ancient shrine quest","underwater temple","underwater shrine","serpent relic","serpent relic","phragma island","phragma","sea of mist","mistbound sea","the stolen relic","ancient catastrophe","leviakan","pearl moss crocodile","rotary lever","grid"],
 quellen:[{t:"Game8: Mistbound Sea",url:"https://game8.co/games/Crimson-Desert/archives/636570",datum:"2026-11-14"},{t:"PatchCrazy: Ancient Shrine",url:"https://patchcrazy.co.uk/ancient-shrine-quest-guide-crimson-desert-dlc/",datum:"2026-11-14"},{t:"GamesHorizon: Ancient Shrine and Leviakan",url:"https://gameshorizon.com/?p=81038",datum:"2026-11-14"},{t:"game data (gaming.tools): Sea of Mist",url:"https://crimsondesert.gaming.tools/de/faction-quests/mission_oceanstory_explore_sea",datum:"2026-11-14"},{t:"Game8: all DLC quests",url:"https://game8.co/games/Crimson-Desert/archives/635794",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"uralter-tempel", h3:"Ancient Temple: Solution"},
 links:[{sec:"dlc-quests",ziel:"dlc-q-mistbound-sea"},{sec:"ruins",ziel:"r2b4-hero",wo:"to"}]},
{slug:"jenseits-der-raender", de:"Beyond the Margins", en:"Beyond the Margins", art:"quest",
 sec:"dlc-quests", ziel:"dlc-q-beyond-the-margins",
 kurz:"Kliff's 13-part DLC main questline from Charting the Unknown. It begins after the main quest End of the Journey in the tavern in Pailune and ends with you completing the desert map with Sebastian.",
 voraussetzung:["main quest End of the Journey completed","In the journal, select Beyond the Margins under main quests and track the first step"],
 schritte:[
  {t:"A Moment of Rest",d:"Go to the Pailune tavern, follow Oongka to the fishing spot and catch a fish."},
  {t:"A Familiar Face",d:"Talk to Andrew at the docks in Pailune, defeat Matthias in a duel on the stairs of Pailune Castle and return to Andrew."},
  {t:"Guiding Lessons",d:"Talk to the monk leader in Jijeong Temple, defeat T'rukan in the arena in the Serpent Marsh and return to the monk leader."},
  {t:"Where Rumors Begin",d:"Travel to Varnia and find Sebastian. Per Game8, you win the arm wrestling in the tavern and give the beggar Copper for this; Sebastian is at the trading post by the notice boards at the end."},
  {t:"The Witches of the East",d:"Follow Sebastian through the Sacred Land (EN) and meet the witches. They open the way through the sandstorm barrier for you."},
  {t:"The Way Beyond the Sandstorm",d:"Navigate the sandstorm using the waystones and accept the five tasks that make up the next steps. The detailed solution is in its own section, German \"Der Weg jenseits des Sandsturms\"."},
  {t:"Neighbors Veiled in Sand",d:"Mediate between Lukumiya and Maddin and bring the medicine to Lukumiya."},
  {t:"The Lost Child",d:"Escort the child from the waystone east of Maddin to Faraj."},
  {t:"The Group That Never Returned",d:"In Hazran, track down the lost calf with the lantern and carry it back."},
  {t:"Village Swallowed by Darkness",d:"In Yasmin village, defeat the Antumbra priests and their people."},
  {t:"Distorted Light Beam",d:"Purify the corrupted waystones by removing the five black stakes."},
  {t:"The Mastermind",d:"Follow Antumbra's tracks to the Burial Site of Silence, defeat the guards at the entrance, then Kharzek, the Antumbra Grand Archon."},
  {t:"The Cartographer's Path",d:"Return to Sebastian at Pilgrim's Peak (EN) and complete the map. The journal then shows 13 of 13."}
 ],
 belohnung:["Greymane Aspirant's Kamfprüstung (step 2; game spelling, meaning combat armor) and Matthias as a dispatchable companion","Manifestation of the Ultimate (Abyss Gear, step 3)","100 Shiny Seeds (step 5)","Abyss Artifact and Executor of Revelation (step 12)","Exploration reports of the visited locations (game data)"],
 hinweise:[
  {kind:"info",txt:"The start is easy to miss: open the journal, select main quests and track German \"Jenseits der Ränder\". The line runs independently of the DLC lines for Oongka and Damiane (Whisper of the House)."},
  {kind:"warn",txt:"After the fight against T'rukan, you must return to the monk leader, otherwise the line does not continue (Whisper of the House)."},
  {kind:"info",txt:"Arm wrestling and copper for the beggar in Varnia are only mentioned by Game8. Game8 and the game data assign the fight against Kharzek to step 12 (German \"Der Drahtzieher\"), not step 6."}
 ],
 suchbegriffe:["beyond the margins","beyond the margins walkthrough","kliff dlc quest","kliff dlc series","a moment of rest","a familiar face","guiding lessons","where rumors begin","the witches of the east","the mastermind","veil of darkness","the cartographer's path","path of the mapmaker","sebastian","matthias","andrew","t'rukan","monk leader","varnia"],
 quellen:[{t:"Game8: Beyond the Margins",url:"https://game8.co/games/Crimson-Desert/archives/635797",datum:"2026-11-14"},{t:"Game8: all DLC quests",url:"https://game8.co/games/Crimson-Desert/archives/635794",datum:"2026-11-14"},{t:"Whisper of the House: Beyond the Margins",url:"https://www.whisperofthehouse.com/crimson-desert/beyond-the-margins",datum:"2026-11-14"},{t:"game data (gaming.tools): The Mastermind",url:"https://crimsondesert.gaming.tools/de/quests/mission_mapmakerstory_kliff_mapmaker",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"jenseits-der-raender", h3:"Beyond the Margins: solution for all 13 steps"}},
{slug:"schicksalhafte-begegnung", de:"Fateful Encounter", en:"Fateful Encounter", art:"quest", rang:2,
 sec:"dlc-quests", ziel:"dlc-q-forged-resolve",
 kurz:"Sixth step of Oongka's DLC line German \"Geschmiedete Entschlossenheit\". Vargus' device has moved Oongka into Marni's estate; via a candle puzzle, a book, a picture frame and a false floor you reach Marni's secret lab.",
 voraussetzung:["main quest End of the Journey completed, Forged Resolve questline tracked in the journal","Steps A New Path through The Cracked Door done: door puzzle solved (max. 15 moves) and Vargus' device used"],
 schritte:[
  {t:"Candles at the Iron Gate",d:"Look at the six candles with sun and moon symbols on the wall in front of the iron gate. Light the three candles at the top, bottom right and bottom left; the others stay unlit. The gate opens."},
  {t:"To the Dining Table",d:"Go through the gate to the dining table until a cutscene starts. Afterwards Marni's flying butler guides you."},
  {t:"Follow the Butler",d:"Follow him outside and examine the fuel tank and the machines.",conf:"single source"},
  {t:"Get the Yellow Book",d:"Go back into the house and, on the second floor, to the dresser between the suits of armor. Take the yellow book with you."},
  {t:"Open the Secret Room",d:"Aim at the bookshelf in the upper right hallway until the insert action (Plant, EN) appears, and insert the book. The secret room opens."},
  {t:"Crooked Picture Frame",d:"On the ground floor, find the crooked picture frame under the stairs and use it."},
  {t:"False Floor",d:"Go into the empty room and look for the false floor in the southwest. Fall through it; Marni's secret lab is below."}
 ],
 belohnung:["Crafting recipe: Reinforced Hand Cannon"],
 hinweise:[
  {kind:"warn",txt:"Just reading the book is not enough. Aim at the upper right bookshelf until the insert action appears (Game8, Whisper of the House)."},
  {kind:"info",txt:"Candle puzzle in short: light the three candles at 12, 4 and 8 o'clock. Xboxplay describes it as top candle on, neighbors off, then alternating."},
  {kind:"info",txt:"Start location of the line: Game8 names Oongka's workshop in Greymane Camp (where you talk to Wynstan), Whisper of the House a workshop in northwestern Pailune. The journal shows the way."},
  {kind:"info",txt:"Next comes Scattered Fragments: Collect the materials for the Improved Fatum Hand Cannon in the lab."}
 ],
 suchbegriffe:["fateful encounter","fateful encounter solution","marnis anwesen","marni's manor","candle puzzle","candle puzzle iron gate","candle puzzle","locked iron gate","iron gate","yellow book","bookshelf","crooked picture frame","crooked picture frame","secret room","false floor","marni's secret laboratory","forged determination","forged resolve","oongka","reinforced hand cannon"],
 quellen:[{t:"Game8: Forged Resolve",url:"https://game8.co/games/Crimson-Desert/archives/636231",datum:"2026-11-14"},{t:"Xboxplay: Locked Iron Gate",url:"https://xboxplay.games/crimson-desert/how-to-find-a-way-past-the-locked-iron-gate-in-crimson-desert-77129",datum:"2026-11-14"},{t:"Whisper of the House: Forged Resolve",url:"https://www.whisperofthehouse.com/crimson-desert/forged-resolve",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"charting-the-unknown", h3:"Fateful Encounter: Solution (Marni's Estate)"}},
{slug:"neuer-elan", de:"Renewed Vitality", en:"Renewed Vitality", art:"quest",
 sec:"dlc-quests", ziel:"dlc-q-renewed-vitality",
 kurz:"Two-part DLC faction quest of the Greymanes. Read the notice about the Scheitheim Sawmill in Hernand, lease the sawmill, and raise its operation to Renown Lv. 3.",
 voraussetzung:["Greymanes faction quest A Rumor at the Trading Post of the Gold Leaf Merchant Guild completed (fourth part of United Will)","Enough Camp funds for the lease (15,000 per Xboxplay)"],
 schritte:[
  {t:"Read the notice",d:"Go to the notice board in Hernand and read the notice about the Scheitheim Sawmill. This completes the first part, The Idle Saw Blades."},
  {t:"Lease the sawmill",d:"Open the world map, select the Scheitheim Sawmill in the Facilities tab, and sign the lease. This starts part 2, Saw Blades Spinning Again."},
  {t:"Set up operations",d:"Go to the sawmill and start management. Assign companions, set up the workstations, and set goods and prices."},
  {t:"Open the shop",d:"Open the shop. Customers come, your companions take orders and deliver."},
  {t:"Increase popularity",d:"For Lv. 2: Activate Wood Synergy 1 (EN), read the book The Courtesy of Waiting (EN), build a Standing Table (EN), and satisfy three customers. For Lv. 3: Read The Nature of Planks (EN), build a Plank Workbench (EN) and a Plank Box (EN), and sell ten goods made from planks.",conf:"single source"},
  {t:"Completion",d:"With Renown Lv. 3, Saw Blades Spinning Again is complete. The management menu shows the current tasks at any time."}
 ],
 belohnung:["The Lease of Scheitheim Sawmill","Facility items, for example Rustic Workbench, Lumber Storage, Blast Furnace, Loom and Anvil (game data)","Per Game8, the quest unlocks the remaining leasable facilities in Pywel","Per Xboxplay only: a crafting book, Architect's Leather Gloves and passive income"],
 hinweise:[
  {kind:"info",txt:"New Vigor is a single questline with two parts (The Idle Saw Blades, Saw Blades Spinning Again), even though the wiki mentions it in several places."},
  {kind:"warn",txt:"If workstations and storage are too close together, workers get stuck. Leave space between them (Xboxplay)."},
  {kind:"info",txt:"The fastest way to collect camp supplies is through dispatches (Xboxplay). Prices that are too high anger customers, prices that are too low reduce profit; Renown rises through sales and the tasks in the management menu (Game8)."}
 ],
 suchbegriffe:["renewed vitality","new vigor quest","the stationary saw blades","rotating saw blades again","the stilled saw","the saw turns again","scheitheim sawmill","scheitheim sawmill","timberham sawmill","lease sawmill","lease facility","popularity","popularity","popularity","architect's leather gloves","architect's leather gloves"],
 quellen:[{t:"Game8: Managing facilities",url:"https://game8.co/games/Crimson-Desert/archives/636169",datum:"2026-11-14"},{t:"Game8: all DLC quests",url:"https://game8.co/games/Crimson-Desert/archives/635794",datum:"2026-11-14"},{t:"Xboxplay: The Saw Turns Again",url:"https://xboxplay.games/crimson-desert/how-to-complete-the-saw-turns-again-quest-in-crimson-desert-77231",datum:"2026-11-14"},{t:"Game data (gaming.tools): Rotating Saw Blades Again",url:"https://crimsondesert.gaming.tools/de/faction-quests/mission_graymane_management_timberhamsawmill_operation",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"charting-the-unknown", h3:"New Vigor: Solution (Scheitheim Sawmill)"},
 links:[{sec:"dlc",ziel:"dlc-b-leben"}]},
{slug:"grabstaette-des-schweigens", de:"Silent Burial Ground", en:"Silent Burial Ground", art:"location",
 sec:"dlc-quests", ziel:"dlc-q-beyond-the-margins",
 kurz:"Hidden combat location in Kliff's DLC questline Beyond the Edges: In the step The Puppeteer, Kharzek, the Antumbra Grand Archon, waits there. The entrance only opens after the five tasks in the sandstorm.",
 voraussetzung:["Questline Beyond the Edges played through to The Path Beyond the Sandstorm, all five tasks in the sandstorm completed","Tasks handed in to Sebastian, step The Mastermind is active"],
 schritte:[
  {t:"Travel to the burial ground",d:"Follow Antumbra's tracks to a location that is not on the map. Per Game8, it lies west of the sandstorm area.",conf:"single source"},
  {t:"Defeat the guards",d:"Defeat the enemies in front of the sealed entrance. The gates then open on their own, there is no key and no door puzzle."},
  {t:"Go inside",d:"Go inside until a cutscene starts. The fight against Kharzek begins afterward."},
  {t:"Defeat Kharzek",d:"Kharzek often changes position and can break your target lock. Counter after his attacks, don't chase him, and keep stamina ready for dodging.",conf:"single source"},
  {t:"Reward and return",d:"After the victory, take the Abyss Artifact and Enforcer of Revelation and return to Sebastian (The Cartographer's Path)."}
 ],
 belohnung:["Abyss Artifact","Executor of Revelation (Abyss Gear)","Scouting report on the Silent Burial Ground and a memory fragment (game data)"],
 hinweise:[
  {kind:"warn",txt:"If the gates stay closed, check that all five Sandstorm tasks have been turned in to Sebastian and the enemies in front of the entrance are defeated (Showgamer, Xboxplay)."},
  {kind:"info",txt:"Game8 and the game data assign the fight to the step The Mastermind; Showgamer counts it as part of the story of The Path Beyond the Sandstorm, because The Mastermind follows directly after it."},
  {kind:"info",txt:"The game text calls the enemy Kharzek, the Antumbra Grand Archon; in this wiki's boss list he is called Antumbra Archon, Kharzek."}
 ],
 suchbegriffe:["silent burial ground","open silent burial ground","how to open silent burial ground","kharzek","defeat kharzek","archon of antumbra","antumbra grand archon","antumbra-archon","the mastermind","veil of darkness","gates won't open","executor of revelation","revelation's end"],
 quellen:[{t:"Game8: Beyond the Margins",url:"https://game8.co/games/Crimson-Desert/archives/635797",datum:"2026-11-14"},{t:"Showgamer: Silent Burial Ground",url:"https://showgamer.com/en/guides/7089-gayd-crimson-desert-kak-otkryt-bezmolvnyy-mogilnik",datum:"2026-11-14"},{t:"Whisper of the House: Beyond the Margins",url:"https://www.whisperofthehouse.com/crimson-desert/beyond-the-margins",datum:"2026-11-14"},{t:"game data (gaming.tools): The Mastermind",url:"https://crimsondesert.gaming.tools/de/quests/mission_mapmakerstory_kliff_mapmaker",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"charting-the-unknown", h3:"Silent Burial Ground: how to get in"},
 links:[{sec:"dlc-kampf",ziel:"[data-dlc-k=\"Kharzek, Archon of Antumbra\"]"}]},
{slug:"stadt-im-wandel", de:"The Evolving City", en:"The Evolving City", art:"quest",
 sec:"quests", tab:"mq", ziel:"mq-epilog",
 kurz:"Short main quest in the epilogue End of the Journey. Travel to Delesyia and view a memory of Marni with the Visione Helm.",
 voraussetzung:["Epilogue main quest A New Beginning completed","Own the golden Visione Helm (Lion's Mane Watchtower near Hernand, main quest Memory Fragment)"],
 schritte:[
  {t:"Travel to Delesyia",d:"Travel to the capital Delesyia and go to the castle."},
  {t:"Put on the helm",d:"Wear the Visione Helm. With the helm on, the guards at the castle gate let you in."},
  {t:"Select a memory",d:"Select the Visione Helm in the equipment menu to open the list of memories (Recollections, EN). In the Delesyia tab, open the first entry, Visione.",conf:"single source"},
  {t:"View the memory",d:"Let the memory play to the end; a record from Marni appears. This completes Evolving City."}
 ],
 belohnung:["None"],
 hinweise:[
  {kind:"info",txt:"Evolving City is one of the eight tasks of End of the Journey: A New Beginning, Peace in Hernand, The Unyielding Shields, The Heart of Pywel, The Eternal Flame, Evolving City, The Edge of the Desert and New Horizons (Game8)."},
  {kind:"info",txt:"Only PowerPyx describes the castle gate and menu path in detail; Game8 says more briefly to wear the Visione Helm in the castle and read the memory about its secrets."}
 ],
 suchbegriffe:["evolving city","the evolving city","evolving city solution","visione helm","visione-helm","visione recollection","recollections","recollection delesyia","delesyia castle","delesyia castle gate","marni recording","epilogue end of the journey"],
 quellen:[{t:"PowerPyx: Evolving City",url:"https://www.powerpyx.com/crimson-desert-evolving-city-walkthrough/",datum:"2026-11-14"},{t:"Game8: Journey's End",url:"https://game8.co/games/Crimson-Desert/archives/591746",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"main quests", h3:"Evolving City: Solution"},
 links:[{sec:"chapters",ziel:"ch-epilogue"}]},
{slug:"ein-mysterioeser-angriff", de:"Unidentified Attack", en:"Unidentified Attack", art:"quest", rang:3,
 sec:"dlc-quests", ziel:"dlc-q-forged-resolve",
 kurz:"Final step of Oongka's DLC questline Forged Resolve. In Greymane Camp you hear about the attack on Yann's wagon; in the desert the Stoneback Crab Scrap Queen and then Iron Tyrant Harkan await.",
 voraussetzung:["Main quest End of the Journey completed and played from Forged Resolve to The Engineer's Path","Oongka's Improved Hand Cannon and the gear from the questline (Whisper of the House)"],
 schritte:[
  {t:"Talk to Wynstan",d:"Go to Wynstan in Greymane Camp, who is talking with Marius, and listen to what happened to Yann."},
  {t:"Travel to the desert",d:"Travel to the Crimson Desert region and follow the quest marker to Yann's abandoned wagon. An enemy emerges from the sand."},
  {t:"Defeat the Scrap Metal Queen",d:"The Stoneback Crab Scrap Queen is a machine with lasers and missiles. Climb onto her back and hit the weak points (Game8); the upgraded hand cannon helps (Whisper of the House)."},
  {t:"Send the rockets back",d:"Catch her missiles with Veil of Wind and send them back; this quickly fills her stun gauge.",conf:"single source"},
  {t:"Defeat Iron Tyrant Harkan",d:"Right after the machine, you fight Harkan. The quest is only complete once he is defeated."}
 ],
 belohnung:["Abyss Artifact","Trajectory of Radiance (Abyss Gear)","A Memory Fragment of the Battle (game data)"],
 hinweise:[
  {kind:"warn",txt:"Defeating the Scrap Queen does not end the quest, Harkan follows immediately (Game8, Whisper of the House)."},
  {kind:"info",txt:"Location: Game8 names the northeast of the Crimson Desert region near Yann's wagon, Whisper of the House the vicinity of the Sunrest Ruins (EN). Both may refer to the same spot; the quest marker is authoritative."},
  {kind:"info",txt:"Per Game8 only: Harkan's spells knock you back far. Don't stay close for too long and use the hand cannon from a distance."}
 ],
 suchbegriffe:["unidentified attack","a mysterious attack solution","scrap metal queen of the stoneback crabs","scrap metal queen","scrap metal queen","stoneback crab","iron tyrant harkan","iron tyrant harkan","harkan","yann's wagon","yann","trajectory of radiance","radiant flash","forged determination","forged resolve","oongka"],
 quellen:[{t:"Game8: Forged Resolve",url:"https://game8.co/games/Crimson-Desert/archives/636231",datum:"2026-11-14"},{t:"Whisper of the House: Forged Resolve",url:"https://www.whisperofthehouse.com/crimson-desert/forged-resolve",datum:"2026-11-14"},{t:"Game data (gaming.tools): A Mysterious Attack",url:"https://crimsondesert.gaming.tools/de/quests/mission_engineerstory_hunt_sandmachine",datum:"2026-11-14"},{t:"Game8: all DLC quests",url:"https://game8.co/games/Crimson-Desert/archives/635794",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"charting-the-unknown", h3:"A Mysterious Attack: Solution"},
 links:[{sec:"dlc-kampf",ziel:"[data-dlc-k=\"Scrap Metal Queen Stoneback Crab\"]"},{sec:"dlc-kampf",ziel:"[data-dlc-k=\"Iron Tyrant Harkan\"]"}]},
/* LOES-PFLICHT Ende */
];
const LOESUNGEN_KUER = [
/* LOES-KUER Anfang */
{slug:"abalone", de:"Abalone / Giant Abalone", en:"Abalone / Giant Abalone", art:"item",
 sec:"gatherables", ziel:null, ort:".gt-xref",
 kurz:"Abalone is a seafood and cooking ingredient that comes as regular Abalone and as the larger Giant Abalone. No checked source names a fixed location; what you need it for is mainly what is confirmed.",
 voraussetzung:["No quest and no tool named in the sources"],
 schritte:[
  {t:"Gather regular Abalone",d:"Per the game text, it clings tightly to rocks and feeds on kelp and algae. No checked source names a fixed gathering spot. th.gl also lists it as a rare reward of the Shellfish gathering mission (1 to 2 pieces, 10 percent chance).",conf:"single source"},
  {t:"Gather Giant Abalone",d:"Per the game text, it lives on deep-sea reefs and clings so tightly to the rock that prying it loose is laborious. An exact location is not recorded.",conf:"single source"},
  {t:"Cook Abalone Porridge",d:"Regular Abalone is the main ingredient for Abalone Porridge. The abundant tier needs 8 Abalone, 12 Water, 4 Salt, 8 Grain and 4 Mushrooms in the cooking pot. Abalone is also used in the Blanched Seafood Platter and counts as a shellfish for Grilled Shellfish."},
  {t:"Brew Luftis' Elixir",d:"You need Giant Abalone mainly in the cauldron: Luftis' Elixir made from 3 Giant Abalone, 3 Giant Turban Snails, 5 Sea Plants and 1 Empty Bottle increases max breath for 3 minutes. For Luftis' Lesser Elixir, 2 Giant Abalone, 2 Sea Plants and 1 Empty Bottle are enough.",conf:"single source"}
 ],
 belohnung:["Cooking ingredient, not a quest reward"],
 hinweise:[
  {kind:"info",txt:"Location not recorded: th.gl only describes the habitat, Fextralife has no page on Abalone, and the PowerPyx fish guide does not list it."},
  {kind:"info",txt:"Packed Premium Abalone is a trade good for sea trading (Island Trading Post on Xamaca Island, 3,161 Camp Supplies per th.gl) and is not the same as the ingredient."}
 ],
 suchbegriffe:["abalone","riesen-abalone","giant abalone","abalone porridge","abalone porridge","abundant abalone porridge","luftis elixir","seafood","shellfish","shellfish gathering mission"],
 quellen:[{t:"th.gl: Giant Abalone",url:"https://crimsondesert.th.gl/de/db/materials/item_rare_collect_giantabalone",datum:"2026-11-14"},{t:"th.gl: Abalone",url:"https://crimsondesert.th.gl/db/materials/item_rare_collect_abalone",datum:"2026-11-14"},{t:"Materia Crafting: Abalone",url:"https://www.materia-crafting.com/crimson-desert/abalone",datum:"2026-11-14"}],
 conf:"single source", seo:{seite:"crafting", h3:"Abalone: location and uses"}},
{slug:"hologramm-projektor", de:"Hologram Projector", en:"Hologram Projector", art:"item",
 sec:"crafting", ziel:null, ort:".r2b1-news",
 kurz:"Hologram Projector is called Hologramm-Projektor in the German game. You get it from Fortune Seeker Merrick and need it for the Kuku Communication Backpack 999K, which summons a holographic vendor.",
 voraussetzung:["Fight against Glücksritter Merrick at the fortress in the Red Mountains (faction quest Where Greed Takes Root, EN)","For crafting: backpack blueprint and access to the Kilnden workshop (from Chapter 4)"],
 schritte:[
  {t:"Defeat Merrick",d:"Fortune Seeker Merrick is an optional boss in golden armor at the fortress in the Red Mountains. The Hologram Projector is the guaranteed reward of his mission (100 percent)."},
  {t:"Obtain blueprint",d:"Witch Areciel sells the Blueprint: Kuku Bird Communication Backpack for 999 Silver. The wiki data lists a second way: the blueprint as a reward of the Sanctum of Ascension mission."},
  {t:"Craft backpack",d:"The Kuku Communication Backpack 999K requires 1 Kuku Backpack, 1 Electric Component, 1 Hologram Projector, 1 Image of Atonement and 100 Gears."},
  {t:"Call Vendor",d:"Equip the backpack and activate it. A holographic vendor appears, where you can buy and sell on the go."}
 ],
 belohnung:["Hologram Projector x1","With it: Kuku Transmission 999K Pack with portable Vendor"],
 hinweise:[
  {kind:"info",txt:"Cooldown unresolved: the wiki data (questlog) gives about 30 minutes, Nerdschalk about 50 minutes."},
  {kind:"info",txt:"Station open: the wiki and Nerdschalk name the Kilnden Workshop near Grimnir, gaming.tools names the Kuku Iron Pot."}
 ],
 abgrenzung:"The holograms in the Abyss, where Kliff learns abilities by observing, are something different.",
 suchbegriffe:["hologram projector","hologram projector german","hologramm-projektor","hologram projector","merrick","glücksritter merrick","knight of fortune","kuku transmission 999k pack","kuku transmission 999k pack","holographic vendor","summon vendor"],
 quellen:[{t:"th.gl: Hologram Projector",url:"https://crimsondesert.th.gl/de/db/materials/item_boss_reward_summonmerchant",datum:"2026-11-14"},{t:"gaming.tools: Hologram Projector",url:"https://crimsondesert.gaming.tools/items/boss_reward_summonmerchant",datum:"2026-11-14"},{t:"Nerdschalk: Kuku Transmission 999K Pack",url:"https://nerdschalk.com/crimson-desert-ultimate-guide-to-summoning-merchant-anywhere-with-kuku-transmission-999k-pack-location-and-crafting-explained/",datum:"2026-11-14"},{t:"GamerGuides: Kuku Transmission 999K Pack",url:"https://www.gamerguides.com/crimson-desert/database/kuku-items/pack/kuku-transmission-999k-pack",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"crafting", h3:"Hologram Projector in German: German \"Hologramm-Projektor\""}},
{slug:"eisresistenz", de:"Ice Resistance", en:"Ice Resistance", art:"topic",
 sec:"food", ziel:null, ort:".fd-xref",
 kurz:"Ice Resistance protects against cold: in cold areas, Kliff otherwise uses more stamina and recovers more slowly. You get it through food, drinks, cloaks, armor and the Abyss Gear Frost Veil.",
 voraussetzung:["For Abyss Gear in armor: Witches unlocked"],
 schritte:[
  {t:"Detect cold",d:"The temperature bar at the minimap shows how cold it is. The lower it drops, the more stamina the cold costs."},
  {t:"Early: Hernandian Nobility Cloak",d:"Buy in the Hernand Castle contribution shop for 19 contribution points; it gives Ice Resistance level 3. The points come from side quests in Hernand."},
  {t:"Food and drink",d:"Clear Soup gives level 2, Fish Porridge level 4. Per the game data, Clear Soup lasts 30 seconds and Fish Porridge 60 seconds, dishes with level 6 last 90 seconds. Beer and teas, especially Honey Tea, also help."},
  {t:"Armor: Frostcurse Plate Armor",d:"Located in Mistshard Cave in the Smoking Lands of Demeniss near Mount of Dead Fire, behind a waterfall. Use a thrust attack through the waterfall, smash the rock behind it and open the chest. It gives level 7, but cannot be upgraded."},
  {t:"More protection: Frostveil",d:"Socket the Abyss Gear Frostward into armor pieces; Frostward I, II and III give level 1, 2 and 3, Greater Frostward gives level 5."},
  {t:"Final tier: Cold-Resistant Kuku Armor",d:"Frostcursed Plate Armor can be crafted into Kuku Ice-Resistant Armor, with Ice Resistance level 10 per the game data.",conf:"single source"}
 ],
 belohnung:["Less stamina loss in the cold, protection from freezing at high levels"],
 hinweise:[
  {kind:"info",txt:"Levels per the game data: from level 5, normal cold no longer affects you; from level 10, the onset of freezing stays away too; level 15 makes you immune to freezing. Each level also lowers ice damage by 5%. Level 4 is not enough yet."},
  {kind:"warn",txt:"In extremely cold areas, health also drains continuously, per Kamigame. Campfires warm you up."}
 ],
 suchbegriffe:["ice resistance","ice resistance","eis-resistenz","ice resistance","cold resistance","cold protection","cold","frost","frostcurse","frostveil","frostward","hernandian nobility cloak","fish porridge","clear soup","honey tea","cold-resistant kuku armor"],
 quellen:[{t:"GameRant: Ice Resistance",url:"https://gamerant.com/crimson-desert-ice-protection-resistance-frost/",datum:"2026-11-14"},{t:"GameRant: Frostcursed Armor Set",url:"https://gamerant.com/crimson-desert-frostcursed-armor-set-locations/",datum:"2026-11-14"},{t:"Gfinity: Frostcursed Armor Set",url:"https://www.gfinityesports.com/article/how-to-get-the-frostcursed-armor-set-in-crimson-desert",datum:"2026-11-14"},{t:"Kamigame: Cold and Ice Resistance",url:"https://kamigame.jp/crimsondesert/page/418385611070637859.html",datum:"2026-11-14"},{t:"ConsolePulse: Kuku armors",url:"https://www.consolepulse.com/multiplatform/crimson-desert/guides/crimson-desert-kuku-armor-blueprints-patch-1-13",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"crafting", h3:"Ice Resistance: gear and food against cold"}},
{slug:"harpunengewehr", de:"Harpoon Gun", en:"Harpoon Gun", art:"item",
 sec:"dlc-ausruestung", ziel:"[data-item-id=\"Harpoon Gun\"]",
 kurz:"The harpoon in the Charting the Unknown DLC is the Harpoon Gun, a ranged weapon for underwater combat. You get it in the Greymanes questline A Wider World (quest Where the Wind Blows), and since patch 2.05.00 also from the vendor.",
 voraussetzung:["DLC Charting the Unknown","Chapter 3 Howling Hill completed and camp expanded (start of the Ocean questline)"],
 schritte:[
  {t:"Start the questline",d:"After Chapter 3 and the camp expansion, the Greymanes questline A Wider World starts with the step The Call Beyond the Horizon."},
  {t:"Complete Where the Wind Blows",d:"The ship for the journey is ready: watch for news in the port town and set sail. The Harpoon Gun is the reward."},
  {t:"Equip",d:"Kliff, Damiane and Oongka can equip it, it has 5 Abyss Gear sockets.",conf:"single source"},
  {t:"Buy again",d:"Since patch 2.05.00 (13.11.2026), vendors at sea fishing spots sell the Harpoon Gun once you have obtained it."}
 ],
 belohnung:["Harpoon Gun x1 (ATK 40 at +10)"],
 hinweise:[
  {kind:"info",txt:"Game8 lists the gun once as a reward for Where the Wind Blows and once as a reward for the whole questline."},
  {kind:"info",txt:"Patch 2.05.00 fixed sea serpents not being hit by the Harpoon Gun."},
  {kind:"warn",txt:"Use carefully when taming the Shark: too much damage kills the Shark."}
 ],
 abgrenzung:"The Harpoon Spear is its own polearm weapon, its location is not recorded. Harpoon Smithy Halbert is a location in Pailune.",
 suchbegriffe:["harpoon","harpoon","harpoon gun","harpoon gun","harpoon spear","where the wind blows","where the wind blows","a wider world","a wider world","fishing spot vendor"],
 quellen:[{t:"Game8: Harpoon Gun",url:"https://game8.co/games/Crimson-Desert/archives/635833",datum:"2026-11-14"},{t:"Game8: DLC faction quests",url:"https://game8.co/games/Crimson-Desert/archives/635794",datum:"2026-11-14"},{t:"Power Up Gaming: Shark Mount",url:"https://powerupgaming.co.uk/2026/10/31/how-to-tame-shark-mount-in-crimson-desert-charting-the-unknown/",datum:"2026-11-14"},{t:"PSU: Patch 2.05.00",url:"https://www.psu.com/news/crimson-desert-update-2-05-00-brings-multiple-fixes-for-combat-controls-ui-full-patch-notes-listed/",datum:"2026-11-14"},{t:"Patchbot: Patch 2.05.00",url:"https://patchbot.io/games/crimson-desert/articles/2229-patch-notes-version-20500",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"charting-the-unknown", h3:"Harpoon: getting the Harpoon Gun"}},
{slug:"der-rachegeist-der-durch-das-meer-treibt", de:"A Vengeful Spirit at Sea", en:"A Vengeful Spirit at Sea", art:"quest",
 sec:"dlc-quests", ziel:"dlc-q-cave-of-sorrow",
 kurz:"Only step of the Ocean faction quest Cave of Sorrow on Bergel Island: A wailing cry comes from a dark cave, where you defeat the ghost Rohan Cooper.",
 voraussetzung:["DLC Charting the Unknown","Step Ancient Catastrophe completed (the fight against Leviakan in the Mist Sea questline)"],
 schritte:[
  {t:"To the Cave of Sorrow",d:"On Bergel Island south of Delesyia, go to the Cave of Sorrow; the quest marker shows the way."},
  {t:"Defeat Rohan Cooper",d:"In the cave, the restless ghost of Rohan Cooper appears, son of a naval officer from Demeniss. Defeat him, after which the sobbing in the cave falls silent."},
  {t:"Pick up the artifact",d:"After the fight, pick up the artifact. Only then do you get the Abyss Artifact and the 5 Ancient Relics.",conf:"single source"}
 ],
 belohnung:["Naval Officer Armor","Mirage Cascade (Abyss Gear)","Abyss Artifact and 5 Ancient Relics","Note from Rohan Cooper and knowledge entries on Rohan Cooper and the spirits"],
 hinweise:[
  {kind:"info",txt:"We did not find the fight sequence in any accessible source."},
  {kind:"info",txt:"The Cave of Sorrow belongs to the island dwellers faction (Keepers of the Abandoned Islands, EN) in the Ocean."}
 ],
 abgrenzung:"The roar from Bergel Island in the Sea of Fog questline leads to the fight against Leviathan (Ancient Catastrophe). Cave of Sorrow is a separate quest that only starts afterward.",
 suchbegriffe:["a vengeful spirit at sea","vengeful spirit","vengeful spirit","the vengeful spirit drifting through the sea","cave of sorrow","cave of sorrow","rohan cooper","bergel","bergel island","naval officer armor","trugbild-kaskade"],
 quellen:[{t:"gaming.tools: A Vengeful Spirit at Sea",url:"https://crimsondesert.gaming.tools/faction-quests/mission_oceanstory_vergelisland_rohancooper_boss",datum:"2026-11-14"},{t:"Game8: DLC faction quests",url:"https://game8.co/games/Crimson-Desert/archives/635794",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"charting-the-unknown", h3:"A Vengeful Spirit at Sea: Solution"}},
{slug:"fremde-werkstatt", de:"Unfamiliar Workshop", en:"Unfamiliar Workshop", art:"quest", rang:1,
 sec:"dlc-quests", ziel:"dlc-q-forged-resolve",
 kurz:"Third step of Oongka's DLC questline Forged Resolve: Oongka arrives at the Scholastone Institute, meets the Dean and Vargus, and gets the broken Power Regulator (EN) running again with a button sequence.",
 voraussetzung:["Main quest End of the Journey completed, play as Oongka","Steps A New Path and To Scholastein completed"],
 schritte:[
  {t:"Meet the Dean",d:"Visit Dean Grundir at the Scholastein Institute."},
  {t:"Talk to Vargus",d:"Then talk to Vargus."},
  {t:"Examine the device",d:"Examine the broken Power Regulator (EN). On PS5, hold L1 to aim at it and press Square to operate it."},
  {t:"Enter the button sequence",d:"The device has two rows of buttons, rows counted from the top and columns from the left. Press: row 2 column 1, row 1 column 3, row 2 column 3, row 1 column 4, row 1 column 5. You don't need the two damaged buttons."},
  {t:"Cutscene",d:"After the fifth button, the device starts up again and a cutscene plays. Continue with Clumsy Hands, Firm Will."}
 ],
 belohnung:["No item of its own in this step, the questline later gives the Improved Fatum Hand Cannon, among others"],
 hinweise:[
  {kind:"warn",txt:"Don't press any extra buttons: only the five buttons of the sequence are needed; extra presses are the most common mistake per Whisper of the House."},
  {kind:"info",txt:"Per Gaming Deputy, the Dean is in the archive, Vargus in the amphitheater, and the device is in the annex."},
  {kind:"info",txt:"No checked source lists the buttons for PC and Xbox."}
 ],
 abgrenzung:"Strange Workshop is not a separate location, but a quest step at the Scholastone Institute. The questline begins earlier in a workshop, per Game8 in Greymane Camp, per Whisper of the House in northwest Pailune.",
 suchbegriffe:["strange workshop","unfamiliar workshop","power regulator","power regulator puzzle","operate the power regulator","button sequence","scholastein","scholastein-institut","dean grundir","vargus","forged determination","forged resolve","oongka"],
 quellen:[{t:"GameRant: Power Regulator",url:"https://gamerant.com/crimson-desert-operate-power-regulator-restore-function-puzzle/",datum:"2026-11-14"},{t:"Game8: DLC faction quests",url:"https://game8.co/games/Crimson-Desert/archives/635794",datum:"2026-11-14"},{t:"Whisper of the House: Forged Resolve",url:"https://www.whisperofthehouse.com/crimson-desert/forged-resolve",datum:"2026-11-14"},{t:"Gaming Deputy: Régulateur de puissance",url:"https://www.gamingdeputy.com/france/crimson-desert-regulateur-de-puissance-2/",datum:"2026-11-14"},{t:"Gaming Deputy: Forged Resolve",url:"https://www.gamingdeputy.com/france/crimson-desert-forged-resolve-soluce-oongka/",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"charting-the-unknown", h3:"Foreign Workshop: solution with Power Regulator puzzle"}},
{slug:"ruestung-der-leere", de:"Void Armor Set (Knight of Void)", en:"Void Armor Set (Knight of Void)", art:"item", chip:true,
 sec:"armorsets", ziel:"[data-s^=\"void-set (knight of void)\"]",
 kurz:"This is what guides call the five Void plate pieces from the DLC Charting the Unknown, plus the Void Longsword. Armor and sword come from the boss Void Knight, the other four pieces are in hidden facilities with traps and levers.",
 voraussetzung:["DLC Charting the Unknown","Recommended for helm and cloak: play Kliff's Beyond the Edges questline, which makes the sandstorm easier to cross"],
 schritte:[
  {t:"Plate armor and longsword (Buried Corridor, EN)",d:"At a large cliff by the sea in the Trivana Strait, on the map roughly above the R in the Crimson Desert lettering. The entrance is an illusion in the rock, just walk through it. Pass the traps along the corridor, pull the lever on the left at the end and defeat the Void Knight. It drops the Void Longsword, the chest with the plate armor is in a side room of the boss hall."},
  {t:"Plate helm (Forgotten City, EN)",d:"In the Ancestor's Wasteland, in the middle of the sandstorm area. In the round ruin, step on the loose stone slabs in the middle, the floor collapses. Below, pass tripwires and fire traps up to the grate gate, light the two lanterns in front of it and open the chest in the next room."},
  {t:"Plate cloak (Dried-Up Waterway)",d:"North of Urd'avah at the northeastern edge of the sandstorm. The square cave entrance in the west wall is openly visible. Glide over the spike pit or take the zipline, keep right, pass the fire trap and pull the lever on the left at the end. Behind it, the room with the chest opens."},
  {t:"Plate gauntlets (Room of Brass Shackles, EN)",d:"From the Merchant Realm Abyss Nexus east to the cliffs north of the Crimson Desert lettering. At the Bloodstone deposits, walk through the rock that looks like a cave entrance without an opening. Inside, pull the lever, glide over the water and dodge tripwires. Of the three lever doors at the end, open the right one, the others lead to trap rooms."},
  {t:"Plate boots (The Tomb Raider's Secret Chamber)",d:"West of Merchant Realm on the coast of the Trivana Strait, walk through the conspicuous rock in the west cliff. Go down the stairs and through the trap room, then past the electric iron balls (Game8 advises staying close to the wall). Then take the left door and pull the lever, the chest is in the opened room."}
 ],
 belohnung:["Void Plate Helm, Void Plate Armor, Void Plate Gauntlets, Void Plate Boots and Void Plate Cloak","Void Longsword (two-hander with the Abyss Gear Verdict of Ruin)"],
 hinweise:[
  {kind:"warn",txt:"Several entrances are illusions in the rock. Where a rock wall looks suspicious, just walk into it."},
  {kind:"info",txt:"No source names a set bonus. The stats of the individual pieces are listed under Armors."},
  {kind:"info",txt:"Game8 describes the plate armor chest in a barred side room, opened by one of two lanterns at the entrance. GameRant and KeenGamer mention a small room north of the hall center, probably the same one."}
 ],
 suchbegriffe:["void armor","void armor","void set","void armor set","knight of void","knight of void","void plate armor","void plate helm","void plate cloak","void plate gauntlets","void plate boots","void longsword","buried corridor","forgotten city","room of brass shackles"],
 quellen:[{t:"Game8: Void Armor Set",url:"https://game8.co/games/Crimson-Desert/archives/637024",datum:"2026-11-14"},{t:"GameRant: Knight of Void Armor Set",url:"https://gamerant.com/crimson-desert-knight-void-armor-set-locations/",datum:"2026-11-14"},{t:"KeenGamer: Knight of the Void Armor Set",url:"https://www.keengamer.com/articles/guides/crimson-desert-how-to-get-knight-of-the-void-armor-set/",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"armors", h3:"Void Armor: all locations"}},
{slug:"stab-und-flinkes-stossen", de:"Stab / Swift Stab", en:"Stab / Swift Stab", art:"skill",
 sec:"skills", ziel:"sk-kliff-stab",
 kurz:"Usually refers to Kliff's thrust skill Stab (EN) from the Endurance tree, which you have from the start. Its best-known upgrade is Flinkes Stoßen: a second hit right after a successful charged thrust.",
 voraussetzung:["Kliff character, stamina tree","Abyss Artifacts for the upgrade tiers"],
 schritte:[
  {t:"Insert staff",d:"On PS5 R1 and Triangle: Kliff winds up and thrusts forward quickly, the hit causes bleeding. Costs 40 Endurance.",conf:"single source"},
  {t:"Remove staff",d:"Stab has three levels. From level 2 you can learn Flinkes Stoßen and Aufspießender Stoß, from level 3 the Sprungstoß in the air."},
  {t:"Learn Swift Thrust, method 1",d:"Upgrade the staff to tier 2 and unlock Swift Thrust with an Abyss Artifact."},
  {t:"Learn Swift Thrust, method 2",d:"Free by observing: in the fight against the Riedteufel at the end of Chapter 3 (quest German \"Tanz mit dem Teufel\"), watch his quick thrust until the game reports the skill as learned."},
  {t:"Trigger Swift Thrust",d:"If the charged thrust hits, immediately press the attack button again (PS5: R1). Kliff follows up with a second attack, which costs 50 Endurance."}
 ],
 belohnung:["No items: new attacks in the stamina tree"],
 hinweise:[
  {kind:"info",txt:"The German name of the base skill is not confirmed: GamePro writes Stoßen, the German database crimsondesert.gg writes Stechen. The offshoots are called Flinkes Stoßen, Aufspießender Stoß, Sprungstoß and Phantom: Stoß."},
  {kind:"info",txt:"Since patch 1.07.00, Damiane and Oongka also have the Leaping Thrust."}
 ],
 suchbegriffe:["thrust","thrust skill","stab","stab","swift stab","swift thrust","impaling thrust","leaping thrust","reed devil","reed devil","observe","watch and learn"],
 quellen:[{t:"Game8: Swift Stab",url:"https://game8.co/games/Crimson-Desert/archives/587289",datum:"2026-11-14"},{t:"Fextralife: Swift Stab",url:"https://crimsondesertgame.wiki.fextralife.com/Swift+Stab",datum:"2026-11-14"},{t:"Fextralife: Stab",url:"https://crimsondesertgame.wiki.fextralife.com/Stab",datum:"2026-11-14"},{t:"PC Gamer: Observe abilities",url:"https://www.pcgamer.com/games/action/crimson-desert-observe-this-skill-in-action-to-learn-it",datum:"2026-11-14"},{t:"GamePro: Kliff build",url:"https://www.gamepro.de/artikel/crimson-desert-kliff-build,3450030.html",datum:"2026-11-14"},{t:"crimsondesert.gg: Kliff skill tree",url:"https://crimsondesert.gg/de/skill-tree/kliff",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"skills", h3:"Thrust skill: Staff (EN) and learning Swift Thrust"}},
{slug:"hai-zaehmen", de:"Shark (taming)", en:"Shark (taming)", art:"topic", chip:true,
 sec:"mounts", ziel:"[data-mn=\"Shark\"]",
 kurz:"Sharks are underwater mounts from the Charting the Unknown DLC. Stun a Shark with Force Palm, climb on and win the taming minigame, then summon it as a special mount.",
 voraussetzung:["Charting the Unknown DLC and ocean access (ocean questline after Chapter 3 Howling Hill and camp expansion)","Force Palm (Kliff learns it in Chapter 1)","Highest possible stamina, since the minigame costs a lot, and diving gear"],
 schritte:[
  {t:"Find a Shark",d:"Sharks are common in the ocean, there are no fixed spawn points. Many swim around the islands, e.g. near German \"Insel der roten Hänge\"."},
  {t:"Preferably without weapons",d:"Weapon damage can kill the Shark, after which it can no longer be tamed. Force Palm alone is the safest."},
  {t:"Stun with Force Palm",d:"When the Shark comes close with its snout, hit it with Force Palm until it is stunned."},
  {t:"Mount up and minigame",d:"Climb onto the stunned Shark. In the minigame, bring the camera behind the Shark and steer against its facing direction until the gauge is full. This costs a lot of Endurance."},
  {t:"Register and summon",d:"After that, the Shark is a permanent mount. Per Game8, you summon it via the Special Mounts (EN) tab of the mount selection."}
 ],
 belohnung:["Shark as permanent underwater mount"],
 hinweise:[
  {kind:"warn",txt:"Feeding does not tame Sharks."},
  {kind:"info",txt:"Power Up Gaming advises wearing the Shark down beforehand with the harpoon gun without killing it. Game8 advises against any use of weapons, the safe way is Force Palm only."},
  {kind:"info",txt:"Per Game8, you tame orcas the same way, and per KeenGamer the Golden Shark as well with Force Palm. The Hammerhead Shark is a separate, faster species."}
 ],
 suchbegriffe:["shark","tame shark","tame sharks","shark","shark mount","tame shark","underwater mount","force palm","force palm","swordfish","orca","golden shark","hammerhead shark"],
 quellen:[{t:"Game8: Tame Shark",url:"https://game8.co/games/Crimson-Desert/archives/636416",datum:"2026-11-14"},{t:"Game8: Underwater Mounts",url:"https://game8.co/games/Crimson-Desert/archives/635858",datum:"2026-11-14"},{t:"Game8: DLC faction quests",url:"https://game8.co/games/Crimson-Desert/archives/635794",datum:"2026-11-14"},{t:"Power Up Gaming: Shark Mount",url:"https://powerupgaming.co.uk/2026/10/31/how-to-tame-shark-mount-in-crimson-desert-charting-the-unknown/",datum:"2026-11-14"},{t:"KeenGamer: Golden Shark",url:"https://www.keengamer.com/articles/guides/crimson-desert-how-to-get-legendary-golden-shark-mount/",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"mounts", h3:"Tame Shark: step by step"}},
{slug:"unbekanntes-tier", de:"Mysterious Animals", en:"Mysterious Animals", art:"topic",
 sec:"pets", ziel:null, ort:"#legendary-pet-guide",
 kurz:"Mysterious Animals is a challenge category with five tasks: Hyazinthara and Uhrwerk-Adler have a confirmed procedure, plus, since 2.04.00, the three golden insects, for which only the names are confirmed.",
 voraussetzung:["Totem Pole of Binding (reward of the mission German \"Das Tor entriegeln\" from the Trembling Woods Ruins questline)","Food: Desert Melons for the Hyacinth Macaw, Quicksilver for the Iron Eagle"],
 schritte:[
  {t:"Hyacinth Macaw: location",d:"At the outpost camp at the Giant's Court above the Red Tree Forest near the Red River. Free the camp beforehand: PC Gamer considers this helpful, FinalBoss and Gfinity necessary for the bird to appear."},
  {t:"Hyacinth Macaw: taming",d:"Set up the Totem Pole of Bonding on the cliff east of the camp and place Desert Melons in it, each gives 15 trust. Bring 10 to 15 melons, because small birds eat some too. At 100 trust, take in the bird (EN Take In)."},
  {t:"Iron Eagle: location and time",d:"At the Falkenstein Ruins in eastern Delesyia, above the A of Delesyia on the map. The gear mechanism only runs briefly at dawn, approx. 4:45 to 5:00 in-game time per games.gg. The times vary by source, so better arrive early."},
  {t:"Iron Eagle: taming",d:"Set up the totem pole and place Mercury as feed, at least 20 pieces per games.gg and Gfinity. The detailed procedure is shown on the Iron Eagle card directly above."}
 ],
 belohnung:["One pet home with 10 additional pet slots per tamed animal (wiki data from questlog)"],
 hinweise:[
  {kind:"info",txt:"Often searched: German \"Die enthüllte Wahrheit\". A VULKK guide assigns Unknown Animal to the group The Truth Unveiled. The page was not accessible to us, and whether the group is called German \"Die enthüllte Wahrheit\" in the German game could not be confirmed from the game text."},{kind:"info",txt:"Per FinalBoss, tame the Hyazinthara first, because it may no longer appear after the Clockwork Eagle."},
  {kind:"info",txt:"The same VULKK guide lists three more tasks in this category since patch 2.04.00: Golden Butterfly, Golden Jewel Beetle and Golden Giant Beetle. Without a readable source, we list them here without locations."},
  {kind:"info",txt:"The Hyacinth Macaw spawns randomly, waiting can take a while."}
 ],
 suchbegriffe:["the truth unveiled","the truth unveiled","unknown animal","mysterious animals","challenge","challenge","hyacinth macaw","hyacinth macaw","uhrwerk-adler","iron eagle","clockwork eagle","pet home","totem pole of binding","desert melon","quicksilver"],
 quellen:[{t:"PC Gamer: Hyacinth Macaw",url:"https://www.pcgamer.com/games/action/crimson-desert-hyacinth-macaw-location-tame/",datum:"2026-11-14"},{t:"FinalBoss: Hyacinth Macaw",url:"https://finalboss.io/crimson-desert-how-to-tame-the-hyacinth-macaw",datum:"2026-11-14"},{t:"Gfinity: Hyacinth Macaw",url:"https://www.gfinityesports.com/article/how-to-get-the-hyacinth-macaw-pet-in-crimson-desert",datum:"2026-11-14"},{t:"Gfinity: Iron Eagle",url:"https://www.gfinityesports.com/article/how-to-find-and-tame-the-legendary-iron-eagle-in-crimson-desert",datum:"2026-11-14"},{t:"games.gg: Iron Eagle",url:"https://games.gg/de/crimson-desert/guides/crimson-desert-eisenadler-erhalten/",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"pets", h3:"Unknown Animal (The Truth Unveiled): solution"}},
{slug:"geschenke-fuer-hexen", de:"Witch Gifts", en:"Witch Gifts", art:"topic",
 sec:"romanze", ziel:"rom-geschenke",
 kurz:"Gifts first raise normal trust with the witches Elowen, Bari, Lyselia and Areciel. Witch's Ring and Gold Bar give the most; for the romance, only one gift per in-game day counts afterward.",
 voraussetzung:["Sanctum quests of the respective witch completed, gifts do not replace this","Who can marry witches is disputed: several guides name only Kliff, the game data allow the proposal for all three characters"],
 schritte:[
  {t:"Complete the witch's questline",d:"Only once the witch's Sanctum questline is completed can you flirt with her. Which quests exactly are required is stated differently by the sources for each witch."},
  {t:"Raise trust to 100",d:"Witch's Ring, Gold Bar and Mysterious Gift give 100 trust each with all four witches (game data). Antler Tea (recipe in the Witch's House at Crimson Lake) and fitting flower pots such as the Desert Cactus Pot give 20 each."},
  {t:"Only then flirt",d:"Flirt at 100 trust. Flirting too early loses 10 trust."},
  {t:"Care daily",d:"After the flirt, greet every in-game day, chat once and give a gift. More than one gift per day gives nothing for the romance, even a multi-gift counts only once."},
  {t:"Proposal",d:"With a full romance bar and completed romance quests, a proposal is possible. You can only be married to one person."}
 ],
 belohnung:["More trust, romance and finally marriage"],
 hinweise:[
  {kind:"warn",txt:"The point values above apply to normal trust. On the romance bar, per game data, the Mysterious Gift gives 20, the witch's favorite item 15, Witch's Ring and Gold Bar 10 each, Antler Tea and large potted plants 6 each."},
  {kind:"info",txt:"Witch's Ring: Areciel sells it for 500 Silver per the wiki data (questlog), GuideDragon states 25 Silver. It is also available as a reward for the fight against Goyen in Chapter 9."},
  {kind:"info",txt:"Gold Bar: Per game data, it gives 100 normal trust with all four witches and 10 at the extended level. GIGA gives the second value, GuideDragon and Game Overdrive the first."},
  {kind:"info",txt:"Per GuideDragon, marriage ends the romances with the other witches, and the wife's shop may be lost."}
 ],
 suchbegriffe:["gifts for witches","witches gifts","gift witch","witch gifts","witches' ring","witch's ring","gold bar","gold bar","mysterious gift","hirschgeweih-tee","desert cactus","trust","flirt","elowen","bari","lyselia","areciel","marry"],
 quellen:[{t:"GuideDragon: Marrying all 4 witches",url:"https://guidedragon.de/en/guides/crimson-desert-alle-4-hexen-heiraten-geschenke-vertrauen-flirten/",datum:"2026-11-14"},{t:"Game8: Romanze",url:"https://game8.co/games/Crimson-Desert/archives/584417",datum:"2026-11-14"},{t:"GIGA: Romance and marriage",url:"https://www.giga.de/games/crimson-desert-romanze-starten-beziehungen-beginnen-heiraten--01M66GXSGA89E1VD0ZE0T85WQ8",datum:"2026-11-14"},{t:"Game Overdrive: Lyselia",url:"https://gameoverdrive.com.br/crimson-desert-lyselia-romance-como-casar/",datum:"2026-11-14"},{t:"Nerdschalk: Witch's Ring",url:"https://nerdschalk.com/crimson-desert-witchs-ring-and-greymanes-earring-location-achieve-enlightenment-in-nest-of-valor-thinning-blade/",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"witches", h3:"Gifts for witches: what works"}},
{slug:"geschichten-aus-den-ecken-von-hernand", de:"Tales from the Corners of Hernand", en:"Tales from the Corners of Hernand", art:"quest",
 sec:"quests", tab:"sq", ziel:null, ort:"#sq-list .q5-bar",
 kurz:"A series of 16 short roadside encounters in Hernand. They start when you get close. Most of the time you rescue travelers, but some encounters are traps.",
 voraussetzung:["From Chapter 2, once Hernand can be freely traveled","Travel on horseback or on foot, fast travel skips the triggers"],
 schritte:[
  {t:"Ride along roads",d:"The encounters are not on the notice board. Ride through Hernand, especially the Hills of No Return, Pororin Forest and Mount of Frozen Souls."},
  {t:"Rescue and hand in",d:"Usually you defeat bandits or goblins, free the person and, if asked, take them to their destination. In Rescuer on the Road, for example, you go with the delivery man to Riventine Winery (EN)."},
  {t:"Example: Woodcutter in Danger",d:"On the southwest path of the Hills of No Return, defeat the bandits and untie the lumberjack. Reward: 20 Lumber and 10 High-Quality Lumber."},
  {t:"Spot traps",d:"Fake Tears, Forest of Cunning and The Hut of Deception lead into an ambush instead of a reward. In The Bandits' Trap, the ambush follows when you enter the house, and opening the chest in the cellar counts as theft."}
 ],
 belohnung:["Depending on the encounter, material, copper pouch or supplies, e.g. 10 Honey for Where the Sweetness Ended or 7 Fruit Wine for Rescuer on the Road","For rescues, an additional 5 contribution points per TheGamesWiki"],
 hinweise:[
  {kind:"info",txt:"The 16 encounters: The Bandits' Trap, Steps of the Waves, The Price of Money, Man Pinned Under a Cart, Rescuer on the Road, On the Way to the Monastery, Lumberjack in Danger, An Unknown Voice, Where the Sweetness Ended, Place of Betrayal, Drunk in the Liquor Barrel, Fake Tears, Thorn Prison, From the Cliff Edge, The Hut of Deception, Forest of Cunning. Each one is listed below in the Hernand region as its own card."},
  {kind:"info",txt:"Older lists name only 9 encounters. ConsolePulse counts 16 of a total of 35 Hernand quests, exactly like the data here."},
  {kind:"info",txt:"Per TheGamesWiki, the encounters cannot be missed and remain accessible across chapters."}
 ],
 suchbegriffe:["tales from the corners of hernand","tales from the corners of hernand","hernand requests","hernand side quests","random encounter","woodcutter in danger","rescuer on the road","where the sweetness ended","fake tears","forest of cunning","the hut of deception","the bandits' trap"],
 quellen:[{t:"ConsolePulse: Hernand Requests",url:"https://consolepulse.com/multiplatform/crimson-desert/guides/crimson-desert-hernand-requests-all-35-quests",datum:"2026-11-14"},{t:"TheGamesWiki: Hernand Requests (archive copy)",url:"https://web.archive.org/web/20260404140337/https://thegameswiki.com/crimson-desert/wiki/hernand-requests",datum:"2026-11-14"}],
 conf:"confirmed", seo:{seite:"side-quests", h3:"Tales from the Corners of Hernand: all 16 encounters"}},
/* LOES-KUER Ende */
];
const LOESUNGEN = LOESUNGEN_PFLICHT.concat(LOESUNGEN_KUER);
