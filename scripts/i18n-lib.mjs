// i18n-lib.mjs: gemeinsame Bausteine der englischen Fassung (seit 03.11.2026).
// Genutzt von i18n-extract.mjs, i18n-apply.mjs, i18n-check.mjs und gen-en.mjs.
//
// Kern ist ein kleiner Parser fuer die Datendateien data/dNN-*.js. Er liest die Konstanten
// (const/let/var NAME = <Literal>) als Baum aus Objekten, Arrays und Zeichenketten und merkt sich zu
// jeder Zeichenkette die genaue Position im Quelltext. So kann i18n-apply die deutschen Literale
// einzeln gegen englische tauschen, ohne Kommentare, Reihenfolge oder Code-Zeilen der Datei anzufassen.
// Alles, was kein reines Literal ist (Funktionsaufrufe, Verkettungen, Template-Strings mit ${...}),
// gilt als Code ("other") und wird nie uebersetzt.
//
// Pfade sind stabil gegen Einfuegen und Umsortieren: Array-Elemente, die Objekte sind, werden ueber ein
// eindeutiges Schluesselfeld benannt (id, key, name, ...), z. B. d01:WEAPONS[name=Tauria Curved Sword].notes.
// Nur wo es kein solches Feld gibt, steht der Index: d03:MAIN_QUESTS[4].steps[2].

import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";

export const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
export const I18N = path.join(ROOT, "i18n");
export const PAKETE = path.join(I18N, "pakete");

export const sha12 = (s) => crypto.createHash("sha1").update(String(s), "utf8").digest("hex").slice(0, 12);

export function leseJson(datei, fallback) {
  if (!fs.existsSync(datei)) return fallback;
  return JSON.parse(fs.readFileSync(datei, "utf8"));
}
export function schreibeJson(datei, obj) {
  fs.mkdirSync(path.dirname(datei), { recursive: true });
  const neu = JSON.stringify(obj, null, 1) + "\n";
  if (fs.existsSync(datei) && fs.readFileSync(datei, "utf8") === neu) return false;
  fs.writeFileSync(datei, neu, "utf8");
  return true;
}

// Datendateien in Ladereihenfolge (wie die <script src> in index.html)
export function datenDateien() {
  return fs.readdirSync(path.join(ROOT, "data")).filter((f) => /^d\d\d-.*\.js$/.test(f)).sort();
}
export const dateiKurz = (f) => /^(d\d\d)/.exec(f)[1];

// ── Tokenizer ────────────────────────────────────────────────────────────────
const PUNCT = new Set(["{", "}", "[", "]", "(", ")", ",", ":", ";"]);
export function tokens(src) {
  const out = [];
  let i = 0;
  const n = src.length;
  const vorRegex = () => {
    for (let k = out.length - 1; k >= 0; k--) {
      const t = out[k];
      if (t.typ === "op" || t.typ === "p") return !/^[)\]}]$/.test(t.v);
      if (t.typ === "id") return /^(return|typeof|case|in|of|new|delete|void|throw)$/.test(t.v);
      return false;
    }
    return true;
  };
  while (i < n) {
    const c = src[i];
    if (c === " " || c === "\t" || c === "\n" || c === "\r" || c === "﻿") { i++; continue; }
    if (c === "/" && src[i + 1] === "/") { const e = src.indexOf("\n", i); i = e < 0 ? n : e; continue; }
    if (c === "/" && src[i + 1] === "*") { const e = src.indexOf("*/", i + 2); i = e < 0 ? n : e + 2; continue; }
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < n && src[j] !== c) { if (src[j] === "\\") j++; j++; }
      out.push({ typ: "str", q: c, s: i, e: j + 1, raw: src.slice(i, j + 1) });
      i = j + 1; continue;
    }
    if (c === "`") {
      let j = i + 1, expr = false;
      while (j < n && src[j] !== "`") {
        if (src[j] === "\\") { j += 2; continue; }
        if (src[j] === "$" && src[j + 1] === "{") {
          expr = true; let tief = 1; j += 2;
          while (j < n && tief) {
            const d = src[j];
            if (d === "\\") { j += 2; continue; }
            if (d === '"' || d === "'" || d === "`") { const q = d; j++; while (j < n && src[j] !== q) { if (src[j] === "\\") j++; j++; } j++; continue; }
            if (d === "{") tief++; else if (d === "}") tief--;
            j++;
          }
          continue;
        }
        j++;
      }
      out.push({ typ: "tpl", q: "`", expr, s: i, e: j + 1, raw: src.slice(i, j + 1) });
      i = j + 1; continue;
    }
    if (c === "/" && vorRegex()) {
      let j = i + 1, klasse = false;
      while (j < n) {
        const d = src[j];
        if (d === "\\") { j += 2; continue; }
        if (d === "[") klasse = true; else if (d === "]") klasse = false;
        else if (d === "/" && !klasse) break;
        else if (d === "\n") break;
        j++;
      }
      j++;
      while (j < n && /[a-z]/i.test(src[j])) j++;
      out.push({ typ: "re", s: i, e: j, raw: src.slice(i, j) });
      i = j; continue;
    }
    if (PUNCT.has(c)) { out.push({ typ: "p", v: c, s: i, e: i + 1 }); i++; continue; }
    if (/[A-Za-z_$0-9.]/.test(c)) {
      let j = i;
      // Zahlen mit Exponent, Bezeichner, Punkt-Ketten (a.b.c) als ein Token
      while (j < n && /[A-Za-z_$0-9.]/.test(src[j])) j++;
      const v = src.slice(i, j);
      out.push({ typ: /^[0-9.]/.test(v) ? "num" : "id", v, s: i, e: j });
      i = j; continue;
    }
    // Operatoren (=, =>, +, -, ?, !, &&, ...) einzeln oder als Gruppe
    let j = i + 1;
    while (j < n && /[=+\-*%&|!<>?~^]/.test(src[j]) && /[=+\-*%&|!<>?~^]/.test(c)) j++;
    out.push({ typ: "op", v: src.slice(i, j), s: i, e: j });
    i = j;
  }
  return out;
}

// JS-Literal auswerten (eigene Repo-Daten, kein Fremdcode)
export function literalWert(raw) {
  // eslint-disable-next-line no-new-func
  return Function('"use strict";return (' + raw + ")")();
}

// ── Parser ───────────────────────────────────────────────────────────────────
const ENDE = new Set([",", "}", "]", ")", ";"]);
export function parseDaten(src) {
  const T = tokens(src);
  let p = 0;
  const istP = (t, v) => t && t.typ === "p" && t.v === v;
  const istEnde = (t) => !t || (t.typ === "p" && ENDE.has(t.v));
  function other(start) {
    p = start;
    let tief = 0;
    while (p < T.length) {
      const t = T[p];
      if (t.typ === "p") {
        if (t.v === "(" || t.v === "[" || t.v === "{") tief++;
        else if (t.v === ")" || t.v === "]" || t.v === "}") { if (tief === 0) break; tief--; }
        else if ((t.v === "," || t.v === ";") && tief === 0) break;
      } else if (tief === 0 && t.typ === "id" && /^(const|let|var|function)$/.test(t.v) && p > start) break;
      p++;
    }
    return { t: "other" };
  }
  function wert() {
    const start = p, t = T[p];
    let node = null;
    if (!t) return { t: "other" };
    if (istP(t, "{")) {
      p++;
      const entries = [];
      while (p < T.length && !istP(T[p], "}")) {
        const k = T[p];
        if (k.typ === "op" && k.v === "...") { p++; other(p); entries.push({ k: null, v: { t: "other" } }); }
        else {
          let key;
          if (k.typ === "str") key = literalWert(k.raw);
          else if (k.typ === "id" || k.typ === "num") key = k.v;
          else if (istP(k, "[")) { other(p + 1); p++; key = null; }
          else return other(start);
          p++;
          if (istP(T[p], ":")) { p++; entries.push({ k: key, v: wert() }); }
          else if (istP(T[p], ",") || istP(T[p], "}")) entries.push({ k: key, v: { t: "other" } });
          else return other(start);
        }
        if (istP(T[p], ",")) p++;
        else if (!istP(T[p], "}")) return other(start);
      }
      p++;
      node = { t: "obj", entries };
    } else if (istP(t, "[")) {
      p++;
      const items = [];
      while (p < T.length && !istP(T[p], "]")) {
        if (istP(T[p], ",")) { items.push({ t: "lit" }); p++; continue; }
        items.push(wert());
        if (istP(T[p], ",")) p++;
        else if (!istP(T[p], "]")) return other(start);
      }
      p++;
      node = { t: "arr", items };
    } else if (t.typ === "str" || (t.typ === "tpl" && !t.expr)) {
      p++;
      node = { t: "str", v: literalWert(t.raw), s: t.s, e: t.e, q: t.q };
    } else if (t.typ === "num" || (t.typ === "id" && /^(true|false|null|undefined)$/.test(t.v))) {
      p++; node = { t: "lit" };
    } else if (t.typ === "op" && (t.v === "-" || t.v === "+") && T[p + 1] && T[p + 1].typ === "num") {
      p += 2; node = { t: "lit" };
    }
    if (node && istEnde(T[p])) return node;
    return other(start);
  }
  const konst = [];
  while (p < T.length) {
    const t = T[p];
    if (t.typ === "id" && /^(const|let|var)$/.test(t.v) && T[p + 1] && T[p + 1].typ === "id" && T[p + 2] && T[p + 2].typ === "op" && T[p + 2].v === "=") {
      const name = T[p + 1].v, s = t.s;
      p += 3;
      const v = wert();
      konst.push({ name, v, s });
      if (istP(T[p], ";")) p++;
      continue;
    }
    p++;
  }
  return konst;
}

// Schluesselfelder fuer stabile Array-Pfade, in dieser Reihenfolge versucht
const SCHLUESSEL = ["id", "key", "slug", "name", "n", "title", "t", "label", "item", "q", "de"];
function arraySchluessel(items) {
  const objs = items.filter((x) => x.t === "obj");
  if (objs.length < 2 || objs.length !== items.length) return null;
  for (const f of SCHLUESSEL) {
    const werte = objs.map((o) => {
      const e = o.entries.find((x) => x.k === f);
      return e && e.v.t === "str" ? e.v.v : null;
    });
    if (werte.every((w) => w != null && w !== "")) return { f, werte };
  }
  return null;
}

// Alle Zeichenketten-Werte einer Datei mit Pfad, Feld (naechster Objektschluessel), Konstante und Position
export function zeichenketten(src, kurz) {
  const out = [];
  for (const k of parseDaten(src)) {
    const lauf = (node, pfad, feld, tiefe) => {
      if (node.t === "str") { out.push({ id: `${kurz}:${pfad}`, konst: k.name, feld, de: node.v, s: node.s, e: node.e, q: node.q, tiefe }); return; }
      if (node.t === "obj") {
        for (const en of node.entries) if (en.k != null) lauf(en.v, `${pfad}.${en.k}`, en.k, tiefe + 1);
        return;
      }
      if (node.t === "arr") {
        const sch = arraySchluessel(node.items);
        const gesehen = new Map();
        node.items.forEach((it, i) => {
          let seg;
          if (sch) {
            const w = sch.werte[i];
            const nr = (gesehen.get(w) || 0) + 1;
            gesehen.set(w, nr);
            seg = `[${sch.f}=${w}${nr > 1 ? "#" + nr : ""}]`;
          } else seg = `[${i}]`;
          lauf(it, pfad + seg, feld, tiefe + 1);
        });
      }
    };
    lauf(k.v, k.name, null, 0);
  }
  return out;
}

// Literal in derselben Anfuehrungszeichen-Art neu schreiben
export function quote(text, q) {
  let s = String(text).replace(/\\/g, "\\\\").replace(/\r/g, "\\r").replace(/\n/g, "\\n").replace(/[\u2028]/g, "\\u2028").replace(/[\u2029]/g, "\\u2029");
  if (q === "`") s = s.replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  else s = s.split(q).join("\\" + q);
  return q + s + q;
}

// ── Sprach-Heuristik ─────────────────────────────────────────────────────────
// Haeufige, eindeutig deutsche Woerter (keine, die auch englisch vorkommen wie "in", "an", "man", "will").
export const DEUTSCHE_WOERTER = new Set(`und oder nicht mit von vom zum zur im ist sind wird werden wurde wurden auf für fuer bei beim nach aus
über ueber unter durch gegen ohne auch nur noch schon sehr kein keine keinen keiner einer eine einen einem eines ein der die das den dem des
dass wenn weil als wie hier dort sich sein seine seinen ihr ihre ihren sie kann können muss müssen soll sollte bis seit laut siehe kap
kapitel stufe stufen belohnung fundort händler haendler quelle notiz waffe waffen schwert schild bogen rüstung ruestung gegner
gibt geben gefunden findet finden liegt steht zwischen danach dann zuerst immer wieder jeder jede jedes alle allem allen mehr weniger
erhält erhaelt besiegen besiegt kaufen kauft verkauft händlerin hexe quest-reihe questreihe abschließen abschliessen erledigen
nördlich südlich östlich westlich norden süden osten westen nahe neben hinter oben unten links rechts truhe kiste höhle hoehle
dorf stadt burg brücke turm insel festung lager ruine ruinen schatz sammel sammelimport belegt unbelegt bestätigt unbestaetigt
geprüft geprueft verfeinerung herstellung schmied schmiede zutaten zutat rezept rezepte heilt heilung schaden angriff verteidigung
wert werte zahl zahlen spiel spieler erst ersten zweite zweiten dritte letzte letzten neue neuen neu alt alten teil teile`.split(/\s+/).filter(Boolean));

export function istDeutsch(s) {
  const t = String(s).replace(/<[^>]+>/g, " ");
  if (/[äöüÄÖÜß]/.test(t)) return true;
  const w = t.toLowerCase().match(/[a-z]+/g) || [];
  return w.some((x) => DEUTSCHE_WOERTER.has(x));
}

// Zahlen (inkl. 1.593, 12,5, +10, 5/10/15) als Vergleichsmenge
export function zahlen(s) {
  return (String(s).replace(/<[^>]+>/g, " ").match(/\d+(?:[.,]\d+)*/g) || [])
    .map((z) => z.replace(/[.,](?=\d{3}\b)/g, "").replace(",", ".")).sort();
}
// Zahlenformat für data-en/ (24.12.2026): Felder nur aus Zahlen ("1.611", "100.000 / 5.000") und reine Wertangaben
// ("Health +1.000", "Iliya, 8 %") enthalten keinen deutschen Text und kommen deshalb in kein Paket. zahlEn setzt dort das englische
// Tausenderkomma und streicht das Leerzeichen vor % (stil.md). Unberührt bleiben Versionen (1.02.00), Datumsangaben
// (17.12.2026) und Konsolen-Builds (1.000.505).
const NUR_ZAHL = /^[^\p{L}]*$/u, WERTANGABE = /^[A-Za-z][A-Za-z ]*,? [+−-]?\d[\d.]*(?: ?%)?$/;
const TAUSENDER_DE = /(?<![\d.,])\d{1,3}(?:\.\d{3})+(?!\d|[.,]\d)/g;
export const zahlEn = (s) => (NUR_ZAHL.test(s) || WERTANGABE.test(s)
  ? s.replace(TAUSENDER_DE, (z) => (/^1\.000\.\d{3}$/.test(z) ? z : z.replace(/\./g, ","))).replace(/(\d) %/g, "$1%") : s);
export const htmlTags = (s) => (String(s).match(/<\/?[a-z][a-z0-9]*/gi) || []).map((x) => x.toLowerCase()).sort();
export const platzhalter = (s) => (String(s).match(/\$\{[^}]*\}|\{\{[^}]*\}\}|%[sd]/g) || []).sort();

// Pakete lesen (Dateiname -> Inhalt)
export function allePakete() {
  if (!fs.existsSync(PAKETE)) return [];
  return fs.readdirSync(PAKETE).filter((f) => /^\d{3}-.*\.json$/.test(f)).sort()
    .map((f) => ({ datei: f, name: f.replace(/\.json$/, ""), ...JSON.parse(fs.readFileSync(path.join(PAKETE, f), "utf8")) }));
}
