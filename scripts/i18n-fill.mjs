// i18n-fill.mjs: Übersetzungen bequem und sicher in ein Paket schreiben (seit 03.11.2026).
//
// Aufruf:  node scripts/i18n-fill.mjs <paket> --zeigen        Einträge kompakt ausgeben: hash<TAB>de (nur offene;
//                                                            mit --alle auch übersetzte als hash<TAB>de<TAB>en)
//          node scripts/i18n-fill.mjs <paket> <antwort.json>  Antwort {"<hash>": "<en>", ...} übernehmen
//
// Gedacht für die Übersetzungsschleife (Phase 2): Der Übersetzer liest die kompakte Liste, schreibt eine Antwortdatei,
// dieses Skript trägt sie ein. Unbekannte Hashes brechen ab (nichts wird geschrieben), damit kein Text am falschen
// Eintrag landet. Danach immer: node scripts/i18n-check.mjs <paket>.

import fs from "fs";
import path from "path";
import { PAKETE, schreibeJson } from "./i18n-lib.mjs";

const [paketArg, zweit, dritt] = process.argv.slice(2);
if (!paketArg || !zweit) { console.error("Aufruf: node scripts/i18n-fill.mjs <paket> --zeigen [--alle] | <antwort.json>"); process.exit(2); }
const name = path.basename(paketArg).replace(/\.json$/, "");
const datei = path.join(PAKETE, name + ".json");
if (!fs.existsSync(datei)) { console.error("Paket nicht gefunden: " + name); process.exit(2); }
const p = JSON.parse(fs.readFileSync(datei, "utf8"));

if (zweit === "--zeigen") {
  const alle = dritt === "--alle";
  console.log(`# ${p.paket} (${p.bereich}, ${p.art}, ${p.eintraege.length} Einträge)`);
  for (const e of p.eintraege) {
    if (e.en && !alle) continue;
    console.log([e.hash, e.de, alle ? e.en || "" : null, e.en_alt ? "(früher: " + e.en_alt + ")" : null].filter((x) => x != null).join("\t"));
  }
  process.exit(0);
}

const antwort = JSON.parse(fs.readFileSync(zweit, "utf8"));
const nachHash = new Map(p.eintraege.map((e) => [e.hash, e]));
const fremd = Object.keys(antwort).filter((h) => !nachHash.has(h));
if (fremd.length) { console.error(`Abbruch: ${fremd.length} Hash(es) nicht in ${name}: ${fremd.slice(0, 5).join(", ")}`); process.exit(1); }
let n = 0;
for (const [h, en] of Object.entries(antwort)) {
  if (typeof en !== "string" || !en.trim()) { console.error(`Abbruch: leere Übersetzung für ${h}`); process.exit(1); }
  const e = nachHash.get(h);
  if (e.en !== en) { e.en = en; delete e.en_alt; n++; }
}
schreibeJson(datei, p);
const offen = p.eintraege.filter((e) => !e.en).length;
console.log(`${name}: ${n} Übersetzung(en) eingetragen, noch offen ${offen}`);
