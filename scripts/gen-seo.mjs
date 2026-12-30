// gen-seo.mjs — erzeugt statische, crawlbare SEO-Landing-Pages aus den
// Datenstrukturen in index.html (Single Source of Truth bleibt index.html).
//
// Ausgabe: bosse.html, waffen.html, true-ending.html (hier direkt gebaut)
//          + ruestungen.html, crafting.html, bestiarium.html, side-quests.html,
//            trophaeen.html, hauptquests.html, fraktionen.html, patch-notes.html,
//            npcs.html (aus den Modulen in scripts/seo-parts/)
//          + sitemap.xml
// Aufruf:  node scripts/gen-seo.mjs   (laeuft auch im Netlify-Build, s. netlify.toml)
//
// Die Seiten enthalten echten, vorgerenderten Inhalt (kein JS-Nachladen) und
// verlinken zurueck in die interaktive App (/#sec-...). Keine Datenduplizierung:
// alle Inhalte stammen live aus index.html.
//
// SEITEN-MODULE (seit 2026-07-31): Die fuenf neueren Seiten liegen als eigene
// Module unter scripts/seo-parts/. Jedes Modul exportiert SLUG, NAV_LABEL,
// DEEPLINK, SITEMAP, EXTRA_CSS, COUNT_CHECK(ctx) und build(ctx) und liefert damit
// alles, was Navigation, Sitemap, CSS und Ausgabe brauchen. Eine neue Seite
// erfordert deshalb nur: Modul anlegen, in SEO_PARTS eintragen, in NAV eintragen.
// Getestet werden die Module gegen dieselbe Mechanik ueber einen Harness
// (G:\Claude\Crimson-Desert-SEO\harness.mjs), der diese Datei spiegelt.

import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { createHash } from "crypto";

// Prüfwerte über den Inhalt mit LF-Zeilenenden: Der PC checkt Dateien teils als CRLF aus,
// der Pi und Worktrees als LF. Über rohe Bytes sprangen die Werte je Rechner hin und her (16.11.2026).
const lfText = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
import { fileURLToPath } from "url";

import * as partRuestungen from "./seo-parts/ruestungen.mjs";
import * as partCrafting from "./seo-parts/crafting.mjs";
import * as partBestiarium from "./seo-parts/bestiarium.mjs";
import * as partSideQuests from "./seo-parts/side-quests.mjs";
import * as partTrophaeen from "./seo-parts/trophaeen.mjs";
import * as partHauptquests from "./seo-parts/hauptquests.mjs";
import * as partPatchNotes from "./seo-parts/patch-notes.mjs";
import * as partPatchNotes1 from "./seo-parts/patch-notes-1.mjs";
import * as partFraktionen from "./seo-parts/fraktionen.mjs";
import * as partNpcs from "./seo-parts/npcs.mjs";
// Zehn Themen-Seiten vom 07.10.2026 (Ausbau fuer die Google-Suche).
import * as partMounts from "./seo-parts/mounts.mjs";
import * as partPets from "./seo-parts/pets.mjs";
import * as partHexen from "./seo-parts/hexen.mjs";
import * as partAccessoires from "./seo-parts/accessoires.mjs";
import * as partSkills from "./seo-parts/skills.mjs";
import * as partAbyssCores from "./seo-parts/abyss-cores.mjs";
import * as partKapitelGuide from "./seo-parts/kapitel-guide.mjs";
import * as partRaetsel from "./seo-parts/raetsel.mjs";
import * as partRuinen from "./seo-parts/ruinen.mjs";
import * as partGeheimnisse from "./seo-parts/geheimnisse.mjs";
// Erster DLC (31.10.2026): Schiffe, Inseln, Tauchen, Quests, Garten der Pruefungen, Daten in data/d12-dlc.js.
import * as partChartingTheUnknown from "./seo-parts/charting-the-unknown.mjs";
import * as partDlcQuests from "./seo-parts/dlc-quests.mjs";
// Romanze & Ehe (05.11.2026), Daten in data/d13-romanze.js.
import * as partRomanze from "./seo-parts/romanze.mjs";
// Reit- & Tierausrüstung (08.11.2026), Daten in data/d14-reit.js.
import * as partReit from "./seo-parts/reitausruestung.mjs";
// Inseln (11.11.2026), Daten in data/d15-inseln.js.
import * as partInseln from "./seo-parts/inseln.mjs";
// Weltkarte (14.11.2026), Daten in data/d17-weltkarte.js, Kacheln in cd_assets/weltkarte/.
import * as partKarte from "./seo-parts/karte.mjs";
// Eigene Loesungsseiten (K5, Lauf quest-loesungen 14.11.2026): schlanke Module um den Baustein _loesung-seite.mjs,
// Inhalt aus data/d16-loesungen.js (Eintrag mit seo.seite = slug).
import * as partLoesSandsturm from "./seo-parts/der-weg-jenseits-des-sandsturms.mjs";
import * as partLoesTempel from "./seo-parts/uralter-tempel.mjs";
import * as partLoesRaender from "./seo-parts/jenseits-der-raender.mjs";
// 01.11.2026: Abschnitt "Neu mit Charting the Unknown" oben auf den Themen-Seiten (kein eigenes Seitenmodul)
import { dlcNeu } from "./seo-parts/_dlc-neu.mjs";
import { deN, deT } from "./seo-parts/_de.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
// 05.11.2026: Das grosse Stylesheet liegt in app.css (Googlebot liest HTML nur bis rund 2 MB, siehe verify-seo).
// Der Pruefwert im Link sorgt dafuer, dass Browser und Cloudflare nach einer CSS-Aenderung sofort die neue Datei holen.
{
  const cssV = createHash("sha256").update(lfText(path.join(ROOT, "app.css"))).digest("hex").slice(0, 10);
  const indexPfad = path.join(ROOT, "index.html");
  const alt = fs.readFileSync(indexPfad, "utf8");
  if (!/href="app\.css\?v=[0-9a-f]+"/.test(alt)) throw new Error('index.html: <link href="app.css?v=..."> fehlt');
  let neu = alt.replace(/href="app\.css\?v=[0-9a-f]+"/, `href="app.css?v=${cssV}"`);
  // 10.11.2026: Dasselbe fuer die Datendateien. Ohne Pruefwert fragte Cloudflare jede data/*.js bei jedem Seitenaufruf
  // durch den Tunnel beim Pi nach (15 Rueckfragen je Aufruf). Mit ?v=<Inhalts-Hash> liefert nginx sie als unveraenderlich
  // aus (ein Jahr, map $cdw_cache_control in pi-hosting), Cloudflare und Browser halten sie ohne Rueckfrage.
  // WICHTIG: Wer data/*.js aendert, MUSS gen-seo laufen lassen, sonst bleibt unter der alten Adresse der alte Inhalt
  // im Cache (verify-seo prueft die Pruefwerte in index.html, allen SEO-Seiten und sw.js).
  const datenV = Object.fromEntries(fs.readdirSync(path.join(ROOT, "data")).filter(f => f.endsWith(".js")).sort()
    .map(f => [f, createHash("sha256").update(lfText(path.join(ROOT, "data", f))).digest("hex").slice(0, 10)]));
  const mitV = (text, vor, nach) => text.replace(new RegExp(`${vor}data/([A-Za-z0-9_-]+\\.js)(?:\\?v=[0-9a-f]+)?${nach}`, "g"),
    (m, f) => (datenV[f] ? `${m.slice(0, m.indexOf("data/"))}data/${f}?v=${datenV[f]}${m.slice(-1)}` : m));
  // 21.11.2026 (Performance-Paket): Die App-Logik liegt in js/app-*.js. Die Nachlade-Verweise auf
  // data/*.js stehen jetzt IM App-Code (beschLaden()/inselnLaden()/weltkarteLaden() in
  // js/app-02-core.js, Muster s.src='data/...'). Deshalb: erst dort die Datendatei-Pruefwerte
  // auf den Stand von datenV bringen, DANACH den Pruefwert der App-Datei selbst bilden —
  // eine geaenderte data-Datei veraendert auch den Hash ihrer App-Datei (Reihenfolge ist Pflicht).
  // Fehlt der js/-Ordner (aelterer Checkout oder Rueckbau des Performance-Pakets), klar abbrechen
  // statt mit rohem ENOENT/Stacktrace zu sterben. Der Erfolgsfall aendert sich nicht.
  if (!fs.existsSync(path.join(ROOT, "js"))) {
    console.error("js/app-*.js fehlen: Ordner js/ nicht gefunden (Performance-Paket nicht eingespielt?)");
    process.exit(1);
  }
  const appDateien = fs.readdirSync(path.join(ROOT, "js")).filter(f => /^app-[A-Za-z0-9_-]+\.js$/.test(f)).sort();
  const appTexte = Object.fromEntries(appDateien.map(f => [f, lfText(path.join(ROOT, "js", f))]));
  for (const f of appDateien) {
    const t = mitV(appTexte[f], "s\\.src='", "'");
    if (t !== appTexte[f]) { fs.writeFileSync(path.join(ROOT, "js", f), t); appTexte[f] = t; }
  }
  // Pruefwert je App-Datei nach demselben Muster wie datenV (sha256 ueber den Text mit
  // \n-Zeilenenden, erste 10 Hex-Zeichen) — damit nginx js/app-*.js genauso als immutable ausliefern
  // kann und eine Aenderung unter neuer Adresse ankommt. Ein Lauf ohne Aenderung schreibt nichts.
  const appV = Object.fromEntries(appDateien.map(f => [f, createHash("sha256").update(appTexte[f]).digest("hex").slice(0, 10)]));
  const mitAppV = (text, vor, nach) => text.replace(new RegExp(`${vor}js/(app-[A-Za-z0-9_-]+\\.js)(?:\\?v=[0-9a-f]+)?${nach}`, "g"),
    (m, f) => (appV[f] ? `${m.slice(0, m.indexOf("js/"))}js/${f}?v=${appV[f]}${m.slice(-1)}` : m));
  neu = mitV(neu, '<script src="', '"');          // <script src="data/dNN-….js">
  neu = mitV(neu, "s\\.src='", "'");               // beschLaden(): nachgeladene data/d14-beschaffung.js
  neu = mitAppV(neu, 'src="', '"');                // <script src="js/app-NN-….js"> (inkl. type=module)
  // Jede Datendatei ist mit Pruefwert verlinkt — direkt in index.html oder aus dem App-Code
  // heraus (js/app-*.js); seit dem Performance-Paket stehen die fuenf Nachlade-Verweise nur noch dort.
  const neuMitApp = [neu, ...appDateien.map(f => appTexte[f])].join("\n");
  for (const f of Object.keys(datenV)) if (!neuMitApp.includes(`data/${f}?v=${datenV[f]}`)) throw new Error(`index.html/js/app-*.js: Verweis auf data/${f} mit Pruefwert fehlt`);
  for (const f of Object.keys(appV)) if (!neu.includes(`js/${f}?v=${appV[f]}`)) throw new Error(`index.html: Verweis auf js/${f} mit Pruefwert fehlt`);
  if (neu !== alt) fs.writeFileSync(indexPfad, neu);
  // sw.js: derselbe Pruefwert im Offline-Vorrat (CORE_ASSETS), damit der Service Worker die Dateien aus dem
  // Browser-Cache nimmt statt sie unter der Adresse ohne Pruefwert ein zweites Mal zu laden.
  const swPfad = path.join(ROOT, "sw.js");
  const swAlt = fs.readFileSync(swPfad, "utf8");
  let swNeu = mitV(swAlt, "'\\./", "'");
  swNeu = mitAppV(swNeu, "'\\./", "'");            // './js/app-NN-….js'-Eintraege in CORE_ASSETS
  for (const f of Object.keys(datenV)) if (!swNeu.includes(`'./data/${f}?v=${datenV[f]}'`)) throw new Error(`sw.js: CORE_ASSETS-Eintrag fuer data/${f} fehlt`);
  for (const f of Object.keys(appV)) if (!swNeu.includes(`'./js/${f}?v=${appV[f]}'`)) throw new Error(`sw.js: CORE_ASSETS-Eintrag fuer js/${f} fehlt`);
  if (swNeu !== swAlt) fs.writeFileSync(swPfad, swNeu);
}
const SITE = "https://crimson-desert-wiki.com";
// Seit dem Split (23.08.2026) liegen die Daten-Konstanten in data/*.js;
// fuer extract() zaehlt index.html + alle Datendateien als EIN Quelltext.
const html = [
  fs.readFileSync(path.join(ROOT, "index.html"), "utf8"),
  ...fs.readdirSync(path.join(ROOT, "data")).filter(f => f.endsWith(".js")).sort()
    .map(f => fs.readFileSync(path.join(ROOT, "data", f), "utf8")),
].join("\n");
const TODAY = new Date().toISOString().slice(0, 10);
// Testlauf ohne die Seiten im Repo anzufassen: SEO_OUT=<ordner> schreibt alle
// Ausgaben (Seiten + sitemap.xml) dorthin, SEO_ONLY=slug1,slug2 baut nur diese
// Modul-Seiten. Gedacht fuer parallele Arbeit an einzelnen Modulen; der
// normale Lauf ohne Variablen schreibt wie immer ins Repo.
const OUT = process.env.SEO_OUT ? path.resolve(process.env.SEO_OUT) : ROOT;
const ONLY = process.env.SEO_ONLY ? new Set(process.env.SEO_ONLY.split(",").map((s) => s.trim()).filter(Boolean)) : null;
if (OUT !== ROOT) fs.mkdirSync(OUT, { recursive: true });

// ── Datenextraktion: balancierte Klammern + eval des Objektliterals ──────────
function extract(name) {
  const re = new RegExp("const " + name + "\\s*=\\s*(\\[|\\{)");
  const m = re.exec(html);
  if (!m) throw new Error("Datenstruktur nicht gefunden: " + name);
  let i = m.index + m[0].length - 1;
  const open = html[i], close = open === "[" ? "]" : "}";
  let depth = 0, inStr = null, esc = false;
  for (let j = i; j < html.length; j++) {
    const c = html[j];
    if (esc) { esc = false; continue; }
    if (c === "\\") { esc = true; continue; }
    if (inStr) { if (c === inStr) inStr = null; continue; }
    if (c === '"' || c === "'" || c === "`") { inStr = c; continue; }
    if (c === open) depth++;
    else if (c === close) {
      depth--;
      if (depth === 0) {
        // eslint-disable-next-line no-eval
        return eval("(" + html.slice(i, j + 1) + ")");
      }
    }
  }
  throw new Error("Klammern unbalanciert bei: " + name);
}

// Optionale Datenstruktur: fehlt sie in index.html, faellt das zugehoerige
// Feature stillschweigend weg statt den Netlify-Build abzubrechen.
function extractOptional(name) {
  try { return extract(name); } catch { return null; }
}

const BOSSES = extract("BOSSES");
const WEAPONS = extract("WEAPONS");
const TRUE_ENDING = extract("TRUE_ENDING");
const BOSS_IMGS = extract("BOSS_IMGS");
const WEAPON_IMGS = extract("WEAPON_IMGS");
// Zweitbild pro Boss ({url,label,btn,src}); in der App Hover-Preview + Modal,
// hier ein JS-freier Aufklapper. Aktuell nur Sir Catfish, dessen Kartenbild das
// gleichnamige Fisch-Knowledge-Icon ist.
const BOSS_ALT_IMGS = extractOptional("BOSS_ALT_IMGS") || {};

// Datenstrukturen der Modul-Seiten (scripts/seo-parts/).
const ARMOR = extract("ARMOR");
const ARMOR_IMGS = extract("ARMOR_IMGS");
const CRAFTING = extract("CRAFTING");
const TROPHIES = extract("TROPHIES");
const TROPHY_GRADES = extract("TROPHY_GRADES");
const ENEMIES = extract("ENEMIES");
const ENEMY_IMGS = extract("ENEMY_IMGS");
// Seit 24.10.2026: Drop-Tabellen mit Wahrscheinlichkeit je Bestiarium-Eintrag (data/d10-enemy-drops.js,
// generiert aus questlog.gg-Spieldaten). Optional, damit ein fehlendes File den Lauf nicht kippt.
const ENEMY_DROPS = extractOptional("ENEMY_DROPS") || {};
const SIDE_QUESTS = extract("SIDE_QUESTS");
// Seit 26.08.2026: Grundlage der Seiten hauptquests.html und patch-notes.html.
const MAIN_QUESTS = extract("MAIN_QUESTS");
const PATCHES = extract("PATCHES");
// Seit 29.08.2026: Grundlage der Seiten fraktionen.html und npcs.html.
// FAC_DATA ist dreistufig ({regions:[{factions:[{quests:[...]}]}]}), NPCS ein
// Objekt aus vier Gruppen-Arrays; die Module rechnen die Mengen selbst aus.
// NPC_IMGS liegt vor NPC_IMGS_CDN in data/d07-patches.js — extract() nimmt den
// ersten Treffer, "const NPC_IMGS_CDN" passt wegen des \s*=\s* nicht auf das
// Muster fuer NPC_IMGS.
const FAC_DATA = extract("FAC_DATA");
const NPCS = extract("NPCS");
const NPC_IMGS = extract("NPC_IMGS");
const NPC_PAL = extract("NPC_PAL");

// Icon-CDN der Crafting-Rezepte. Das icon-Feld in CRAFTING haelt nur den
// Dateinamen; die vollstaendige URL ist CRAFT_CDN + icon. Spiegelt die
// gleichnamige Konstante in index.html.
const CRAFT_CDN = "cd_assets/ql/assets/_sprites/";

// ── Helfer ───────────────────────────────────────────────────────────────────
const esc = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// leere / Platzhalter-Werte ("–", "-", "") als nicht vorhanden behandeln
const has = (v) => v != null && String(v).trim() !== "" && String(v).trim() !== "–" && String(v).trim() !== "-";

// Bild-URL: absolute (http/https, z.B. questlog-CDN) unveraendert, sonst root-relativ
const imgSrc = (v) => /^https?:/i.test(v) ? v : "/" + v;

// ── Seiten-Module + Navigation ───────────────────────────────────────────────
// Reihenfolge hier = Reihenfolge in sitemap.xml.
const SEO_PARTS = [partRuestungen, partCrafting, partBestiarium, partSideQuests, partTrophaeen,
  partHauptquests, partFraktionen, partPatchNotes, partNpcs,
  partSkills, partHexen, partAbyssCores, partAccessoires, partKapitelGuide,
  partMounts, partPets, partRuinen, partRaetsel, partGeheimnisse, partChartingTheUnknown, partRomanze, partReit, partInseln, partKarte,
  // DLC-Quests einzeln (17.11.2026, Search-Console-Ausbau)
  partDlcQuests,
  partLoesSandsturm, partLoesTempel, partLoesRaender,
  // Patch-Archiv 1.x (Patch-Notes-Umbau, fest aktiv seit 29.10.2026, siehe seo-parts/patch-notes.mjs)
  partPatchNotes1];

// Kategorien wie im Wiki-Menue der App (Navigationsumbau 10/2026, Reihenfolge =
// Reihenfolge in der Fussleiste "Alle Guides"). Die Namen sind die der App
// (RESSORTS in data/d04-armor-imgs.js, dort mit id "kampf", "ausruestung" ...).
// Die Kategorie hat KEINE eigene URL: sie steht in der sichtbaren Brotkrume als
// reiner Text, nicht im JSON-LD (Schema.org verlangt dort fuer jede Ebene ausser
// der letzten eine URL).
const KATEGORIEN = [
  ["start", "Start"],
  ["kampf", "Kampf"],
  ["ausruestung", "Ausrüstung"],
  ["quests", "Quests & Herausforderungen"],
  ["welt", "Welt & Karte"],
  ["sammeln", "Herstellen & Sammeln"],
];

// Menue aller 24 Seiten (seit 29.10.2026 mit dem Patch-Archiv 1.x, seit 31.10.2026 mit Charting the Unknown): [slug, Beschriftung, Kategorie-id, "kopf"?]. Reihenfolge
// = Kategorien-Reihenfolge der App, innerhalb der Kategorie wie dort. Die
// Beschriftungen sind die Seitennamen der App (Spielbegriffe, nicht die alten
// Wiki-Namen "Skills", "Mounts", "Pets", "Hexen-Guide" ...); die URLs bleiben.
// Das vierte Element "kopf" markiert die dreizehn Seiten im Kopf-Menue, das wegen
// der Handy-Breite kompakt bleibt (24 Eintraege waeren eine halbe Bildschirm-
// seite); alle Seiten stehen nach Kategorien gruppiert in der Fussleiste
// "Alle Guides" jeder Seite. Eine Seite ausserhalb der dreizehn erscheint im Kopf,
// solange sie selbst offen ist.
// "fraktionen" steht seit 24.10.2026 vor den Hauptquests, wie in der App: Fraktionsquests
// sind der meistgesuchte Quest-Begriff und dort erster Reiter von sec-quests (qt-fac -> qt-mq
// -> qt-sq -> qt-te); die drei Module verlinken per /#sec=quests&tab=<mq|fac|sq> direkt auf ihren Tab.
// Wer NAV aendert, haelt verify-seo.mjs (liest die Slugs per Regex aus diesem
// Block) und scripts/verify-nav.mjs (Soll-Abgleich der Labels) mit.
const NAV = [
  ["patch-notes", "Patch-Notes", "start", "kopf"],
  ["patch-notes-1", "Patch-Archiv 1.x", "start"],
  ["bosse", "Bosse", "kampf", "kopf"],
  ["bestiarium", "Gegner", "kampf", "kopf"],
  ["skills", "Fähigkeiten", "kampf", "kopf"],
  ["waffen", "Waffen", "ausruestung", "kopf"],
  ["ruestungen", "Rüstungen", "ausruestung", "kopf"],
  ["accessoires", "Accessoires", "ausruestung"],
  ["abyss-cores", "Abyss-Ausrüstung", "ausruestung"],
  ["hexen", "Hexen & Fusion", "ausruestung"],
  ["fraktionen", "Fraktionsquests", "quests", "kopf"],
  ["hauptquests", "Hauptquests", "quests", "kopf"],
  ["side-quests", "Nebenquests", "quests", "kopf"],
  ["kapitel-guide", "Kapitel-Guide", "quests"],
  ["true-ending", "True Ending", "quests", "kopf"],
  ["ruinen", "Uralte Ruinen", "quests"],
  ["raetsel", "Rätsel", "quests"],
  ["trophaeen", "Trophäen & Errungenschaften", "quests"],
  ["dlc-quests", "DLC-Quests", "quests"],
  // K5 (14.11.2026): drei Loesungsseiten, bewusst ohne "kopf" (das Kopf-Menue bleibt bei 13); sie stehen in der Fussleiste "Alle Guides".
  ["der-weg-jenseits-des-sandsturms", "Der Weg jenseits des Sandsturms", "quests"],
  ["uralter-tempel", "Uralter Tempel", "quests"],
  ["jenseits-der-raender", "Jenseits der Ränder", "quests"],
  ["npcs", "Charaktere & NPCs", "welt"],
  ["romanze", "Romanze & Ehe", "welt"],
  ["mounts", "Reittiere", "welt", "kopf"],
  ["pets", "Haustiere", "welt"],
  ["reitausruestung", "Reit- & Tierausrüstung", "welt"],
  ["geheimnisse", "Geheimnisse & Lore", "welt"],
  ["charting-the-unknown", "Charting the Unknown", "welt", "kopf"],
  ["inseln", "Inseln", "welt"],
  ["karte", "Karte", "welt"],
  ["crafting", "Herstellen & Farmen", "sammeln", "kopf"],
];
const KAT_NAME = Object.fromEntries(KATEGORIEN);
const KAT_VON = Object.fromEntries(NAV.map(([s, , kat]) => [s, kat]));
// Patch-Notes steht in der App unter "Start" und deshalb in NAV ganz vorn; im
// Kopf-Menue bleibt es wie bisher ganz rechts vor "Alle Guides".
const KOPF = [...NAV.filter(([, , kat, k]) => k === "kopf" && kat !== "start"),
  ...NAV.filter(([, , kat, k]) => k === "kopf" && kat === "start")];

// Schutz gegen stille Inkonsistenz: jedes Modul muss im Menue auftauchen.
for (const p of SEO_PARTS) {
  if (!NAV.some(([s]) => s === p.SLUG)) {
    throw new Error(`Modul "${p.SLUG}" fehlt in der NAV-Liste von gen-seo.mjs`);
  }
}
// Gleiche Absicherung fuer Kategorien und Kopf-Menue.
for (const [s, , kat] of NAV) {
  if (!(kat in KAT_NAME)) throw new Error(`NAV: Seite "${s}" hat unbekannte Kategorie "${kat}"`);
}
if (new Set(NAV.map(([s]) => s)).size !== NAV.length) throw new Error("NAV: doppelter Slug");
// 31.10.2026: 13 statt 12, damit der DLC im Kopf steht. Mobil scrollt die Kopfleiste ohnehin waagerecht
// (header.site nav, overflow-x:auto), die aktuelle Seite steht dort vorn.
if (KOPF.length > 13) throw new Error(`NAV: ${KOPF.length} Kopf-Eintraege, hoechstens 13 (Handy-Breite)`);
for (const [kid] of KATEGORIEN) {
  if (!NAV.some(([, , kat]) => kat === kid)) throw new Error(`NAV: Kategorie "${kid}" ist leer`);
}

// ── Redaktionelle Texte (scripts/seo-content/) ───────────────────────────────
// Einleitungsabsatz und FAQ pro Seite. Beides ist reiner Fliesstext ohne
// Spielmechanik-Zahlen und liegt bewusst NICHT in index.html, weil es kein
// Wiki-Datenbestand ist, sondern Seitentext. Fehlt eine Datei, entfaellt das
// Feature stillschweigend, statt den Netlify-Build zu kippen.
function ladeInhalt(datei) {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, "seo-content", datei), "utf8"));
  } catch {
    console.warn(`  WARN: scripts/seo-content/${datei} fehlt oder ist ungueltig, wird uebersprungen`);
    return {};
  }
}
const SEO_INTROS = ladeInhalt("intros.json");
const SEO_FAQ = ladeInhalt("faq.json");
// Freischalt-Anleitungen je Trophaee. Anders als intros/faq ein Array, weil es
// pro Datensatz und nicht pro Seite gilt; das Modul indiziert selbst nach Namen.
const SEO_TROPHAEEN = ladeInhalt("trophaeen.json");
// Seit 07.10.2026: Intro und FAQ neuer Seiten liegen je Seite in
// seo-content/seiten/<slug>.json ({ "intro": "...", "faq": [{frage, antwort}] }),
// damit mehrere Seiten parallel entstehen koennen, ohne dieselbe Datei zu
// bearbeiten. Gleiche Regeln wie intros.json/faq.json (Platzhalter statt
// Mengenzahlen, verify-seo lintet beide Orte). Ein Slug darf nur an EINEM Ort stehen.
{
  const dir = path.join(__dirname, "seo-content", "seiten");
  const dateien = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort() : [];
  for (const datei of dateien) {
    const s = datei.replace(/\.json$/, "");
    if (s in SEO_INTROS || s in SEO_FAQ) throw new Error(`seo-content/seiten/${datei}: Slug "${s}" steht schon in intros.json/faq.json`);
    const inhalt = JSON.parse(fs.readFileSync(path.join(dir, datei), "utf8"));
    if (inhalt.intro) SEO_INTROS[s] = { intro: inhalt.intro };
    if (Array.isArray(inhalt.faq)) SEO_FAQ[s] = inhalt.faq;
  }
}

// ── Zahlen in redaktionellen Texten ──────────────────────────────────────────
// Die Fliesstexte in seo-content/ behaupten Datenmengen ("alle 337 Ruestungsteile",
// "fuenf verpassbare Trophaeen"). Fest verdrahtet driften diese Zahlen still von den
// Daten weg — genau das war am 14.08.2026 passiert: der Ruestungsbestand wuchs von
// 314 auf 337, Title und ItemList zogen automatisch mit, Intro und FAQ blieben bei
// 314 stehen und widersprachen der eigenen Seite fuenf Tage lang.
//
// Deshalb stehen dort jetzt Platzhalter: {{anzahl}} setzt die Ziffernform ein,
// {{verpassbar|wort}} die ausgeschriebene. Die Werte liefert das jeweilige Modul
// ueber seinen ZAHLEN(ctx)-Export, abgeleitet aus denselben Daten, aus denen die
// Seite gebaut wird. Ein unbekannter Platzhalter bricht den Build ab, statt still
// im Text stehen zu bleiben.
const ZAHLWORT = ["null", "eine", "zwei", "drei", "vier", "fünf", "sechs", "sieben",
  "acht", "neun", "zehn", "elf", "zwölf"];
const alsWort = (n) => (Number.isInteger(n) && n >= 0 && n < ZAHLWORT.length ? ZAHLWORT[n] : String(n));
// {{name|Wort}} gross geschrieben — zwei der Redaktionssaetze beginnen mit der
// Zahl ("Sechs Nebenquests sind verpassbar"). Ohne diese Variante tauscht man
// einen Zahlenfehler gegen einen Grammatikfehler ein.
const grossFormen = { wort: alsWort, Wort: (n) => { const w = alsWort(n); return w.charAt(0).toUpperCase() + w.slice(1); } };

function zahlenEinsetzen(text, zahlen, herkunft) {
  return String(text).replace(/\{\{(\w+)(?:\|(wort|Wort))?\}\}/g, (_, name, form) => {
    if (!(name in zahlen)) {
      throw new Error(`Unbekannter Platzhalter {{${name}}} in ${herkunft}. `
        + `Bekannt sind: ${Object.keys(zahlen).join(", ") || "(keine — Modul exportiert kein ZAHLEN)"}`);
    }
    const wert = zahlen[name];
    if (typeof wert !== "number") throw new Error(`Platzhalter {{${name}}} in ${herkunft} ist keine Zahl: ${wert}`);
    return form ? grossFormen[form](wert) : String(wert);
  });
}

// Dieselbe Ersetzung ueber eine ganze Datenstruktur. Gebraucht fuer
// seo-content/trophaeen.json: das ist kein Seitentext, sondern ein Array von
// Freischalt-Anleitungen, das gen-seo.mjs bisher ROH an das Modul weiterreichte —
// und damit an jeder Absicherung vorbei. Dort stand "alle 34 uebrigen
// PlayStation-Trophaeen" als hartes Literal, also TROPHIES.length-1.
function platzhalterTief(wert, zahlen, herkunft) {
  if (typeof wert === "string") return zahlenEinsetzen(wert, zahlen, herkunft);
  if (Array.isArray(wert)) return wert.map((v, i) => platzhalterTief(v, zahlen, `${herkunft}[${i}]`));
  if (wert && typeof wert === "object") {
    return Object.fromEntries(Object.entries(wert).map(([k, v]) => [k, platzhalterTief(v, zahlen, `${herkunft}.${k}`)]));
  }
  return wert;
}

// Einleitungsabsatz einer Seite aus intros.json (leer, wenn dort kein Eintrag steht).
// Gemeinsam genutzt von den Modul-Seiten und den beiden direkt gebauten Seiten
// bosse/waffen, damit alle Seiten dieselbe Platzhalter-Absicherung durchlaufen.
function introHtml(slugName, zahlen) {
  const intro = SEO_INTROS[slugName];
  let html = "";
  if (intro && intro.intro) {
    const text = zahlenEinsetzen(intro.intro, zahlen, `intros.json → ${slugName}.intro`);
    html += `<p class="intro">${mitLinks(text, `intros.json → ${slugName}`)}</p>\n`;
  }
  return html + kontextHtml(slugName, zahlen);
}

// ── Kontextlinks im Fliesstext (seit 24.10.2026) ──────────────────────────────
// Bis dahin war jede Seite nur ueber Kopf- und Fussnavigation verlinkt. Google
// gewichtet Links mitten im Text staerker, weil der umgebende Satz sagt, worum es
// auf der Zielseite geht. Schreibweise in intros.json, faq.json (Antworten),
// seiten/<slug>.json und kontextlinks.json: [[/ziel|Linktext]]. Ziele sind
// Seiten aus NAV (optional mit #anker) oder die App (/#sec-...); ein Tippfehler
// im Slug bricht den Lauf ab statt einen toten Link auszuliefern.
const SEO_KONTEXT = ladeInhalt("kontextlinks.json");
const LINK_RE = /\[\[(\/[^|\]]*)\|([^\]]+)\]\]/g;
function linkZielOk(ziel) {
  if (/^\/(#.*)?$/.test(ziel)) return true;
  const m = ziel.match(/^\/([a-z0-9-]+)(#[\w-]+)?$/);
  return !!m && NAV.some(([s]) => s === m[1]);
}
function mitLinks(text, herkunft) {
  return esc(text).replace(LINK_RE, (_, ziel, label) => {
    const z = ziel.replace(/&amp;/g, "&");
    if (!linkZielOk(z)) throw new Error(`Kontextlink auf unbekanntes Ziel "${z}" in ${herkunft}`);
    return `<a href="${esc(z)}">${label}</a>`;
  });
}
// Fuer JSON-LD und andere Klartext-Stellen: nur der Linktext bleibt.
const ohneLinks = (t) => String(t).replace(LINK_RE, "$2");
function kontextHtml(slugName, zahlen) {
  const k = SEO_KONTEXT[slugName];
  if (!k) return "";
  const text = zahlenEinsetzen(k, zahlen, `kontextlinks.json → ${slugName}`);
  if (!LINK_RE.test(text)) throw new Error(`kontextlinks.json → ${slugName}: kein einziger [[Link]]`);
  LINK_RE.lastIndex = 0;
  if (text.includes(`[[/${slugName}|`)) throw new Error(`kontextlinks.json → ${slugName}: Link auf sich selbst`);
  return `<p class="kontext">${mitLinks(text, `kontextlinks.json → ${slugName}`)}</p>\n`;
}

// Eine Antwort "unbekannt" ist eine ehrliche Nicht-Antwort der Recherche, aber auf
// der Seite wertlos und ein schlechtes Signal. Solche Paare fliegen raus.
function faqFuer(slugName) {
  const liste = SEO_FAQ[slugName];
  if (!Array.isArray(liste)) return [];
  return liste.filter((f) =>
    f && f.frage && f.antwort && String(f.antwort).trim().toLowerCase() !== "unbekannt");
}

// CSS der Module, regelweise dedupliziert. Mehrere Module definieren bewusst
// dieselben Bausteine (z.B. span.miss und p.warn in trophaeen und side-quests);
// identische Regeln sollen nur einmal ausgeliefert werden. Zerlegt wird an "}",
// was zulaessig ist, solange die Module keine verschachtelten Regeln (@media,
// @supports) verwenden — das prueft die Zusicherung unten.
function cssRules(s) {
  return String(s || "").split("}").map((r) => r.trim()).filter(Boolean).map((r) => r + "}");
}
for (const p of SEO_PARTS) {
  if (/@(media|supports|container)/.test(p.EXTRA_CSS || "")) {
    throw new Error(`EXTRA_CSS von "${p.SLUG}" enthaelt eine At-Regel; die naive Zerlegung an "}" traegt das nicht.`);
  }
}
const PART_CSS = [...new Set(SEO_PARTS.flatMap((p) => cssRules(p.EXTRA_CSS)))].join("\n");

// ── Echte Bild-Dimensionen aus Dateiheadern (PNG IHDR, WebP VP8/VP8L/VP8X) ────
// Grund: #boss-grid-Karten und die SEO-Boss-Artikel sind auf einen 16:9-Container
// fixiert (kein CLS wg. HUD-Overlays). ~44 Boss-Bilder SIND selbst 16:9 (fex/*300px)
// -> object-fit:cover passt fast verlustfrei. ~54 Bilder sind quadratische 512x512-
// Assets (lokale fex-Ausnahmen + questlog-CDN cd_knowledgeimage_*/cd_questimage_*)
// -> cover schneidet dort ~42% vertikal weg. Fix: echte Dimension ermitteln, bei
// Abweichung vom 16:9-Container (Verhaeltnis < 1.5) Klasse "sq" setzen, die per CSS
// auf object-fit:contain umschaltet (Letterboxing auf dem dunklen img-Hintergrund).
function dimsFromBuffer(buf) {
  if (buf.length >= 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    // PNG: IHDR-Chunk beginnt fix bei Offset 16 (Breite), 20 (Hoehe), big-endian
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }
  if (buf.length >= 30 && buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const fourcc = buf.toString("ascii", 12, 16);
    if (fourcc === "VP8 ") {
      // Lossy VP8: 14-Bit-Werte ab Offset 26/28 (obere 2 Bit sind Skalierungs-Flags)
      return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
    }
    if (fourcc === "VP8L") {
      // Lossless VP8L: 14-Bit-Werte (jeweils -1 gespeichert) ab Bit-Offset 21
      const b0 = buf[21], b1 = buf[22], b2 = buf[23], b3 = buf[24];
      return {
        w: 1 + (((b1 & 0x3f) << 8) | b0),
        h: 1 + (((b3 & 0xf) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6)),
      };
    }
    if (fourcc === "VP8X") {
      // Extended: 24-Bit-Werte (jeweils -1 gespeichert), little-endian, ab Offset 24/27
      return {
        w: 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16)),
        h: 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16)),
      };
    }
  }
  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    // JPEG: Segmentkette ab Offset 2 abschreiten bis zum ersten SOFn-Rahmenkopf.
    // Dort stehen Hoehe/Breite als big-endian ab Offset 5 bzw. 7. Gebraucht wird das
    // fuer das og:image-Fallbackbild (umbra-final.jpg) - PNG/WebP allein decken es nicht ab.
    let off = 2;
    while (off + 9 < buf.length) {
      if (buf[off] !== 0xff) { off++; continue; }
      const marker = buf[off + 1];
      // Standalone-Marker ohne Laengenfeld ueberspringen (Padding, SOI, RSTn)
      if (marker === 0xff || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd9)) { off += 2; continue; }
      const len = buf.readUInt16BE(off + 2);
      if (len < 2) break;
      // SOF0-SOF15, aber nicht DHT (c4), JPG (c8), DAC (cc) - die tragen keine Bildmasse
      const isSOF = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (isSOF) return { w: buf.readUInt16BE(off + 7), h: buf.readUInt16BE(off + 5) };
      off += 2 + len;
    }
  }
  return null;
}
function dimsFromLocalFile(relPath) {
  try {
    return dimsFromBuffer(fs.readFileSync(path.join(ROOT, relPath)));
  } catch {
    return null;
  }
}
async function dimsFromRemote(url) {
  try {
    // Range-Request reicht fuer die Header (WebP/PNG-Dimensionen stehen in den ersten Bytes);
    // Fallback auf volle Antwort, falls der Server Range ignoriert (Status 200 statt 206).
    const res = await fetch(url, { headers: { Range: "bytes=0-65535" } });
    if (!res.ok) return null;
    return dimsFromBuffer(Buffer.from(await res.arrayBuffer()));
  } catch (e) {
    console.warn(`  WARN: Dimension von ${url} nicht per Netzwerk ermittelbar (${e.message})`);
    return null;
  }
}
// Map url -> {w,h}. Lokal: synchron aus Datei. Remote (questlog-CDN): per Range-Request
// (Netzwerkzugriff zur Buildzeit ist in diesem Projekt etabliert, s. scripts/linkcheck.mjs).
// Schlaegt ein Remote-Fetch fehl, wird konservativ quadratisch (512x512, => "sq") angenommen —
// das entspricht dem tatsaechlich beobachteten Regelfall dieser CDN-Bildklasse und verhindert,
// dass ein Netzwerk-Hänger die Cover-Crop-Regression stillschweigend wieder einschleppt.
const altImgUrls = Object.values(BOSS_ALT_IMGS).map((a) => a && a.url).filter(Boolean);
const bossImgUrls = [...new Set([...Object.values(BOSS_IMGS), ...altImgUrls])];
const bossImgDims = new Map();
const remoteUrls = [];
for (const url of bossImgUrls) {
  if (/^https?:/i.test(url)) { remoteUrls.push(url); continue; }
  const d = dimsFromLocalFile(url);
  if (d) bossImgDims.set(url, d);
  else console.warn(`  WARN: Header von lokalem Boss-Bild nicht lesbar: ${url}`);
}
const remoteDims = await Promise.all(remoteUrls.map(async (url) => [url, await dimsFromRemote(url)]));
for (const [url, d] of remoteDims) {
  bossImgDims.set(url, d || { w: 512, h: 512 });
  if (!d) console.warn(`  WARN: Fallback 512x512 (quadratisch) fuer nicht ermittelbares Remote-Bild: ${url}`);
}

// HOLO-GLAS-Palette (synchron mit index.html Standard-Theme, tokens.css Design-Sync 2026-07-04).
// Schrift seit 10.10.2026 überall Century Gothic (lokal installiert, kein externer Font-Dienst). Glas-Panels, Glow-Schatten, Radius 16.
const SHARED_CSS = `
:root{--bg:#0a0b12;--panel:rgba(20,22,38,.55);--panel-2:rgba(15,17,28,.62);--rail-bg:rgba(22,24,40,.5);
--line:rgba(198,204,236,.16);--line-strong:rgba(198,204,236,.30);
--ink-hi:#f2f0fb;--ink:#dcdcf0;--ink-dim:#a6a8c6;--ink-faint:#7d7fa0;
--red:#ff5a44;--red-hi:#ff8168;--red-glow:rgba(255,90,68,.5);--violet:#8b7bff;--amber:#e0a35a;--radius:16px;
/* Schriftskala wie in index.html: unter 12px zentral gesteuert, mobil angehoben. */
--fs-10:10px;--fs-11:11px;--fs-11-5:11.5px;
--shadow-soft:0 16px 34px -26px rgba(0,0,0,.85);
--f-display:'Century Gothic',CenturyGothic,'URW Gothic','URW Gothic L','TeX Gyre Adventor',Futura,sans-serif;
--f-body:'Century Gothic',CenturyGothic,'URW Gothic','URW Gothic L','TeX Gyre Adventor',Futura,sans-serif;
--f-mono:'Century Gothic',CenturyGothic,'URW Gothic','URW Gothic L','TeX Gyre Adventor',Futura,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);
font-family:var(--f-body);line-height:1.62;font-size:15px;-webkit-font-smoothing:antialiased;
background-image:radial-gradient(70% 80% at 6% -8%,rgba(255,90,68,.14),transparent 55%),radial-gradient(60% 80% at 104% 108%,rgba(139,123,255,.16),transparent 55%)}
a{color:var(--red);text-decoration:none}
a:hover{color:var(--red-hi);text-decoration:underline}
a:focus-visible{outline:2px solid var(--red);outline-offset:2px}
header.site nav a:focus-visible{outline:2px solid var(--red);outline-offset:2px}
header.site{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;
padding:14px 20px;border-bottom:1px solid var(--line);
background:var(--rail-bg);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
header.site .brand{font-family:var(--f-display);font-weight:600;font-size:19px;
color:var(--ink-hi);letter-spacing:.02em;text-transform:uppercase}
header.site nav{display:flex;gap:16px;flex-wrap:wrap;font-family:var(--f-mono);font-size:var(--fs-11);font-weight:600;text-transform:uppercase;letter-spacing:.06em}
header.site nav a{color:var(--amber);display:inline-block;padding:10px 3px}
header.site nav a[aria-current=page]{color:var(--ink-hi);border-bottom:2px solid var(--red)}
@media (max-width:700px){header.site nav{flex-wrap:nowrap;overflow-x:auto;width:100%;gap:14px;scrollbar-width:none;-webkit-mask-image:linear-gradient(90deg,#000 86%,transparent);mask-image:linear-gradient(90deg,#000 86%,transparent)}
header.site nav::-webkit-scrollbar{display:none}
header.site nav a{white-space:nowrap;flex:0 0 auto}
header.site nav a[aria-current=page]{order:-1}}
main{max-width:1040px;margin:0 auto;padding:22px 20px 60px}
nav.crumbs{font-family:var(--f-mono);font-size:var(--fs-11);color:var(--ink-faint);margin:14px 0 6px;letter-spacing:.04em}
nav.crumbs a{color:var(--ink-faint)}
h1{font-family:var(--f-display);font-weight:600;font-size:30px;line-height:1.15;
margin:.2em 0 .3em;color:var(--ink-hi);letter-spacing:-.01em}
h2{font-family:var(--f-display);font-weight:600;font-size:22px;color:var(--ink-hi);
margin:1.7em 0 .6em;padding-bottom:8px;border-bottom:1px solid var(--line)}
h3{font-family:var(--f-display);font-weight:600;font-size:17px;margin:0 0 8px;color:var(--ink-hi)}
p.lead{font-size:16px;color:var(--ink-dim);max-width:75ch}
.cta{display:inline-block;margin:14px 0 4px;padding:11px 18px;border-radius:12px;
background:var(--red);color:#160a08;font-family:var(--f-mono);font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.08em;border:1px solid var(--red);box-shadow:0 0 22px -4px var(--red-glow)}
.cta:hover{background:var(--red-hi);border-color:var(--red-hi);color:#160a08;text-decoration:none;box-shadow:0 0 30px -2px var(--red-glow)}
.note{font-family:var(--f-mono);font-size:var(--fs-11-5);color:var(--ink-faint);margin:6px 0 0}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px;margin-top:14px}
article.card{background:var(--panel-2);border:1px solid var(--line);border-radius:var(--radius);
padding:14px 16px;display:flex;flex-direction:column;gap:8px;box-shadow:var(--shadow-soft);position:relative;overflow:hidden;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
article.card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:var(--red);box-shadow:0 0 12px var(--red-glow)}
article.card img{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;object-position:center;border-radius:8px;
background:#131629;border:1px solid var(--line);filter:grayscale(.15) contrast(1.03)}
article.card img.sq{object-fit:contain}
ul.stats{list-style:none;margin:0;padding:0;font-size:13px;display:flex;
flex-direction:column;gap:3px}
ul.stats li b{color:var(--amber);font-weight:600;font-family:var(--f-mono)}
p.strat{font-size:13px;color:var(--ink);margin:4px 0 0;background:rgba(224,163,90,.07);border-left:2px solid var(--amber);border-radius:8px;padding:8px 11px}
details.boss-alt{margin:2px 0 0}
details.boss-alt>summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;
font-family:var(--f-mono);font-size:var(--fs-11);font-weight:600;text-transform:uppercase;letter-spacing:.06em;
color:var(--amber);background:rgba(224,163,90,.08);border:1px solid var(--line);border-radius:10px;
padding:7px 12px;transition:background .15s,border-color .15s,color .15s}
details.boss-alt>summary::-webkit-details-marker{display:none}
details.boss-alt>summary::marker{content:""}
details.boss-alt>summary:hover{background:rgba(224,163,90,.16);border-color:var(--amber);color:var(--ink-hi)}
details.boss-alt>summary:focus-visible{outline:2px solid var(--red);outline-offset:2px}
details.boss-alt[open]>summary{color:var(--ink-hi);border-color:var(--amber)}
details.boss-alt .alt-off{display:none}
details.boss-alt[open] .alt-on{display:none}
details.boss-alt[open] .alt-off{display:inline}
details.boss-alt figure{margin:11px 0 0}
details.boss-alt figure img{aspect-ratio:auto;object-fit:contain;max-height:64vh}
details.boss-alt figcaption{font-family:var(--f-mono);font-size:var(--fs-11);line-height:1.55;color:var(--ink-faint);margin-top:7px}
/* Tabellen in Kartenoptik (28.10.2026): Google-Besucher landeten auf /ruestungen und
   /waffen und hielten die enge 13px-Tabelle mit 34px-Icons fuer eine Seite ohne Design.
   Rahmen, Akzentlinie und Glas wie article.card; Namensspalte als Titel mit grossem Icon. */
.tbl-wrap{overflow-x:auto;margin-top:12px;border:1px solid var(--line);border-radius:var(--radius);
background:var(--panel-2);box-shadow:var(--shadow-soft);border-top:3px solid var(--red);
backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
table{border-collapse:collapse;width:100%;font-size:14px;line-height:1.5}
th,td{text-align:left;padding:13px 15px;border-bottom:1px solid var(--line);vertical-align:top}
tbody tr:last-child td{border-bottom:0}
th{color:var(--ink-hi);font-family:var(--f-mono);font-weight:700;font-size:var(--fs-10);text-transform:uppercase;letter-spacing:.1em;position:sticky;top:0;background:#191b2e}
tbody tr:nth-child(even) td{background:rgba(198,204,236,.03)}
tr:hover td{background:rgba(255,90,68,.07)}
td:first-child{min-width:200px;font-family:var(--f-display);font-weight:600;font-size:15px;color:var(--ink-hi)}
td.muted{color:var(--ink-faint)}
/* Icon links neben dem Namen, der Name umbricht in seiner eigenen Spalte statt unter das Bild */
td:has(>img.thumb){position:relative;min-width:240px;height:78px;padding-left:81px}
td img.thumb{position:absolute;left:15px;top:13px;width:52px;height:52px;object-fit:contain;border-radius:8px;
background:#131629;border:1px solid var(--line)}
@media(max-width:560px){th,td{padding:11px 12px}td:first-child{min-width:150px}
td:has(>img.thumb){min-width:170px;height:64px;padding-left:62px}td img.thumb{left:12px;top:11px;width:40px;height:40px}}
.te-cat{background:var(--panel-2);border:1px solid var(--line);border-radius:var(--radius);
padding:6px 18px 14px;margin-top:14px;box-shadow:var(--shadow-soft);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
ul.te{list-style:none;margin:0;padding:0}
ul.te li{padding:9px 0 9px 26px;border-bottom:1px solid var(--line);position:relative;font-size:14px}
ul.te li:last-child{border-bottom:0}
ul.te li::before{content:"\\2610";position:absolute;left:0;color:var(--red);font-size:16px}
footer.site{border-top:1px solid var(--line);padding:22px 20px;color:var(--ink-faint);
font-family:var(--f-mono);font-size:var(--fs-11);letter-spacing:.04em;text-align:center;max-width:1040px;margin:0 auto}
footer.site nav.alle{line-height:2.1;margin:0 0 14px;font-size:var(--fs-11-5)}
footer.site nav.alle .alle-gruppe{margin:0 0 4px}
footer.site nav.alle .alle-kat{color:var(--ink-dim);font-weight:700;text-transform:uppercase;letter-spacing:.08em;margin-right:8px}
footer.site nav.alle a{color:var(--amber);padding:4px 2px}
footer.site nav.alle a[aria-current=page]{color:var(--ink-hi)}
@media(max-width:560px){h1{font-size:24px}main{padding:16px 14px 50px}}

/* --- Sprungnavigation und Seitensuche (Punkt E-3) -------------------------
   Die Leiste ist reines HTML und funktioniert ohne Skript. Das Suchfeld steht
   mit [hidden] im Markup und wird erst vom Skript eingeblendet. */
.pagetools{margin:14px 0 22px;padding:12px 14px;background:var(--panel-2);
border:1px solid var(--line);border-radius:var(--radius)}
.pagetools .ptline{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
/* Ohne diese Zeile ist das [hidden] am Markup wirkungslos: Autoren-CSS schlaegt im
   Kaskaden-Ursprung immer das [hidden]{display:none} des Browsers, unabhaengig von
   Spezifitaet. Ohne JavaScript sah der Besucher sonst ein Suchfeld, das auf keine
   Eingabe reagiert -- genau das Gegenteil der Absicht "ohne Skript bleibt die Seite
   exakt wie ausgeliefert". Betraf alle Seiten, gefunden am 29.08.2026. */
.pagetools .ptline[hidden]{display:none}
.pagetools label{font-family:var(--f-mono);font-size:var(--fs-11);color:var(--ink-dim);
text-transform:uppercase;letter-spacing:.06em}
.pagetools input[type=search]{flex:1 1 220px;min-width:0;padding:7px 11px;
background:var(--bg);border:1px solid var(--line-strong);border-radius:8px;
/* --f-sans gibt es nicht: :root deklariert --f-display, --f-body und --f-mono.
   Das Suchfeld fiel dadurch auf die Browser-Standardschrift zurueck statt auf
   die Seitenschrift (seit Einbau der Seitensuche am 22.08.2026, alle Seiten).
   Gefunden am 26.08. beim Bau der zwei neuen Seiten. */
color:var(--ink);font-family:var(--f-body);font-size:14px}
.pagetools input[type=search]:focus{outline:2px solid var(--red);outline-offset:1px}
.pagetools .pt-count{font-family:var(--f-mono);font-size:var(--fs-11-5);color:var(--ink-faint)}
.jump{margin-top:10px;display:flex;flex-wrap:wrap;gap:6px}
.jump a{display:inline-block;padding:4px 10px;background:var(--bg);
border:1px solid var(--line);border-radius:999px;color:var(--ink-dim);
text-decoration:none;font-family:var(--f-mono);font-size:var(--fs-11)}
.jump a:hover,.jump a:focus{border-color:var(--red);color:var(--ink-hi)}
.jump a .n{color:var(--ink-faint);margin-left:5px}
h2[id]{scroll-margin-top:18px}
/* Auf schmalen Schirmen darf die Sprungleiste den Inhalt nicht verdraengen:
   waffen.html hat 21 Abschnitte, das waeren sonst ueber 300px Navigation vor
   dem ersten Eintrag. Drei Zeilen bleiben, der Rest scrollt in der Leiste. */
@media(max-width:600px){.jump{max-height:96px;overflow-y:auto}}
.pt-empty{display:none;margin:18px 0;padding:14px;border:1px dashed var(--line-strong);
border-radius:var(--radius);color:var(--ink-dim);font-family:var(--f-mono);font-size:14px}
/* !important, weil Layoutregeln wie article.card{display:flex} sonst gewinnen */
[data-pt-hidden]{display:none!important}
/* Mobil: nichts unter 11px. Gleiche Schwelle wie index.html. */
@media(max-width:600px){:root{--fs-10:12px;--fs-11:12px;--fs-11-5:12px}}

/* --- Einleitungsabsatz und FAQ der Modul-Seiten --- */
p.intro{font-size:15px;color:var(--ink);max-width:75ch;margin:0 0 4px}
p.kontext{font-size:14px;color:var(--ink-dim,var(--ink));max-width:75ch;margin:6px 0 10px}
details.faq{background:var(--panel-2);border:1px solid var(--line);border-radius:var(--radius);
margin-top:10px;box-shadow:var(--shadow-soft);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
details.faq>summary{list-style:none;cursor:pointer;padding:13px 16px;font-family:var(--f-display);
font-weight:600;font-size:15px;color:var(--ink-hi);display:flex;justify-content:space-between;gap:12px;align-items:center}
details.faq>summary::-webkit-details-marker{display:none}
details.faq>summary::marker{content:""}
details.faq>summary::after{content:"+";font-family:var(--f-mono);font-size:18px;color:var(--red);line-height:1}
details.faq[open]>summary::after{content:"\\2013"}
details.faq>summary:hover{color:var(--red-hi)}
details.faq>summary:focus-visible{outline:2px solid var(--red);outline-offset:2px}
details.faq>p{margin:0;padding:0 16px 14px;font-size:14px;color:var(--ink-dim);max-width:75ch}

/* --- Bausteine der Modul-Seiten (scripts/seo-parts/), regelweise dedupliziert --- */
${PART_CSS}
`.trim();

// ── Bewegung (Lauf 09.10.2026, Bereich B5) ───────────────────────────────────
// Dieselbe Grundbewegung wie in der App (index.html, cdMotion), bewusst schlank.
// Drei Bausteine, zusammen ca. 4 KB je Seite:
//   MOTION_HEAD  Inline-Skript im <head>: cd_motion-Schalter -> html.cd-motion / html.cd-still
//   MOTION_CSS   Lichtkegel auf Karten, Druckregel, Lenis-Weiche
//   MOTION_JS    Skript am Ende des <body>: Libs aus /vendor/ nur bei Bewegung nachladen
// ACHTUNG: Alles steht in Template-Literalen. Ein Backslash muss doppelt stehen
// (\\b ergibt im HTML \b); "${" und Backticks sind im Browsercode tabu.
// Die Libs liegen im Repo (vendor/), same-origin, kein CDN. Inhalt bleibt ohne JS
// vollstaendig: versteckt wird erst im Skript, nachdem die Libs geladen sind.
const MOTION_HEAD = `<script>/* cd_motion: Bewegung ist Standard, nur 'off' (Häkchen im Hilfe-Fenster der App) schaltet aus; Schlüssel wie die App */
(function(){var h=document.documentElement,p='auto';try{p=localStorage.getItem('cd_motion')||'auto'}catch(e){}h.classList.add(p!=='off'?'cd-motion':'cd-still')})();</script>`;

const MOTION_CSS = `
/* --- Bewegung (nur html.cd-motion) --- */
html.lenis{scroll-behavior:auto}
h2[tabindex="-1"]:focus{outline:0}   /* Fokus nach Ankersprung wie beim nativen Sprung ohne Ring */
/* nach React Bits SpotlightCard, (c) David Haz, MIT+Commons Clause; nur background-image, ::before bleibt */
@media (hover:hover) and (pointer:fine){html.cd-motion article.card:hover,html.cd-motion .te-cat:hover{background-image:radial-gradient(280px circle at var(--mx) var(--my),color-mix(in srgb,var(--red) 13%,transparent),transparent 70%)}}
/* Druck: alles sichtbar */
@media print{main [style*="opacity"]{opacity:1!important;transform:none!important}}
`;

const MOTION_JS = `<script>
/* Bewegung (nur html.cd-motion): Lenis, Einblenden unterhalb des Bildes, gleitende Anker. Scheitert etwas: alles sichtbar. */
(()=>{
const H=document.documentElement,mob=matchMedia('(max-width:860px)'),W=new Set(),
SEL='main>h2,main>h3,main>ul,main>.te-cat,main>details.faq,article.card,tbody tr',
LIBS=['gsap-3.15.0.min.js','ScrollTrigger-3.15.0.min.js','lenis-1.3.26.min.js'];
let lenis,st=[];
if(!H.classList.contains('cd-motion'))return;
/* Netz: alles Wartende sofort sichtbar */
const alle=()=>{st.forEach(t=>t.kill());st=[];const l=[...W];W.clear();
if(l.length){gsap.killTweensOf(l);gsap.set(l,{clearProps:'transform,opacity'})}};
const frei=l=>{l=l.filter(e=>W.delete(e));
if(l.length)gsap.to(l,{opacity:1,y:0,duration:mob.matches?.25:.42,stagger:mob.matches?.02:.035,ease:'power2.out',overwrite:true,clearProps:'transform,opacity'})};
const tick=t=>lenis&&lenis.raf(t*1000);
const aus=()=>{alle();if(lenis){gsap.ticker.remove(tick);lenis.destroy();lenis=window.lenis=null}H.classList.replace('cd-motion','cd-still')};
/* nur Elemente unterhalb des ersten Bildes, nie bei Hash/Scrollposition */
const vorbereiten=()=>{
if(scrollY>40||location.hash)return;
const vh=innerHeight,zeilen=new Map(),liste=[];
document.querySelectorAll(SEL).forEach(e=>{
if(liste.length>=200)return;
if(e.tagName=='TR'){const n=(zeilen.get(e.parentNode)||0)+1;zeilen.set(e.parentNode,n);if(n>40)return}
const r=e.getBoundingClientRect(),a=e.parentElement.closest(SEL);
if(r.top>=vh&&r.height&&!(a&&W.has(a))){liste.push(e);W.add(e)}});
if(!liste.length)return;
gsap.set(liste,{opacity:0,y:(i,e)=>e.tagName=='TR'?0:mob.matches?8:16});
st=ScrollTrigger.batch(liste,{start:'top 94%',once:true,batchMax:12,interval:.06,onEnter:frei})};
const los=()=>{
gsap.registerPlugin(ScrollTrigger);
lenis=window.lenis=new Lenis({lerp:.1,syncTouch:false,allowNestedScroll:true,stopInertiaOnNavigate:true,
respectReducedMotion:false,prevent:n=>!!n.closest?.('input,select,textarea,[data-lenis-prevent]')});
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
vorbereiten();
/* Netz: Seitensuche, Druck, Zurück/Vor */
document.addEventListener('input',e=>{if(e.target.id=='pt-suche')alle()},true);
addEventListener('beforeprint',alle);addEventListener('hashchange',alle);
/* Anker gleiten; Versatz = feste Kopfzeile (Lenis zieht scroll-margin-top 18px selbst ab) */
document.addEventListener('click',e=>{
const a=e.target.closest('a[href^="#"]'),h=a&&a.getAttribute('href'),z=h&&h.length>1&&document.getElementById(h.slice(1));
if(!z||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
e.preventDefault();alle();
const k=document.querySelector('header.site'),p=getComputedStyle(k).position;
lenis.scrollTo(z,{offset:-(p=='sticky'||p=='fixed'?k.offsetHeight:0),duration:.8});
history[location.hash==h?'replaceState':'pushState'](null,'',h);
z.tabIndex=-1;z.focus({preventScroll:true})});
/* Lichtkegel: ein Listener, Position per rAF */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){let raf,k,x,y;
document.addEventListener('pointermove',e=>{
k=e.target.closest('article.card,.te-cat');if(!k)return;x=e.clientX;y=e.clientY;
raf=raf||requestAnimationFrame(()=>{raf=0;if(!k)return;const r=k.getBoundingClientRect();
k.style.setProperty('--mx',x-r.left+'px');k.style.setProperty('--my',y-r.top+'px')})},{passive:true})}};
const laden=()=>{let n=0,fehl=0;
LIBS.forEach(f=>{const s=document.createElement('script');s.src='/vendor/'+f;s.async=false;
s.onload=()=>{if(++n<LIBS.length||fehl)return;try{los()}catch(x){fehl=1;console.warn('Bewegung aus:',x);aus()}};
s.onerror=()=>{if(!fehl){fehl=1;aus()}};document.head.appendChild(s)})};
document.readyState=='loading'?addEventListener('DOMContentLoaded',laden):laden();
})();
</script>`;

// slug fuer Anker-IDs
// normalize("NFC") zuerst: ein zerlegtes "ä" (a + U+0308) wuerde sonst zu "a" statt "ae"
// und verschoebe den Anker still gegenueber der komponierten Schreibweise.
const slug = (s) => String(s).normalize("NFC").toLowerCase()
  .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
  .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// Vergibt jedem <h2> eine stabile id und liefert die Abschnittsliste zurueck.
// Die abschliessende Zaehlklammer bleibt aussen vor, damit die id sich nicht
// aendert, sobald ein Eintrag dazukommt.
function abschnitteAuszeichnen(bodyHtml) {
  const abschnitte = [];
  const vergeben = new Set();
  const body = bodyHtml.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/g, (treffer, attr0, inhalt) => {
    // data-anker: englischer Schluesseltext der Ueberschrift (nur fuer die Anker-ID; die Anzeige ist deutsch, die ID bleibt stabil)
    let ankerRoh = null;
    const attr = attr0.replace(/\sdata-anker="([^"]*)"/, (_, v) => { ankerRoh = v; return ""; });
    if (/\sid=/.test(attr)) return `<h2${attr}>${inhalt}</h2>`;           // schon ausgezeichnet: nicht anfassen
    const kurz = (t) => { const r = t.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim(); return r.replace(/\s*\([^()]*\)\s*$/, "").trim() || r; };
    const ohneZahl = kurz(inhalt);
    const ankerText = ankerRoh == null ? ohneZahl : kurz(ankerRoh);
    // fuer den slug die HTML-Entities aufloesen, sonst wird "&amp;" zu "amp";
    // Apostroph (&#39;) ersatzlos, damit "Journey's End" nicht zu "journey-39-s-end" wird
    const klar = ankerText.replace(/&amp;/g, "&").replace(/&#0*39;|&apos;|&rsquo;/g, "")
      .replace(/&#?[a-z0-9]+;/gi, " ");
    let id = "a-" + slug(klar);
    if (id === "a-") id = "a-abschnitt";
    if (vergeben.has(id)) {                            // Kollision: durchnummerieren
      let i = 2;
      while (vergeben.has(id + "-" + i)) i++;
      console.log(`  Hinweis: doppelter Abschnittstitel "${ohneZahl}" -> ${id}-${i}`);
      id = id + "-" + i;
    }
    vergeben.add(id);
    abschnitte.push({ id, titel: ohneZahl });
    return `<h2${attr} id="${id}">${inhalt}</h2>`;
  });
  return { body, abschnitte };
}

// Sprungleiste + Suchfeld. Ab zwei Abschnitten lohnt die Leiste; die Suche
// steht auf jeder Seite, auch auf einseitigen.
function seitenWerkzeuge(abschnitte) {
  const leiste = abschnitte.length >= 2
    ? `\n  <nav class="jump" aria-label="Abschnitte dieser Seite">${
        abschnitte.map((a) => `<a href="#${a.id}">${a.titel}</a>`).join("")}</nav>`
    : "";
  return `<div class="pagetools">
  <div class="ptline" hidden>
    <label for="pt-suche">Auf dieser Seite</label>
    <input type="search" id="pt-suche" autocomplete="off"
           placeholder="Name, Ort, Effekt \u2026" aria-describedby="pt-count">
    <span class="pt-count" id="pt-count" role="status" aria-live="polite"></span>
  </div>${leiste}
</div>
<p class="pt-empty" id="pt-empty">Kein Treffer auf dieser Seite.</p>`;
}

// Teile jeder Seite fuer die App-Fassung (01.11.2026, siehe appFassung): Kopf-Angaben und Inhalt ohne Seitenwerkzeuge.
const SEITEN_TEILE = new Map();
function pageShell({ slugName, title, desc, h1, lead, ogImage, bodyHtml, crumb, jsonld }) {
  const nav = abschnitteAuszeichnen(bodyHtml);
  bodyHtml = seitenWerkzeuge(nav.abschnitte) + "\n" + nav.body;
  const url = `${SITE}/${slugName}`;
  SEITEN_TEILE.set(slugName, { title, desc, h1, lead, ogImage, body: nav.body, jsonld, url });
  const OG_FALLBACK = "cd_assets/bosses/umbra-final.jpg";
  // Dimensionen je Seite frisch ermitteln - nicht alle Seiten teilen dasselbe og:image
  // (z.B. seo-parts/ruestungen.mjs nutzt golden-greed-plate.webp).
  let ogRel = ogImage || OG_FALLBACK;
  let ogDim = dimsFromLocalFile(ogRel);
  // twitter:card=summary_large_image braucht mindestens 600x315, sonst zeigen die
  // Plattformen die Karte klein oder ohne Bild. Zu kleine Motive (z.B. 256x256-Item-Icons)
  // deshalb auf das grosse Fallbackbild zuruecksetzen statt eine kaputte Vorschau zu erzeugen.
  if (ogDim && (ogDim.w < 600 || ogDim.h < 315)) {
    ogRel = OG_FALLBACK;
    ogDim = dimsFromLocalFile(ogRel);
  }
  const og = `${SITE}/${ogRel}`;
  Object.assign(SEITEN_TEILE.get(slugName), { og, ogDim });
  const navLink = ([s, l]) =>
    `<a href="/${s}"${s === slugName ? ' aria-current="page"' : ""}>${esc(l)}</a>`;
  // Kopf: die dreizehn Hauptseiten, eine andere Seite nur, wenn sie gerade offen ist.
  const navLinks = NAV.filter(([s, , , k]) => k === "kopf" || s === slugName)
    .sort((a, b) => (KOPF.indexOf(a) + 1 || 99) - (KOPF.indexOf(b) + 1 || 99) || NAV.indexOf(a) - NAV.indexOf(b))
    .map(navLink).join("")
    + `<a href="#alle-guides">Alle Guides</a>`;
  // Fussleiste: alle Seiten nach Kategorien gruppiert (Kategoriename + Links).
  // Die Kategorie "Start" fuehrt zusaetzlich die Uebersicht der App.
  const alleGuides = KATEGORIEN.map(([kid, kname]) => {
    const links = NAV.filter(([, , kat]) => kat === kid).map(navLink);
    if (kid === "start") links.unshift(`<a href="/">Übersicht</a>`);
    return `<div class="alle-gruppe"><span class="alle-kat">${esc(kname)}</span> ${links.join(" &middot; ")}</div>`;
  }).join("\n  ");
  // Brotkrume: Startseite, Kategorie (nur Text, keine eigene URL), Seite.
  const kat = KAT_VON[slugName];
  const crumbHtml = `<a href="/">Startseite</a> &rsaquo; ${kat ? `<span class="crumb-kat">${esc(KAT_NAME[kat])}</span> &rsaquo; ` : ""}${esc(crumb)}`;
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
${MOTION_HEAD}
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="Crimson Desert Wiki">
<meta property="og:locale" content="de_DE">
<meta property="og:image" content="${og}">${ogDim ? `
<meta property="og:image:width" content="${ogDim.w}">
<meta property="og:image:height" content="${ogDim.h}">` : ""}
<meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${og}">
<meta name="theme-color" content="#0a0b12">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/cd_assets/icons/favicon-32.png">
<script type="application/ld+json">
${JSON.stringify(jsonld)}
</script>
<style>${SHARED_CSS}
${MOTION_CSS}</style>
</head>
<body>
<header class="site">
  <a class="brand" href="/">Crimson Desert Wiki</a>
  <nav>${navLinks}</nav>
</header>
<main>
<nav class="crumbs" aria-label="Breadcrumb">${crumbHtml}</nav>
<h1>${esc(h1)}</h1>
<p class="lead">${lead}</p>
${bodyHtml}
</main>
<script>
/* Seitensuche. Laeuft erst nach dem Laden und veraendert nichts, solange
   niemand tippt -- ohne Skript bleibt die Seite exakt wie ausgeliefert.
   Ein "Eintrag" ist eine Tabellenzeile, eine Karte oder ein Listenpunkt; die
   Zuordnung zum Abschnitt ergibt sich aus den Geschwistern hinter jeder
   Abschnittsueberschrift. */
(function(){
  var feld=document.getElementById('pt-suche');
  var zaehler=document.getElementById('pt-count');
  var leer=document.getElementById('pt-empty');
  var main=document.querySelector('main');
  if(!feld||!main)return;

  /* Diakritika entfernen -- dieselbe Faltung wie _fold() im Hauptwiki.
     ACHTUNG: doppelte Backslashes. Dieser Code steht in einem Template-Literal
     des Generators; einfach geschrieben kaeme im HTML /s+/ statt /\s+/ an. */
  function fold(s){return String(s==null?'':s).toLowerCase().replace(/ß/g,'ss')
    .normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/\\s+/g,' ');}
  /* Suchbasis eines Eintrags: zusaetzlich die ausgeschriebene Umlautform.
     Sonst faende "rüstung" das Wort, "ruestung" aber nicht -- auf Tastaturen
     ohne Umlaute die haeufigere Eingabe. Der senkrechte Strich trennt beide
     Formen, damit kein Begriff ueber die Naht hinweg zufaellig trifft. */
  function basis(s){var k=String(s==null?'':s).toLowerCase();
    return fold(k)+'|'+fold(k.replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue'));}

  // Abschnitte einsammeln: jedes h2 mit allem, was bis zum naechsten h2 folgt
  var abschnitte=[];
  var kinder=Array.prototype.slice.call(main.children);
  var aktuell=null;
  kinder.forEach(function(el){
    if(el.tagName==='H2'){aktuell={kopf:el,bloecke:[],eintraege:[]};abschnitte.push(aktuell);return;}
    if(aktuell)aktuell.bloecke.push(el);
  });
  var SEL='tbody tr, article, li';
  abschnitte.forEach(function(a){
    a.bloecke.forEach(function(b){
      var treffer=b.matches&&b.matches(SEL)?[b]:Array.prototype.slice.call(b.querySelectorAll(SEL));
      treffer.forEach(function(e){
        /* Der aeusserste Kandidat gewinnt: eine Boss-Karte enthaelt Listen-
           punkte, trotzdem ist die KARTE der Eintrag. Uebersprungen wird nur,
           wer schon einen Eintrag als Vorfahren hat. */
        var p=e.parentElement, drin=false;
        while(p&&p!==document.body){ if(p.matches&&p.matches(SEL)){drin=true;break;} p=p.parentElement; }
        if(drin)return;
        a.eintraege.push(e);
        e.__pt=basis(e.textContent||'');
      });
    });
  });
  var gesamt=abschnitte.reduce(function(n,a){return n+a.eintraege.length;},0);
  if(!gesamt)return;                       // nichts Filterbares: Feld bleibt verborgen

  var zeile=feld.parentNode; zeile.hidden=false;   /* Label und Zaehler mit einblenden */
  /* Hiess bis 29.08.2026 "basis" und ueberschrieb damit die gleichnamige Funktion
     basis(s) oben im selben Scope. Folgenlos, solange niemand basis() innerhalb von
     filtern() aufruft -- danach waere die Suche beim ersten Tastendruck tot, waehrend
     die Seite perfekt aussieht. Genau die Fehlerklasse vom 22.08.2026. */
  var startText=gesamt+' Eintr'+(gesamt===1?'ag':'äge');
  zaehler.textContent=startText;

  function zeige(el,an){if(an)el.removeAttribute('data-pt-hidden');else el.setAttribute('data-pt-hidden','');}

  function filtern(){
    var q=fold(feld.value.trim());
    if(!q){
      abschnitte.forEach(function(a){
        zeige(a.kopf,true);a.bloecke.forEach(function(b){zeige(b,true);});
        a.eintraege.forEach(function(e){zeige(e,true);});
      });
      zaehler.textContent=startText;leer.style.display='none';return;
    }
    var sichtbar=0;
    abschnitte.forEach(function(a){
      var inAbschnitt=0;
      a.eintraege.forEach(function(e){
        var ok=e.__pt.indexOf(q)>=0;
        zeige(e,ok);if(ok)inAbschnitt++;
      });
      sichtbar+=inAbschnitt;
      // Abschnitt ohne Treffer komplett ausblenden, sonst bleiben leere
      // Ueberschriften und Tabellenkoepfe stehen
      zeige(a.kopf,inAbschnitt>0);
      a.bloecke.forEach(function(b){zeige(b,inAbschnitt>0);});
    });
    zaehler.textContent=sichtbar+' von '+gesamt;
    leer.style.display=sichtbar?'none':'block';
  }

  feld.addEventListener('input',filtern);
  feld.addEventListener('keydown',function(e){
    if(e.key==='Escape'){feld.value='';filtern();}
  });
})();
</script>
<footer class="site">
  <nav class="alle" id="alle-guides" aria-label="Alle Guide-Seiten">${alleGuides}</nav>
  Inhalte aus dem <a href="/">Crimson Desert Wiki &amp; Guide (Deutsch)</a> &middot;
  Quellen: questlog.gg, Fextralife, game8, PowerPyx &middot; Fan-Projekt, kein offizielles Pearl-Abyss-Angebot.
</footer>
${MOTION_JS}
</body>
</html>`;
}

function breadcrumbLd(name, slugName) {
  return {
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", position: 1, name: "Startseite", item: SITE + "/" },
      { "@type": "ListItem", position: 2, name, item: `${SITE}/${slugName}` },
    ],
  };
}

// ── Seite 1: Bosse ────────────────────────────────────────────────────────────
function bossArticle(b) {
  const img = BOSS_IMGS[b.name];
  const d = img ? bossImgDims.get(img) : null;
  const w = d ? d.w : 300, h = d ? d.h : 169;
  const sqCls = d && d.w / d.h < 1.5 ? ' class="sq"' : "";
  const imgTag = img
    ? `<img loading="lazy" src="${esc(imgSrc(img))}" alt="${esc(deN(b.name))} Boss in Crimson Desert" width="${w}" height="${h}"${sqCls}>`
    : "";
  const stats = [];
  if (b.chapter != null) stats.push(["Kapitel", b.chapter]);
  if (has(b.region)) stats.push(["Region", deT(b.region)]);
  if (has(b.quest)) stats.push(["Quest", deT(b.quest)]);
  if (has(b.weakness)) stats.push(["Schwäche", b.weakness]);
  if (has(b.parry_or_dodge)) stats.push(["Parry / Dodge", deT(b.parry_or_dodge)]);
  if (has(b.drop_weapon)) stats.push(["Waffen-Drop", deT(b.drop_weapon)]);
  if (has(b.drop_abyss_gear)) stats.push(["Abyss-Gear", deT(b.drop_abyss_gear)]);
  // conf:"low" = Boss ohne Beleg in den Spieldaten (questlog); sichtbar kennzeichnen statt streichen.
  if (b.conf === "low") stats.push(["Quellenlage", has(b.notes) ? b.notes : "Nicht bestätigt"]);
  const statsHtml = stats.map(([k, v]) => `<li><b>${esc(k)}:</b> ${esc(v)}</li>`).join("");
  const strat = has(b.strategy) ? `<p class="strat"><b>Strategie:</b> ${esc(b.strategy)}</p>` : "";
  // Zweitbild als JS-freier Aufklapper (<details>): das Kartenbild bleibt stehen,
  // das alternative Artwork erscheint darunter. Bewusst kein Modal — diese Seiten
  // kommen ohne JavaScript aus, und ein Overlay ohne JS koennte weder Escape noch
  // Fokusfalle noch Scroll-Lock sauber bedienen.
  const alt = BOSS_ALT_IMGS[b.name];
  let altHtml = "";
  if (alt && alt.url) {
    const ad = bossImgDims.get(alt.url);
    const aw = ad ? ad.w : 512, ah = ad ? ad.h : 512;
    const cap = [alt.label, alt.src].filter(has).map(esc).join(" &middot; ");
    altHtml = `
<details class="boss-alt">
<summary><span class="alt-on">${esc(alt.btn || "Alternatives Artwork zeigen")}</span><span class="alt-off">Artwork wieder einklappen</span></summary>
<figure>
<img loading="lazy" src="${esc(imgSrc(alt.url))}" alt="${esc(alt.label || deN(b.name))}" width="${aw}" height="${ah}">
${cap ? `<figcaption>${cap}</figcaption>` : ""}
</figure>
</details>`;
  }
  return `<article class="card" id="boss-${slug(b.name)}">
${imgTag}
<h3>${esc(deN(b.name))}</h3>
<ul class="stats">${statsHtml}</ul>
${strat}${altHtml}
</article>`;
}

function buildBosse() {
  const story = BOSSES.filter((b) => b.chapter != null)
    // Gleiches Kapitel: Reihenfolge nach dem englischen Schluessel (faq.json nennt den letzten Story-Boss, verify-seo rechnet es nach).
    .sort((a, b) => a.chapter - b.chapter || a.name.localeCompare(b.name));
  const world = BOSSES.filter((b) => b.chapter == null)
    .sort((a, b) => deN(a.name).localeCompare(deN(b.name), "de"));
  // FAQ-Zutaten fuer diese Seite. buildBosse() ist kein seo-parts-Modul und hat
  // deshalb kein ZAHLEN(ctx); die Werte werden hier lokal aus BOSSES/story/world
  // abgeleitet, exakt nach demselben Muster wie ZAHLEN() in scripts/seo-parts/*.mjs.
  const zahlen = {
    anzahl: BOSSES.length,
    story: story.length,
    welt: world.length,
    letztesKapitel: Math.max(...story.map((b) => b.chapter)),
    mitabyssgear: BOSSES.filter((b) => has(b.drop_abyss_gear)).length,
    mitwaffe: BOSSES.filter((b) => has(b.drop_weapon)).length,
    mitschwaeche: BOSSES.filter((b) => has(b.weakness)).length,
  };
  const faq = faqFuer("bosse").map((f, i) => ({
    frage: zahlenEinsetzen(f.frage, zahlen, `faq.json → bosse[${i}].frage`),
    antwort: zahlenEinsetzen(f.antwort, zahlen, `faq.json → bosse[${i}].antwort`),
  }));
  let body = `
${introHtml("bosse", zahlen)}<a class="cta" href="/#sec-bosses">Interaktive Boss-Übersicht öffnen &rarr;</a>
<p class="note">Mit Filter nach Region/Kapitel, Such- und Abhak-Funktion in der vollständigen App.</p>
${dlcNeu({ esc, slug }, {
    titel: "Neu mit Charting the Unknown: DLC-Bosse",
    intro: "Bosse und Gegner aus den Questreihen des ersten DLC, dazu kommt der Garten der Prüfungen mit seinen Boss-Gruppen. Ein Klick führt zur Zeile auf der DLC-Seite mit Ort und Beute.",
    items: (extractOptional("DLC_BOSSES") || []).map((b) => ({ name: b.name, info: b.where, c: b.c, q: b.q, pfx: "boss" })),
  })}
<h2>Story-Bosse (nach Kapitel, ${story.length})</h2>
<div class="grid">${story.map(bossArticle).join("\n")}</div>
<h2>Bosse ohne festes Kapitel (${world.length})</h2>
<div class="grid">${world.map(bossArticle).join("\n")}</div>`;
  if (faq.length) body += "\n" + faqSektion(faq);
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbLd("Bosse", "bosse"),
      {
        "@type": "ItemList",
        name: "Alle Bosse in Crimson Desert",
        numberOfItems: BOSSES.length,
        itemListElement: BOSSES.map((b, i) => ({
          "@type": "ListItem", position: i + 1, name: deN(b.name),
        })),
      },
    ],
  };
  if (faq.length) jsonld["@graph"].push(faqPageLd(faq));
  return pageShell({
    slugName: "bosse",
    title: `Alle ${BOSSES.length} Bosse in Crimson Desert: Liste & Strategien`,
    desc: `Komplette Liste aller ${BOSSES.length} Bosse in Crimson Desert: Region, Kapitel, Schwächen, Hinweise zum Parieren und Ausweichen, Drops und Kampf-Strategie für jeden Boss. Deutsch.`,
    h1: `Alle ${BOSSES.length} Bosse in Crimson Desert`,
    // Nur ein kurzer Einstieg: Aufteilung und Felder der Karten nennt schon das Intro direkt darunter (intros.json).
    lead: `Du suchst einen bestimmten Boss oder bereitest dich auf den nächsten Kampf vor? Hier stehen alle <strong>${BOSSES.length} Bosse</strong> aus Crimson Desert auf einer Seite.`,
    ogImage: "cd_assets/bosses/umbra-final.jpg",
    crumb: "Bosse",
    bodyHtml: body,
    jsonld,
  });
}

// ── Seite 2: Waffen ───────────────────────────────────────────────────────────
// Etikett "DLC" (Vertrag der Bauagenten 31.10.2026: neue DLC-Eintraege in WEAPONS/ARMOR tragen das Feld dlc,
// z. B. dlc:"Charting the Unknown"). Klasse span.dlc-gtag kommt aus EXTRA_CSS von seo-parts/charting-the-unknown.mjs.
const dlcTag = (e) => (e && e.dlc ? `<span class="dlc-gtag" title="Neu mit dem DLC ${esc(e.dlc)}">DLC</span>` : "");
function weaponRow(w) {
  const img = WEAPON_IMGS[w.name];
  const thumb = img ? `<img class="thumb" loading="lazy" src="${esc(imgSrc(img))}" alt="${esc(deN(w.name))}" width="34" height="34">` : "";
  const cell = (v) => has(v) ? esc(v) : `<span class="muted">nicht erfasst</span>`;
  return `<tr>
<td>${thumb}${esc(deN(w.name))}${dlcTag(w)}</td>
<td>${has(w.def) ? `<abbr title="Schilde führen strukturell DEF statt ATK">DEF</abbr>&nbsp;${esc(w.def)}`
      : (has(w.atk) ? esc(w.atk) + (w.val_q ? ` <span class="ctu-flag">unbestätigt: ${esc(w.val_q)}</span>` : "") : '<span class="muted">n.&nbsp;e.</span>')}</td>
<td>${w.crit != null ? esc(w.crit) : (w.crit_none ? '<span class="muted" title="kein Critical-Rate-Feld bei questlog.gg und gaming.tools">kein Crit</span>' : '<span class="muted">n.&nbsp;e.</span>')}</td>
<td>${w.slots != null ? esc(w.slots) : '<span class="muted">n.&nbsp;e.</span>'}</td>
<td>${cell(w.source)}</td>
<td>${cell(deT(w.built_in))}</td>
</tr>`;
}

function buildWaffen() {
  const byType = {};
  for (const w of WEAPONS) {
    const t = has(w.type) ? w.type : "Sonstige";
    (byType[t] ||= []).push(w);
  }
  const types = Object.keys(byType).sort((a, b) => deT(a).localeCompare(deT(b), "de"));
  const zahlen = {
    anzahl: WEAPONS.length,
    typen: types.length,
    mitatk: WEAPONS.filter((w) => has(w.atk)).length,
    mitdef: WEAPONS.filter((w) => has(w.def)).length,
  };
  const faq = faqFuer("waffen").map((f, i) => ({
    frage: zahlenEinsetzen(f.frage, zahlen, `faq.json → waffen[${i}].frage`),
    antwort: zahlenEinsetzen(f.antwort, zahlen, `faq.json → waffen[${i}].antwort`),
  }));
  const sections = types.map((t) => {
    const rows = byType[t].sort((a, b) => deN(a.name).localeCompare(deN(b.name), "de")).map(weaponRow).join("\n");
    return `<h2 data-anker="${esc(t)} (${byType[t].length})">${esc(deT(t))} (${byType[t].length})</h2>
<div class="tbl-wrap"><table>
<thead><tr><th>Waffe</th><th>ATK&nbsp;/&nbsp;DEF</th><th>Crit</th><th>Slots</th><th>Fundort</th><th>Built-in / Abyss</th></tr></thead>
<tbody>${rows}</tbody>
</table></div>`;
  }).join("\n");
  let body = `
${introHtml("waffen", zahlen)}<a class="cta" href="/#sec-weapons">Interaktive Waffen-Datenbank öffnen &rarr;</a>
<p class="note">„n.&nbsp;e." = nicht erfasst (kein belastbarer Quellenwert). „kein Crit" = die Waffe führt laut questlog.gg und gaming.tools gar kein Critical-Rate-Feld (Stand 07.09.2026), das ist also keine Lücke, sondern der Spielstand. Die ATK-Zahl ist <strong>kein Fundzustands-Wert</strong>, sondern die Refinement-Endstufe +10: Ein Vollabgleich aller damals 500 Einträge gegen die questlog-Stufentabellen (09.09.2026) bestätigt das für 406 der 407 dort geführten ATK-Werte; einzige offene Abweichung ist die Rhinard Cannon, für die questlog und Fextralife verschiedene Reihen nennen. Eine frisch gefundene, ungeschliffene Waffe ist deutlich schwächer. <strong>Schilde führen strukturell keinen ATK-, sondern einen DEF-Wert</strong>; er steht in derselben Spalte, mit „DEF“ gekennzeichnet, und ist ebenfalls die Endstufe (62 von 62 gegen questlog bestätigt). Crit-Stufe und Abyss-Slots differenzieren im Vergleich stärker als die ATK-Zahl. Die <strong>Crit-Stufe steht dagegen im Fundzustand</strong> (Refinement +0, geprüft am 25.08.2026) — sie ist also nicht nach derselben Regel erfasst wie ATK.</p>
${dlcNeu({ esc, slug }, {
    titel: "Neu mit Charting the Unknown: DLC-Waffen",
    intro: "Diese Waffen kamen mit dem ersten DLC und tragen in den Tabellen unten das Etikett <span class=\"dlc-gtag\">DLC</span>. Ein Klick führt zur Zeile auf der DLC-Seite mit Wert und Fundort.",
    items: WEAPONS.filter((w) => w.dlc).sort((a, b) => deN(a.name).localeCompare(deN(b.name), "de")).map((w) => ({ name: w.name,
      info: [deT(w.type), has(w.def) ? "DEF " + w.def : has(w.atk) ? "ATK " + w.atk + (w.val_q ? " (unbestätigt)" : "") : ""].filter(Boolean).join(" · "), pfx: "waffe" })),
  })}
${sections}`;
  if (faq.length) body += "\n" + faqSektion(faq);
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbLd("Waffen", "waffen"),
      {
        "@type": "ItemList",
        name: "Alle Waffen in Crimson Desert",
        numberOfItems: WEAPONS.length,
      },
    ],
  };
  if (faq.length) jsonld["@graph"].push(faqPageLd(faq));
  return pageShell({
    slugName: "waffen",
    title: `Alle ${WEAPONS.length} Waffen in Crimson Desert: Werte & Fundorte`,
    desc: `Crimson Desert Waffen-Datenbank: ${WEAPONS.length} Waffen nach Typ sortiert, mit Angriff, Crit-Stufe, Abyss-Slots, Fundort und eingebauten Abyss-Fähigkeiten. Deutsch.`,
    h1: `Alle ${WEAPONS.length} Waffen in Crimson Desert`,
    lead: `Vollständige <strong>Waffen-Datenbank</strong> für Crimson Desert: ${WEAPONS.length} Waffen, gruppiert nach Waffentyp, jeweils mit Angriffswert, Crit-Stufe, Anzahl Abyss-Slots, Fundort und eingebauten Fähigkeiten.`,
    ogImage: "cd_assets/bosses/umbra-final.jpg",
    crumb: "Waffen",
    bodyHtml: body,
    jsonld,
  });
}

// ── Seite 3: True Ending ──────────────────────────────────────────────────────
function buildTrueEnding() {
  const order = ["Story", "Abyss", "Companions", "Sanctums", "Hexen", "Greymane", "Misc"];
  const label = {
    Story: "Hauptstory und Epilog", Abyss: "40 Abyss-Challenges",
    Companions: "Begleiter (Companions)", Sanctums: "Sanctums",
    Hexen: "Hexen-Tokens", Greymane: "Greymane-Commissions", Misc: "Sonstiges",
  };
  const cats = [...new Set(TRUE_ENDING.map((t) => t.cat))]
    .sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99));
  const sections = cats.map((cat) => {
    const items = TRUE_ENDING.filter((t) => t.cat === cat);
    const lis = items.map((t) => `<li>${esc(t.task)}</li>`).join("\n");
    return `<h2 data-anker="${esc(label[cat] || cat)} (${items.length}; ${items[0]?.required ? "Pflicht" : "empfohlen"})">${esc(label[cat] || deT(cat))} (${items.length}; ${items[0]?.required ? "Pflicht" : "empfohlen"})</h2>
<div class="te-cat"><ul class="te">${lis}</ul></div>`;
  }).join("\n");
  const faq = [
    { frage: "Was ist für das versteckte Ende Pflicht?", antwort: "Prolog, alle zwölf Hauptstory-Kapitel und den Epilog abschließen sowie alle 40 Abyss-Challenges einschließlich Dimensional Bonds erledigen." },
    { frage: "Sind Sanctums, Hexen-Tokens oder Greymane-Commissions Pflicht?", antwort: "Nein. Sanctums, Hexen-Tokens und die Begleiter-Aufgaben stehen nur als zusätzliche Empfehlungen in der Checkliste und zählen nicht zu den belegten Freischaltbedingungen. Für die Greymane-Commissions ist keine Verbindung zum versteckten Ende belegt: Keine geprüfte Quelle verknüpft sie damit." },
    { frage: "Zählen die vier Eternal-Corridor-Rätsel zu den 40?", antwort: "Nein. Sie gehören zu einer optionalen Questreihe und sind für das versteckte Ende nicht erforderlich." },
  ];
  const body = `
${kontextHtml("true-ending", {})}<a class="cta" href="/#sec=quests">Interaktive Checkliste mit Fortschritt öffnen &rarr;</a>
<p class="note">Pflicht: Hauptstory samt Epilog und alle 40 Abyss-Challenges. Die weiteren Listen sind Empfehlungen. Den offiziellen Spielstand der Challenges findest du im Journal unter Challenges &rarr; Exploration &rarr; The Abyss. Quelle: <a href="https://vulkk.com/2026/05/17/how-to-unlock-the-hidden-ending-in-crimson-desert/">VULKK, Hidden Ending Guide</a> und <a href="https://vulkk.com/2026/06/14/abyss-challenges-list-in-crimson-desert-conqueror-of-the-abyss-achievement/">Liste der 40 Challenges</a> (geprüft 28.09.2026).</p>
${sections}
${faqSektion(faq)}`;
  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbLd("True Ending", "true-ending"),
      {
        "@type": "Article",
        headline: "Crimson Desert True Ending: komplette Checkliste",
        inLanguage: "de-DE",
        author: { "@type": "Person", name: "Christian Stein" },
        about: { "@type": "VideoGame", name: "Crimson Desert" },
      },
      faqPageLd(faq),
    ],
  };
  return pageShell({
    slugName: "true-ending",
    title: `Crimson Desert True Ending: komplette Checkliste (Deutsch)`,
    desc: `Crimson Desert: Hauptstory und 40 Abyss-Challenges als Pflicht für das versteckte Ende. Checkliste mit ${TRUE_ENDING.length} Aufgaben, davon ${TRUE_ENDING.filter((t) => t.required).length} Pflicht und ${TRUE_ENDING.filter((t) => !t.required).length} empfohlen.`,
    h1: "Crimson Desert True Ending: komplette Checkliste",
    lead: `Für das <strong>versteckte Ende</strong> von Crimson Desert musst du die Hauptstory samt Epilog und alle <strong>40 Abyss-Challenges</strong> abschließen. Begleiter-Aufgaben, Sanctums und Hexen-Tokens sind zusätzliche Empfehlungen. Die Checkliste trennt beides nach Bereich.`,
    ogImage: "cd_assets/bosses/umbra-final.jpg",
    crumb: "True Ending",
    bodyHtml: body,
    jsonld,
  });
}

// ── Sitemap ───────────────────────────────────────────────────────────────────
// lastmod je URL = Tag der letzten INHALTLICHEN Aenderung der Seite, nicht der
// Lauf-Tag (bis 10/2026 trug jede URL das Lauf-Datum, die Angabe war damit
// wertlos). Reihenfolge der Quellen je Seite:
//   1. Der EIGENE Inhalt der Seite aendert sich in diesem Lauf (eigenerInhalt(),
//      also nicht App-Code oder Pruefwerte, die alle Seiten teilen) -> TODAY
//   2. sonst der bisherige Wert aus sitemap.xml      -> unveraendert
//   3. kein bisheriger Wert: letzter Commit der Datei (git), sonst TODAY
// Damit bleibt sitemap.xml byte-gleich, solange sich keine Seite aendert, und
// der Generator braucht kein .git. Die Startseite ist Handarbeit und wird nicht
// erzeugt; fuer sie zaehlt der letzte Commit von index.html und data/
// (uncommittete Aenderungen dort -> TODAY), ohne git der bisherige Wert.
function gitDatum(pfade) {
  try {
    const opt = { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] };
    if (execFileSync("git", ["status", "--porcelain", "--", ...pfade], opt).trim()) return TODAY;
    const d = execFileSync("git", ["log", "-1", "--format=%cd", "--date=short", "--", ...pfade], opt).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null;
  } catch {
    return null;
  }
}
function alteLastmods() {
  try {
    const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
    return Object.fromEntries([...xml.matchAll(
      /<loc>([^<]+)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g)].map((m) => [m[1], m[2]]));
  } catch {
    return {};
  }
}

function buildSitemap(geaendert) {
  // Die drei urspruenglichen Seiten haben ihre Prioritaet hier fest; die
  // Modul-Seiten bringen sie als SITEMAP-Export selbst mit. Die Reihenfolge
  // folgt NAV, damit Menue und Sitemap nicht auseinanderlaufen.
  const FEST = {
    "bosse": { pri: "0.9", freq: "monthly" },
    "waffen": { pri: "0.9", freq: "monthly" },
    "true-ending": { pri: "0.8", freq: "monthly" },
  };
  const alt = alteLastmods();
  const vonModul = Object.fromEntries(SEO_PARTS.map((p) => [p.SLUG, p.SITEMAP]));
  const urls = [
    { loc: SITE + "/", pri: "1.0", freq: "weekly",
      mod: gitDatum(["index.html", "data"]) || alt[SITE + "/"] || TODAY },
    ...NAV.map(([s]) => {
      const cfg = FEST[s] || vonModul[s];
      if (!cfg) throw new Error(`Keine Sitemap-Angabe fuer Seite "${s}"`);
      const loc = `${SITE}/${s}`;
      const mod = geaendert.has(`${s}.html`) ? TODAY : (alt[loc] || gitDatum([`${s}.html`]) || TODAY);
      return { loc, pri: cfg.pri, freq: cfg.freq, mod };
    }),
  ];
  const body = urls.map((u) =>
    `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.mod}</lastmod>\n    <changefreq>${u.freq}</changefreq>\n    <priority>${u.pri}</priority>\n  </url>`
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

// ── Redaktionelle Zutaten an eine Modul-Seite anflanschen ────────────────────
// Zentral hier statt in jedem der fuenf Module, damit Aufbau, Markup und
// JSON-LD ueber alle Seiten identisch bleiben.

// Sichtbare FAQ als JS-freier Aufklapper. <details> braucht kein Script und ist
// fuer Crawler vollstaendig lesbar, auch im zugeklappten Zustand.
function faqSektion(liste) {
  const items = liste.map((f) => `<details class="faq">
<summary>${esc(f.frage)}</summary>
<p>${mitLinks(f.antwort, `FAQ "${f.frage}"`)}</p>
</details>`).join("\n");
  return `
<h2>Häufige Fragen (${liste.length})</h2>
${items}`;
}

// FAQPage-Auszeichnung. Google kann daraus aufklappbare Treffer direkt in der
// Suchergebnisliste bauen. Muss inhaltlich exakt dem sichtbaren Text entsprechen,
// sonst wertet Google es als irrefuehrend, deshalb dieselbe gefilterte Liste.
function faqPageLd(liste) {
  return {
    "@type": "FAQPage",
    mainEntity: liste.map((f) => ({
      "@type": "Question",
      name: f.frage,
      acceptedAnswer: { "@type": "Answer", text: ohneLinks(f.antwort) },
    })),
  };
}

// Baut die fertige Seite eines Moduls: Modul-Ausgabe + Intro-Absatz + FAQ.
function baueModulSeite(p) {
  // Zusatztexte des Moduls (ctx.content) VOR dem Rendern fuellen, sonst bliebe
  // eine {{...}}-Klammer im ausgelieferten HTML stehen.
  const vorabZahlen = typeof p.ZAHLEN === "function" ? p.ZAHLEN(CTX) : {};
  const ctx = CTX.content[p.SLUG] === undefined ? CTX
    : { ...CTX, content: { ...CTX.content, [p.SLUG]: platzhalterTief(CTX.content[p.SLUG], vorabZahlen, `${p.SLUG}.json`) } };
  const spec = p.build(ctx);

  // Einleitungsabsatz ganz nach oben, direkt unter den Lead. Das ist der erste
  // zusammenhaengende Fliesstext der Seite und damit das, was Suchmaschinen zur
  // thematischen Einordnung heranziehen.
  // Datenmengen des Moduls, fuer die Platzhalter in Intro, FAQ und Zusatztexten.
  const zahlen = typeof p.ZAHLEN === "function" ? p.ZAHLEN(CTX) : {};

  // Ein Modul kann seine Einleitung selbst liefern (INTRO(ctx) -> Text oder null), z. B. die Patch-Notes im
  // vorbereiteten Umbau, wo der Text aus intros.json nicht mehr passt. Sonst wie bisher aus intros.json.
  const eigenIntro = typeof p.INTRO === "function" ? p.INTRO(CTX) : null;
  spec.bodyHtml = (eigenIntro
    ? `<p class="intro">${mitLinks(eigenIntro, `${p.SLUG}.INTRO`)}</p>\n` + kontextHtml(p.SLUG, zahlen)
    : introHtml(p.SLUG, zahlen)) + spec.bodyHtml;

  const faq = faqFuer(p.SLUG).map((f, i) => ({
    frage: zahlenEinsetzen(f.frage, zahlen, `faq.json → ${p.SLUG}[${i}].frage`),
    antwort: zahlenEinsetzen(f.antwort, zahlen, `faq.json → ${p.SLUG}[${i}].antwort`),
  }));
  if (faq.length) {
    spec.bodyHtml += "\n" + faqSektion(faq);
    if (spec.jsonld && Array.isArray(spec.jsonld["@graph"])) {
      spec.jsonld["@graph"].push(faqPageLd(faq));
    }
  }
  return pageShell(spec);
}

// ── Kontext fuer die Seiten-Module ────────────────────────────────────────────
// Die Module bekommen Daten und Helfer als Objekt uebergeben, statt sie aus dem
// Dateiscope zu ziehen. Dadurch laufen sie unveraendert auch im Test-Harness.
const CTX = {
  data: {
    ARMOR, ARMOR_IMGS, CRAFTING, TROPHIES, TROPHY_GRADES,
    ENEMIES, ENEMY_IMGS, ENEMY_DROPS, SIDE_QUESTS, MAIN_QUESTS, PATCHES,
    FAC_DATA, NPCS, NPC_IMGS, NPC_PAL,
  },
  // Redaktionelle Zusatztexte aus scripts/seo-content/. Bewusst getrennt von
  // "data": das hier ist kein Wiki-Datenbestand, sondern Seitentext. Fehlt eine
  // Datei, liefert ladeInhalt() {} und das Modul rendert den Teil einfach nicht.
  content: { trophaeen: SEO_TROPHAEEN },
  // extract(name): weitere Datenkonstanten fuer neue Module (seit 07.10.2026),
  // statt fuer jede Seite "data" oben zu erweitern. Wirft, wenn es sie nicht gibt.
  helpers: { alsWort, esc, has, imgSrc, slug, breadcrumbLd, SITE, CRAFT_CDN, extract },
};

// ── App-Fassung der Seiten (01.11.2026) ───────────────────────────────────────
// Wer über Google auf /bosse kommt, soll in der echten App landen und nicht auf einer schlichten Extraseite.
// Darum ist jede Seite eine Kopie von index.html mit eigenem Kopf (Titel, Beschreibung, canonical, og, JSON-LD),
// die beim Laden den passenden Bereich öffnet (#sec=... nur, wenn die Adresse noch keinen # hat). Der bisherige
// Seiteninhalt steht sichtbar am Ende dieses Bereichs im Block „Mehr zu diesem Thema“ (<aside class="seo-more">):
// Einleitung, DLC-Abschnitt und häufige Fragen offen, die vollständigen Datentabellen eingeklappt (Google liest
// eingeklappte Inhalte mit). Keine Weiterleitung und nichts nur für Google: Mensch und Google sehen dieselbe Seite.
// COUNT_CHECK und verify-seo zählen nur zwischen den Markern SEO_START/SEO_ENDE, weil index.html selbst Tabellen hat.
const SEO_START = "<!--seo-inhalt-->";
const SEO_ENDE = "<!--/seo-inhalt-->";
const APP_HTML = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
// Startbereich je Seite: aus DEEPLINK der Module ("/#sec-armor" oder "/#sec=quests&tab=mq"), für die drei
// Seiten aus gen-seo selbst fest.
const APP_ZIEL = { bosse: "sec=bosses", waffen: "sec=weapons", "true-ending": "sec=quests&tab=te" };
for (const p of SEO_PARTS) {
  // K5: optional &go=loes-<slug> (die App springt beim Laden zur Loesung, _applyUrlState wertet go aus)
  const m = /^\/#(?:sec-([a-z0-9-]+)|(sec=[a-z0-9-]+(?:&tab=[a-z0-9-]+)?(?:&go=loes-[a-z0-9-]+)?))$/.exec(p.DEEPLINK || "");
  if (!m) throw new Error(`${p.SLUG}: DEEPLINK "${p.DEEPLINK}" passt nicht zu #sec-x, #sec=x&tab=y oder #sec=x&go=loes-<slug>`);
  APP_ZIEL[p.SLUG] = m[1] ? `sec=${m[1]}` : m[2];
}
// CSS der bisherigen Seiten auf den Block begrenzen: jede Regel bekommt ".seo-more " davor, :root wird zum Block
// (dieselben Variablennamen wie die App, Werte der SEO-Seiten), Seitengerüst-Regeln (body, header, Suche,
// Sprungleiste) entfallen. At-Regeln (@media) werden rekursiv begrenzt.
function cssBegrenzen(css, scope) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const WEG = /^(\*|html|body|main|header\.site|footer\.site|nav\.crumbs|\.pagetools|\.jump|\.pt-empty|\[data-pt-hidden\]|h2\[id\]|\.cta)\b/;
  let out = "", i = 0;
  while (i < css.length) {
    const open = css.indexOf("{", i);
    if (open < 0) break;
    const sel = css.slice(i, open).trim();
    if (sel.startsWith("@")) {
      let tief = 1, j = open + 1;
      while (j < css.length && tief) { if (css[j] === "{") tief++; else if (css[j] === "}") tief--; j++; }
      const innen = cssBegrenzen(css.slice(open + 1, j - 1), scope);
      if (innen.trim()) out += `${sel}{${innen}}\n`;
      i = j;
      continue;
    }
    const close = css.indexOf("}", open);
    const sels = sel.split(",").map((s) => s.trim()).filter(Boolean)
      .map((s) => (s === ":root" ? scope : WEG.test(s) ? null : `${scope} ${s}`)).filter(Boolean);
    if (sels.length) out += `${sels.join(",")}{${css.slice(open + 1, close)}}\n`;
    i = close + 1;
  }
  return out;
}
const SEO_MORE_CSS = `<style id="seo-more-css">
html.cd-boot-seo .seo-more{display:none}
html.cd-boot-seo .sec.active{visibility:hidden;min-height:100vh}
${cssBegrenzen(SHARED_CSS, ".seo-more")}
.seo-more{margin:44px 0 8px;padding:22px 22px 18px;border:1px solid var(--line);border-top:3px solid var(--red);border-radius:14px;
background:linear-gradient(180deg,rgba(255,90,68,.06),transparent 240px);color:var(--ink);font-family:var(--f-body);font-size:15px;line-height:1.62}
.seo-more .seo-more-k{display:block;font-family:var(--f-mono);font-size:var(--fs-11);letter-spacing:.08em;text-transform:uppercase;color:var(--ink-faint)}
.seo-more h2.seo-more-h1{font-size:24px;margin:4px 0 8px;padding:0;border:0}
.seo-more details.seo-daten{margin:22px 0 4px;border:1px solid var(--line);border-radius:var(--radius);background:var(--panel-2)}
.seo-more details.seo-daten>summary{list-style:none;cursor:pointer;padding:13px 16px;font-family:var(--f-display);font-weight:600;font-size:15px;color:var(--ink-hi);display:flex;justify-content:space-between;gap:12px;align-items:center}
.seo-more details.seo-daten>summary::-webkit-details-marker{display:none}
.seo-more details.seo-daten>summary::after{content:"+";font-size:18px;color:var(--red);line-height:1}
.seo-more details.seo-daten[open]>summary::after{content:"\\2013"}
.seo-more details.seo-daten>.seo-daten-in{padding:0 16px 16px}
.seo-more .seo-herkunft{margin:22px 0 0;padding-top:12px;border-top:1px solid var(--line)}
@media(max-width:560px){.seo-more{padding:18px 14px 14px}.seo-more details.seo-daten>.seo-daten-in{padding:0 10px 12px}}
</style>`;
// Herkunftszeile am Ende des Blocks (27.12.2026): stand bis zum App-Umbau in der Fußzeile jeder Seite.
const SEO_HERKUNFT = `<p class="note seo-herkunft">Quellen: questlog.gg, Fextralife, game8, PowerPyx &middot; Fan-Projekt, kein offizielles Pearl-Abyss-Angebot &middot; <a href="/impressum">Impressum</a></p>`;
// Der Zielbereich ist im HTML schon aktiv. Bis die App ihn füllt, stünde der Block ganz oben und würde beim Start weit nach
// unten geschoben (CLS bis 0,57, gemessen 27.12.2026). Dasselbe passiert mit dem noch leeren Gerüst des Bereichs (Filter,
// Aufklapper). Mit JavaScript bleibt beides deshalb bis zum ersten showSec() ausgeblendet, ohne JavaScript ist es sofort da. Startet die App nicht, zeigt ihn load, spätestens nach 20 s der Timer.
const SEO_BOOT = `<script>(function(c){function weg(){c.remove("cd-boot-seo");}c.add("cd-boot-seo");addEventListener("load",function(){setTimeout(weg,0);});setTimeout(weg,20000);})(document.documentElement.classList);</script>`;
function appFassung(slugName) {
  const T = SEITEN_TEILE.get(slugName), ziel = APP_ZIEL[slugName];
  if (!T || !ziel) throw new Error(`App-Fassung: keine Teile oder kein Ziel für ${slugName}`);
  const secId = /^sec=([a-z0-9-]+)/.exec(ziel)[1];
  let a = APP_HTML;
  const ersetze = (re, neu, name) => {
    if (!re.test(a)) throw new Error(`App-Fassung ${slugName}: ${name} nicht in index.html gefunden`);
    a = a.replace(re, () => neu);
  };
  const meta = (attr, key, wert) => ersetze(new RegExp(`<meta ${attr}="${key}" content="[^"]*">`), `<meta ${attr}="${key}" content="${esc(wert)}">`, key);
  ersetze(/<title>[\s\S]*?<\/title>/, `<title>${esc(T.title)}</title>`, "title");
  meta("name", "description", T.desc);
  ersetze(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${T.url}">`, "canonical");
  meta("property", "og:title", T.title);
  meta("property", "og:description", T.desc);
  meta("property", "og:type", "article");
  meta("property", "og:url", T.url);
  meta("property", "og:image", T.og);
  if (T.ogDim) { meta("property", "og:image:width", String(T.ogDim.w)); meta("property", "og:image:height", String(T.ogDim.h)); }
  meta("property", "og:image:alt", T.title);
  meta("name", "twitter:title", T.title);
  meta("name", "twitter:description", T.desc);
  meta("name", "twitter:image", T.og);
  ersetze(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">\n${JSON.stringify(T.jsonld)}\n</script>`, "JSON-LD");
  // Die versteckte Hauptüberschrift der App (für Screenreader) nennt das Thema der Seite; sichtbar steht es im Block unten.
  ersetze(/<h1 class="vh">[\s\S]*?<\/h1>/, `<h1 class="vh">${esc(T.h1)}</h1>`, "h1");
  ersetze(/<head>/, `<head>\n<script>if(!location.hash)history.replaceState(null,"","#${ziel}");</script>\n${SEO_BOOT}`, "head");
  ersetze(/<\/head>/, `${SEO_MORE_CSS}\n</head>`, "/head");

  // Inhalt aufteilen: Einleitung und Hinweise (alles vor der ersten h2), DLC-Abschnitt, Fragen offen; Daten eingeklappt.
  let body = T.body.replace(/<a class="cta"[^>]*>[\s\S]*?<\/a>\s*/g, "");
  const dlcM = /<div class="dlc-neu" id="dlc">[\s\S]*?<\/div>/.exec(body);
  const dlc = dlcM ? dlcM[0] : "";
  if (dlcM) body = body.replace(dlcM[0], "");
  const faqI = body.search(/<h2[^>]*>Häufige Fragen/);
  const faq = faqI >= 0 ? body.slice(faqI) : "";
  if (faqI >= 0) body = body.slice(0, faqI);
  const h2I = body.search(/<h2[\s>]/);
  const vorn = h2I >= 0 ? body.slice(0, h2I) : body;
  const daten = h2I >= 0 ? body.slice(h2I) : "";
  const nDaten = (daten.match(/<h2[\s>]/g) || []).length;
  const block = `${SEO_START}
<aside class="seo-more" data-s="" aria-label="Mehr zu diesem Thema">
<span class="seo-more-k">Mehr zu diesem Thema</span>
<h2 class="seo-more-h1">${esc(T.h1)}</h2>
<p class="lead">${T.lead}</p>
${vorn}
${dlc}
${daten ? `<details class="seo-daten"><summary>Komplette Liste zum Nachschlagen (${nDaten} ${nDaten === 1 ? "Abschnitt" : "Abschnitte"})</summary><div class="seo-daten-in">
${daten}
</div></details>` : ""}
${faq}
${SEO_HERKUNFT}
</aside>
${SEO_ENDE}`;
  // Zielbereich schon im ausgelieferten HTML aktiv (27.12.2026): index.html hat dort fest sec-bosses. Ohne oder vor dem
  // Skript war sonst die Boss-Seite offen und der eigene Block unsichtbar. showSec setzt beim Start dieselbe Klasse.
  ersetze(/<section class="sec active" id="sec-bosses">/, '<section class="sec" id="sec-bosses">', "aktiver Bereich sec-bosses");
  const zielTag = new RegExp(`<section class="(sec(?: [^"]*)?)" id="sec-${secId}"`), zielM = zielTag.exec(a);
  if (!zielM) throw new Error(`App-Fassung ${slugName}: Bereich sec-${secId} nicht gefunden`);
  ersetze(zielTag, `<section class="${zielM[1]} active" id="sec-${secId}"`, `Bereich sec-${secId}`);
  // Ende des Bereichs: passendes </section>, verschachtelte <section> (z. B. in sec-crafting) mitgezählt
  const start = a.indexOf(`id="sec-${secId}"`);
  if (start < 0 || a.indexOf(`id="sec-${secId}"`, start + 1) >= 0) throw new Error(`App-Fassung ${slugName}: Bereich sec-${secId} nicht eindeutig`);
  const tagRe = /<section[\s>]|<\/section>/g;
  tagRe.lastIndex = start;
  let tief = 1, ende = -1, t;
  while ((t = tagRe.exec(a))) { tief += t[0] === "</section>" ? -1 : 1; if (!tief) { ende = t.index; break; } }
  if (ende < 0) throw new Error(`App-Fassung ${slugName}: Ende von sec-${secId} nicht gefunden`);
  a = a.slice(0, ende) + block + "\n  " + a.slice(ende);
  // Doppelte ids zwischen App und Seiteninhalt brächen Sprünge und Skripte der App
  const appIds = new Set([...APP_HTML.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  const doppelt = [...new Set([...block.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))].filter((x) => appIds.has(x));
  if (doppelt.length) throw new Error(`App-Fassung ${slugName}: ids doppelt mit index.html: ${doppelt.slice(0, 8).join(", ")}`);
  return a;
}
// Nur der Seiteninhalt zwischen den Markern (für Zählungen)
function seoInhalt(seite) {
  const i = seite.indexOf(SEO_START), j = seite.indexOf(SEO_ENDE);
  return i >= 0 && j > i ? seite.slice(i, j) : seite;
}

// ── Schreiben ─────────────────────────────────────────────────────────────────
const AKTIVE_PARTS = ONLY ? SEO_PARTS.filter((p) => ONLY.has(p.SLUG)) : SEO_PARTS;
if (ONLY) {
  const unbekannt = [...ONLY].filter((s) => !SEO_PARTS.some((p) => p.SLUG === s));
  if (unbekannt.length) throw new Error(`SEO_ONLY: unbekannte Modul-Seite(n) ${unbekannt.join(", ")}`);
}
const seiten = [
  ...(ONLY ? [] : [
    // buildX() fuellt SEITEN_TEILE, ausgeliefert wird die App-Fassung
    ["bosse.html", (buildBosse(), appFassung("bosse"))],
    ["waffen.html", (buildWaffen(), appFassung("waffen"))],
    ["true-ending.html", (buildTrueEnding(), appFassung("true-ending"))],
  ]),
  ...AKTIVE_PARTS.map((p) => [`${p.SLUG}.html`, (baueModulSeite(p), appFassung(p.SLUG))]),
];
// Welche Seiten sich in diesem Lauf inhaltlich aendern (Zeilenenden egal, siehe
// unten) -- Grundlage fuer lastmod in buildSitemap(). Muss VOR dem Schreiben
// ermittelt werden, danach sind alte und neue Fassung gleich.
// Verglichen wird nur der EIGENE Inhalt der Seite (Titel, Description, canonical,
// og:image, JSON-LD, Hauptüberschrift, Block "Mehr zu diesem Thema"). Seit der
// App-Fassung (01.11.2026) ist jede Seite eine Kopie von index.html; ein Vergleich
// der ganzen Datei setzte bei jeder Daten- oder CSS-Änderung (Prüfwerte, App-Code)
// alle 29 lastmod auf heute, damit war die Angabe für Google wieder wertlos (16.11.2026).
const ohneCR = (t) => t.replace(/\r\n/g, "\n");
function eigenerInhalt(html) {
  const t = ohneCR(html);
  const eins = (re) => (re.exec(t) || [""])[0];
  const i = t.indexOf(SEO_START), j = t.indexOf(SEO_ENDE);
  return [
    eins(/<title>[\s\S]*?<\/title>/),
    eins(/<meta name="description" content="[^"]*">/),
    eins(/<link rel="canonical" href="[^"]*">/),
    eins(/<meta property="og:image" content="[^"]*">/),
    eins(/<script type="application\/ld\+json">[\s\S]*?<\/script>/),
    eins(/<h1 class="vh">[\s\S]*?<\/h1>/),
    // Die Herkunftszeile steht wortgleich auf jeder Seite und zählt nicht als eigener Inhalt.
    i >= 0 && j > i ? t.slice(i, j).replace(/\n?<p class="note seo-herkunft">[\s\S]*?<\/p>/, "") : t,
  ].join("\n");
}
const geaendert = new Set(seiten.filter(([file, content]) => {
  const ziel = path.join(ROOT, file);
  return !fs.existsSync(ziel) || eigenerInhalt(fs.readFileSync(ziel, "utf8")) !== eigenerInhalt(content);
}).map(([file]) => file));
// Mit SEO_ONLY keine Sitemap: sie braucht alle Seiten fuer ein stimmiges lastmod.
const outputs = ONLY ? seiten : [...seiten, ["sitemap.xml", buildSitemap(geaendert)]];
for (const [file, content] of outputs) {
  const ziel = path.join(OUT, file);
  // Zeilenenden der vorhandenen Datei uebernehmen. Der PC fuehrt die erzeugten Seiten als
  // CRLF, der Pi als LF. Wer hart eines von beiden schreibt, erzeugt auf der jeweils anderen
  // Maschine einen Diff ueber die komplette Datei -- und ein echter Fehler faellt darin
  // niemandem mehr auf. Bis 23.08.2026 schrieb der Generator immer LF.
  let vorhanden = null;
  let ausgabe = content;
  if (fs.existsSync(ziel)) {
    vorhanden = fs.readFileSync(ziel, "utf8");
    const crlf = (vorhanden.match(/\r\n/g) || []).length;
    const lf = (vorhanden.match(/(?<!\r)\n/g) || []).length;
    if (crlf > lf) ausgabe = content.replace(/\r?\n/g, "\r\n");
  }
  // Unveraenderte Dateien nicht anfassen: sonst wandert die mtime und git meldet Arbeit,
  // die es nicht gab.
  if (vorhanden === ausgabe) {
    console.log(`  unveraendert: ${file.padEnd(18)} ${(ausgabe.length / 1024).toFixed(1)} KB`);
    continue;
  }
  fs.writeFileSync(ziel, ausgabe, "utf8");
  console.log(`  geschrieben: ${file.padEnd(18)} ${(ausgabe.length / 1024).toFixed(1)} KB`);
}

// Vollstaendigkeitskontrolle direkt beim Erzeugen: jedes Modul deklariert per
// COUNT_CHECK, wie viele Datensaetze auf seiner Seite stehen muessen. Weicht das
// ab, bricht der Build ab, statt eine unvollstaendige Seite zu deployen.
let countFehler = 0;
for (const p of AKTIVE_PARTS) {
  const { regex, expected, label } = p.COUNT_CHECK(CTX);
  const seite = fs.readFileSync(path.join(OUT, `${p.SLUG}.html`), "utf8");
  const n = (seoInhalt(seite).match(regex) || []).length;
  if (n !== expected) {
    console.error(`  FEHLER: ${p.SLUG}.html hat ${n} ${label}, erwartet ${expected}`);
    countFehler++;
  }
}
if (countFehler) {
  console.error(`\n${countFehler} Seite(n) unvollstaendig — Abbruch.`);
  process.exit(1);
}

const nEnemies = Object.values(ENEMIES).reduce((a, v) => a + (Array.isArray(v) ? v.length : 0), 0);
console.log(`\nDaten: ${BOSSES.length} Bosse, ${WEAPONS.length} Waffen, ${TRUE_ENDING.length} True-Ending-Aufgaben,`);
console.log(`       ${ARMOR.length} Ruestungen, ${CRAFTING.length} Rezepte, ${nEnemies} Gegner, ${SIDE_QUESTS.length} Nebenquests, ${TROPHIES.length} Trophaeen (Stand ${TODAY}).`);
