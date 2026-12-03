// i18n-ui-rest.mjs: Schätzung der noch nicht übersetzten Oberflächentexte in index.html (seit 03.11.2026, Phase 2).
//
// Aufruf:  node scripts/i18n-ui-rest.mjs              Zusammenfassung je Bereich
//          node scripts/i18n-ui-rest.mjs --liste      zusätzlich alle Kandidaten mit Zeilennummer
//          node scripts/i18n-ui-rest.mjs --json <datei>  Kandidaten als JSON schreiben
//
// Sucht Textknoten (>…<), Attribute (title, aria-label, placeholder, alt) und JS-Zeichenketten ('…', "…", `…`-Teile)
// mit deutschem Anschein (Umlaut oder häufiges deutsches Wort, siehe i18n-lib). Kommentare und CSS werden vorher
// entfernt. Als erledigt gilt ein Kandidat, wenn sein Text einem "de" aus i18n/ui-en.json entspricht oder darin steht.
// Das ist eine Schätzung für die Planung, keine Prüfung: Texte, mit denen der Code rechnet, tauchen hier ebenfalls auf und
// dürfen NICHT über ui-en übersetzt werden (siehe Kopf von gen-en.mjs).

import fs from "fs";
import path from "path";
import { ROOT, I18N, leseJson, istDeutsch } from "./i18n-lib.mjs";

const LISTE = process.argv.includes("--liste");
const jI = process.argv.indexOf("--json");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const UI = Object.entries(leseJson(path.join(I18N, "ui-en.json"), {})).filter(([k]) => !k.startsWith("_")).map(([, e]) => e.de);

// Kommentare und CSS durch Leerzeichen gleicher Länge ersetzen (Zeilennummern bleiben gültig)
const blank = (s) => s.replace(/[^\n]/g, " ");
let src = html
  .replace(/<!--[\s\S]*?-->/g, blank)
  .replace(/<style[\s\S]*?<\/style>/g, blank)
  .replace(/\/\*[\s\S]*?\*\//g, blank)
  .replace(/(^|[\s;{}(,])\/\/[^\n]*/g, (m, a) => a + blank(m.slice(a.length)));

// Bereich je Zeile: letzte <section id="sec-…"> davor bzw. die JS-Region (// ===== XYZ =====) als grober Anhalt
const zeilen = html.split("\n");
const bereichVon = [];
let akt = "kopf";
zeilen.forEach((z, i) => {
  const s = /<section class="sec[^"]*" id="sec-([a-z0-9-]+)"/.exec(z);
  const j = /^\s*(?:\/\/|\/\*)\s*=+\s*([A-ZÄÖÜ0-9][A-Za-zÄÖÜäöü0-9 /&.-]{2,40}?)\s*=+/.exec(z);
  if (s) akt = "sec-" + s[1]; else if (j) akt = "js:" + j[1].trim().toLowerCase();
  bereichVon[i] = akt;
});
const zeileVon = (pos) => html.slice(0, pos).split("\n").length;

const kand = new Map();
const add = (t, pos, art) => {
  t = t.replace(/\s+/g, " ").trim();
  if (t.length < 2 || !/[A-Za-zÄÖÜäöü]/.test(t) || !istDeutsch(t)) return;
  if (/^[\w$.]+\(|=>|function\s*\(|\bconst\b|\breturn\b/.test(t)) return; // Code-Fragmente
  const erledigt = UI.some((d) => d === t || d.includes(t) || t.includes(d) && d.length > 8);
  const z = zeileVon(pos);
  const k = t;
  if (!kand.has(k)) kand.set(k, { t, art, zeile: z, bereich: bereichVon[z - 1], n: 0, erledigt });
  kand.get(k).n++;
};
for (const m of src.matchAll(/>([^<>{}]{2,400})</g)) add(m[1], m.index, "text");
for (const m of src.matchAll(/\b(?:title|aria-label|placeholder|alt)="([^"]{2,300})"/g)) add(m[1], m.index, "attr");
for (const m of src.matchAll(/'((?:[^'\\\n]|\\.){2,300})'|"((?:[^"\\\n]|\\.){2,300})"/g)) {
  const t = (m[1] ?? m[2]).replace(/<[^>]+>/g, " ");
  add(t, m.index, "js");
}
const alle = [...kand.values()];
const offen = alle.filter((x) => !x.erledigt);
const proBereich = {};
for (const x of offen) { const b = (proBereich[x.bereich] = proBereich[x.bereich] || { texte: 0, zeichen: 0 }); b.texte++; b.zeichen += x.t.length; }
console.log(`i18n-ui-rest: ${alle.length} deutsche Kandidaten in index.html, ${alle.length - offen.length} durch ui-en abgedeckt, ${offen.length} offen `
  + `(${offen.reduce((a, x) => a + x.t.length, 0)} Zeichen). Schätzung, siehe Kopf.`);
for (const [b, v] of Object.entries(proBereich).sort((a, b) => b[1].texte - a[1].texte)) console.log(`  ${b.padEnd(34)} ${String(v.texte).padStart(5)} Texte ${String(v.zeichen).padStart(7)} Zeichen`);
if (LISTE) for (const x of offen) console.log(`L${x.zeile}\t${x.art}\t${x.bereich}\t${x.t.slice(0, 140)}`);
if (jI > 0) fs.writeFileSync(process.argv[jI + 1], JSON.stringify(offen, null, 1));
