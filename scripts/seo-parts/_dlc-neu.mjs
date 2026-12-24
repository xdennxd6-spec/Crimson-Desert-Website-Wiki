// Baustein "Neu mit Charting the Unknown" (01.11.2026) fuer die Themen-Seiten (waffen, ruestungen, accessoires,
// abyss-cores, bosse, mounts, hauptquests). Kein Seitenmodul: gen-seo.mjs importiert die Seitenmodule einzeln,
// diese Datei (Unterstrich) wird nur von dort und aus den Modulen benutzt.
//
// dlcNeu(h, o) -> HTML oder "" (keine Eintraege)
//   h = { esc, slug } aus ctx.helpers bzw. gen-seo.mjs
//   o = { titel, intro, items:[{ name, de?, info?, c?, q?, pfx?, href? }], mehr? }
//       pfx  = Anker-Praefix der Zeile auf /charting-the-unknown (dlc-<pfx>-<slug>, siehe rid() dort)
//       href = eigener Anker auf derselben Seite (z. B. "#mount-..."), hat Vorrang vor pfx
//       c/q  = Beleg-Vermerk wie in d12 (c:"unb"/"nb", q = Quelle); erscheint als grauer Vermerk
// Die Liste ist bewusst <ul>, keine Tabelle: die COUNT_CHECKs der Seiten zaehlen <tr>/<article>, nicht <li>.
// Der Abschnitt steht im Wrapper id="dlc" (Sprungziel /waffen#dlc usw.); die h2 bekommt ihren Anker wie alle
// anderen ueber abschnitteAuszeichnen() und erscheint damit in der Sprungleiste der Seite.

import { deN, deT } from "./_de.mjs";

export const DLC_NAME = "Charting the Unknown";

// Themen aus WIKI_THEMEN (data/d12-dlc.js, 24.12.2026) für die SEO-Seiten, dieselben Einträge wie in der App (_thBody in
// js/app-02-core.js). h = ctx.helpers, cat = Platz, st = Überschriftenstufe des Titels (2 oder 3). Ohne Einträge "".
// Keine ids, kein <article>, Datenzeilen mit Klasse: die COUNT_CHECKs (<tr id=…, <tr><td, <article …) zählen hier nichts mit.
export function themenSeo(h, cat, st = 2) {
  const { esc, extract } = h;
  let alle = [];
  try { alle = extract("WIKI_THEMEN"); } catch { return ""; }
  const flag = (c, q) => `<span class="ctu-flag">${esc((c === "nb" ? "nicht belegt" : "unbestätigt") + (q ? ": " + q : ""))}</span>`;
  const val = (x) => {
    if (x == null || x === "") return "";
    if (Array.isArray(x)) return x.map(val).filter(Boolean).join(" ");
    const o = typeof x === "object" ? x : { v: x }, c = o.c || "ok", t = esc(deT(String(o.v)));
    return c === "ok" ? t : `<span class="ctu-${c}">${t}${c === "nb" && /nicht belegt/i.test(String(o.v)) ? "" : " " + flag(c, o.q)}</span>`;
  };
  const eintrag = (x) => (x && typeof x === "object" && x.name
    ? `<strong>${esc(deN(x.name))}</strong>${x.c && x.c !== "ok" ? " " + flag(x.c, x.q) : ""}${x.d != null ? " " + val(x.d) : ""}` : val(x));
  const quellen = (q) => [].concat(q).map((s) => (s && s.url
    ? `<a href="${esc(s.url)}" rel="nofollow noopener noreferrer" target="_blank">${esc(s.t)}</a>` : esc(s && s.t || s))).join(" &middot; ");
  const abschnitt = (a) => (a.ueberschrift ? `\n<h${st + 1} class="ctu-h">${esc(deT(a.ueberschrift))}</h${st + 1}>` : "")
    + (a.text != null ? [].concat(a.text).map((x) => `\n<p>${val(x)}</p>`).join("") : "")
    + (a.liste && a.liste.length ? `\n<ul class="ctu-list">${a.liste.map((x) => `<li>${eintrag(x)}</li>`).join("")}</ul>` : "")
    + (a.tabelle ? `\n<div class="tbl-wrap"><table>
<thead><tr>${a.tabelle.kopf.map((k) => `<th>${esc(deT(k))}</th>`).join("")}</tr></thead>
<tbody>${a.tabelle.zeilen.map((z) => `<tr class="th-z">${z.map((x) => `<td>${eintrag(x)}</td>`).join("")}</tr>`).join("\n")}</tbody>
</table></div>` : "");
  return alle.filter((e) => e && e.cat === cat).map((e) => `\n<h${st}${st > 2 ? ' class="ctu-h"' : ""}>${esc(deT(e.t))}</h${st}>${
    e.lead ? `\n<p class="note">${val(e.lead)}</p>` : ""}${(e.abschnitte || []).map(abschnitt).join("")}${
    e.q ? `\n<p class="ctu-src">Quellen: ${quellen(e.q)}</p>` : ""}`).join("");
}

export function dlcNeu(h, o) {
  const { esc, slug } = h;
  const items = (o.items || []).filter((e) => e && e.name);
  if (!items.length) return "";
  const flag = (e) => (e.c && e.c !== "ok"
    ? ` <span class="ctu-flag">${esc((e.c === "nb" ? "nicht belegt" : "unbestätigt") + (e.q ? ": " + e.q : ""))}</span>` : "");
  // info darf wie in d12 ein Wertobjekt {v,c,q} oder eine Liste sein; gezeigt wird nur der Text, gekuerzt
  const txt = (x) => (x == null ? "" : Array.isArray(x) ? x.map(txt).filter(Boolean).join(" ")
    : typeof x === "object" ? txt(x.v) : String(x).trim());
  const kurz = (s) => (s.length > 120 ? s.slice(0, s.lastIndexOf(" ", 117) > 60 ? s.lastIndexOf(" ", 117) : 117) + " …" : s);
  const li = (e) => {
    const href = e.href || (e.pfx ? `/charting-the-unknown#dlc-${e.pfx}-${slug(e.name)}` : "");
    const nm = `<strong>${esc(deN(e.name))}</strong>${e.de ? ` (${esc(e.de)})` : ""}`;
    const info = kurz(txt(e.info));
    return `<li>${href ? `<a href="${esc(href)}">${nm}</a>` : nm}${info ? `<span class="dlc-neu-i">${esc(info)}</span>` : ""}${flag(e)}</li>`;
  };
  return `<div class="dlc-neu" id="dlc">
<h2>${esc(o.titel)} (${items.length})</h2>
${o.intro ? `<p class="note">${o.intro}</p>\n` : ""}<ul class="dlc-neu-l">${items.map(li).join("\n")}</ul>
<p class="note">${o.mehr || ""}Alles Neue aus dem DLC (Schiffe, Inseln, Tauchen, Quests, Bosse und Ausrüstung) steht gesammelt auf der Seite <a href="/charting-the-unknown">${DLC_NAME}</a>.</p>
</div>`;
}
