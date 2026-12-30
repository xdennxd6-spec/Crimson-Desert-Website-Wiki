import { createHash } from "crypto";

// Prüfwerte über den Inhalt mit LF-Zeilenenden: Der PC checkt Dateien teils als CRLF aus,
// der Pi und Worktrees als LF. Über rohe Bytes sprangen die Werte je Rechner hin und her (16.11.2026).
const lfText = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { deN, deT } from "./seo-parts/_de.mjs";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

let fail = 0;
const ok = (c, m) => { console.log((c ? "  ok   " : "  FAIL ") + m); if (!c) fail++; };
// HTML-Entities zur realen Textlaenge decodieren (Google misst gerenderten Text)
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&[a-z]+;/g, "x");

// ── 1. Bild-Maps: absolute URLs + lokale Existenz ────────────────────────────
// Seit dem Split (23.08.2026) liegen die Daten-Konstanten in data/*.js;
// fuer extract() zaehlt index.html + alle Datendateien als EIN Quelltext.
const JS_DIR = path.join(ROOT, "js");
// Fehlt der js/-Ordner (aelterer Checkout oder Rueckbau des Performance-Pakets), klar melden statt
// mit rohem ENOENT/Stacktrace abzubrechen. Der Erfolgsfall aendert sich nicht.
const appDateien = fs.existsSync(JS_DIR)
  ? fs.readdirSync(JS_DIR).filter(f => /^app-[A-Za-z0-9_-]+\.js$/.test(f)).sort()
  : [];
if (!fs.existsSync(JS_DIR)) ok(false, "js/app-*.js fehlen: Ordner js/ nicht gefunden (Performance-Paket nicht eingespielt?)");
const appTexte = appDateien.map(f => ({ file: "js/" + f, text: fs.readFileSync(path.join(JS_DIR, f), "utf8") }));
const html = [
  fs.readFileSync(path.join(ROOT, "index.html"), "utf8"),
  ...fs.readdirSync(path.join(ROOT, "data")).filter(f => f.endsWith(".js")).sort()
    .map(f => fs.readFileSync(path.join(ROOT, "data", f), "utf8")),
  // 21.11.2026 (Performance-Paket): App-Quelltext = index.html + data/*.js + js/app-*.js.
  // extract() braucht das z.B. fuer INSEL_LINKS, das mit dem Paket in js/app-02-core.js steht.
  ...appTexte.map(a => a.text),
].join("\n");
function extract(name) {
  const re = new RegExp("const " + name + "\\s*=\\s*(\\[|\\{)");
  const m = re.exec(html);
  let i = m.index + m[0].length - 1;
  const open = html[i], close = open === "[" ? "]" : "}";
  let d = 0, s = null, e = false;
  for (let j = i; j < html.length; j++) {
    const c = html[j];
    if (e) { e = false; continue; }
    if (c === "\\") { e = true; continue; }
    if (s) { if (c === s) s = null; continue; }
    if (c === '"' || c === "'" || c === "`") { s = c; continue; }
    if (c === open) d++;
    else if (c === close) { d--; if (d === 0) return eval("(" + html.slice(i, j + 1) + ")"); }
  }
}
const B = extract("BOSS_IMGS"), W = extract("WEAPON_IMGS");
// Soll-Mengen dynamisch aus index.html ableiten (bleibt gueltig wenn Daten wachsen)
const N_BOSSES = extract("BOSSES").length;
const N_WEAPONS = extract("WEAPONS").length;
const N_TE = extract("TRUE_ENDING").length;
// NEU (8-Seiten-Erweiterung): Soll-Mengen fuer die 5 zusaetzlichen SEO-Seiten,
// ebenso dynamisch aus index.html abgeleitet statt fest verdrahtet. ENEMIES ist
// (anders als BOSSES/WEAPONS/TRUE_ENDING/ARMOR/CRAFTING/TROPHIES/SIDE_QUESTS)
// kein flaches Array, sondern ein Objekt aus Gruppen-Arrays (wild/kreaturen/
// fraktionen) — darum Summe aller Gruppenlaengen statt .length direkt, analog
// zu GROUPS.reduce(...) in parts/bestiarium.mjs, aber ohne die Gruppennamen
// fest zu verdrahten.
const N_ARMOR = extract("ARMOR").length;
const N_CRAFTING = extract("CRAFTING").length;
const N_TROPHIES = extract("TROPHIES").length;
const ENEMIES = extract("ENEMIES");
const N_ENEMIES = Object.values(ENEMIES).reduce((sum, arr) => sum + arr.length, 0);
const N_SIDE_QUESTS = extract("SIDE_QUESTS").length;
// NEU (26.08.2026): hauptquests.html und patch-notes.html. MAIN_QUESTS ist wie
// ENEMIES nicht flach, sondern nach Kapiteln gruppiert -- deshalb Summe der
// quests-Arrays statt .length, analog zu parts/hauptquests.mjs.
const MAIN_QUESTS = extract("MAIN_QUESTS");
const N_MAIN_QUESTS = MAIN_QUESTS.reduce((sum, c) => sum + c.quests.length, 0);
const PATCHES = extract("PATCHES");
const N_PATCHES = PATCHES.length;
// Patch-Notes-Umbau (fest seit 29.10.2026): patch-notes.html zeigt die 2.x-Patches (ab Enhanced),
// patch-notes-1.html das Archiv aller 1.x-Patches. Trennung hier selbst nachgebaut (Versionspraefix),
// nicht aus seo-parts/patch-notes.mjs importiert.
const PATCHES_2X = PATCHES.filter((p) => /^2\./.test(p.ver));
const PATCHES_1X = PATCHES.filter((p) => !/^2\./.test(p.ver));
const N_PATCHES_2X = PATCHES_2X.length, N_PATCHES_1X = PATCHES_1X.length;
const zahlenIn = (s) => (String(s).match(/\d+/g) || []).map(Number);
// NEU (29.08.2026): fraktionen.html und npcs.html. FAC_DATA ist wie MAIN_QUESTS
// nach Ebenen gruppiert (Region -> Fraktion -> Quests), daher Summe aller
// quests-Arrays statt .length. NPCS ist wie ENEMIES ein Objekt aus
// Gruppen-Arrays (companions/allies/antagonists/merchants), daher Summe aller
// Gruppenlaengen. Beides bewusst hier neu gerechnet und NICHT aus ZAHLEN() der
// Module gezogen -- ein Fehler dort soll auffallen, nicht mitlaufen.
const FAC_DATA = extract("FAC_DATA");
const N_FAC_QUESTS = FAC_DATA.regions.reduce((sum, r) =>
  sum + r.factions.reduce((m, f) => m + f.quests.length, 0), 0);
const NPCS = extract("NPCS");
const N_NPCS = Object.values(NPCS).reduce((sum, arr) => sum + arr.length, 0);
// NEU (07.10.2026): zehn Themen-Seiten. Soll-Mengen auch hier bewusst selbst
// gerechnet statt aus ZAHLEN()/COUNT_CHECK() der Module uebernommen.
// RUINS_DATA steht in data/d08-ruins-data.js als "var", extract() sucht "const".
const extractVar = (name) => {
  const m = new RegExp("(?:var|let|const) " + name + "\\s*=\\s*([\\[{])").exec(html);
  if (!m) throw new Error("Datenstruktur nicht gefunden: " + name);
  const i = m.index + m[0].length - 1;
  const open = html[i], close = open === "[" ? "]" : "}";
  let d = 0, s = null, e = false;
  for (let j = i; j < html.length; j++) {
    const c = html[j];
    if (e) { e = false; continue; }
    if (c === "\\") { e = true; continue; }
    if (s) { if (c === s) s = null; continue; }
    if (c === '"' || c === "'" || c === "`") { s = c; continue; }
    if (c === open) d++;
    else if (c === close) { d--; if (d === 0) return eval("(" + html.slice(i, j + 1) + ")"); }
  }
  throw new Error("Klammern unbalanciert bei: " + name);
};
const KLIFF_BAEUME = [["Kliff", extract("KLIFF_STAMINA")], ["Kliff", extract("KLIFF_SPIRIT")], ["Kliff", extract("KLIFF_HEALTH")]];
const SKILL_BAEUME = [...KLIFF_BAEUME, ["Damiane", extract("DAMIANE_SKILLS")], ["Oongka", extract("OONGKA_SKILLS")]];
const WATCH_AND_LEARN = extract("WATCH_AND_LEARN");
const N_SKILLS = SKILL_BAEUME.reduce((n, [, b]) => n + b.length, 0);
const CORES = extract("CORES"), CORE_TIERS = extract("CORE_TIERS");
const CHAPTERS = extract("CHAPTERS");
const PUZZLES = extract("PUZZLES");
const RUINS_DATA = extractVar("RUINS_DATA");
const RUINEN = Object.values(RUINS_DATA).flat();
const SECRETS = Object.fromEntries(["SECRETS_EASTER_EGGS", "SECRETS_LOCATIONS", "SECRETS_MECHANICS",
  "SECRETS_HIDDEN_WEAPONS", "SECRETS_CRESSET_REGIONS", "SECRETS_TOOLS", "FRAGMENT_REGIONS", "CRESSET_REGIONS"]
  .map((n) => [n, extract(n)]));
const N_SECRETS = ["SECRETS_EASTER_EGGS", "SECRETS_LOCATIONS", "SECRETS_MECHANICS", "SECRETS_HIDDEN_WEAPONS",
  "SECRETS_CRESSET_REGIONS", "SECRETS_TOOLS", "FRAGMENT_REGIONS"].reduce((n, k) => n + SECRETS[k].length, 0);
const MOUNTS = extract("MOUNTS"), PETS = extract("PETS");
const WITCHES = extract("WITCHES"), WITCH_SYNTHESIS = extract("WITCH_SYNTHESIS");
const ACCESSORIES = extract("ACCESSORIES");
const ROM_WITCHES = extract("ROM_WITCHES"), ROM_FIGS = extract("ROM_FIGS");
// NEU (08.11.2026): reitausruestung.html, Daten in data/d14-reit.js
const REIT = extract("REIT_AUSRUESTUNG"), REIT_VERWEISE = extract("REIT_VERWEISE"), REIT_ARTEN = extract("REIT_ARTEN");
// NEU (11.11.2026): inseln.html, Daten in data/d15-inseln.js; INSEL_LINKS (Namensliste fuer Verlinkungen) steht in index.html
const INSELN = extract("INSELN");
// NEU (31.10.2026): charting-the-unknown.html (erster DLC, Daten in data/d12-dlc.js). Soll-Menge hier selbst
// gerechnet: je Datenzeile ein <tr id="dlc-...">, dazu die in WEAPONS/ARMOR mit dem Feld dlc gekennzeichneten Teile.
const DLC = Object.fromEntries(["DLC_META", "DLC_SHIPS", "DLC_SHIP_PARTS", "DLC_ISLANDS", "DLC_MOUNTS", "DLC_QUESTS",
  "DLC_BOSSES", "DLC_GARDEN"].map((n) => [n.slice(4), extract(n)]));
// Nachtlauf 01.11.2026: Seehandel-Waren, Wohnsitze, Relic-Haendler und weitere Ausruestung (duerfen fehlen oder leer sein).
Object.assign(DLC, Object.fromEntries(["DLC_TRADE", "DLC_HOMES", "DLC_RELIC_SHOPS", "DLC_GEAR_EXTRA"].map((n) => {
  let v = []; try { v = extract(n); } catch { v = []; }
  return [n.slice(4), Array.isArray(v) ? v.filter(Boolean) : []];
})));
const DLC_GEAR_W = extract("WEAPONS").filter((w) => w && w.dlc), DLC_GEAR_A = extract("ARMOR").filter((a) => a && a.dlc);
const N_DLC_ROWS = DLC.SHIPS.length + DLC.SHIP_PARTS.length + DLC.ISLANDS.length + DLC.MOUNTS.length + DLC.QUESTS.length
  + DLC.BOSSES.length + DLC.GARDEN.length + DLC_GEAR_W.length + DLC_GEAR_A.length
  + DLC.TRADE.length + DLC.HOMES.length + DLC.RELIC_SHOPS.length + DLC.GEAR_EXTRA.length;
// 17.11.2026: dlc-quests.html zaehlt jeden Schritt (DLC_QUESTS[].steps) als eigenes <h3 class="dq-step">.
const N_DLC_STEPS = DLC.QUESTS.reduce((n, q) => n + (Array.isArray(q.steps) ? q.steps.filter(Boolean).length : 0), 0);
const allImgVals = [...Object.values(B), ...Object.values(W)];
const absUrls = allImgVals.filter((v) => /^https?:/i.test(v));
console.log(`\n[Bild-Maps] BOSS_IMGS=${Object.keys(B).length}, WEAPON_IMGS=${Object.keys(W).length}, absolute URLs=${absUrls.length}`);
const localImgs = allImgVals.filter((v) => !/^https?:/i.test(v));
const missingLocal = localImgs.filter((v) => !fs.existsSync(path.join(ROOT, v)));
ok(missingLocal.length === 0, `alle ${localImgs.length} lokalen Bildpfade existieren (fehlend: ${missingLocal.length})`);
missingLocal.slice(0, 8).forEach((v) => console.log("       FEHLT:", v));

// ── 2. Pro Seite: SEO-Grundgeruest ───────────────────────────────────────────
const pages = {
  "bosse.html": { expectArticles: N_BOSSES, sec: "/#sec-bosses" },
  "waffen.html": { expectRows: N_WEAPONS, sec: "/#sec-weapons" },
  "true-ending.html": { expectTe: N_TE, sec: "/#sec=quests" },
  // NEU (8-Seiten-Erweiterung): die 5 zusaetzlichen SEO-Seiten. Jede bekommt
  // statt eines eigenen expectXxx-Felds ein generisches "count"-Feld
  // { regex, expected, label } — das ist der 1:1-Nachbau des COUNT_CHECK(ctx)-
  // Vertrags, den jedes Modul in parts/ selbst exportiert (Regex und Label
  // hier wortgleich aus dem jeweiligen Modul uebernommen, Soll-Menge kommt aus
  // den dynamischen N_*-Werten oben).
  "trophaeen.html": { sec: "/#sec-achievements", count: { regex: /<tr>\s*<td/g, expected: N_TROPHIES, label: "Trophäen-Zeilen" } },
  "ruestungen.html": { sec: "/#sec-armor", count: { regex: /<tr>\s*<td/g, expected: N_ARMOR, label: "Rüstungs-Zeilen" } },
  "crafting.html": { sec: "/#sec-crafting", count: { regex: /<tr>\s*<td/g, expected: N_CRAFTING, label: "Crafting-Zeilen" } },
  "bestiarium.html": { sec: "/#sec-bestiary", count: { regex: /<article class="card" id="enemy-/g, expected: N_ENEMIES, label: "Gegner-Karten" } },
  "side-quests.html": { sec: "/#sec=quests&tab=sq", count: { regex: /<tr id="sq-/g, expected: N_SIDE_QUESTS, label: "Nebenquest-Zeilen" } },
  "hauptquests.html": { sec: "/#sec=quests&tab=mq", count: { regex: /<tr id="mq-/g, expected: N_MAIN_QUESTS, label: "Hauptquest-Zeilen" } },
  // Die Patch-Seite zaehlt Meta-Zeilen statt Karten: sie wickelt bewusst kein
  // <article> um einen Patch, damit die Seitensuche die Einzelpunkte findet und nicht
  // die Patches (SEL nimmt den aeussersten Treffer). Begruendung
  // steht im Kopf von parts/patch-notes.mjs. Seit dem Umbau (29.10.2026) traegt patch-notes.html nur die
  // 2.x-Patches, die 1.x-Patches stehen auf patch-notes-1.html (Label wortgleich aus COUNT_CHECK).
  "patch-notes.html": { sec: "/#sec-patches", count: { regex: /<p class="pmeta" id="patch-/g, expected: N_PATCHES_2X, label: "Patch-Meta-Zeilen" } },
  "patch-notes-1.html": { sec: "/#sec-patches", count: { regex: /<p class="pmeta" id="patch-/g, expected: N_PATCHES_1X, label: "Patch-Meta-Zeilen (1.x)" } },
  // NEU (29.08.2026): Regex und Label wortgleich aus COUNT_CHECK(ctx) in
  // parts/fraktionen.mjs bzw. parts/npcs.mjs, "sec" aus deren DEEPLINK-Export.
  // Die Fraktionsseite zaehlt Quest-Zeilen, nicht Fraktionen: eine Huelle je
  // Fraktion wuerde die Seitensuche auf die Fraktion statt die Quest werfen.
  "fraktionen.html": { sec: "/#sec=quests&tab=fac", count: { regex: /<tr id="fr-/g, expected: N_FAC_QUESTS, label: "Fraktionsquest-Zeilen" } },
  "npcs.html": { sec: "/#sec-npcs", count: { regex: /<article class="card" id="npc-/g, expected: N_NPCS, label: "NPC-Karten" } },
  // NEU (07.10.2026): Regex und Label aus COUNT_CHECK der zehn Module.
  "skills.html": { sec: "/#sec-skills", count: { regex: /<tr id="(?:skill|wl)-/g, expected: N_SKILLS + WATCH_AND_LEARN.length, label: "Skill- und Watch-&-Learn-Zeilen" } },
  "hexen.html": { sec: "/#sec-witches", count: { regex: /<(?:article class="card hx-card"|tr) id="(?:hexe|synth)-/g, expected: WITCHES.length + WITCH_SYNTHESIS.length, label: "Hexen-Karten und Synthese-Zeilen" } },
  "abyss-cores.html": { sec: "/#sec-cores", count: { regex: /<tr id="core-/g, expected: CORES.length, label: "Core-Zeilen" } },
  "accessoires.html": { sec: "/#sec-accessories", count: { regex: /<article class="card" id="acc-/g, expected: ACCESSORIES.length, label: "Accessoire-Karten" } },
  "kapitel-guide.html": { sec: "/#sec-chapters", count: { regex: /<article class="card" id="kap-/g, expected: CHAPTERS.length, label: "Kapitel-Karten" } },
  "mounts.html": { sec: "/#sec-mounts", count: { regex: /<article class="card" id="mount-/g, expected: MOUNTS.length, label: "Mount-Karten" } },
  "pets.html": { sec: "/#sec-pets", count: { regex: /<tr id="pet-/g, expected: PETS.length, label: "Pet-Zeilen" } },
  "ruinen.html": { sec: "/#sec-ruins", count: { regex: /<article class="card" id="ruine-/g, expected: RUINEN.length, label: "Ruinen-Karten" } },
  "raetsel.html": { sec: "/#sec-puzzles", count: { regex: /<article class="card" id="raetsel-/g, expected: PUZZLES.length, label: "Rätsel-Karten" } },
  "geheimnisse.html": { sec: "/#sec-secrets", count: { regex: /<(?:article class="card"|tr) id="geh-/g, expected: N_SECRETS, label: "Geheimnis-Karten und -Zeilen" } },
  // NEU (31.10.2026): Regex und Label aus COUNT_CHECK von parts/charting-the-unknown.mjs.
  "charting-the-unknown.html": { sec: "/#sec-dlc", count: { regex: /<tr id="dlc-/g, expected: N_DLC_ROWS, label: "DLC-Datenzeilen" } },
  // NEU (17.11.2026): Regex und Label aus COUNT_CHECK von parts/dlc-quests.mjs.
  "dlc-quests.html": { sec: "/#sec-dlc-quests", count: { regex: /<h3 class="dq-step" id="dq-/g, expected: N_DLC_STEPS, label: "Quest-Schritte" } },
  // NEU (05.11.2026): Regex und Label aus COUNT_CHECK von parts/romanze.mjs.
  "romanze.html": { sec: "/#sec-romanze", count: { regex: /<article class="card rom-seo" id="rom-/g, expected: ROM_WITCHES.length + 1, label: "Kandidaten-Karten" } },
  // NEU (08.11.2026): Regex und Label aus COUNT_CHECK von parts/reitausruestung.mjs.
  "reitausruestung.html": { sec: "/#sec-reitausruestung", count: { regex: /<article class="card" id="reit-/g, expected: REIT.length, label: "Ausrüstungs-Karten" } },
  // NEU (11.11.2026): Regex und Label aus COUNT_CHECK von parts/inseln.mjs.
  "inseln.html": { sec: "/#sec-inseln", count: { regex: /<article class="card ins-seo" id="insel-/g, expected: INSELN.length, label: "Insel-Karten" } },
  // LOES K5 (14.11.2026): drei eigene Loesungsseiten, je genau ein Loesungsabschnitt (COUNT_CHECK aus parts/_loesung-seite.mjs);
  // der Startbereich enthaelt &go=loes-<slug>, die App springt beim Laden zur Loesung.
  "der-weg-jenseits-des-sandsturms.html": { sec: "/#sec=dlc-quests&go=loes-der-weg-jenseits-des-sandsturms", count: { regex: /<section class="loes-seo" id="loes-seo-/g, expected: 1, label: "Lösungsabschnitte" } },
  "uralter-tempel.html": { sec: "/#sec=dlc-quests&go=loes-uralter-tempel", count: { regex: /<section class="loes-seo" id="loes-seo-/g, expected: 1, label: "Lösungsabschnitte" } },
  "jenseits-der-raender.html": { sec: "/#sec=dlc-quests&go=loes-jenseits-der-raender", count: { regex: /<section class="loes-seo" id="loes-seo-/g, expected: 1, label: "Lösungsabschnitte" } },
};
// 05.11.2026: Googlebot liest HTML nur bis rund 2 MB (unkomprimiert). Was dahinter steht, sieht Google nicht; in der
// Search Console brach /ruestungen mitten im Hauptskript ab, die App lief bei Google nicht. Puffer: Grenze 1,9 Mio. Byte.
const MAX_HTML_BYTES = 1900000;
console.log(`\n[Seitengroesse und app.css]`);
for (const file of ["index.html", ...Object.keys(pages)]) {
  const groesse = fs.statSync(path.join(ROOT, file)).size;
  ok(groesse <= MAX_HTML_BYTES, `${file}: ${groesse} Byte (hoechstens ${MAX_HTML_BYTES}, Googlebot liest rund 2 MB)`);
  const appV = (fs.readFileSync(path.join(ROOT, file), "utf8").match(/href="app\.css\?v=([0-9a-f]+)"/) || [])[1];
  const istV = createHash("sha256").update(lfText(path.join(ROOT, "app.css"))).digest("hex").slice(0, 10);
  ok(appV === istV, `${file}: app.css-Pruefwert aktuell (${appV}, Soll ${istV}), sonst gen-seo laufen lassen`);
}
// 10.11.2026: data/*.js traegt einen Pruefwert (?v=<Inhalts-Hash>) und wird ein Jahr unveraenderlich ausgeliefert.
// Ein veralteter oder fehlender Pruefwert hiesse: Besucher behalten den alten Inhalt. Deshalb je Seite und in sw.js pruefen.
// 21.11.2026 (Performance-Paket): die fuenf Nachlade-Verweise (s.src='data/...') stehen nur noch im
// App-Code js/app-*.js, den index.html und die SEO-Seiten per <script src="js/app-..."> laden. Fuer
// die Datendatei-Pruefung zaehlt der App-Code deshalb mit; die App-Dateien selbst tragen jetzt
// denselben Pruefwert-Mechanismus (gen-seo setzt ?v=<Inhalts-Hash> in index.html, sw.js und den Seiten).
console.log(`\n[Pruefwerte der Datendateien]`);
{
  const datenV = Object.fromEntries(fs.readdirSync(path.join(ROOT, "data")).filter(f => f.endsWith(".js")).sort()
    .map(f => [f, createHash("sha256").update(lfText(path.join(ROOT, "data", f))).digest("hex").slice(0, 10)]));
  const appV = Object.fromEntries(appDateien.map(f => ["js/" + f, createHash("sha256").update(lfText(path.join(ROOT, "js", f))).digest("hex").slice(0, 10)]));
  for (const file of ["index.html", ...Object.keys(pages), "sw.js"]) {
    const basis = fs.readFileSync(path.join(ROOT, file), "utf8");
    // sw.js ist eine statische Precache-Liste und muss die Eintraege selbst vollstaendig halten;
    // fuer index.html und die SEO-Seiten zaehlt der App-Code mit, den sie per <script src> laden.
    const text = file === "sw.js" ? basis
      : [basis, ...appTexte.map(a => a.text)].join("\n");
    const falsch = [];
    for (const m of text.matchAll(/(?:<script src="|s\.src='|'\.\/)data\/([A-Za-z0-9_-]+\.js)(\?v=([0-9a-f]+))?["']/g)) {
      if (datenV[m[1]] && m[3] !== datenV[m[1]]) falsch.push(`${m[1]} (${m[3] || "ohne"}, Soll ${datenV[m[1]]})`);
    }
    const fehlt = Object.keys(datenV).filter(f => !text.includes(`data/${f}?v=${datenV[f]}`));
    ok(!falsch.length && !fehlt.length, `${file}: Pruefwerte aller ${Object.keys(datenV).length} Datendateien aktuell${falsch.length ? ", falsch: " + falsch.join(", ") : ""}${fehlt.length ? ", fehlt: " + fehlt.join(", ") : ""}, sonst gen-seo laufen lassen`);
    // App-Dateien: derselbe Pruefwert-Mechanismus wie fuer die Datendateien.
    const falschApp = [];
    for (const m of text.matchAll(/(?:<script src="|'\.\/)js\/(app-[A-Za-z0-9_-]+\.js)(\?v=([0-9a-f]+))?["']/g)) {
      if (appV["js/" + m[1]] && m[3] !== appV["js/" + m[1]]) falschApp.push(`${m[1]} (${m[3] || "ohne"}, Soll ${appV["js/" + m[1]]})`);
    }
    const fehltApp = Object.keys(appV).filter(f => !text.includes(`${f}?v=${appV[f]}`));
    ok(!falschApp.length && !fehltApp.length, `${file}: Pruefwerte aller ${appDateien.length} App-Dateien (js/app-*.js) aktuell${falschApp.length ? ", falsch: " + falschApp.join(", ") : ""}${fehltApp.length ? ", fehlt: " + fehltApp.join(", ") : ""}, sonst gen-seo laufen lassen`);
  }
}

// 27.12.2026: Der Suchindex rendert beim Aufbau ALLE Bereiche ins Dokument. Lief er im Leerlauf nach dem Laden, sah Google
// auf jeder Seite dieselben rund 125.000 Wörter. Erlaubt ist er nur in den Suchfunktionen selbst und beim Fokus im Suchfeld.
console.log(`\n[Suchindex nur auf Nutzeraktion]`);
ok(appTexte.some(({ text }) => /classList\.remove\([^)]*'cd-boot-seo'/.test(text)), "showSec gibt den Block der SEO-Seiten frei (cd-boot-seo)");
{
  const ERLAUBT = new Set(["ensureAllRendered", "_sresBuild", "_sresEnsure", "_sresFind", "_doSearchImpl", "_searchOtherSections"]);
  const quellen = [{ file: "index.html", text: fs.readFileSync(path.join(ROOT, "index.html"), "utf8") }, ...appTexte,
    ...fs.readdirSync(path.join(ROOT, "data")).filter(f => f.endsWith(".js")).map(f => ({ file: "data/" + f, text: fs.readFileSync(path.join(ROOT, "data", f), "utf8") }))];
  const verboten = [];
  let fokus = 0;
  for (const { file, text } of quellen) {
    let fn = "", imFokus = false;
    text.split(/\r?\n/).forEach((zeile, i) => {
      // Funktionen der obersten Ebene beginnen in Spalte 0, eine schließende Klammer in Spalte 0 beendet sie
      const kopf = /^(?:async )?\(?function (\w+)/.exec(zeile);
      if (kopf) fn = kopf[1];
      if (/^\s*si\.addEventListener\('focus',/.test(zeile)) imFokus = true;
      if (/\b(?:ensureAllRendered|_sresEnsure|_sresBuild)\b\s*[(),;]/.test(zeile) && !/^\s*(?:\/\/|\/?\*)/.test(zeile)) {
        if (fn === "_initSearchResults" && imFokus) fokus++;
        else if (!ERLAUBT.has(fn)) verboten.push(`${file}:${i + 1}`);
      }
      if (/^\s*\}\);\s*$/.test(zeile)) imFokus = false;
      if (/^\}/.test(zeile) || (kopf && /\}\s*$/.test(zeile))) fn = "";
    });
  }
  ok(verboten.length === 0, `kein Aufbau des Suchindex ohne Nutzeraktion, z. B. im Leerlauf oder bei load (gefunden: ${verboten.join(", ") || "-"})`);
  ok(fokus === 1, `js/app-02-core.js: Suchindex entsteht beim Fokus im Suchfeld (Stellen: ${fokus})`);
}

const titles = new Set(), descs = new Set();
const refImgPaths = new Set();

for (const [file, exp] of Object.entries(pages)) {
  const p = path.join(ROOT, file);
  ok(fs.existsSync(p), `${file} existiert`);
  const c = fs.readFileSync(p, "utf8");
  console.log(`\n[${file}]`);

  // 01.11.2026: die Seiten sind App-Fassungen (index.html + Block zwischen <!--seo-inhalt--> und <!--/seo-inhalt-->).
  // Zählungen nur im Block (index.html hat eigene Tabellen), h1 ohne Skript-Text (der Spickzettel der App schreibt eins).
  const si = c.indexOf("<!--seo-inhalt-->"), se = c.indexOf("<!--/seo-inhalt-->");
  ok(si >= 0 && se > si, "Block <!--seo-inhalt--> vorhanden");
  const seo = si >= 0 && se > si ? c.slice(si, se) : c;
  const h1 = (c.match(/<h1[ >]/g) || []).length - (c.match(/document\.write\([^\n]*<h1[ >]/g) || []).length;
  ok(h1 === 1, `genau ein <h1> (gefunden: ${h1})`);

  const title = decode((c.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "");
  ok(title.length > 10 && title.length <= 65, `Title-Laenge ${title.length} (10-65)`);
  ok(!titles.has(title), `Title eindeutig`); titles.add(title);

  const desc = decode((c.match(/<meta name="description" content="([\s\S]*?)">/) || [])[1] || "");
  ok(desc.length >= 70 && desc.length <= 175, `Meta-Description-Laenge ${desc.length} (70-175)`);
  ok(!descs.has(desc), `Description eindeutig`); descs.add(desc);

  ok(/<link rel="canonical" href="https:\/\/crimson-desert-wiki\.com\//.test(c), "canonical gesetzt");
  const startZiel = exp.sec.replace(/^\/#sec-/, "sec=").replace(/^\/#/, "");
  ok(c.includes(`history.replaceState(null,"","#${startZiel}`), `öffnet beim Laden den App-Bereich (#${startZiel})`);
  // 27.12.2026: genau der Zielbereich ist schon im HTML aktiv (nicht mehr sec-bosses aus index.html).
  const sollSec = "sec-" + /^sec=([a-z0-9-]+)/.exec(startZiel)[1];
  const aktiv = [...c.matchAll(/<section\b[^>]*>/g)].map((m) => m[0])
    .filter((t) => { const k = ((/\sclass="([^"]*)"/.exec(t) || [])[1] || "").split(/\s+/); return k.includes("sec") && k.includes("active"); })
    .map((t) => (/\sid="([^"]*)"/.exec(t) || [])[1]);
  ok(aktiv.length === 1 && aktiv[0] === sollSec, `genau der Zielbereich ${sollSec} ist aktiv (gefunden: ${aktiv.join(", ") || "-"})`);
  // Ein nicht passend geschlossenes Element im Block schließt fremde Behälter der App (27.12.2026: /dlc-quests, #main war 0 px breit).
  const offen = []; let schief = "";
  for (const m of seo.matchAll(/<(\/?)([a-z][a-z0-9]*)\b[^>]*>/g)) {
    if (/^(?:img|br|hr|wbr|input|source|col)$/.test(m[2])) continue;
    if (!m[1]) offen.push(m[2]);
    else { const l = offen.pop(); if (l !== m[2]) { schief = `</${m[2]}> schließt <${l || "-"}>`; break; } }
  }
  if (!schief && offen.length) schief = `nicht geschlossen: ${offen.join(", ")}`;
  ok(!schief, `Elemente im Block sauber verschachtelt (${schief || "ok"})`);
  // Maskierte HTML-Tags stehen für Besucher und Google als Quelltext im Satz.
  const maskiert = seo.match(/&(?:amp;)?(?:lt|#0*60|#x0*3c);\/?[a-z][a-z0-9]*(?=[\s\/&>])[^<]{0,30}/gi) || [];
  ok(maskiert.length === 0, `keine maskierten HTML-Tags im Block (gefunden: ${maskiert.length}${maskiert.length ? " -> " + maskiert.slice(0, 3).join(" | ") : ""})`);

  // JSON-LD valide?
  const ld = [...c.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  ok(ld.length >= 1, `${ld.length} JSON-LD Block`);
  ld.forEach((m, i) => { try { JSON.parse(m[1]); ok(true, `JSON-LD #${i + 1} valide`); } catch (e) { ok(false, `JSON-LD #${i + 1} PARSE-FEHLER: ${e.message}`); } });

  // Inhalts-Counts
  if (exp.expectArticles) {
    const n = (seo.match(/<article class="card"/g) || []).length;
    ok(n === exp.expectArticles, `${n} Boss-Artikel (Soll ${exp.expectArticles})`);
  }
  if (exp.expectRows) {
    const n = (seo.match(/<tr>\s*<td>/g) || []).length; // nur Datenzeilen, nicht <thead><tr><th>
    ok(n === exp.expectRows, `${n} Waffen-Datenzeilen (Soll ${exp.expectRows})`);
  }
  if (exp.expectTe) {
    const n = (seo.match(/<ul class="te">[\s\S]*?<\/ul>/g) || []).join("").match(/<li>/g)?.length || 0;
    ok(n === exp.expectTe, `${n} True-Ending-Punkte (Soll ${exp.expectTe})`);
  }
  // NEU (8-Seiten-Erweiterung): generischer Count-Check fuer die 5 neuen Seiten.
  if (exp.count) {
    const n = (seo.match(exp.count.regex) || []).length;
    ok(n === exp.count.expected, `${n} ${exp.count.label} (Soll ${exp.count.expected})`);
  }

  // Alle referenzierten lokalen Bilder sammeln
  [...c.matchAll(/src="\/(cd_assets\/[^"]+)"/g)].forEach((m) => refImgPaths.add(m[1]));
  // Kaputtes /https:-Praefix (absolute URL faelschlich mit Slash)?
  ok(!/src="\/https?:/.test(c), "kein kaputtes /https:-Praefix bei Bildern");
}

// ── 3. Alle in den Seiten referenzierten Bilder existieren lokal ─────────────
console.log(`\n[Referenzierte Bilder] ${refImgPaths.size} eindeutige Pfade`);
const refMissing = [...refImgPaths].filter((v) => !fs.existsSync(path.join(ROOT, v)));
ok(refMissing.length === 0, `alle referenzierten Bilder existieren (fehlend: ${refMissing.length})`);
refMissing.slice(0, 8).forEach((v) => console.log("       FEHLT:", v));

// ── 4. Zahlen in den redaktionellen Texten ───────────────────────────────────
// Der Anlass: ruestungen.html warb ab dem 14.08.2026 in Title, H1 und ItemList mit
// 337 Ruestungsteilen, waehrend Intro-Absatz und zwei FAQ-Antworten weiterhin 314
// nannten — sichtbar UND im FAQPage-JSON-LD. Dieser Check lief damals gruen durch,
// weil er die Fliesstexte gar nicht ansah. Er prueft jetzt beides:
//
//   (a) Quell-Lint: in scripts/seo-content/ duerfen Mengenangaben nur als
//       Platzhalter stehen ({{anzahl}} / {{verpassbar|wort}}). Eine fest
//       verdrahtete Zahl ist der Fehler selbst, unabhaengig davon, ob sie
//       gerade zufaellig stimmt.
//   (b) Ausgabe-Abgleich: jede Zahl in Intro und FAQ der erzeugten Seite muss
//       einer echten Datenmenge entsprechen. Die Soll-Werte leitet dieser
//       Pruefer BEWUSST selbst aus index.html ab statt ZAHLEN() der Module
//       aufzurufen — sonst wuerde er einen Fehler in ZAHLEN() mitmachen.
//
// Ausgeschriebene Zahlwoerter zaehlen mit ("fuenf verpassbare", "sechs Regionen"):
// genau so eine Angabe war falsch (SIDE_QUESTS hat fuenf Regionen, nicht sechs)
// und waere einem reinen Ziffern-Check entgangen. "ein/eine" bleibt aussen vor,
// das ist im Deutschen meist Artikel und nicht Menge.
const ZAHLWORT = { zwei: 2, drei: 3, vier: 4, "fünf": 5, sechs: 6, sieben: 7, acht: 8, neun: 9, zehn: 10, elf: 11, "zwölf": 12 };
const WORT_RE = new RegExp("\\b(" + Object.keys(ZAHLWORT).join("|") + ")\\b", "gi");
const SEO_DIR = path.join(ROOT, "scripts", "seo-content");
const ohnePlatzhalter = (t) => t.replace(/\{\{\w+(\|wort)?\}\}/g, " ");

// GRENZE DIESES CHECKS, damit sie niemand ueberschaetzt: Die Ausgabe-Pruefung (b)
// testet nur MENGENZUGEHOERIGKEIT, nicht den Bezug. Steht auf einer Seite "sechs
// Regionen", waehrend 6 dort als Anzahl verpassbarer Quests eine gueltige Zahl
// ist, rutscht die falsche Aussage durch. Genau so war es bei side-quests.html.
// Der Quell-Lint (a) ist deshalb der eigentliche Waechter — er verbietet fest
// verdrahtete Zahlen komplett, unabhaengig davon, ob sie gerade stimmen.
console.log("\n[Redaktionelle Texte] scripts/seo-content/");
// Seit 07.10.2026 zusaetzlich die Seitendateien seo-content/seiten/<slug>.json
// (Intro + FAQ je neuer Seite), gleiche Regeln.
const SEITEN_JSON = fs.existsSync(path.join(SEO_DIR, "seiten"))
  ? fs.readdirSync(path.join(SEO_DIR, "seiten")).filter((f) => f.endsWith(".json")).sort().map((f) => "seiten/" + f) : [];
for (const datei of ["intros.json", "faq.json", ...SEITEN_JSON]) {
  const pfad = path.join(SEO_DIR, datei);
  if (!fs.existsSync(pfad)) { ok(false, `${datei} existiert`); continue; }
  const rest = ohnePlatzhalter(fs.readFileSync(pfad, "utf8"));
  const ziffern = [...new Set((rest.match(/\d+/g) || []))];
  ok(ziffern.length === 0, `${datei}: keine fest verdrahtete Ziffer (gefunden: ${ziffern.join(", ") || "-"})`);
  const woerter = [...new Set((rest.match(WORT_RE) || []).map((w) => w.toLowerCase()))];
  ok(woerter.length === 0, `${datei}: keine ausgeschriebene Mengenangabe (gefunden: ${woerter.join(", ") || "-"})`);
}

// trophaeen.json faellt aus dem Voll-Lint heraus: die Freischalt-Anleitungen
// nennen legitim viele Spielzahlen (13 Konstellationen, 60 Geheimorte, 16
// Sanktume). Verboten sind dort nur die ABGELEITETEN Groessen — genau die
// driften. "Schalte alle 34 uebrigen Trophaeen frei" war TROPHIES.length-1 als
// Literal, und diese Datei lief bis 21.08.2026 an jeder Absicherung vorbei.
{
  const pfad = path.join(SEO_DIR, "trophaeen.json");
  if (fs.existsSync(pfad)) {
    const rest = ohnePlatzhalter(fs.readFileSync(pfad, "utf8"));
    const verboten = new Set([N_TROPHIES, N_TROPHIES - 1]);
    const treffer = [...new Set((rest.match(/\d+/g) || []).map(Number))].filter((n) => verboten.has(n));
    ok(treffer.length === 0, `trophaeen.json: keine abgeleitete Groesse als Literal (verboten: ${[...verboten].join(", ")}; gefunden: ${treffer.join(", ") || "-"})`);
  }
}

// Soll-Mengen je Seite, unabhaengig aus index.html abgeleitet.
const ARMOR = extract("ARMOR"), CRAFTING = extract("CRAFTING");
const TROPHIES = extract("TROPHIES"), SIDE_QUESTS = extract("SIDE_QUESTS");
const zaehl = (arr, f) => arr.filter(f).length;
// Gleiche Leer-Semantik wie has() in gen-seo.mjs, das parts/npcs.mjs fuer
// "NPC ohne Region" benutzt. Bewusst hier nachgebaut statt importiert: der
// Pruefer soll nicht denselben Helfer teilen wie der Erzeuger.
const belegt = (v) => v != null && String(v).trim() !== "" && String(v).trim() !== "–" && String(v).trim() !== "-";
const FAC_FACTIONS = FAC_DATA.regions.flatMap((r) => r.factions);
const FAC_QUESTS = FAC_FACTIONS.flatMap((f) => f.quests);
const NPCS_ALLE = Object.values(NPCS).flat();
const ERLAUBTE_ZAHLEN = {
  "ruestungen.html": [N_ARMOR, ...["Torso", "Kopf", "Hände", "Schuhe", "Mantel"].map((t) => zaehl(ARMOR, (a) => a.type === t))],
  "crafting.html": [N_CRAFTING, ...["Elixir", "Food", "Kuku-Gadget"].map((c) => zaehl(CRAFTING, (x) => x.cat === c)),
    new Set(CRAFTING.map((c) => c.station).filter(Boolean)).size,
    zaehl(CRAFTING, (c) => c.conf === "low" || c.conf === "medium")],
  "trophaeen.html": [N_TROPHIES, zaehl(TROPHIES, (t) => t.miss),
    ...["platinum", "gold", "silver", "bronze"].map((g) => zaehl(TROPHIES, (t) => t.grade === g))],
  "bestiarium.html": [N_ENEMIES, ...["wild", "kreaturen", "meer", "fraktionen"].map((k) => (ENEMIES[k] || []).length)],
  "side-quests.html": [N_SIDE_QUESTS, zaehl(SIDE_QUESTS, (q) => q.miss), new Set(SIDE_QUESTS.map((q) => q.region)).size],
  "hauptquests.html": [N_MAIN_QUESTS, MAIN_QUESTS.length,
    zaehl(MAIN_QUESTS.flatMap((c) => c.quests), (q) => q.miss),
    zaehl(MAIN_QUESTS.flatMap((c) => c.quests), (q) => q.conf === "medium"),
    zaehl(MAIN_QUESTS, (c) => c.boss),
    // Intro und FAQ nennen die nummerierten Kapitel ohne Prolog und Epilog.
    zaehl(MAIN_QUESTS, (c) => /^\d+$/.test(String(c.ch)))],
  // FAQ (faq.json) nennt die Gesamtzahl aller Patches und Aenderungen, dazu Patches, Aenderungen und
  // Kategorien der 2.x-Seite und die Zahl der 1.x-Patches; das Intro des Umbaus nennt die Zahl der
  // 2.x- und 1.x-Patches, das Datum des ersten 2.x-Patches (Enhanced) und "1.x" im Archivlink.
  "patch-notes.html": [N_PATCHES,
    PATCHES.reduce((n, p) => n + (p.features || []).reduce((m, f) => m + f.items.length, 0), 0),
    PATCHES_2X.reduce((n, p) => n + (p.features || []).length, 0),
    PATCHES_2X.reduce((n, p) => n + (p.features || []).reduce((m, f) => m + f.items.length, 0), 0),
    N_PATCHES_2X, N_PATCHES_1X, 1, ...zahlenIn(PATCHES_2X[PATCHES_2X.length - 1].date)],
  // Archiv-Intro: Anzahl, aeltester und neuester 1.x-Patch, die festen Verweise "1.13 bis 1.18"
  // (Existenz beider Versionen wird unten geprueft) und "2.x" im Rueckverweis.
  "patch-notes-1.html": [N_PATCHES_1X, ...zahlenIn(PATCHES_1X[PATCHES_1X.length - 1].ver),
    ...zahlenIn(PATCHES_1X[0].ver), 1, 13, 18, 2],
  "fraktionen.html": [N_FAC_QUESTS, FAC_FACTIONS.length, FAC_DATA.regions.length,
    zaehl(FAC_FACTIONS, (f) => f.isNew),
    zaehl(FAC_QUESTS, (q) => q.conf === "medium" || q.conf === "low")],
  "npcs.html": [N_NPCS, NPCS.companions.length, NPCS.allies.length,
    NPCS.antagonists.length, NPCS.merchants.length,
    zaehl(NPCS_ALLE, (n) => !belegt(n.region)),
    zaehl(NPCS_ALLE, (n) => n.conf === "medium")],
  // NEU (07.10.2026)
  "skills.html": [new Set(SKILL_BAEUME.map(([c]) => c)).size,
    KLIFF_BAEUME.reduce((n, [, b]) => n + b.length, 0), ...SKILL_BAEUME.map(([, b]) => b.length),
    N_SKILLS, WATCH_AND_LEARN.length,
    new Set([...SKILL_BAEUME.flatMap(([, b]) => b.filter((s) => /MISSABLE|NICHT erlernbar/.test(s.prereq || "")).map((s) => s.name)),
      ...WATCH_AND_LEARN.filter((w) => w.miss).map((w) => w.skill)]).size],
  "abyss-cores.html": [CORES.length, ...["Weapon", "Armor", "Both"].map((s) => zaehl(CORES, (c) => c.slot === s)),
    zaehl(CORES, (c) => c.name.startsWith("Greater ")), zaehl(CORES, (c) => String(c.source).startsWith("Vorgesockelt in ")),
    Object.keys(CORE_TIERS).length],
  "kapitel-guide.html": [zaehl(CHAPTERS, (c) => typeof c.num === "number"), CHAPTERS.length, MAIN_QUESTS.length,
    zaehl(CHAPTERS, (c) => belegt(c.missable) && !/^\s*[—–-]/.test(c.missable))],
  "raetsel.html": [PUZZLES.length, ...[...new Set(PUZZLES.map((p) => p.cat))].map((k) => zaehl(PUZZLES, (p) => p.cat === k)),
    zaehl(PUZZLES, (p) => p.conf !== "high"),
    ((PUZZLES.find((p) => /Strongbox solving methods/.test(p.name)) || {}).detail || "").match(/\([a-d]\)/g)?.length || 0],
  "ruinen.html": [RUINEN.length, Object.keys(RUINS_DATA).length, zaehl(RUINEN, (r) => r.conf === "medium"),
    ...Object.values(RUINS_DATA).map((r) => r.length)],
  // 42 = Archive Entries der sechs Archive Records, in der App als questlog-Knowledge 1004713 bis 1004754 belegt.
  "geheimnisse.html": [SECRETS.CRESSET_REGIONS.reduce((n, r) => n + r.cap, 0), SECRETS.CRESSET_REGIONS.length,
    Math.max(...SECRETS.CRESSET_REGIONS.map((r) => r.cap)), Math.min(...SECRETS.CRESSET_REGIONS.map((r) => r.cap)),
    SECRETS.FRAGMENT_REGIONS.reduce((n, r) => n + r.cap, 0),
    ...["SECRETS_EASTER_EGGS", "SECRETS_LOCATIONS", "SECRETS_HIDDEN_WEAPONS", "SECRETS_MECHANICS", "SECRETS_TOOLS"].map((k) => SECRETS[k].length),
    1004754 - 1004713 + 1],
  "mounts.html": [MOUNTS.length, zaehl(MOUNTS, (m) => m.type.includes("Legendary")),
    zaehl(MOUNTS, (m) => /pferd/i.test(m.type) && !m.type.includes("Legendary")), zaehl(MOUNTS, (m) => m.type === "Drache"),
    zaehl(MOUNTS, (m) => m.type.includes("Sigil")), zaehl(MOUNTS, (m) => m.type.startsWith("Wildtier")),
    zaehl(MOUNTS, (m) => m.type.startsWith("Fahrzeug"))],
  "pets.html": [PETS.length, ...["cat", "dog", "critter"].map((t) => zaehl(PETS, (p) => p.type === t)),
    zaehl(PETS, (p) => p.type === "critter" && /^Vogel/.test(p.cat || "")),
    zaehl(PETS, (p) => p.type === "critter" && /^(Nager|Säugetier)/.test(p.cat || ""))],
  "hexen.html": [WITCHES.length, zaehl(WITCHES, (w) => (w.sanctums || []).length >= 3), WITCH_SYNTHESIS.length,
    zaehl(WITCH_SYNTHESIS, (s) => s.tier >= 1), zaehl(WITCH_SYNTHESIS, (s) => s.role === "effect-core"),
    zaehl(WITCH_SYNTHESIS, (s) => s.role === "witch-other" && /^Riding .* Amulet/.test(s.name)),
    zaehl(WITCH_SYNTHESIS, (s) => s.role !== "witch-other")],
  "accessoires.html": [ACCESSORIES.length, ...["Ring", "Necklace", "Earring"].map((t) => zaehl(ACCESSORIES, (a) => a.type === t)),
    zaehl(ACCESSORIES, (a) => /Unique/.test(a.effect || ""))],
  // NEU (31.10.2026): Intro und FAQ nennen Schiffe, Schiffsteile, Inseln, Questreihen, Garten-Gruppen und die Hoechstzahl
  // der Charaktere im Garten (DLC_META.gardenChars, als Zahlwort).
  "charting-the-unknown.html": [DLC.SHIPS.length, DLC.SHIP_PARTS.length, DLC.ISLANDS.length, DLC.QUESTS.length,
    DLC.GARDEN.length, DLC.META.gardenChars, DLC.MOUNTS.length, DLC.BOSSES.length,
    // 01.11.2026: Ausruestung gesamt (Waffen + Ruestungen + Accessoires + Kerne + DLC_GEAR_EXTRA), Waren, Wohnsitze, Relic-Haendler
    DLC_GEAR_W.length + DLC_GEAR_A.length + ACCESSORIES.filter((a) => a && a.dlc).length + CORES.filter((c) => c && c.dlc).length + DLC.GEAR_EXTRA.length,
    DLC.TRADE.length, DLC.HOMES.length, DLC.RELIC_SHOPS.length],
  // NEU (05.11.2026): Intro und FAQ nennen Hexen, spielbare Figuren, das Leisten-Maximum und die Flirt-Strafe.
  "romanze.html": [ROM_WITCHES.length, ROM_FIGS.length, 100, 10],
  // NEU (08.11.2026): Gesamtzahl, Anzahl je Art, höchste Sattel-Gesundheit, Zahl der Verweise
  "reitausruestung.html": [REIT.length, ...REIT_ARTEN.map((a) => REIT.filter((x) => x.art === a).length), Math.max(...REIT.map((x) => x.hp || 0)), REIT_VERWEISE.length],
  // NEU (11.11.2026): Intro und FAQ nennen die Zahl der Inseln
  "inseln.html": [INSELN.length],
  // LOES K5: Intro der drei Loesungsseiten enthaelt keine Zahlen (Zahlen in Intro/FAQ duerfen es nur geben, wenn sie in den Daten stehen)
  "der-weg-jenseits-des-sandsturms.html": [], "uralter-tempel.html": [], "jenseits-der-raender.html": [],
};

ok(PATCHES_1X.some((p) => p.ver.startsWith("1.13.")) && PATCHES_1X.some((p) => p.ver.startsWith("1.18.")),
  "patch-notes-1.html: die im Intro genannten Versionen 1.13 und 1.18 stehen in PATCHES");
for (const [datei, erlaubt] of Object.entries(ERLAUBTE_ZAHLEN)) {
  const c = fs.readFileSync(path.join(ROOT, datei), "utf8");
  const menge = new Set(erlaubt);
  // Intro-Absatz + alle sichtbaren FAQ-Antworten. Das FAQPage-JSON-LD wird aus
  // derselben Quelle gebaut und ist damit mitgeprueft.
  const stellen = [
    ...[...c.matchAll(/<p class="intro">([\s\S]*?)<\/p>/g)].map((m) => ["Intro", m[1]]),
    ...[...c.matchAll(/<details class="faq">([\s\S]*?)<\/details>/g)].map((m) => ["FAQ", m[1]]),
  ];
  const falsch = [];
  for (const [wo, roh] of stellen) {
    const text = decode(roh.replace(/<[^>]+>/g, " "));
    for (const z of text.match(/\d+/g) || []) if (!menge.has(Number(z))) falsch.push(`${wo}: "${z}"`);
    for (const w of text.match(WORT_RE) || []) if (!menge.has(ZAHLWORT[w.toLowerCase()])) falsch.push(`${wo}: "${w}"`);
  }
  ok(falsch.length === 0, `${datei}: alle Zahlen in Intro/FAQ decken sich mit den Daten [${erlaubt.join(",")}]`);
  falsch.slice(0, 8).forEach((f) => console.log("       ABWEICHUNG " + f));
}

// ── 4a. Startseite: Zahlen in Meta-Descriptions, JSON-LD und Roadmap-FAQ ─────
// index.html ist Handarbeit; die Meta-Description nennt "100 Bosse, 500 Waffen"
// als fest getippte Ziffern und driftet damit still, sobald BOSSES oder WEAPONS
// wachsen -- genau das ist an den erzeugten Seiten am 14.08.2026 passiert. Jede
// "<Zahl> <Substantiv>"-Angabe im <head> muss deshalb einer echten Datenmenge
// entsprechen; eine Mengenangabe mit unbekanntem Substantiv ist nicht pruefbar
// und faellt durch, statt unbemerkt zu driften. Die Roadmap-FAQ (div.rm-faq) nennt
// Patchstaende und Spielzahlen; dort wird nur geprueft, dass keine Datenmenge
// (Bosse, Waffen ...) mit falscher Zahl auftaucht.
{
  const start = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const kopf = start.slice(0, start.indexOf("</head>"));
  const SOLL_NOMEN = {
    bosse: N_BOSSES, bossen: N_BOSSES, waffen: N_WEAPONS, "rüstungen": N_ARMOR,
    rezepte: N_CRAFTING, gegner: N_ENEMIES, npcs: N_NPCS, nebenquests: N_SIDE_QUESTS,
    hauptquests: N_MAIN_QUESTS, "trophäen": N_TROPHIES, patches: N_PATCHES,
    fraktionsquests: N_FAC_QUESTS, fraktionen: FAC_FACTIONS.length,
  };
  const mengen = (text) => [...decode(text).matchAll(/(?<![\d.,])(\d{1,3}(?:\.\d{3})*|\d+)\s+([A-Za-zÄÖÜäöüß-]{3,})/g)]
    .map((m) => ({ n: Number(m[1].replace(/\./g, "")), nomen: m[2].toLowerCase(), roh: m[0] }));
  const stellen = [
    ...[...kopf.matchAll(/<meta (?:name|property)="((?:og:|twitter:)?description)" content="([^"]*)"/g)].map((m) => [`meta ${m[1]}`, m[2]]),
    ...[...kopf.matchAll(/"description"\s*:\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => ["JSON-LD description", m[1]]),
  ];
  ok(stellen.some(([w]) => w === "meta description"), "index.html: <meta name=description> gefunden");
  const abweich = [], unbekannt = [];
  let geprueft = 0;
  for (const [wo, text] of stellen) {
    for (const g of mengen(text)) {
      if (!(g.nomen in SOLL_NOMEN)) { unbekannt.push(`${wo}: "${g.roh}"`); continue; }
      geprueft++;
      if (g.n !== SOLL_NOMEN[g.nomen]) abweich.push(`${wo}: "${g.roh}" (Daten: ${SOLL_NOMEN[g.nomen]})`);
    }
    for (const w of decode(text).match(WORT_RE) || []) unbekannt.push(`${wo}: Zahlwort "${w}"`);
  }
  ok(abweich.length === 0, `index.html: ${geprueft} Mengenangabe(n) in Meta-/JSON-LD-Description decken sich mit den Daten`);
  abweich.forEach((f) => console.log("       ABWEICHUNG " + f));
  ok(unbekannt.length === 0, `index.html: keine nicht abgleichbare Mengenangabe in Meta-/JSON-LD-Description (gefunden: ${unbekannt.join("; ") || "-"})`);

  const rmStart = start.indexOf('<div class="rm-faq"');
  if (rmStart >= 0) {
    let tiefe = 0, rmEnde = start.length;
    const re = /<(\/?)div\b/g; re.lastIndex = rmStart;
    for (let m; (m = re.exec(start));) { tiefe += m[1] ? -1 : 1; if (tiefe === 0) { rmEnde = m.index + 6; break; } }
    const faqText = start.slice(rmStart, rmEnde).replace(/<[^>]+>/g, " ");
    const falsch = mengen(faqText).filter((g) => g.nomen in SOLL_NOMEN && g.n !== SOLL_NOMEN[g.nomen]).map((g) => `"${g.roh}" (Daten: ${SOLL_NOMEN[g.nomen]})`);
    ok(falsch.length === 0, `index.html: Roadmap-FAQ nennt keine Datenmenge mit falscher Zahl (${falsch.join("; ") || "-"})`);
  }
}

// ── 4a-2. FAQ-Namenslisten gegen die Daten ───────────────────────────────────
// Die FAQ "Welche ... sind verpassbar?" zaehlt Namen auf (Trophaeen, Nebenquests).
// Zahlen sind per Platzhalter abgesichert, die Namen waren es nicht: wird eine
// Trophaee oder Nebenquest neu als verpassbar markiert, bliebe die Liste im Text
// stehen. Die Aufzaehlung (Text zwischen dem ersten ": " und dem ersten Satzende
// der Antwort) muss deshalb genau die miss:true-Eintraege nennen -- keinen fehlenden,
// keinen ueberzaehligen. Die Namen der Aufzaehlung stehen im Quelltext (faq.json),
// weil Fliesstext im Rest der Antwort (Herausforderungen wie "Into the Barrage")
// legitim weitere Namen nennt.
{
  const faqQuelle = JSON.parse(fs.readFileSync(path.join(SEO_DIR, "faq.json"), "utf8"));
  const wortGrenze = (text, name) => new RegExp("(?<![\\p{L}\\p{N}'’])" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}\\p{N}])", "u").test(text);
  const listen = [
    ["trophaeen", "Trophäen", TROPHIES.map((t) => [deN(t.name), !!t.miss])],
    ["side-quests", "Nebenquests", SIDE_QUESTS.map((q) => [deN(q.q), !!q.miss])],
  ];
  for (const [seite, label, eintraege] of listen) {
    const frage = (faqQuelle[seite] || []).find((f) => /verpassbar/i.test(f.frage) && /^welche/i.test(f.frage));
    if (!frage) { ok(false, `faq.json → ${seite}: FAQ "Welche ... verpassbar" gefunden`); continue; }
    const antwort = ohnePlatzhalter(frage.antwort);
    const i = antwort.indexOf(": ");
    const ende = i < 0 ? -1 : antwort.slice(i + 2).search(/\.(\s|$)/);
    const liste = i < 0 ? "" : antwort.slice(i + 2, ende < 0 ? undefined : i + 2 + ende);
    const soll = eintraege.filter(([, miss]) => miss).map(([n]) => n);
    const fehlt = soll.filter((n) => !wortGrenze(liste, n));
    const zuviel = eintraege.filter(([n, miss]) => !miss && wortGrenze(liste, n)).map(([n]) => n);
    ok(i >= 0 && fehlt.length === 0 && zuviel.length === 0,
      `faq.json → ${seite}: Aufzählung der verpassbaren ${label} deckt sich mit miss:true (${soll.length} Einträge; fehlt: ${fehlt.join(", ") || "-"}; zu viel: ${zuviel.join(", ") || "-"})`);
  }
}

// Einzelne Namen und Rangfolgen, die faq.json fest nennt (kein Platzhalter moeglich):
// Platin-Trophaee, Boss "am Ende der Kapitel-Sortierung", Region mit den meisten
// Fraktionsquests. Jede Aussage wird gegen die Daten gerechnet; kippt sie, wird
// der Text zum Fehler statt still falsch zu bleiben.
{
  const faqQuelle = JSON.parse(fs.readFileSync(path.join(SEO_DIR, "faq.json"), "utf8"));
  const alle = (seite) => (faqQuelle[seite] || []).map((f) => f.frage + " " + f.antwort).join("\n");
  const platin = TROPHIES.filter((t) => t.grade === "platinum").map((t) => deN(t.name));
  ok(platin.length === 1 && alle("trophaeen").includes(`„${platin[0]}“`),
    `faq.json → trophaeen: nennt die Platin-Trophäe "${platin.join(", ")}" (Daten: ${platin.length} Platin)`);
  // Reihenfolge wie buildBosse() in gen-seo.mjs: Kapitel aufsteigend, dann Name (localeCompare).
  const storyBosse = extract("BOSSES").filter((b) => b.chapter != null)
    .sort((a, b) => a.chapter - b.chapter || a.name.localeCompare(b.name));
  const letzter = deN(storyBosse[storyBosse.length - 1].name);
  ok(alle("bosse").includes(letzter + " an letzter Stelle"), `faq.json → bosse: letzter Story-Boss "${letzter}" stimmt mit der Kapitel-Sortierung überein`);
  const proRegion = FAC_DATA.regions.map((r) => [r.region, r.factions.reduce((n, f) => n + f.quests.length, 0)]).sort((a, b) => b[1] - a[1]);
  const spitze = deT(proRegion[0][0]);
  ok(alle("fraktionen").includes("Aktuell " + spitze + ":") && proRegion[0][1] > proRegion[1][1],
    `faq.json → fraktionen: Region mit den meisten Fraktionsquests ist ${spitze} (${proRegion[0][1]} gegen ${proRegion[1][0]} ${proRegion[1][1]})`);
}

// ── 4a-3. Anker (id) der Seiten: eindeutig, sauber geschlitzt, zu den Daten passend ──
// slug() in gen-seo.mjs macht aus Namen die Anker. Drei Fallen: (1) Umlaute
// koennen komponiert (ä) oder zerlegt (a + U+0308) im Datenbestand stehen --
// zerlegt wuerde "a" statt "ae" ergeben und den Anker still verschieben;
// (2) Apostrophe werden zu "-" ("Harry's" -> harry-s); (3) zwei Namen koennen auf
// denselben Slug fallen. Geprueft wird deshalb: Daten NFC, ids je Seite eindeutig
// und nur [a-z0-9-], jeder #a-/#-Sprunglink hat ein Ziel, und die ids der Karten bzw.
// Zeilen entsprechen einer hier unabhaengig gerechneten slug-Fassung der Namen.
{
  const slugUnabh = (t) => String(t).normalize("NFC").toLowerCase()
    .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const nichtNfc = [];
  const laufe = (o, wo, d = 0) => {
    if (d > 7 || o == null) return;
    if (typeof o === "string") { if (o.normalize("NFC") !== o) nichtNfc.push(wo + ": " + o.slice(0, 30)); }
    else if (Array.isArray(o)) o.forEach((x) => laufe(x, wo, d + 1));
    else if (typeof o === "object") for (const [k, v] of Object.entries(o)) { laufe(k, wo + ".key", d + 1); laufe(v, wo, d + 1); }
  };
  [["BOSSES", extract("BOSSES")], ["ENEMIES", ENEMIES], ["NPCS", NPCS], ["SIDE_QUESTS", SIDE_QUESTS],
   ["FAC_DATA", FAC_DATA], ["MAIN_QUESTS", MAIN_QUESTS], ["PATCHES", PATCHES]].forEach(([n, d]) => laufe(d, n));
  ok(nichtNfc.length === 0, `Namen in den SEO-Daten sind NFC (zerlegte Umlaute würden Anker verschieben; gefunden: ${nichtNfc.length}${nichtNfc.length ? " -> " + nichtNfc.slice(0, 3).join("; ") : ""})`);

  const soll = {
    "bosse.html": extract("BOSSES").map((b) => "boss-" + slugUnabh(b.name)),
    "bestiarium.html": Object.values(ENEMIES).flat().map((e) => "enemy-" + slugUnabh(e.name)),
    "npcs.html": NPCS_ALLE.map((n) => "npc-" + slugUnabh(n.name)),
    "side-quests.html": SIDE_QUESTS.map((q) => "sq-" + slugUnabh(q.region) + "-" + slugUnabh(q.q)),
    "fraktionen.html": FAC_DATA.regions.flatMap((r) => r.factions.flatMap((f) => f.quests.map((q) =>
      "fr-" + slugUnabh(r.region) + "-" + slugUnabh(f.name) + "-" + slugUnabh(q.q)))),
    // NEU (07.10.2026). pets.html fehlt bewusst: doppelte Namen bekommen dort
    // einen Icon-Zusatz, das deckt die Zaehlung (COUNT_CHECK) ab.
    "skills.html": [...SKILL_BAEUME.flatMap(([c, b]) => b.map((s) => "skill-" + slugUnabh(c) + "-" + slugUnabh(s.name))),
      ...WATCH_AND_LEARN.map((w) => "wl-" + slugUnabh(w.skill))],
    "abyss-cores.html": CORES.map((c) => "core-" + slugUnabh(c.name)),
    "kapitel-guide.html": CHAPTERS.map((c) => "kap-" + slugUnabh(c.num)),
    "raetsel.html": PUZZLES.map((p) => "raetsel-" + slugUnabh(p.name)),
    "ruinen.html": RUINEN.map((r) => "ruine-" + slugUnabh(r.name)),
    "mounts.html": MOUNTS.map((m) => "mount-" + slugUnabh(m.name)),
    "accessoires.html": ACCESSORIES.map((a) => "acc-" + slugUnabh(a.name)),
    "hexen.html": [...WITCHES.map((w) => "hexe-" + slugUnabh(w.name)), ...WITCH_SYNTHESIS.map((s) => "synth-" + slugUnabh(s.name))],
    "geheimnisse.html": [...SECRETS.SECRETS_EASTER_EGGS.map((x) => "geh-ei-" + slugUnabh(x.name)),
      ...SECRETS.SECRETS_LOCATIONS.map((x) => "geh-ort-" + slugUnabh(x.name)),
      ...SECRETS.SECRETS_MECHANICS.map((x) => "geh-mech-" + slugUnabh(x.name)),
      ...SECRETS.SECRETS_HIDDEN_WEAPONS.map((x) => "geh-waffe-" + slugUnabh(x.name)),
      ...SECRETS.SECRETS_CRESSET_REGIONS.map((x) => "geh-cresset-" + slugUnabh(x.name)),
      ...SECRETS.SECRETS_TOOLS.map((x) => "geh-tool-" + slugUnabh(x.tool)),
      ...SECRETS.FRAGMENT_REGIONS.map((x) => "geh-fragment-" + slugUnabh(x.name))],
    "charting-the-unknown.html": [...DLC.SHIPS.map((x) => "dlc-schiff-" + slugUnabh(x.name)), ...DLC.SHIP_PARTS.map((x) => "dlc-teil-" + slugUnabh(x.name)),
      ...DLC.ISLANDS.map((x) => "dlc-insel-" + slugUnabh(x.name)), ...DLC.MOUNTS.map((x) => "dlc-reittier-" + slugUnabh(x.name)),
      ...DLC.QUESTS.map((x) => "dlc-quest-" + slugUnabh(x.name)), ...DLC.BOSSES.map((x) => "dlc-boss-" + slugUnabh(x.name)),
      ...DLC.GARDEN.map((x) => "dlc-garten-" + slugUnabh(x.name)),
      ...DLC.TRADE.map((x) => "dlc-ware-" + slugUnabh(x.name)), ...DLC.HOMES.map((x) => "dlc-wohnsitz-" + slugUnabh(x.name)),
      ...DLC.RELIC_SHOPS.map((x) => "dlc-relic-" + slugUnabh(x.name)), ...DLC.GEAR_EXTRA.map((x) => "dlc-geraet-" + slugUnabh(x.name))],
    "romanze.html": [...ROM_WITCHES.map((w) => "rom-" + slugUnabh(w.name)), "rom-npcs"],
    "reitausruestung.html": REIT.map((x) => "reit-" + slugUnabh(x.name)),
    "inseln.html": INSELN.map((x) => "insel-" + slugUnabh(x.slug)),
    // LOES K5: der Abschnittsanker der eigenen Loesungsseiten entspricht dem Seiten-slug (a-<slug>), dazu der Abschnitt loes-seo-<slug>
    "der-weg-jenseits-des-sandsturms.html": ["a-der-weg-jenseits-des-sandsturms", "loes-seo-der-weg-jenseits-des-sandsturms"],
    "uralter-tempel.html": ["a-uralter-tempel", "loes-seo-uralter-tempel"],
    "jenseits-der-raender.html": ["a-jenseits-der-raender", "loes-seo-jenseits-der-raender"],
  };
  for (const datei of Object.keys(pages)) {
    // 01.11.2026: nur der Seiteninhalt der App-Fassung (die App-ids prüft gen-seo beim Bauen auf Kollision)
    const roh = fs.readFileSync(path.join(ROOT, datei), "utf8");
    const si = roh.indexOf("<!--seo-inhalt-->"), se = roh.indexOf("<!--/seo-inhalt-->");
    const c = si >= 0 && se > si ? roh.slice(si, se) : roh;
    const ids = [...c.matchAll(/\sid="([^"]*)"/g)].map((m) => m[1]);
    const gesehen = new Set(), doppelt = new Set();
    ids.forEach((i) => (gesehen.has(i) ? doppelt.add(i) : gesehen.add(i)));
    const schlecht = ids.filter((i) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(i));
    const ohneZiel = [...c.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]).filter((h) => !gesehen.has(h));
    ok(doppelt.size === 0 && schlecht.length === 0 && ohneZiel.length === 0,
      `${datei}: ${ids.length} ids eindeutig und sauber, alle #-Sprunglinks mit Ziel (doppelt: ${doppelt.size}, unsauber: ${schlecht.length}, ohne Ziel: ${ohneZiel.length}${(doppelt.size + schlecht.length + ohneZiel.length) ? " -> " + [...doppelt, ...schlecht, ...ohneZiel].slice(0, 3).join(", ") : ""})`);
    if (soll[datei]) {
      const fehlend = soll[datei].filter((i) => !gesehen.has(i));
      ok(fehlend.length === 0, `${datei}: alle ${soll[datei].length} Datensatz-Anker entsprechen der unabhängig berechneten slug-Fassung (fehlend: ${fehlend.length}${fehlend.length ? " -> " + fehlend.slice(0, 3).join(", ") : ""})`);
    }
  }
}

// ── 4a-4. Typ-Abdeckung und Formatinfos ──────────────────────────────────────
// ARMOR.type: ruestungen.mjs gruppiert nach TYPE_ORDER; ein neuer type-Wert wuerde
// ohne Abschnitt gar nicht erscheinen (COUNT_CHECK bricht dann ab) und stuende nicht
// in der FAQ-Aufzaehlung der Teile. Neuer Typ -> hier bewusst nachziehen.
{
  const bekannt = new Set(["Torso", "Kopf", "Hände", "Schuhe", "Mantel"]);
  const neu = [...new Set(ARMOR.map((a) => a.type).filter((t) => !bekannt.has(t)))];
  ok(neu.length === 0, `ARMOR.type nur bekannte Werte (neu: ${neu.join(", ") || "-"}; bei neuem Wert faq.json "ruestungen" und ERLAUBTE_ZAHLEN nachziehen)`);
}
// Boss-Seite: "ueberwiegend Welt- und Fraktionsbosse" (FAQ) und die Ueberschrift der
// kapitellosen Bosse stuetzen sich auf bossType() der App. Die Funktion wird als Text
// gelesen (nicht importiert) und auf die Daten angewandt. Seit dem Performance-Paket
// (21.11.2026) liegt sie in js/app-02-core.js — gesucht wird in index.html und js/app-*.js.
{
  let bt = null, btQuelle = null;
  for (const q of [{ file: "index.html", text: fs.readFileSync(path.join(ROOT, "index.html"), "utf8") },
    ...appDateien.map(f => ({ file: "js/" + f, text: fs.readFileSync(path.join(ROOT, "js", f), "utf8") }))]) {
    bt = /function bossType\(b\)\{[\s\S]*?\n\}/.exec(q.text);
    if (bt) { btQuelle = q.file; break; }
  }
  ok(!!bt, `${btQuelle || "index.html/js/app-*.js"}: bossType() lesbar${bt ? "" : " (function bossType(b){...} nicht gefunden)"}`);
  if (bt) {
    const bossType = new Function(bt[0] + "; return bossType;")();
    const ohneKap = extract("BOSSES").filter((b) => b.chapter == null);
    const verteilung = {};
    ohneKap.forEach((b) => { const t = bossType(b); verteilung[t] = (verteilung[t] || 0) + 1; });
    const wf = (verteilung.World || 0) + (verteilung.Faction || 0);
    ok(wf * 2 > ohneKap.length, `Bosse ohne Kapitel: Welt- und Fraktionsbosse überwiegen weiterhin (${wf} von ${ohneKap.length}; Verteilung ${JSON.stringify(verteilung)})`);
    const kapStory = extract("BOSSES").filter((b) => b.chapter != null && bossType(b) !== "Story").length;
    ok(kapStory === 0, `Bosse mit Kapitel sind durchgehend Typ Story (Abweichler: ${kapStory})`);
  }
  // Format-Info: Bossnamen mit Komma (Format "Name, the Titel"). Nur Info, kein Fehler:
  // die Suche findet beide Formen ueber _foldBase, verglichen wird nur die Schreibweise.
  const mitKomma = extract("BOSSES").filter((b) => b.name.includes(","));
  console.log(`  info  Bossnamen mit Komma: ${mitKomma.length} (${mitKomma.slice(0, 4).map((b) => b.name).join("; ")}${mitKomma.length > 4 ? " ..." : ""}); Umbenennung nur mit BOSS_RENAMES-Migration`);
}

// ── 4b. App-Fassung (01.11.2026) ─────────────────────────────────────────────
// Die Seiten sind Kopien von index.html mit eigenem Kopf und dem Seiteninhalt im Block <!--seo-inhalt-->.
// Statt Suchfeld/Sprungleiste/Bewegungs-Skript der früheren Einzelseiten wird geprüft: das Start-Skript
// (öffnet den passenden App-Bereich) kompiliert und steht als erstes im <head>, der Block enthält kein Skript,
// jede Abschnittsüberschrift im Block hat ihre Sprung-id, und außerhalb von <head> und Block ist die Seite
// unverändert index.html (sonst liefe eine veraltete App aus).
const SEITEN_MIT_WERKZEUG = ["bosse", "waffen", "ruestungen", "crafting",
  "bestiarium", "side-quests", "trophaeen", "true-ending",
  "hauptquests", "patch-notes", "fraktionen", "npcs",
  "skills", "hexen", "abyss-cores", "accessoires", "kapitel-guide",
  "mounts", "pets", "ruinen", "raetsel", "geheimnisse", "patch-notes-1", "charting-the-unknown", "romanze", "reitausruestung", "inseln",
  "der-weg-jenseits-des-sandsturms", "uralter-tempel", "jenseits-der-raender"];
{
  const app = fs.readFileSync(path.join(ROOT, "index.html"), "utf8").replace(/\r\n/g, "\n");
  // Der aktive Bereich unterscheidet sich gewollt (oben je Seite geprüft), deshalb hier auf beiden Seiten ohne "active".
  const ohneAktiv = (h) => h.replace(/(<section class="sec[^"]*?) active(?=[ "])/g, "$1");
  const appRumpf = ohneAktiv(app.slice(app.indexOf("</head>")).replace(/<h1 class="vh">[\s\S]*?<\/h1>/, ""));
  for (const s of SEITEN_MIT_WERKZEUG) {
    const t = fs.readFileSync(path.join(ROOT, s + ".html"), "utf8").replace(/\r\n/g, "\n");
    const start = /^[\s\S]*?<head>\n<script>(if\(!location\.hash\)history\.replaceState\(null,"","#[a-z0-9=&-]+"\);)<\/script>/.exec(t);
    let fehler = null;
    try { if (start) new Function(start[1]); } catch (e) { fehler = e.message; }
    ok(!!start && !fehler, `${s}.html: Start-Skript steht als erstes im <head> und kompiliert${fehler ? " — " + fehler : ""}`);
    // 27.12.2026: Block bis zum App-Start ausgeblendet, sonst springt das Layout (CLS bis 0,57). Mit Rückfall, falls die App nicht startet.
    const kopf = t.slice(0, t.indexOf("</head>"));
    ok(/<script>\(function\(c\)\{[^<]*c\.add\("cd-boot-seo"\);addEventListener\("load",[^<]*setTimeout\(weg,\d+\);[^<]*<\/script>/.test(kopf) && kopf.includes("html.cd-boot-seo .seo-more{display:none}"),
      `${s}.html: Block wartet auf den App-Start (cd-boot-seo) und hat einen Rückfall`);
    const si = t.indexOf("<!--seo-inhalt-->"), se = t.indexOf("<!--/seo-inhalt-->");
    const seo = si >= 0 && se > si ? t.slice(si, se) : "";
    ok(!!seo && !/<script/i.test(seo), `${s}.html: Seiteninhalt-Block vorhanden und ohne Skript`);
    const h2 = [...seo.matchAll(/<h2([^>]*)>/g)].filter((m) => !/seo-more-h1/.test(m[1]));
    const ohneId = h2.filter((m) => !/\sid="a-/.test(m[1])).length;
    ok(ohneId === 0, `${s}.html: alle ${h2.length} Abschnitte im Block mit Sprung-id (ohne id: ${ohneId})`);
    const ohneBlock = ohneAktiv(t.slice(t.indexOf("</head>")).replace(/<!--seo-inhalt-->[\s\S]*?<!--\/seo-inhalt-->\n  /, "").replace(/<h1 class="vh">[\s\S]*?<\/h1>/, ""));
    ok(ohneBlock === appRumpf, `${s}.html: außerhalb von <head> und Block identisch mit index.html (App aktuell)`);
  }
}
// ── 5. sitemap.xml ───────────────────────────────────────────────────────────
const sm =fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
// Alle Seiten-URLs (nicht nur die drei alten), plus Startseite. Reihenfolge wie
// im Kopf-Menue von gen-seo.mjs (NAV); zuletzt am 29.08.2026 um /fraktionen und
// /npcs ergaenzt, am 29.10.2026 um /patch-notes-1 (Patch-Archiv 1.x), am 31.10.2026 um /charting-the-unknown.
["/", "/bosse", "/bestiarium", "/waffen", "/ruestungen", "/crafting",
 "/hauptquests", "/fraktionen", "/side-quests", "/trophaeen", "/true-ending",
 "/npcs", "/patch-notes", "/patch-notes-1", "/skills", "/hexen", "/abyss-cores", "/accessoires",
 "/kapitel-guide", "/mounts", "/pets", "/ruinen", "/raetsel", "/geheimnisse", "/charting-the-unknown", "/romanze", "/reitausruestung", "/inseln",
 "/der-weg-jenseits-des-sandsturms", "/uralter-tempel", "/jenseits-der-raender"].forEach((u) =>
  ok(sm.includes(`<loc>https://crimson-desert-wiki.com${u}</loc>`), `sitemap enthaelt ${u}`));

// ── 6. Startseite verlinkt jede SEO-Seite ────────────────────────────────────
// Warum es diesen Check gibt: hauptquests.html und patch-notes.html gingen am
// 26.08.2026 live, wurden in index.html aber nie nachgetragen. Drei Tage lang
// meldete verify-seo "ALLE CHECKS BESTANDEN", waehrend zwei Landingpages von der
// Startseite aus unerreichbar waren -- fuer SEO-Seiten der teuerste stille Fehler.
// Kein Gate sah es, weil index.html hier nur Datenquelle fuer extract() war.
// index.html ist Handarbeit (siehe .claude/CLAUDE.md), der Generator kann die
// Links nicht selbst setzen; deshalb muss die Pruefung sie einfordern.
//
// NAV wird als Text aus gen-seo.mjs gelesen statt importiert: ein Import wuerde
// den Generator ausfuehren (Seiteneffekte, schreibt alle Seiten neu).
const genSrc = fs.readFileSync(path.join(__dirname, "gen-seo.mjs"), "utf8");
const navBlock = /const NAV = \[([\s\S]*?)\n\];/.exec(genSrc);
ok(!!navBlock, "gen-seo.mjs: NAV-Liste lesbar");
if (navBlock) {
  const navSlugs = [...navBlock[1].matchAll(/\["([a-z0-9-]+)",/g)].map((m) => m[1]);
  ok(navSlugs.length >= 8, `NAV enthaelt ${navSlugs.length} Seiten`);
  const startseite = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  // Die zwei Stellen einzeln pruefen: die noscript-Liste traegt die Seiten fuer
  // Crawler ohne JS, #guide-links ist die sichtbare Fusszeile. Eine allein reicht
  // nicht -- fehlt die Fusszeile, sieht ein echter Leser die Seite nie.
  // ALLE noscript-Bloecke zusammen, nicht nur den ersten: index.html traegt einen
  // Font-Fallback-noscript im <head> und erst danach den mit der Seitenliste.
  const noscript = [...startseite.matchAll(/<noscript>([\s\S]*?)<\/noscript>/g)]
    .map((m) => m[1]).join("\n");
  const guide = /<nav id="guide-links"[\s\S]*?<\/nav>/.exec(startseite);
  ok(noscript.length > 0, "index.html: noscript-Block gefunden");
  ok(!!guide, "index.html: Fusszeile #guide-links gefunden");
  for (const slug of navSlugs) {
    const href = `href="/${slug}"`;
    ok(noscript.includes(href), `index.html noscript verlinkt /${slug}`);
    ok(!!guide && guide[0].includes(href), `index.html #guide-links verlinkt /${slug}`);
  }
}

// ── 7. In-App-Deep-Links zeigen auf vorhandene Seiten (SECTIONS) ─────────────
// Seit dem Abyss-Split (09.10.2026) gibt es die App-Seite synthesis ("Abyss-Synthese"). Jede
// Seite darf nur auf Seiten-IDs verlinken, die es in SECTIONS gibt (Formen /#sec-<id> und
// /#sec=<id>); abyss-cores.html und hexen.html verweisen fuer die Synthese auf /#sec-synthesis.
console.log("\n[In-App-Deep-Links]");
{
  const SECTIONS = extract("SECTIONS");
  const secIds = new Set(SECTIONS.map((s) => s.id));
  ok(secIds.has("synthesis") && secIds.has("cores") && secIds.has("witches"), `SECTIONS (${SECTIONS.length} Seiten) enthaelt cores, synthesis und witches`);
  let geprueft = 0; const unbekannt = [];
  for (const file of Object.keys(pages)) {
    const c = fs.readFileSync(path.join(ROOT, file), "utf8");
    for (const m of c.matchAll(/href="\/#sec[-=]([a-z0-9]+)/g)) {
      geprueft++;
      if (!secIds.has(m[1])) unbekannt.push(`${file}: ${m[0]}"`);
    }
  }
  ok(unbekannt.length === 0, `${geprueft} In-App-Deep-Links zeigen auf Seiten aus SECTIONS (unbekannt: ${unbekannt.length})`);
  unbekannt.slice(0, 8).forEach((u) => console.log("       UNBEKANNT:", u));
  for (const file of ["abyss-cores.html", "hexen.html"]) {
    const c = fs.readFileSync(path.join(ROOT, file), "utf8");
    ok(c.includes('href="/#sec-synthesis"'), `${file} verlinkt die App-Seite Abyss-Synthese (/#sec-synthesis)`);
  }
}

// Fragment-Links zwischen den Seiten muessen auf eine vorhandene id zeigen (Lauf eindeutschen, 06.11.2026: Anker aus deutschen Anzeigenamen waren tot).
console.log("\n[Fragment-Links zwischen Seiten]");
{
  const ids = new Map(); const tote = []; let geprueft = 0;
  const idsVon = (f) => { if (!ids.has(f)) ids.set(f, new Set([...fs.readFileSync(path.join(ROOT, f), "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))); return ids.get(f); };
  for (const file of Object.keys(pages)) {
    const c = fs.readFileSync(path.join(ROOT, file), "utf8");
    for (const m of c.matchAll(/href="\/([a-z0-9-]+)#([^"$]+)"/g)) {
      const ziel = m[1] + ".html";
      if (!fs.existsSync(path.join(ROOT, ziel))) continue;
      geprueft++;
      if (!idsVon(ziel).has(m[2])) tote.push(`${file}: ${m[0]}"`);
    }
  }
  ok(tote.length === 0, `${geprueft} Fragment-Links zwischen Seiten treffen eine vorhandene id (tot: ${tote.length})`);
  tote.slice(0, 8).forEach((u) => console.log("       TOT:", u));
}

// 11.11.2026: INSEL_LINKS (index.html, Namensliste fuer Verlinkungen von aussen, z. B. DLC-Seite und Beschaffungsfenster) muss
// Slugs, Reihenfolge und Namen von INSELN (data/d15-inseln.js) 1:1 spiegeln, sonst fuehren Links ins Leere oder zeigen alte Namen.
console.log("\n[INSEL_LINKS gegen INSELN]");
{
  let links = null;
  try { links = extract("INSEL_LINKS"); } catch { links = null; }
  ok(Array.isArray(links), "INSEL_LINKS in index.html gefunden");
  if (Array.isArray(links)) {
    ok(links.length === INSELN.length, `INSEL_LINKS: ${links.length} Einträge, INSELN: ${INSELN.length}`);
    const slugs = links.map((l) => l[0]).join(",") === INSELN.map((i) => i.slug).join(",");
    ok(slugs, "INSEL_LINKS: dieselben Slugs in derselben Reihenfolge wie INSELN");
    const abweich = INSELN.filter((i, n) => !links[n] || links[n][1] !== i.de || links[n][2] !== i.en)
      .map((i) => i.slug);
    ok(abweich.length === 0, `INSEL_LINKS: deutsche und englische Namen gleich INSELN (abweichend: ${abweich.length}${abweich.length ? " -> " + abweich.slice(0, 5).join(", ") : ""})`);
  }
}

// LOES Anfang
// Lauf quest-loesungen (14.11.2026): Eintraege aus data/d16-loesungen.js (LOESUNGEN_PFLICHT + LOESUNGEN_KUER) und ihre
// SEO-Abschnitte (scripts/seo-parts/_loesungen.mjs). LOESUNGEN selbst ist kein Array-Literal, daher beide Bloecke einzeln.
console.log("\n[Lösungen: Daten und SEO-Abschnitte]");
{
  let pflicht = null, kuer = null, secs = null;
  try { pflicht = extract("LOESUNGEN_PFLICHT"); } catch { pflicht = null; }
  try { kuer = extract("LOESUNGEN_KUER"); } catch { kuer = null; }
  try { secs = Object.keys(extract("SEC_RENDERERS")); } catch { secs = null; }
  ok(Array.isArray(pflicht), "LOESUNGEN_PFLICHT in data/d16-loesungen.js lesbar");
  ok(Array.isArray(kuer), "LOESUNGEN_KUER in data/d16-loesungen.js lesbar");
  ok(Array.isArray(secs) && secs.length > 0, "SEC_RENDERERS lesbar (Seitenschluessel fuer sec)");
  const alle = [...(pflicht || []), ...(kuer || [])];
  const slugRe = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const slugs = alle.map((e) => e && e.slug);
  ok(slugs.every((x) => typeof x === "string" && slugRe.test(x)), `Lösungen: ${alle.length} Einträge, alle slugs passen zu ${slugRe}`);
  const dupl = slugs.filter((x, i) => slugs.indexOf(x) !== i);
  ok(dupl.length === 0, `Lösungen: slugs eindeutig (doppelt: ${dupl.join(", ") || "keine"})`);
  const nichtLeer = (x) => typeof x === "string" && x.trim() !== "";
  const datumRe = /^\d{4}-\d{2}-\d{2}$/;
  const feldFehler = [];
  for (const e of alle) {
    const f = [];
    if (!nichtLeer(e.de)) f.push("de");
    if (!nichtLeer(e.sec) || !(secs || []).includes(e.sec)) f.push("sec");
    if (!nichtLeer(e.kurz)) f.push("kurz");
    if (!Array.isArray(e.schritte) || !e.schritte.length || !e.schritte.every((st) => st && nichtLeer(st.d))) f.push("schritte");
    if (!Array.isArray(e.quellen) || !e.quellen.length
      || !e.quellen.every((q) => q && /^https:\/\/[^\s"<>]+$/.test(String(q.url || "")) && datumRe.test(String(q.datum || "")))) f.push("quellen");
    if (!["belegt", "einzelquelle"].includes(e.conf)) f.push("conf");
    if (f.length) feldFehler.push(`${e.slug}: ${f.join("/")}`);
  }
  ok(feldFehler.length === 0, `Lösungen: Pflichtfelder (de, sec, kurz, schritte, quellen, conf) vollständig (Fehler: ${feldFehler.length})`);
  feldFehler.slice(0, 8).forEach((u) => console.log("       FEHLT:", u));

  // keine Gedankenstriche (U+2013, U+2014) in irgendeinem Textfeld
  const strich = alle.filter((e) => /[–—]/.test(JSON.stringify(e))).map((e) => e.slug);
  ok(strich.length === 0, `Lösungen: keine Gedankenstriche in den Textfeldern (betroffen: ${strich.join(", ") || "keine"})`);

  // SEO-Abschnitte: genau ein id="a-<slug>" im SEO-Inhalt der Seite, offen (vor "Komplette Liste"), mit <li>-Schritten
  const mitSeo = alle.filter((e) => e.seo);
  const seoFehler = [];
  for (const e of mitSeo) {
    const fehler = [];
    const seite = e.seo && e.seo.seite;
    const datei = path.join(ROOT, `${seite}.html`);
    if (!seite || !/^[a-z0-9-]+$/.test(seite) || !fs.existsSync(datei)) { seoFehler.push(`${e.slug}: Seite ${seite}.html fehlt`); continue; }
    const c = fs.readFileSync(datei, "utf8");
    const si = c.indexOf("<!--seo-inhalt-->"), se = c.indexOf("<!--/seo-inhalt-->");
    if (si < 0 || se < si) { seoFehler.push(`${e.slug}: ${seite}.html ohne SEO-Inhalt`); continue; }
    const block = c.slice(si, se);
    const idRe = new RegExp(`id="a-${e.slug}"`, "g");
    const n = (block.match(idRe) || []).length;
    if (n !== 1) fehler.push(`id="a-${e.slug}" ${n}x`);
    if (n >= 1) {
      const pos = block.indexOf(`id="a-${e.slug}"`);
      const daten = block.indexOf('<details class="seo-daten"');
      if (daten >= 0 && pos > daten) fehler.push("steht im eingeklappten Teil");
      const ende = block.indexOf("</section>", pos);
      const teil = block.slice(pos, ende < 0 ? block.length : ende);
      if (!/<li[\s>]/.test(teil)) fehler.push("kein <li>-Schritt");
      const h3 = new RegExp(`<h3 id="a-${e.slug}">([^<]*)</h3>`).exec(block);
      if (!h3 || !decode(h3[1]).trim()) fehler.push("h3 leer");
    }
    if (new RegExp(`id="loes-${e.slug}"`).test(block)) fehler.push(`id="loes-${e.slug}" im SEO-Inhalt (App-ID)`);
    if (fehler.length) seoFehler.push(`${e.slug} (${seite}): ${fehler.join(", ")}`);
  }
  ok(seoFehler.length === 0, `Lösungen: ${mitSeo.length} SEO-Abschnitte je genau einmal, offen, mit Schritten, ohne App-ID-Dublette (Fehler: ${seoFehler.length})`);
  seoFehler.slice(0, 8).forEach((u) => console.log("       FEHLER:", u));
}
// LOES Ende

console.log(`\n${fail === 0 ? "ALLE CHECKS BESTANDEN" : fail + " CHECK(S) FEHLGESCHLAGEN"}`);
process.exit(fail === 0 ? 0 : 1);
