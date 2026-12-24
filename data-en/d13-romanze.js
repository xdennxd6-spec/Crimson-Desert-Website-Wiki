// d13-romanze.js: Seite "Romanze & Ehe" (Sektion romanze, URL /romanze), angelegt am 05.11.2026 im Nachtlauf romanze.
// Faktenbasis: ~/cdwiki-nacht/auftraege/romanze/FAKTEN.md, Stand 05.11.2026 (F = Nummer dort). Nichts davon wurde im Spiel getestet.
//
// Feldvertrag wie data/d12-dlc.js: Wert = "Text" | {v:"Text", c:"unb"|"nb", q:"Quelle"} | Liste solcher Werte.
//   normaler Text = amtlich (Pearl-Abyss-Notice), Spieldaten oder mindestens zwei unabhaengige Guides
//   c:"unb" = eine Quelle oder eigener Schluss, grau mit Vermerk; c:"nb" = nicht belegt
// Die Renderer stehen unten in dieser Datei und nutzen die Helfer des Fundaments (cdFold, cdPills, cdHero ...) und _dlcV/_dlcP
// aus index.html. CSS in app.css zwischen den Ankern ROM Anfang und ROM Ende, Praefix rom-.
// Die SEO-Seite (scripts/seo-parts/romanze.mjs) liest dieselben Konstanten per extract(): reine Datenliterale, keine Funktionen.

const ROM_META = {
  checked: "24.12.2026",
  stand: "2.07.03",
  since: "29.10.2026",
  planNote: "Recommendation of this wiki, derived from the evidence. There is no calculated fastest or cheapest route, because no value is confirmed for greeting and flirting at the extended level."
};

// Auf einen Blick. F 1.2 bis 1.6, 1.10, 4.1 bis 4.3, 4.7, 5.2, 5.7
const ROM_PATH = [
  {t: "Check heart", d: "In the interaction menu, a heart on the trust meter shows that the person can be romanced. Crossed out means: not romanceable, even with more trust."},
  {t: "Trust at 100", d: "Fill the normal trust first: greet, talk, give gifts, complete quests."},
  {t: "Flirt", d: "Interact > Flirt. On the first success you hand over flowers, after that the second bar starts."},
  {t: "Extended level at 100", d: "Give gifts and talk, once per type per game day."},
  {t: "Proposal", d: "Possible at 100. A shared residence must exist. Witches additionally require their Sanctum quests and, for Kliff, the romance questline."},
  {t: "Wedding", d: "A scene of its own. Afterward the partner can travel with you, and you can assign them a residence."}
];

// Die zwei Leisten. F 1.2, 1.3, 3.4, 4.1
const ROM_GAUGES = [
  {t: "Normal trust", en: "Trust", d: "The familiar trust bar. Flirting requires 100 here; the guides say so, the notice does not state it explicitly.",
    marks: [{at: 100, t: "Flirting possible"}]},
  {t: "Extended level", en: "Guides: Romance bar", d: "Starts at 0 and counts up to 100; the proposal is possible there. New questline quests of the witches appear near 50, 75 and 100; these numbers come from guides, not from Pearl Abyss.",
    marks: [{at: 50, t: "Quest", near: true}, {at: 75, t: "Quest", near: true}, {at: 100, t: "Proposal"}]}
];

// Vergleich je spielbarem Charakter. F Abschnitt 2 (Tabelle), W1, W2
// k: yes | no | open | warn. flag: Kurzvermerk im Tabellenfeld, q: voller Text fuer den Tooltip
const ROM_FIGS = [
  {id: "kliff", name: "Kliff", port: "cd_assets/romanze/fig-kliff.webp"},
  {id: "oongka", name: "Oongka", port: "cd_assets/romanze/fig-oongka.webp"},
  {id: "damiane", name: "Damiane", port: "cd_assets/romanze/fig-damiane.webp"}
];
const ROM_MATRIX = [
  {t: "Romance in general", kliff: {k: "yes", t: "Yes"}, oongka: {k: "yes", t: "Yes"}, damiane: {k: "yes", t: "Yes"}},
  {t: "Courting witches", kliff: {k: "yes", t: "Yes"},
    oongka: {k: "yes", t: "Yes", flag: "Game data, Game8", q: "VICE says no; the game data does not lock out any character."},
    damiane: {k: "yes", t: "Yes", flag: "Game data, Game8", q: "VICE says no; the game data does not lock out any character."}},
  {t: "Marrying witches", kliff: {k: "yes", t: "Yes"}, oongka: {k: "open", t: "Yes per the game data", flag: "disputed", q: "Game8, Fextralife and VICE say no."}, damiane: {k: "open", t: "Yes per the game data", flag: "disputed", q: "Game8, Fextralife and VICE say no."}},
  {t: "Marrying NPCs with a heart", kliff: {k: "yes", t: "Yes"}, oongka: {k: "yes", t: "Yes"}, damiane: {k: "yes", t: "Yes"}},
  {t: "Same-sex also possible", kliff: {k: "yes", t: "Yes, with heart"}, oongka: {k: "yes", t: "Yes, with heart"}, damiane: {k: "yes", t: "Yes, with heart"}},
  {t: "Own residence", kliff: {k: "yes", t: "Available", flag: "Game8", c: "unb"}, oongka: {k: "warn", t: "Must be built", flag: "Game8", c: "unb"}, damiane: {k: "warn", t: "Must be built", flag: "Game8", c: "unb"}},
  {t: "Bug in Greymanes quests", kliff: {k: "yes", t: "None"}, oongka: {k: "warn", t: "Faction quests stuck"}, damiane: {k: "warn", t: "Faction quests stuck"}}
];
const ROM_MATRIX_NOTE = ["Marrying witches: the sources contradict each other here. Game8, Fextralife and VICE say it only works as Kliff. According to the game data (2.07.03), all three characters can propose to any of the four witches; only Kliff additionally needs the romance questline for it. This is our reading of the proposal conditions, it has not been tested in the game.",
  "Pearl Abyss does not comment on this. Other guides say \"all three\" in general, without naming the witches separately.", {v: "OutputLag relays a player's report from launch day about a marriage between Damiane and Bari, without evidence; according to the game data it would be possible.", c: "unb", q: "Gegenstimme OutputLag"}];
const ROM_FIG_HINT = {
  kliff: "Marriageable as Kliff: the four witches and NPCs with a heart.",
  oongka: "Marriageable as Oongka: NPCs with a heart. The witches are grayed out because three guides say only Kliff can marry them; according to the game data it works with Oongka too.",
  damiane: "Marriageable as Damiane: NPCs with a heart. The witches are grayed out because three guides say only Kliff can marry them; according to the game data it works with Damiane too."
};

// Die vier Hexen. F 2.1, 2.13 bis 2.15, Tabelle Fundort/Einstieg/Sanktums, Abschnitt 3, W7, W8, W14, W15
const ROM_WITCHES = [
  {id: "elowen", name: "Elowen", title: "Witch of Wisdom", titleEn: "Witch of Wisdom", region: "Hernand", color: "#20a070", port: "cd_assets/npcs/witch-elowen.webp",
    lead: "Cottage surrounded by flowers in the Witchwoods. Her questline begins with a conversation about knowledge.",
    where: "Cottage surrounded by flowers in the Witchwoods near the Alfonso Estate, Hernand.",
    entry: ["Chapter 5, German \"Das fehlende Siegel\": investigate the house on the Alfonso Estate, then quest \"Witch of Wisdom\".", {v: "Talk to Tanya in between.", c: "unb", q: "Game8"}],
    sanct: ["Absolution", "Temperance", "Penitence", "Benediction"],
    sanctLoc: {v: "Absolution south of Hernand, Temperance Unicorn Cliff, Penitence The Ironwood, Benediction west of Hernand.", c: "unb", q: "KeenGamer"},
    orders: {v: "5 quests: introduction and 4 Sanctums.", c: "unb", q: "Game Overdrive"},
    series: "Missing Final Page", seriesDe: "Ein Buch ohne letzte Seite", seriesFlag: {v: "Assignment of the questline name to Elowen", c: "unb", q: "own ending from Game Overdrive"},
    steps: [
      {en: "On Knowing", de: "", d: "Seek out Elowen and talk about her thoughts."},
      {en: "New Questions", de: "", d: ["After the conversation about wisdom, a letter arrives. Read the letter.", {v: "Meet at a cliff in the Reventine Monastery area.", c: "unb", q: "Game Overdrive"}]},
      {en: "An Evening Toast", de: "", d: ["Prepare a special gift that softens her reason.", {v: "Recipe in the cauldron: 2 Water, 1 Sugar, 2 Fruit.", c: "unb", q: "Game Overdrive"}]},
      {en: "Known Answers", de: "", d: "Tell Elowen your true feelings. This mission has two objectives: \"Express your feelings to Elowen\", then \"Propose to Elowen\". The proposal is not a separate task (game data)."}
    ],
    goals: "\"Make fruit wine to drink with Elowen\" and \"Bring drinks to share with Elowen\"",
    extra: {v: "After the marriage, Elowen remains a vendor for Abyss Gear.", c: "unb", q: "Game Overdrive"},
    imgs: [
      {f: "elowen-reihe", alt: "Elowen with a red witch hat stands in a meadow in front of a village"},
      {f: "elowen-date-i", alt: "Two figures sit in the grass, seen from behind, looking at a mountain range"},
      {f: "elowen-date-ii", alt: "Two silver goblets on a wooden table between pink flowers"},
      {f: "elowen-antrag", alt: "Elowen and a figure with a round shield in a room with a shelf"}
    ]},
  {id: "bari", name: "Bari", title: "Witch of Kindness", titleEn: "Witch of Kindness", region: "Pailune", color: "#4a8aca", port: "cd_assets/npcs/witch-bari.webp",
    lead: "Cottage in the middle of the Crimson Lake. There is more behind her curt remarks.",
    where: "Cottage in the middle of the Crimson Lake, Pailune, at Silver Wolf Mountain.",
    entry: "Freezing figure in the shelter in the tundra of Pailune: light a fire, then go to the Crimson Lake, quest \"Witch of Kindness\". The guides' location details differ.",
    sanct: ["Exaltation", "Solace", "Deliverance", "Atonement"],
    sanctLoc: "Exaltation at Silver Wolf Mountain, Solace in central Pailune, Deliverance at Stormtalon Ridge, Atonement at Haunted Hill.",
    orders: {v: "5 quests: introduction and 4 Sanctums.", c: "unb", q: "Game Overdrive"},
    series: "Beyond the Words", seriesDe: "Wahre Gefühle hinter den Worten", seriesFlag: {v: "Series name assigned to Bari", c: "unb", q: "Game Overdrive"},
    steps: [
      {en: "The Heart Held Within", de: "", d: "Visit Bari and find out what is behind her curt remarks."},
      {en: "Longing for the Ordinary", de: "", d: "The answer went over well, her letter has arrived. Read the letter."},
      {en: "An Unpredictable Heart", de: "", d: ["Help the young man with the secret method that only you know from her.", {v: "This includes the Palmar Pill.", c: "unb", q: "Game Overdrive"}]},
      {en: "Kind Words", de: "", d: "Confess to Bari what you carried in your heart for so long. This mission has two objectives: \"Reveal your feelings to Bari\", then \"Propose to Bari\". The proposal is not a separate task (game data)."}
    ],
    goals: "\"Make the Palmar Pill Bari told you about\", \"Deliver medicine to Bari\" and \"A Village Date with Bari\"",
     extra: "Flirting with Bari additionally requires the completed mission \"Time of Reckoning\" (also known as \"Time to Face Justice\"; game data).",
    imgs: [
      {f: "bari-reihe", alt: "Bari and an armored figure stand under a red wooden gate in front of a village"},
      {f: "bari-date-i", alt: "Village with red wooden houses among trees with red autumn leaves"},
      {f: "bari-date-ii", alt: "Open books and an hourglass on a wooden table"},
      {f: "bari-antrag", alt: "Bari in a blue witch hat next to a figure with a round shield on a bridge in autumn foliage"}
    ]},
  {id: "lyselia", name: "Lyselia", title: "Witch of Humility", titleEn: "Witch of Humility", region: "Demeniss", color: "#9a50d0", port: "cd_assets/npcs/witch-lyselia.webp",
    lead: "Hidden cave in Serpent Marsh. Her series leads from the cave out under the night sky.",
    where: "Hidden cave near Jijeong Temple in Serpent Marsh, south of Demeniss.",
    entry: "Rescue the person hanging at the bridge east of Beighen on the Denn River; then quest \"Witch of Humility\".",
    sanct: ["Devotion", "Veneration", "Oblation", "Faith"],
    sanctLoc: {v: "Devotion Dewhaven, Veneration Blue Thicket at Mount Benus, Oblation island east of Delesyia, Faith Grey Forest.", c: "unb", q: "KeenGamer"},
    orders: {v: "5 quests: introduction and 4 Sanctums.", c: "unb", q: "Game Overdrive"},
    series: "Brave Steps", seriesDe: "Der erste mutige Schritt", seriesFlag: {v: "Series name assigned to Lyselia", c: "unb", q: "own ending from Game Overdrive"},
    steps: [
      {en: "The Cave's Calling", de: "", d: "Visit Lyselia in the cave and speak to her carefully."},
      {en: "A World Beyond", de: "", d: "Her letter has arrived. Read the letter."},
      {en: "One Starry Night", de: "", d: "Hope that she will remember the night sky."},
      {en: "Life Ahead of Us", de: "", d: "Together under the stars. This mission has two objectives: \"Confess your feelings to Lyselia\", then \"Propose to Lyselia\". The proposal is not a separate task (game data)."}
    ],
    imgs: [
      {f: "lyselia-reihe", alt: "Single large tree in a meadow in front of rocky cliffs and blue sky"},
      {f: "lyselia-date-i", alt: "Tall rock spires above a river under blue sky"},
      {f: "lyselia-date-ii", alt: "Two small figures under a tree in a flower meadow at night"},
      {f: "lyselia-antrag", alt: "Lyselia and a cloaked figure stand in tall green grass"}
    ]},
  {id: "areciel", name: "Areciel", title: "Witch of Strength", titleEn: "Witch of Strength", region: "Rote Wüste", color: "#c0392b", port: "cd_assets/npcs/witch-areciel.webp",
    lead: "Cliff house west of Urdavah. Her series begins with the question of why she never takes a break.",
    where: "Cliff house in the shadow of the Red Desert cliffs, west of Urdavah, near the Navel of the World.",
    entry: "Give a coin to the begging child at the bounty board near Tommaso; then quest \"Witch of Strength\".",
    sanct: ["Expiation", "Renunciation", "Revelation"],
    sanctLoc: "Expiation in northern Demeniss near the Azerian Estate, Renunciation northeast of Dry Wind Valley, Revelation in Serpent Marsh with a boss fight.",
    orders: {v: "4 quests: introduction and 3 sanctums.", c: "unb", q: "Game Overdrive"},
    series: "Courage to Be Vulnerable", seriesDe: "Der Mut, Schwäche zu zeigen", seriesFlag: {v: "Series name assigned to Areciel", c: "unb", q: "Game Overdrive"},
    steps: [
      {en: "Resilience in the Sandstorm", de: "", d: "Visit Areciel and ask why she never takes a break."},
      {en: "The Undrawn Blade", de: "", d: "Her letter has arrived. Read the letter."},
      {en: "Power Yet Unleashed", de: "", d: "Talk to her where she watches events from a distance."},
      {en: "Someone to Lean On", de: "", d: "Confess your feelings to her. This mission has two objectives: \"Express your feelings to Areciel\", then \"Propose to Areciel\". The proposal is not a separate task (game data)."}
    ],
    goals: "„Return to Areciel“",
    imgs: [
      {f: "areciel-reihe", alt: "Red rock city with a red cloth ribbon over a path"},
      {f: "areciel-date-i", alt: "Desert village at night with a glowing fire bowl"},
      {f: "areciel-date-ii", alt: "Two figures as silhouettes at dusk, one with a round shield"},
      {f: "areciel-antrag", alt: "Areciel with a wide-brimmed hat in front of a rocky landscape"}
    ]}
];
// F 3.1, 3.3, 3.4, 3.5, 3.6, 4.2, 4.3, Abschnitt 3 Einleitung
const ROM_WITCH_REQ = [
  "This witch's sanctum quests completed. Gifts do not replace this.",
  "Normal trust 100 before the first flirt.",
  "For the marriage, playing as Kliff is the safest option. According to the game data, Oongka and Damiane can also court and marry the witches; Game8, Fextralife and VICE deny the marriage.",
  "A dove brings her letter; once read, the quest appears in the journal. New series quests appear near 50, 75 and 100 on the extended tier."
];
const ROM_ORDER_NOTE = {v: "Order inferred, not official.", c: "unb", q: "Game Overdrive"};
const ROM_IMG_NOTE = "Game images for this series from the game data. Which step belongs to which image is not confirmed.";
const ROM_CAND_NOTE = "Pearl Abyss has not published a candidate list. The notice only says \"witches\". In the game data, however, every person carries a \"marriageable\" flag: it is set for the four witches, for more than 150 other individually created people and for many ordinary residents.";
const ROM_CAND_FOOT = "Locations and entry points of the witches come mostly from guides written before the DLC. Each witch has two separate lines: the faction series with the sanctums from the base game and the romance series from the DLC. Titles and contents of the series are in the game data; the order is inferred from their completion texts and matches Game Overdrive, but it is not official.";

// Alle anderen NPCs. F Abschnitt 2 Tabelle, 2.5 bis 2.7, 3.8, 4.4, Luecken 6 und 7
const ROM_NPCS = {
  title: "NPCs with heart icon",
  lead: "Shop owners, craftsmen, wandering residents and orcs may qualify, but only humans and orcs. The names come from the game data.",
  rows: [
    ["How to tell", "Only by the heart icon on the trust bar in the interaction menu. Crossed out: not romanceable, regardless of trust."],
    ["Examples", {v: "Blacksmith, priest, beggar.", c: "unb", q: "OutputLag"}],
    ["Women (humans)", "Adrina, Agnes, Alida, Ava, Bea, Cordelia, Dalia, Devota, Elise, Fatima, Greta, Gwendolyn, Hallet, Jasper, Linda, Lioewyn, Lola, Marielle, Martina, Mathilde, Raptor, Nevra Yailar, Nour, Olanelle, Rucchia, Selvia, Tessie, Tina, Vivian."],
    ["Men (humans)", "Alden, Alexius, Alfred, Alfric, Alvaris, Alric, Anselm, Barnaby, Barrett, Bartholomew, Bartian, Bartolo, Benedict, Berman, Bernor, Berto, Brandon, Brenner, Bronton, Brooke, Caden, Cartaine, Colby, Croft, Cruise, Dwight, Edmon, Erik, Esford, Eustace, Evander, Fabian, Faisal, Fennheim, Fenton, Finley, Finn, Flint, Forgehart, Godwin, Grandige, Grimzle, Hadiza, Hailard, Harry, Hartford Celeste, Haverford, Heinrik, Herbert, Hopkins, Joaquin, Jofroy, Johan, Juan, Kathan, Colin, Rafi, Leroy, Levald, Linden, Lowell, Lucianus, Maidon, Markan, Merton, Milton, Mordale, Ned, Nita, Norden, Aldwin, Olive, Olric, Oswin, Peregrine, Perrin, Pierre, Finard, Rocco, Renier, Reyard, Reynard, Richart, Rickmore, Ronnard, Samir, Seratien, Sora, Stelecrest, Sulivan, Thomas, Tibo, Tobit, Torgel, Torian, Turnali, Uriel, Valentine, Valtus, Vincent, Virel, Werner, Willer, Wilmer, Wolfram."],
    ["Orcs", "Bassam, Garkhan, Grania, Leonne, Mariana, Mokosh, Nancy, Renee, Terianne, Tess, Valgash."],
    ["Others", "34 owners of farms, ranches and apiaries, plus many residents without a name of their own. Some names exist twice, such as Lola and Uriel, and not everyone with that name is marriageable; the heart icon is what counts. In spot checks, VULKK's database says the same."],
    ["Questline", {v: "No series of their own; at milestones they give recipes or items.", c: "unb", q: "Game8"}],
    ["Proposal", {v: "The bar is enough. This fits the notice, which names additional requirements only for some NPCs.", c: "unb", q: "Game8"}],
    ["Playable characters", "All three. Also same-sex, as long as the heart is shown; so Kliff also with men."],
    ["Game data", "For flirting and proposing, the game checks: human or orc, \"marriageable\" flag, not married and the quest \"Pioneering\" (Chapter 3) completed, for the proposal also a shared home. You can propose inside a shop too."]
  ],
  gap: "The locations of these people are not recorded here yet, and the list has not been checked in the game. It remains disputed whether Oongka and Damiane can marry the witches: the game data allows it, Game8, Fextralife and VICE deny it."
};
// F 2.8 bis 2.12, W6, W12
const ROM_OUT = {
  title: "Who does not qualify",
  lead: "The playable characters among each other, Greymanes companions and a few individual cases.",
  rows: [
    "The three playable characters cannot court each other.",
    "Greymane companions are not romanceable. Honorary Greymanes have to be dismissed first (Game8, Fextralife).",
    "Goblins, street peddlers and children are excluded, as are dwarves, trolls and Shai (game data, OutputLag).",
    "Woosa and Naira are not marriageable (game data, OutputLag). Cordelia, on the other hand, is (game data, VULKK).",
    "Sylvia and White Crow are not marriageable (game data, NoobFeed)."
  ]
};

// Empfohlenes Vorgehen. F Abschnitt 10, W1, W2
const ROM_PLAN = [
  {t: "Keep the game up to date", d: "At least 2.04.05, because the proposal quests could get stuck for some witches before that."},
  {t: "One character per target", d: "For a witch, Kliff is the safest choice."},
  {t: "Check the heart icon", d: "Before you invest time and gifts."},
  {t: "For witches, do the sanctums first", d: ["Complete the sanctums and the faction questline.", {v: "This gives trust anyway.", c: "unb", q: "games.gg"}]},
  {t: "Normal trust to 100", d: "Greet, talk, give gifts and complete requests daily; equip Solidarity and the Hare Leather Mask."},
  {t: "Flirt only at 100", d: "Otherwise it costs 10 trust per attempt."},
  {t: "Give a gift and talk once every game day", d: "Sleeping starts the next day."},
  {t: "Watch for the letter at around 50, 75 and 100", d: "The pigeon delivers it; then play the questline."},
  {t: "Use the camp feast", d: "If you are building up many candidates or want to save days. Costs are listed below under the feast."},
  {t: "Build beforehand as Oongka or Damiane", d: "Build one of the 17 residences before the proposal. No proposal is possible without a shared home."}
];
// F 1.13 bis 1.16, 1.23, 1.24, 1.26, 7.3
const ROM_VALUES = {
  up: [
    {k: "Grüßen", v: "+5", d: "normal trust"},
    {k: "Goldbarren", v: "+100", d: "normal Trust; extended level +10 for the witches, +20 for other marriageable humans (game data)"},
    {k: "Erzählen", v: "up to +40", d: "normal Trust; extended level up to +15 for the witches, otherwise up to +20 (game data)"},
    {k: "Aufträge", v: "usually +50", d: "State before the DLC", q: "Game8"},
    {k: "Solidarität I bis III", v: "+1 to +3", d: "State before the DLC", q: "Game8"},
    {k: "Hasenledermaske", v: "+2 per action", d: "State before the DLC", q: "Game8"}
  ],
  down: [
    {k: "Flirten vor Vertrauen 100", v: "−10", d: "per attempt"},
    {k: "Antrag zu früh", v: "−15", d: "rejected; bar not stated", q: "GIGA"}
  ],
  foot: "In the game data (2.07.03), every gift and every topic has two values: one for the normal Trust and a smaller one for the extended level. For greeting and flirting at the extended level, no value is confirmed."
};
// F 1.2, 1.6 bis 1.12, 1.15, 1.17, 1.18, 1.20 bis 1.25
const ROM_RULES = {
  title: "Rules in detail",
  lead: "Daily limit, game day, heart icon, getting-to-know-you conversation, gear and what works without the DLC.",
  rows: [
    ["Since when", "Romance and marriage came with the DLC and Patch 2.04.00 on 29.10.2026. Articles from March 2026 stating that there is no romance are outdated."],
    ["Daily limit", ["The advanced tier rises only once per day for each interaction type; the notice names no overall limit. Day means the in-game day. After an increase, the game shows the wait time until the next increase of the same kind.", {v: "Greeting also counts toward the extended tier.", c: "unb", q: "Game8"}]],
    ["Game day", ["Sleeping starts the next day.", {v: "Without time skips, a game day lasts about two real hours.", c: "unb", q: "games.gg"}]],
    ["Talk", "Shares knowledge with the NPC and gives trust, depending on their interest."],
    ["Heart icon", ["Depending on the source, the game shows it as a heart or as a person with a heart; the same symbol is meant. It does not appear in the notices or game texts, and no screenshot of our own exists.", {v: "It applies to the character currently being played.", c: "unb", q: "games.gg, not tested"}]],
    ["Getting-to-know-you conversation", "\"Getting to Know Them\" exists only for main love interests; choose empathetic answers. The option does not appear in the unpacked game texts."],
    ["Equipment", ["Solidarity I to III, Kindred Spirit and the Hare Leather Mask increase trust gain.", {v: "Kindred Spirit applies to animal trust.", c: "unb", q: "Game8, before the DLC"}]],
    ["Books", "New books reveal the residents' preferences. No checked source names titles and locations."],
    ["Main Story", "Romance does not require a completed main story, only the DLC and the quest \"Pioneering\" (Chapter 3)."],
    ["Without the DLC", ["Saves with the DLC cannot be loaded without the DLC.", {v: "Without the DLC there is no Flirt option; the free update only brings the changes to Talk and Gifting.", c: "unb", q: "OutputLag"}]]
  ]
};
// F 9.1 bis 9.10, W3
const ROM_GIFTS = {
  title: "Gifts, gold bars, platinum",
  lead: "What works, how many points it gives and what the four witches like best.",
  rows: [
    ["What works", "The NPC's favorite items and gold bars."],
    ["During the romance", ["At the extended level, gifts count much less for everyone than for normal Trust: 100 points become 10 or 20, 40 become 15, 20 become 6, 10 become 4 and 5 become 3 (game data). Game8 describes this only for NPCs without their own questline."]],
    ["Value of a gold bar", "Normal Trust +100. At the extended level +10 for all four witches, including Lyselia, and +20 for other marriageable humans. The only exception is Bernor with +50 and 0. For most orcs, Sea Fan Coral is on the list instead of the Gold Bar (100 and 20). The troll Grovand gives +20 and is not marriageable. This reconciles the guides' figures: GIGA gives the value of the extended level, the databases that of normal Trust."],
    ["The four witches", "Point values of all gifts and the favorite topics of Elowen, Bari, Lyselia and Areciel are on the card \"Gifts and conversation topics of the four witches\"."],
    ["By race", {v: "Dwarves: beer and ores +10. Orcs: wine +10, ivory +20. Goblins: gemstone +10. Shai: Palmar Leaf +30.", c: "unb", q: "Game8, before the DLC"}],
    ["Platinum", "Counts as a gift only for dwarves (ore, 10 points), and dwarves are not marriageable. Platinum is not on the gift list of any marriageable person (game data). The game text calls it a material for catalysts."],
    ["Gift multiple", ["Since 2.04.03, multiple items with quantity selection.", {v: "A multi-gift counts as one gift action toward the daily limit.", c: "unb", q: "OutputLag, Spielerbericht"}]],
    ["Gold bars otherwise", {v: "Can also be sold, deposited at the bank and stolen.", c: "unb", q: "KeenGamer"}]
  ]
};

// Heirat. F 4.1 bis 4.8, W2, W5, W9
const ROM_WEDDING = {
  img: {key: "rom-hochzeit", f: "cd_assets/scenes/rom-hochzeit-v3.webp", w: 1600, h: 879, alt: "Wedding scene: a couple in white under a large tree, with a priest, flowers, string lights and guests behind them"},
  cap: "The wedding scene as a game image from the game data. Who stands under the veil remains open.",
  rows: [
    {t: "Basic rule", d: "Proposal at 100 on the extended tier."},
    {t: "Witches", d: "Additionally the quests in their Sanctums and, for Kliff, the first three missions of the romance questline. The fourth mission has two objectives: first the confession, then the proposal (game data)."},
    {t: "Other NPCs", d: ["Some have additional requirements.", {v: "For normal NPCs, the bar is enough.", c: "unb", q: "Game8"}]},
    {t: "Rejection", d: "Proposals can be rejected."},
    {t: "Residence beforehand?", d: "Yes. If a shared home is missing, the game refuses the proposal with its own message (game data, likewise Game8). Kliff has a home anyway, Oongka and Damiane need one of the 17 residences."},
    {t: "The scene", d: ["Dedicated scene with flower arch, guests and priest. Since patch 2.07.00, important NPCs also attend as wedding guests.",{v: "The player character wears a fixed outfit, no choice.", c: "unb", q: "OutputLag"}, "\"Wedding Attire\" and three other wedding items are broken, non-equippable armor according to the game text."]}
  ]
};
// F 5.1 bis 5.12
const ROM_PERKS = [
  {i: "pin", t: "Icon on the map", d: "The spouse appears on the world map and minimap."},
  {i: "go", t: "Travel together", d: "Travel together via the \"Travel together\" interaction."},
  {g: "❖", t: "Gifts", d: ["The spouse regularly hands over gifts. The notice does not state type or timing.", {v: "Letters count as well.", c: "unb", q: "OutputLag"}]},
  {g: "✂", t: "Hairdresser", d: ["New in larger cities; also changes the spouse's appearance.", {v: "For the spouse, makeup only: eyeshadow, blush, lipstick.", c: "unb", q: "GIGA"}]},
  {g: "⌂", t: "Residence", d: ["17 new residences, buildable via mission dispatches. An assigned one becomes the spouse's place of residence; the map shows Kliff, Oongka or Damiane as owner.", {v: "The wedding does not grant a house.", c: "unb", q: "Game Overdrive"}, "Each costs 50,000 Camp Funds plus 2,000 each of Camp Food, Camp Timber and Camp Stone; 10 members spend 24 in-game hours building it. All 17 with location are on the page \"Charting the Unknown\"."]},
  {g: "♥", t: "More closeness", d: "More interactions with the spouse: hugging, greeting, petting, picking up, looking at the scenery together and leaning on each other while sitting (game data)."},
  {i: "info", t: "No stats stated", d: ["No source mentions combat bonuses from marriage; that is no proof that there are none.", {v: "Children, family and trophies for marrying are not confirmed.", c: "nb"}]}
];
// F 8.1 bis 8.10, N137, W12
const ROM_FEST = {
  title: "Camp festival",
  de: "Fest der Graumähnen-Gäste im Camp",
  lead: "A mission hosts a time-limited festival at the camp. NPCs with enough trust come to visit, and their trust rises faster there.",
  chips: [
    {v: "3", t: "Members"}, {v: "18", t: "Game hours"}, {v: "13,000", t: "Camp Timber"}, {v: "43,000", t: "Camp Food"}, {v: "35,000", t: "Camp resources"}
  ],
  chipsQ: "Game data, Game8",
  steps: [
    {t: "Requirement", d: ["At Howling Hill the 4th expansion of the camp and the mission \"New Foundations\", in Pailune Camp the quest \"Homeward\"; this is what the conditions of the dispatch say (game data).", {v: "More precisely: the two \"Camp Expansion\" quests.", c: "unb", q: "games.gg"}]},
    {t: "Dispatch", d: ["\"Festival Preparations\" from Ross at the camp, at Howling Hill or in Pailune.", {v: "In Pailune Camp, first complete the construction jobs \"Pailune Pond Construction\" and \"Pailune Insect Enclosure Construction\"; the game data does not list this as a condition.", c: "unb", q: "Game8"}]},
    {t: "Festival", d: [{v: "Starts after the dispatch and lasts 1 day 8 hours (32 game hours).", c: "unb", q: "Game8"}, {v: "The displayed wait times also apply during the festival.", c: "unb", q: "games.gg"}, "Since 2.04.03, the intervals between customer visits no longer get longer at night during festivals."]},
    {t: "Honorary Greymanes", d: ["Certain visitors can be hired as Honorary Greymanes and dispatched like Greymanes; some functions are missing for them.", {v: "Shop owners keep their shop.", c: "unb", q: "Game8"}, "Since patch 2.07.00, up to 100 Honorary Greymanes can be recruited (previously 30). Since hotfix 2.07.02 they have additional skills such as Logging and Crafting (patch notes 2.07.02).", "Logging I, II and III give 10, 30 and 60 percent more reward from logging missions, Crafting enables crafting missions. In leased facilities, matching skills give a bonus to the points of the Installables; better skills cost more wages (game texts).", {v: "This bonus is 10, 40 and 100 percent for levels I, II and III.", c: "unb", q: "VULKK"}, "Which skill someone has is fixed. Logging III belongs to Erik and the owners of Lacus Farm and Cornfield Farmhouse, Crafting III belongs to Torian (game data)."]}
  ],
  gap: "Trust threshold and factor are not published."
};
// F 6.4, 7.1, 7.2, 7.5
const ROM_MULTI = {
  title: "Multiple romances",
  lead: "Multiple NPCs can be courted at the same time, but you are married to only one.",
  rows: [
    ["Simultaneously", "Multiple romances run in parallel. The notice says nothing about this; the guides agree."],
    ["New partner", "To do so you must first separate. After that you can marry another person."],
    ["One marriage per character?", {v: "Whether each of the three characters can have their own spouse is not answered by any source. The owner icons of the residences suggest it.", c: "nb"}],
    ["Character switching", "Use only one character per target; the reason is under Pitfalls."]
  ]
};

// Stolperfallen. F 1.13, 1.14, 2.4, 3.5, 3.6, 6.1 bis 6.5, 7.3 bis 7.7, N68
const ROM_TRAPS = [
  {kind: "warn", t: "Flirting too early", d: "Flirting before normal trust reaches 100 is rejected and costs 10 trust per attempt."},
  {kind: "warn", t: "Proposing too early", d: ["A proposal that is too early is rejected.", {v: "This costs 15 trust.", c: "unb", q: "GIGA"}]},
  {kind: "miss", t: "Character switching costs", d: ["If you flirt with an NPC as one character, the NPC's trust toward the other two drops. The German notice adds: when trust is subsequently increased.", {v: "No checked source states the amount or the affected bar.", c: "nb"}]},
  {kind: "miss", t: "Divorce has a price", d: ["\"Break Up\" in the interaction menu, then a short scene with a registrar or an annulment letter. The notice only says: \"This, however, comes at a price.\"", "The game text \"Marriage\" names the price: Trust with this person is reset and can never be raised again. So you cannot marry the same person a second time.", {v: "Only one guide mentions a fee, without an amount; the game data for the separation contains none.", c: "unb", q: "Fextralife"}, {v: "Elowen returned to her Witch's House as a Vendor.", c: "unb", q: "GIGA"}]},
  {kind: "miss", t: "Marriage resets other Trust", d: "After the wedding, Trust with all other people is reset. Some spouses are no longer at their old place, and their functions, such as a shop, are then gone (game text \"Courting\")."},
  {kind: "warn", t: "As Oongka or Damiane", d: ["Greymanes faction quests do not progress with these characters (known bug per Pearl Abyss).", {v: "Internally, the romance questlines are such faction quests and are likely affected.", c: "unb", q: "eigener Schluss"}]},
  {kind: "info", t: "Flirt option missing with a witch", d: "Before completing the Sanctums, the flirt option for the questline is not available; the game then points to story that is still open."},
  {kind: "info", t: "Quest does not appear", d: {v: "New quests do not always appear immediately; check letters and journal.", c: "unb", q: "Game Overdrive"}},
  {kind: "info", t: "Interaction missing", d: ["In some situations, interactions with NPCs are not available; per Pearl Abyss, a restart helps temporarily.", {v: "The introduction conversation closes immediately: try something else and repeat the next day.", c: "unb", q: "OutputLag, Spielerbericht"}]},
  {kind: "info", t: "Conversations", d: [{v: "Repeating the same action on the same day achieves nothing, but does no harm.", c: "unb", q: "Game Overdrive"}, {v: "Rude dialogue answers can slow down the relationship.", c: "unb", q: "NoobFeed"}]}
];
// F Abschnitt 12, W13
const ROM_FIXES = [
  {ver: "2.04.02", date: "30.10.", d: "Spouse and companion followed into the water; the spouse behaved abnormally in combat. Both fixed."},
  {ver: "2.04.03", date: "31.10.", d: "Multi-gifting is new. Items were returned instead of handed over and the spouse gave no gifts: fixed. The intervals between customer visits at festivals no longer get longer at night."},
  {ver: "2.04.04", date: "01.11.", d: "Parts of the gift menu in Korean: fixed."},
  {ver: "2.04.05", date: "01.11.", d: "Quests for the proposal could not be continued with some witches: fixed. The notice does not say which witches."},
  {ver: "2.04.06", date: "04.11.", d: "Fallback to the title screen when gifting multiple items: fixed. Multi-gifting is therefore no longer a known risk."},
  {ver: "2.04.07", date: "05.11.", d: "Nothing about romance."},
  {ver: "2.04.08", date: "06.11.", d: "Fixed: the proposal quest with the witches did not complete even though the \"Proposal\" interaction was done. Also fixed: placed interior objects disappeared on \"Undo changes\", and Residence Mode sometimes moved you to a different residence."},
  {ver: "2.05.00", date: "13.11.", d: "Items can now be gifted several times in a row without closing the interaction menu. Fixed: when visiting another character's house, their spouse appeared without the customized appearance, and an accompanying spouse fainted in the water after a while."}
];
const ROM_FIX_NOTE = "Pearl Abyss's list of known issues has no entry on romance, flirting or marriage as of 13.11.2026 (as of 08:10 UTC). Still open there are the Greymanes faction quests as Damiane or Oongka and the temporarily missing interactions.";

// In der App sichtbare FAQ. Die SEO-Seite hat eigene Texte in scripts/seo-content/seiten/romanze.json.
const ROM_FAQ = [
  {q: "How do I start a romance?", a: "Check the heart icon, raise normal trust to 100, then use Interact > Flirt. After that, the extended level rises through gifting and telling stories."},
  {q: "Who can I marry?", a: ["The witches Elowen, Bari, Lyselia and Areciel, as well as NPCs with a heart icon.", "Pearl Abyss names no names. The game data marks more than 150 other people as marriageable; the names are listed above under the NPCs with heart icon."]},
  {q: "Can Oongka and Damiane marry?", a: "Yes, romance and marriage are available to all three characters. Oongka and Damiane have to build a residence first. For the witches, the sources contradict each other: Game8, Fextralife and VICE say only Kliff can marry them, the game data allows all three characters to propose."},
  {q: "Do I need the DLC?", a: ["Yes, romance and marriage came with \"Charting the Unknown\". A completed main story is not required.", {v: "Without the DLC there is no Flirt option.", c: "unb", q: "OutputLag"}]},
  {q: "How many days does it take until the wedding?", a: {v: "This cannot be calculated reliably. The point values per gift and topic are known from the game data, and each type of interaction counts only once per game day. For greeting and flirting, however, no value is confirmed, and no checked source gives a minimum number of days to 100.", c: "nb"}},
  {q: "What does a gold bar do, what does platinum do?", a: "A Gold Bar gives +100 normal Trust, at the extended level +10 for the witches and +20 for other marriageable humans. Platinum only counts for dwarves, and they are not marriageable (game data)."},
  {q: "What does marriage give?", a: "Map icon, traveling together, regular gifts, hairdresser and a place of residence for the partner. No source mentions combat bonuses."},
  {q: "Can I get a divorce?", a: "Yes, the marriage can be dissolved, \"but it comes at a price\": Trust with this person is reset and can never rise again. A second marriage to them is therefore ruled out, one to another person is not."}
];

// F Abschnitt 16
const ROM_GAPS = [
  "Point values per flirt and greeting at the extended level; minimum number of game days until 100",
  "Locations of the marriageable people from the game data",
  "Trust loss with the other characters: amount and affected bar",
  "Whether divorce additionally costs a fee (only Fextralife, without an amount)",
  "Whether marrying a witch as Oongka or Damiane works in the game: game data yes, Game8, Fextralife and VICE no",
  "Whether each character can have their own spouse",
  "Rewards of the romance questlines, type and frequency of spouse gifts, game stats of marriage, trophies, children",
  "Titles and locations of the new preference books",
  "Festival: Trust threshold and factor; second source for the duration of the festival",
  "Official order of the quest steps; which witches the bug from 2.04.05 affected",
  "Marriage flag, gift values and residences come from the game data 2.07.03, the witches' questlines from 2.04.03; none of it has been tested in the game"
];
const ROM_LEGEND = "Normal text is official, from the game data, or from at least two independent guides.";
const ROM_SOURCES = [
  {t: "Pearl Abyss, Patch Notes 2.04.00 (29.10.2026)", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=140"},
  {t: "Feature overview (20.10.2026)", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=137"},
  {t: "Hotfix 2.04.02", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=146"},
  {t: "Hotfix 2.04.03", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=147"},
  {t: "Hotfix 2.04.04", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=148"},
  {t: "Hotfix 2.04.05", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=149"},
  {t: "Hotfix 2.04.06", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=150"},
  {t: "Hotfix 2.04.07", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=151"},
  {t: "Patch 2.04.08", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=152"},
  {t: "Patch 2.05.00", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=157"},
  {t: "Known issues (05.11.2026)", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=68"},
  {t: "Game8 Romanze (04.11.2026)", url: "https://game8.co/games/Crimson-Desert/archives/584417"},
  {t: "Game8 Fest (03.11.2026)", url: "https://game8.co/games/Crimson-Desert/archives/636534"},
  {t: "Game8 Trust (27.10.2026, before DLC)", url: "https://game8.co/games/Crimson-Desert/archives/586801"},
  {t: "Game8 Elowen (05.05.2026, before DLC)", url: "https://game8.co/games/Crimson-Desert/archives/587604"},
  {t: "KeenGamer (05.11.2026)", url: "https://www.keengamer.com/articles/guides/crimson-desert-dlc-complete-romance-guide/"},
  {t: "GIGA (30.10.2026)", url: "https://www.giga.de/games/crimson-desert-romanze-starten-beziehungen-beginnen-heiraten--01M66GXSGA89E1VD0ZE0T85WQ8"},
  {t: "games.gg Romanze (30.10.2026)", url: "https://games.gg/crimson-desert/guides/crimson-desert-romance-guide/"},
  {t: "games.gg Marriage (31.10.2026)", url: "https://games.gg/crimson-desert/guides/crimson-desert-marriage-guide-how-to-flirt-and-propose/"},
  {t: "games.gg DLC overview (27.10.2026, before launch)", url: "https://games.gg/crimson-desert/guides/charting-the-unknown-dlc-features-unlocks/"},
  {t: "games.gg Festival (01.11.2026)", url: "https://games.gg/crimson-desert/guides/crimson-desert-honorary-greymanes-festival-recruitment/"},
  {t: "OutputLag (31.10.2026)", url: "https://outputlag.com/guides/crimson-desert-romance-guide-complete-breakdown/"},
  {t: "VICE (02.11.2026)", url: "https://www.vice.com/en/article/crimson-desert-just-added-a-full-romance-system-including-marriage-and-divorce/"},
  {t: "NoobFeed (30.10.2026)", url: "https://www.noobfeed.com/articles/crimson-desert-enhanced-charting-the-unknown-marry-npcs"},
  {t: "Game Overdrive (01.11.2026)", url: "https://gameoverdrive.com.br/crimson-desert-como-casar-romances/"},
  {t: "Game Overdrive Elowen (01.11.2026)", url: "https://gameoverdrive.com.br/elowen-crimson-desert-como-casar/"},
  {t: "Game Overdrive Bari (01.11.2026)", url: "https://gameoverdrive.com.br/bari-crimson-desert-romance-casamento/"},
  {t: "Game Overdrive Lyselia (02.11.2026)", url: "https://gameoverdrive.com.br/crimson-desert-lyselia-romance-como-casar/"},
  {t: "Game Overdrive Areciel (02.11.2026)", url: "https://gameoverdrive.com.br/areciel-crimson-desert-romance-casamento/"},
  {t: "Destructoid (30.10.2026)", url: "https://www.destructoid.com/how-to-romance-and-get-married-in-crimson-desert/"},
  {t: "VULKK Marriage (11.11.2026)", url: "https://vulkk.com/2026/11/11/crimson-desert-how-to-marry-npcs/"},
  {t: "VULKK Facilities (14.11.2026)", url: "https://vulkk.com/2026/11/14/crimson-desert-facility-management-guide-unlock-earn-money/"},
  {t: "Fextralife Romanze", url: "https://crimsondesertgame.wiki.fextralife.com/Romance_Guide"},
  {t: "Hotfix 2.07.02", url: "https://crimsondesert.pearlabyss.com/de-DE/News/Notice/Detail?_boardNo=172"}
];

/* ===== Renderer der Seite „Romanze & Ehe“ =====
   Aufbau: Kopf, Stepper „Auf einen Blick“, zwei Leisten, Vergleich je Figur mit Filter-Pillen, Porträtkarten (cdFold),
   Vorgehen und Zahlen, Heirat und Nutzen, Fest, Stolperfallen, FAQ, Lücken, Quellen. Der Filter schaltet nur Klassen um
   (kein Neuaufbau); ausgegraute Hexen bleiben sichtbar und aufklappbar. */
function _romPlain(x){return typeof _dlcP==='function'?_dlcP(x):String(x==null?'':x);}
function _romV(x){return typeof _dlcV==='function'?_dlcV(x):cdEsc(_romPlain(x));}
function _romFlat(l){return [].concat(l||[]).map(_romPlain).join(' ');}
function _romSec(id,title,en,body,cls){
  return '<section class="rom-sec'+(cls?' '+cls:'')+'" id="'+id+'"><h3 class="sub-t rom-h">'+cdEsc(title)+(en?' <small class="rom-h-en" lang="en">'+cdEsc(en)+'</small>':'')+'</h3>'+body+'</section>';
}
function _romRows(rows){return cdFacts(rows.map(r=>[r[0],{h:_romV(r[1])}]),{wide:true,cls:'rom-facts'});}
function _romPath(){
  return '<ol class="rom-path">'+ROM_PATH.map((p,i)=>'<li class="rom-node'+(i===ROM_PATH.length-1?' rom-node--end':'')+'" data-s="'+cdEsc((p.t+' '+p.d).toLowerCase())+'">'
    +'<span class="rom-node-n" aria-hidden="true">'+(i===ROM_PATH.length-1?'♥':i+1)+'</span><b class="rom-node-t">'+cdEsc(p.t)+'</b><span class="rom-node-d">'+cdEsc(p.d)+'</span></li>').join('')+'</ol>';
}
function _romGauges(){
  return '<div class="rom-gauges">'+ROM_GAUGES.map(g=>'<article class="rom-gauge cd-spot" data-s="'+cdEsc((g.t+' '+g.en+' '+g.d+' '+g.marks.map(m=>m.t).join(' ')).toLowerCase())+'">'
    +'<header class="rom-gauge-h"><b>'+cdEsc(g.t)+'</b><small>'+cdEsc(g.en)+'</small></header>'
    +'<div class="rom-track" role="img" aria-label="'+cdEsc(g.t+': '+g.marks.map(m=>(m.near?'near ':'at ')+m.at+' '+m.t).join(', '))+'"><span class="rom-track-fill"></span>'
    +g.marks.map(m=>'<span class="rom-mark'+(m.at===100?' rom-mark--end':'')+'" style="--at:'+m.at+'%"><i aria-hidden="true"></i><b>'+(m.near?'~':'')+m.at+'</b><small>'+cdEsc(m.t)+'</small></span>').join('')+'</div>'
    +'<p class="rom-gauge-d">'+cdEsc(g.d)+'</p></article>').join('')+'</div>';
}
function _romCell(c){
  return '<span class="rom-val rom-val--'+c.k+(c.c?' dlc-unb':'')+'"'+(c.q?' title="'+cdEsc(c.q)+'"':'')+'>'+cdEsc(c.t)+'</span>'+(c.flag?'<i class="dlc-flag rom-flag">'+cdEsc(c.flag)+'</i>':'')+(c.q?'<small class="rom-cell-q">'+cdEsc(c.q)+'</small>':'');
}
function _romMatrix(){
  const s=ROM_MATRIX.map(r=>r.t+' '+ROM_FIGS.map(f=>r[f.id].t+' '+(r[f.id].q||'')).join(' ')).join(' ').replace(/­/g,'')+' '+_romFlat(ROM_MATRIX_NOTE);
  return '<div class="rom-mx-w cd-spot" data-s="'+cdEsc(s.toLowerCase())+'"><table class="rom-mx" role="table"><caption class="vh">What each playable character can do</caption>'
    +'<thead role="rowgroup"><tr role="row"><td role="cell"></td>'+ROM_FIGS.map(f=>'<th scope="col" role="columnheader" data-col="'+f.id+'"><span class="rom-fig"><img src="'+f.port+'" alt="" width="44" height="44" loading="lazy" decoding="async">'+f.name+'</span></th>').join('')+'</tr></thead>'
    +'<tbody role="rowgroup">'+ROM_MATRIX.map(r=>'<tr role="row"><th scope="row" role="rowheader">'+cdEsc(r.t)+'</th>'+ROM_FIGS.map(f=>'<td role="cell" data-col="'+f.id+'">'+_romCell(r[f.id])+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
    +'<p class="rom-mx-n">'+_romV(ROM_MATRIX_NOTE)+'</p></div>';
}
function _romSeriesLine(w){
  return '<p class="rom-series"><span class="rom-series-k">Romance series</span><b lang="en">'+cdEsc(w.series)+'</b> <span class="rom-de">'+cdEsc(w.seriesDe)+'</span>'+(w.seriesFlag?' '+_romV(w.seriesFlag):'')+'</p>';
}
function _romWitchBody(w){
  const steps=w.steps.map(s=>({t:{h:'<span lang="en">'+cdEsc(s.en)+'</span> <span class="rom-de">'+cdEsc(s.de)+'</span>'},d:{h:_romV(s.d)}}));
  return '<div class="rom-wb"><div class="rom-wb-a">'
    +cdFacts([['Location',w.where],['Entry',{h:_romV(w.entry)}],
      ['Sanctums',{h:w.sanct.map(x=>'<span class="rom-tag" lang="en">'+cdEsc(x)+'</span>').join('')+(w.sanct.length<4?' <span class="rom-de">only three</span>':'')}],
      ['Location of the Sanctums',{h:_romV(w.sanctLoc)}],
      ['Faction series',{h:'Gives a Witch\'s Token and, after clearing it, a recipe book. '+_romV(w.orders)}]],{wide:true,cls:'rom-facts'})
    +'<div class="rom-req"><h5 class="rom-k">Requirements</h5><ul>'+ROM_WITCH_REQ.map(x=>'<li>'+cdIcon('check')+'<span>'+cdEsc(x)+'</span></li>').join('')+'</ul></div>'
    +'</div><div class="rom-wb-b">'+_romSeriesLine(w)
    +cdStepper(steps,'rom-steps')
    +'<p class="rom-small">'+_romV(ROM_ORDER_NOTE)+(w.goals?' Target names in the game data: '+cdEsc(w.goals)+'.':'')+'</p>'
    +(w.extra?'<p class="rom-small">'+_romV(w.extra)+'</p>':'')
    +'</div></div>'
    +'<figure class="rom-gal"><div class="rom-gal-g">'+w.imgs.map(i=>'<img src="cd_assets/romanze/'+i.f+'-2x.webp" alt="'+cdEsc(i.alt)+'" width="1024" height="1024" loading="lazy" decoding="async">').join('')+'</div><figcaption>'+cdEsc(ROM_IMG_NOTE)+'</figcaption></figure>';
}
function _romWitchFold(w){
  const s=[w.name,w.title,w.titleEn,w.region,w.lead,w.where,_romFlat(w.entry),w.sanct.join(' '),_romPlain(w.sanctLoc),_romPlain(w.orders),w.series,w.seriesDe,
    w.steps.map(x=>x.en+' '+x.de+' '+_romFlat(x.d)).join(' '),w.goals||'',_romPlain(w.extra),ROM_WITCH_REQ.join(' '),_romPlain(ROM_ORDER_NOTE),ROM_IMG_NOTE,'Witch\'s Token recipe book faction questline romance marriage witch'].join(' ');
  return cdFold({title:{h:cdEsc(w.name)+' <small class="rom-t-sub">'+cdEsc(w.title)+'</small>'},lead:w.lead,
    icon:{src:w.port,alt:'Portrait of '+w.name,photo:true},tone:w.color,id:'rom-c-'+w.id,cls:'rom-cand',h:4,
    chips:[{i:'pin',t:w.region},{v:String(w.sanct.length),t:'Sanctums',c:'gold'},{v:'4',t:'Quests, proposal in the 4th'},{g:'♥',t:'Marriage as Kliff',c:'red'}],
    scene:{keys:['rom-'+w.id],tone:w.color,glyph:'♥'},
    aside:'<span class="rom-off-chip" aria-hidden="true"></span>',
    attrs:{'data-fig':'kliff','data-go-id':w.id},s,body:()=>_romWitchBody(w)});
}
function _romNpcFold(){
  const N=ROM_NPCS,s=[N.title,N.lead,N.rows.map(r=>r[0]+' '+_romFlat(r[1])).join(' '),N.gap,'kliff oongka damiane shopkeeper craftsman orcs'].join(' ');
  return cdFold({title:N.title,lead:N.lead,icon:{h:'<i class="cd-g rom-heart">♥</i>'},tone:'var(--red)',id:'rom-c-npcs',cls:'rom-cand rom-cand--npc',h:4,
    chips:[{t:'Kliff, Oongka, Damiane',c:'gold'},{t:'No questline of its own (Game8)'},{t:'Names from the game data',c:'ok'}],
    scene:{keys:['reg-pailune'],tone:'red',glyph:'♥'},aside:'<span class="rom-off-chip" aria-hidden="true"></span>',
    attrs:{'data-fig':'kliff oongka damiane','data-go-id':'npcs'},s,
    body:()=>_romRows(N.rows)+cdNote(N.gap,{kind:'warn',title:'What is missing'})});
}
function _romOutFold(){
  const O=ROM_OUT,s=[O.title,O.lead,_romFlat(O.rows)].join(' ');
  return cdFold({title:O.title,lead:O.lead,icon:{src:'cd_assets/npcs/witch-sylvia.webp',alt:'Portrait of Sylvia',photo:true},tone:'var(--slate)',id:'rom-c-aus',cls:'rom-cand rom-cand--out',h:4,s,
    attrs:{'data-go-id':'ausgeschlossen'},
    body:()=>'<ul class="rom-list">'+O.rows.map(r=>'<li>'+_romV(r)+'</li>').join('')+'</ul>'});
}
function _romCands(){
  const n=ROM_WITCHES.length+1,nOther=1;
  const pills=cdPills([{v:'all',t:'All',n,on:true}].concat(ROM_FIGS.map(f=>({v:f.id,t:f.name,n:f.id==='kliff'?n:nOther}))),{name:'rom-fig',label:'Filter candidates by playable character',cls:'rom-pills'});
  return '<p class="rom-p">'+cdEsc(ROM_CAND_NOTE)+'</p>'
    +'<div class="rom-filter"><span class="rom-filter-l">I play</span>'+pills+'<span class="rom-cnt" id="rom-cnt" role="status" aria-live="polite">'+n+' candidate entries</span></div>'
    +_romMatrix()
    +'<div class="cd-folds rom-cands" id="rom-cands">'+ROM_WITCHES.map(_romWitchFold).join('')+_romNpcFold()+_romOutFold()+'</div><p class="rom-small rom-cand-foot">'+cdEsc(ROM_CAND_FOOT)+'</p>';
}
function _romValueList(list,cls){
  return '<ul class="rom-vals'+(cls?' '+cls:'')+'">'+list.map(x=>'<li><span class="rom-vals-k">'+cdEsc(x.k)+(x.d||x.q?'<small>'+cdEsc(x.d||'')+(x.q?' <i class="dlc-flag rom-flag">'+cdEsc(x.q)+'</i>':'')+'</small>':'')+'</span><b class="rom-vals-v'+(x.q?' dlc-unb':'')+'">'+cdEsc(x.v)+'</b></li>').join('')+'</ul>';
}
function _romPlan(){
  const V=ROM_VALUES,sV=[V.up,V.down].flat().map(x=>x.k+' '+x.v+' '+(x.d||'')+' '+(x.q||'')).join(' ')+' '+V.foot;
  const sP=ROM_PLAN.map(p=>p.t+' '+_romFlat(p.d)).join(' ')+' '+ROM_META.planNote;
  return '<div class="rom-plan">'
    +'<article class="rom-card rom-plan-a cd-spot" data-s="'+cdEsc(sP.toLowerCase())+'"><header class="rom-card-h"><span class="rom-k">Recommendation of this wiki</span><h4>Order that follows from the evidence</h4></header>'
    +cdStepper(ROM_PLAN.map(p=>({t:p.t,d:{h:_romV(p.d)}})),'rom-steps')+'<p class="rom-small">'+cdEsc(ROM_META.planNote)+'</p></article>'
    +'<aside class="rom-card rom-plan-b cd-spot" data-s="'+cdEsc(sV.toLowerCase())+'"><header class="rom-card-h"><span class="rom-k">Confidence in the numbers</span><h4>What is known</h4></header>'
    +'<h5 class="rom-k rom-k--ok">Brings</h5>'+_romValueList(V.up)+'<h5 class="rom-k rom-k--warn">Costs</h5>'+_romValueList(V.down,'rom-vals--down')+'<p class="rom-small">'+cdEsc(V.foot)+'</p></aside></div>'
    +'<div class="cd-folds rom-folds">'
    +cdFold({title:ROM_RULES.title,lead:ROM_RULES.lead,icon:{h:cdIcon('info')},tone:'gold',id:'rom-regeln',h:4,s:[ROM_RULES.title,ROM_RULES.lead,ROM_RULES.rows.map(r=>r[0]+' '+_romFlat(r[1])).join(' ')].join(' '),body:()=>_romRows(ROM_RULES.rows)})
    +cdFold({title:ROM_GIFTS.title,lead:ROM_GIFTS.lead,icon:{h:'<i class="cd-g">❖</i>'},tone:'gold',id:'rom-geschenke',h:4,s:[ROM_GIFTS.title,ROM_GIFTS.lead,ROM_GIFTS.rows.map(r=>r[0]+' '+_romFlat(r[1])).join(' ')].join(' '),body:()=>_romRows(ROM_GIFTS.rows)})+_thKarten('romanze')
    +'</div>';
}
function _romWedding(){
  const W=ROM_WEDDING,s=W.cap+' '+W.rows.map(r=>r.t+' '+_romFlat(r.d)).join(' ');
  const sc=ROM_PERKS.map(p=>'<article class="rom-perk cd-spot" data-s="'+cdEsc((p.t+' '+_romFlat(p.d)).toLowerCase())+'"><span class="rom-perk-i" aria-hidden="true">'+(p.i?cdIcon(p.i):'<i class="cd-g">'+cdEsc(p.g)+'</i>')+'</span><div><h4>'+cdEsc(p.t)+'</h4><p>'+_romV(p.d)+'</p></div></article>').join('');
  return '<div class="rom-wed rom-card cd-spot" data-s="'+cdEsc(s.toLowerCase())+'"><figure class="rom-wed-f"><img src="'+W.img.f+'" alt="'+cdEsc(W.img.alt)+'" width="'+W.img.w+'" height="'+W.img.h+'" loading="lazy" decoding="async"><figcaption>'+cdEsc(W.cap)+'</figcaption></figure>'
    +'<dl class="rom-wed-l">'+W.rows.map(r=>'<div><dt>'+cdEsc(r.t)+'</dt><dd>'+_romV(r.d)+'</dd></div>').join('')+'</dl></div>'
    +'<div class="rom-perks-w"><h4 class="rom-sub">What you get from it</h4><div class="rom-perks">'+sc+'</div></div>';
}
function _romSocial(){
  const F=ROM_FEST,M=ROM_MULTI;
  const chips=F.chips.map(c=>Object.assign({},c,{c:'gold'}));
  return '<div class="cd-folds rom-folds">'
    +cdFold({title:{h:cdEsc(F.title)+' <small class="rom-t-sub">'+cdEsc(F.de)+'</small>'},lead:F.lead,icon:{h:'<svg class="cd-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 20 9.7-16"/><path d="m20.5 20-9.7-16"/><path d="M2.5 20h19"/><path d="m9 20 3-5.5 3 5.5"/></svg>'},tone:'amber',id:'rom-fest',cls:'rom-cand--fest',h:4,
      chips:chips.concat([{h:'<i class="dlc-flag rom-flag">'+cdEsc(F.chipsQ)+'</i>'}]),scene:{keys:['camp'],tone:'amber',glyph:'♥'},
      s:[F.title,F.de,F.lead,F.chips.map(c=>c.v+' '+c.t).join(' '),F.steps.map(x=>x.t+' '+_romFlat(x.d)).join(' '),F.gap,'festival preparations ross honorary greymanes'].join(' '),
      body:()=>'<div class="rom-fest-b">'+cdStepper(F.steps.map(x=>({t:x.t,d:{h:_romV(x.d)}})),'rom-steps')
        +'<aside class="rom-req"><h5 class="rom-k">What is missing</h5><p class="rom-small">'+_romV({v:F.gap,c:'nb'})+'</p><p class="rom-small">'+cdGoLink('camp','','Go to Greymane Camp')+'</p></aside></div>'})
    +cdFold({title:M.title,lead:M.lead,icon:{h:'<i class="cd-g">♥</i>'},tone:'red',id:'rom-mehrere',h:4,
      chips:[{t:'Court in parallel',c:'ok'},{t:'One marriage, open per character',c:'gold'},{t:'One character per target'}],
      s:[M.title,M.lead,M.rows.map(r=>r[0]+' '+_romFlat(r[1])).join(' ')].join(' '),body:()=>_romRows(M.rows)})
    +'</div>';
}
function _romTraps(){
  /* Erst was wirklich kostet (rot vor gold), dann ruhig als Liste, was nur hakt */
  const ds=t=>' data-s="'+cdEsc((t.t+' '+_romFlat(t.d)).toLowerCase())+'"',kind=k=>ROM_TRAPS.filter(t=>t.kind===k);
  return '<div class="rom-traps">'+kind('miss').concat(kind('warn')).map(t=>'<div class="rom-trap rom-trap--'+t.kind+'"'+ds(t)+'>'+cdNote({h:_romV(t.d)},{kind:t.kind,title:t.t})+'</div>').join('')+'</div>'
    +'<div class="rom-tips-w"><h4 class="rom-sub">If something goes wrong</h4><ul class="rom-tips rom-card cd-spot">'+kind('info').map(t=>'<li class="rom-tip"'+ds(t)+'>'+cdIcon('info')+'<b>'+cdEsc(t.t)+'</b><span>'+_romV(t.d)+'</span></li>').join('')+'</ul></div>'
    +'<div class="cd-folds rom-folds">'+cdFold({title:'Romance hotfixes',lead:ROM_FIX_NOTE,icon:{h:cdIcon('neutral')},tone:'ice',id:'rom-hotfixes',h:4,
      chips:[{v:String(ROM_FIXES.length),t:'Versions'},{t:'Stand '+ROM_META.stand,c:'ice'}],s:['hotfixes known bugs',ROM_FIX_NOTE,ROM_FIXES.map(f=>f.ver+' '+f.d).join(' ')].join(' '),
      body:()=>'<ol class="rom-fixes">'+ROM_FIXES.map(f=>'<li><b class="rom-fix-v">'+cdEsc(f.ver)+'</b><span class="rom-fix-date">'+cdEsc(f.date)+'</span><span class="rom-fix-d">'+cdEsc(f.d)+'</span></li>').join('')+'</ol>'})+'</div>';
}
function _romFaq(){
  return '<div class="cd-folds rom-faq">'+ROM_FAQ.map((f,i)=>cdFold({title:f.q,id:'rom-faq-'+i,s:f.q+' '+_romFlat(f.a),h:4,tone:'gold',body:()=>'<p>'+_romV(f.a)+'</p>'})).join('')+'</div>';
}
function _romEnd(){
  return '<section class="rom-sec rom-gaps" id="rom-offen" data-s="'+cdEsc(('what is not yet confirmed '+ROM_GAPS.join(' ')).toLowerCase())+'"><h3 class="sub-t rom-h">What is not yet confirmed</h3>'
    +'<ul>'+ROM_GAPS.map(x=>'<li>'+cdEsc(x)+'</li>').join('')+'</ul></section>'
    +cdSrc(ROM_SOURCES,'Sources')+'<p class="cd-src">Checked on '+cdEsc(ROM_META.checked)+'. Patch level of the notices: Patch '+cdEsc(ROM_META.stand)+'.</p>';
}
/* Filter: kein Neuaufbau, nur Zustände (Fokus und aufgeklappte Karten bleiben erhalten). */
function _romFilter(f){
  const box=document.getElementById('rom-cands'),wrap=box&&box.closest('.rom-sec');if(!box)return;
  wrap.setAttribute('data-fig',f);
  const fig=ROM_FIGS.find(x=>x.id===f);let n=0,all=0;
  box.querySelectorAll('.rom-cand[data-fig]').forEach(c=>{
    all++;const on=f==='all'||c.getAttribute('data-fig').split(' ').indexOf(f)>-1;
    c.classList.toggle('is-off',!on);if(on)n++;
    const chip=c.querySelector('.rom-off-chip');if(chip){chip.textContent=on||!fig?'':'As '+fig.name+': marriage disputed';chip.removeAttribute('aria-hidden');}
  });
  const cnt=document.getElementById('rom-cnt');
  if(cnt)cnt.textContent=f==='all'?all+' candidate entries':ROM_FIG_HINT[f];
}
document.addEventListener('cd-pills',function(e){if(e.detail&&e.detail.name==='rom-fig')_romFilter(e.detail.value);});
function renderRomanze(){
  const root=document.getElementById('rom-root');if(!root)return;
  if(root.firstChild){reapplySearch(root,null,0);return;}
  /* Kopf wie drHead, aber Szene nicht über die volle Breite (kleines Spielbild); w schiebt die Silhouetten in die Lücke vor den Kacheln */
  drMount('romanze',cdHero({kicker:'World & Map',title:'Romance & Marriage',glyph:'♥',tone:'red',cls:'dr-hero rom-hero',
      scene:{keys:['romanze','reg-pailune'],full:false,w:88},
      sub:'Since the “Charting the Unknown” DLC, you can court and marry NPCs. This page explains how it works and what is still open.',
      stats:[[ROM_WITCHES.length,'Witches confirmed by name'],[ROM_FIGS.length,'playable characters'],[100,'extended tier for the proposal'],[17,'new residences']]})
    +'<nav class="dr-jump" aria-label="Related pages">'+[['npcs','Characters & NPCs'],['witches','Witches & Fusion'],['camp','Greymane Camp'],['dlc','Charting the Unknown'],['dlc-quests','DLC-Quests']].map(l=>cdGoLink(l[0],'',l[1],'dr-jl')).join('')+'</nav>');
  root.innerHTML=
    cdNote({h:cdEsc(ROM_LEGEND)+' <span class="dlc-unb">Gray with note '+_dlcFlag('unb')+'</span> cites only one source or a conclusion of its own, <span class="dlc-nb">'+_dlcFlag('nb')+'</span> means searched, but nothing found. None of this has been tested in the game.'},{kind:'info',title:'How to read this page',cls:'rom-legend'})
    +_romSec('rom-weg','At a glance','',_romPath()+_romGauges())
    +_romSec('rom-kandidaten','Who qualifies','',_romCands(),'rom-sec--cands')
    +_romSec('rom-vertrauen','Build trust','',_romPlan())
    +_romSec('rom-heirat','Marriage and what it brings','',_romWedding())
    +_romSec('rom-sozial','Camp festival and multiple romances','',_romSocial())
    +_romSec('rom-fallen','Pitfalls','',_romTraps())
    +_romSec('rom-fragen','Frequently asked questions','',_romFaq())
    +_romEnd();
  reapplySearch(root,null,0);
}
