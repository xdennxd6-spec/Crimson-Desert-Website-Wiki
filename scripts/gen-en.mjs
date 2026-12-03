// gen-en.mjs: erzeugt die englische Fassung der Website (seit 03.11.2026, Phase 1).
//
// Aufruf:  node scripts/gen-en.mjs            alles erzeugen (data-en/, en.html, en/<slug>.html)
//          node scripts/gen-en.mjs --streng   zusätzlich Exit 1, wenn ein Eintrag aus i18n/ui-en.json nicht mehr passt
//
// Deutsch bleibt die einzige Quelle. Nichts hier wird von Hand gepflegt:
//   1. i18n-apply: data/*.js + Übersetzungspakete -> data-en/*.js (gleiche Struktur, übersetzte Literale)
//   2. englische App = Kopie von index.html mit
//        - <html lang="en">, Datendateien aus data-en/
//        - Oberflächentexten aus i18n/ui-en.json (Ersetzung mit Kontext, siehe unten)
//        - CODE_PATCHES (unten): Code-Stellen, die für Englisch anders rechnen müssen (Regex des Itemkarten-Parsers,
//          Zahlenformat en-US, Sprachlink). Texte, mit denen der Code rechnet, ersetzt ui-en NICHT.
//        - Sprachlink "Deutsch" statt des Google-Übersetzungslinks (.cd-en-link)
//   3. je Seite aus i18n/slugs.json (nur aktiv): eigener Kopf (title, description, canonical, og, twitter, JSON-LD,
//      hreflang de/en/x-default, robots noindex solange NOINDEX gilt)
//        en.html          = Startseite (/en)
//        en/<slug>.html   = Unterseite (/en/<slug>), öffnet beim Laden den App-Bereich (wie die SEO-Seiten von gen-seo).
//                           Liegt eine Ebene tiefer, deshalb <base href="/"> plus kleiner Hash-Schutz (siehe BASIS_SKRIPT).
//      Seit dem Performance-Paket (21.11.2026) liegt die App-Logik in js/app-*.js: ui-en und CODE_PATCHES wirken auf
//      index.html + js/app-*.js zusammen, geänderte App-Dateien landen in js-en/ (siehe 2.).
//   4. Prüfungen: jedes Inline-Skript muss kompilieren, keine data/-Verweise übrig (auch keine Ladepfade nachgeladener
//      Dateien, siehe NACHGELADEN), keine doppelten ids.
//
// Format von i18n/ui-en.json: { "<id>": { "de": "...", "en": "...", "ctx": "...", "vor": "...", "nach": "...", "n": 1, "js": "'" } }
//   Gesucht wird vor+de+nach, ersetzt durch vor+en+nach. n = erwartete Anzahl Fundstellen (Standard 1, "*" = beliebig
//   viele, mindestens eine). Mehr Fundstellen als erwartet ist ein Fehler (Exit 1), keine Fundstelle eine Warnung (der
//   deutsche Text wurde geändert: Eintrag nachziehen). js = Anführungszeichen des umgebenden JS-Strings (' " `); dann
//   wird en passend maskiert. en = null heißt "noch nicht übersetzt" und wird übersprungen.
//
// Phase 3: NOINDEX auf false, Seiten in sitemap.xml, hreflang in die deutschen Seiten (gen-seo).

import fs from "fs";
import path from "path";
import vm from "vm";
import crypto from "crypto";
import { ROOT, I18N, leseJson, datenDateien, parseDaten } from "./i18n-lib.mjs";
import { applyEn } from "./i18n-apply.mjs";

const NOINDEX = true; // Phase 3: false (englische Seiten werden dann indexiert)
const SITE = "https://crimson-desert-wiki.com";
const STRENG = process.argv.includes("--streng");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fehler = [], warnungen = [];

// ── 1. Daten ─────────────────────────────────────────────────────────────────
const apply = applyEn({ leise: true });

// Zähler für {n} in Titeln (aus den deutschen Daten, Mengen sind sprachunabhängig)
// *-app.js sind Browser-Code und laufen alphabetisch vor ihren Daten (d16-loesungen-app.js vor d16-loesungen.js, TDZ), fürs Zählen weglassen.
const ZAEHL_SRC = datenDateien().filter((f) => !f.endsWith("-app.js")).map((f) => fs.readFileSync(path.join(ROOT, "data", f), "utf8"));
// Seit 05.11.2026 enthalten Datendateien auch Browser-Code, der beim Laden läuft (d13-romanze.js, d14-reit.js:
// document.addEventListener('cd-pills', …)). Im vm-Kontext stehen dafür Platzhalter: jedes Feld, jeder Aufruf und jedes
// new liefert wieder den Platzhalter, als Text ist er leer. Gezählt werden nur die Datenkonstanten.
const BROWSER_STUB = new Proxy(function () {}, {
  get: (_, k) => (k === Symbol.toPrimitive ? () => "" : k === "then" ? undefined : BROWSER_STUB),
  apply: () => BROWSER_STUB,
  construct: () => BROWSER_STUB,
  has: () => true,
});
function zaehle(konst) {
  const ctx = { document: BROWSER_STUB, window: BROWSER_STUB, navigator: BROWSER_STUB, location: BROWSER_STUB,
    localStorage: BROWSER_STUB, sessionStorage: BROWSER_STUB, history: BROWSER_STUB, matchMedia: BROWSER_STUB,
    requestAnimationFrame: () => 0, setTimeout: () => 0, clearTimeout: () => {}, setInterval: () => 0, clearInterval: () => {} };
  vm.createContext(ctx);
  vm.runInContext(ZAEHL_SRC.join("\n;\n") + `\n;globalThis.__n=(typeof ${konst}!=="undefined"&&Array.isArray(${konst}))?${konst}.length:null;`, ctx);
  if (ctx.__n == null) throw new Error(`zaehle: ${konst} ist kein Array`);
  return ctx.__n;
}

// ── 2. Englische App ─────────────────────────────────────────────────────────
// Seit dem Performance-Paket (21.11.2026) steht die App-Logik nicht mehr inline in index.html, sondern in js/app-*.js
// (geladen per <script src="js/app-NN-….js?v=<Prüfwert>">). Oberflächentexte und Code-Stellen liegen deshalb verteilt auf
// index.html und diese Dateien. gen-en behandelt alle zusammen als EIN Bündel: Fundstellen werden über das ganze Bündel
// gezählt (n in ui-en.json und bei den Code-Patches gilt für die Summe) und überall ersetzt. App-Dateien, die sich dabei
// ändern, schreibt gen-en nach js-en/ (eigener Prüfwert) und lädt sie in der englischen Seite von dort; unveränderte
// App-Dateien lädt die englische Seite weiter aus js/ mit dem deutschen Prüfwert (gleiche Datei, gemeinsamer Cache).
// Die Datendateien in data/ gehören NICHT zum Bündel (deren Texte übersetzt i18n-apply über die Pakete).
const INDEX = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const APP_DATEIEN = fs.readdirSync(path.join(ROOT, "js")).filter((f) => /^app-[A-Za-z0-9_-]+\.js$/.test(f)).sort();
const APP_DE = Object.fromEntries(APP_DATEIEN.map((f) => [f, fs.readFileSync(path.join(ROOT, "js", f), "utf8")]));
let app = INDEX;
const appJs = { ...APP_DE };
// Prüfwert wie gen-seo/verify-seo: sha256 über den Text mit LF-Zeilenenden, erste 10 Hex-Zeichen
const pruefwert = (text) => crypto.createHash("sha256").update(String(text).replace(/\r\n/g, "\n")).digest("hex").slice(0, 10);
const zaehleBuendel = (alt) => (app.split(alt).length - 1) + APP_DATEIEN.reduce((s, f) => s + appJs[f].split(alt).length - 1, 0);
const ersetzeBuendel = (alt, neu) => { app = app.split(alt).join(neu); for (const f of APP_DATEIEN) appJs[f] = appJs[f].split(alt).join(neu); };
function ersetzeGenau(alt, neu, n, name) {
  const anz = zaehleBuendel(alt);
  if (n === "*" ? anz < 1 : anz !== n) { fehler.push(`${name}: ${anz} Fundstelle(n), erwartet ${n}`); return false; }
  ersetzeBuendel(alt, neu);
  return true;
}
// Wie ersetzeGenau, aber mit regulärem Ausdruck (global); neu ist eine Funktion des Treffers.
function ersetzeRe(re, neu, n, name) {
  const zaehl = (t) => (t.match(re) || []).length;
  const anz = zaehl(app) + APP_DATEIEN.reduce((s, f) => s + zaehl(appJs[f]), 0);
  if (n === "*" ? anz < 1 : anz !== n) { fehler.push(`${name}: ${anz} Fundstelle(n), erwartet ${n}`); return false; }
  app = app.replace(re, neu);
  for (const f of APP_DATEIEN) appJs[f] = appJs[f].replace(re, neu);
  return true;
}
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// 2a Sprache und Daten
// nur das Dokument selbst (ein zweites <html lang="de"> steht im Druck-Fenster des Boss-Cheat-Sheets, das bleibt deutsch,
// bis es in Phase 2 mit übersetzt wird)
if (!/^<!DOCTYPE html>\r?\n<html lang="de">/.test(app)) fehler.push("html lang: Dokumentanfang nicht gefunden");
app = app.replace(/^(<!DOCTYPE html>\r?\n<html lang=")de(">)/, "$1en$2");
// Datendateien: index.html lädt sie als <script src="data/<datei>?v=<Prüfwert>">, einige lädt erst der App-Code bei Bedarf
// (s.src='data/<datei>?v=<Prüfwert>' in js/app-02-core.js: Beschaffung, Inseln, Weltkarte). Beide Formen werden auf
// data-en/ umgebogen, und zwar mit dem Prüfwert der ENGLISCHEN Datei (sha256 wie gen-seo). Begründung: nginx liefert
// data/ und js/app-* mit ?v= ein Jahr als unveränderlich aus; für data-en/ und js-en/ fehlt diese Regel noch (Stand
// 02.12.2026: eine Stunde), soll aber vor Phase 3 dazukommen. Mit dem deutschen Prüfwert bliebe eine neue Übersetzung,
// die nur data-en/ ändert, dann ein Jahr lang unsichtbar. Der Prüfwert stammt aus der Datei, die i18n-apply in diesem
// Lauf geschrieben hat; gen-en ist der einzige Erzeuger von data-en/ und en*.html, beide passen deshalb immer zusammen.
// Jede Datendatei muss in genau einer der beiden Formen genau einmal vorkommen.
const DATA_EN_V = Object.fromEntries(datenDateien().map((f) => [f, pruefwert(fs.readFileSync(path.join(ROOT, "data-en", f), "utf8"))]));
const NACHGELADEN = [];
for (const f of datenDateien()) {
  const v = DATA_EN_V[f];
  const reTag = new RegExp(`<script src="data/${reEsc(f)}(?:\\?v=[0-9a-f]+)?"`, "g");
  const reNach = new RegExp(`(s\\.src=')data/${reEsc(f)}(?:\\?v=[0-9a-f]+)?'`, "g");
  const nTag = (app.match(reTag) || []).length + APP_DATEIEN.reduce((s, x) => s + (appJs[x].match(reTag) || []).length, 0);
  if (nTag) ersetzeRe(reTag, () => `<script src="data-en/${f}?v=${v}"`, 1, `Skript data/${f}`);
  else { NACHGELADEN.push(f); ersetzeRe(reNach, (_, a) => `${a}data-en/${f}?v=${v}'`, 1, `Skript oder Nachladen data/${f}`); }
}

// 2b Oberflächentexte
const UI = leseJson(path.join(I18N, "ui-en.json"), {});
// Maskiert en für den umgebenden JS-String. ${…}-Platzhalter bleiben im Template-String lebendig (sie müssen in de und en
// gleich sein, siehe Prüfung unten); nur Backslash und das Anführungszeichen selbst werden maskiert.
const jsMask = (s, q) => String(s).replace(/\\/g, "\\\\").split(q).join("\\" + q);
const platzh = (s) => (String(s).match(/\$\{[^}]*\}/g) || []).sort().join("|");
let uiAngewandt = 0, uiOffen = 0, uiVerwaist = 0;
for (const [id, e] of Object.entries(UI)) {
  if (id.startsWith("_")) continue;
  if (e.en == null || e.en === "") { uiOffen++; continue; }
  const vor = e.vor || "", nach = e.nach || "";
  const alt = vor + e.de + nach;
  if (platzh(e.de) !== platzh(e.en)) { fehler.push(`ui-en ${id}: Platzhalter \${…} in de und en verschieden`); continue; }
  const en = e.js ? jsMask(e.en, e.js) : e.en;
  const anz = zaehleBuendel(alt);
  const soll = e.n == null ? 1 : e.n;
  if (anz === 0) { uiVerwaist++; warnungen.push(`ui-en ${id}: keine Fundstelle für ${JSON.stringify(alt).slice(0, 90)}`); continue; }
  if (soll !== "*" && anz !== soll) { fehler.push(`ui-en ${id}: ${anz} Fundstellen, erwartet ${soll} (${JSON.stringify(alt).slice(0, 90)})`); continue; }
  ersetzeBuendel(alt, vor + en + nach);
  uiAngewandt++;
}

// 2c Code-Patches: Stellen, an denen der Code mit deutschem Text rechnet oder deutsch formatiert.
// [beschreibung, alt, neu, anzahl]. Jede Stelle wird exakt geprüft (Summe über index.html + js/app-*.js; seit dem
// Performance-Paket liegen alle in js/app-02-core.js, das Zahlenformat de-DE zusätzlich in js/app-06-motion-effekte.js).
// Ändert sich der Code dort, bricht gen-en ab.
const CODE_PATCHES = [
  ["Itemkarte: +0/+10-Schalter liest die übersetzte Notiz (ATK/DEF after Refinement)",
    "/(?:ATK|DEF) nach Refinement: \\+0 = (\\d+), \\+10 = (\\d+)/", "/(?:ATK|DEF) (?:nach|after) Refinement: \\+0 = (\\d+), \\+10 = (\\d+)/", 1],
  ["Itemkarte Rüstung: Höchststufe (+10) auch englisch (max level (+10))",
    "Höchststufe \\(\\+10\\): ", "(?:Höchststufe|max level) \\(\\+10\\): ", 1],
  ["Kartensuche: englische Herkunftswörter abschneiden wie die deutschen",
    "|Workshop|Territory|Gebiet)\\b.*/i", "|Workshop|Territory|Gebiet|Vendor|Faction|Exclusive|Area)\\b.*/i", 1],
  ["Zahlenformat en", 'toLocaleString("de")', 'toLocaleString("en")', "*"],
  ["Zahlenformat en-US", "toLocaleString('de-DE')", "toLocaleString('en-US')", "*"],
  ["Datumsformat en-US", "toLocaleDateString('de-DE'", "toLocaleDateString('en-US'", "*"],
  ["Ländernamen englisch", 'Intl.DisplayNames(["de"]', 'Intl.DisplayNames(["en"]', 1],
  // Beschaffungsfenster: ORTE.name ist der deutsche Ortsname (Feld name wird nie übersetzt), ORTE.en der englische
  // Spielname (711 von 713 Orten). Die englische Fassung zeigt en, ohne en den Namen wie bisher.
  ["Beschaffung: englischer Ortsname", "deT(o.name)", "deT(o.en||o.name)", 3],
  // Werte mit c:'nb', deren Text den Vorbehalt schon selbst nennt, bekommen kein zweites Kennzeichen (_dlcV, _dlcCell,
  // Boss-Kurzchips; stil.md: „nicht belegt“ -> „not confirmed“).
  ["Belegstatus nb: Vorbehalt im Text erkennen", "c==='nb'&&/nicht belegt/i.test(", "c==='nb'&&/nicht belegt|not confirmed/i.test(", 3],
  // Trefferzahl: im Deutschen "1 Treffer"/"5 Treffer", im Englischen braucht es Einzahl und Mehrzahl
  ["Trefferzahl Suche", "cnt.textContent=total+' Treffer'+(", "cnt.textContent=total+(total===1?' result':' results')+(", 1],
  ["Trefferzahl Waffen", "cnt.textContent=shown+' Treffer';", "cnt.textContent=shown+(shown===1?' result':' results');", 1],
  // Menü, Kacheln, Sprungtreffer zeigen unter deutschen Seitennamen den englischen Begriff (SECTIONS.en). In der englischen
  // Fassung ist der Seitenname selbst englisch, der Zusatz entfällt.
  ["Englischer Zusatz unter Seitennamen", "function _navEn(s){ return (s && s.en && _navKey(s.en)!==_navKey(s.name)) ? s.en : ''; }", "function _navEn(s){ return ''; }", 1],
  // Sprachlink: der Klick-Handler der deutschen App schickt .cd-en-link zu Google Translate. Hier zeigt er auf die
  // passende deutsche Seite und nimmt den aktuellen Bereich (#...) mit.
  ["Sprachlink-Handler",
    "a.addEventListener('click',()=>{ a.href='https://crimson--desert--wiki-com.translate.goog'+location.pathname+'?_x_tr_sl=de&_x_tr_tl=en&_x_tr_hl=en'+location.hash; });",
    "a.addEventListener('click',()=>{ a.href=(a.dataset.de||'/')+location.hash; });", 1],
];
for (const [name, alt, neu, n] of CODE_PATCHES) ersetzeGenau(alt, neu, n, "Code-Patch " + name);

// 2d Sprachlinks (Leiste und Handy-Menü)
const RAIL_EN = /<a class="rail-btn cd-en-link" id="railEn" href="[^"]*" rel="nofollow" lang="en" title="[^"]*"><span class="g" aria-hidden="true">EN<\/span><span>English<\/span><\/a>/;
const SB_EN = /<a class="sb-en cd-en-link" id="sbEn" href="[^"]*" rel="nofollow" lang="en"><span aria-hidden="true">EN<\/span> Read in English <small>\(auto-translated\)<\/small><\/a>/;
for (const [re, neu, name] of [
  [RAIL_EN, '<a class="rail-btn cd-en-link" id="railEn" href="__DE_ZIEL__" data-de="__DE_ZIEL__" hreflang="de" lang="de" title="Dieses Wiki auf Deutsch lesen"><span class="g" aria-hidden="true">DE</span><span>Deutsch</span></a>', "Sprachlink Leiste"],
  [SB_EN, '<a class="sb-en cd-en-link" id="sbEn" href="__DE_ZIEL__" data-de="__DE_ZIEL__" hreflang="de" lang="de"><span aria-hidden="true">DE</span> Auf Deutsch lesen <small>(Original)</small></a>', "Sprachlink Menü"],
]) {
  if (!re.test(app)) fehler.push(`${name}: Muster nicht gefunden`);
  else app = app.replace(re, () => neu);
}

// 2e Geänderte App-Dateien nach js-en/ (erst jetzt, nachdem Daten-Pfade, ui-en und Code-Patches drin sind; der Prüfwert
// muss den fertigen Inhalt abbilden, auch die data-en-Prüfwerte der Nachlade-Pfade). Verweise in der Seite:
// <script src="js/app-NN-….js?v=…"> -> <script src="js-en/app-NN-….js?v=<Prüfwert der englischen Datei>">.
const JS_EN = {}; // datei -> Inhalt
for (const f of APP_DATEIEN) {
  if (appJs[f] === APP_DE[f]) continue;
  JS_EN[f] = appJs[f];
  ersetzeRe(new RegExp(`src="js/${reEsc(f)}(?:\\?v=[0-9a-f]+)?"`, "g"), () => `src="js-en/${f}?v=${pruefwert(appJs[f])}"`, 1, `App-Datei js/${f}`);
}

// ── 3. Seiten ────────────────────────────────────────────────────────────────
const SLUGS = leseJson(path.join(I18N, "slugs.json"));
// Unterseiten liegen unter /en/: <base href="/"> lässt relative Pfade (data-en/, cd_assets/, vendor/, sw.js) wie im Root
// auflösen. Weil <base> aber auch "#..." auf "/" bezöge, biegt das Skript Hash-Links und history.*State("#...") auf die
// eigene Adresse zurück. Klicks erst auf window (nach allen Handlern der App) und nur, wenn niemand preventDefault rief.
const BASIS_SKRIPT = `<base href="/">
<script>(function(){var h=history,w=function(o){return function(s,t,u){if(typeof u==="string"&&u.charAt(0)==="#")u=location.pathname+location.search+u;return o.call(h,s,t,u);};};h.replaceState=w(h.replaceState);h.pushState=w(h.pushState);
window.addEventListener("click",function(e){if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a||(a.target&&a.target!=="_self"))return;var r=a.getAttribute("href");if(r&&r.charAt(0)==="#"){e.preventDefault();location.hash=r.slice(1);}});})();</script>`;

function seite(schluessel, s) {
  const istStart = schluessel === "";
  const url = istStart ? `${SITE}/en` : `${SITE}/en/${s.en}`;
  const deUrl = SITE + (s.de === "/" ? "/" : s.de);
  const n = s.zaehle ? zaehle(s.zaehle) : null;
  const t = (x) => String(x || "").replace(/\{n\}/g, n);
  const title = t(s.title), desc = t(s.desc), h1 = t(s.h1 || s.title);
  if (!title || !desc) throw new Error(`slugs.json "${schluessel}": title/desc fehlen`);
  let a = app;
  const ers = (re, neu, name) => { if (!re.test(a)) fehler.push(`Seite ${s.en || "start"}: ${name} nicht gefunden`); else a = a.replace(re, () => neu); };
  const meta = (attr, key, wert) => ers(new RegExp(`<meta ${attr}="${key}" content="[^"]*">`), `<meta ${attr}="${key}" content="${esc(wert)}">`, key);
  ers(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`, "title");
  meta("name", "description", desc);
  ers(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">\n<link rel="alternate" hreflang="de" href="${deUrl}">\n<link rel="alternate" hreflang="en" href="${url}">\n<link rel="alternate" hreflang="x-default" href="${deUrl}">`
    + (NOINDEX ? '\n<meta name="robots" content="noindex">' : ""), "canonical");
  meta("property", "og:title", title);
  meta("property", "og:description", desc);
  meta("property", "og:url", url);
  ers(/<meta property="og:locale" content="[^"]*">/, '<meta property="og:locale" content="en_US">\n<meta property="og:locale:alternate" content="de_DE">', "og:locale");
  if (!istStart) meta("property", "og:type", "article");
  meta("name", "twitter:title", title);
  meta("name", "twitter:description", desc);
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebSite", name: "Crimson Desert Wiki & Guide", inLanguage: "en", url: `${SITE}/en` },
    { "@type": "WebPage", name: title, description: desc, inLanguage: "en", url },
    { "@type": "VideoGame", name: "Crimson Desert", datePublished: "2026-03-19", publisher: { "@type": "Organization", name: "Pearl Abyss" },
      developer: { "@type": "Organization", name: "Pearl Abyss" }, gamePlatform: ["PC", "macOS", "PlayStation 5", "Xbox Series X|S"], playMode: "SinglePlayer" },
  ] };
  ers(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">\n${JSON.stringify(ld)}\n</script>`, "JSON-LD");
  ers(/<h1 class="vh">[\s\S]*?<\/h1>/, `<h1 class="vh">${esc(h1)}</h1>`, "h1");
  const kopf = (istStart ? "" : BASIS_SKRIPT + "\n") + (s.ziel ? `<script>if(!location.hash)history.replaceState(null,"","#${s.ziel}");</script>\n` : "");
  // Direkt hinter <meta charset>, damit die Zeichensatzangabe in den ersten 1024 Byte bleibt; <base> steht trotzdem vor
  // jedem relativen Pfad.
  if (kopf) ers(/<meta charset="UTF-8">\r?\n/, `<meta charset="UTF-8">\n${kopf}`, "meta charset");
  a = a.split("__DE_ZIEL__").join(s.de);
  return a;
}

// Inline-Skripte kompilieren (ohne JSON-LD und ohne Skripte mit src)
function pruefeSkripte(html, name) {
  let i = 0, nr = 0;
  for (const m of html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
    nr++;
    const attr = m[1] || "";
    if (/\bsrc=|application\/ld\+json/.test(attr)) continue;
    try { new vm.Script(m[2], { filename: `${name}#skript${nr}` }); i++; }
    catch (err) { fehler.push(`${name}: Inline-Skript ${nr} kompiliert nicht: ${err.message}`); }
  }
  return i;
}

// Die App-Dateien, die die englische Seite lädt (js-en/ für geänderte, js/ für unveränderte), werden genauso geprüft:
// keine Ladepfade nach data/ übrig, js-en/-Dateien müssen kompilieren. vm.Script versteht kein import/export; ein
// geändertes Modul (js/app-03-sync.js, bisher ohne Oberflächentexte und deshalb unverändert) gilt deshalb als Fehler,
// bis gen-en dafür eine Modulprüfung bekommt.
for (const f of APP_DATEIEN) {
  const text = JS_EN[f] ?? APP_DE[f];
  for (const m of text.matchAll(/['"`]data\/(d\d\d-[^'"`]*)['"`]/g)) fehler.push(`${JS_EN[f] ? "js-en" : "js"}/${f}: Code lädt noch data/${m[1]}`);
  if (!JS_EN[f]) continue;
  if (/^\s*(?:import|export)\s/m.test(text)) { fehler.push(`js-en/${f}: Modul geändert, Kompilierprüfung fehlt (gen-en erweitern)`); continue; }
  try { new vm.Script(text, { filename: `js-en/${f}` }); } catch (err) { fehler.push(`js-en/${f}: kompiliert nicht: ${err.message}`); }
}

const ausgaben = [];
for (const [k, s] of Object.entries(SLUGS)) {
  if (k.startsWith("_") || !s.aktiv) continue;
  const datei = k === "" ? "en.html" : `en/${s.en}.html`;
  const html = seite(k, s);
  if (/<script src="data\/d\d\d/.test(html)) fehler.push(`${datei}: verweist noch auf data/`);
  // Ladepfade in Skripten ('data/d14-…' als Zeichenkette); Kommentare dürfen data/ weiter nennen
  for (const m of html.matchAll(/['"`]data\/(d\d\d-[^'"`]*)['"`]/g)) fehler.push(`${datei}: Code lädt noch data/${m[1]}`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const ohneSkript = html.replace(/<script[\s\S]*?<\/script>/g, "");
  const idsHtml = [...ohneSkript.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const doppelt = [...new Set(idsHtml.filter((x, i) => idsHtml.indexOf(x) !== i))];
  const doppeltDe = (() => { const o = INDEX.replace(/<script[\s\S]*?<\/script>/g, ""); const d = [...o.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]); return new Set(d.filter((x, i) => d.indexOf(x) !== i)); })();
  const neuDoppelt = doppelt.filter((x) => !doppeltDe.has(x));
  if (neuDoppelt.length) fehler.push(`${datei}: neue doppelte ids ${neuDoppelt.slice(0, 5).join(", ")}`);
  pruefeSkripte(html, datei);
  ausgaben.push([datei, html]);
  void ids;
}

// ── Schreiben ────────────────────────────────────────────────────────────────
if (fehler.length) {
  console.error("gen-en: FEHLER\n  " + fehler.join("\n  "));
  process.exit(1);
}
fs.mkdirSync(path.join(ROOT, "en"), { recursive: true });
const soll = new Set();
// Zeilenenden wie die Quelle: am PC steht index.html mit CRLF im Arbeitsbaum, auf dem Pi mit LF (Repo: LF).
const CRLF = INDEX.includes("\r\n");
for (let [datei, html] of ausgaben) {
  html = CRLF ? html.replace(/\r?\n/g, "\r\n") : html.replace(/\r\n/g, "\n");
  soll.add(datei);
  const ziel = path.join(ROOT, datei);
  if (fs.existsSync(ziel) && fs.readFileSync(ziel, "utf8") === html) { console.log(`  unverändert: ${datei}`); continue; }
  fs.writeFileSync(ziel, html, "utf8");
  console.log(`  geschrieben: ${datei.padEnd(20)} ${(html.length / 1024).toFixed(1)} KB`);
}
// js-en/: gehört gen-en allein. Geänderte App-Dateien schreiben (Zeilenenden wie die deutsche Quelle), übrige entfernen.
fs.mkdirSync(path.join(ROOT, "js-en"), { recursive: true });
for (const [f, text] of Object.entries(JS_EN)) {
  const ziel = path.join(ROOT, "js-en", f);
  if (fs.existsSync(ziel) && fs.readFileSync(ziel, "utf8") === text) { console.log(`  unverändert: js-en/${f}`); continue; }
  fs.writeFileSync(ziel, text, "utf8");
  console.log(`  geschrieben: js-en/${f.padEnd(14)} ${(text.length / 1024).toFixed(1)} KB`);
}
for (const f of fs.readdirSync(path.join(ROOT, "js-en"))) if (!JS_EN[f]) { fs.unlinkSync(path.join(ROOT, "js-en", f)); console.log(`  entfernt: js-en/${f}`); }
// Nicht mehr aktive Unterseiten entfernen (nur in en/, das gen-en allein gehört)
for (const f of fs.readdirSync(path.join(ROOT, "en"))) if (f.endsWith(".html") && !soll.has(`en/${f}`)) { fs.unlinkSync(path.join(ROOT, "en", f)); console.log(`  entfernt: en/${f}`); }

for (const w of warnungen) console.log("  warn " + w);
console.log(`\ngen-en: ${ausgaben.length} Seite(n); data-en: ${apply.eintraege} Übersetzungen an ${apply.ersetzt} Fundstellen (${apply.veraltet} veraltet); `
  + `ui-en: ${uiAngewandt} angewandt, ${uiOffen} ohne en, ${uiVerwaist} ohne Fundstelle; ${CODE_PATCHES.length} Code-Patches; js-en: ${Object.keys(JS_EN).join(", ") || "keine"}; nachgeladen: ${NACHGELADEN.length}; noindex ${NOINDEX ? "an" : "aus"}`);
if (STRENG && uiVerwaist) process.exit(1);
void parseDaten;
