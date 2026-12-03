// i18n-ui-extract.mjs: deutsche Oberflächentexte im Code -> UI-Pakete i18n/ui-pakete/ (seit 03.12.2026, Phase 3).
//
// Aufruf:  node scripts/i18n-ui-extract.mjs                 Einheiten suchen, Pakete anlegen bzw. nachpflegen
//          node scripts/i18n-ui-extract.mjs --trocken        nur berichten
//          node scripts/i18n-ui-extract.mjs --fill <a.json>  Übersetzungen eintragen ({hash: en, …}, ein Objekt)
//          node scripts/i18n-ui-extract.mjs --check          alle Übersetzungen prüfen (Exit 1 bei Fehlern; fehlerhafte
//                                                            Einheiten stehen in STATUS.json unter ui_gesperrt und bleiben deutsch)
//          node scripts/i18n-ui-extract.mjs --offen <datei>  offene Einheiten als Arbeitsliste (JSON) schreiben
//
// Ergänzt i18n-extract (Datenkonstanten) um die Texte, die als Code im Bündel stehen (index.html, js/app-*.js, Renderer
// in CODE_DATEN). Was eine Einheit ist und wie gen-en sie anwendet: Kopf von scripts/i18n-ui-lib.mjs.
// Gesucht wird im Zustand nach ui-en.json (Handeinträge) und CODE_PATCHES, genau wie gen-en ihn vor den UI-Paketen hat.
// Nicht aufgenommen: Literale, die irgendwo im Bündel verglichen, als Schlüssel oder als Argument von Such-/DOM-Funktionen
// benutzt werden (der Code rechnet damit; Anzeige dann per Code-Patch), sowie code-artige Werte (Klassen, Schlüssel, Pfade).
//
// Pflege wie bei den Datenpaketen: Einheiten werden über den Hash ihres Ankers (vor+roh+nach) erkannt. Ändert sich der Code,
// fällt die alte Einheit weg (Übersetzung wandert nach i18n/ui-archiv.json und wird bei gleichem Anker wieder genutzt) und
// die neue kommt offen in ein neues Paket. n (Fundstellen) wird bei jedem Lauf neu gezählt; gen-en verlangt genau n.

import fs from "fs";
import path from "path";
import vm from "vm";
import { ROOT, I18N, leseJson, schreibeJson, sha12 } from "./i18n-lib.mjs";
import { applyEn } from "./i18n-apply.mjs";
import { CODE_DATEN, CODE_ROOT, UI_PAKETE, wendeHandUiAn, wendeCodePatchesAn, findeEinheiten, allePaketeUi, pruefeUi, leseGlossar } from "./i18n-ui-lib.mjs";

const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const TROCKEN = process.argv.includes("--trocken");
const MAX = 80;
const ARCHIV = path.join(I18N, "ui-archiv.json");
const STATUS_DATEI = path.join(I18N, "STATUS.json");

// ── --fill ───────────────────────────────────────────────────────────────────
if (arg("--fill")) {
  const antw = JSON.parse(fs.readFileSync(arg("--fill"), "utf8"));
  let n = 0, unbekannt = 0;
  const gesehen = new Set();
  for (const p of allePaketeUi()) {
    let geaendert = false;
    for (const e of p.eintraege) if (Object.prototype.hasOwnProperty.call(antw, e.hash)) { e.en = antw[e.hash]; gesehen.add(e.hash); geaendert = true; n++; }
    if (geaendert) schreibeJson(path.join(UI_PAKETE, p.datei), { paket: p.paket, eintraege: p.eintraege });
  }
  for (const h of Object.keys(antw)) if (!gesehen.has(h)) unbekannt++;
  console.log(`ui-fill: ${n} Übersetzung(en) eingetragen, ${unbekannt} unbekannte Hashes`);
  process.exit(unbekannt ? 1 : 0);
}

// ── --check ──────────────────────────────────────────────────────────────────
if (process.argv.includes("--check")) {
  const gl = leseGlossar();
  const gesperrt = [], fehler = [];
  let offen = 0, ok = 0;
  for (const p of allePaketeUi()) for (const e of p.eintraege) {
    if (e.en == null || e.en === "") { offen++; continue; }
    const f = pruefeUi(e, gl);
    if (f.length) { gesperrt.push(e.hash); fehler.push(`${p.name} ${e.hash}: ${f.join("; ")} | ${e.de.slice(0, 70)}`); } else ok++;
  }
  const st = leseJson(STATUS_DATEI, {});
  st.ui_gesperrt = gesperrt;
  schreibeJson(STATUS_DATEI, st);
  for (const f of fehler) console.log("  " + f);
  console.log(`ui-check: ${ok} in Ordnung, ${gesperrt.length} gesperrt, ${offen} offen`);
  process.exit(gesperrt.length ? 1 : 0);
}

// ── Bündel wie gen-en vor den UI-Paketen ─────────────────────────────────────
applyEn({ leise: true });
const LF = (t) => t.replace(/\r\n/g, "\n");
const B = { "index.html": LF(fs.readFileSync(path.join(ROOT, "index.html"), "utf8")) };
for (const f of fs.readdirSync(path.join(ROOT, "js")).filter((f) => /^app-[A-Za-z0-9_-]+\.js$/.test(f)).sort()) B["js/" + f] = LF(fs.readFileSync(path.join(ROOT, "js", f), "utf8"));
for (const f of CODE_ROOT) B[f] = LF(fs.readFileSync(path.join(ROOT, f), "utf8"));
for (const f of CODE_DATEN) B["data-en/" + f] = LF(fs.readFileSync(path.join(ROOT, "data-en", f), "utf8"));
const hand = wendeHandUiAn(B, leseJson(path.join(I18N, "ui-en.json"), {}));
const cp = wendeCodePatchesAn(B);
if (hand.fehler.length || cp.length) { console.error("Bündel fehlerhaft (erst gen-en grün machen):\n  " + [...hand.fehler, ...cp].join("\n  ")); process.exit(1); }

const { einheiten, ausgeschlossen } = findeEinheiten(B);

// Begriffe je Einheit: deutsche Namen aus DE_NAMES (englischer Spielname -> deutscher Anzeigename) rückwärts
const deNamen = (() => {
  const src = fs.readFileSync(path.join(ROOT, "data", "d00-de-namen.js"), "utf8");
  const m = /const DE_NAMES\s*=\s*(\{[\s\S]*?\n\});/.exec(src);
  if (!m) return [];
  // eslint-disable-next-line no-new-func
  const o = Function('"use strict";return (' + m[1] + ")")();
  const rueck = new Map();
  for (const [en, de] of Object.entries(o)) if (typeof de === "string" && de.length >= 4 && de !== en && !rueck.has(de)) rueck.set(de, en);
  return [...rueck.entries()].sort((a, b) => b[0].length - a[0].length);
})();
// {de,en}-Paare aus Daten (INSELN: Inselnamen, Meere, Tiere, Items; Fundorte {item,de}), z. B. für Renderer-Texte
const datenPaare = (() => {
  const src = fs.readFileSync(path.join(ROOT, "data", "d15-inseln.js"), "utf8");
  const ctx = {};
  try { vm.createContext(ctx); vm.runInContext(src + "\n;globalThis.__x={INSELN,INSELN_OHNE_INSEL};", ctx); } catch { return []; }
  const rueck = new Map();
  const lauf = (o) => {
    if (Array.isArray(o)) return o.forEach(lauf);
    if (!o || typeof o !== "object") return;
    const en = typeof o.en === "string" ? o.en : typeof o.item === "string" ? o.item : null;
    if (en && typeof o.de === "string" && o.de.length >= 4 && o.de !== en && !rueck.has(o.de)) rueck.set(o.de, en);
    Object.values(o).forEach(lauf);
  };
  lauf(ctx.__x);
  return [...rueck.entries()].sort((a, b) => b[0].length - a[0].length);
})();
const glossar = leseGlossar();
function begriffe(de) {
  const out = {};
  let rest = de;
  for (const [d, e] of [...glossar, ...deNamen, ...datenPaare]) {
    if (d.length < 4) continue;
    const re = new RegExp(`(^|[^A-Za-zÄÖÜäöüß])${d.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?=$|[^A-Za-zÄÖÜäöüß])`);
    if (re.test(rest)) { out[d] = e; rest = rest.replace(re, "$1 "); }
  }
  return Object.keys(out).length ? out : undefined;
}

// ── Mit Paketen abgleichen ───────────────────────────────────────────────────
const archiv = leseJson(ARCHIV, {});
const pakete = allePaketeUi();
const neuNachHash = new Map(einheiten.map((u) => [u.hash, u]));
const vergeben = new Set();
let nNeu = 0, nWeg = 0;
for (const p of pakete) {
  const behalten = [];
  for (const e of p.eintraege) {
    const u = neuNachHash.get(e.hash);
    if (!u || vergeben.has(e.hash)) { if (e.en) archiv[e.hash] = { de: e.de, en: e.en }; nWeg++; continue; }
    vergeben.add(e.hash);
    e.n = u.n; e.dateien = u.dateien;
    behalten.push(e);
  }
  p.eintraege = behalten;
}
const offenNeu = einheiten.filter((u) => !vergeben.has(u.hash)).sort((a, b) => a.datei.localeCompare(b.datei) || a.pos - b.pos);
let nr = pakete.reduce((m, p) => Math.max(m, parseInt(p.name.slice(0, 3), 10)), 0);
const neuePakete = [];
for (let i = 0; i < offenNeu.length; ) {
  // Pakete je Datei, höchstens MAX Einheiten oder ~6000 Zeichen
  const datei = offenNeu[i].datei;
  const teil = [];
  let z = 0;
  while (i < offenNeu.length && offenNeu[i].datei === datei && teil.length < MAX && z < 6000) { teil.push(offenNeu[i]); z += offenNeu[i].de.length; i++; }
  nr++;
  const kurz = datei.replace(/^.*\//, "").replace(/\.(js|html)$/, "").replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  const name = `${String(nr).padStart(3, "0")}-${kurz}`;
  neuePakete.push({ datei: name + ".json", name, paket: name, eintraege: teil.map((u) => {
    const e = { hash: u.hash, art: u.art, q: u.q, vor: u.vor, roh: u.roh, nach: u.nach, n: u.n, dateien: u.dateien, de: u.de };
    if (u.ph) e.ph = u.ph;
    const b = begriffe(u.de); if (b) e.begriffe = b;
    e.en = archiv[u.hash] ? archiv[u.hash].en : null;
    nNeu++;
    return e;
  }) });
}
const alle = [...pakete, ...neuePakete];
const summe = alle.reduce((a, p) => a + p.eintraege.length, 0);
const uebersetzt = alle.reduce((a, p) => a + p.eintraege.filter((e) => e.en).length, 0);
const zeichen = alle.reduce((a, p) => a + p.eintraege.reduce((s, e) => s + e.de.length, 0), 0);
console.log(`ui-extract: ${einheiten.length} Einheiten (${zeichen} Zeichen), ${uebersetzt} übersetzt; neu ${nNeu}, weggefallen ${nWeg}; `
  + `ausgeschlossen (Vergleich/Schlüssel) ${ausgeschlossen.length}; Pakete ${alle.filter((p) => p.eintraege.length).length}`);
const proDatei = {};
for (const u of einheiten) proDatei[u.datei] = (proDatei[u.datei] || 0) + 1;
for (const [d, n] of Object.entries(proDatei).sort((a, b) => b[1] - a[1])) console.log(`  ${d.padEnd(32)} ${n}`);

if (arg("--offen")) {
  const liste = alle.flatMap((p) => p.eintraege.filter((e) => !e.en).map((e) => ({ paket: p.name, hash: e.hash, art: e.art, datei: e.dateien[0], de: e.de, begriffe: e.begriffe })));
  fs.writeFileSync(arg("--offen"), JSON.stringify(liste, null, 1));
  console.log(`offen: ${liste.length} Einheiten nach ${arg("--offen")}`);
}
if (TROCKEN) process.exit(0);
fs.mkdirSync(UI_PAKETE, { recursive: true });
for (const p of alle) {
  const ziel = path.join(UI_PAKETE, p.datei);
  if (!p.eintraege.length) { if (fs.existsSync(ziel)) fs.unlinkSync(ziel); continue; }
  schreibeJson(ziel, { paket: p.name, eintraege: p.eintraege });
}
schreibeJson(ARCHIV, archiv);
schreibeJson(path.join(I18N, "ui-ausgeschlossen.json"), { _hinweis: "Kontrollliste von i18n-ui-extract: deutsche Literale, mit denen der Code rechnet (Vergleich, Schlüssel, Such-/DOM-Argument). Anzeige ggf. per Code-Patch in i18n-ui-lib.mjs.", liste: [...new Map(ausgeschlossen.map((x) => [x.de, x])).values()] });
void sha12;
