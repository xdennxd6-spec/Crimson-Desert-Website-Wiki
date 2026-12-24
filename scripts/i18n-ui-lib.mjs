// i18n-ui-lib.mjs: Bündel und Oberflächen-Einheiten der englischen Fassung (seit 03.12.2026, Phase 3).
// Genutzt von gen-en.mjs (anwenden) und i18n-ui-extract.mjs (finden, Pakete pflegen, prüfen).
//
// Bündel = alle Dateien, in denen Oberflächentext als Code steht und die gen-en für die englische Seite umschreibt:
//   index.html, js/app-*.js und der Browser-Code einiger Datendateien (CODE_DATEN, Inhalt aus data-en/ nach i18n-apply).
// Reihenfolge in gen-en: 1. ui-en.json (Handeinträge), 2. CODE_PATCHES, 3. UI-Pakete (i18n/ui-pakete/, automatisch
// gefundene Einheiten). i18n-ui-extract sucht die Einheiten im Zustand nach 1.+2., deshalb überschneiden sie sich nie mit
// Handeinträgen oder Code-Patches.
//
// Einheit (eine Fundstelle-Art, gleicher Text an mehreren Stellen = eine Einheit mit n Fundstellen):
//   art "js"   ganzes JS-Zeichenkettenliteral '…' / "…" / `…` (Template nur mit einfachen ${…}; die stehen für den
//              Übersetzer als ⟦0⟧, ⟦1⟧ … im Text und werden beim Anwenden wieder eingesetzt)
//   art "seg"  Teilstück eines Templates zwischen zwei komplexen ${…} (vor/nach = ` bzw. } und ${)
//   art "html" Textlauf im Markup von index.html (Text + Inline-Tags zwischen zwei Block-Tags)
//   art "attr" Wert von title/aria-label/placeholder/alt im Markup
//   Gesucht und ersetzt wird vor+roh+nach (roh = Quelltext wie in der Datei), n Fundstellen im ganzen Bündel.

import fs from "fs";
import path from "path";
import { ROOT, I18N, sha12, leseJson, literalWert, istDeutsch, zeichenketten, dateiKurz } from "./i18n-lib.mjs";

export const UI_PAKETE = path.join(I18N, "ui-pakete");

// Anzeige-Übersetzung (03.12.2026): i18n/anzeige-en.json ordnet deutsche Schlüsselwerte, mit denen der Code rechnet (Slots,
// Kategorien, Filter), englischen Anzeigetexten zu. Das Skript ersetzt in der englischen Seite nur Textknoten und die
// Attribute title/aria-label/alt/placeholder, deren Text exakt ein Schlüssel ist oder mit Schlüssel + ' · ' / ': ' beginnt,
// beim Laden und bei jedem späteren Rendern (MutationObserver). Code und Daten behalten die deutschen Werte. Die Tabelle
// steht base64-kodiert im Skript, damit ihre Wörter keine Fundstellen für ui-en oder UI-Pakete werden; das Skript trägt
// data-i18n-skip und wird von der Einheitensuche übersprungen.
function anzeigeSkript() {
  const m = Object.fromEntries(Object.entries(leseJson(path.join(I18N, "anzeige-en.json"), {})).filter(([k, v]) => !k.startsWith("_") && typeof v === "string"));
  const b64 = Buffer.from(JSON.stringify(m), "utf8").toString("base64");
  return `<script data-i18n-skip>(function(){var M=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob('${b64}'),function(c){return c.charCodeAt(0);})));`
    + `var K=Object.keys(M).sort(function(a,b){return b.length-a.length;}),A=['title','aria-label','alt','placeholder'];`
    + `function tr(s){var t=s.trim();if(!t)return null;if(Object.prototype.hasOwnProperty.call(M,t))return s.replace(t,M[t]);`
    + `if(t.indexOf(' · ')>0){var g=t.split(' · '),c=0;for(var j=0;j<g.length;j++)if(Object.prototype.hasOwnProperty.call(M,g[j])){g[j]=M[g[j]];c++;}if(c)return s.replace(t,g.join(' · '));}`
    + `var q=t.match(/^(.+) \\(([^()]+)\\)$/);if(q&&Object.prototype.hasOwnProperty.call(M,q[2]))return s.replace(t,(Object.prototype.hasOwnProperty.call(M,q[1])?M[q[1]]:q[1])+' ('+M[q[2]]+')');`
    + `var f=t.match(/^(\\d+ cards focusing on) (.+)$/);if(f&&Object.prototype.hasOwnProperty.call(M,f[2]))return s.replace(t,f[1]+' '+M[f[2]]);`
    + `for(var i=0;i<K.length;i++){var k=K[i];if(t.indexOf(k+': ')===0){var r=t.slice(k.length+2);return s.replace(t,M[k]+': '+(Object.prototype.hasOwnProperty.call(M,r)?M[r]:r));}}return null;}`
    + `function el(e){for(var i=0;i<A.length;i++){var v=e.getAttribute(A[i]);if(v){var n=tr(v);if(n!=null&&n!==v)e.setAttribute(A[i],n);}}}`
    + `function tx(x){var p=x.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE')return;var n=tr(x.nodeValue);if(n==null||n===x.nodeValue)return;`
    + `if(p.nodeName==='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',p.textContent);x.nodeValue=n;}`
    + `function walk(r){if(r.nodeType===3){tx(r);return;}if(r.nodeType!==1||r.nodeName==='SCRIPT'||r.nodeName==='STYLE')return;el(r);`
    + `var w=document.createTreeWalker(r,5),x;while((x=w.nextNode())){if(x.nodeType===3)tx(x);else el(x);}}`
    + `function go(){walk(document.body);new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var m=ms[i];if(m.type==='characterData'){walk(m.target);continue;}`
    + `for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j]);}}).observe(document.body,{childList:true,subtree:true,characterData:true});}`
    + `if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();</script>`;
}

// Datendateien mit Oberflächen-Code (Renderer), die zum Bündel gehören. Nur deren Code-Literale werden Einheiten; die
// Datenkonstanten darin übersetzt weiter i18n-apply über die Pakete.
// Skripte im Wurzelordner mit Oberflächentext (Cookie-Dialog, 03.12.2026): gehören ebenfalls zum Bündel, gen-en schreibt
// die englische Fassung nach js-en/<name> und biegt das <script src> um.
export const CODE_ROOT = ["consent.js"];
export const CODE_DATEN = ["d02-crafting.js", "d13-romanze.js", "d14-beschaffung.js", "d14-reit.js",
  "d15-inseln-app.js", "d16-loesungen-app.js", "d17-weltkarte-app.js"];

// Code-Patches: Stellen, an denen der Code mit deutschem Text rechnet oder deutsch formatiert (vorher in gen-en.mjs).
// [beschreibung, alt, neu, anzahl]. Anzahl gilt für das ganze Bündel; ändert sich der Code dort, bricht gen-en ab.
export const CODE_PATCHES = [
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
  // Inselseite: der Renderer zeigt die deutschen Namen aus INSELN ({de,en}; Fundorte {de,item}) und den englischen nur als
  // Zusatz, wenn er abweicht. In der englischen Fassung wird beim Laden de durch den englischen Spielnamen ersetzt (alle
  // 308 Objekte haben einen, Stand 03.12.2026); der Zusatz entfällt dann von selbst (en===de). Schlüssel (slug, en, item,
  // DLC_ISLANDS.name===i.en) bleiben unberührt.
  ["Inseln: englische Namen statt deutscher", "var _insF='all',_insS='empf';",
    "var _insF='all',_insS='empf';\n(function(){var w=function(o){if(Array.isArray(o)){o.forEach(w);return;}if(!o||typeof o!=='object')return;"
    + "if(typeof o.de==='string'){var en=typeof o.en==='string'&&o.en?o.en:(typeof o.item==='string'&&o.item?o.item:'');if(en)o.de=en;}"
    + "for(var k in o)if(o[k]&&typeof o[k]==='object')w(o[k]);};if(typeof INSELN!=='undefined')w(INSELN);if(typeof INSELN_OHNE_INSEL!=='undefined')w(INSELN_OHNE_INSEL);})();", 1],
  ["Sammelübersicht: nur der englische Name", `<span class="su-de">'+h(e.de)+'</span> <span class="su-en">('+h(e.name)+')</span>`,
    `<span class="su-de">'+h(e.name)+'</span>`, 1],
  ["Inseln: Kurzname ohne Island/Isle", "m=/^Insel\\s+(.+)$/.exec(s);return m&&", "m=/^(.+?)\\s+(?:Island|Isle)$/.exec(s);return m&&", 1],
  ["Sprachlink-Handler",
    "a.addEventListener('click',()=>{ a.href='https://crimson--desert--wiki-com.translate.goog'+location.pathname+'?_x_tr_sl=de&_x_tr_tl=en&_x_tr_hl=en'+location.hash; });",
    "a.addEventListener('click',()=>{ a.href=(a.dataset.de||'/')+location.hash; });", 1],
  // Abschnittstitel tragen unter dem deutschen Namen den englischen als Zusatz (.sec-t-en). In der englischen Fassung ist
  // der Titel selbst englisch, der Zusatz wäre doppelt („Armor Armor“) oder deutsch; er wird ausgeblendet.
  ["Abschnittstitel: englischer Zusatz entfällt; Anzeige-Übersetzung (i18n/anzeige-en.json)", "</head>\n<body",
    "<style>.sec-t .sec-t-en{display:none}</style>\n" + anzeigeSkript() + "\n</head>\n<body", 1],
  ["Toast Vergleich geleert", "_simToast('Vergleich geleert')", "_simToast('Comparison cleared')", 1],
  ["Rückfrage Side-Quest-Haken", "Alle Side-Quest-Haken zurücksetzen?", "Reset all side quest checkmarks?", 1],
  ["DLC-Hinweis: und zwischen den Seitenlinks", "+' und '+cdGoLink('armor'", "+' and '+cdGoLink('armor'", 1],
  // Satzbau: „… in der Rüstungsliste“ + „ anzeigen“ lässt sich englisch nicht stückweise übersetzen
  ["Rüstungsset-Tooltip: anzeigen in den Text", "'auf der Seite Waffen':'in der Rüstungsliste'} anzeigen`",
    "'auf der Seite Waffen anzeigen':'in der Rüstungsliste anzeigen'}`", 1],
  ["Aufzählung: und vor dem letzten Glied", "join(', ')+' und '+parts", "join(', ')+' and '+parts", 1],
  // Patch-Leiste: Anzeigenamen der Änderungsarten (Regex davor bleibt, sie liest die Kategorie der Daten)
  ["Patcharten: Grafik", "'Grafik & Technik','spirit'", "'Graphics & Tech','spirit'", 1],
  ["Patcharten: Steuerung", "'Steuerung & UI','key'", "'Controls & UI','key'", 1],
  ["Patcharten: Komfort", "'Komfort','stam'", "'Quality of Life','stam'", 1],
  ["Patcharten: Sonstiges", "['misc',/./,'Sonstiges','pin']", "['misc',/./,'Other','pin']", 1],
  ["Rüstungsset: Tooltip Def-Summe", "'Summe der Def-Höchstwerte (Refinement +10) der Teile in der Figur, je Platz ein Teil'",
    "'Sum of the max Def values (Refinement +10) of the pieces in the figure, one piece per slot'", 1],
  ["Liste: und N weitere", "${e.length-max} weitere</p>", "${e.length-max} more</p>", 1],
  ["Kapitel-Bosskette: +N weitere", "+' weitere</span>'})", "+' more</span>'})", 1],
];

// ── Bündel ───────────────────────────────────────────────────────────────────
export const zaehle = (b, alt) => Object.values(b).reduce((s, t) => s + t.split(alt).length - 1, 0);
export const ersetze = (b, alt, neu) => { for (const k of Object.keys(b)) if (b[k].includes(alt)) b[k] = b[k].split(alt).join(neu); };

// ui-en.json (Handeinträge) anwenden; gibt {angewandt, offen, verwaist, fehler[], warnungen[]} zurück
const jsMask = (s, q) => String(s).replace(/\\/g, "\\\\").split(q).join("\\" + q);
const platzh = (s) => (String(s).match(/\$\{[^}]*\}/g) || []).sort().join("|");
export function wendeHandUiAn(b, UI) {
  const r = { angewandt: 0, offen: 0, verwaist: 0, fehler: [], warnungen: [] };
  for (const [id, e] of Object.entries(UI)) {
    if (id.startsWith("_")) continue;
    if (e.en == null || e.en === "") { r.offen++; continue; }
    const vor = e.vor || "", nach = e.nach || "";
    const alt = vor + e.de + nach;
    if (platzh(e.de) !== platzh(e.en)) { r.fehler.push(`ui-en ${id}: Platzhalter \${…} in de und en verschieden`); continue; }
    const en = e.js ? jsMask(e.en, e.js) : e.en;
    const anz = zaehle(b, alt);
    const soll = e.n == null ? 1 : e.n;
    if (anz === 0) { r.verwaist++; r.warnungen.push(`ui-en ${id}: keine Fundstelle für ${JSON.stringify(alt).slice(0, 90)}`); continue; }
    if (soll !== "*" && anz !== soll) { r.fehler.push(`ui-en ${id}: ${anz} Fundstellen, erwartet ${soll} (${JSON.stringify(alt).slice(0, 90)})`); continue; }
    ersetze(b, alt, vor + en + nach);
    r.angewandt++;
  }
  return r;
}
const CODE_ZAHL = /'(\d{1,3}(?:\.\d{3})+)(×| : 1| Slots)?'/g;
export function wendeCodePatchesAn(b) {
  const fehler = [];
  for (const [name, alt, neu, n] of CODE_PATCHES) {
    const anz = zaehle(b, alt);
    if (n === "*" ? anz < 1 : anz !== n) { fehler.push(`Code-Patch ${name}: ${anz} Fundstelle(n), erwartet ${n}`); continue; }
    ersetze(b, alt, neu);
  }
  // Zahlen-Beschriftungen im App-Code ('2.500×', '1.000 : 1', '300.000', '1.000 Slots') enthalten keinen deutschen Text und
  // werden deshalb nie zur Einheit: hier bekommen sie das englische Tausenderkomma (24.12.2026, wie zahlEn für die Daten).
  for (const k of Object.keys(b)) if (/app-\d\d-/.test(k)) b[k] = b[k].replace(CODE_ZAHL, (m, z, n) => `'${z.replace(/\./g, ",")}${n || ""}'`);
  return fehler;
}

// ── Einheiten finden ─────────────────────────────────────────────────────────
const sichtbar = (s) => String(s).replace(/<[^>]*>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/⟦\d+⟧/g, " ");
// Zusätzliche deutsche Oberflächenwörter (nur für die UI-Einheiten, 03.12.2026): Fragmente wie 'Sync-Code anzeigen',
// 'Etappe ' oder ' erledigt' haben weder Umlaut noch ein Wort aus DEUTSCHE_WOERTER.
const UI_WOERTER = new Set(`anzeigen etappe erledigt weitere weiteren weiterer pflichtaufgaben pflicht empfehlungen besucht
abgehakt schritten schritte filtern verpasst zweige neuester einklappen ausklappen aufklappen leeren wechseln suchen suche
fortschritt gesamt eintrag eintragen treffer offen markiert ziel ziele gebiet inseln seite seiten kategorien`.split(/\s+/).filter(Boolean));
// Dazu die Wortliste i18n/ui-woerter-de.json (03.12.2026): ohne sie blieben kurze Beschriftungen wie "Impressum", "Kopiert!",
// "Sprinten" oder "Kochtopf" unerkannt, weil weder Umlaut noch ein Wort aus DEUTSCHE_WOERTER darin vorkommt.
// Kategorie-Schlüssel: `cat:'…'` im Code, dessen Text auch als `cat:"…"` in data/*.js steht (Filter/Zuordnung per ===), wird nie übersetzt.
// Die Datenwerte bleiben deutsch (data-en kopiert sie), eine übersetzte Code-Seite würde die Zuordnung brechen.
const DATEN_CATS = new Set();
for (const f of fs.readdirSync(path.join(ROOT, "data")).filter((x) => x.endsWith(".js")))
  for (const m of fs.readFileSync(path.join(ROOT, "data", f), "utf8").matchAll(/\bcat\s*:\s*"([^"\n]+)"/g)) DATEN_CATS.add(m[1]);
const literalSicher = (raw) => { try { return literalWert(raw); } catch { return null; } };
const UI_LISTE = leseJson(path.join(I18N, "ui-woerter-de.json"), {});
for (const w of UI_LISTE.woerter || []) UI_WOERTER.add(String(w).toLowerCase());
const UI_GROSS = new Set(UI_LISTE.gross || []); // nur mit Großbuchstaben am Anfang (Tag, Tempo …)
const uiDeutsch = (t) => (t.toLowerCase().match(/[a-z]+/g) || []).some((x) => UI_WOERTER.has(x)) || (t.match(/[A-Za-z]+/g) || []).some((x) => UI_GROSS.has(x));
// Sichtbare Attribute (title, aria-label, alt, placeholder) zählen mit: '<span title="Kann verpasst werden">…</span>'
const attrTexte = (s) => [...String(s).matchAll(/\b(?:title|aria-label|alt|placeholder|data-tip)=(?:"([^"]*)(?:"|$)|\\?'([^'\\]*)\\?')/g)].map((m) => m[1] || m[2] || "").join(" ");
// Sichtbarer Text eines Code-Stücks für die Spracherkennung: zusätzlich zu ganzen Tags fallen offene Tag-Anfänge am Ende
// (<img class="x-ort" src="), Attributnamen (data-ort=) und ein Attribut-Rest vor dem ersten > (')">Text) weg. Sonst
// machen Klassennamen wie "ins-skizze" aus einem reinen Markup-Fragment eine "deutsche" Einheit.
const sichtbarUi = (s) => sichtbar(String(s).replace(/<[^>]*>/g, " ").replace(/<[a-zA-Z/!][^>]*$/, " ")
  .replace(/\b(?!(?:title|aria-label|alt|placeholder|data-tip)=)[\w:-]+="[^"]*"/g, " ").replace(/[\w:-]+=/g, " "));
const hatDeutsch = (s) => { const t = sichtbarUi(s) + " " + attrTexte(s); return /[A-Za-zÄÖÜäöü]{2}/.test(t) && (istDeutsch(t) || uiDeutsch(t)); };
// Code-artige Inhalte (Schlüssel, Klassen, Selektoren, Pfade) sind nie Anzeige. Ein kleingeschriebenes Einzelwort gilt als
// Schlüssel, außer es steht mit Leerzeichen am Rand (Satzbaustein wie ' von '), hat einen Umlaut oder ist ein deutsches Wort.
const einzelwortAnzeige = (s) => {
  const w = s.trim();
  if (!/^[a-zäöüß]+$/.test(w)) return false;
  return /[äöüß]/.test(w) || (/^\s|\s$/.test(s) && (istDeutsch(w) || uiDeutsch(w)));
};
const istCodeArtig = (s) => !/\s/.test(s.trim()) && !/[A-ZÄÖÜ]/.test(s) && !einzelwortAnzeige(s) || /^[#.][\w-]/.test(s.trim()) || /^(?:[\w-]+\/)+[\w.-]+(?:\?[\w=&.-]*)?$/.test(s.trim());
const VERGLEICH_FN = /(?:^|\.)(includes|indexOf|lastIndexOf|startsWith|endsWith|has|get|set|delete|test|match|matchAll|split|replace|replaceAll|getItem|setItem|removeItem|querySelector|querySelectorAll|getElementById|getElementsByClassName|closest|matches|contains|toggle|add|remove|getAttribute|setAttribute|hasAttribute|removeAttribute|dataset|find|findIndex|filter|some|every|localeCompare|deN|deT|deQ|deE|_deS)$/;
const EINFACH = (x) => x.length <= 80 && !/[`'"{]/.test(x);

// Eigener Tokenizer (rekursiv): Template-Ausdrücke ${…} werden als Code gelesen, damit Regexe und Zeichenketten darin
// (z. B. ${x.replace(/"/g,'&quot;')}) das Template nicht vorzeitig beenden. Liefert Tokens wie i18n-lib.tokens(), bei
// Templates zusätzlich ausdr: [{s,e}] (absolute Positionen inkl. ${ und }).
function tokensTief(src, start = 0, stopKlammer = false) {
  const T = [];
  let i = start, tief = 0;
  const n = src.length;
  const vorRegex = () => {
    const t = T[T.length - 1];
    if (!t) return true;
    if (t.typ === "op" || t.typ === "p") return !/^[)\]}]$/.test(t.v);
    if (t.typ === "id") return /^(return|typeof|case|in|of|new|delete|void|throw|else|do)$/.test(t.v);
    return false;
  };
  while (i < n) {
    const c = src[i];
    if (/\s/.test(c) || c === "﻿") { i++; continue; }
    if (c === "/" && src[i + 1] === "/") { const e = src.indexOf("\n", i); i = e < 0 ? n : e; continue; }
    if (c === "/" && src[i + 1] === "*") { const e = src.indexOf("*/", i + 2); i = e < 0 ? n : e + 2; continue; }
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < n && src[j] !== c && src[j] !== "\n") { if (src[j] === "\\") j++; j++; }
      T.push({ typ: "str", q: c, s: i, e: j + 1, raw: src.slice(i, j + 1) });
      i = j + 1; continue;
    }
    if (c === "`") {
      let j = i + 1;
      const ausdr = [];
      while (j < n && src[j] !== "`") {
        if (src[j] === "\\") { j += 2; continue; }
        if (src[j] === "$" && src[j + 1] === "{") {
          const r = tokensTief(src, j + 2, true);
          ausdr.push({ s: j, e: r.ende + 1 });
          j = r.ende + 1; continue;
        }
        j++;
      }
      T.push({ typ: "tpl", q: "`", expr: ausdr.length > 0, ausdr, s: i, e: j + 1, raw: src.slice(i, j + 1) });
      i = j + 1; continue;
    }
    if (c === "/" && vorRegex()) {
      let j = i + 1, klasse = false;
      while (j < n) {
        const d = src[j];
        if (d === "\\") { j += 2; continue; }
        if (d === "[") klasse = true; else if (d === "]") klasse = false;
        else if ((d === "/" && !klasse) || d === "\n") break;
        j++;
      }
      j++;
      while (j < n && /[a-z]/i.test(src[j])) j++;
      T.push({ typ: "re", s: i, e: j });
      i = j; continue;
    }
    if ("{}[](),:;".includes(c)) {
      if (stopKlammer) { if (c === "{") tief++; else if (c === "}") { if (tief === 0) return { T, ende: i }; tief--; } }
      T.push({ typ: "p", v: c, s: i, e: i + 1 }); i++; continue;
    }
    if (/[A-Za-z_$0-9.]/.test(c)) {
      let j = i;
      while (j < n && /[A-Za-z_$0-9.]/.test(src[j])) j++;
      const v = src.slice(i, j);
      T.push({ typ: /^[0-9.]/.test(v) ? "num" : "id", v, s: i, e: j }); i = j; continue;
    }
    let j = i + 1;
    while (j < n && /[=+\-*%&|!<>?~^]/.test(src[j]) && /[=+\-*%&|!<>?~^]/.test(c)) j++;
    T.push({ typ: "op", v: src.slice(i, j), s: i, e: j }); i = j;
  }
  return { T, ende: n };
}
// Code-Verdacht: solche Texte sind nie Anzeige (Fehlgriff des Tokenizers oder Quelltext in einem String)
const CODE_VERDACHT = /\bfunction\s*\(|\bfunction\s+\w+\(|=>\s*[{(]|\bconst\s+\w+\s*=|\blet\s+\w+\s*=|\breturn\s+[\w(]|;\s*\n|\/\/ =====/;
// HTML-Zeichenketten: Code in Ereignis-Attributen (onclick="…;return false;") ist kein Verdacht, geprüft wird ohne Tags
const codeVerdacht = (w) => CODE_VERDACHT.test(/^\s*</.test(w) ? sichtbar(w) : w);

// Anzeige-Text eines Literal-Rohtexts (Escapes aufgelöst); bei Templates mit ⟦i⟧ für ${…}
function anzeige(roh, q, ausdr) {
  if (q === "html" || q === "attr") return roh;
  if (q !== "`") return literalWert(q + roh + q);
  let out = "", pos = 0;
  (ausdr || []).forEach((a, i) => { out += literalWert("`" + roh.slice(pos, a.s) + "`") + `⟦${i}⟧`; pos = a.e; });
  return out + literalWert("`" + roh.slice(pos) + "`");
}

// Sammelt Einheiten aus einer JS-Quelle. ausschluss(s,e) = true für Bereiche, die nicht zählen (Datenkonstanten).
function jsEinheiten(src, datei, add, vergleiche, ausschluss) {
  const { T } = tokensTief(src);
  T.forEach((t, i) => {
    if (t.typ !== "str" && t.typ !== "tpl") return;
    if (ausschluss && ausschluss(t.s, t.e)) return;
    const q = t.q, roh = t.raw.slice(1, -1);
    // Vergleichs-/Schlüsselkontext merken (gilt dann für diesen Text überall)
    const p = T[i - 1], n = T[i + 1], p2 = T[i - 2];
    const istVergleich = (p && p.typ === "op" && /^[!=]==?$/.test(p.v)) || (n && n.typ === "op" && /^[!=]==?$/.test(n.v))
      || (p && p.typ === "id" && p.v === "case")
      || (p && p.typ === "p" && p.v === ":" && p2 && p2.typ === "id" && p2.v === "cat" && DATEN_CATS.has(literalSicher(t.raw)))
      || (n && n.typ === "p" && n.v === ":" && p && p.typ === "p" && (p.v === "{" || p.v === ","))
      || (p && p.typ === "p" && p.v === "[" && n && n.typ === "p" && n.v === "]" && p2 && (p2.typ === "id" || (p2.typ === "p" && /[)\]]/.test(p2.v))))
      || (p && p.typ === "p" && p.v === "(" && p2 && p2.typ === "id" && VERGLEICH_FN.test(p2.v));
    if (t.typ === "str" || !t.expr) {
      let wert; try { wert = literalWert(t.raw); } catch { return; }
      if (istVergleich) { vergleiche.add(wert); return; }
      if (!hatDeutsch(wert) || istCodeArtig(wert) || codeVerdacht(wert)) return;
      add({ art: "js", q, vor: q, roh, nach: q, de: wert, datei, pos: t.s });
      return;
    }
    // Template mit Ausdrücken (Positionen relativ zum Rohtext ohne Backticks)
    const ausdr = t.ausdr.map((a) => ({ s: a.s - t.s - 1, e: a.e - t.s - 1, expr: src.slice(a.s, a.e) }));
    if (ausdr.every((a) => EINFACH(a.expr))) {
      const de = anzeige(roh, "`", ausdr);
      if (!hatDeutsch(de) || codeVerdacht(de)) return;
      add({ art: "js", q, vor: "`", roh, nach: "`", de, ph: ausdr.map((a) => a.expr), datei, pos: t.s });
      return;
    }
    // komplexe Ausdrücke: statische Teilstücke einzeln, verschachtelte Literale in den Ausdrücken rekursiv
    let pos = 0;
    const stuecke = [];
    for (const a of ausdr) { stuecke.push([pos, a.s]); pos = a.e; }
    stuecke.push([pos, roh.length]);
    stuecke.forEach(([s, e], k) => {
      const teil = roh.slice(s, e);
      if (!teil.trim()) return;
      let de; try { de = literalWert("`" + teil + "`"); } catch { return; }
      if (!hatDeutsch(de) || istCodeArtig(de) || codeVerdacht(de)) return;
      const vor = k === 0 ? "`" : "}", nach = k === stuecke.length - 1 ? "`" : "${";
      add({ art: "seg", q: "`", vor, roh: teil, nach, de, datei, pos: t.s + 1 + s });
    });
    for (const a of ausdr) {
      const inner = a.expr.slice(2, -1);
      jsEinheiten(inner, datei, (u) => add({ ...u, pos: t.s + 1 + a.s + 2 + u.pos }), vergleiche, null);
    }
  });
}

const INLINE = new Set(["a", "b", "i", "em", "strong", "code", "small", "br", "span", "kbd", "sup", "sub", "abbr", "mark", "u", "s", "wbr", "q"]);
function htmlEinheiten(html, add, vergleiche) {
  // Skripte, Styles, Kommentare ausblenden (Positionen bleiben); Skriptinhalte als JS
  const blank = (s) => s.replace(/[^\n]/g, " ");
  let m2 = html;
  for (const m of html.matchAll(/(<script\b[^>]*>)([\s\S]*?)<\/script>/g)) {
    const s = m.index + m[1].length;
    if (!/application\/ld\+json|\bsrc=|data-i18n-skip/.test(m[1])) jsEinheiten(m[2], "index.html", (u) => add({ ...u, pos: s + u.pos }), vergleiche, null);
  }
  m2 = m2.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, blank);
  // Kopf (meta/title) setzt gen-en je Seite selbst
  const body = m2.indexOf("<body");
  // Attribute
  for (const m of m2.matchAll(/\b(title|aria-label|placeholder|alt)="([^"]*)"/g)) {
    if (m.index < body) continue;
    if (!hatDeutsch(m[2])) continue;
    add({ art: "attr", q: "attr", vor: `${m[1]}="`, roh: m[2], nach: '"', de: m[2], datei: "index.html", pos: m.index });
  }
  // Textläufe zwischen Block-Tags
  // Ein Lauf reicht vom Ende eines Block-Tags bis zum Anfang des nächsten; Inline-Tags gehören dazu. Liegt dazwischen ein
  // ausgeblendeter Bereich (Skript, Kommentar), wird der Lauf dort nicht genommen.
  const re = /<\/?([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*>/g;
  let start = body, m;
  while ((m = re.exec(m2))) {
    if (m.index < body) continue;
    if (INLINE.has(m[1].toLowerCase())) continue;
    const roh = html.slice(start, m.index);
    const s0 = start;
    start = re.lastIndex;
    if (roh !== m2.slice(s0, m.index)) continue; // enthält Skript/Kommentar
    const t = roh.trim();
    if (!t || t.startsWith("<") && !/>[^<]*[A-Za-zÄÖÜäöü]/.test(t) || !hatDeutsch(t)) continue;
    if (/[{}]/.test(t) && /\$\{|=>/.test(t)) continue;
    const vl = roh.length - roh.trimStart().length, nl = roh.length - roh.trimEnd().length;
    if (html[s0 - 1] !== ">") continue;
    add({ art: "html", q: "html", vor: ">" + roh.slice(0, vl), roh: t, nach: roh.slice(roh.length - nl) + "<", de: t, datei: "index.html", pos: s0 + vl });
  }
}

// Findet alle Einheiten im (vorbehandelten) Bündel. datenRoh: {datei: Inhalt data-en} für die Ausschlussbereiche.
export function findeEinheiten(b) {
  const roh = [];
  const vergleiche = new Set();
  const add = (u) => roh.push(u);
  for (const [name, text] of Object.entries(b)) {
    if (name === "index.html") { htmlEinheiten(text, add, vergleiche); continue; }
    let aus = null;
    if (name.startsWith("data-en/")) {
      const f = name.slice(8);
      const z = zeichenketten(text, dateiKurz(f)).map((s) => [s.s, s.e]);
      aus = (s, e) => z.some(([a, c]) => s >= a && e <= c);
    }
    jsEinheiten(text, name, add, vergleiche, aus);
  }
  // Zusammenfassen nach Anker, Vergleichswerte ausschließen
  const map = new Map(), ausgeschlossen = [];
  for (const u of roh) {
    if (u.art === "js" && vergleiche.has(u.de)) { ausgeschlossen.push({ grund: "vergleich", de: u.de, datei: u.datei }); continue; }
    const anker = u.vor + u.roh + u.nach;
    if (!map.has(anker)) map.set(anker, { ...u, hash: sha12(anker), dateien: [u.datei] });
    else if (!map.get(anker).dateien.includes(u.datei)) map.get(anker).dateien.push(u.datei);
  }
  const einheiten = [...map.values()];
  for (const u of einheiten) u.n = zaehle(b, u.vor + u.roh + u.nach);
  return { einheiten, ausgeschlossen };
}

// ── Anwenden ─────────────────────────────────────────────────────────────────
const quoteTeil = (text, q) => {
  let s = String(text).replace(/\\/g, "\\\\").replace(/\r/g, "\\r").replace(/\n/g, "\\n").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  if (q === "`") s = s.replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  else s = s.split(q).join("\\" + q);
  return s;
};
// englische Anzeige -> Rohtext für die Fundstelle
export function enRoh(e) {
  if (e.q === "html") return e.en;
  if (e.q === "attr") return e.en.replace(/"/g, "&quot;");
  if (!e.ph || !e.ph.length) return quoteTeil(e.en, e.q);
  return e.en.split(/(⟦\d+⟧)/).map((x) => { const m = /^⟦(\d+)⟧$/.exec(x); return m ? e.ph[+m[1]] : quoteTeil(x, e.q); }).join("");
}

export function allePaketeUi() {
  if (!fs.existsSync(UI_PAKETE)) return [];
  return fs.readdirSync(UI_PAKETE).filter((f) => /^\d{3}-.*\.json$/.test(f)).sort()
    .map((f) => ({ datei: f, name: f.replace(/\.json$/, ""), ...JSON.parse(fs.readFileSync(path.join(UI_PAKETE, f), "utf8")) }));
}

// Prüft eine Übersetzung; gibt Liste der Fehler zurück
const tags = (s) => (String(s).match(/<[^>]*>/g) || []).map((t) => t.replace(/\b(title|aria-label|placeholder|alt|data-tip)="[^"]*"/g, '$1=""').replace(/\s+/g, " ")).sort().join("|");
const marken = (s) => (String(s).match(/⟦\d+⟧/g) || []).sort().join("|");
const zahlenVon = (s) => (sichtbar(s).match(/\d+/g) || []).sort().join("|");
const entities = (s) => (String(s).match(/&[a-z#0-9]+;/gi) || []).filter((x) => !/^&(nbsp|amp|quot|#39|middot|mdash|ndash|hellip|rarr|larr|times);$/i.test(x)).sort().join("|");
export function pruefeUi(e, glossar) {
  const f = [];
  if (e.en == null || e.en === "") return f;
  if (marken(e.de) !== marken(e.en)) f.push("Platzhalter ⟦n⟧ verschieden");
  if (tags(e.de) !== tags(e.en)) f.push("HTML-Tags verschieden");
  if (entities(e.de) !== entities(e.en)) f.push("HTML-Entities verschieden");
  if (zahlenVon(e.de).replace(/\|/g, "") !== zahlenVon(e.en).replace(/\|/g, "") && zahlenVon(e.de) !== zahlenVon(e.en)) f.push(`Zahlen verschieden (${zahlenVon(e.de)} / ${zahlenVon(e.en)})`);
  if (e.q !== "html" && e.q !== "attr" && /^\s/.test(e.de) !== /^\s/.test(e.en)) f.push("führendes Leerzeichen verschieden");
  if (e.q !== "html" && e.q !== "attr" && /\s$/.test(e.de) !== /\s$/.test(e.en)) f.push("abschließendes Leerzeichen verschieden");
  // Restwörter (ohne deutsche Zitate mit German/DE davor)
  const rest = sichtbar(e.en).replace(/(?:German|DE)\s*[„"“'][^"“”']*["”“']/g, " ");
  if (/[äöüÄÖÜß]/.test(rest)) f.push("Umlaut im Englischen");
  // Glossar: längere Begriffe zuerst, Treffer maskieren (sonst verlangt „Graumähnen-Camp“ zusätzlich „Greymanes“)
  let deRest = e.de;
  const enKlein = e.en.toLowerCase();
  for (const [de, en] of [...(glossar || [])].sort((a, b) => b[0].length - a[0].length)) {
    if (!deRest.includes(de)) continue;
    deRest = deRest.split(de).join(" ".repeat(de.length));
    if (!enKlein.includes(en.toLowerCase())) f.push(`Glossar: „${de}“ verlangt „${en}“`);
  }
  return f;
}
export const leseGlossar = () => Object.entries(leseJson(path.join(I18N, "glossar.json"), {})).filter(([k, v]) => !k.startsWith("_") && typeof v === "string" && !v.startsWith("?"));
export { ROOT };
