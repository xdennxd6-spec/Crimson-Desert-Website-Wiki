// i18n-check.mjs: prüft Übersetzungspakete (seit 03.11.2026). Exit 1 bei Fehlern.
//
// Aufruf:  node scripts/i18n-check.mjs <paket>    z. B. 024-waffen (auch mit .json oder Pfad); fehlendes en = Fehler
//          node scripts/i18n-check.mjs --alle     alle Pakete; Pakete ganz ohne Übersetzung gelten als "offen" und
//                                                 werden übersprungen, angefangene werden voll geprüft
//          zusätzlich --ohne-status               STATUS.json nicht anfassen
//
// Prüfungen je Eintrag
//   id/hash   Fundstelle existiert in data/ und trägt genau diesen deutschen Text (Hash = sha1(de), 12 Zeichen)
//   en        nicht leer
//   zahlen    dieselben Zahlen wie de (Tausenderpunkt/-komma und Dezimalkomma werden angeglichen)
//   tags      dieselben HTML-Tags und Platzhalter (${...}, {{...}}, %s)
//   glossar   steht ein Begriff aus i18n/glossar.json in de, muss der englische Wert in en stehen (Groß-/Klein egal;
//             längere Begriffe zuerst, Werte mit ?-Präfix werden nicht erzwungen)
//   laenge    en/de zwischen 0,5 und 2,0 (erst ab 12 Zeichen de, darunter sind Wortlängen zu zufällig)
//   rest      keine deutschen Restwörter (Liste häufiger Wörter); Umlaute in en nur als Warnung (Eigennamen). Nicht
//             gezählt: Zitate direkt nach German/DE, die wörtlich im deutschen Text stehen (deutscher Spielname als
//             Wortlaut), und Wörter in Mischschreibung (BiS)
//   laenge    Ausnahme: Kapitelnamen "Deutsch (English)" werden genau der Klammerinhalt (nur CHAPTERS[…].title)
// Zwei Arten von Befunden:
//   offen   en fehlt, oder der deutsche Text an einer Fundstelle hat sich geändert (dann zuerst i18n-extract). Mit einem
//           Paketnamen sind das Fehler (das Paket soll fertig sein), mit --alle nur Zählung: das Paket bleibt "offen",
//           seine übrigen Übersetzungen bleiben in Gebrauch.
//   fehler  Qualitätsfehler einer vorhandenen Übersetzung (Zahlen, Tags, Glossar, Länge, Restwörter, Hash). Exit 1.
//           Der Eintrag wird in STATUS.json unter "gesperrt" vermerkt; i18n-apply lässt nur ihn deutsch, nicht das Paket.
// Danach setzt der Lauf in i18n/STATUS.json je Paket "fertig" (alles übersetzt, keine Befunde), "fehler" oder "offen".

import fs from "fs";
import path from "path";
import { ROOT, I18N, PAKETE, sha12, leseJson, schreibeJson, datenDateien, dateiKurz, zeichenketten, allePakete, zahlen, htmlTags, platzhalter } from "./i18n-lib.mjs";

const args = process.argv.slice(2);
const ALLE = args.includes("--alle");
const OHNE_STATUS = args.includes("--ohne-status");
const ziel = args.find((a) => !a.startsWith("--"));
if (!ALLE && !ziel) { console.error("Aufruf: node scripts/i18n-check.mjs <paket> | --alle"); process.exit(2); }

// Aktueller Datenstand: id -> de
const AKTUELL = new Map();
for (const f of datenDateien()) for (const s of zeichenketten(fs.readFileSync(path.join(ROOT, "data", f), "utf8"), dateiKurz(f))) AKTUELL.set(s.id, s.de);

const GLOSSAR = Object.entries(leseJson(path.join(I18N, "glossar.json"), {}))
  .filter(([k, v]) => !k.startsWith("_") && typeof v === "string" && v && !v.startsWith("?"))
  .sort((a, b) => b[0].length - a[0].length);
const glossarEn = GLOSSAR.map(([, v]) => v);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Wortgrenze, die auch Umlaute als Buchstaben kennt
const B = "(?<![A-Za-zÄÖÜäöüß])", E = "(?![A-Za-zÄÖÜäöüß])";
const GLOSSAR_RE = GLOSSAR.map(([de, en]) => [new RegExp(B + esc(de) + E), de, en]);

// Deutsche Restwörter: eindeutig deutsch, nicht zugleich englisch (kein die/den/also/will/hat)
const REST = new Set(`und oder nicht mit von vom zum zur ist sind wird werden wurde wurden auf für bei beim nach aus über unter durch
gegen ohne auch nur noch schon sehr kein keine keinen einer eine einen einem eines der das dem dass wenn weil als wie hier dort sich
sein seine ihr ihre kann können muss müssen soll sollte bis seit laut siehe kap kapitel stufe stufen belohnung fundort händler
händlerin quelle notiz waffe waffen schwert schild schilde bogen rüstung gegner truhe kiste höhle dorf stadt burg brücke turm insel
festung lager ruine ruinen schatz belegt unbelegt bestätigt geprüft verfeinerung schmied zutaten rezept heilt schaden angriff
verteidigung wert werte erhält besiegen besiegt kaufen nördlich südlich östlich westlich norden süden osten westen nahe neben
hinter oben unten links rechts zwischen danach dann zuerst immer jeder jede alle mehr weniger erst zweite dritte letzte neue neu
teil teile oben eisenerz kupfererz bauplan questreihe startwaffe startausrüstung missionsbelohnung nachbau erfasst`.split(/\s+/).filter(Boolean));

// Eigennamen, die wie ein Restwort aussehen (siehe pruefeEintrag). Nur mit Beleg aufnehmen, dass es ein Name ist, und nur
// im Kontext, der ihn in der Übersetzung als Namen ausweist; sonst käme ein unübersetztes „im Norden“ durch (Gegenprüfung
// 02.12.2026). re: Treffer in en, Gruppe 1 bleibt stehen, der Name selbst zählt nicht als Restwort. anfang: Name am
// Textanfang („Norden: …“), nur wenn auch der deutsche Text so beginnt.
const NAMEN_WIE_RESTWORT = [
  // Händler Norden, Provisioner's Shop in Kharonso (questlog, d02 DYES Silver Grey Dye): "Vendor Norden",
  // "Vendors: Alden (8 Copper), Berto (8 Copper), Norden (8 Copper)", "Sold by Norden"
  { name: "Norden", re: /(\b[Vv]endors?:?\s+(?:[A-Z][A-Za-z']+ \([^()]*\),\s+)*|\bSold by )Norden\b/g, anfang: true },
 // Derselbe Händler in der alphabetischen Namensliste der heiratbaren Personen (d13 ROM_NPCS, 24.12.2026)
 { name: "Norden", re: /(\bNita, )Norden\b(?=, Aldwin\b)/g, anfang: false },
];

// Zitat direkt nach "German"/"DE" (höchstens 25 Zeichen dazwischen, ohne Satzende), in " " „ “ “ ” ' ' ‚ ‘
const DE_ZITAT = /\b(?:German|DE)\b[^"„“'‚.;:<>]{0,25}?(?:"([^"]*)"|„([^“”"]*)[“”"]|“([^”]*)”|'([^']*)'|‚([^‘’']*)[‘’'])/g;

function pruefeEintrag(e, fehler, warn, offen) {
  const F = (t) => fehler.push(`${e.id}: ${t}`);
  const O = (t) => offen.push(`${e.id}: ${t}`);
  if (!e.id || !e.de || !e.hash || !e.art) { F("Pflichtfeld fehlt (id/de/hash/art)"); return; }
  if (sha12(e.de) !== e.hash) F(`Hash passt nicht zu de (${e.hash} != ${sha12(e.de)})`);
  for (const id of [e.id, ...(e.dub || [])]) {
    if (!AKTUELL.has(id)) O(`Fundstelle ${id} gibt es in data/ nicht mehr (i18n-extract laufen lassen)`);
    else if (AKTUELL.get(id) !== e.de) O(`deutscher Text an ${id} hat sich geändert (i18n-extract laufen lassen)`);
  }
  const en = e.en;
  if (en == null || String(en).trim() === "") { O("en leer"); return; }
  const zd = zahlen(e.de).join(" "), ze = zahlen(en).join(" ");
  if (zd !== ze) F(`Zahlen weichen ab: de [${zd}] en [${ze}]`);
  if (htmlTags(e.de).join() !== htmlTags(en).join()) F(`HTML-Tags weichen ab: de [${htmlTags(e.de)}] en [${htmlTags(en)}]`);
  if (platzhalter(e.de).join() !== platzhalter(en).join()) F(`Platzhalter weichen ab: de [${platzhalter(e.de)}] en [${platzhalter(en)}]`);
  // Glossar: längere Begriffe zuerst, Treffer maskieren
  let rest = e.de;
  // Vergleichstext für die Längenprüfung: de mit den englischen Glossarwerten an Stelle der deutschen Begriffe
  // (02.12.2026). Ein offizieller englischer Name, der viel kürzer ist („Kraftfaust-Kräuterpastille x1“ -> „Palmar Pill
  // x1“), ist keine Kürzung der Übersetzung.
  let deLaenge = e.de;
  const enKlein = en.toLowerCase();
  for (const [re, de, wert] of GLOSSAR_RE) {
    if (!re.test(rest)) continue;
    rest = rest.replace(new RegExp(re.source, "g"), " ".repeat(de.length));
    deLaenge = deLaenge.replace(new RegExp(re.source, "g"), () => wert);
    if (!enKlein.includes(wert.toLowerCase())) F(`Glossar: „${de}“ verlangt „${wert}“`);
  }
  // Ausnahme (08.11.2026): Kapitelnamen "Deutscher Titel (English Title)" werden zu "English Title", das ist kürzer als
  // die Hälfte. Nur für CHAPTERS[…].title, sonst könnte ein ganzer Satz vor einer Klammer wegfallen (Gegenprüfung).
  const klammer = /^(.+?)\s*\(([^()]+)\)$/.exec(e.de.trim());
  const nurKlammer = klammer && en.trim() === klammer[2].trim() && [e.id, ...(e.dub || [])].every((id) => /:CHAPTERS\[[^\]]*\]\.title$/.test(id));
  if (e.de.length >= 12 && !nurKlammer) {
    const q = en.length / deLaenge.length;
    if (q < 0.5 || q > 2.0) F(`Länge en/de = ${q.toFixed(2)} (erlaubt 0,5 bis 2,0)`);
  }
  // Restwörter: Glossar-Werte (Namen) vorher entfernen
  let pruef = en;
  // Ausnahme (02.12.2026): NPC-Namen, die zugleich ein deutsches Restwort sind (Händler „Norden“ in Kharonso, questlog).
  // Steht vor dem Entfernen der Glossarwerte, sonst fehlt der Kontext („Vendor“, „Copper“ sind Glossarwerte).
  // Nur im Händlerkontext (Liste NAMEN_WIE_RESTWORT) und nur, wenn der Name auch im deutschen Text steht. Ins Glossar passt
  // er nicht: dort müsste jedes deutsche „Norden“ (Himmelsrichtung) als „Norden“ übersetzt werden.
  for (const n of NAMEN_WIE_RESTWORT) {
    if (!e.de.includes(n.name)) continue;
    pruef = pruef.replace(n.re, "$1 ");
    if (n.anfang && e.de.startsWith(n.name + ":") && pruef.startsWith(n.name + ":")) pruef = " " + pruef.slice(n.name.length);
  }
  for (const v of glossarEn) pruef = pruef.split(v).join(" ");
  pruef = pruef.replace(/<[^>]+>/g, " ");
  // Ausnahmen (08.11.2026): ausdrücklich als deutsch markierte Zitate (German "Aus der Asche", DE 'Morgen in der neuen
  // Heimstatt', German quest name is „…“) bleiben Wortlaut (stil.md Regel 2); Wörter in Mischschreibung (BiS) sind Kürzel.
  // Nur Zitate, die wörtlich auch im deutschen Text stehen (Gegenprüfung 08.11.2026: sonst ließe "DE '…'" beliebig viel
  // Deutsch durch).
  pruef = pruef.replace(DE_ZITAT, (m, ...g) => { const q = g.slice(0, 5).find((x) => x != null) || ""; return q.length >= 3 && e.de.includes(q) ? " " : m; });
  const w = (pruef.match(/[A-Za-zÄÖÜäöüß]+/g) || []).filter((x) => !/[a-zäöüß][A-ZÄÖÜ]/.test(x)).map((x) => x.toLowerCase());
  const treffer = [...new Set(w.filter((x) => REST.has(x)))];
  if (treffer.length) F(`deutsche Restwörter: ${treffer.join(", ")}`);
  const uml = [...new Set(pruef.match(/[A-Za-z]*[äöüÄÖÜß][A-Za-zäöüß]*/g) || [])];
  if (uml.length) warn.push(`${e.id}: Umlaut in en (Eigenname?): ${uml.join(", ")}`);
}

const pakete = allePakete();
const auswahl = ALLE ? pakete : pakete.filter((p) => p.name === path.basename(ziel).replace(/\.json$/, ""));
if (!auswahl.length) { console.error(`Paket nicht gefunden: ${ziel}`); process.exit(2); }

const STATUS_DATEI = path.join(I18N, "STATUS.json");
const status = leseJson(STATUS_DATEI, { pakete: {}, details: {} });
let nFehler = 0, nWarn = 0, nGeprueft = 0, nOffen = 0, nOffenPunkte = 0;
for (const p of auswahl) {
  const uebersetzt = p.eintraege.filter((e) => e.en != null && String(e.en).trim() !== "").length;
  if (ALLE && uebersetzt === 0) { nOffen++; if (status.pakete[p.name] !== "offen") status.pakete[p.name] = "offen"; continue; }
  nGeprueft++;
  const fehler = [], warn = [], offen = [], gesperrt = [];
  // Paketregeln
  const arten = new Set(p.eintraege.map((e) => e.art));
  if (arten.size > 1) fehler.push(`${p.name}: kurz und lang gemischt`);
  if (p.eintraege.length > (p.art === "lang" ? 15 : 60)) fehler.push(`${p.name}: ${p.eintraege.length} Einträge, erlaubt ${p.art === "lang" ? 15 : 60}`);
  for (const e of p.eintraege) {
    const vorher = fehler.length;
    pruefeEintrag(e, fehler, warn, offen);
    if (fehler.length > vorher) gesperrt.push(e.hash);
  }
  // Mit Paketnamen soll das Paket fertig sein: offene Punkte zählen als Fehler
  if (!ALLE) { fehler.push(...offen); }
  const st = fehler.length ? "fehler" : offen.length ? "offen" : "fertig";
  status.pakete[p.name] = st;
  status.gesperrt = status.gesperrt || {};
  if (gesperrt.length) status.gesperrt[p.name] = gesperrt; else delete status.gesperrt[p.name];
  if (status.details && status.details[p.name]) status.details[p.name].uebersetzt = uebersetzt;
  nFehler += fehler.length; nWarn += warn.length; nOffenPunkte += ALLE ? offen.length : 0;
  console.log(`${p.name}: ${st} (${uebersetzt}/${p.eintraege.length} übersetzt, ${fehler.length} Fehler, ${ALLE ? offen.length : 0} offen, ${warn.length} Warnungen)`);
  for (const f of fehler) console.log("  FEHLER " + f);
  if (ALLE) for (const o of offen) console.log("  offen  " + o);
  for (const w of warn) console.log("  warn   " + w);
}
// Bereichssummen nachziehen
if (status.bereiche && status.details) {
  for (const b of Object.values(status.bereiche)) { b.fertig = 0; b.uebersetzt = 0; }
  for (const [n, d] of Object.entries(status.details)) {
    const b = status.bereiche[d.bereich];
    if (!b) continue;
    b.uebersetzt += d.uebersetzt || 0;
    if (status.pakete[n] === "fertig") b.fertig++;
  }
  if (status.gesamt) status.gesamt.uebersetzt = Object.values(status.details).reduce((a, d) => a + (d.uebersetzt || 0), 0);
}
if (!OHNE_STATUS) { status.stand = new Date().toISOString(); schreibeJson(STATUS_DATEI, status); }
console.log(`\ni18n-check: ${nGeprueft} Paket(e) geprüft, ${nOffen} unberührt offen, ${nFehler} Fehler, ${nOffenPunkte} offene Punkte, ${nWarn} Warnungen`);
process.exit(nFehler ? 1 : 0);
