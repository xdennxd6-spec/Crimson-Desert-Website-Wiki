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
  checked: "13.11.2026",
  stand: "2.05.00",
  since: "29.10.2026",
  planNote: "Recommendation of this wiki, derived from the evidence. There is no calculated fastest or cheapest route, because the point values for the advanced tier are missing except for a single figure."
};

// Auf einen Blick. F 1.2 bis 1.6, 1.10, 4.1 bis 4.3, 4.7, 5.2, 5.7
const ROM_PATH = [
  {t: "Check heart", d: "In the interaction menu, a heart on the trust meter shows that the person can be romanced. Crossed out means: not romanceable, even with more trust."},
  {t: "Trust at 100", d: "Fill the normal trust first: greet, talk, give gifts, complete quests."},
  {t: "Flirt", d: "Interact > Flirt. On the first success you hand over flowers, after that the second bar starts."},
  {t: "Extended level at 100", d: "Give gifts and talk, once per type per game day."},
  {t: "Proposal", d: "Possible at 100. Witches additionally require their Sanctum quests and the romance questline."},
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
  {t: "Romance in general", kliff: {k: "yes", t: "Ja"}, oongka: {k: "yes", t: "Ja"}, damiane: {k: "yes", t: "Ja"}},
  {t: "Courting witches", kliff: {k: "yes", t: "Ja"},
    oongka: {k: "open", t: "Unclear", flag: "not confirmed", q: "Game8 sagt ja, VICE sagt nein."},
    damiane: {k: "open", t: "Unclear", flag: "not confirmed", q: "Game8 sagt ja, VICE sagt nein."}},
  {t: "Marrying witches", kliff: {k: "yes", t: "Ja"}, oongka: {k: "no", t: "Nein"}, damiane: {k: "no", t: "Nein"}},
  {t: "Marrying NPCs with a heart", kliff: {k: "yes", t: "Ja", flag: "Game8", c: "unb"}, oongka: {k: "yes", t: "Ja", flag: "Game8", c: "unb"}, damiane: {k: "yes", t: "Ja", flag: "Game8", c: "unb"}},
  {t: "Same-sex also possible", kliff: {k: "yes", t: "Yes, with heart"}, oongka: {k: "yes", t: "Yes, with heart"}, damiane: {k: "yes", t: "Yes, with heart"}},
  {t: "Own residence", kliff: {k: "yes", t: "Available", flag: "Game8", c: "unb"}, oongka: {k: "warn", t: "Must be built", flag: "Game8", c: "unb"}, damiane: {k: "warn", t: "Must be built", flag: "Game8", c: "unb"}},
  {t: "Bug in Greymanes quests", kliff: {k: "yes", t: "None"}, oongka: {k: "warn", t: "Faction quests stuck"}, damiane: {k: "warn", t: "Faction quests stuck"}}
];
const ROM_MATRIX_NOTE = ["Marrying witches: only as Kliff. Game8 and VICE state this explicitly, and in the game data all romance missions carry the name Kliff.",
  "Pearl Abyss does not confirm this. Other guides say \"all three\" in general, without naming the witches separately.", {v: "OutputLag relays a player's report from launch day about a marriage between Damiane and Bari, without evidence.", c: "unb", q: "Gegenstimme OutputLag"}];
const ROM_FIG_HINT = {
  kliff: "Marriageable as Kliff: the four witches and, per Game8, NPCs with a heart.",
  oongka: "Marriageable as Oongka per Game8: NPCs with a heart. The witches stay visible but grayed out, because she only marries Kliff.",
  damiane: "Marriageable as Damiane per Game8: NPCs with a heart. The witches stay visible but grayed out, because she only marries Kliff."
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
      {en: "On Knowing", de: "Über das Wissen", d: "Seek out Elowen and talk about her thoughts."},
      {en: "New Questions", de: "Eine neue Frage", d: ["After the conversation about wisdom, a letter arrives. Read the letter.", {v: "Meet at a cliff in the Reventine Monastery area.", c: "unb", q: "Game Overdrive"}]},
      {en: "An Evening Toast", de: "Ein Prost zum Abend", d: ["Prepare a special gift that softens her reason.", {v: "Recipe in the cauldron: 2 Water, 1 Sugar, 2 Fruit.", c: "unb", q: "Game Overdrive"}]},
      {en: "Known Answers", de: "Die Antwort vor Augen", d: "Tell Elowen your true feelings. This mission has two objectives: \"Express your feelings to Elowen\", then \"Propose to Elowen\". The proposal is not a separate task (game data)."}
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
    where: "Cottage in the middle of the Red Lake, Pailune, at Silverwolf Mountain.",
    entry: "Freezing figure in the shelter in the tundra of Pailune: light a fire, then go to the Red Lake, quest \"Witch of Kindness\". The guides' location details differ.",
    sanct: ["Exaltation", "Solace", "Deliverance", "Atonement"],
    sanctLoc: "Exaltation at Silverwolf Mountain, Solace in central Pailune, Deliverance at Stormtalon Ridge, Atonement at Haunted Hill.",
    orders: {v: "5 quests: introduction and 4 Sanctums.", c: "unb", q: "Game Overdrive"},
    series: "Beyond the Words", seriesDe: "Wahre Gefühle hinter den Worten", seriesFlag: {v: "Series name assigned to Bari", c: "unb", q: "Game Overdrive"},
    steps: [
      {en: "The Heart Held Within", de: "Das behütete Herz", d: "Visit Bari and find out what is behind her curt remarks."},
      {en: "Longing for the Ordinary", de: "Sehnsucht nach einem gewöhnlichen Leben", d: "The answer went over well, her letter has arrived. Read the letter."},
      {en: "An Unpredictable Heart", de: "Ein unberechenbares Herz", d: ["Help the young man with the secret method that only you know from her.", {v: "This includes the Force Palm herbal lozenge.", c: "unb", q: "Game Overdrive"}]},
      {en: "Kind Words", de: "Freundliche Worte", d: "Confess to Bari what you carried in your heart for so long. This mission has two objectives: \"Reveal your feelings to Bari\", then \"Propose to Bari\". The proposal is not a separate task (game data)."}
    ],
    goals: "\"Make the Palmar Pill Bari told you about\", \"Deliver medicine to Bari\" and \"A Village Date with Bari\"",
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
      {en: "The Cave's Calling", de: "Der Ruf der Höhle", d: "Visit Lyselia in the cave and speak to her carefully."},
      {en: "A World Beyond", de: "Jenseits der bekannten Welt", d: "Her letter has arrived. Read the letter."},
      {en: "One Starry Night", de: "Sternennacht", d: "Hope that she will remember the night sky."},
      {en: "Life Ahead of Us", de: "Die Welt, die vor uns liegt", d: "Together under the stars. This mission has two objectives: \"Confess your feelings to Lyselia\", then \"Propose to Lyselia\". The proposal is not a separate task (game data)."}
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
      {en: "Resilience in the Sandstorm", de: "Standhaftigkeit im Sandsturm", d: "Visit Areciel and ask why she never takes a break."},
      {en: "The Undrawn Blade", de: "Das ungezogene Schwert", d: "Her letter has arrived. Read the letter."},
      {en: "Power Yet Unleashed", de: "Noch nicht entfesselte Kraft", d: "Talk to her where she watches events from a distance."},
      {en: "Someone to Lean On", de: "Ein Mensch zum Anlehnen", d: "Confess your feelings to her. This mission has two objectives: \"Express your feelings to Areciel\", then \"Propose to Areciel\". The proposal is not a separate task (game data)."}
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
  "Play as Kliff for the marriage. Whether Oongka and Damiane can court them is unclear.",
  "A dove brings her letter; once read, the quest appears in the journal. New series quests appear near 50, 75 and 100 on the extended tier."
];
const ROM_ORDER_NOTE = {v: "Order inferred, not official.", c: "unb", q: "Game Overdrive"};
const ROM_IMG_NOTE = "Game images for this series from the game data. Which step belongs to which image is not confirmed.";
const ROM_CAND_NOTE = "Pearl Abyss has not published a candidate list. Only the four witches are confirmed by name; the game data names them, the notice only says \"witches\".";
const ROM_CAND_FOOT = "Locations and entry points of the witches come mostly from guides written before the DLC. Each witch has two separate lines: the faction series with the sanctums from the base game and the romance series from the DLC. Titles and contents of the series are in the game data; the order is inferred from their completion texts and matches Game Overdrive, but it is not official.";

// Alle anderen NPCs. F Abschnitt 2 Tabelle, 2.5 bis 2.7, 3.8, 4.4, Luecken 6 und 7
const ROM_NPCS = {
  title: "NPCs with heart icon",
  lead: "Shopkeepers, craftsmen, wandering residents and orcs may qualify. No source has a list of names.",
  rows: [
    ["How to tell", "Only by the heart icon on the trust bar in the interaction menu. Crossed out: not romanceable, regardless of trust."],
    ["Examples", {v: "Blacksmith, priest, beggar.", c: "unb", q: "OutputLag"}],
    ["Questline", {v: "No series of their own; at milestones they give recipes or items.", c: "unb", q: "Game8"}],
    ["Proposal", {v: "The bar is enough. This fits the notice, which names additional requirements only for some NPCs.", c: "unb", q: "Game8"}],
    ["Playable characters", "All three. Also same-sex, as long as the heart is shown; so Kliff also with men."],
    ["Spieldaten", {v: "The tables know a proposal in the shop and a condition \"marriageable\"; this fits shop owners as candidates.", c: "unb", q: "eigene Auslegung"}]
  ],
  gap: "Names and locations of further candidates are not confirmed anywhere, neither per character nor overall. It is also open whether Oongka and Damiane can court the witches and whether the reported marriage between Damiane and Bari was really possible."
};
// F 2.8 bis 2.12, W6, W12
const ROM_OUT = {
  title: "Who does not qualify",
  lead: "The playable characters among each other, Greymanes companions and a few individual cases.",
  rows: [
    "The three playable characters cannot court each other.",
    "Greymanes companions are not romanceable.",
    {v: "Goblins, alley vendors and children are excluded.", c: "unb", q: "OutputLag"},
    {v: "Woosa and Naira show no romance option; Cordelia is unconfirmed.", c: "unb", q: "OutputLag"},
    {v: "Sylvia and White Crow are considered not romanceable; the game tables have no entry for them.", c: "unb", q: "NoobFeed"}
  ]
};

// Empfohlenes Vorgehen. F Abschnitt 10, W1, W2
const ROM_PLAN = [
  {t: "Keep the game up to date", d: "At least 2.04.05, because the proposal quests could get stuck for some witches before that."},
  {t: "One character per target", d: "Choose Kliff for a witch."},
  {t: "Check the heart icon", d: "Before you invest time and gifts."},
  {t: "For witches, do the sanctums first", d: ["Complete the sanctums and the faction questline.", {v: "This gives trust anyway.", c: "unb", q: "games.gg"}]},
  {t: "Normal trust to 100", d: "Greet, talk, give gifts and complete requests daily; equip Solidarity and the Hare Leather Mask."},
  {t: "Flirt only at 100", d: "Otherwise it costs 10 trust per attempt."},
  {t: "Give a gift and talk once every game day", d: "Sleeping starts the next day."},
  {t: "Watch for the letter at around 50, 75 and 100", d: "The pigeon delivers it; then play the questline."},
  {t: "Use the camp feast", d: "If you are building up many candidates or want to save days. Costs are listed below under the feast."},
  {t: "Build beforehand as Oongka or Damiane", d: "Build a residence before the proposal. This is a safeguard as long as the requirement is unclear."}
];
// F 1.13 bis 1.16, 1.23, 1.24, 1.26, 7.3
const ROM_VALUES = {
  up: [
    {k: "Grüßen", v: "+5", d: "normal trust"},
    {k: "Erzählen", v: "up to +20", d: "rare information; at Game8 in the section on the romance bar", q: "Game8"},
    {k: "Aufträge", v: "usually +50", d: "State before the DLC", q: "Game8"},
    {k: "Solidarität I bis III", v: "+1 to +3", d: "State before the DLC", q: "Game8"},
    {k: "Hasenledermaske", v: "+2 per action", d: "State before the DLC", q: "Game8"}
  ],
  down: [
    {k: "Flirten vor Vertrauen 100", v: "−10", d: "per attempt"},
    {k: "Antrag zu früh", v: "−15", d: "rejected; bar not stated", q: "GIGA"}
  ],
  foot: "For the advanced tier, no other number is reliably assigned: besides the up to +20 for storytelling (Game8 only), VICE only says \"a few points\", and the gift values below name no bar."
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
    ["Main Story", "Romance does not require a completed main story, only the DLC."],
    ["Without the DLC", ["Saves with the DLC cannot be loaded without the DLC.", {v: "Without the DLC there is no Flirt option; the free update only brings the changes to Talk and Gifting.", c: "unb", q: "OutputLag"}]]
  ]
};
// F 9.1 bis 9.10, W3
const ROM_GIFTS = {
  title: "Gifts, gold bars, platinum",
  lead: "What works, what is open and why no fixed value for gold bars is given here.",
  rows: [
    ["What works", "The NPC's favorite items and gold bars."],
    ["During the romance", [{v: "For NPCs without their own romance line, gifts give considerably less trust while you are courting them.", c: "unb", q: "Game8"}, {v: "The game tables have a dedicated gift function for romance, which could fit.", c: "unb", q: "eigene Auslegung"}]],
    ["Value of a gold bar", [{v: "+10 for GIGA, 100 for Lyselia in a community database, +20 for the Troll Grovand in a search excerpt. Presumably this depends on the NPC and the bar.", c: "nb"}, {v: "Helps with normal trust.", c: "unb", q: "KeenGamer"}, {v: "Quickly helps the romance bar.", c: "unb", q: "OutputLag"}]],
    ["Example: Lyselia", {v: "Gold Bar, Mysterious Gift and Ring of the Witches 100 points each; poster: Shield Constellation Poster 40 points; Horn Tea and certain flower vases 20 points each. \"Horn Tea\" does not appear like this in the game texts. The article itself recommends checking in-game.", c: "unb", q: "Game Overdrive, Fremddatenbank"}],
    ["By race", {v: "Dwarf beer and ores +10, Orc wine +10 and ivory +20, Goblin gemstone +10, Shai Palmar leaf +30.", c: "unb", q: "Game8, before the DLC"}],
    ["Platinum", {v: "Not mentioned as a gift in any source. The game text calls it a material for catalysts.", c: "nb"}],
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
    {t: "Witches", d: "Additionally the quests in their Sanctums and the first three missions of the romance line. The fourth mission has two objectives: first the confession, then the proposal (game data)."},
    {t: "Other NPCs", d: ["Some have additional requirements.", {v: "For normal NPCs, the bar is enough.", c: "unb", q: "Game8"}]},
    {t: "Rejection", d: "Proposals can be rejected."},
    {t: "Residence beforehand?", d: [{v: "Unresolved: Game8 requires it, OutputLag calls that unconfirmed, the notice only mentions the assignment after the marriage. Kliff has a home anyway.", c: "nb"}]},
    {t: "The scene", d: ["Dedicated scene with flower arch, guests and priest.", {v: "The player character wears a fixed outfit, no choice.", c: "unb", q: "OutputLag"}, "\"Wedding Attire\" and three other wedding items are broken, non-equippable armor according to the game text."]}
  ]
};
// F 5.1 bis 5.12
const ROM_PERKS = [
  {i: "pin", t: "Icon on the map", d: "The spouse appears on the world map and minimap."},
  {i: "go", t: "Travel together", d: "Travel together via the \"Travel together\" interaction."},
  {g: "❖", t: "Gifts", d: ["The spouse regularly hands over gifts. The notice does not state type or timing.", {v: "Letters count as well.", c: "unb", q: "OutputLag"}]},
  {g: "✂", t: "Hairdresser", d: ["New in larger cities; also changes the spouse's appearance.", {v: "For the spouse, makeup only: eyeshadow, blush, lipstick.", c: "unb", q: "GIGA"}]},
  {g: "⌂", t: "Residence", d: ["17 new residences, buildable via mission dispatches. An assigned one becomes the spouse's place of residence; the map shows Kliff, Oongka or Damiane as owner.", {v: "The wedding does not grant a house.", c: "unb", q: "Game Overdrive"}, {v: "Costs in camp resources.", c: "unb", q: "OutputLag"}]},
  {g: "♥", t: "More closeness", d: {v: "Further interactions: hug and head pat.", c: "unb", q: "OutputLag"}},
  {i: "info", t: "No stats stated", d: ["No source mentions combat bonuses from marriage; that is no proof that there are none.", {v: "Children, family and trophies for marrying are not confirmed.", c: "nb"}]}
];
// F 8.1 bis 8.10, N137, W12
const ROM_FEST = {
  title: "Camp festival",
  de: "Fest der Graumähnen-Gäste im Camp",
  lead: "A mission hosts a time-limited festival at the camp. NPCs with enough trust come to visit, and their trust rises faster there.",
  chips: [
    {v: "3", t: "Members"}, {v: "18", t: "Game hours"}, {v: "13.000", t: "Wood"}, {v: "43.000", t: "Food"}, {v: "35.000", t: "Camp resources"}
  ],
  chipsQ: "Game8",
  steps: [
    {t: "Requirement", d: ["The camp line at Howling Hill; the notice's preview mentions a certain upgrade stage.", {v: "More precisely: the two \"Camp Expansion\" quests.", c: "unb", q: "games.gg"}]},
    {t: "Dispatch", d: ["\"Festival Preparations\" from Ross at the camp, at Howling Hill or in Pailune.", {v: "In Pailune Camp, first complete the construction jobs \"Pond\" and \"Insect Holders\".", c: "unb", q: "Game8"}]},
    {t: "Festival", d: [{v: "Starts after the dispatch and lasts 1 day 8 hours (32 game hours).", c: "unb", q: "Game8"}, {v: "The displayed wait times also apply during the festival.", c: "unb", q: "games.gg"}, "Since 2.04.03, the intervals between customer visits no longer get longer at night during festivals."]},
    {t: "Honorary Greymanes", d: ["Certain visitors can be hired as Honorary Greymanes and dispatched like Greymanes; some functions are missing for them.", {v: "Shop owners keep their shop.", c: "unb", q: "Game8"}]}
  ],
  gap: "Trust threshold, factor and required upgrade tier are not published."
};
// F 6.4, 7.1, 7.2, 7.5
const ROM_MULTI = {
  title: "Multiple romances",
  lead: "Multiple NPCs can be courted at the same time, but you are married to only one.",
  rows: [
    ["Simultaneously", "Multiple romances run in parallel. The notice says nothing about this; the guides agree."],
    ["New partner", "You must break up first."],
    ["One marriage per character?", {v: "Whether each of the three characters can have their own spouse is not answered by any source. The owner icons of the residences suggest it.", c: "nb"}],
    ["Character switching", "Use only one character per target; the reason is under Pitfalls."]
  ]
};

// Stolperfallen. F 1.13, 1.14, 2.4, 3.5, 3.6, 6.1 bis 6.5, 7.3 bis 7.7, N68
const ROM_TRAPS = [
  {kind: "warn", t: "Flirting too early", d: "Flirting before normal trust reaches 100 is rejected and costs 10 trust per attempt."},
  {kind: "warn", t: "Proposing too early", d: ["A proposal that is too early is rejected.", {v: "This costs 15 trust.", c: "unb", q: "GIGA"}]},
  {kind: "miss", t: "Character switching costs", d: ["If you flirt with an NPC as one character, the NPC's trust toward the other two drops. The German notice adds: when trust is subsequently increased.", {v: "No checked source states the amount or the affected bar.", c: "nb"}]},
  {kind: "miss", t: "Divorce has a price", d: ["\"Break Up\" in the interaction menu, then a short scene with a registrar or an annulment letter. The notice only says: \"This, however, comes at a price.\"", {v: "No checked source states the type or amount of the price.", c: "nb"}, {v: "Elowen returned to her witch house as a Vendor, and the romance could not be rebuilt. Whether this applies in general is open.", c: "unb", q: "GIGA"}]},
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
  {q: "Who can I marry?", a: ["The witches Elowen, Bari, Lyselia and Areciel, as well as NPCs with a heart icon.", {v: "There is no name list of further candidates anywhere.", c: "nb"}]},
  {q: "Can Oongka and Damiane marry?", a: ["Romance and marriage apply to all three characters, but the witches only marry Kliff.", {v: "Oongka and Damiane marry NPCs with a heart and must build a residence first.", c: "unb", q: "Game8"}]},
  {q: "Do I need the DLC?", a: ["Yes, romance and marriage came with \"Charting the Unknown\". A completed main story is not required.", {v: "Without the DLC there is no Flirt option.", c: "unb", q: "OutputLag"}]},
  {q: "How many days does it take until the wedding?", a: {v: "This cannot be calculated: the point values are missing except for one single figure, and no checked source gives the minimum number of days to 100.", c: "nb"}},
  {q: "What does a gold bar do, what does platinum do?", a: {v: "For Gold Bars the sources give different values, no value is confirmed. No source mentions Platinum as a gift.", c: "nb"}},
  {q: "What does marriage give?", a: "Map icon, traveling together, regular gifts, hairdresser and a place of residence for the partner. No source mentions combat bonuses."},
  {q: "Can I get a divorce?", a: ["Yes, the marriage can be dissolved, \"but this comes at a price\".", {v: "No checked source states the type or amount of the price.", c: "nb"}]}
];

// F Abschnitt 16
const ROM_GAPS = [
  "Point values per flirt and gift at the extended level (for telling stories only Game8: up to +20), minimum number of game days until 100",
  "Value of a gold bar; platinum as a gift",
  "Trust loss with the other characters: amount and affected bar",
  "Price of divorce; whether remarrying or a new romance with the same person is possible",
  "Candidate list per character except the four witches; excluded NPCs beyond the individual cases; whether Oongka and Damiane can romance witches; whether the reported marriage of Damiane and Bari was possible",
  "Whether a residence is required before the wedding; names, locations and costs of the 17 residences",
  "Whether each character can have their own spouse",
  "Rewards of the romance questlines, type and frequency of spouse gifts, game stats of marriage, trophies, children",
  "Titles and locations of the new preference books",
  "Fixed: trust threshold, factor, required upgrade level; second source for cost and duration",
  "Official order of the quest steps; which witches were affected by the bug from 2.04.05",
  "Game data only goes up to 2.04.03, everything is untested in game"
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
  {t: "Destructoid (30.10.2026)", url: "https://www.destructoid.com/how-to-romance-and-get-married-in-crimson-desert/"}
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
    +'<div class="rom-track" role="img" aria-label="'+cdEsc(g.t+': '+g.marks.map(m=>(m.near?'nahe ':'bei ')+m.at+' '+m.t).join(', '))+'"><span class="rom-track-fill"></span>'
    +g.marks.map(m=>'<span class="rom-mark'+(m.at===100?' rom-mark--end':'')+'" style="--at:'+m.at+'%"><i aria-hidden="true"></i><b>'+(m.near?'~':'')+m.at+'</b><small>'+cdEsc(m.t)+'</small></span>').join('')+'</div>'
    +'<p class="rom-gauge-d">'+cdEsc(g.d)+'</p></article>').join('')+'</div>';
}
function _romCell(c){
  return '<span class="rom-val rom-val--'+c.k+(c.c?' dlc-unb':'')+'"'+(c.q?' title="'+cdEsc(c.q)+'"':'')+'>'+cdEsc(c.t)+'</span>'+(c.flag?'<i class="dlc-flag rom-flag">'+cdEsc(c.flag)+'</i>':'')+(c.q?'<small class="rom-cell-q">'+cdEsc(c.q)+'</small>':'');
}
function _romMatrix(){
  const s=ROM_MATRIX.map(r=>r.t+' '+ROM_FIGS.map(f=>r[f.id].t+' '+(r[f.id].q||'')).join(' ')).join(' ').replace(/­/g,'')+' '+_romFlat(ROM_MATRIX_NOTE);
  return '<div class="rom-mx-w cd-spot" data-s="'+cdEsc(s.toLowerCase())+'"><table class="rom-mx" role="table"><caption class="vh">Was jede spielbare Figur kann</caption>'
    +'<thead role="rowgroup"><tr role="row"><td role="cell"></td>'+ROM_FIGS.map(f=>'<th scope="col" role="columnheader" data-col="'+f.id+'"><span class="rom-fig"><img src="'+f.port+'" alt="" width="44" height="44" loading="lazy" decoding="async">'+f.name+'</span></th>').join('')+'</tr></thead>'
    +'<tbody role="rowgroup">'+ROM_MATRIX.map(r=>'<tr role="row"><th scope="row" role="rowheader">'+cdEsc(r.t)+'</th>'+ROM_FIGS.map(f=>'<td role="cell" data-col="'+f.id+'">'+_romCell(r[f.id])+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
    +'<p class="rom-mx-n">'+_romV(ROM_MATRIX_NOTE)+'</p></div>';
}
function _romSeriesLine(w){
  return '<p class="rom-series"><span class="rom-series-k">Romanze-Reihe</span><b lang="en">'+cdEsc(w.series)+'</b> <span class="rom-de">'+cdEsc(w.seriesDe)+'</span>'+(w.seriesFlag?' '+_romV(w.seriesFlag):'')+'</p>';
}
function _romWitchBody(w){
  const steps=w.steps.map(s=>({t:{h:'<span lang="en">'+cdEsc(s.en)+'</span> <span class="rom-de">'+cdEsc(s.de)+'</span>'},d:{h:_romV(s.d)}}));
  return '<div class="rom-wb"><div class="rom-wb-a">'
    +cdFacts([['Fundort',w.where],['Einstieg',{h:_romV(w.entry)}],
      ['Sanktums',{h:w.sanct.map(x=>'<span class="rom-tag" lang="en">'+cdEsc(x)+'</span>').join('')+(w.sanct.length<4?' <span class="rom-de">nur drei</span>':'')}],
      ['Lage der Sanktums',{h:_romV(w.sanctLoc)}],
      ['Fraktionsreihe',{h:'Gibt eine Hexen-Marke (Witch\'s Token) und nach dem Säubern ein Rezeptbuch. '+_romV(w.orders)}]],{wide:true,cls:'rom-facts'})
    +'<div class="rom-req"><h5 class="rom-k">Voraussetzungen</h5><ul>'+ROM_WITCH_REQ.map(x=>'<li>'+cdIcon('check')+'<span>'+cdEsc(x)+'</span></li>').join('')+'</ul></div>'
    +'</div><div class="rom-wb-b">'+_romSeriesLine(w)
    +cdStepper(steps,'rom-steps')
    +'<p class="rom-small">'+_romV(ROM_ORDER_NOTE)+(w.goals?' Zielnamen in den Spieldaten: '+cdEsc(w.goals)+'.':'')+'</p>'
    +(w.extra?'<p class="rom-small">'+_romV(w.extra)+'</p>':'')
    +'</div></div>'
    +'<figure class="rom-gal"><div class="rom-gal-g">'+w.imgs.map(i=>'<img src="cd_assets/romanze/'+i.f+'-2x.webp" alt="'+cdEsc(i.alt)+'" width="1024" height="1024" loading="lazy" decoding="async">').join('')+'</div><figcaption>'+cdEsc(ROM_IMG_NOTE)+'</figcaption></figure>';
}
function _romWitchFold(w){
  const s=[w.name,w.title,w.titleEn,w.region,w.lead,w.where,_romFlat(w.entry),w.sanct.join(' '),_romPlain(w.sanctLoc),_romPlain(w.orders),w.series,w.seriesDe,
    w.steps.map(x=>x.en+' '+x.de+' '+_romFlat(x.d)).join(' '),w.goals||'',_romPlain(w.extra),ROM_WITCH_REQ.join(' '),_romPlain(ROM_ORDER_NOTE),ROM_IMG_NOTE,'Hexen-Marke Witch\'s Token Rezeptbuch Fraktionsreihe romanze heirat hexe witch'].join(' ');
  return cdFold({title:{h:cdEsc(w.name)+' <small class="rom-t-sub">'+cdEsc(w.title)+'</small>'},lead:w.lead,
    icon:{src:w.port,alt:'Porträt von '+w.name,photo:true},tone:w.color,id:'rom-c-'+w.id,cls:'rom-cand',h:4,
    chips:[{i:'pin',t:w.region},{v:String(w.sanct.length),t:'Sanktums',c:'gold'},{v:'4',t:'Quests, Antrag in der 4.'},{g:'♥',t:'Heirat als Kliff',c:'red'}],
    scene:{keys:['rom-'+w.id],tone:w.color,glyph:'♥'},
    aside:'<span class="rom-off-chip" aria-hidden="true"></span>',
    attrs:{'data-fig':'kliff','data-go-id':w.id},s,body:()=>_romWitchBody(w)});
}
function _romNpcFold(){
  const N=ROM_NPCS,s=[N.title,N.lead,N.rows.map(r=>r[0]+' '+_romFlat(r[1])).join(' '),N.gap,'kliff oongka damiane ladenbesitzer handwerker orks'].join(' ');
  return cdFold({title:N.title,lead:N.lead,icon:{h:'<i class="cd-g rom-heart">♥</i>'},tone:'var(--red)',id:'rom-c-npcs',cls:'rom-cand rom-cand--npc',h:4,
    chips:[{t:'Kliff, Oongka, Damiane',c:'gold'},{t:'Keine eigene Reihe (Game8)'},{t:'Liste fehlt',c:'warn'}],
    scene:{keys:['reg-pailune'],tone:'red',glyph:'♥'},aside:'<span class="rom-off-chip" aria-hidden="true"></span>',
    attrs:{'data-fig':'kliff oongka damiane','data-go-id':'npcs'},s,
    body:()=>_romRows(N.rows)+cdNote(N.gap,{kind:'warn',title:'Was fehlt'})});
}
function _romOutFold(){
  const O=ROM_OUT,s=[O.title,O.lead,_romFlat(O.rows)].join(' ');
  return cdFold({title:O.title,lead:O.lead,icon:{src:'cd_assets/npcs/witch-sylvia.webp',alt:'Porträt von Sylvia',photo:true},tone:'var(--slate)',id:'rom-c-aus',cls:'rom-cand rom-cand--out',h:4,s,
    attrs:{'data-go-id':'ausgeschlossen'},
    body:()=>'<ul class="rom-list">'+O.rows.map(r=>'<li>'+_romV(r)+'</li>').join('')+'</ul>'});
}
function _romCands(){
  const n=ROM_WITCHES.length+1,nOther=1;
  const pills=cdPills([{v:'all',t:'Alle',n,on:true}].concat(ROM_FIGS.map(f=>({v:f.id,t:f.name,n:f.id==='kliff'?n:nOther}))),{name:'rom-fig',label:'Kandidaten nach spielbarer Figur filtern',cls:'rom-pills'});
  return '<p class="rom-p">'+cdEsc(ROM_CAND_NOTE)+'</p>'
    +'<div class="rom-filter"><span class="rom-filter-l">Ich spiele</span>'+pills+'<span class="rom-cnt" id="rom-cnt" role="status" aria-live="polite">'+n+' Kandidaten-Einträge</span></div>'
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
    +'<article class="rom-card rom-plan-a cd-spot" data-s="'+cdEsc(sP.toLowerCase())+'"><header class="rom-card-h"><span class="rom-k">Empfehlung dieses Wikis</span><h4>Reihenfolge, die sich aus den Belegen ergibt</h4></header>'
    +cdStepper(ROM_PLAN.map(p=>({t:p.t,d:{h:_romV(p.d)}})),'rom-steps')+'<p class="rom-small">'+cdEsc(ROM_META.planNote)+'</p></article>'
    +'<aside class="rom-card rom-plan-b cd-spot" data-s="'+cdEsc(sV.toLowerCase())+'"><header class="rom-card-h"><span class="rom-k">Vertrauen in Zahlen</span><h4>Was bekannt ist</h4></header>'
    +'<h5 class="rom-k rom-k--ok">Bringt</h5>'+_romValueList(V.up)+'<h5 class="rom-k rom-k--warn">Kostet</h5>'+_romValueList(V.down,'rom-vals--down')+'<p class="rom-small">'+cdEsc(V.foot)+'</p></aside></div>'
    +'<div class="cd-folds rom-folds">'
    +cdFold({title:ROM_RULES.title,lead:ROM_RULES.lead,icon:{h:cdIcon('info')},tone:'gold',id:'rom-regeln',h:4,s:[ROM_RULES.title,ROM_RULES.lead,ROM_RULES.rows.map(r=>r[0]+' '+_romFlat(r[1])).join(' ')].join(' '),body:()=>_romRows(ROM_RULES.rows)})
    +cdFold({title:ROM_GIFTS.title,lead:ROM_GIFTS.lead,icon:{h:'<i class="cd-g">❖</i>'},tone:'gold',id:'rom-geschenke',h:4,s:[ROM_GIFTS.title,ROM_GIFTS.lead,ROM_GIFTS.rows.map(r=>r[0]+' '+_romFlat(r[1])).join(' ')].join(' '),body:()=>_romRows(ROM_GIFTS.rows)})
    +'</div>';
}
function _romWedding(){
  const W=ROM_WEDDING,s=W.cap+' '+W.rows.map(r=>r.t+' '+_romFlat(r.d)).join(' ');
  const sc=ROM_PERKS.map(p=>'<article class="rom-perk cd-spot" data-s="'+cdEsc((p.t+' '+_romFlat(p.d)).toLowerCase())+'"><span class="rom-perk-i" aria-hidden="true">'+(p.i?cdIcon(p.i):'<i class="cd-g">'+cdEsc(p.g)+'</i>')+'</span><div><h4>'+cdEsc(p.t)+'</h4><p>'+_romV(p.d)+'</p></div></article>').join('');
  return '<div class="rom-wed rom-card cd-spot" data-s="'+cdEsc(s.toLowerCase())+'"><figure class="rom-wed-f"><img src="'+W.img.f+'" alt="'+cdEsc(W.img.alt)+'" width="'+W.img.w+'" height="'+W.img.h+'" loading="lazy" decoding="async"><figcaption>'+cdEsc(W.cap)+'</figcaption></figure>'
    +'<dl class="rom-wed-l">'+W.rows.map(r=>'<div><dt>'+cdEsc(r.t)+'</dt><dd>'+_romV(r.d)+'</dd></div>').join('')+'</dl></div>'
    +'<div class="rom-perks-w"><h4 class="rom-sub">Was du davon hast</h4><div class="rom-perks">'+sc+'</div></div>';
}
function _romSocial(){
  const F=ROM_FEST,M=ROM_MULTI;
  const chips=F.chips.map(c=>Object.assign({},c,{c:'gold'}));
  return '<div class="cd-folds rom-folds">'
    +cdFold({title:{h:cdEsc(F.title)+' <small class="rom-t-sub">'+cdEsc(F.de)+'</small>'},lead:F.lead,icon:{h:'<svg class="cd-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3.5 20 9.7-16"/><path d="m20.5 20-9.7-16"/><path d="M2.5 20h19"/><path d="m9 20 3-5.5 3 5.5"/></svg>'},tone:'amber',id:'rom-fest',cls:'rom-cand--fest',h:4,
      chips:chips.concat([{h:'<i class="dlc-flag rom-flag">'+cdEsc(F.chipsQ)+'</i>'}]),scene:{keys:['camp'],tone:'amber',glyph:'♥'},
      s:[F.title,F.de,F.lead,F.chips.map(c=>c.v+' '+c.t).join(' '),F.steps.map(x=>x.t+' '+_romFlat(x.d)).join(' '),F.gap,'festival preparations ross ehrengraumähnen honorary greymanes'].join(' '),
      body:()=>'<div class="rom-fest-b">'+cdStepper(F.steps.map(x=>({t:x.t,d:{h:_romV(x.d)}})),'rom-steps')
        +'<aside class="rom-req"><h5 class="rom-k">Was fehlt</h5><p class="rom-small">'+_romV({v:F.gap,c:'nb'})+'</p><p class="rom-small">'+cdGoLink('camp','','Zum Graumähnen-Camp')+'</p></aside></div>'})
    +cdFold({title:M.title,lead:M.lead,icon:{h:'<i class="cd-g">♥</i>'},tone:'red',id:'rom-mehrere',h:4,
      chips:[{t:'Parallel umwerben',c:'ok'},{t:'Eine Ehe, je Figur offen',c:'gold'},{t:'Eine Figur je Zielperson'}],
      s:[M.title,M.lead,M.rows.map(r=>r[0]+' '+_romFlat(r[1])).join(' ')].join(' '),body:()=>_romRows(M.rows)})
    +'</div>';
}
function _romTraps(){
  /* Erst was wirklich kostet (rot vor gold), dann ruhig als Liste, was nur hakt */
  const ds=t=>' data-s="'+cdEsc((t.t+' '+_romFlat(t.d)).toLowerCase())+'"',kind=k=>ROM_TRAPS.filter(t=>t.kind===k);
  return '<div class="rom-traps">'+kind('miss').concat(kind('warn')).map(t=>'<div class="rom-trap rom-trap--'+t.kind+'"'+ds(t)+'>'+cdNote({h:_romV(t.d)},{kind:t.kind,title:t.t})+'</div>').join('')+'</div>'
    +'<div class="rom-tips-w"><h4 class="rom-sub">Wenn etwas hakt</h4><ul class="rom-tips rom-card cd-spot">'+kind('info').map(t=>'<li class="rom-tip"'+ds(t)+'>'+cdIcon('info')+'<b>'+cdEsc(t.t)+'</b><span>'+_romV(t.d)+'</span></li>').join('')+'</ul></div>'
    +'<div class="cd-folds rom-folds">'+cdFold({title:'Hotfixes zur Romanze',lead:ROM_FIX_NOTE,icon:{h:cdIcon('neutral')},tone:'ice',id:'rom-hotfixes',h:4,
      chips:[{v:String(ROM_FIXES.length),t:'Versionen'},{t:'Stand '+ROM_META.stand,c:'ice'}],s:['Hotfixes bekannte Fehler',ROM_FIX_NOTE,ROM_FIXES.map(f=>f.ver+' '+f.d).join(' ')].join(' '),
      body:()=>'<ol class="rom-fixes">'+ROM_FIXES.map(f=>'<li><b class="rom-fix-v">'+cdEsc(f.ver)+'</b><span class="rom-fix-date">'+cdEsc(f.date)+'</span><span class="rom-fix-d">'+cdEsc(f.d)+'</span></li>').join('')+'</ol>'})+'</div>';
}
function _romFaq(){
  return '<div class="cd-folds rom-faq">'+ROM_FAQ.map((f,i)=>cdFold({title:f.q,id:'rom-faq-'+i,s:f.q+' '+_romFlat(f.a),h:4,tone:'gold',body:()=>'<p>'+_romV(f.a)+'</p>'})).join('')+'</div>';
}
function _romEnd(){
  return '<section class="rom-sec rom-gaps" id="rom-offen" data-s="'+cdEsc(('was noch nicht belegt ist '+ROM_GAPS.join(' ')).toLowerCase())+'"><h3 class="sub-t rom-h">Was noch nicht belegt ist</h3>'
    +'<ul>'+ROM_GAPS.map(x=>'<li>'+cdEsc(x)+'</li>').join('')+'</ul></section>'
    +cdSrc(ROM_SOURCES,'Quellen')+'<p class="cd-src">Geprüft am '+cdEsc(ROM_META.checked)+'. Spielstand der Notices: Patch '+cdEsc(ROM_META.stand)+'.</p>';
}
/* Filter: kein Neuaufbau, nur Zustände (Fokus und aufgeklappte Karten bleiben erhalten). */
function _romFilter(f){
  const box=document.getElementById('rom-cands'),wrap=box&&box.closest('.rom-sec');if(!box)return;
  wrap.setAttribute('data-fig',f);
  const fig=ROM_FIGS.find(x=>x.id===f);let n=0,all=0;
  box.querySelectorAll('.rom-cand[data-fig]').forEach(c=>{
    all++;const on=f==='all'||c.getAttribute('data-fig').split(' ').indexOf(f)>-1;
    c.classList.toggle('is-off',!on);if(on)n++;
    const chip=c.querySelector('.rom-off-chip');if(chip){chip.textContent=on||!fig?'':'Als '+fig.name+': keine Heirat';chip.removeAttribute('aria-hidden');}
  });
  const cnt=document.getElementById('rom-cnt');
  if(cnt)cnt.textContent=f==='all'?all+' Kandidaten-Einträge':ROM_FIG_HINT[f];
}
document.addEventListener('cd-pills',function(e){if(e.detail&&e.detail.name==='rom-fig')_romFilter(e.detail.value);});
function renderRomanze(){
  const root=document.getElementById('rom-root');if(!root)return;
  if(root.firstChild){reapplySearch(root,null,0);return;}
  /* Kopf wie drHead, aber Szene nicht über die volle Breite (kleines Spielbild); w schiebt die Silhouetten in die Lücke vor den Kacheln */
  drMount('romanze',cdHero({kicker:'Welt & Karte',title:'Romanze & Ehe',glyph:'♥',tone:'red',cls:'dr-hero rom-hero',
      scene:{keys:['romanze','reg-pailune'],full:false,w:88},
      sub:'Seit dem DLC „Charting the Unknown“ lassen sich NPCs umwerben und heiraten. Hier steht, wie das geht und was noch offen ist.',
      stats:[[ROM_WITCHES.length,'Hexen namentlich belegt'],[ROM_FIGS.length,'spielbare Figuren'],[100,'erweiterte Stufe für den Antrag'],[17,'neue Wohnsitze']]})
    +'<nav class="dr-jump" aria-label="Verwandte Seiten">'+[['npcs','Charaktere & NPCs'],['witches','Hexen & Fusion'],['camp','Graumähnen-Camp'],['dlc','Charting the Unknown'],['dlc-quests','DLC-Quests']].map(l=>cdGoLink(l[0],'',l[1],'dr-jl')).join('')+'</nav>');
  root.innerHTML=
    cdNote({h:cdEsc(ROM_LEGEND)+' <span class="dlc-unb">Grau mit Vermerk '+_dlcFlag('unb')+'</span> nennt nur eine Quelle oder einen eigenen Schluss, <span class="dlc-nb">'+_dlcFlag('nb')+'</span> heißt gesucht, aber nichts gefunden. Nichts davon wurde im Spiel getestet.'},{kind:'info',title:'So liest du die Seite',cls:'rom-legend'})
    +_romSec('rom-weg','Auf einen Blick','',_romPath()+_romGauges())
    +_romSec('rom-kandidaten','Wer kommt infrage','',_romCands(),'rom-sec--cands')
    +_romSec('rom-vertrauen','Vertrauen aufbauen','',_romPlan())
    +_romSec('rom-heirat','Heirat und was sie bringt','',_romWedding())
    +_romSec('rom-sozial','Camp-Fest und mehrere Romanzen','',_romSocial())
    +_romSec('rom-fallen','Stolperfallen','',_romTraps())
    +_romSec('rom-fragen','Häufige Fragen','',_romFaq())
    +_romEnd();
  reapplySearch(root,null,0);
}
