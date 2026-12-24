// i18n-extract.mjs: zieht alle sichtbaren deutschen Texte aus data/*.js in Übersetzungspakete (seit 03.11.2026).
//
// Aufruf:  node scripts/i18n-extract.mjs            Pakete anlegen bzw. nachpflegen, STATUS.json schreiben
//          node scripts/i18n-extract.mjs --trocken  nur zählen und berichten, nichts schreiben
//
// Ablauf
//  1. Jede Zeichenkette jeder Datendatei bekommt einen stabilen Pfad (scripts/i18n-lib.mjs), z. B.
//     d01:WEAPONS[name=Tauria Curved Sword].notes.
//  2. Ausschlüsse nach i18n/nicht-uebersetzen.json (Konstanten, Felder, Muster, bereits englische Texte,
//     Kollision mit Literalen in index.html). Übersprungenes steht zur Kontrolle in i18n/uebersprungen.json.
//  3. Gleiche deutsche Texte werden EIN Eintrag (id = erste Fundstelle, weitere Fundstellen in "dub").
//     Übersetzt wird später über den Hash des deutschen Textes, also überall gleich.
//  4. Pakete i18n/pakete/NNN-<bereich>.json: höchstens 60 Einträge "kurz" oder 15 Einträge "lang", nie gemischt.
//     Bestehende Pakete bleiben erhalten; neue Texte kommen in neue Pakete mit der nächsten freien Nummer.
//  5. Hash-Nachpflege: Hat sich der deutsche Text an einer Fundstelle geändert, bekommt der Eintrag im selben
//     Paket den neuen Text und Hash, "en" wird geleert (alte Übersetzung in "en_alt" als Vorlage) und das Paket
//     geht auf "offen". Fertige Übersetzungen anderer Einträge bleiben. Weggefallene Texte wandern samt
//     Übersetzung nach i18n/tm-archiv.json und werden wiederverwendet, falls der Text zurückkommt.
//
// Eintrag: { "id": "<datei>:<pfad>", "de": "...", "hash": "<sha1 12>", "art": "kurz"|"lang", "en": null,
//            "dub": ["weitere Fundstellen"] (optional), "en_alt": "..." (optional, nach Textänderung) }

import fs from "fs";
import path from "path";
import { ROOT, I18N, PAKETE, sha12, leseJson, schreibeJson, datenDateien, dateiKurz, zeichenketten, istDeutsch, allePakete } from "./i18n-lib.mjs";

const TROCKEN = process.argv.includes("--trocken");
const MAX = { kurz: 60, lang: 15 };
// Fließtext-Felder: ab 100 Zeichen "lang" (sonst gilt die Grenze 160 Zeichen)
const FLIESSTEXT = new Set(["strategy", "tip", "tipp", "steps", "notes", "note", "detail", "desc", "bio", "overview", "trigger",
  "body", "ablauf", "txt", "conflicts", "warn", "size", "loc", "source", "items", "d", "v", "info", "reward", "prereq"]);
const artVon = (de, feld) => (de.length >= 160 || (FLIESSTEXT.has(feld) && de.length >= 100) ? "lang" : "kurz");

// ── Konfiguration ────────────────────────────────────────────────────────────
const NU = leseJson(path.join(I18N, "nicht-uebersetzen.json"));
const BER = leseJson(path.join(I18N, "bereiche.json"));
const exKonst = new Set(NU.konstanten.liste);
const exKonstRe = NU.konstanten_muster.liste.map((r) => new RegExp(r));
const exFeld = new Set(Object.keys(NU.felder).filter((k) => !k.startsWith("_")));
const exFeldJe = NU.felder_je_konstante;
const exMuster = Object.entries(NU.muster).filter(([k]) => !k.startsWith("_")).map(([k, r]) => [k, new RegExp(r)]);
const kollErlaubt = new Set(NU.ausnahmen_kollision.liste);
const kollErlaubtKonst = NU.ausnahmen_kollision.konstanten || {};
const feldErlaubt = NU.felder_erlaubt_je_konstante || {};
function bereichVon(konst) {
  if (BER[konst]) return BER[konst];
  for (const [p, b] of Object.entries(BER._praefixe || {})) if (konst.startsWith(p)) return b;
  return konst.toLowerCase().replace(/_/g, "-");
}

// ── Englisches Lexikon: Spielnamen aus den Daten + Grundwortschatz ───────────
const GRUND = `a an the of and or to in on at for with from by as is are be was were it its this that these those not no yes all any
some more most less few many much one two three four five six seven eight nine ten first second third last next new old other only also
very can may must will would should has have had do does did get gets got use uses used using up down out over under into onto off
about after before between during per via vs plus x lv lvl level levels max min total each every both either neither than then
drop drops dropped boss bosses side quest quests mission missions main reward rewards crafting craft crafted recipe recipes vendor
vendors merchant merchants shop shops buy sell sold price silver gold copper iron ore ores timber chest chests cave caves ruin ruins
castle fort fortress village city town camp manor estate island islands sea port harbor harbour lake river forest mountain mountains
valley hills hill desert road bridge tower tomb temple sanctum sanctuary shrine abyss artifact artifacts core cores gear socket sockets
slot slots weapon weapons armor armour shield shields sword swords greatsword spear halberd dagger daggers bow bows axe axes mace hammer
rapier knuckles gauntlets gauntlet firearm firearms cannon pistol rifle musket staff blade blades ring rings necklace earring cloak
helm helmet gloves boots plate leather cloth chainmail attack defense defence crit critical rate damage speed stamina spirit health hp
hit hits heal healing buff debuff resist resistance fire ice lightning poison bleed frost wind earth water light dark darkness holy
cursed curse curses blood bloodbane beastbane primalbane malicebane steelbane insight swift destruction aegis fortitude fortification
transference affinity mastery yield energy drain greater lesser enhanced special unique legendary rare common epic basic standard
dlc patch hotfix update version game guide wiki map region regions area zone location locations questlog fextralife game8 powerpyx
mobalytics vulkk gamerant thegamer nerdschalk sportskeeda gaming tools th gl ign kotaku polygon steam pearl ps5 xbox pc id item items
dispatch production treasure galleon sky deliver news defeat defeated hand over talk witch witches desert melons enemies around altar
king queen lord lady sir knight knights captain commander general soldier soldiers guard guards bandit bandits pirate pirates goblin
goblins wolf wolves bear bears tiger dragon beast beasts monster monsters ancient lost forgotten fallen dead death life soul souls
storm thunder moon sun star stars night day dawn dusk shadow shadows crow crows raven black white red blue green grey gray silverbark
of the`.split(/\s+/).filter(Boolean);
const LEX = new Set(GRUND);
const woerter = (s) => String(s).replace(/<[^>]+>/g, " ").toLowerCase().match(/[a-zäöüß]+/g) || [];

// ── Literale aus index.html (Kollisionsprüfung) ──────────────────────────────
const INDEX = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const LITERALE = new Set();
for (const m of INDEX.matchAll(/'((?:[^'\\\n]|\\.){1,200})'|"((?:[^"\\\n]|\\.){1,200})"/g)) {
  const v = (m[1] ?? m[2]).replace(/\\(.)/g, "$1");
  if (/[A-Za-zÄÖÜäöüß]/.test(v)) LITERALE.add(v);
}

// ── 1.+2. Zeichenketten sammeln und filtern ──────────────────────────────────
const alle = [];
for (const f of datenDateien()) {
  const kurz = dateiKurz(f);
  for (const s of zeichenketten(fs.readFileSync(path.join(ROOT, "data", f), "utf8"), kurz)) alle.push({ ...s, datei: f });
}
// Lexikon aus den englischen Namensfeldern. Typ-, Menü- und Minispielnamen sind teils deutsch und zählen nicht;
// Wörter, die trotzdem über Namen hereinkämen, sperrt NICHT_LEX.
const LEX_FELDER = new Set(["name", "item", "npcs", "boss", "q", "built_in"]);
const LEX_OHNE = new Set(["SECTIONS", "RESSORTS", "FAV_KINDS", "ITEM_BEREICHE", "MINIGAMES", "ACHIEVEMENTS", "WEAPON_UPGRADES",
  "COLLECTIBLES", "WITCHES", "BUILD_RECIPES", "SLOT_DE"]);
const NICHT_LEX = new Set(`honig lieferung fische zuhause ermittlungs schritte schere stein papier kartenspiel ringkampf pferderennen angeln
modisch kupfererz knochen reittiere haustiere kochen elixiere kopf schuhe mantel pferd kriegspferd hirsch warzenschwein wildtier fahrzeug
kampf zug boxen sammler händler haendler hexe hexen gebiet karte
spieldaten gerechnet zugfolge nachgespielt hafen schleuse kloster harpunenschmiede kutschbock malachit`.split(/\s+/).filter(Boolean));
for (const s of alle) {
  if (LEX_FELDER.has(s.feld) && !LEX_OHNE.has(s.konst) && !istDeutsch(s.de) && !/[„“]|\bDE\b/.test(s.de)) woerter(s.de).forEach((w) => LEX.add(w));
}
for (const w of NICHT_LEX) LEX.delete(w);
// Ganze Texte, die deutsch sind, obwohl jedes Wort auch englisch vorkommt (Gift = Poison, Blitz = Lightning)
const DEUTSCH_GANZ = new Set(["an Land", "Blitz", "Gift"]);

const ueber = { konstante: 0, feld: 0, muster: 0, leer: 0, sprachneutral: [], kollision: [] };
const kandidaten = [];
for (const s of alle) {
  const de = s.de;
  if (exKonst.has(s.konst) || exKonstRe.some((r) => r.test(s.konst))) { ueber.konstante++; continue; }
  const erlaubt = feldErlaubt[s.konst] && s.feld && feldErlaubt[s.konst][s.feld];
  if (!erlaubt && ((s.feld && exFeld.has(s.feld)) || (exFeldJe[s.konst] && s.feld && exFeldJe[s.konst][s.feld]))) { ueber.feld++; continue; }
  if (!de.trim()) { ueber.leer++; continue; }
  if (exMuster.some(([, r]) => r.test(de.trim()))) { ueber.muster++; continue; }
  const w = woerter(de);
  if (!DEUTSCH_GANZ.has(de) && !/[äöüß]/i.test(de) && !istDeutsch(de) && !w.some((x) => NICHT_LEX.has(x)) && w.every((x) => x.length < 2 || LEX.has(x))) { ueber.sprachneutral.push({ id: s.id, de }); continue; }
  if (LITERALE.has(de) && !kollErlaubt.has(de) && !kollErlaubtKonst[s.konst]) { ueber.kollision.push({ id: s.id, de }); continue; }
  kandidaten.push({ id: s.id, de, hash: sha12(de), art: artVon(de, s.feld), bereich: bereichVon(s.konst) });
}

// ── 3. Dubletten zusammenfassen ──────────────────────────────────────────────
const gruppen = new Map(); // hash -> {de, hash, art, bereich, ids:[]}
for (const k of kandidaten) {
  const g = gruppen.get(k.hash);
  if (g) { g.ids.push(k.id); if (k.art === "lang") g.art = "lang"; }
  else gruppen.set(k.hash, { de: k.de, hash: k.hash, art: k.art, bereich: k.bereich, ids: [k.id] });
}

// ── 4.+5. Mit bestehenden Paketen abgleichen ─────────────────────────────────
const ARCHIV_DATEI = path.join(I18N, "tm-archiv.json");
const archiv = leseJson(ARCHIV_DATEI, {});
const STATUS_DATEI = path.join(I18N, "STATUS.json");
const altStatus = leseJson(STATUS_DATEI, { pakete: {} });
const pakete = allePakete();
const vergeben = new Set();
const idZuGruppe = new Map();
for (const g of gruppen.values()) for (const id of g.ids) idZuGruppe.set(id, g);
const geaendert = new Set();
const neuOffen = [];
let nGeaendert = 0, nEntfernt = 0, nNeu = 0;
const setzeEintrag = (e, g) => {
  e.id = g.ids.includes(e.id) ? e.id : g.ids[0];
  const dub = g.ids.filter((x) => x !== e.id);
  if (dub.length) e.dub = dub; else delete e.dub;
};
for (const p of pakete) {
  const behalten = [];
  for (const e of p.eintraege) {
    const g = gruppen.get(e.hash);
    if (g && !vergeben.has(g.hash) && g.de === e.de) {
      vergeben.add(g.hash);
      const vorher = JSON.stringify(e);
      setzeEintrag(e, g);
      if (g.art !== e.art) { neuOffen.push({ g, en_alt: e.en }); geaendert.add(p.name); continue; }
      if (JSON.stringify(e) !== vorher) geaendert.add(p.name);
      behalten.push(e);
      continue;
    }
    // Text an dieser Fundstelle geändert?
    const ng = [e.id, ...(e.dub || [])].map((id) => idZuGruppe.get(id)).find((x) => x && !vergeben.has(x.hash) && !gruppen.has(e.hash));
    if (e.en) archiv[e.hash] = { de: e.de, en: e.en };
    if (ng) {
      vergeben.add(ng.hash);
      const alt = e.en || e.en_alt || null;
      if (ng.art !== p.art) { neuOffen.push({ g: ng, en_alt: alt }); nGeaendert++; geaendert.add(p.name); continue; }
      e.de = ng.de; e.hash = ng.hash; e.art = ng.art;
      e.en = archiv[ng.hash] ? archiv[ng.hash].en : null;
      if (alt && !e.en) e.en_alt = alt; else delete e.en_alt;
      setzeEintrag(e, ng);
      behalten.push(e);
      nGeaendert++;
      geaendert.add(p.name);
    } else { nEntfernt++; geaendert.add(p.name); }
  }
  p.eintraege = behalten;
}
// Neue Gruppen (und Einträge, deren Art wechselte) in neue Pakete je Bereich und Art
for (const g of gruppen.values()) if (!vergeben.has(g.hash)) neuOffen.push({ g, en_alt: null });
let nr = pakete.reduce((m, p) => Math.max(m, parseInt(p.name.slice(0, 3), 10)), 0);
const bereichsFolge = [...new Set([...gruppen.values()].map((g) => g.bereich))];
for (const b of bereichsFolge) {
  for (const art of ["kurz", "lang"]) {
    const liste = neuOffen.filter((x) => x.g.bereich === b && x.g.art === art);
    for (let i = 0; i < liste.length; i += MAX[art]) {
      nr++;
      const name = `${String(nr).padStart(3, "0")}-${b}`;
      const eintraege = liste.slice(i, i + MAX[art]).map(({ g, en_alt }) => {
        const e = { id: g.ids[0], de: g.de, hash: g.hash, art: g.art, en: archiv[g.hash] ? archiv[g.hash].en : null };
        if (g.ids.length > 1) e.dub = g.ids.slice(1);
        if (en_alt && !e.en) e.en_alt = en_alt;
        nNeu++;
        return e;
      });
      pakete.push({ datei: name + ".json", name, bereich: b, art, eintraege });
      geaendert.add(name);
    }
  }
}
for (const p of pakete) p.art = p.art || (p.eintraege[0] && p.eintraege[0].art) || "kurz";

// ── Status ────────────────────────────────────────────────────────────────────
function statusVon(p) {
  if (!p.eintraege.length) return "leer";
  if (p.eintraege.some((e) => e.en == null || e.en === "")) return "offen";
  const alt = altStatus.pakete[p.name];
  if (geaendert.has(p.name) && alt === "fertig") return "offen";
  return alt === "fertig" || alt === "fehler" ? alt : "offen";
}
const status = { _hinweis: "Von i18n-extract (Bestand) und i18n-check (fertig/fehler) gepflegt. offen = Übersetzung fehlt oder ungeprüft.", pakete: {}, details: {}, bereiche: {}, gesamt: {}, stand: new Date().toISOString() };
const gesamt = { pakete: 0, eintraege: 0, kurz: 0, lang: 0, zeichen: 0, uebersetzt: 0, fundstellen: 0 };
for (const p of pakete.sort((a, b) => a.name.localeCompare(b.name))) {
  const st = statusVon(p);
  if (st === "leer") continue;
  const z = p.eintraege.reduce((a, e) => a + e.de.length, 0);
  const u = p.eintraege.filter((e) => e.en).length;
  const fund = p.eintraege.reduce((a, e) => a + 1 + (e.dub ? e.dub.length : 0), 0);
  status.pakete[p.name] = st;
  status.details[p.name] = { bereich: p.bereich, art: p.art, eintraege: p.eintraege.length, zeichen: z, uebersetzt: u };
  const b = (status.bereiche[p.bereich] = status.bereiche[p.bereich] || { pakete: 0, pakete_kurz: 0, pakete_lang: 0, kurz: 0, lang: 0, zeichen: 0, uebersetzt: 0, fertig: 0 });
  b.pakete++; b["pakete_" + p.art]++; b[p.art] += p.eintraege.length; b.zeichen += z; b.uebersetzt += u; if (st === "fertig") b.fertig++;
  gesamt.pakete++; gesamt.eintraege += p.eintraege.length; gesamt[p.art] += p.eintraege.length; gesamt.zeichen += z; gesamt.uebersetzt += u; gesamt.fundstellen += fund;
}
status.gesamt = gesamt;

// ── Schreiben ─────────────────────────────────────────────────────────────────
const bericht = `extract: ${alle.length} Zeichenketten, ${kandidaten.length} zu übersetzen (${gruppen.size} ohne Dubletten); `
  + `übersprungen: Konstante ${ueber.konstante}, Feld ${ueber.feld}, Muster ${ueber.muster}, leer ${ueber.leer}, `
  + `sprachneutral ${ueber.sprachneutral.length}, Kollision ${ueber.kollision.length}\n`
  + `Pakete: ${gesamt.pakete} (${gesamt.kurz} kurz, ${gesamt.lang} lang, ${gesamt.zeichen} Zeichen), neu ${nNeu}, geändert ${nGeaendert}, entfernt ${nEntfernt}`;
console.log(bericht);
if (TROCKEN) process.exit(0);
fs.mkdirSync(PAKETE, { recursive: true });
let nGeschrieben = 0;
for (const p of pakete) {
  const ziel = path.join(PAKETE, p.name + ".json");
  if (!p.eintraege.length) { if (fs.existsSync(ziel)) { fs.unlinkSync(ziel); nGeschrieben++; } continue; }
  const inhalt = { paket: p.name, bereich: p.bereich, art: p.art, eintraege: p.eintraege };
  if (schreibeJson(ziel, inhalt)) nGeschrieben++;
}
// Status nur neu schreiben, wenn sich außer dem Zeitstempel etwas ändert
const ohneStand = (o) => JSON.stringify({ ...o, stand: "" });
if (ohneStand(status) !== ohneStand(altStatus)) schreibeJson(STATUS_DATEI, status);
schreibeJson(ARCHIV_DATEI, archiv);
schreibeJson(path.join(I18N, "uebersprungen.json"), {
  _hinweis: "Kontrollliste von i18n-extract: nicht übersetzte Zeichenketten. sprachneutral = alle Wörter schon englisch; kollision = wortgleich als Literal in index.html (Code könnte vergleichen). Zahlen für konstante/feld/muster/leer nur als Summe.",
  summen: { konstante: ueber.konstante, feld: ueber.feld, muster: ueber.muster, leer: ueber.leer, sprachneutral: ueber.sprachneutral.length, kollision: ueber.kollision.length },
  kollision: ueber.kollision, sprachneutral: ueber.sprachneutral,
});
console.log(`geschrieben: ${nGeschrieben} Paketdatei(en), STATUS.json, uebersprungen.json`);
