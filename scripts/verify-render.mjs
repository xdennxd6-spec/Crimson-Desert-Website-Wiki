// Prüft die GERENDERTE Fassung aller Seiten aus sitemap.xml, so wie Googlebot sie nach dem Ausführen der
// Skripte sieht (verify-seo prüft nur die Dateien). Anlass: Der Suchindex wurde ab dem 16.11.2026 im Leerlauf
// vorab gebaut und schrieb dafür alle Bereiche in jede Seite. Google bekam 6,5 MB fast gleichen Text und
// brach vor dem eigenen Inhalt der Seite ab.
//
//   node scripts/verify-render.mjs                     Arbeitsstand prüfen
//   node scripts/verify-render.mjs --alt origin/main   js/app-02-core.js aus diesem Git-Stand ausliefern
//   node scripts/verify-render.mjs --core <datei>      js/app-02-core.js durch diese Datei ersetzen
//   node scripts/verify-render.mjs --nur hexen,bosse   nur diese Adressen (leerer Name oder "/" = Startseite)
//   node scripts/verify-render.mjs --json <datei>      Messwerte zusätzlich als JSON schreiben
//   node scripts/verify-render.mjs --tmp <ordner>      Ordner für das Chrome-Profil (wird am Ende gelöscht)
//
// Je Adresse drei frische Aufrufe ohne Nutzeraktion: Handy (412x915) und Handybreite mit sehr hohem Fenster wie beim
// Googlebot (412x12000), beide 6 s nach load, dazu PC (1280x900), 3 s nach load. Am Handy und am PC wird auch der
// Layout-Sprung (CLS) gemessen, ungedrosselt. Dazu die Suche nach "Umbra" am PC-Fenster auf zwei Wegen: erst Fokus, dann
// tippen, und über einen Querverweis, der das Feld selbst füllt. Beide müssen denselben Suchindex ergeben.
// Keine npm-Pakete, kein Zugriff ins Netz: eigener Server auf 127.0.0.1, fremde Adressen sind gesperrt.
// Chrome liegt woanders? Umgebungsvariable CHROME setzen. Exit 1 bei Fehlern.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { execFileSync, spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CORE = "js/app-02-core.js";
const PARALLEL = 4;
const WARTEN_MS = 6000;
const LADE_MS = 60000;
// Grenzen nach Messung vom 27.12.2026 (33 Adressen, beide Fenster). Ohne Vorab-Aufbau des Suchindex: 0,36 bis
// 1,71 Mio. Zeichen, nur /ruestungen 3,16 Mio. (eigener Umfang, der Block steht dort ab 2,52 Mio.).
// Mit Vorab-Aufbau (626cbdd0): 12,6 bis 13,1 Mio. auf jeder Seite.
const MAX_ZEICHEN = 2_000_000;
// Eigene Grenze mit Grund: Auf /ruestungen stehen alle 567 Rüstungskarten im Dokument (3,16 Mio.), das ist der eigene
// Inhalt der Seite. Mit fremden Bereichen wären es über 13 Mio., der alte Fehler fällt also weiter auf.
const EIGENE_GRENZE = { "/ruestungen": 3_400_000 };
// Google wertet CLS ab 0,1 als verbesserungswürdig und über 0,25 als schlecht.
const MAX_CLS = 0.1;
// Altfehler, schon im Stand 626cbdd0: Diese Seiten öffnen beim Laden einen Eintrag weit unten in der Liste (&go=…) und
// scrollen hin, während sich Karten darüber noch in der Höhe ändern. Der Wert schwankt je Lauf zwischen 0 und 2,6.
// Er wird gemeldet, zählt aber nicht als Fehler. Nach einer Reparatur von cdGo hier streichen.
const CLS_NUR_HINWEIS = new Set(["/der-weg-jenseits-des-sandsturms", "/uralter-tempel", "/jenseits-der-raender"]);
// Kürzester Block: /uralter-tempel mit 512 Wörtern
const MIN_BLOCK_WOERTER = 150;
const SUCHWORT = "Umbra";
const SUCHSEITE = "/hexen";

// ── Aufrufoptionen ────────────────────────────────────────────────────────────
const opt = {};
for (let i = 2; i < process.argv.length; i++) {
  const m = /^--(alt|core|nur|json|tmp)(?:=(.*))?$/.exec(process.argv[i]);
  const wert = m && (m[2] ?? process.argv[++i]);
  if (!m || wert === undefined) { console.error(`Unbekannte oder unvollständige Option: ${m ? "--" + m[1] : process.argv[i]}`); process.exit(2); }
  opt[m[1]] = wert;
}
if (opt.alt && opt.core) { console.error("--alt und --core schließen sich aus"); process.exit(2); }
let coreErsatz = null;
if (opt.alt) coreErsatz = execFileSync("git", ["show", `${opt.alt}:${CORE}`], { cwd: ROOT, maxBuffer: 64 * 1024 * 1024 });
if (opt.core) coreErsatz = fs.readFileSync(opt.core);

// ── Adressen und erwarteter Bereich ───────────────────────────────────────────
let adressen = [...fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (!adressen.length) { console.error("sitemap.xml enthält keine Adressen"); process.exit(1); }
if (opt.nur !== undefined) {
  const nur = opt.nur.split(",").map((s) => "/" + s.trim().replace(/^\//, ""));
  const fremd = nur.filter((u) => !adressen.includes(u));
  if (fremd.length) { console.error(`Nicht in sitemap.xml: ${fremd.join(", ")}`); process.exit(2); }
  adressen = adressen.filter((u) => nur.includes(u));
}
function dateiZu(u) {
  const rel = u === "/" ? "/index.html" : u;
  for (const c of [rel, rel + ".html"]) {
    const f = path.normalize(path.join(ROOT, c));
    if (f.startsWith(ROOT + path.sep) && fs.statSync(f, { throwIfNoEntry: false })?.isFile()) return f;
  }
  return null;
}
// Der Bereich, in dem der Block im Quelltext steht, ist der Bereich, der offen sein muss.
function erwarteterBereich(u) {
  if (u === "/") return "sec-start";
  const f = dateiZu(u);
  if (!f) return null;
  const html = fs.readFileSync(f, "utf8");
  const i = html.indexOf('<aside class="seo-more"');
  if (i < 0) return null;
  const ids = [...html.slice(0, i).matchAll(/<section\b[^>]*\bid="(sec-[a-z0-9-]+)"/g)];
  return ids.length ? ids.at(-1)[1] : null;
}

// ── Kleiner Server: Adressen ohne .html wie auf dem Server, API gibt es lokal nicht ──
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".webmanifest": "application/manifest+json", ".xml": "application/xml", ".svg": "image/svg+xml", ".webp": "image/webp", ".avif": "image/avif", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".ico": "image/x-icon", ".woff2": "font/woff2" };
const fehlendeDateien = new Set();
let coreAbrufe = 0;
const server = http.createServer((req, res) => {
  let u;
  try { u = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400); return res.end(); }
  if (u.startsWith("/api/")) { res.writeHead(404, { "content-type": "application/json" }); return res.end("{}"); }
  const f = dateiZu(u);
  if (!f) { fehlendeDateien.add(u); res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": MIME[path.extname(f).toLowerCase()] || "application/octet-stream" });
  if (u === "/" + CORE) { coreAbrufe++; if (coreErsatz) return res.end(coreErsatz); }
  fs.createReadStream(f).on("error", () => res.destroy()).pipe(res);
});

// ── Chrome über das DevTools-Protokoll ────────────────────────────────────────
const schlafe = (ms) => new Promise((r) => setTimeout(r, ms));
function findeChrome() {
  const orte = [process.env.CHROME, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe", "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"];
  const c = orte.find((p) => p && fs.existsSync(p));
  if (!c) throw new Error("Chrome nicht gefunden, Pfad in der Umgebungsvariable CHROME angeben");
  return c;
}
const profilBasis = path.resolve(opt.tmp || path.join(ROOT, "..", "_tmp-verify-render"));
fs.mkdirSync(path.dirname(profilBasis), { recursive: true });
const profil = fs.mkdtempSync(profilBasis + "-");
let chrome, ws, naechste = 0;
const offen = new Map(), hoerer = new Map();
function sende(method, params = {}, sessionId, ms = 90000) {
  return new Promise((ok, nein) => {
    const id = ++naechste;
    const t = setTimeout(() => { offen.delete(id); nein(new Error(`${method}: keine Antwort nach ${ms / 1000} s`)); }, ms);
    offen.set(id, { ok: (r) => { clearTimeout(t); ok(r); }, nein: (e) => { clearTimeout(t); nein(e); } });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
}
async function starteChrome() {
  chrome = spawn(findeChrome(), ["--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profil}`, "--no-first-run", "--no-default-browser-check", "--disable-extensions", "--disable-sync", "--disable-background-networking", "--disable-component-update", "--mute-audio",
    // Vier Seiten laufen gleichzeitig, keine darf als Hintergrundseite gebremst werden
    "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows",
    "--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const adr = await new Promise((ok, nein) => {
    let s = "";
    const t = setTimeout(() => nein(new Error("Chrome startet nicht: " + s.slice(0, 300))), 30000);
    chrome.stderr.on("data", (d) => { s = (s + d).slice(-20000); const m = /DevTools listening on (ws:\S+)/.exec(s); if (m) { clearTimeout(t); ok(m[1]); } });
    chrome.on("error", (e) => { clearTimeout(t); nein(e); });
    chrome.on("exit", (c) => { clearTimeout(t); nein(new Error(`Chrome beendet (Code ${c}): ${s.slice(0, 300)}`)); });
  });
  ws = new WebSocket(adr);
  await new Promise((ok, nein) => { ws.onopen = ok; ws.onerror = () => nein(new Error("Verbindung zu Chrome fehlgeschlagen")); });
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id) { const p = offen.get(m.id); offen.delete(m.id); if (p) m.error ? p.nein(new Error(m.error.message)) : p.ok(m.result); }
    else hoerer.get(m.sessionId)?.(m.method, m.params);
  };
  ws.onclose = () => { for (const p of offen.values()) p.nein(new Error("Verbindung zu Chrome abgebrochen")); offen.clear(); };
}
async function raeumeAuf() {
  server.close(); server.closeAllConnections?.();
  if (chrome && chrome.exitCode === null) {
    const weg = new Promise((r) => chrome.once("exit", r));
    if (ws?.readyState === 1) sende("Browser.close").catch(() => {});
    await Promise.race([weg, schlafe(5000)]);
    if (chrome.exitCode === null) { chrome.kill(); await Promise.race([weg, schlafe(3000)]); }
  }
  try { fs.rmSync(profil, { recursive: true, force: true, maxRetries: 20, retryDelay: 250 }); }
  catch (e) { console.error(`Hinweis: ${profil} ließ sich nicht löschen (${e.code})`); }
}

// Öffnet eine Adresse in einem frischen Browserkontext (leerer Speicher), wartet auf load und ruft dann fn.
async function mitSeite(u, { breite, hoehe, mobil, ua }, fn) {
  const { browserContextId } = await sende("Target.createBrowserContext");
  let sessionId;
  try {
    const { targetId } = await sende("Target.createTarget", { url: "about:blank", browserContextId });
    ({ sessionId } = await sende("Target.attachToTarget", { targetId, flatten: true }));
    const s = (m, p, ms) => sende(m, p, sessionId, ms);
    const jsFehler = new Set();
    let geladen;
    const load = new Promise((r) => { geladen = r; });
    hoerer.set(sessionId, (m, p) => {
      let text = null;
      if (m === "Page.loadEventFired") geladen(true);
      else if (m === "Inspector.targetCrashed") { jsFehler.add("Seite abgestürzt"); geladen(true); }
      else if (m === "Runtime.exceptionThrown") { const d = p.exceptionDetails; text = `${d.exception?.description || d.exception?.value || d.text} (${(d.url || "").replace(/^https?:\/\/[^/]+/, "")}:${d.lineNumber + 1})`; }
      else if (m === "Runtime.consoleAPICalled" && p.type === "error") text = "console.error: " + p.args.map((a) => a.value ?? a.description ?? "").join(" ");
      // Die API (Zähler, Abgleich) gibt es lokal nicht
      if (text && !/\/api\//.test(text)) jsFehler.add(text.replace(/\s+/g, " ").slice(0, 220));
    });
    await Promise.all([s("Page.enable"), s("Runtime.enable"), s("Network.enable")]);
    await s("Network.setBypassServiceWorker", { bypass: true });
    await s("Emulation.setFocusEmulationEnabled", { enabled: true });
    await s("Emulation.setDeviceMetricsOverride", { width: breite, height: hoehe, deviceScaleFactor: 1, mobile: !!mobil });
    if (mobil) await s("Emulation.setTouchEmulationEnabled", { enabled: true });
    await s("Page.addScriptToEvaluateOnNewDocument", { source: `(${beobachteCls})()` });
    if (ua) await s("Emulation.setUserAgentOverride", { userAgent: ua });
    const nav = await s("Page.navigate", { url: basis + u });
    if (nav.errorText) throw new Error(`Laden fehlgeschlagen: ${nav.errorText}`);
    if (!await Promise.race([load, schlafe(LADE_MS).then(() => false)])) throw new Error(`kein load nach ${LADE_MS / 1000} s`);
    const werte = async (ausdruck) => {
      const r = await s("Runtime.evaluate", { expression: ausdruck, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error("Messung: " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text).slice(0, 200));
      return r.result.value;
    };
    return await fn({ s, werte, jsFehler });
  } finally {
    hoerer.delete(sessionId);
    await sende("Target.disposeBrowserContext", { browserContextId }).catch(() => {});
  }
}

// Läuft vor allen Skripten der Seite: CLS nach Googles Regel (größtes Fenster: höchstens 5 s lang, Pausen unter 1 s)
function beobachteCls() {
  let summe = 0, start = 0, letzter = 0;
  window.__cls = 0;
  window.__clsQuellen = [];
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) {
      if (e.hadRecentInput) continue;
      if (summe && e.startTime - letzter < 1000 && e.startTime - start < 5000) summe += e.value;
      else { summe = e.value; start = e.startTime; }
      letzter = e.startTime;
      window.__cls = Math.max(window.__cls, summe);
      window.__clsQuellen.push({ wert: e.value, zeit: Math.round(e.startTime), was: e.sources.slice(0, 3).map((q) => { const n = q.node?.nodeType === 1 ? q.node : q.node?.parentElement; return n ? n.tagName.toLowerCase() + (n.id ? "#" + n.id : "") + (typeof n.className === "string" && n.className ? "." + n.className.trim().split(/\s+/)[0] : "") + ` (y ${Math.round(q.previousRect.y)} -> ${Math.round(q.currentRect.y)}, Höhe ${Math.round(q.previousRect.height)} -> ${Math.round(q.currentRect.height)})` : "?"; }) });
    }
  }).observe({ type: "layout-shift", buffered: true });
}

// Läuft in der Seite
function messeSeite() {
  const zaehle = (wurzel) => {
    let n = 0, t;
    const w = document.createTreeWalker(wurzel, NodeFilter.SHOW_TEXT);
    while ((t = w.nextNode())) if (!t.parentElement?.closest("script,style,noscript,template")) n += (t.data.match(/[\p{L}\p{N}][\p{L}\p{N}\-'’]*/gu) || []).length;
    return n;
  };
  const html = document.documentElement.outerHTML;
  const block = document.querySelector("aside.seo-more");
  const start = html.indexOf('<aside class="seo-more');
  return {
    cls: window.__cls ?? null,
    clsQuellen: (window.__clsQuellen || []).sort((a, b) => b.wert - a.wert).slice(0, 3),
    zeichen: html.length,
    woerter: zaehle(document.body),
    knoten: document.querySelectorAll("*").length,
    aktiv: [...document.querySelectorAll(".sec")].filter((x) => getComputedStyle(x).display !== "none").map((x) => x.id),
    bloecke: document.querySelectorAll("aside.seo-more").length,
    blockIn: block?.closest(".sec")?.id ?? null,
    blockSichtbar: block ? block.checkVisibility() : false,
    blockWoerter: block ? zaehle(block) : 0,
    blockPos: start,
    blockEnde: start < 0 ? -1 : start + block.outerHTML.length,
  };
}

function bewerte(u, m) {
  const f = [];
  if (m.fehler) return [m.fehler];
  const soll = erwarteterBereich(u), grenze = EIGENE_GRENZE[u] ?? MAX_ZEICHEN;
  if (m.zeichen > grenze) f.push(`outerHTML ${m.zeichen.toLocaleString("de-DE")} Zeichen, erlaubt ${grenze.toLocaleString("de-DE")}`);
  // Das hohe Fenster ist kein echtes Gerät, dort zählt CLS nicht
  if (m.fenster !== "hoch" && !(m.cls <= MAX_CLS) && !CLS_NUR_HINWEIS.has(u)) f.push(`Layout-Sprung CLS ${m.cls?.toFixed(3) ?? "nicht gemessen"}, erlaubt ${MAX_CLS} (${m.clsQuellen.map((q) => `${q.wert.toFixed(3)} nach ${q.zeit} ms: ${q.was.join(", ")}`).join(" | ")})`);
  if (!soll) f.push("erwarteter Bereich nicht bestimmbar (Datei oder Block fehlt im Quelltext)");
  else if (m.aktiv.length !== 1 || m.aktiv[0] !== soll) f.push(`offener Bereich ${m.aktiv.join("+") || "keiner"}, erwartet ${soll}`);
  if (u !== "/") {
    if (!m.bloecke) f.push("Block seo-more fehlt");
    else {
      if (m.bloecke > 1) f.push(`Block seo-more ${m.bloecke}-mal vorhanden`);
      if (!m.aktiv.includes(m.blockIn)) f.push(`Block seo-more steht in ${m.blockIn || "keinem Bereich"}, nicht im offenen`);
      else if (!m.blockSichtbar) f.push("Block seo-more ist unsichtbar");
      if (m.blockWoerter < MIN_BLOCK_WOERTER) f.push(`Block seo-more hat nur ${m.blockWoerter} Wörter`);
    }
  }
  for (const e of m.jsFehler) f.push("JS-Fehler: " + e);
  return f;
}

// Kennwerte des Suchindex, läuft in der Seite
const INDEX_WERTE = `(()=>{if(typeof _SRES==='undefined'||!_SRES)return null;const r=_sresFind(${JSON.stringify(SUCHWORT)});return {eintraege:_SRES.list.length,treffer:r.hits.length,erster:r.hits[0]?r.hits[0].e.sec+' / '+r.hits[0].e.label:'-'};})()`;
async function pruefeQuerverweis() {
  return mitSeite(SUCHSEITE, { breite: 1280, hoehe: 900 }, async ({ werte }) => {
    await schlafe(1500);
    // Wie die Querverweise in der App: Feld füllen und suchen, ohne vorherigen Fokus
    await werte(`(()=>{document.getElementById('si').value=${JSON.stringify(SUCHWORT)};doSearch(${JSON.stringify(SUCHWORT)});})()`);
    let r;
    const t = Date.now();
    do { await schlafe(200); r = await werte(INDEX_WERTE); } while (!r && Date.now() - t < 25000);
    const feld = await werte("document.getElementById('si').value");
    if (feld !== SUCHWORT) throw new Error(`Suchfeld nach dem Aufbau "${feld}" statt "${SUCHWORT}"`);
    return r;
  });
}
async function pruefeSuche() {
  return mitSeite(SUCHSEITE, { breite: 1280, hoehe: 900 }, async ({ s, werte, jsFehler }) => {
    await schlafe(1500);
    const vorher = await werte("typeof _SRES!=='undefined'&&!!_SRES");
    const fokus = await werte("(()=>{const i=document.getElementById('si');if(!i)return false;i.focus();return document.activeElement===i;})()");
    if (!fokus) return { fehler: ["Suchfeld #si fehlt oder nimmt keinen Fokus an"] };
    // Der Aufbau beginnt 60 ms nach dem Fokus bei leerem Feld
    for (const t = Date.now(); !await werte("!!_SRES") && Date.now() - t < 25000;) await schlafe(100);
    const t0 = Date.now();
    await s("Input.insertText", { text: SUCHWORT });
    let r;
    do {
      await schlafe(200);
      r = await werte(`(()=>{const h=[...document.querySelectorAll('#sres .sres-hit[data-i]')];return {treffer:h.length,passend:h.filter(x=>x.textContent.toLowerCase().includes(${JSON.stringify(SUCHWORT.toLowerCase())})).length,zaehler:(document.getElementById('scnt')?.textContent||'').trim()};})()`);
    } while (!r.passend && Date.now() - t0 < 25000);
    const fehler = [...jsFehler].map((e) => "JS-Fehler: " + e);
    if (!r.passend) fehler.unshift(`Suche "${SUCHWORT}" liefert keine passenden Treffer (${r.treffer} Treffer, Zähler "${r.zaehler}")`);
    return { ...r, ms: Date.now() - t0, vorher, index: await werte(INDEX_WERTE), fehler };
  });
}

// ── Ablauf ────────────────────────────────────────────────────────────────────
let basis, fehlerZahl = 0;
const t0 = Date.now();
const ergebnisse = [];
process.once("SIGINT", () => raeumeAuf().finally(() => process.exit(130)));
try {
  await new Promise((ok, nein) => server.once("error", nein).listen(0, "127.0.0.1", ok));
  basis = `http://127.0.0.1:${server.address().port}`;
  await starteChrome();
  const { product } = await sende("Browser.getVersion");
  const kern = `Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${product.split("/")[1]} Mobile Safari/537.36`;
  const FENSTER = {
    handy: { breite: 412, hoehe: 915, mobil: true, ua: kern },
    pc: { breite: 1280, hoehe: 900 },
    hoch: { breite: 412, hoehe: 12000, mobil: true, ua: kern + " (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" },
  };
  console.log(`verify-render: ${adressen.length} Adressen, Skript ${opt.alt ? `aus ${opt.alt}` : opt.core ? `aus ${opt.core}` : "aus dem Arbeitsstand"}, ${product}`);
  const liste = adressen.flatMap((u) => Object.keys(FENSTER).map((fenster) => ({ u, fenster })));
  let i = 0;
  await Promise.all(Array.from({ length: PARALLEL }, async () => {
    while (i < liste.length) {
      const { u, fenster } = liste[i++];
      let m;
      try {
        m = await mitSeite(u, FENSTER[fenster], async ({ werte, jsFehler }) => {
          await schlafe(fenster === "pc" ? 3000 : WARTEN_MS);
          const w = await werte(`(${messeSeite})()`);
          return { ...w, jsFehler: [...jsFehler] };
        });
      } catch (e) { m = { fehler: e.message }; }
      ergebnisse.push({ seite: u, fenster, ...m, maengel: bewerte(u, { ...m, fenster }) });
    }
  }));
  const rang = (e) => adressen.indexOf(e.seite) * 3 + Object.keys(FENSTER).indexOf(e.fenster);
  ergebnisse.sort((a, b) => rang(a) - rang(b));
  const z = (n, b) => String(n ?? "-").padStart(b);
  console.log(`\n${"Adresse".padEnd(36)}${"Fenster".padEnd(8)}${z("Zeichen", 9)}${z("Wörter", 8)}${z("Knoten", 8)}${z("Block ab", 10)}${z("Blockw.", 8)}${z("CLS", 7)}  offener Bereich`);
  for (const e of ergebnisse) {
    console.log(`${e.seite.padEnd(36)}${e.fenster.padEnd(8)}${z(e.zeichen, 9)}${z(e.woerter, 8)}${z(e.knoten, 8)}${z(e.blockPos >= 0 ? e.blockPos : "-", 10)}${z(e.blockWoerter, 8)}${z(e.fenster === "hoch" ? "-" : e.cls?.toFixed(3), 7)}  ${e.aktiv?.join("+") || "-"}${e.maengel.length ? "  FEHLER" : ""}`);
  }
  for (const e of ergebnisse) for (const t of e.maengel) { fehlerZahl++; console.log(`  FEHLER ${e.seite} (${e.fenster}): ${t}`); }

  for (const e of ergebnisse) if (CLS_NUR_HINWEIS.has(e.seite) && e.fenster !== "hoch" && e.cls > MAX_CLS) console.log(`  Hinweis ${e.seite} (${e.fenster}): bekannter Layout-Sprung CLS ${e.cls.toFixed(3)}, siehe CLS_NUR_HINWEIS`);

  let suche;
  try { suche = await pruefeSuche(); } catch (e) { suche = { fehler: [e.message] }; }
  if (!suche.fehler.length) console.log(`\nSuche "${SUCHWORT}" auf ${SUCHSEITE}: ${suche.passend} passende Treffer angezeigt, Zähler "${suche.zaehler}", nach ${suche.ms} ms (Index vor dem Fokus schon gebaut: ${suche.vorher ? "ja" : "nein"})`);
  if (suche.index) {
    try {
      const quer = await pruefeQuerverweis(), a = JSON.stringify(suche.index), b = JSON.stringify(quer);
      suche.querverweis = quer;
      if (a !== b) suche.fehler.push(`Suchindex hängt vom Weg ab: nach Fokus ${a}, nach Querverweis ${b}`);
      else console.log(`Suchindex auf beiden Wegen gleich: ${quer.eintraege} Einträge, ${quer.treffer} Treffer, zuerst ${quer.erster}`);
    } catch (e) { suche.fehler.push("Querverweis: " + e.message); }
  } else if (!suche.fehler.length) suche.fehler.push("Suchindex fehlt nach der Suche");
  for (const t of suche.fehler) { fehlerZahl++; console.log(`  FEHLER Suche auf ${SUCHSEITE}: ${t}`); }

  if (!coreAbrufe) { fehlerZahl++; console.log(`  FEHLER ${CORE} wurde von keiner Seite geladen, die Messung sagt nichts aus`); }
  if (fehlendeDateien.size) console.log(`Hinweis: lokal nicht gefunden: ${[...fehlendeDateien].slice(0, 10).join(", ")}${fehlendeDateien.size > 10 ? ` und ${fehlendeDateien.size - 10} weitere` : ""}`);
  if (opt.json) fs.writeFileSync(opt.json, JSON.stringify({ ergebnisse, suche }, null, 1));
  const max = Math.max(...ergebnisse.map((e) => e.zeichen || 0));
  console.log(`\n${fehlerZahl ? `${fehlerZahl} Fehler` : "OK"}: ${ergebnisse.length} Messungen in ${Math.round((Date.now() - t0) / 1000)} s, größte Seite ${max.toLocaleString("de-DE")} Zeichen`);
} catch (e) {
  fehlerZahl++;
  console.error("FEHLER verify-render: " + e.message);
} finally {
  await raeumeAuf();
}
process.exit(fehlerZahl ? 1 : 0);
