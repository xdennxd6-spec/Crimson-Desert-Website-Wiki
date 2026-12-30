// parts/hauptquests.mjs — Seite "Hauptquests" (MAIN_QUESTS, 14 Abschnitte: Prolog, 12 Kapitel, Epilog).
//
// Aufbau: CTA + Hinweis (wie jede Seite) -> Warnbox mit den verpassbaren
// Quests (vorgezogen, analog side-quests.mjs und trophaeen.mjs) -> je ein <h2>
// pro Kapitel in Spielreihenfolge, darunter eine Kopfzeile mit Boss,
// Freischaltung und Kapitelwarnung, dann eine Tabelle Questname/Ausloeser/
// Voraussetzung/Belohnung.
//
// Reihenfolge: MAIN_QUESTS steht in Spielreihenfolge (Prolog -> 1..12 ->
// Epilog). Anders als bei den Nebenquests wird NICHT nach Menge sortiert --
// bei einer Story ist die Reihenfolge selbst die Information.
//
// Datenbesonderheiten:
//  - Platzhalter fuer "kein Wert" ist der Halbgeviertstrich "—", nicht das
//    "–"/"-", das ctx.helpers.has() kennt. Deshalb eine eigene isReal()-Pruefung,
//    wortgleich zu side-quests.mjs.
//  - Die Kapitelfelder boss/warn/unlock sind entweder String oder null. Ohne
//    Null-Pruefung stuende "null" auf der Seite.
//  - Quests mit conf:"medium" (Stand 06.10.2026: 8) werden als Badge ausgewiesen statt
//    verschwiegen -- Projektregel: Unsicherheit markieren, nicht glaetten.

import { dlcNeu } from "./_dlc-neu.mjs";
import { deN, deT } from "./_de.mjs";
import { loesungenSeo } from "./_loesungen.mjs";

export const SLUG = "hauptquests";
export const NAV_LABEL = "Hauptquests";
export const DEEPLINK = "/#sec=quests&tab=mq";
export const SITEMAP = { pri: "0.8", freq: "monthly" };

// Nur Klassen, die es in SHARED_CSS noch nicht gibt. Wird an SHARED_CSS angehaengt.
export const EXTRA_CSS = `
span.miss{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:8px;font-family:var(--f-mono);
font-size:var(--fs-10);font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#160a08;background:var(--red)}
span.unsure{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:8px;font-family:var(--f-mono);
font-size:var(--fs-10);font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#1a1204;background:var(--amber)}
p.warn{font-size:13.5px;color:var(--ink);background:rgba(255,90,68,.09);border-left:3px solid var(--red);
border-radius:8px;padding:11px 14px;margin:14px 0 0}
p.chapmeta{font-size:13.5px;color:var(--ink-dim);background:var(--panel-2);border:1px solid var(--line);
border-radius:10px;padding:10px 13px;margin:10px 0 0}
p.chapmeta b{color:var(--ink-hi)}
.muted{color:var(--ink-faint)}
td.q-cell{min-width:200px}
`.trim();

// Der Vollstaendigkeitstest muss exakt das zaehlen, was build() ausgibt:
// jede Hauptquest erzeugt genau eine <tr id="mq-...">-Zeile.
export function COUNT_CHECK(ctx) {
  const MAIN_QUESTS = ctx.data.MAIN_QUESTS;
  return {
    regex: /<tr id="mq-/g,
    expected: MAIN_QUESTS.reduce((n, c) => n + c.quests.length, 0),
    label: "Hauptquest-Zeilen",
  };
}

// Nummerierte Kapitel ohne Prolog und Epilog (gleiche Zaehlung wie /kapitel-guide).
const nummeriert = (MAIN_QUESTS) => MAIN_QUESTS.filter((c) => /^\d+$/.test(String(c.ch))).length;

const alleQuests = (MAIN_QUESTS) => MAIN_QUESTS.flatMap((c) => c.quests);

// Datenmengen, die die redaktionellen Texte in scripts/seo-content/ per
// Platzhalter einsetzen. Einzige Quelle ist die Datenstruktur selbst.
export function ZAHLEN(ctx) {
  const { MAIN_QUESTS } = ctx.data;
  const q = alleQuests(MAIN_QUESTS);
  return {
    anzahl: q.length,
    kapitel: nummeriert(MAIN_QUESTS),
    abschnitte: MAIN_QUESTS.length,
    verpassbar: q.filter((x) => x.miss).length,
    unsicher: q.filter((x) => x.conf === "medium").length,
    bosse: MAIN_QUESTS.filter((c) => c.boss).length,
  };
}

export function build(ctx) {
  const { MAIN_QUESTS } = ctx.data;
  const { esc, slug, breadcrumbLd } = ctx.helpers;

  // "—" ist in dieser Datenstruktur der Platzhalter fuer "kein Wert";
  // ctx.helpers.has() kennt nur "–"/"-" und wuerde ihn als Wert durchlassen.
  const isReal = (v) => {
    const t = String(v == null ? "" : v).trim();
    return t !== "" && t !== "—" && t !== "–" && t !== "-";
  };
  const cell = (v) => (isReal(v) ? esc(v) : `<span class="muted">–</span>`);

  // Kapitelueberschrift: "Kapitel 3 — Howling Hill" bzw. "Prolog — Dead of
  // Night". abschnitteAuszeichnen() schneidet die Zaehlklammer am Ende fuer
  // die id ab, die Sprungmarke bleibt daher stabil, wenn Quests dazukommen.
  const kapTitel = (c, de = true) =>
    (/^\d+$/.test(String(c.ch)) ? `Kapitel ${c.ch}` : String(c.ch)) + `: ${de ? deN(c.name) : c.name}`;

  const rowId = (c, q) => `mq-${slug(String(c.ch))}-${slug(q.q)}`;

  const row = (c, q) => {
    const missTag = q.miss ? `<span class="miss">verpassbar</span>` : "";
    const confTag = q.conf === "medium" ? `<span class="unsure">Quelle unsicher</span>` : "";
    const tip = isReal(q.tip) ? `<br><span class="muted">Tipp: ${esc(q.tip)}</span>` : "";
    return `<tr id="${esc(rowId(c, q))}">
<td class="q-cell">${esc(deN(q.q))}${missTag}${confTag}</td>
<td>${cell(q.trigger)}</td>
<td>${cell(q.prereq)}</td>
<td>${cell(q.reward)}${tip}</td>
</tr>`;
  };

  const sections = MAIN_QUESTS.map((c) => {
    // boss/warn/unlock sind String ODER null — ohne Pruefung stuende "null" da.
    const meta = [];
    if (isReal(c.boss))   meta.push(`<b>Bosskampf:</b> ${esc(deT(c.boss))}`);
    if (isReal(c.unlock)) meta.push(`<b>Schaltet frei:</b> ${esc(c.unlock)}`);
    const metaZeile = meta.length ? `<p class="chapmeta">${meta.join(" &middot; ")}</p>` : "";
    const warnZeile = isReal(c.warn) ? `<p class="warn">${esc(c.warn)}</p>` : "";

    return `<h2 data-anker="${esc(kapTitel(c, false))} (${c.quests.length})">${esc(kapTitel(c))} (${c.quests.length})</h2>
${metaZeile}
${warnZeile}
<div class="tbl-wrap"><table>
<thead><tr><th>Hauptquest</th><th>Auslöser</th><th>Voraussetzung</th><th>Belohnung</th></tr></thead>
<tbody>${c.quests.map((q) => row(c, q)).join("\n")}</tbody>
</table></div>`;
  }).join("\n");

  const q = alleQuests(MAIN_QUESTS);
  const missQ = MAIN_QUESTS.flatMap((c) => c.quests.filter((x) => x.miss).map((x) => ({ c, x })));
  const missList = missQ
    .map(({ c, x }) => `<a href="#${esc(rowId(c, x))}">${esc(deN(x.q))}</a> <span class="muted">(${esc(kapTitel(c))})</span>`)
    .join(", ");
  const unsicher = q.filter((x) => x.conf === "medium").length;
  // Die Tipps der derzeit markierten Inhalte sagen ausdruecklich "zeitweise"
  // (ConsolePulse/PowerPyx: kein dauerhafter Verlust). Der Warnsatz richtet sich
  // deshalb nach den Daten, statt pauschal "dauerhaft" zu behaupten.
  const nurZeitweise = missQ.length > 0 && missQ.every(({ x }) => /zeitweise/i.test(String(x.tip || "")));
  const missHinweis = nurZeitweise
    ? "Laut den Quellen gehen sie nicht dauerhaft verloren, sondern sind nur zeitweise verpasst oder gesperrt; Einzelheiten stehen im Tipp der jeweiligen Quest."
    : "Diese lassen sich im laufenden Durchgang dauerhaft verpassen, erledige sie vor dem jeweiligen Kapitelabschluss.";

  const body = `
<a class="cta" href="${DEEPLINK}">Interaktiven Kapitel-Guide mit Fortschritt öffnen &rarr;</a>
<p class="note">In der App hakst du jedes Kapitel ab, siehst deinen Story-Fortschritt und springst direkt zu den zugehörigen Bossen und Nebenquests.</p>
<p class="warn"><strong>${missQ.length} verpassbare Hauptquest-Inhalte:</strong> ${missList}. ${missHinweis}</p>
<p class="note">Bei ${unsicher} Quests ist die Quellenlage dünn; sie tragen den Hinweis „Quelle unsicher“ und sollten im Zweifel gegengeprüft werden.</p>
${/* LOES: Loesungen zu dieser Seite, muss vor der ersten h2 stehen (sonst eingeklappt) */ loesungenSeo(ctx.helpers, SLUG)}
${dlcNeu(ctx.helpers, {
    titel: "Neu mit Charting the Unknown: DLC-Questreihen",
    intro: "Der erste DLC bringt eigene Questreihen, die nicht zur Hauptstory oben zählen. Ein Klick führt zur Questreihe mit Start, Schritten und Belohnungen.",
    items: (ctx.helpers.extract("DLC_QUESTS") || []).map((q) => ({ name: q.name, de: q.de, info: deT(q.who), c: q.c, q: q.q, pfx: "quest" })),
  })}
${sections}`;

  const jsonld = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbLd("Hauptquests", SLUG),
      {
        "@type": "ItemList",
        name: "Alle Hauptquests in Crimson Desert",
        numberOfItems: q.length,
        itemListElement: q.map((x, i) => ({
          "@type": "ListItem", position: i + 1, name: deN(x.q),
        })),
      },
    ],
  };

  return {
    slugName: SLUG,
    // Titel/Description am 24.10.2026 nachgeschaerft (Search Console: Klickrate 2,7 % bei Position 8,2).
    // "Kapitel-Guide" stand vorher im Titel und konkurrierte mit /kapitel-guide um dieselbe Suche.
    title: `Alle ${q.length} Hauptquests in Crimson Desert: Reihenfolge & Belohnung`,
    desc: `Alle ${q.length} Hauptquests von Crimson Desert vom Prolog bis zum Epilog in Spielreihenfolge: wo jede Quest startet, was sie voraussetzt, was sie bringt und was verpassbar ist.`,
    h1: `Alle ${q.length} Hauptquests in Crimson Desert`,
    lead: `Crimson Desert hat <strong>${q.length} Hauptquests</strong>, verteilt auf <strong>${nummeriert(MAIN_QUESTS)} Kapitel</strong>, dazu Prolog und Epilog. Die Liste folgt der Spielreihenfolge und nennt zu jeder Quest Auslöser, Voraussetzung und Belohnung, dazu den Bosskampf des Kapitels.`,
    ogImage: "cd_assets/bosses/umbra-final.jpg",
    crumb: "Hauptquests",
    bodyHtml: body,
    jsonld,
  };
}
