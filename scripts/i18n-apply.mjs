// i18n-apply.mjs: schreibt die englischen Datendateien data-en/dNN-*.js (seit 03.11.2026).
//
// Aufruf:  node scripts/i18n-apply.mjs        (gen-en.mjs ruft das ebenfalls auf, als Funktion)
//
// data-en/ hat exakt die Struktur von data/: Jede Datei ist eine Kopie, in der nur die Zeichenketten-Literale
// ausgetauscht sind, für die es eine Übersetzung gibt. Alles andere (Kommentare, Reihenfolge, Code-Zeilen) bleibt
// Byte für Byte gleich. Nicht übersetzte Texte bleiben deutsch (Fallback), damit die Seite immer vollständig ist.
//
// Welche Übersetzung gilt: jeder Eintrag mit nicht leerem "en", außer den Einträgen, die i18n-check wegen eines
// Qualitätsfehlers in i18n/STATUS.json unter "gesperrt" vermerkt hat (nur diese bleiben deutsch, nicht das ganze Paket).
// Ersetzt wird nur an den Fundstellen des Eintrags (id und dub) und nur, wenn der deutsche Text dort noch genau dem
// Eintrag entspricht (Hash). Texte, die nach dem letzten i18n-extract geändert wurden, bleiben also
// deutsch, bis das Paket nachgezogen ist.
//
// Reine Zahlenfelder ohne Übersetzungseintrag bekommen das englische Tausenderkomma (zahlEn in i18n-lib, seit 24.12.2026).
//
// LEERE_KONSTANTEN (seit 08.11.2026): Konstanten, die in data-en/ als leeres Literal ({} bzw. []) stehen. Einziger Fall
// ist DE_NAMES aus d00-de-namen.js (englischer Spielname -> deutscher Anzeigename). Die englische App soll die
// englischen Spielnamen zeigen; mit leerem DE_NAMES reichen deN/deT/deQ/deE/_deS den Text unverändert durch, alle
// Funktionen der Datei bleiben erhalten (index.html ruft sie überall auf). Ausschluss aus den Paketen:
// i18n/nicht-uebersetzen.json, konstanten.liste.

import fs from "fs";
import path from "path";
import vm from "vm";
import { fileURLToPath } from "url";
import { ROOT, I18N, sha12, leseJson, datenDateien, dateiKurz, zeichenketten, quote, zahlEn, allePakete, tokens, parseDaten } from "./i18n-lib.mjs";

export const DATA_EN = path.join(ROOT, "data-en");
export const LEERE_KONSTANTEN = { "d00-de-namen.js": ["DE_NAMES"] };

// Ersetzt das Objekt- oder Array-Literal der Konstante name durch {} bzw. []. Fehler, wenn die Konstante fehlt oder kein
// Literal ist (dann hat sich die Datei geändert und die Regel muss nachgezogen werden).
export function leereKonstante(src, name, datei) {
  const T = tokens(src);
  for (let i = 0; i + 3 < T.length; i++) {
    if (!(T[i].typ === "id" && /^(const|let|var)$/.test(T[i].v) && T[i + 1].typ === "id" && T[i + 1].v === name && T[i + 2].typ === "op" && T[i + 2].v === "=")) continue;
    const auf = T[i + 3];
    if (auf.typ !== "p" || (auf.v !== "{" && auf.v !== "[")) break;
    let tief = 0;
    for (let j = i + 3; j < T.length; j++) {
      const t = T[j];
      if (t.typ !== "p") continue;
      if (t.v === "{" || t.v === "[" || t.v === "(") tief++;
      else if (t.v === "}" || t.v === "]" || t.v === ")") { tief--; if (tief === 0) return src.slice(0, auf.s) + (auf.v === "{" ? "{}" : "[]") + src.slice(t.e); }
    }
    break;
  }
  throw new Error(`i18n-apply: ${datei}: Konstante ${name} nicht als Objekt-/Array-Literal gefunden (LEERE_KONSTANTEN)`);
}

// DE_FELD (seit 03.12.2026, Phase 3): Viele Datensätze tragen neben dem englischen Spielnamen (name/en) einen deutschen
// Zweitnamen im Feld de, den die Renderer als Titel oder Zusatz zeigen. Das Feld ist von der Übersetzung ausgeschlossen
// (Schlüssel). In data-en/ wird es je Konstante umgestellt:
//   "tausch" de := en (sonst name) desselben Objekts; Renderer, die de zeigen und en nur bei Abweichung, zeigen dann nur
//            noch den englischen Namen (nichts erfunden, Wert stammt aus demselben Datensatz)
//   "leer"   de := "" ; Renderer der Form de||name bzw. de?…:… fallen auf den englischen Namen zurück
// Nur Konstanten, deren Code de nicht als Schlüssel oder Vergleichswert nutzt (geprüft 03.12.2026).
export const DE_FELD = {
  "d07-patches.js": { ENEMIES: "tausch" },
  "d08-ruins-data.js": { RUINS_DATA: "leer" },
  "d14-reit.js": { REIT_AUSRUESTUNG: "leer" },
  "d12-dlc.js": { "*": "leer" },
  "d13-romanze.js": { ROM_WITCHES: "leer" },
  "d16-loesungen.js": { "*": "tausch" },
};
function deFeldErsatz(src, f) {
  const regel = DE_FELD[f];
  const r = new Map(); // Position s -> neuer Anzeigewert
  if (!regel) return r;
  const lauf = (node, modus) => {
    if (!node) return;
    if (node.t === "arr") { node.items.forEach((x) => lauf(x, modus)); return; }
    if (node.t !== "obj") return;
    const feld = (k) => { const e = node.entries.find((x) => x.k === k); return e && e.v.t === "str" ? e.v : null; };
    const de = feld("de");
    if (de && de.v) {
      if (modus === "leer") r.set(de.s, "");
      else { const en = feld("en") || feld("name"); if (en && en.v) r.set(de.s, en.v); }
    }
    for (const e of node.entries) lauf(e.v, modus);
  };
  for (const k of parseDaten(src)) { const m = regel[k.name] || regel["*"]; if (m) lauf(k.v, m); }
  return r;
}

export function applyEn({ leise = false } = {}) {
  const status = leseJson(path.join(I18N, "STATUS.json"), { pakete: {} });
  const ueb = new Map(); // id -> {hash, en}
  let nEintraege = 0, nGesperrt = 0;
  for (const p of allePakete()) {
    const sperre = new Set((status.gesperrt || {})[p.name] || []);
    for (const e of p.eintraege) {
      if (e.en == null || String(e.en).trim() === "") continue;
      if (sperre.has(e.hash)) { nGesperrt++; continue; }
      nEintraege++;
      for (const id of [e.id, ...(e.dub || [])]) ueb.set(id, { hash: e.hash, en: e.en });
    }
  }
  fs.mkdirSync(DATA_EN, { recursive: true });
  const soll = new Set();
  let nErsetzt = 0, nVeraltet = 0, nGeschrieben = 0;
  for (const f of datenDateien()) {
    soll.add(f);
    const src = fs.readFileSync(path.join(ROOT, "data", f), "utf8");
    let out = "", pos = 0;
    const deErs = deFeldErsatz(src, f);
    for (const s of zeichenketten(src, dateiKurz(f)).sort((a, b) => a.s - b.s)) {
      if (deErs.has(s.s)) { out += src.slice(pos, s.s) + quote(deErs.get(s.s), s.q); pos = s.e; continue; }
      const u = ueb.get(s.id);
      if (!u) {
        const z = zahlEn(s.de);
        if (z !== s.de) { out += src.slice(pos, s.s) + quote(z, s.q); pos = s.e; }
        continue;
      }
      if (sha12(s.de) !== u.hash) { nVeraltet++; continue; }
      out += src.slice(pos, s.s) + quote(u.en, s.q);
      pos = s.e;
      nErsetzt++;
    }
    out += src.slice(pos);
    for (const k of LEERE_KONSTANTEN[f] || []) out = leereKonstante(out, k, f);
    // Syntax prüfen, bevor etwas geschrieben wird
    try { new vm.Script(out, { filename: "data-en/" + f }); }
    catch (err) { throw new Error(`data-en/${f}: Syntaxfehler nach dem Ersetzen: ${err.message}`); }
    const ziel = path.join(DATA_EN, f);
    if (!fs.existsSync(ziel) || fs.readFileSync(ziel, "utf8") !== out) { fs.writeFileSync(ziel, out, "utf8"); nGeschrieben++; }
  }
  // Verwaiste Dateien entfernen (eine data-Datei wurde umbenannt oder gelöscht)
  for (const f of fs.readdirSync(DATA_EN)) if (f.endsWith(".js") && !soll.has(f)) { fs.unlinkSync(path.join(DATA_EN, f)); nGeschrieben++; }
  const bericht = { eintraege: nEintraege, ersetzt: nErsetzt, veraltet: nVeraltet, gesperrt: nGesperrt, geschrieben: nGeschrieben };
  if (!leise) console.log(`i18n-apply: ${nEintraege} übersetzte Einträge, ${nErsetzt} Fundstellen ersetzt, ${nVeraltet} veraltet (deutsch gelassen), `
    + `${nGesperrt} gesperrte(r) Eintrag/Einträge übersprungen, ${nGeschrieben} Datei(en) in data-en/ geschrieben`);
  return bericht;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) applyEn();
