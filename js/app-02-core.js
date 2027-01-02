
// Robustes localStorage-JSON-Lesen: korrupte Eintraege duerfen die Seite nicht crashen
function lsJson(key,fallback){
  try{
    const raw=localStorage.getItem(key);
    if(raw==null)return fallback;
    const v=JSON.parse(raw);
    return v==null?fallback:v;
  }catch(e){
    console.warn('lsJson: korrupter Eintrag für',key,'— Fallback genutzt',e);
    return fallback;
  }
}
function lsSet(key,val){try{localStorage.setItem(key,val);return true;}catch(e){console.warn('lsSet',key,e);try{_errToast('Fortschritt konnte nicht gespeichert werden — privater Modus oder Speicher voll.');}catch(_){}return false;}}
// Boss-Umbenennungen: gespeicherten Fortschritt (abgehakt, Notizen, Bewertungen, Versuche, Favoriten) alt→neu
// migrieren. Idempotent, läuft bei jedem Laden — also auch nach Import/Sync, die die Seite neu laden.
const BOSS_RENAMES={"Avatar of Umbra":"Myurdin, the Avatar of Umbra","Thunder Tank":"Thunder Crusher","Cloud Fortress Orbian":"Flying Fortress Orbian"};
(function migrateBossRenames(){
  try{
    const ren=n=>BOSS_RENAMES[n]||n, hit=a=>Array.isArray(a)&&a.some(n=>BOSS_RENAMES[n]);
    const done=lsJson('cd_bosses',null);
    if(hit(done))lsSet('cd_bosses',JSON.stringify([...new Set(done.map(ren))]));
    ['cd_boss_notes','cd_boss_ratings','cd_boss_attempts'].forEach(k=>{
      const o=lsJson(k,null);
      if(!o||typeof o!=='object'||Array.isArray(o)||!hit(Object.keys(o)))return;
      Object.keys(BOSS_RENAMES).forEach(a=>{if(a in o){const b=BOSS_RENAMES[a];if(!(b in o))o[b]=o[a];delete o[a];}});
      lsSet(k,JSON.stringify(o));
    });
    const f=lsJson('cd_favs',null);
    if(f&&typeof f==='object'&&hit(f.boss)){f.boss=[...new Set(f.boss.map(ren))];lsSet('cd_favs',JSON.stringify(f));}
    // Zuletzt angesehen (Seitenleiste): Einträge {kind:'boss',name,sec} mitziehen, sonst öffnet ein alter Eintrag eine Suche nach dem Altnamen
    const rc=lsJson('cd_recent',null);
    if(Array.isArray(rc)&&rc.some(x=>x&&x.kind==='boss'&&BOSS_RENAMES[x.name])){
      const seen=new Set();
      lsSet('cd_recent',JSON.stringify(rc.map(x=>x&&x.kind==='boss'&&BOSS_RENAMES[x.name]?{...x,name:BOSS_RENAMES[x.name]}:x).filter(x=>{const k=(x&&x.kind)+'|'+(x&&x.name);if(seen.has(k))return false;seen.add(k);return true;})));
    }
  }catch(e){console.warn('migrateBossRenames',e);}
})();
// Nebenquest-Umbenennungen: gespeicherten Fortschritt (cd_sq_done = Liste der q-Namen) alt→neu migrieren. Idempotent, läuft bei jedem Laden.
const SQ_RENAMES={"Sigil-Mount-System — Freischaltung (Übersicht)":"Sigil of Solidarity (Mount-System-Übersicht)","Legendary Wolf — Silver Fang (Bossduell gegen den Schwarzen Wolf 'Black Fang')":"Legendary Wolf","White Bear (Legendär-Tier, Pailune)":"White Bear","Snowwhite Deer (Legendär-Tier, Pailune)":"Snowwhite Deer","The Sport Hunter — Icicle Edge Alpine Ibex (Boss Moren)":"The Sport Hunter","Master of the Wetlands — Rock Tusk Warthog (Boss Ravok)":"Master of the Wetlands"};
(function migrateSQRenames(){
  try{
    const d=lsJson('cd_sq_done',null);
    if(Array.isArray(d)&&d.some(n=>SQ_RENAMES[n]))lsSet('cd_sq_done',JSON.stringify([...new Set(d.map(n=>SQ_RENAMES[n]||n))]));
  }catch(e){console.warn('migrateSQRenames',e);}
})();
// Waffen-Umbenennungen/Zusammenlegungen: gespeicherte Waffen-Namen (cd_wep = abgehakt, cd_favs.weapon) alt→neu migrieren.
// 03.10.2026: Dublette "Rhonid Shield" entfernt, gleicher Gegenstand wie "Rhonid Large Shield" (questlog 290509). Idempotent, läuft bei jedem Laden.
// 07.10.2026: zehn große Schilde auf ihren Spielnamen "… Large Shield" umbenannt (questlog large-shields).
const WEAPON_RENAMES={"Rhonid Shield":"Rhonid Large Shield","Demenissian Soldier's Shield":"Demenissian Soldier's Large Shield","Gilliam Shield":"Gilliam Large Shield","Lanford Shield":"Lanford Large Shield","Legion Spearmen's Shield":"Legion Spearmen's Large Shield","Lifsoth Shield":"Lifsoth Large Shield","Lucon Shield":"Lucon Large Shield","Reinforced Warspike Shield":"Reinforced Warspike Large Shield","Rekel Shield":"Rekel Large Shield","Thalwynd Shield":"Thalwynd Large Shield","Thorny Warspike Shield":"Thorny Warspike Large Shield","Longsword of the Void":"Longsword of Void"};
(function migrateWeaponRenames(){
  try{
    const ren=n=>WEAPON_RENAMES[n]||n, hit=a=>Array.isArray(a)&&a.some(n=>WEAPON_RENAMES[n]);
    const d=lsJson('cd_wep',null);
    if(hit(d))lsSet('cd_wep',JSON.stringify([...new Set(d.map(ren))]));
    const f=lsJson('cd_favs',null);
    if(f&&typeof f==='object'&&hit(f.weapon)){f.weapon=[...new Set(f.weapon.map(ren))];lsSet('cd_favs',JSON.stringify(f));}
    // Zuletzt angesehen: Waffen-Eintraege {kind:'weapon',name,sec} mitziehen, sonst oeffnet ein alter Eintrag eine Suche nach dem Altnamen
    const rc=lsJson('cd_recent',null);
    if(Array.isArray(rc)&&rc.some(x=>x&&x.kind==='weapon'&&WEAPON_RENAMES[x.name])){
      const seen=new Set();
      lsSet('cd_recent',JSON.stringify(rc.map(x=>x&&x.kind==='weapon'&&WEAPON_RENAMES[x.name]?{...x,name:WEAPON_RENAMES[x.name]}:x).filter(x=>{const k=(x&&x.kind)+'|'+(x&&x.name);if(seen.has(k))return false;seen.add(k);return true;})));
    }
  }catch(e){console.warn('migrateWeaponRenames',e);}
})();
// Skill-Umbenennungen (Oongka, 04.10.2026): gespeicherte Skill-Favoriten (cd_favs.skill) alt→neu migrieren. Idempotent, läuft bei jedem Laden.
const SKILL_RENAMES={"Rage (Super Armor State)":"Rage","Explosive Strike — Charge":"Explosive Strike","Slash (Oongka)":"Slash","Falling Palm (Center-Skill)":"Falling Palm"};
(function migrateSkillRenames(){
  try{
    const ren=n=>SKILL_RENAMES[n]||n, hit=a=>Array.isArray(a)&&a.some(n=>SKILL_RENAMES[n]);
    const f=lsJson('cd_favs',null);
    if(f&&typeof f==='object'&&hit(f.skill)){f.skill=[...new Set(f.skill.map(ren))];lsSet('cd_favs',JSON.stringify(f));}
    // Zuletzt angesehen: Skill-Einträge {kind:'skill',name,sec} mitziehen, sonst öffnet ein alter Eintrag eine Suche nach dem Altnamen
    const rc=lsJson('cd_recent',null);
    if(Array.isArray(rc)&&rc.some(x=>x&&x.kind==='skill'&&SKILL_RENAMES[x.name])){
      const seen=new Set();
      lsSet('cd_recent',JSON.stringify(rc.map(x=>x&&x.kind==='skill'&&SKILL_RENAMES[x.name]?{...x,name:SKILL_RENAMES[x.name]}:x).filter(x=>{const k=(x&&x.kind)+'|'+(x&&x.name);if(seen.has(k))return false;seen.add(k);return true;})));
    }
  }catch(e){console.warn('migrateSkillRenames',e);}
})();
// Rüstungs-Umbenennungen (07.10.2026): Demeniss/Demenissian an questlog angeglichen (Item 1001532 bzw. 1001557).
// Rüstungen haben derzeit keinen Favoriten-Knopf und landen nicht in cd_recent; die Migration sichert cd_favs.armor
// und cd_recent-Einträge {kind:'armor'} trotzdem ab (Altdaten, Import). Idempotent, läuft bei jedem Laden.
const ARMOR_RENAMES={"Demeniss Elite Uniform Leather Armor":"Demenissian Elite Uniform Leather Armor","Demenissian Elite Uniform Leather Boots":"Demeniss Elite Uniform Leather Boots","Plate Armor of the Void":"Plate Armor of Void","Plate Helmet of the Void":"Plate Helm of Void","Plate Cloak of the Void":"Plate Cloak of Void","Plate Gloves of the Void":"Plate Gloves of Void","Plate Boots of the Void":"Plate Boots of Void"};
(function migrateArmorRenames(){
  try{
    const ren=n=>ARMOR_RENAMES[n]||n, hit=a=>Array.isArray(a)&&a.some(n=>ARMOR_RENAMES[n]);
    const f=lsJson('cd_favs',null);
    if(f&&typeof f==='object'&&hit(f.armor)){f.armor=[...new Set(f.armor.map(ren))];lsSet('cd_favs',JSON.stringify(f));}
    const rc=lsJson('cd_recent',null);
    if(Array.isArray(rc)&&rc.some(x=>x&&x.kind==='armor'&&ARMOR_RENAMES[x.name])){
      const seen=new Set();
      lsSet('cd_recent',JSON.stringify(rc.map(x=>x&&x.kind==='armor'&&ARMOR_RENAMES[x.name]?{...x,name:ARMOR_RENAMES[x.name]}:x).filter(x=>{const k=(x&&x.kind)+'|'+(x&&x.name);if(seen.has(k))return false;seen.add(k);return true;})));
    }
  }catch(e){console.warn('migrateArmorRenames',e);}
})();
// Cresset-Tracker (cd_cr_tracker, Werte je Region): Die Region-Obergrenzen wurden an die game8-Liste angepasst (11/9/13/7/20 statt 13/10/9/7/21, Summe weiter 60).
// Werte ueber der neuen Obergrenze einer Region werden gekappt und auf Regionen mit freiem Platz verteilt, damit die Gesamtzahl erhalten bleibt
// (Achievement 'pilgrim' haengt an der Summe 60; cd_ach_unlocked bleibt ohnehin unangetastet). Idempotent (danach liegt jeder Wert <= Cap), laeuft bei jedem Laden.
(function migrateCressetCaps(){
  try{
    const d=lsJson('cd_cr_tracker',null);
    if(!d||typeof d!=='object'||Array.isArray(d)||typeof CRESSET_REGIONS==='undefined')return;
    const o={};let over=0,ch=false;
    CRESSET_REGIONS.forEach(r=>{
      let v=parseInt(d[r.key],10);if(!(v>=0))v=0;
      if(v>r.cap){over+=v-r.cap;v=r.cap;ch=true;}
      o[r.key]=v;
    });
    if(!ch)return;
    CRESSET_REGIONS.forEach(r=>{const take=Math.min(over,r.cap-o[r.key]);if(take>0){o[r.key]+=take;over-=take;}});
    lsSet('cd_cr_tracker',JSON.stringify(o));
  }catch(e){console.warn('migrateCressetCaps',e);}
})();
// Globale Fehler-Auffangnetze: Seite soll nie kommentarlos kaputt wirken
function _errToast(msg){
  const t=document.getElementById('toast');
  if(!t)return;
  t.textContent=msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer=setTimeout(()=>{t.classList.remove('show');t.textContent='Kopiert!';},4000);
}
window.addEventListener('error',e=>{
  console.error('Unerwarteter Fehler:',e.error||e.message);
  _errToast('Hoppla — ein Teil der Seite hat einen Fehler. Details in der Konsole (F12).');
});
window.addEventListener('unhandledrejection',e=>{
  console.error('Unbehandelte Promise-Rejection:',e.reason);
});















// Prolog-Kap.3: Walkthrough-Ausbau 2026-06-10 (Quellen: PowerPyx-Einzelquest-Walkthroughs, game8, Fextralife;
// 2-3 Quellen je Quest). Schema je Quest: {q,trigger,prereq,reward,miss,tip,conf} wie FAC_DATA.
// Korrekturen ggue. altem Namensregister: 'Heart Beyond Borders' (war 'Hearts...'), 'Rebellion or Revolution'
// (war '...of...'), Kap.2 +4 Quests (Awestruck, Trial After Trial, The Man Trapped in the Mire, Missing
// Companion), Kap.3 +3 Quests (Scattered Comrades, Rumors from the Sawmill, A Gentle Touch).
// Kap.4-Epilog: Walkthrough-Ausbau 2026-06-11 (gleiche Quellen/Schema; PowerPyx-Questliste massgeblich).
// Register-Korrekturen: K4 +2 Quests, K6 +4, K7 +6, K8 +3, K9 +6; K10 'Clockwork Insect'+'Clash' -> eine
// Quest 'Clockwork Insect Clash'; K11 'Cloud Castle'+'Orbian' -> 'Cloud Fortress Orbian'; Epilog-Reihenfolge
// nach PowerPyx. Metadaten-Fixes: K4-Boss Tenebrum (nicht Kearush -> K5), K6-Boss ohne Tenebrum, K8-MISSABLE-
// Warnung ersetzt (Greymanes-Fraktionsquests, nicht verpassbar), K11-PoNR-Warnung ersetzt (kein PoNR belegt).




// Damiane — strukturierte Skill-Daten (fuer Skill-Tree-Graph)

// Oongka — strukturierte Skill-Daten (fuer Skill-Tree-Graph)


// Lokale Boss-Bilder (cd_assets/bosses/) als primary, questlog-CDN als Fallback (BOSS_IMGS_CDN)
// Defekte lokale Bilder (Priscus, Black Fang waren Placeholder) → direkt questlog-CDN als primary

// questlog-CDN-Fallback fuer alle Bosse mit gefundener NPC-ID (onerror cascade)

// Optionales Zweitbild pro Boss: das Kartenbild bleibt, per Button laesst sich
// ein alternatives Artwork einblenden (Hover-Preview) bzw. gross oeffnen (Modal).
// Sir Catfish: das Kartenbild ist questlogs Knowledge-Icon des *Fisches* Catfish
// (gleicher Name, eigener Knowledge-Eintrag) — bewusst behalten, das echte
// Boss-Artwork liegt unter dem internen Namen "Crogg the Catfish Man".

// Fallback auf die originalen Fextralife-URLs, falls ein lokal gespiegeltes WebP fehlt.
function _fexFb(el){
  const m=(el.getAttribute("src")||"").match(/^cd_assets\/(?:weapons\/fex|bosses\/fex|mounts\/ig)\/(.+)\.webp$/);
  if(!m)return false;
  const v=FEX_FB[m[1]];
  if(!v)return false;
  const p=v.split("|");
  el.src=FEX_IMG_PREFIX+p[0]+"/"+m[1]+"."+(p[1]||"png");
  return true;
}

// questlog-CDN-Fallbacks fuer die lokal gespiegelten Core-Icons




// ===== THEMES =====
function setTheme(t){
  document.documentElement.setAttribute('data-theme',t);
  lsSet('cd_theme',t);
  document.querySelectorAll('.theme-btn[data-theme-set]').forEach(b=>{
    b.classList.toggle('active',b.dataset.themeSet===t);
  });
  const themeColors={dark:'#0a0b12',amoled:'#000000',sepia:'#10121c'};
  const mt=document.querySelector('meta[name="theme-color"]');
  if(mt&&themeColors[t])mt.setAttribute('content',themeColors[t]);
}
function applyStoredTheme(){
  const t=localStorage.getItem('cd_theme')||'dark';
  setTheme(t);
}
function cycleTheme(){
  const order=['dark','sepia','amoled'];
  const cur=document.documentElement.getAttribute('data-theme')||'dark';
  const next=order[(order.indexOf(cur)+1)%order.length];
  setTheme(next);
}

// ===== HELP MODAL =====
function openHelp(){
  document.getElementById('help-overlay').classList.add('show');
}
function closeHelp(){
  document.getElementById('help-overlay').classList.remove('show');
}

// ===== RANDOM BOSS =====
function randomBoss(){
  if(!Array.isArray(BOSSES)||!BOSSES.length)return;
  const b=BOSSES[Math.floor(Math.random()*BOSSES.length)];
  const m=document.getElementById('rb-modal');
  const img=BOSS_IMGS[b.name];
  m.innerHTML=`<div class="rb-box">
    <button class="rb-close" onclick="document.getElementById('rb-modal').classList.remove('show');modalFocusClose()" aria-label="Schließen">✕</button>
    ${img?`<img class="rb-img" src="${img}" alt="${escHtml(deN(b.name))}" loading="lazy">`:''}
    <div class="rb-body">
      <div class="rb-name">${escHtml(deN(b.name))}</div>
      <div class="rb-meta">
        <span class="tag tg">${escHtml(deT(b.region))||'?'}</span>
        ${b.chapter?`<span class="tag tx">Kap. ${b.chapter}</span>`:''}
        ${b.quest?`<span class="tag tr">${escHtml(deN(b.quest))}</span>`:''}
      </div>
      <div style="font-size:var(--fs-11);color:var(--dim);margin-bottom:4px">Blitz-Konter/Schnelles Ausweichen</div>
      <div style="font-size:12px;color:var(--gold);margin-bottom:11px">${escHtml(deT(b.parry_or_dodge))||'–'}</div>
      <div style="font-size:var(--fs-11);color:var(--dim);margin-bottom:4px">Strategie</div>
      <div class="rb-strategy">${escHtml(deT(b.strategy))||'–'}</div>
      ${(()=>{const lore=BOSS_LORE[b.name];if(!lore||!lore.desc||!lore.desc.trim())return '';return `<div class="boss-lore" style="margin-top:11px;cursor:default">
        <div class="boss-lore-hd"><span>📖 NPC-Lore${lore.faction?' · <span class="boss-lore-faction">'+facWappenImg(lore.faction)+deT(lore.faction).replace(/"/g,'&quot;')+'</span>':''}</span><a href="https://questlog.gg/crimson-desert/en/db/npc/${lore.id}" target="_blank" rel="noopener" class="boss-lore-ext">questlog ↗</a></div>
        <div style="font-style:italic">${escHtml(lore.desc)}</div>
      </div>`;})()}
      <button class="rb-rerollbtn" style="margin-top:12px" onclick="randomBoss()">🎲 Nochmal würfeln</button>
    </div>
  </div>`;
  m.classList.add('show');
}

// ===== TOOLTIP SYSTEM =====
function _initTooltips(){
  const float=document.getElementById('tt-float');
  if(!float)return;
  let hideT=null,tw=0,th=0,mx=0,my=0,raf=0;
  // Anker steht auf 0/0, bewegt wird nur per transform: kein Layout je Mausbewegung mehr
  // (vorher left/top plus getBoundingClientRect in jedem mousemove). Die Größe wird beim Inhaltswechsel gemessen.
  const place=(x,y)=>{
    float.style.transform='translate3d('+Math.max(8,Math.min(x+14,window.innerWidth-tw-12))+'px,'+Math.max(8,Math.min(y+16,window.innerHeight-th-12))+'px,0)';
  };
  // Inhalt neu aufbauen: .tt-in ist bei jedem Zielwechsel ein neues Element, dadurch startet die weiche
  // Einblendung (wie die Textfenster, cdFoldIn/cdxPop) erneut, statt dass der Text hart tauscht.
  const fill=(el,hint)=>{
    const title=el.dataset.tipTitle||'';
    float.innerHTML='<div class="tt-in">'+(title?`<div class="tt-title">${title}</div>`:'')+`<div class="tt-body">${el.dataset.tip||''}</div>`+(hint?`<div class="tt-body" style="opacity:.7;margin-top:6px">${hint}</div>`:'')+'</div>';
    float.classList.add('show');
    float.setAttribute('aria-hidden','false');
    tw=float.offsetWidth;th=float.offsetHeight;
    float._tipEl=el;
  };
  document.addEventListener('mouseover',e=>{
    const el=e.target.closest('[data-tip]');
    if(!el)return;
    clearTimeout(hideT);
    // Gleicher Knoten (nur Kind gewechselt): nur nachführen, Inhalt und Einblendung nicht neu anstoßen.
    if(float._tipEl===el&&float.classList.contains('show')){place(e.clientX,e.clientY);return;}
    fill(el);
    // Position sofort aus dem mouseover setzen, nicht erst beim nächsten mousemove (war der Sprung aus 0/0).
    place(e.clientX,e.clientY);
  });
  document.addEventListener('mousemove',e=>{
    if(!float.classList.contains('show'))return;
    mx=e.clientX;my=e.clientY;
    if(!raf)raf=requestAnimationFrame(()=>{raf=0;place(mx,my);});
  });
  document.addEventListener('mouseout',e=>{
    if(!e.target.closest('[data-tip]'))return;
    hideT=setTimeout(()=>{
      float.classList.remove('show');
      float.setAttribute('aria-hidden','true');
      float._tipEl=null;
    },80);
  });
  // Tooltip am Element platzieren (Tastaturfokus und Touch kennen keine Mausposition)
  const showAt=(el,hint)=>{
    clearTimeout(hideT);
    fill(el,hint);
    const r=el.getBoundingClientRect();
    float.style.transform='translate3d('+Math.max(8,Math.min(r.left,window.innerWidth-tw-12))+'px,'+Math.max(8,Math.min(r.bottom+8,window.innerHeight-th-12))+'px,0)';
  };
  const hideNow=()=>{clearTimeout(hideT);float.classList.remove('show');float.setAttribute('aria-hidden','true');float._tipEl=null;};
  // Tastatur: Querverweise (.xref, role="link" tabindex="0") zeigen den Tooltip bei Fokus; Enter/Leertaste folgt dem Verweis
  document.addEventListener('focusin',e=>{const el=e.target.closest&&e.target.closest('.xref[data-tip]');if(el&&e.target===el)showAt(el);});
  document.addEventListener('focusout',e=>{if(e.target.closest&&e.target.closest('.xref'))hideT=setTimeout(hideNow,80);});
  document.addEventListener('keydown',e=>{
    if(e.key!=='Enter'&&e.key!==' ')return;
    const el=e.target.closest&&e.target.closest('.xref');
    if(el&&e.target===el){e.preventDefault();el.click();}
  });
  // Touch (kein Hover): Der erste Tap auf einen Querverweis zeigt den Tooltip lesbar am Element, erst der zweite Tap
  // innerhalb von 6 s folgt dem Verweis. Capture-Phase, damit weder das eingebaute onclick noch ein klickbarer Elternknoten feuert.
  let tapEl=null,tapT=null;
  document.addEventListener('click',e=>{
    // detail===0: Tastatur-Aktivierung (Enter/Leertaste) oder programmatischer click() folgt dem Verweis immer sofort
    if(e.detail===0||!window.matchMedia('(hover: none)').matches)return;
    const el=e.target.closest&&e.target.closest('.xref[data-tip]');
    if(!el){if(tapEl){tapEl=null;clearTimeout(tapT);hideNow();}return;}
    if(tapEl===el){tapEl=null;clearTimeout(tapT);hideNow();return;}
    e.stopPropagation();e.preventDefault();
    tapEl=el;
    showAt(el,'Nochmal tippen zum Öffnen');
    clearTimeout(tapT);
    tapT=setTimeout(()=>{tapEl=null;hideNow();},6000);
  },true);
}

// ===== CROSS-REFERENCE: Skills + Bosse + Lore-Begriffe linkbar =====
// Lore-Begriffe → springen in Secrets-Section

let _xrefMap=null;
// Skill-Namen, die zu allgemein für automatische Textverlinkung sind (kommen als Teilwort/Attackenname in Fließtext vor,
// z. B. „Whirling Slash“, „Slash-Combos“): bleiben in .skills (Tooltip, Favoriten, trackRecent), aber ohne Textlink.
const _XREF_NOLINK=new Set(['Slash']);
// Deutsche Anzeigenamen, die im Fließtext gewöhnliche Wörter sind: kein automatischer Link.
const _XREF_DE_NOLINK=new Set(['Waffe','Wurf','Stab']);
function _buildXrefMap(){
  if(_xrefMap)return _xrefMap;
  _xrefMap={skills:{},bosses:{},lore:{},skillVariants:{}};
  // Skill-Index aus Kliff + Damiane + Oongka
  // Gleichnamige Skills (43 Namen): in .skills gewinnt Kliff, dann Damiane, dann Oongka;
  // skillVariants merkt alle Träger, damit der Tooltip die Gleichnamigkeit zeigen kann.
  const _var=(s,ch)=>{(_xrefMap.skillVariants[s.name]=_xrefMap.skillVariants[s.name]||[]).push({ch,s});};
  [KLIFF_STAMINA,KLIFF_SPIRIT,KLIFF_HEALTH].forEach(tree=>{
    tree.forEach(s=>{_xrefMap.skills[s.name]=s;_var(s,'Kliff');});
  });
  if(typeof DAMIANE_SKILLS!=='undefined')DAMIANE_SKILLS.forEach(s=>{if(!_xrefMap.skills[s.name])_xrefMap.skills[s.name]=s;_var(s,'Damiane');});
  if(typeof OONGKA_SKILLS!=='undefined')OONGKA_SKILLS.forEach(s=>{if(!_xrefMap.skills[s.name])_xrefMap.skills[s.name]=s;_var(s,'Oongka');});
  // Boss-Index
  BOSSES.forEach(b=>{_xrefMap.bosses[b.name]=b;});
  // Lore-Begriffe
  Object.entries(LORE_TERMS).forEach(([k,v])=>{_xrefMap.lore[k]=v;});
  // Sortiert nach Länge desc — längere Namen zuerst matchen (verhindert "Force Palm" → "Force Palm Expertise" wird zerschnitten)
  _xrefMap.skillNames=Object.keys(_xrefMap.skills).sort((a,b)=>b.length-a.length);
  _xrefMap.bossNames=Object.keys(_xrefMap.bosses).sort((a,b)=>b.length-a.length);
  _xrefMap.loreNames=Object.keys(_xrefMap.lore).sort((a,b)=>b.length-a.length);
  // Ein kombinierter Matcher für alle Typen (ein Durchlauf, siehe linkifyXrefs).
  // Reihenfolge der Alternativen = Priorität: Skills > Bosse > Lore, innerhalb eines Typs längster Name zuerst.
  // Ein Name, der in mehreren Typen vorkommt, zählt nur beim ersten (typeOf). Apostroph auch als &#39; (escHtml-Eingaben).
  // _XREF_NOLINK: Skill-Namen ohne automatischen Textlink (siehe Konstante vor _buildXrefMap).
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/'/g,"(?:'|&#39;)");
  const typeOf=Object.create(null),alts=[];
  _xrefMap.deKey=Object.create(null);
  // Freitexte stehen jetzt deutsch: je Name auch die deutsche Anzeige erkennen, der Sprung nutzt weiter den englischen Schlüssel.
  const mitDe=names=>{const v=names.slice();names.forEach(n=>{const d=deN(n);if(d&&d!==n&&!_xrefMap.deKey[d]&&!_XREF_DE_NOLINK.has(d)){_xrefMap.deKey[d]=n;v.push(d);}});return v.sort((a,b)=>b.length-a.length);};
  [['skill',_xrefMap.skillNames],['boss',_xrefMap.bossNames],['lore',_xrefMap.loreNames]].forEach(([t,names])=>mitDe(names).forEach(n=>{
    if(typeOf[n]||(t==='skill'&&typeof _XREF_NOLINK!=='undefined'&&_XREF_NOLINK.has(_xrefMap.deKey[n]||n)))return;typeOf[n]=t;alts.push(esc(n));
  }));
  _xrefMap.typeOf=typeOf;
  _xrefMap.re=new RegExp('(?<![\\p{L}\\p{N}_])(?:'+alts.join('|')+')(?![\\p{L}\\p{N}_])','gu');
  return _xrefMap;
}

function _xrefSpan(name,tipBody,tipTitle,action,extraClass){
  const safeAttr=s=>String(s||'').replace(/"/g,'&quot;');
  const safeJS=s=>String(s||'').replace(/'/g,"\\'").replace(/"/g,'&quot;');
  // stopPropagation: Treffer liegen auch in klickbaren Eltern (Roadmap-Task, Boss-Lore-Box) — deren onclick darf den Sprung nicht überschreiben.
  return `<span class="xref${extraClass?' '+extraClass:''}" role="link" tabindex="0" data-tip="${safeAttr(tipBody)}" data-tip-title="${safeAttr(tipTitle)}" onclick="event.stopPropagation();${action}">${name}</span>`;
}

// Tooltip-Text eines Skills. Gleichnamige Skills (Kliff/Damiane/Oongka) werden benannt, damit nicht still Kliffs Werte für alle gelten.
function _xrefSkillTip(name,m){
  const sk=m.skills[name],vs=m.skillVariants[name]||[];
  const first=(vs[0]&&vs[0].ch)||'Kliff';
  let tip=`${vs.length>1||first!=='Kliff'?first+' · ':''}Voraussetzung: ${deT(sk.prereq)||'–'}<br>Effekt: ${deT(sk.effect)||'–'}`;
  if(vs.length>1){
    const others=vs.slice(1),differs=others.some(v=>v.s.prereq!==sk.prereq||v.s.effect!==sk.effect);
    tip+=`<br>Gleichnamig bei ${others.map(v=>v.ch).join(', ')}${differs?' — Werte weichen ab':''}`;
  }
  return tip;
}

function linkifyXrefs(text){
  if(!text||typeof text!=='string')return text||'';
  const m=_buildXrefMap();
  const safeJS=s=>String(s||'').replace(/'/g,"\\'").replace(/"/g,'&quot;');
  const link=hit=>{
    const name0=hit.replace(/&#39;/g,"'"),name=m.deKey[name0]||name0,zeig=m.deKey[name0]?hit:deN(name);
    const type=m.typeOf[name];
    if(type==='skill')return _xrefSpan(zeig,_xrefSkillTip(name,m),deN(name),`showSec('skills');document.getElementById('si').value='${safeJS(name)}';doSearch('${safeJS(name)}')`,'xref-skill');
    if(type==='boss'){
      const b=m.bosses[name];
      const tipBody=`${deT(b.region||'').replace(/"/g,'&quot;')}${b.chapter?' · Kap. '+b.chapter:''}<br>${deT(b.parry_or_dodge||'').replace(/"/g,'&quot;')}`;
      return _xrefSpan(zeig,tipBody,deN(b.name),`showSec('bosses');document.getElementById('si').value='${safeJS(b.name)}';doSearch('${safeJS(b.name)}')`,'xref-boss');
    }
    const lr=m.lore[name];
    return _xrefSpan(zeig,lr.tip||'',deN(name),`_xrefLoreJump('${safeJS(name)}')`,'xref-lore');
  };
  // Nur Text zwischen Tags verlinken: Tags (samt Attributen) und bestehende xref-Spans bleiben unangetastet.
  // So entstehen weder Spans in data-tip/onclick noch verschachtelte Spans.
  let skip=0; // >0: innerhalb eines vorhandenen xref-Spans (Tiefe)
  return text.split(/(<\/?[a-zA-Z][^>]*>)/).map((seg,i)=>{
    if(i%2===0)return skip?seg:seg.replace(m.re,link);
    if(skip){if(/^<span[\s>]/i.test(seg))skip++;else if(/^<\/span\s*>/i.test(seg))skip--;}
    else if(/^<span[^>]*class="[^"]*\bxref\b/i.test(seg))skip=1;
    return seg;
  }).join('');
}

// Sprung eines Lore-Begriffs: Sektion (und Tab) oeffnen, dann den Begriff als Suche setzen, damit der Eintrag markiert wird
// (Boss- und Skill-Links machen das schon). Trifft der Begriff in der Zielsektion bzw. im Ziel-Tab nichts (anderer Wortlaut, z. B. "Run 108"),
// wird die Suche wieder geleert, statt "Keine Treffer" zu zeigen oder auf einen fremden Tab umzuschalten.
function _xrefLoreJump(name){
  const lr=LORE_TERMS[name];
  if(!lr)return;
  showSec(lr.sec);
  if(lr.tab&&typeof secretsTab==='function')secretsTab(lr.tab);
  const si=document.getElementById('si');
  if(!si)return;
  si.value=name;
  _doSearchImpl(name);
  const c=document.getElementById('scnt');
  // Kein Treffer in der Zielsektion, oder die Suche hat auf einen anderen Tab umgeschaltet als den des Begriffs: Suche wieder leeren, Tab des Begriffs zeigen
  const pane=lr.tab?document.getElementById('secp-'+lr.tab):null;
  const paneHit=!pane||[...pane.querySelectorAll('[data-s]')].some(e=>!e.classList.contains('hide')&&!e.closest('.hide'));
  if((c&&/^0 Treffer/.test(c.textContent))||!paneHit){
    si.value='';_doSearchImpl('');
    if(lr.tab&&typeof secretsTab==='function')secretsTab(lr.tab);
  }
}

// ===== BOSS-PHASE-PARSER =====
function parseBossPhases(b){
  if(!b||!b.strategy)return null;
  const s=b.strategy;
  // Pattern: "P1: ... P2: ... P3: ..." oder "Phase 1: ... Phase 2: ..."
  const re=/\b(?:P(?:hase\s*)?([123]))\s*:?\s*([^.]+?)(?=\b(?:P(?:hase\s*)?[123])\b|$)/g;
  const phases=[];
  let m;
  while((m=re.exec(s))!==null){
    const num=parseInt(m[1],10);
    const txt=m[2].trim().replace(/[.,;]\s*$/,'');
    if(txt.length>0&&txt.length<140){
      phases.push({num,txt});
    }
  }
  // Dedupe by num — letzter Treffer gewinnt
  const seen={};
  phases.forEach(p=>{seen[p.num]=p;});
  const arr=Object.values(seen).sort((a,b)=>a.num-b.num);
  return arr.length>=2?arr:null;
}
function renderBossPhases(b){
  const phases=parseBossPhases(b);
  if(!phases)return '';
  return `<div class="bp-phase" aria-label="Phasen">
    ${phases.map(p=>`<div class="bp-phase-col">
      <div class="bp-phase-num">Phase ${p.num}</div>
      <div class="bp-phase-txt">${p.txt}</div>
    </div>`).join('')}
  </div>`;
}

// ===== SECTION-STATS HEADER =====
function _injectSectionStats(secId,stats){
  const sec=document.getElementById('sec-'+secId);
  if(!sec)return;
  sec.querySelectorAll('.sec-stats-auto').forEach(el=>el.remove());
  if(!stats||!stats.length)return;
  const stripHTML='<div class="sec-stats sec-stats-auto">'+stats.map(s=>
    `<div class="sec-stat"><span class="sec-stat-val">${s.val}</span><span class="sec-stat-lbl">${s.lbl}</span></div>`
  ).join('')+'</div>';
  const title=sec.querySelector('.sec-t');
  if(title)title.insertAdjacentHTML('afterend',stripHTML);
}
function refreshSectionStats(){
  // Bosse
  const bossDone=loadBossDone().length;
  const bossNotes=Object.keys(loadBossNotes()).length;
  _injectSectionStats('bosses',[
    {lbl:'Bosse gesamt',val:BOSSES.length},
    {lbl:'Besiegt',val:bossDone},
    {lbl:'mit Notiz',val:bossNotes},
    {lbl:'Regionen',val:[...new Set(BOSSES.map(b=>normReg(b.region)||b.region))].length}
  ]);
  // Waffen
  const wTotal=WEAPONS.length;
  const wKurated=WEAPONS.filter(w=>w.source&&w.source.trim()).length;
  _injectSectionStats('weapons',[
    {lbl:'Waffen gesamt',val:wTotal},
    {lbl:'mit Quelle',val:wKurated},
    {lbl:'Typen',val:[...new Set(WEAPONS.map(w=>w.type))].length}
  ]);
  // Rüstung
  if(typeof ARMOR!=='undefined'){
    _injectSectionStats('armor',[
      {lbl:'Rüstungen',val:ARMOR.length},
      {lbl:'Sets',val:typeof ARMOR_SETS!=='undefined'?ARMOR_SETS.filter(s=>!s.pieceCount).length:'–'}
    ]);
  }
  // Rüstungssets (eigene Seite seit 10.10.2026)
  if(typeof ARMOR_SETS!=='undefined'){
    const echte=ARMOR_SETS.filter(s=>!s.pieceCount);
    _injectSectionStats('armorsets',[
      {lbl:'Sets',val:echte.length},
      {lbl:'Set-Teile',val:echte.reduce((n,s)=>n+s.pieces.length,0)},
      {lbl:'Boss-Sets (1.13)',val:echte.filter(s=>/Boss-Set/.test(s.tag||'')).length}
    ]);
  }
  // Cores
  if(typeof CORES!=='undefined'){
    _injectSectionStats('cores',[
      {lbl:'Abyss Cores',val:CORES.length},
      {lbl:'Waffen-Slot',val:CORES.filter(c=>c.slot==='Weapon').length},
      {lbl:'Rüstungs-Slot',val:CORES.filter(c=>c.slot==='Armor').length},
      {lbl:'Waffe/Hand/Fuß',val:CORES.filter(c=>c.slot==='Both').length}
    ]);
  }
  // Abyss-Synthese (Werte aus WITCH_SYNTHESIS gezählt, Aufteilung wie renderSynthesis/renderWitchCraftables)
  if(typeof WITCH_SYNTHESIS!=='undefined'){
    const sy=WITCH_SYNTHESIS.filter(c=>c.role!=='witch-other');
    _injectSectionStats('synthesis',[
      {lbl:'Synthese-Rezepte',val:sy.length},
      {lbl:'Core-Familien',val:new Set(sy.map(c=>c.family)).size},
      {lbl:'Sonstiges bei der Hexe',val:WITCH_SYNTHESIS.length-sy.length}
    ]);
  }
  // Mounts
  if(typeof MOUNTS!=='undefined'){
    _injectSectionStats('mounts',[
      {lbl:'Mounts gesamt',val:MOUNTS.length},
      {lbl:'Sigil',val:MOUNTS.filter(m=>m.type&&m.type.includes('Sigil')).length},
      {lbl:'Wildtiere',val:MOUNTS.filter(m=>m.type&&m.type.startsWith('Wildtier')).length}
    ]);
  }
  // Skills
  const skillsTotal=KLIFF_STAMINA.length+KLIFF_SPIRIT.length+KLIFF_HEALTH.length;
  const watchLearn=WATCH_AND_LEARN.length;
  _injectSectionStats('skills',[
    {lbl:'Kliff-Skills',val:skillsTotal},
    {lbl:'Watch & Learn',val:watchLearn},
    {lbl:'Verpassbar',val:WATCH_AND_LEARN.filter(w=>w.miss).length}
  ]);
  // Quests
  if(typeof MAIN_QUESTS!=='undefined'){
    const totalQ=MAIN_QUESTS.reduce((a,c)=>a+(c.quests?c.quests.length:0),0);
    _injectSectionStats('quests',[
      {lbl:'Story-Abschnitte',val:MAIN_QUESTS.length},   /* Prolog + 12 Kapitel + Epilog */
      {lbl:'Quests gesamt',val:totalQ},
      {lbl:'Bosse',val:MAIN_QUESTS.filter(c=>c.boss).length}
    ]);
  }
  // Patches
  if(typeof PATCHES!=='undefined'){
    _injectSectionStats('patches',[
      {lbl:'Patches',val:PATCHES.length},
      {lbl:'Aktuell',val:PATCHES[0]?.ver||'–'}
    ]);
  }
}

// ===== QUEST-STORY-TIMELINE HERO =====
// R2 B3 (21.10.2026): Story-Reise durch die Regionen. Abschnitte nach CH_REGION (zusammenhängende Kapitel derselben Region),
// je Abschnitt Regions-Szene (reg-…) + Regionsfarbe, Knoten = MAIN_QUESTS-Abschnitte (Prolog, 1 bis 12, Epilog).
// Klick springt per cdGo zur Kapitelkarte (Kapitel 1 umfasst den Prolog). Tooltips (data-tip) wie bisher: Boss, Warnung, Unlock.
/* Feinschliff: weiche Trennstellen (nur Anzeige) vor häufigen englischen Wortteilen, damit lange Namen in schmalen Knoten nicht mitten im Wort brechen ("Homecom ing") */
function r2b3Hy(s){return cdEsc(s).replace(/[A-Za-z]{8,}/g,w=>w.replace(/^(.{3,}?)(coming|attack|splitter|caller|work|edge|nation|bidden|ened|tress|brum|ter)$/i,'$1&shy;$2'));}
function r2b3ChOf(ch){return ch==='Prolog'?1:/^\d+$/.test(ch)?parseInt(ch,10):ch;}
function renderQuestTimeline(){
  if(typeof MAIN_QUESTS==='undefined')return;
  const target=document.getElementById('qst-hero');
  if(!target)return;
  const st=(typeof r2b3State==='function')?r2b3State():{done:lsJson('cd_ch_done',[]),sp:0,next:null};
  /* R2 Abnahme: Ring zählt wie Roadmap und Quests die 12 nummerierten Kapitel (Epilog hat sein eigenes Häkchen auf der Karte) */
  const chN=CHAPTERS.filter(c=>typeof c.num==='number'),total=chN.length,nDone=chN.filter(c=>st.done.includes(c.num)).length,nextC=CHAPTERS.find(c=>c.num===st.next);
  const segs=[];
  MAIN_QUESTS.forEach(m=>{
    const r=r2b3Reg(m.ch),reg=r?r.region:'',last=segs[segs.length-1];
    if(last&&last.reg===reg)last.items.push({m,r});else segs.push({reg,items:[{m,r}]});
  });
  const node=({m,r})=>{
    const n=r2b3ChOf(m.ch),isNum=/^\d+$/.test(m.ch),done=st.done.includes(n),locked=st.sp>0&&chOrd(m.ch)>st.sp;
    const lbl=isNum?m.ch:m.ch==='Prolog'?'P':'E',chain=m.boss?r2b3Chain(m.boss):[],boss=chain.length?chain[chain.length-1].name:'';
    const tip=locked?'Spoiler-Schutz aktiv':cdEsc(m.boss||'Kein Boss')+(m.warn?'<br>⚠ '+cdEsc(deT(m.warn)):'')+(m.unlock?'<br>🔓 '+cdEsc(deT(m.unlock)):'');
    const name=isNum?'Kapitel '+m.ch:m.ch;
    return '<div role="listitem" class="r2b3-nd'+(done?' is-done':'')+(st.next===n&&!(n===1&&m.ch==='1')?' is-next':'')
      +(r&&r.conf!=='high'?' is-unsure':'')+(locked?' is-locked':'')+'">'
      +'<a href="'+cdGoHref('chapters','ch-'+n)+'" data-go="chapters" data-goq="ch-'+cdEsc(n)+'" data-tip="'+cdEsc(deT(tip))+'" data-tip-title="'+cdEsc(deT(name+(locked?'':' · '+m.name)))+'">'
      +'<span class="r2b3-dot">'+cdEsc(deT(lbl))+(done?cdIcon('check','r2b3-dk'):'')+'</span>'
      +'<span class="r2b3-nl">'+(locked?cdEsc(deT(name)):r2b3Hy(deN(m.name)))+'</span>'
      +(boss&&!locked?'<span class="r2b3-nb">'+r2b3Hy(deT(boss))+'</span>':'')
      +'<span class="r2b3-sr">'+(done?', abgeschlossen':'')+'</span></a></div>';
  };
  target.innerHTML='<div class="r2b3-jr-hd"><div class="r2b3-jr-main"><p class="r2b3-k">Story-Reise</p>'
    +'<h3 class="r2b3-jr-t">Prolog, 12 Kapitel, Epilog</h3>'
    +'<p class="r2b3-jr-sub">Je Kapitel Bosse, Schlüssel-Items, verpassbare Inhalte und alle Schritte. Hake ab, was du geschafft hast.</p></div>'
    +'<div class="r2b3-jr-st"><span class="r2b3-ring" style="--p:'+Math.round(nDone/Math.max(total,1)*100)+'%" role="img" aria-label="'+nDone+' von '+total+' Kapiteln abgeschlossen"><span>'+nDone+'<small>/'+total+'</small></span></span>'
    +'<span class="r2b3-jr-st-t"><span class="r2b3-jr-st-l">Kapitel abgeschlossen</span>'
    +(nextC?'<a class="cd-go r2b3-jr-next" href="'+cdGoHref('chapters','ch-'+nextC.num)+'" data-go="chapters" data-goq="ch-'+cdEsc(nextC.num)+'">Weiter mit '
      +cdEsc((typeof nextC.num==='number'?'Kap. '+nextC.num+': ':'')+r2b3Title(nextC,r2b3MQ(nextC)).de)+cdIcon('go')+'</a>':'<b class="r2b3-jr-all">Alle Kapitel erledigt</b>')
    +'</span></div></div>'
    +'<div class="r2b3-track" data-lenis-prevent role="list" aria-label="Kapitel nach Region">'
    +segs.map(sg=>{
      const col=sg.reg?cdTone({region:sg.reg}):null;
      return '<div class="r2b3-seg cd-scened'+(sg.reg?'':' is-unk')+(sg.items.length===1?' is-one':'')+'" role="presentation" style="--n:'+sg.items.length+(col?';--c:'+col:'')+'">'
        +(sg.reg?cdScene(['reg-'+cdSlug(sg.reg)],{region:sg.reg,full:true}):cdScene([],{tone:'var(--dim)'}))
        +'<span class="r2b3-seg-l">'+(sg.reg?cdIcon('pin')+cdEsc(deT(sg.reg)):'Region offen')+'</span>'
        +'<div class="r2b3-nds" role="presentation">'+sg.items.map(node).join('')+'</div></div>';
    }).join('')+'</div>'
    +'<p class="r2b3-legend"><span><i class="is-o"></i>Offen</span><span><i class="is-d"></i>Abgeschlossen</span><span><i class="is-n"></i>Als Nächstes</span>'
    +'<span><i class="is-u"></i>Region weniger sicher</span><span class="r2b3-legend-h">Klick auf ein Kapitel springt zur Karte</span></p>';
  // Handy: Zeitleiste auf das nächste offene Kapitel rollen (einmal lesen, einmal schreiben)
  requestAnimationFrame(()=>{
    const tr=target.querySelector('.r2b3-track'),nx=tr&&tr.querySelector('.r2b3-nd.is-next');
    if(!tr||!nx||tr.scrollWidth<=tr.clientWidth+2)return;
    const x=nx.getBoundingClientRect().left-tr.getBoundingClientRect().left+tr.scrollLeft-tr.clientWidth/2+nx.offsetWidth/2;
    tr.scrollLeft=Math.max(0,x);
  });
}

// ===== BOSS DIFFICULTY RATING =====
function loadBossRatings(){return lsJson('cd_boss_ratings',{});}
function saveBossRating(name,rating){
  const r=loadBossRatings();
  if(rating&&rating>0&&rating<=5)r[name]=rating;
  else delete r[name];
  lsSet('cd_boss_ratings',JSON.stringify(r));
}
function setBossRating(name,rating){
  saveBossRating(name,rating);
  // Update only this boss's stars in-place to avoid full re-render
  const cards=document.querySelectorAll('#boss-grid .card');
  cards.forEach(c=>{
    const stars=c.querySelector('[data-rating-for="'+name.replace(/"/g,'&quot;')+'"]');
    if(!stars)return;
    stars.querySelectorAll('.bd-star').forEach((s,i)=>s.classList.toggle('on',i<rating));
  });
}
function clearBossRating(name){
  setBossRating(name,0);
}
function renderBossRating(name){
  const ratings=loadBossRatings();
  const cur=ratings[name]||0;
  const safe=name.replace(/'/g,"\\'").replace(/"/g,'&quot;');
  const stars=[1,2,3,4,5].map(i=>`<span class="bd-star${i<=cur?' on':''}" onclick="event.stopPropagation();setBossRating('${safe}',${i})" title="${i} Stern${i>1?'e':''}" role="button" aria-label="${i} Stern${i>1?'e':''}" tabindex="0">★</span>`).join('');
  return `<div class="bd-rating" data-rating-for="${name.replace(/"/g,'&quot;')}">
    <span class="bd-rating-lbl">Schwierigkeit</span>
    <div style="display:flex;align-items:center">
      <div class="bd-stars">${stars}</div>
      ${cur?`<button class="bd-clear" onclick="event.stopPropagation();clearBossRating('${safe}')" title="Rating löschen" tabindex="0">✕</button>`:''}
    </div>
  </div>`;
}

// ===== BOSS COMBO / ROTATION =====
function comboChips(name){
  const seq=BOSS_COMBOS[name];
  if(!seq)return '';
  const chips=seq.split('→').map(s=>s.trim()).filter(Boolean).map(p=>{
    const isBtn=/^(R1|R2|R3|L1|L2|L3|△|○|✕|▢|□|RT|LT|RB|LB)$/.test(p);
    return `<span class="combo-chip${isBtn?' combo-btn':''}">${escHtml(deT(p))}</span>`;
  }).join('<span class="combo-arr" aria-hidden="true">→</span>');
  return `<div class="combo-rot"><span class="combo-lbl">⚔️ Rotation</span><div class="combo-seq">${chips}</div></div>`;
}

// ===== BOSS ATTEMPT LOG =====
function loadBossAttempts(){return lsJson('cd_boss_attempts',{});}
function bumpBossAttempt(name,delta){
  const a=loadBossAttempts();
  const v=Math.max(0,(a[name]||0)+delta);
  if(v)a[name]=v; else delete a[name];
  lsSet('cd_boss_attempts',JSON.stringify(a));
  document.querySelectorAll('.bd-attempts[data-att-for="'+name.replace(/"/g,'&quot;')+'"]').forEach(el=>{
    const val=el.querySelector('.bd-att-val'); if(val)val.textContent=v;
    el.classList.toggle('has-att',v>0);
  });
}
function renderAttemptCounter(name){
  const cur=loadBossAttempts()[name]||0;
  const safe=name.replace(/'/g,"\\'").replace(/"/g,'&quot;');
  return `<div class="bd-attempts${cur>0?' has-att':''}" data-att-for="${name.replace(/"/g,'&quot;')}">
    <span class="bd-rating-lbl">Versuche bis Sieg</span>
    <div class="bd-att-ctrl">
      <button class="bd-att-btn" onclick="event.stopPropagation();bumpBossAttempt('${safe}',-1)" title="−1" aria-label="Versuch abziehen">−</button>
      <span class="bd-att-val" aria-live="polite">${cur}</span>
      <button class="bd-att-btn" onclick="event.stopPropagation();bumpBossAttempt('${safe}',1)" title="+1" aria-label="Versuch hinzufügen">+</button>
    </div>
  </div>`;
}

// ===== BOSS NPC-LORE Render =====
function renderBossLore(b){
  const lore=BOSS_LORE[b.name];
  if(!lore||!lore.desc||!lore.desc.trim())return '';
  const dbUrl=`https://questlog.gg/crimson-desert/en/db/npc/${lore.id}`;
  const factionLine=lore.faction&&lore.faction.trim()?`<span class="boss-lore-faction">${facWappenImg(lore.faction)}${deT(lore.faction).replace(/"/g,'&quot;')}</span>`:'';
  const escDesc=escHtml(lore.desc);
  return `<div class="boss-lore boss-lore-collapsed" onclick="this.classList.toggle('boss-lore-collapsed')" data-tip="Klick zum Aus-/Einklappen" role="button" tabindex="0">
    <div class="boss-lore-hd">
      <span>📖 NPC-Lore${factionLine?' · '+factionLine:''}</span>
      <a href="${dbUrl}" target="_blank" rel="noopener" class="boss-lore-ext" onclick="event.stopPropagation()" title="Auf questlog.gg öffnen">questlog ↗</a>
    </div>
    <div style="font-style:italic">${linkifyXrefs(escDesc)}</div>
  </div>`;
}

// ===== BOSS-SKILL-RECOMMENDATIONS =====
function recommendForBoss(b){
  if(!b)return [];
  const recs=[];
  const seen=new Set();
  // Aus Strategy + Weakness Skill-Namen extrahieren
  const m=_buildXrefMap();
  const haystack=(b.strategy||'')+' '+(b.weakness||'')+' '+(b.parry_or_dodge||'');
  const _recDe=n=>{const d=deN(n);if(d===n)return false;const r=new RegExp('(^|[^\\p{L}\\p{N}-])'+d.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^\\p{L}\\p{N}])','u');return r.test(haystack);};
  m.skillNames.forEach(name=>{
    if(seen.has(name))return;
    if(haystack.includes(name)||_recDe(name)){
      const sk=m.skills[name];
      recs.push({type:'skill',name,info:sk});
      seen.add(name);
    }
  });
  // Element-Schwaechen → Element-Skills empfehlen
  const elementMap={
    'Feuer':['Flame Strike','Imbue Element'],
    'Eis':['Frost Mantle','Imbue Element'],
    'Blitz':['Lightning Surge','Imbue Element'],
    'Wind':['Storm Veil','Imbue Element']
  };
  if(b.weakness){
    Object.entries(elementMap).forEach(([el,skills])=>{
      if(new RegExp('(^|[^\\p{L}\\p{N}-])'+el+'($|[^\\p{L}\\p{N}])','u').test(b.weakness.replace(/Blitz-Konter|Blitzresistenz|Schleier des Windes/g,' '))){
        skills.forEach(sn=>{
          if(seen.has(sn))return;
          const sk=m.skills[sn];
          if(sk){recs.push({type:'element',name:sn,info:sk});seen.add(sn);}
        });
      }
    });
  }
  // Force Palm / Counter immer empfehlen wenn Strategy "Force Palm" oder "Counter" erwaehnt
  return recs.slice(0,6);
}
function renderBossRecs(b){
  const recs=recommendForBoss(b);
  if(!recs.length)return '';
  return `<div class="bo-recs" aria-label="Empfohlene Skills">
    <span style="font-size:var(--fs-10);color:var(--dim);text-transform:uppercase;letter-spacing:.04em;align-self:center;margin-right:2px">Empfohlen:</span>
    ${recs.map(r=>{
      const safe=r.name.replace(/'/g,"\\'").replace(/"/g,'&quot;');
      const tipBody=`${deT(r.info.effect||'').replace(/"/g,'&quot;')}`;
      const ico=r.type==='element'?'✨':'⚡';
      return `<span class="bo-rec" onclick="event.stopPropagation();showSec('skills');document.getElementById('si').value='${safe}';doSearch('${safe}')" data-tip="${tipBody}" data-tip-title="${deN(r.name).replace(/"/g,'&quot;')}">
        <span class="bo-rec-ico">${ico}</span>${deN(r.name)}
      </span>`;
    }).join('')}
  </div>`;
}

// ===== BUILD-LOADOUT-OPTIMIZER =====
// Empfohlene Loadouts: {style, phase} -> {weapon, armor_set, cores, skills, tip}
let _boState={style:null,phase:null};
/* ---- DR-B1 (Design-Rest, Builds): „Build-Finder“. Stil- und Phasen-Pillen (cdPills, Ereignis cd-pills mit eigenem name drb1-style / drb1-phase),
   darunter alle BUILD_RECIPES als Faltkarten, per Stil/Phase gefiltert (Attribut hidden). _boState, _boSetStyle, _boSetPhase,
   saveBuildPreset, loadSavedBuild und cd_saved_builds bleiben unverändert. ---- */
let _drB1RC=null;
function _drB1Recs(){
  if(!_drB1RC)_drB1RC=Object.keys(BUILD_RECIPES).map(function(k){var i=k.indexOf('-');return {k:k,s:k.slice(0,i),p:k.slice(i+1),r:BUILD_RECIPES[k]};});
  return _drB1RC;
}
function _drB1Lc(a){return a.filter(function(x){return x!=null&&x!=='';}).join(' ').toLowerCase();}
/* Anzahl Rezepte, wenn Stil (kind 'style') bzw. Phase (kind 'phase') den Wert v hätte (null = Alle), der andere Filter bleibt */
function _drB1Count(kind,v){
  const st=kind==='style'?v:_boState.style,ph=kind==='phase'?v:_boState.phase;
  return _drB1Recs().filter(function(x){return (!st||x.s===st)&&(!ph||x.p===ph);}).length;
}
const _DRB1_PG=['◔','◑','◕','●'];
function _drB1Items(kind){
  const cur=_boState[kind],src=kind==='style'?BUILD_STYLES:BUILD_PHASES;
  return [{v:'__all',t:'Alle',n:_drB1Count(kind,null),on:!cur}].concat(src.map(function(x,i){
    return {v:x.k,t:kind==='style'?x.name:x.l,n:_drB1Count(kind,x.k),g:kind==='style'?x.ico:_DRB1_PG[i%_DRB1_PG.length],on:cur===x.k};
  }));
}
function _drB1RecFold(x){
  const r=x.r,s=BUILD_STYLES.find(function(a){return a.k===x.s;})||{ico:'⊞',name:x.s,desc:''},p=BUILD_PHASES.find(function(a){return a.k===x.p;})||{l:x.p};
  return cdFold({title:r.name,lead:{h:'<span class="drb1-lk">Waffe</span> '+cdEsc(deT(r.weapon))},icon:s.ico,
    chips:[{t:s.name,c:'gold'},{t:p.l,c:'ice'}],cls:'drb1-rc',h:3,
    attrs:{'data-style':x.s,'data-phase':x.p,'data-drb1-k':x.k},
    s:_drB1Lc([r.name,s.name,s.desc,p.l,r.weapon,r.armor,r.cores,r.skills,r.tip]),
    body:function(){
      return cdFacts([['Spielstil',s.desc],['Rüstung',r.armor],['Abyss Cores',r.cores],['Skills',{h:linkifyXrefs(cdEsc(r.skills))}]],{cls:'drb1-facts drb1-facts--rows'})
        +cdNote({h:cdEsc(r.tip)},{kind:'info',title:'Tipp'})
        +'<button type="button" class="drb1-pick" onclick="_drB1Pick(\''+escJsStr(x.s)+'\',\''+escJsStr(x.p)+'\')">Im Finder anzeigen und speichern</button>';
    }});
}
function _drB1Pick(s,p){
  _boState.style=s;_boState.phase=p;_drB1Sync();
  const el=document.getElementById('drb1-h-finder');
  if(el){if(window.cdMotion)cdMotion.scrollTo(el);else el.scrollIntoView({block:'start'});}
}
/* Zustand → Pillen (aria-pressed, Anzahl), Rezeptkarten (hidden), Beschreibung, Ergebnis, Speicherzeile */
function _drB1Sync(){
  const w=document.getElementById('bo-wizard');if(!w)return;
  const st=_boState.style,ph=_boState.phase;
  [['style',st],['phase',ph]].forEach(function(a){
    const g=w.querySelector('[data-cd-pills="drb1-'+a[0]+'"]');if(!g)return;
    g.querySelectorAll('.cd-pill').forEach(function(b){
      const v=b.dataset.v==='__all'?null:b.dataset.v;
      b.setAttribute('aria-pressed',String(v===a[1]));
      const n=b.querySelector('.cd-pill-n');if(n)n.textContent=_drB1Count(a[0],v);
    });
  });
  let vis=0,tot=0;
  w.querySelectorAll('.drb1-rc').forEach(function(el){
    tot++;const ok=(!st||el.dataset.style===st)&&(!ph||el.dataset.phase===ph);
    el.hidden=!ok;if(ok)vis++;
    el.classList.toggle('is-picked',!!(ok&&st&&ph));
  });
  const cnt=document.getElementById('drb1-count');
  if(cnt)cnt.textContent=(st||ph)?vis+' von '+tot+' Rezepten':'Alle '+tot+' Rezepte';
  const sd=document.getElementById('drb1-sdesc'),S=BUILD_STYLES.find(function(x){return x.k===st;});
  if(sd)sd.innerHTML=S?'<b>'+cdEsc(deN(S.name))+'</b> '+cdEsc(S.desc):'';
  const row=document.getElementById('bo-save-row');if(row)row.style.display=(st&&ph)?'flex':'none';
  _boRenderResult();
}
function renderBuildOptimizer(){
  const cont=document.getElementById('bo-wizard');
  if(!cont)return;
  cont.innerHTML=`
    <div class="drb1-filter cd-spot">
      <div class="drb1-row">
        <div class="drb1-rl">1. Spielstil wählen</div>
        ${cdPills(_drB1Items('style'),{name:'drb1-style',label:'Spielstil',cls:'drb1-pills'})}
      </div>
      <p class="drb1-sdesc" id="drb1-sdesc" aria-live="polite"></p>
      <div class="drb1-row">
        <div class="drb1-rl">2. Spielphase</div>
        ${cdPills(_drB1Items('phase'),{name:'drb1-phase',label:'Spielphase',cls:'drb1-pills'})}
      </div>
    </div>
    <div id="bo-result"></div>
    <div class="bo-save-row" id="bo-save-row" style="display:${(_boState.style&&_boState.phase)?'flex':'none'}">
      <input id="bo-save-name" class="bo-save-input" type="text" name="build-name" autocomplete="off" placeholder="Eigener Build-Name (optional)" maxlength="48">
      <button class="bo-save-btn" onclick="saveBuildPreset()">⭐ Build speichern</button>
    </div>
    <div id="bo-saved"></div>
    <div class="drb1-listh"><h4 class="drb1-lt">Rezepte</h4><span class="drb1-cnt" id="drb1-count"></span></div>
    <div class="drb1-grid" id="drb1-recipes">${_drB1Recs().map(_drB1RecFold).join('')}</div>
  `;
  if(!cont._drb1){
    cont._drb1=1;
    cont.addEventListener('cd-pills',function(e){
      const d=e.detail||{};if(d.name!=='drb1-style'&&d.name!=='drb1-phase')return;
      const v=d.value==='__all'?null:d.value;
      if(d.name==='drb1-style')_boSetStyle(v);else _boSetPhase(v);
    });
  }
  cont.querySelectorAll('[data-cd-pills="drb1-style"] .cd-pill').forEach(function(b){
    const S=BUILD_STYLES.find(function(x){return x.k===b.dataset.v;});if(S)b.title=S.desc;
  });
  _drB1Sync();
  renderSavedBuilds();
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(document.getElementById('sec-builds'));
}
function _boSetStyle(k){_boState.style=k;_drB1Sync();}
function _boSetPhase(k){_boState.phase=k;_drB1Sync();}
function _boRenderResult(){
  const r=document.getElementById('bo-result');
  if(!r)return;
  if(!_boState.style||!_boState.phase){
    r.innerHTML='<p class="drb1-hint">Wähle Stil und Phase um eine Empfehlung zu erhalten…</p>';
    return;
  }
  const key=_boState.style+'-'+_boState.phase;
  const recipe=BUILD_RECIPES[key];
  if(!recipe){
    r.innerHTML='<p class="drb1-hint">Keine Empfehlung für diese Kombination.</p>';
    return;
  }
  const style=BUILD_STYLES.find(s=>s.k===_boState.style);
  const phase=BUILD_PHASES.find(p=>p.k===_boState.phase);
  const chN=phase.ch>=99?12:phase.ch;
  r.innerHTML=`<article class="drb1-res cd-spot cd-scened">
    ${cdScene(['ch-'+chN,'char-kliff'],{glyph:style.ico})}
    <div class="drb1-res-in">
      <p class="drb1-res-k">Empfehlung</p>
      <h4 class="drb1-res-t"><span class="drb1-res-g" aria-hidden="true">${style.ico}</span> ${cdEsc(deN(recipe.name))}</h4>
      ${cdChips([{t:style.name,c:'gold'},{t:phase.l,c:'ice'}])}
      ${cdFacts([['Waffe',{h:linkifyXrefs(cdEsc(deT(recipe.weapon)))}],['Rüstung',recipe.armor],['Abyss Cores',recipe.cores],['Skills',{h:linkifyXrefs(cdEsc(deT(recipe.skills)))}]],{cls:'drb1-facts drb1-facts--rows'})}
      ${cdNote({h:cdEsc(deT(recipe.tip))},{kind:'info',title:'Tipp'})}
    </div>
  </article>`;
}

// ===== ROADMAP =====
function renderRoadmap(){
  const cont=document.getElementById('rm-list');
  if(!cont)return;
  const bossDone=loadBossDone();
  const gmDone=loadGM();
  const teDone=lsJson('cd_te',[]);
  const chDone=lsJson('cd_ch_done',[]);
  // Kapitel nur aus nummerierten CHAPTERS-Einträgen zählen (robust, falls Prolog/Epilog dazukommen)
  const chNums=CHAPTERS.filter(c=>typeof c.num==='number').map(c=>c.num);
  const chTotal=chNums.length;
  const chDoneN=chNums.filter(n=>chDone.includes(n)).length;
  const gmTotal=GREYMANE_COMMISSIONS.length;

  // Progress-Header (R2 B12: Seitenkopf mit Szene, Kennzahlen aus demselben Fortschritt)
  const progressEl=document.getElementById('rm-progress');
  if(progressEl){
    const sancCount=typeof SANCTUM_IDS!=='undefined'?SANCTUM_IDS.filter(s=>teDone.includes(s)).length:0;
    const sancTotal=typeof SANCTUM_IDS!=='undefined'?SANCTUM_IDS.length:16;
    const bossN=BOSSES.filter(b=>bossDone.includes(b.name)).length;
    progressEl.innerHTML=cdHero({kicker:'Persönlich · aus deinem Fortschritt',title:'Dein Weg durch Pywel',
      sub:'Persönliche Aufgaben-Empfehlungen auf Basis deines Fortschritts. Die Liste aktualisiert sich bei jeder Aktion; ein Klick auf eine Aufgabe springt zur passenden Seite.',
      scene:{keys:['roadmap'],pos:'50% 40%'},glyph:'⚑',tone:'gold',h:3,cls:'r2b12-rm-hero',
      stats:[[`${bossN}/${BOSSES.length}`,'Bosse besiegt'],[`${chDoneN}/${chTotal}`,'Kapitel'],[`${gmDone.length}/${gmTotal}`,'Greymane'],[`${sancCount}/${sancTotal}`,'Sanctums']]});
    const pc=(a,b)=>b?Math.round(a/b*100):0;
    progressEl.querySelectorAll('.cd-hero-stat').forEach((st,i)=>{const v=[pc(bossN,BOSSES.length),pc(chDoneN,chTotal),pc(gmDone.length,gmTotal),pc(sancCount,sancTotal)][i];st.style.setProperty('--p',v+'%');st.insertAdjacentHTML('afterbegin','<span class="r2b12-statbar" aria-hidden="true"><i></i></span>');});
  }

  // Tasks generieren
  const tasks=[];

  // 1. Naechster unbesiegter Story-Boss + Strategie-Preview
  // R2 B12: frühestes Kapitel zuerst (vorher erste Fundstelle in BOSSES, z. B. Kapitel 5 vor Kapitel 4); gleiche Kapitel behalten ihre Reihenfolge
  const nextStoryBoss=BOSSES.filter(b=>b.chapter&&!bossDone.includes(b.name)).sort((a,b)=>(+a.chapter||99)-(+b.chapter||99))[0];
  if(nextStoryBoss){
    const stratShort=nextStoryBoss.strategy?nextStoryBoss.strategy.slice(0,180)+(nextStoryBoss.strategy.length>180?'…':''):'';
    tasks.push({
      prio:'hi',
      title:`Story-Boss: ${nextStoryBoss.name}`,
      desc:`Kapitel ${nextStoryBoss.chapter} · ${nextStoryBoss.region}. ${nextStoryBoss.parry_or_dodge}.`,
      preview:stratShort,
      meta:[nextStoryBoss.quest?{l:'Quest',v:nextStoryBoss.quest}:'',nextStoryBoss.weakness&&nextStoryBoss.weakness!=='–'?{l:'Schwäche',v:nextStoryBoss.weakness}:''].filter(Boolean),
      action:`showSec('bosses');document.getElementById('si').value='${nextStoryBoss.name.replace(/'/g,"\\'")}';doSearch('${nextStoryBoss.name.replace(/'/g,"\\'")}')`
    });
  }

  // 2. Missable warnings basierend auf chDone (welches Kapitel der User schon hat)
  // Höchstes erledigtes Kapitel; nur gültige Kapitelnummern zählen (Altdaten wie 99 oder Text ignorieren)
  const lastCh=chNums.filter(n=>chDone.includes(n)).reduce((m,n)=>Math.max(m,n),0);
  if(lastCh<2){
    tasks.push({prio:'md',title:'Watch & Learn: Pump Kick',desc:'Im Matthias-Duell (Kapitel 2, Quest For Honor) per Watch & Learn abschauen. Verpasst? Laut ConsolePulse über Boss-Rematch nachholbar (seit Patch 1.05).',meta:['Kapitel 2','Skill Unarmed Combat'],action:"showSec('skills');skTab('watch')"});
  }
  if(lastCh===3){
    tasks.push({prio:'md',title:'Watch & Learn: Focused Force Palm',desc:'Geist im Gebirgsdurchgang westlich Fort Perwin (Fextralife: Straßensperre im Black Forest hinter Fort Perwin) — wird bei Schnellreise/anderem Weg zum Scholastone Institute leicht übersprungen; laut ConsolePulse genügt die Rückkehr zum Durchgang, eine Gelegenheit in Kapitel 9 ist nicht gesichert.',meta:['Kapitel 4','Spirit Tree'],action:"showSec('skills');skTab('watch')"});
  }
  if(lastCh===7){
    tasks.push({prio:'md',title:'Oongka-Unlock permanent machen',desc:'Oongka ist nach Kapitel 7 zeitweise nicht spielbar — laut game8 wird er mit der Greymanes-Quest "Words Left by the Riverside" (Kapitel 8) dauerhaft verfügbar.',meta:['Kapitel 8','Companion'],action:"showSec('quests');qTab('mq')"});
  }

  // 3. Greymane fortschreiten
  if(gmDone.length<gmTotal&&lastCh>=2){
    tasks.push({
      prio:'md',
      title:`Greymane Commission ${gmDone.length+1}/${gmTotal}`,
      desc:`Jede Commission gibt +3 Inventarslots. Alle ${gmTotal} = +${gmTotal*3} Slots; für das versteckte Ende nicht erforderlich.`,
      meta:['Side-Content',`+${(gmTotal-gmDone.length)*3} Inv-Slots offen`],
      action:"showSec('checklists');clTab('greymane')"
    });
  }

  // 4. Sanctum naechster
  if(typeof SANCTUM_IDS!=='undefined'){
    const undone=SANCTUM_IDS.filter(s=>!teDone.includes(s));
    if(undone.length){
      tasks.push({
        prio:'lo',
        title:`Sanctum offen: ${undone.length} von ${SANCTUM_IDS.length}`,
        desc:'Alle 16 Sanctums = Lightbringer-Trophy (Sanctum of Mortification ist Story, Kap. 9). Jede Hexe schaltet eine eigene Sanctum-Linie frei.',
        meta:['True Ending','Witch-Questlines'],
        action:"showSec('checklists');clTab('sanctums')"
      });
    }
  }

  // 5. Build-Empfehlung fuer aktuelle Phase
  // Phase nach dem laufenden Kapitel (letztes erledigtes + 1); Grenzen und Texte aus BUILD_PHASES
  const curCh=lastCh+1;
  const phase=BUILD_PHASES.find(p=>curCh<=p.ch)||BUILD_PHASES[BUILD_PHASES.length-1];
  tasks.push({
    prio:'lo',
    title:'Build-Empfehlung für deine Phase',
    desc:`Phase ${phase.l} — passende Loadouts pro Spielstil.`,
    meta:['Seite Builds'],
    action:`showSec('builds')`
  });

  // 6. Niedrig-bewerteter Boss erneut versuchen
  const ratings=loadBossRatings();
  const hardBosses=BOSSES.filter(b=>ratings[b.name]>=4&&!bossDone.includes(b.name));
  if(hardBosses.length){
    const b=hardBosses[0];
    tasks.push({
      prio:'md',
      title:`Schwer-bewerteter Boss offen: ${b.name}`,
      desc:`Du hast diesen Boss als ${ratings[b.name]}/5 schwer markiert — und noch nicht besiegt. ${b.parry_or_dodge}.`,
      meta:[b.region,b.quest],
      action:`showSec('bosses');document.getElementById('si').value='${b.name.replace(/'/g,"\\'")}';doSearch('${b.name.replace(/'/g,"\\'")}')`
    });
  }

  // R2 B12: Kapitel-Zeitachse mit „Du bist hier“; Suchtext der statischen FAQ-Faltkarten (Volltext inkl. aufgeklapptem Teil)
  _r2b12Track({chNums,chDone,lastCh,chTotal,bossDone});
  document.querySelectorAll('#sec-roadmap .r2b12-sf').forEach(d=>{if(!d.dataset.s)d.dataset.s=d.textContent.replace(/\s+/g,' ').trim().toLowerCase();});

  // Empty-State: Alles done
  // Greymane und Sanctums sind laut True-Ending-Checkliste optional; Pflicht = TE_REQUIRED_IDS
  const teReqDone=[...TE_REQUIRED_IDS].every(id=>teDone.includes(id));
  if(BOSSES.every(b=>bossDone.includes(b.name))&&chDoneN>=chTotal&&teReqDone){
    cont.innerHTML=`<div class="rm-empty-celebrate cd-spot r2b12-done">
      <div class="rm-empty-celebrate-icon" aria-hidden="true">🏆</div>
      <div class="r2b12-done-t">Alle Pflichtpunkte abgehakt</div>
      <div class="r2b12-done-d">Alle Bosse als besiegt markiert, alle ${chTotal} Kapitel abgeschlossen und alle Pflichtpunkte der True-Ending-Checkliste abgehakt.<br>Aufträge der Graumähnen und Sanktums bleiben optional.</div>
    </div>`;
    return;
  }

  // R2 B12: Aufgaben als Stationen eines Weges (Priorität = Farbe, Icon = Art der Aufgabe)
  const _prio={hi:['Priorität hoch','red'],md:['Priorität mittel','warn'],lo:['Priorität niedrig','gold']};
  const _ico=t=>/Watch & Learn/.test(t)?'spirit':/Boss/.test(t)?'atk':/Greymane/.test(t)?'def':/Sanctum/.test(t)?'res':/Build/.test(t)?'speed':/Oongka/.test(t)?'key':'neutral';
  cont.innerHTML=`<div class="r2b12-path-hd"><h3 class="r2b12-path-t">Nächste Schritte</h3><span class="r2b12-path-n">${tasks.length} ${tasks.length===1?'Empfehlung':'Empfehlungen'}</span></div>`
  +`<div class="r2b12-path">${tasks.map((t,i)=>`
    <div class="rm-task r2b12-task r2b12-p-${t.prio}" role="button" tabindex="0" onclick="${t.action}" data-s="${cdEsc([t.title,t.desc,t.preview||'',...(t.meta||[]).filter(Boolean).map(m=>typeof m==='object'?m.l+' '+m.v:_r2b12Strip(m))].join(' ').toLowerCase())}">
      <span class="r2b12-task-node" aria-hidden="true">${cdIcon(_ico(t.title))}<i>${i+1}</i></span>
      <div class="rm-task-body">
        <span class="r2b12-prio">${_prio[t.prio][0]}</span>
        <div class="rm-task-title">${_r2b12Dash(t.title)}</div>
        <div class="rm-task-desc">${_r2b12Dash(deT(t.desc))}</div>
        ${t.preview?`<div class="r2b12-task-pre"><span class="r2b12-clamp" title="${cdEsc(deT(String(t.preview).replace(/<[^>]*>/g,'').replace(/\s+[—–]\s+/g,': ')))}">${_r2b12Dash(linkifyXrefs(t.preview))}</span></div>`:''}
        ${t.meta&&t.meta.length?(()=>{const raw=t.meta.filter(Boolean),kv=raw.filter(m=>typeof m==='object'),ms=raw.filter(m=>typeof m!=='object').map(m=>_r2b12Dash(m)),sh=ms.filter(m=>_r2b12Strip(m).length<=40),lg=ms.filter(m=>_r2b12Strip(m).length>40);
          /* Feinschliff: beschriftete Zusatzinfos (Quest, Schwäche) als kompakte Zeilen mit 2-Zeilen-Grenze statt Textblock; voller Text im title und auf der Bossseite */
          return (kv.length?`<dl class="r2b12-task-kv">${kv.map(m=>{const v=_r2b12Dash(_r2b12Strip(m.v),true);return `<div><dt>${cdEsc(deT(m.l))}</dt><dd title="${cdEsc(v)}">${cdEsc(v)}</dd></div>`;}).join('')}</dl>`:'')
            +(sh.length?cdChips(sh.map(m=>({h:`<span class="cd-chip">${m}</span>`})),'r2b12-task-meta'):'')+lg.map(m=>`<p class="r2b12-task-note">${m}</p>`).join('');})():''}
      </div>
      <span class="r2b12-task-go" aria-hidden="true">${cdIcon('go')}</span>
    </div>`).join('')}</div>`;
  if(!cont.dataset.r2b12){
    cont.dataset.r2b12='1';
    cont.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const t=e.target.closest('.rm-task');if(t&&e.target===t){e.preventDefault();t.click();}});
  }
}
/* R2 B12: Kurzüberblick des aktuellen Kapitels (wortgetreu aus CHAPTERS boss/items/tip, je 2 Zeilen; voller Text auf der Kapitelseite) */
function _r2b12NowFacts(c,hasBossChips){
  const f=[['Boss',hasBossChips?'':c.boss],['Belohnungen',c.items],['Tipp',c.tip]].filter(r=>r[1]&&String(r[1]).trim()).map(r=>[r[0],_r2b12Dash(_r2b12Strip(r[1]),true)]);
  /* R2 Abnahme: gekappte Fakten lassen sich hier aufklappen (vorher nur über die Kapitelseite lesbar) */
  const long=f.some(r=>String(r[1]).length>80);
  return '<div class="r2b12-now-fw">'+cdFacts(f,{cls:'r2b12-now-facts'}).replace('<dl ','<dl id="r2b12-now-facts" ')
    +(long?'<button type="button" class="r2b12-more r2b12-now-more" aria-expanded="false" aria-controls="r2b12-now-facts">'+cdIcon('chev')+'<span>Ganze Hinweise zeigen</span></button>':'')+'</div>';
}
/* R2 B12: Kapitel-Zeitachse der Roadmap. Kapitel aus CHAPTERS, erledigt aus cd_ch_done, Bosse je Kapitel aus BOSSES.chapter,
   Spoilerschutz (cd_spoiler_chapter) verbirgt Titel, Bosse und Hinweise späterer Kapitel. */
function _r2b12Track(o){
  const box=document.getElementById('r2b12-rm-track');if(!box)return;
  const sp=typeof loadSpoilerChapter==='function'?loadSpoilerChapter():0;
  const cur=o.lastCh+1,short=t=>String(t||'').replace(/\s*\(.*$/,'');
  const nodes=o.chNums.map(n=>{
    const c=CHAPTERS.find(x=>x.num===n)||{},bs=BOSSES.filter(b=>String(b.chapter)===String(n)),bd=bs.filter(b=>o.bossDone.includes(b.name)).length;
    return {n,c,bs,bd,done:o.chDone.includes(n),cur:n===cur,lock:sp>0&&n>sp};
  });
  const rail=`<ol class="r2b12-rail" data-lenis-prevent>${nodes.map(x=>`<li class="r2b12-node${x.done?' is-done':''}${x.cur?' is-cur':''}${x.lock?' is-lock':''}">
      <a href="${cdGoHref('chapters','ch-'+x.n)}" data-go="chapters" data-goq="ch-${x.n}" aria-label="${cdEsc(deT('Kapitel '+x.n+(x.lock?'':': '+short(x.c.title))+(x.done?', abgeschlossen':x.cur?', aktuelles Kapitel':'')))}"${x.cur?' aria-current="step"':''}>
        <span class="r2b12-node-dot">${x.done?cdIcon('check'):x.n}</span>
        <span class="r2b12-node-t"${x.lock?'':` title="${cdEsc(deT(short(x.c.title)))}"`}>${x.lock?'Spoiler':cdEsc(deT(short(x.c.title)))}</span>
        ${x.bs.length&&!x.lock?`<span class="r2b12-node-b">${x.bd}/${x.bs.length} ${x.bs.length===1?'Boss':'Bosse'}</span>`:''}
      </a></li>`).join('')}</ol>`;
  let now='';
  const cn=nodes.find(x=>x.cur);
  if(cn){
    const t=cn.lock?'Kapitel '+cn.n:short(cn.c.title);
    const chips=cn.lock?'':cn.bs.map(b=>{const d=o.bossDone.includes(b.name);
      return `<a class="cd-chip cd-chip--${d?'ok':'red'} r2b12-boss" href="${cdGoHref('bosses',b.name)}" data-go="bosses" data-goq="${cdEsc(b.name)}">${cdIcon(d?'check':'atk')}<span>${cdEsc(deN(b.name))}</span></a>`;}).join('');
    now=`<article class="r2b12-now cd-spot cd-scened">${cn.lock?cdScene([],{tone:'red',glyph:'⚔'}):cdScene(['ch-'+cn.n,'roadmap'],{tone:'red',glyph:'⚔',w:64})}
      <div class="r2b12-now-main">
        <p class="r2b12-now-k"><span class="r2b12-pulse" aria-hidden="true"></span>Du bist hier · Kapitel ${cn.n} von ${o.chTotal}</p>
        <h3 class="r2b12-now-t">${cdEsc(deT(t))}</h3>
        ${chips?`<div class="cd-chips r2b12-now-chips">${chips}</div>`:''}
        ${cn.lock?cdNote('Spoilerschutz ist aktiv: Titel, Bosse und Hinweise dieses Kapitels bleiben verborgen.',{kind:'info'}):cn.c.missable?cdNote(_r2b12Dash(_r2b12Strip(cn.c.missable),true),{kind:'miss'}):''}
        ${cn.lock?'':_r2b12NowFacts(cn.c,cn.bs.length>0)}
        <div class="r2b12-now-act">${cdGoLink('chapters','ch-'+cn.n,'Kapitel ansehen','r2b12-btn r2b12-btn--ghost')}<button type="button" class="r2b12-btn" data-r2b12-ch="${cn.n}">${cdIcon('check')}<span>Kapitel ${cn.n} abschließen</span></button></div>
      </div></article>`;
  }else if(o.chTotal&&o.chNums.every(n=>o.chDone.includes(n))){
    now=`<article class="r2b12-now r2b12-now--fin cd-spot cd-scened">${cdScene(['roadmap'],{tone:'gold',glyph:'✓'})}<div class="r2b12-now-main"><p class="r2b12-now-k">Hauptgeschichte</p><h3 class="r2b12-now-t">Alle ${o.chTotal} Kapitel abgeschlossen</h3></div></article>`;
  }
  const dn=o.chNums.filter(n=>o.chDone.includes(n)).length;
  box.innerHTML=`<section class="r2b12-trk cd-spot" aria-label="Kapitel-Zeitachse"><div class="r2b12-trk-hd"><h3 class="r2b12-trk-t">Kapitel-Zeitachse</h3><span class="r2b12-trk-n"><b>${dn}</b> von ${o.chTotal} abgeschlossen</span>
    <span class="r2b12-trk-leg"><i class="is-done"></i>erledigt<i class="is-cur"></i>aktuell<i></i>offen</span></div>${rail}</section>${now}`;
  if(!box.dataset.r2b12){
    box.dataset.r2b12='1';
    box.addEventListener('click',e=>{
      const mo=e.target.closest('.r2b12-now-more');
      if(mo){const w=mo.closest('.r2b12-now-fw'),op=!w.classList.contains('is-open');w.classList.toggle('is-open',op);mo.setAttribute('aria-expanded',op?'true':'false');mo.lastChild.textContent=op?'Weniger anzeigen':'Ganze Hinweise zeigen';return;}
      const b=e.target.closest('[data-r2b12-ch]');if(!b)return;
      const n=+b.dataset.r2b12Ch;if(typeof toggleChDone==='function'&&!lsJson('cd_ch_done',[]).includes(n))toggleChDone(n);renderRoadmap();});
  }
  const r=box.querySelector('.r2b12-rail'),c=r&&r.querySelector('.is-cur');
  /* aktuelles Kapitel in die Mitte der Leiste holen, sobald die Leiste sichtbar ist (Seite evtl. noch verborgen) */
  if(r&&c){const ctr=()=>{if(!r.clientWidth)return false;if(r.scrollWidth>r.clientWidth+4)r.scrollLeft=Math.max(0,c.offsetLeft-r.clientWidth/2+c.offsetWidth/2);return true;};
    requestAnimationFrame(()=>{if(!ctr()&&typeof ResizeObserver==='function'){const ro=new ResizeObserver(()=>{if(ctr())ro.disconnect();});ro.observe(r);}});}
}

// ===== BOSS NPC-LORE (gesammelt aus questlog.gg DB) =====

// ===== SECRETS & HIDDEN LORE =====






// ===== DESIGN-REST B4 (Geheimnisse & Lore): Kopf, Bereichs-Pillen, data-s, Werkzeug-Karten =====
/* Kopf per drMount('secrets', …): Szene q-true-ending, Kacheln aus echten Zählungen. Die Tracker-Kacheln (Memory Fragments,
   Cressets) lesen _frTotal/_crTotal; nach jeder Tracker-Änderung setzt _drB4HeadStats sie an Ort und Stelle neu (kein Neu-Einblenden
   des Kopfes). Die Spoiler-Warnung steht wortgleich als cdNote warn im Kopf. Die zwölf Reiter sind cdPills mode:'tab' (name drb4-tab);
   die Knöpfe #sect-* bleiben verborgen im DOM (_applyTabParam klickt sie, _focusPaneForSearch schaltet ihre Klassen). */
function _drB4Head(){
  const nTab=document.querySelectorAll('#sec-secrets>.tabs>button').length;
  return drHead({kicker:'Welt & Karte',title:'Geheimnisse & Lore',sub:'Geheimes Ende, Erinnerungsfragmente, Easter Eggs und Lore',glyph:'⚿',tone:'violet',
    scene:['q-true-ending','reg-the-abyss'],
    stats:[[nTab,'Bereiche'],[_frTotal()+'/'+FRAGMENT_TOTAL,'Memory Fragments im Tracker'],[_crTotal()+'/'+CRESSET_TOTAL,'Cressets im Tracker'],[SECRETS_EASTER_EGGS.length,'Easter Eggs']],
    links:[['quests','Quests'],['chapters','Kapitel-Guide'],['witches','Hexen & Fusion'],['skills','Fähigkeiten']],
    after:cdNote({h:'<strong>SPOILER-WARNUNG:</strong> Diese Seite enthält den Hidden Ending Lore (Run 108), Memory-Fragment-Lokationen, Boss-Identitäten und Story-Auflösungen. Wer sich überraschen lassen will: nur die Tabs öffnen, die zu eurem Story-Fortschritt passen.'},{kind:'warn'})});
}
function _drB4HeadStats(){
  const h=document.getElementById('dr-head-secrets');if(!h)return;
  const dd=h.querySelectorAll('.cd-hero-stat dd');
  if(dd.length<3){drMount('secrets',_drB4Head());return;}
  const v=[null,_frTotal()+'/'+FRAGMENT_TOTAL,_crTotal()+'/'+CRESSET_TOTAL];
  for(let i=1;i<3;i++)if(dd[i].textContent!==v[i])dd[i].textContent=v[i];
}
/* data-s: Volltext (sichtbarer Text, klein geschrieben) an jedem Block und jeder Karte; die Suche trifft so einzelne Blöcke */
function _drB4Tag(root){
  if(!root||!root.querySelectorAll)return;
  const tx=el=>(el.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
  root.querySelectorAll('.sec-hero,.sec-block,.tracker-summary,.rt-card,.lt-item').forEach(el=>{
    /* Block mit Karten = Gruppe ohne eigenes data-s (sonst zählt die Suche Block und Karte doppelt); seine Karten und
       Hinweise tragen Karten- plus Blocktitel-Text, ein leerer Block blendet CSS aus (.drb4-grp:not(:has(...))) */
    if(el.classList.contains('sec-block')&&el.querySelector('.easter-card,.cresset-region,.drb4-tool')){
      el.classList.add('drb4-grp');
      const hd=el.querySelector('.sec-block-hd'),ht=hd?tx(hd):'';
      el.querySelectorAll('.easter-card,.cresset-region,.drb4-tool,.lore-callout').forEach(c=>{
        const t=(tx(c)+' '+ht).trim();
        if(t)c.dataset.s=t;
      });
      el.removeAttribute('data-s');
      return;
    }
    const t=tx(el);
    if(t)el.dataset.s=t;
  });
}
function _drB4TabItems(){
  const act=document.querySelector('#sec-secrets>.pane.active'),aid=act?act.id.slice(5):'';
  return [].map.call(document.querySelectorAll('#sec-secrets>.tabs>button'),b=>{
    const id=b.id.slice(5),tx=b.textContent.trim(),i=tx.indexOf(' ');
    return {v:id,g:i>0?tx.slice(0,i):'',t:i>0?tx.slice(i+1):tx,on:id===aid,controls:'secp-'+id};
  });
}
function _drB4MountPills(){
  const box=document.getElementById('secrets-pills');if(!box)return;
  box.innerHTML=cdPills(_drB4TabItems(),{name:'drb4-tab',mode:'tab',label:'Bereiche von Geheimnisse & Lore'});
}
/* Pillen-Zustand = aktives Pane (gilt für secretsTab, Deep-Link und die Suche, die Pane-Klassen direkt umschaltet) */
function _drB4SyncPills(){
  const g=document.querySelector('#secrets-pills [data-cd-pills="drb4-tab"]');if(!g)return;
  const act=document.querySelector('#sec-secrets>.pane.active'),aid=act?act.id.slice(5):'';
  let on=null,changed=false;
  g.querySelectorAll('.cd-pill').forEach(b=>{
    const sel=b.dataset.v===aid;
    if((b.getAttribute('aria-selected')==='true')!==sel){b.setAttribute('aria-selected',sel);b.tabIndex=sel?0:-1;changed=true;}
    if(sel)on=b;
  });
  document.querySelectorAll('#sec-secrets>.tabs>button').forEach(b=>{b.classList.toggle('active',b.id==='sect-'+aid);});
  if(changed&&on)requestAnimationFrame(()=>{
    if(g.scrollWidth>g.clientWidth+4)g.scrollLeft=Math.max(0,on.getBoundingClientRect().left-g.getBoundingClientRect().left+g.scrollLeft-(g.clientWidth-on.offsetWidth)/2);
  });
}
let _drB4Mo=null;
function _drB4Init(){
  drMount('secrets',_drB4Head());
  /* Timeline und beide Tracker sind sonst erst nach dem Reiterklick gerendert und damit nicht durchsuchbar: einmal vorab füllen
     (secretsTab rendert sie beim Klick ohnehin neu; die Stände kommen aus denselben Schlüsseln) */
  renderLoreTimeline();renderFragmentTracker();renderCressetTracker();
  _drB4Tag(document.getElementById('sec-secrets'));
  _drB4MountPills();
  if(!_drB4Mo&&typeof MutationObserver==='function'){
    let raf=0;
    _drB4Mo=new MutationObserver(()=>{if(raf)return;raf=requestAnimationFrame(()=>{raf=0;_drB4SyncPills();});});
    document.querySelectorAll('#sec-secrets>.pane').forEach(p=>_drB4Mo.observe(p,{attributes:true,attributeFilter:['class']}));
  }
}
/* Such-Tools als Karten (vorher Tabelle): Werkzeug als Titel, Eingabe und Wirkung als Faktenraster, Inhalt wortgleich */
function _drB4ToolCards(){
  return '<div class="drb4-tools">'+SECRETS_TOOLS.map(t=>'<article class="drb4-tool cd-spot"><h4 class="drb4-tool-t">'+deN(t.tool)+'</h4>'
    +cdFacts([['Eingabe',{h:'<code>'+t.input+'</code>'}],['Wirkung',{h:t.effect}]],{wide:true})+'</article>').join('')+'</div>';
}

function secretsTab(id){
  const ids=['ending','timeline','fragments','frtracker','cressets','crtracker','easter','locations','weapons','mechanics','tools','priority'];
  ids.forEach(t=>{
    const tab=document.getElementById('sect-'+t);
    const pane=document.getElementById('secp-'+t);
    if(tab)tab.classList.toggle('active',t===id);
    if(pane)pane.classList.toggle('active',t===id);
  });
  if(id==='timeline')renderLoreTimeline();
  if(id==='frtracker')renderFragmentTracker();
  if(id==='crtracker')renderCressetTracker();
  _drB4SyncPills();
}

// ===== FRAGMENT + CRESSET TRACKER =====
// Verteilung basiert auf Skill-Daten + Community-Schätzungen


function loadFrTracker(){return lsJson('cd_fr_tracker',{});}
function saveFrTracker(d){lsSet('cd_fr_tracker',JSON.stringify(d));}
function loadCrTracker(){return lsJson('cd_cr_tracker',{});}
function saveCrTracker(d){lsSet('cd_cr_tracker',JSON.stringify(d));}

function _trackerSet(kind,region,val){
  const cap=(kind==='fr'?FRAGMENT_REGIONS:CRESSET_REGIONS).find(r=>r.key===region)?.cap||0;
  val=Math.max(0,Math.min(cap,parseInt(val||0,10)));
  const d=kind==='fr'?loadFrTracker():loadCrTracker();
  d[region]=val;
  if(kind==='fr')saveFrTracker(d);
  else saveCrTracker(d);
  if(kind==='fr')renderFragmentTracker();
  else renderCressetTracker();
  if(typeof checkAchievements==='function')checkAchievements();
  if(typeof renderAchievements==='function')renderAchievements();
}
function _trackerNudge(kind,region,delta){
  const d=kind==='fr'?loadFrTracker():loadCrTracker();
  const cur=d[region]||0;
  _trackerSet(kind,region,cur+delta);
}
function _trackerReset(kind){
  if(!confirm('Tracker wirklich auf 0 zurücksetzen?'))return;
  if(kind==='fr'){saveFrTracker({});renderFragmentTracker();}
  else {saveCrTracker({});renderCressetTracker();}
  if(typeof renderAchievements==='function')renderAchievements();
}

function _renderTrackerGeneric(kind,el,regions,totalCap,hero){
  const d=kind==='fr'?loadFrTracker():loadCrTracker();
  const total=regions.reduce((sum,r)=>sum+(Math.min(d[r.key]||0,r.cap)),0);
  const pct=Math.round(total/totalCap*100);
  const k=escJsStr(kind);
  /* Tastaturfokus überlebt das Neuzeichnen (Klick auf −/+ ersetzt sonst die Knöpfe): Position unter den Bedienelementen merken */
  const _fa=document.activeElement,_fi=(_fa&&el.contains(_fa))?[...el.querySelectorAll('.rt-btn,.rt-input')].indexOf(_fa):-1;
  el.innerHTML=`
    <div class="tracker-summary cd-spot${total>=totalCap?' complete':''}">
      <div class="tracker-big">${total} / ${totalCap}<small>${hero.heroLbl}</small></div>
      <div class="tracker-bar-wrap">
        <div class="tracker-bar-lbl"><span>${hero.barLbl}</span><span>${pct}%</span></div>
        <div class="tracker-bar"><div class="tracker-bar-fill" style="width:${pct}%"></div></div>
        <div class="tracker-help">${hero.helper}</div>
      </div>
    </div>
    <div class="region-tracker">
      ${regions.map(r=>{
        const cur=Math.min(d[r.key]||0,r.cap);
        const rpct=Math.round(cur/r.cap*100);
        const done=cur>=r.cap;
        const rk=escJsStr(r.key);
        return `<div class="rt-card cd-spot${done?' complete':''}">
          <div class="rt-card-hd">
            <div class="rt-card-name">${done?'✓ ':''}${deN(r.name)}</div>
            <div class="rt-card-count">${cur} / ${r.cap}</div>
          </div>
          <div class="rt-controls">
            <button class="rt-btn minus" onclick="_trackerNudge('${k}','${rk}',-1)" aria-label="−1">−</button>
            <input class="rt-input" type="number" min="0" max="${r.cap}" value="${cur}" onchange="_trackerSet('${k}','${rk}',this.value)" aria-label="Anzahl ${escHtml(deN(r.name))}">
            <button class="rt-btn" onclick="_trackerNudge('${k}','${rk}',1)" aria-label="+1">+</button>
          </div>
          <div class="rt-note">${r.note}</div>
          <div class="rt-mini-bar"><div class="rt-mini-fill" style="width:${rpct}%"></div></div>
        </div>`;
      }).join('')}
    </div>
    <button class="rt-tracker-reset" onclick="_trackerReset('${k}')">Tracker zurücksetzen</button>
  `;
  if(_fi>=0){const _n=el.querySelectorAll('.rt-btn,.rt-input')[_fi];if(_n&&_n.type!=='number')_n.focus({preventScroll:true});}
  _drB4Tag(el);
  _drB4HeadStats();
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(el);
}

function renderFragmentTracker(){
  const el=document.getElementById('secp-frtracker');
  if(!el)return;
  _renderTrackerGeneric('fr',el,FRAGMENT_REGIONS,FRAGMENT_TOTAL,{
    heroLbl:'Memory Fragments',
    barLbl:'Gesamt-Fortschritt',
    helper:'Manuelles Tracking deiner Memory-Fragment-Sammlung. Lokal gespeichert. Verteilung ist Schätzung auf Basis der Skill-Daten + Community-Karten.'
  });
}
function renderCressetTracker(){
  const el=document.getElementById('secp-crtracker');
  if(!el)return;
  _renderTrackerGeneric('cr',el,CRESSET_REGIONS,CRESSET_TOTAL,{
    heroLbl:'Abyss Cressets',
    barLbl:'Pilgrim of Wonders',
    helper:'60 Abyss-Brazier insgesamt. Jeder Cresset = 1 Abyss Artifact + Fast-Travel-Point. Bei allen 60: Trophy "Pilgrim of Wonders".'
  });
}

function _frTotal(){
  const d=loadFrTracker();
  return FRAGMENT_REGIONS.reduce((s,r)=>s+Math.min(d[r.key]||0,r.cap),0);
}
function _crTotal(){
  const d=loadCrTracker();
  return CRESSET_REGIONS.reduce((s,r)=>s+Math.min(d[r.key]||0,r.cap),0);
}

// ===== LORE TIMELINE (Run-108 Story-Graph) =====
function renderLoreTimeline(){
  const el=document.getElementById('secp-timeline'); if(!el)return;
  const frame=[{icon:'∞',phase:'Vor Run 108',title:'Archiv-Einträge bis #107',desc:'Die Archive Records im Axiom Archive (Verfasser ungenannt, nach Inhalt einer der Abyss-Wächter um Alustin und White Crow) berichten: Ein Zeitsprung rettete die Wächter vor Umbra, änderte aber nichts (Eintrag #1). Sie fanden Kliff (#4) und veränderten über viele Anläufe seine Wege und Eigenschaften — ohne Erfolg. Deutung der Guides: 107 gescheiterte Versuche.',cls:'lt-special'}];
  const chapters=(typeof CHAPTERS!=='undefined'?CHAPTERS:[]).map(c=>c.num==='Epilog'?({icon:'E',phase:'Epilog',title:c.title,desc:'Boss: '+c.boss}):({icon:String(c.num).padStart(2,'0'),phase:'Kapitel '+c.num,title:c.title,desc:'Boss: '+c.boss}));
  const reveal=[
    {icon:'🩸',phase:'Wendepunkt',title:'Caliburn und Umbra',desc:'Archive Entry #72: Caliburn „appears to be an incarnation of Umbra“ — und war nicht immer ein böser Mann. Im Finale folgen Corrupted Caliburn → Myurdin, the Avatar of Umbra → Umbra (Final).',cls:'lt-special'},
    {icon:'🕯️',phase:'Wendepunkt',title:'Hexe Marie und White Crow',desc:'Archive Entry #2: Umbra verschlang ein Fragment des White Crow. Entry #18: Dieser abgespaltene Teil, nun Hexe Marie genannt, ist von Kliff besessen und will ihn zu ihrem Sohn machen.',cls:'lt-special'},
    {icon:'🦁',phase:'Archiv-Einträge',title:'Kearush (#17)',desc:'Die Wächter wollten Kearush zu Kliffs Verbündetem machen, doch Menschen sperrten ihn in einen Zoo; in seiner Verzweiflung erschlug er alle in der Umgebung (Eintrag #17). Der Eintrag nennt nur den Namen; die Gleichsetzung mit dem Boss Kearush the Slayer (Kapitel 5) folgt dem Namen, passend zu dessen Wissenseintrag („captured by Demeniss“).',cls:'lt-special'},
    {icon:'🔮',phase:'Archiv-Einträge',title:'Die vier Sanctum-Hexen und die Witches of the East (#19, #25)',desc:'Eintrag #19: Der Verfasser bat die vier Hexen, die die Sanctums errichtet haben, um Hilfe, das Gleichgewicht im Abyss wiederherzustellen; an ihren Prüfungen scheiterte Kliff immer wieder. Eintrag #25: Weil Kliff noch viel zu schwach ist, will der Verfasser die Witches of the East in diese Welt rufen. Die Sanctums selbst beschreibt questlog als Orte, die jemand in der Vergangenheit schuf, um die Welt und ihre Vorsehung wiederherzustellen; der Antumbra-Kult verehrt sie als heiligen Boden und führt für jedes der 16 Sanctums ein nummeriertes Edikt auf (I Expiation, II Absolution, III Temperance, IV Benediction, V Atonement, VI Deliverance, VII Penitence, VIII Solace, IX Exaltation, X Renunciation, XI Revelation, XII Devotion, XIII Mortification, XIV Veneration, XV Faith, XVI Oblation).',cls:'lt-special'},
    {icon:'⚙️',phase:'Archiv-Einträge',title:'Marni und Prinz Pryce (#48, #53)',desc:'Eintrag #48: Irgendwann taucht ein Mann namens Marni an Kliffs Seite auf, führt übermäßig viel Technologie ein und macht den Weg nach Umbra komplizierter — der Verfasser fragt sich, wer Marni ist (Story-Rolle im Spiel: siehe NPCs). Eintrag #53: Der Plan, Prinz Pryce bei der Rückeroberung von Demeniss zu helfen, ist gescheitert. In den Spieldaten ist Pryce nur ein Platzhalter-NPC; seine Rolle ist nicht erfasst.',cls:'lt-special'},
    {icon:'🛡️',phase:'Archiv-Einträge',title:'Marius, Naira, Duane und Shane (#78, #82, #83)',desc:'Eintrag #78: Marius auf das Schlachtfeld zu stellen war ein Fehler; Naira fand den Tod, als sie die Bewegungen der Black Bears beobachten sollte, und ihr Tod trieb Kliff in den Wahnsinn. Eintrag #82: Dass Duane sich von den Greymanes abwandte, war eine Fehlkalkulation — die für ihn geschaffene Bindung an Shane sollte sein hitziges Wesen zügeln; Shane ging ebenfalls in die Irre und wurde zum Funken, der die Greymanes zerschlug. Eintrag #83: Mit den zerstreuten Greymanes ließ sich nichts mehr tun, Goyen blieb im Nichts zurück. Im regulären Spielverlauf leben Marius und Naira; die Guides lesen die Einträge als Berichte früherer Anläufe.',cls:'lt-special'},
    {icon:'🐉',phase:'Archiv-Einträge',title:'Blackstar (#89)',desc:'Eintrag #89: Der Verfasser bat Blackstar, den Drachen, der an den Grenzen der Welt umherstreift, um Hilfe; das Wesen tobte mit Kliff auf dem Rücken, offenbar höchst unzufrieden. Im Spiel wird Blackstar in Kapitel 11 (Quest „Whispers in the Wind“) zum Flug-Reittier.',cls:'lt-special'},
    {icon:'108',phase:'Run 108 — das Ende',title:'Der letzte Versuch',desc:'Deutung der Guides: Dein Playthrough ist Versuch Nr. 108 — Entry #107 nennt den nächsten Versuch „our final chance“. Laut consolepulse kein alternatives Ende: Die Archive Records (nach Story-Abschluss und 40 Abyss-Challenges) deuten das reguläre Ende neu.',cls:'lt-final'}
  ];
  const nodes=[...frame,...chapters,...reveal];
  el.innerHTML=cdNote({h:'<strong>Maximale Story-Spoiler:</strong> Diese Timeline zeigt den kompletten Handlungsbogen inkl. Ende. Nur lesen, wenn du durch bist.'},{kind:'warn'})
    +`<div class="lt-wrap">${nodes.map(n=>`<div class="lt-item ${n.cls||''}"><div class="lt-dot">${escHtml(deT(n.icon))}</div><div class="lt-card cd-spot"><div class="lt-phase">${escHtml(deT(n.phase))}</div><div class="lt-title">${escHtml(deT(n.title))}</div><div class="lt-desc">${escHtml(deT(n.desc))}</div></div></div>`).join('')}</div>`;
  _drB4Tag(el);
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(el);
}

function renderSecrets(){
  if(document.getElementById('secp-timeline'))renderLoreTimeline();
  // Hidden Ending Tab
  const eEnd=document.getElementById('secp-ending');
  if(eEnd){
    eEnd.innerHTML=`
      <div class="sec-hero cd-spot">
        <div class="sec-hero-title">Run 108 — das Hidden Ending</div>
        <div class="sec-hero-body">
          <span class="sec-hero-num">108</span><div class="sec-hero-txt">Die sechs <em>Aufzeichnungen aus dem Archiv</em> im Archiv des Axioms (Verfasser ungenannt) enthalten nummerierte Einträge bis <strong>#107</strong>: Nach einem Zeitsprung suchen die Abyss-Wächter um <strong>Weiße Krähe und Alustin</strong> einen Helden gegen Umbra, finden Kliff und verändern über viele Anläufe seine Wege — ohne Erfolg. Laut Eintrag #72 scheint Caliburn eine <em>Inkarnation Umbras</em> zu sein; laut #2 und #18 ist Hexe Marie der von Umbra verschlungene, abgespaltene Teil des White Crow und von Kliff besessen („wishing to make him her son“). <em>Deutung der Guides:</em> Der gespielte Durchlauf ist Versuch Nr. 108 — Eintrag #107 nennt den nächsten Versuch die letzte Chance. Laut consolepulse ist das kein alternatives Ende, sondern eine Lore-Ebene zum regulären Ende.</div>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">🎯</span>Trigger / Voraussetzungen</div>
        <div class="sec-block-body">
          <p>Erst freischaltbar <strong>nach vollständigem Story-Abschluss</strong>:</p>
          <ul>
            <li>Prolog + alle <strong>12 Kapitel</strong> + Epilog (nach Kap. XII)</li>
            <li>Alle <strong>40 Abyss-Herausforderungen</strong> inkl. <em>Dimensionsrahmen</em> (Kap. XII)</li>
            <li>Nicht erforderlich: die 4 Eternal-Corridor-Rätsel — gehören zur optionalen Questreihe um Marni</li>
          </ul>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">📖</span>Schritt-für-Schritt</div>
        <div class="sec-block-body">
          <ol>
            <li>Per Nexus-Teleport zum <strong>Archiv des Axioms</strong> (eigener Abyss-Nexus · laut VULKK und consolepulse im Pfad der Vorsehung, laut VULKK unten links auf der Abyss-Karte) — schon in Kapitel 1 freigeschaltet (Quest „Polar Opposites“)</li>
            <li>In die <strong>Library</strong> eintreten — laut VULKK sind <em>Spirit Skills hier blockiert</em> (kein Kraftfaust: Sprung)</li>
            <li><strong>Macht des Axioms</strong> nutzen, um den <strong>3. Stock</strong> zu erreichen</li>
            <li>Auf den Bücherregalen liegen <strong>6 Archive-Records-Bücher</strong> — alle aufnehmen</li>
            <li><strong>Jede Seite (links + rechts) scannen</strong> — die Bücher enthalten zusammen <strong>42 nummerierte Knowledge Logs</strong></li>
          </ol>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">📚</span>Die 6 Archive-Records-Bücher</div>
        <div class="sec-block-body">
          <div class="sec-block-grid">
            <div><strong>Vol I:</strong> 8 Logs (Nr. 1, 2, 3, 4, 5, 7, 8, 16)</div>
            <div><strong>Vol II:</strong> 8 Logs (Nr. 17, 18, 19, 25, 26, 35, 36, 38)</div>
            <div><strong>Vol III:</strong> 8 Logs (Nr. 39, 45, 46, 47, 48, 53, 54, 59)</div>
            <div><strong>Vol IV:</strong> 8 Logs (Nr. 60, 61, 62, 66, 67, 71, 72, 77)</div>
            <div><strong>Vol V:</strong> 7 Logs (Nr. 78, 82, 83, 89, 90, 98, 99)</div>
            <div><strong>Vol VI:</strong> 3 Logs (Nr. 100, 106, 107)</div>
          </div>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">🔍</span>Die "107"-Markierungen (versteckt in der Welt, laut VULKK — Einzelquelle)</div>
        <div class="sec-block-body">
          <ol>
            <li><strong>Archiv des Axioms:</strong> Rückwand neben dem Teleporter, gegenüber Eingang</li>
            <li><strong>Goyen's Höhle (Nest of Valor):</strong> rechts der Arena, steinerne Treppe hoch — über dem Bett <strong>mit der Laterne beleuchten</strong>. 107 Striche werden sichtbar. Mit Licht reflektieren auch möglich, bei Tageslicht schwerer zu zählen</li>
          </ol>
          <div class="lore-callout">
            <strong>Einordnung:</strong> Laut Archive Entry #45 nahm ein früherer Schützling der Wächter nach dem Verlust seiner Gefährten den Namen Goyen an; #47 nennt ihn „our painstaking creation“, gefangen in Umbra, und in #99 wird Goyen gebeten, „his younger spirit“ zu leiten. <em>Fan-Deutung:</em> Goyen ist Kliff aus einem früheren Durchlauf und hat die Wiederholungen mitgezählt.
          </div>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">📰</span>Quelle</div>
        <div class="sec-block-body">
          <p>Archive Records Vol. I–VI und Archive Entries #1–#107: questlog.gg (Knowledge 1004713–1004754) · Voraussetzungen und Run-108-Deutung: consolepulse.com (Crimson Desert Ending Explained) · vulkk.com/2026/05/17/how-to-unlock-the-hidden-ending-in-crimson-desert — Stand: 17.05.2026 (RubyRose / Vulkk) · geprüft 04.10.2026</p>
        </div>
      </div>
    `;
  }

  // Memory Fragments
  const eFr=document.getElementById('secp-fragments');
  if(eFr){
    eFr.innerHTML=`
      <div class="sec-hero cd-spot">
        <div class="sec-hero-title">Memory Fragments &amp; Visione</div>
        <div class="sec-hero-body">
          <span class="sec-hero-num">201</span><div class="sec-hero-txt">Memory Fragments verzeichnet die interaktive Karte von crimsondesert.th.gl (Stand 07.04.2026). Patch 2.00.00 hat laut offiziellen Notes weitere Erinnerungsfragmente hinzugefügt (ohne Anzahl); eine belegte aktuelle Gesamtzahl gibt es nicht (consolepulse nennt für die Knowledge-Kategorie Memory Fragments 327, Einzelquelle; die Fortschrittsanzeige im Knowledge-Menü führt in dieser Kategorie 214 Einträge, siehe Seite Sammelgegenstände). Die drei Zahlen 201, 214 und 327 stammen aus unterschiedlichen Zählweisen und Zeitpunkten und werden hier nicht gegeneinander entschieden. Verteilt über alle 5 Regionen + Abyss. Sind <em>keine pickup-Items</em> — ortsgebundene Knowledge-Events, mit der Laterne entdeckt und mit der <em>Visione</em> abspielbar.</div>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">🪖</span>Visione freischalten</div>
        <div class="sec-block-body">
          <ul>
            <li><strong>Quest:</strong> ${linkifyXrefs('Where the Light Leads')} / Unexpected Gift — Hauptstory <strong>Kapitel 2</strong></li>
            <li><strong>Ort:</strong> Spitze des <strong>Löwenmähne-Wachturm</strong> in Hernand</li>
            <li>Wird in mehreren späteren Quests verlangt</li>
            <li>Seit Patch 1.00.03 (23.03.2026) wird die Visione laut den offiziellen Patch Notes nach dem Lesen eines Erinnerungsfragments mit der Laterne <em>automatisch ausgerüstet und abgespielt</em></li>
          </ul>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">🔵</span>Erinnerungsfragment entdecken</div>
        <div class="sec-block-body">
          <ol>
            <li>Visione muss im Inventar sein</li>
            <li>Out-of-Combat <strong>Laterne</strong> raushalten (PC: <code>CTRL</code> · PS: <code>L1</code> · Xbox: <code>LB</code>)</li>
            <li>In Nähe eines Fragments <strong>pulsiert die Laterne blau</strong> und zeigt Geister-Hologramme</li>
            <li>Stillhalten bis <strong>"Learning in Progress"</strong>-Leiste oben links voll ist</li>
            <li>Fragment ist freigeschaltet und ab sofort im Visione-Katalog abspielbar</li>
          </ol>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">▶️</span>Abspielen (3 Wege)</div>
        <div class="sec-block-body">
          <ul>
            <li><strong>Aus dem Inventar</strong> (empfohlen — am schnellsten): Visione hovern → Use halten → Memory wählen</li>
            <li><strong>Gear Quick Slot Radial:</strong> <code>F2</code> / D-Pad Left halten → Helmet-Slot → Visione → Play → Memory wählen</li>
            <li><strong>Contextual Quick-Menu:</strong> Nach Entdeckung eines neuen Fragments ersetzt die Visione-Anzeige kurzzeitig das Quick-Menu</li>
          </ul>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">📌</span>Wichtige Storyfragmente</div>
        <div class="sec-block-body">
          <ul>
            <li><strong>Löwenmähne-Wachturm</strong> (Hernand, Kapitel 2): Mission „Erinnerungsfragment“ der Quest Unerwartetes Geschenk — hier erhältst du die Visione</li>
            <li><strong>Palast in der Demeniss-Hauptstadt</strong> (Kapitel 8, Quest „Die Blutkrönung“): Erinnerungsfragment im 2. Stock — Pflichtschritt der Hauptstory</li>
          </ul>
          <p style="margin-top:8px"><strong>Erinnerungsfragment als Questschritt</strong> (Kap. 2): Laut questlog werden die Erinnerungen „Hornless Goats“ (die Banditen, die die Ziegenhörner stahlen) und „Lair of Animal Thieves“ (der Drahtzieher der Vorfälle in Hernand) in der Mission „Shakatu's Reward“ der Kailok-Quest „The End of Greed“ vergeben. Frühere Guide-Angaben ordnen Fragmente den Aushang-Quests aus „Hernand in Chaos“ zu („Trial After Trial“: gestohlene Rinder; „The Man Trapped in the Mire“: „Hornless Goat“; „Secrets Hidden in the Dark“: „Lair of the Animal Thieves“). Die letzten beiden Missionsnamen sind in questlog nicht auffindbar; dort enthält „Hernand in Chaos“ u. a. „Down in the Muck“ und „Shadowed Secrets“, und „Trial After Trial“ hat keine Fragment-Belohnung. Die Zuordnung ist nicht abschließend geklärt.</p>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">🗺️</span>Interaktive Karte</div>
        <div class="sec-block-body">
          <p>Vollständige Memory-Fragment-Karte mit allen 201 Positionen: <a href="https://crimsondesert.th.gl/guides/Memory%20Fragment" target="_blank" rel="noopener" style="color:var(--gold)">crimsondesert.th.gl/guides/Erinnerungsfragment</a> (zuletzt aktualisiert 07.04.2026)</p>
        </div>
      </div>
    `;
  }

  // Cressets
  const eCr=document.getElementById('secp-cressets');
  if(eCr){
    eCr.innerHTML=`
      <div class="sec-hero cd-spot">
        <div class="sec-hero-title">Abyss-Grenzsteine — Pilgrim of Wonders</div>
        <div class="sec-hero-body">
          <span class="sec-hero-num">60</span><div class="sec-hero-txt">verborgene Abyss-Brazier in Klippen, Höhlen, Felsspitzen, hinter Treibsand-Feldern. Verteilt über alle 5 Regionen. <em>Prestigeträchtigste Sammelgegenstände-Endgame.</em></div>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">🎁</span>Belohnung pro Cresset</div>
        <div class="sec-block-body">
          <ul>
            <li><strong>1 Abyss-Artefakt</strong> pro entdecktem Cresset — die Lernwährung für Fähigkeiten (seit 2.00.00 erhalten die anderen Charaktere beim Einsatz gleich viele Abyss-Verknüpfungen)</li>
            <li><strong>Fast-Travel-Point</strong> an jeder Location — essentiell für Late-Game-Mobility</li>
            <li>Achievement / Trophy <strong>"Pilgrim of Wonders"</strong> bei allen 60 (Trophäe: alle Secret-Places-Herausforderungen — jede wird durch das Finden eines Abyss-Grenzsteins abgeschlossen)</li>
          </ul>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">🗺️</span>Regionale Verteilung</div>
        <div class="sec-block-body">
          <div class="cresset-region-grid">
            ${SECRETS_CRESSET_REGIONS.map(r=>`
              <div class="cresset-region cd-spot">
                <div class="cresset-region-name">${deN(r.name)}</div>
                <div class="cresset-region-info">${r.info}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">⚡</span>Pflicht-Traversal-Fähigkeiten für High-Tier-Cressets</div>
        <div class="sec-block-body">
          <ul>
            <li>${linkifyXrefs('Aerial Force Palm')} — Vertikal-Boost</li>
            <li><strong>Flight (Crow's Wing)</strong> (Gleiten) — Horizontal-Reach</li>
            <li>${linkifyXrefs('Aerial Force Palm')} mehrfach in der Luft einsetzen (laut PowerPyx dreimal; nach kurzem Stillstand erneut, nicht sofort hintereinander spammen) — höchste Peaks</li>
          </ul>
          <div class="lore-callout">
            Diese Skills <strong>früh priorisieren</strong>, wenn man Cressets effizient farmen will. Workaround vor Skill-Unlock: <strong>Precision Jumping</strong> via "ohne Stamina-Verbrauch" Klettern (siehe Tab "Versteckte Mechaniken").
          </div>
        </div>
      </div>
    `;
  }

  // Easter Eggs
  if(eCr)eCr.insertAdjacentHTML('beforeend',_thFolds('grenzsteine'));
  const eEa=document.getElementById('secp-easter');
  if(eEa){
    eEa.innerHTML=`
      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">🥚</span>Pop-Culture Easter Eggs</div>
        <div class="sec-block-body">
          <div class="easter-grid">
            ${SECRETS_EASTER_EGGS.map(e=>`
              <div class="easter-card cd-spot">
                <div class="easter-card-hd">
                  <span class="easter-card-ico">${e.ico}</span>
                  <div style="flex:1;min-width:0">
                    <div class="easter-card-name">${deN(e.name)}</div>
                    <div class="easter-card-ref">${e.ref}</div>
                  </div>
                </div>
                <div class="easter-card-body">${e.body}</div>
                <div class="easter-card-reward">🎁 ${e.reward}</div>
              </div>
            `).join('')}
          </div>
          <p style="font-size:var(--fs-11);color:var(--dim);margin-top:14px;line-height:1.5">Quelle: dropreference.com/en/blog/guide/crimson-desert-secrets-easter-eggs-2026 · allthings.how · thegameswiki.com · giga.de (Drachensturz-Schlucht) · questlog.gg (Salvatore, Goldbarren)</p>
        </div>
      </div>
    `;
  }

  // Hidden Locations
  const eLo=document.getElementById('secp-locations');
  if(eLo){
    eLo.innerHTML=`
      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">📍</span>Hidden Locations</div>
        <div class="sec-block-body">
          <div class="easter-grid">
            ${SECRETS_LOCATIONS.map(l=>`
              <div class="easter-card cd-spot">
                <div class="easter-card-hd">
                  <span class="easter-card-ico">${l.ico}</span>
                  <div style="flex:1;min-width:0">
                    <div class="easter-card-name">${deN(l.name)}</div>
                    <div class="easter-card-ref">${l.ref}</div>
                  </div>
                </div>
                <div class="easter-card-body">${l.body}</div>
                <div class="easter-card-reward">🎁 ${l.reward}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Hidden Weapons
  if(eLo)eLo.insertAdjacentHTML('beforeend',_thFolds('schreine'));
  const eWe=document.getElementById('secp-weapons');
  if(eWe){
    eWe.innerHTML=`
      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">⚔️</span>Hidden Weapons</div>
        <div class="sec-block-body">
          <p style="margin-bottom:11px">Drei leicht zu übersehende Waffen. Hollow Visage und Survivor's Solitude liegen in Truhen in Höhlen hinter Wasserfällen; die Vessel of Dark Pursuit trägt der Boss Antumbra's Sword im Sanctum of Absolution.</p>
          <div class="easter-grid">
            ${SECRETS_HIDDEN_WEAPONS.map(w=>`
              <div class="easter-card cd-spot">
                <div class="easter-card-hd">
                  <span class="easter-card-ico">⚔️</span>
                  <div style="flex:1;min-width:0">
                    <div class="easter-card-name">${deN(w.name)}</div>
                    <div class="easter-card-ref">ATK ${w.atk} (Refinement +10) · ${w.extra}</div>
                  </div>
                </div>
                <div class="easter-card-body"><strong>Fundort:</strong> ${w.loc}</div>
                <div class="easter-card-reward">💡 ${w.difficulty}</div>
              </div>
            `).join('')}
          </div>
          <div class="lore-callout" style="margin-top:14px">
            <strong>Wasserfall-Höhlen allgemein:</strong> 43 Uferhöhle im Spiel, alle hinter Wasserfällen. Eintritt: auf Stein-Plattform stellen, <strong>Stab-Attack</strong> durch den Wasservorhang. Jede enthält Treasure Chest.
          </div>
        </div>
      </div>
    `;
  }

  // Versteckte Mechaniken
  const eMe=document.getElementById('secp-mechanics');
  if(eMe){
    eMe.innerHTML=`
      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">🔧</span>Versteckte Spielmechaniken</div>
        <div class="sec-block-body">
          <div class="easter-grid">
            ${SECRETS_MECHANICS.map(m=>`
              <div class="easter-card cd-spot">
                <div class="easter-card-hd">
                  <span class="easter-card-ico">${m.ico}</span>
                  <div class="easter-card-name" style="flex:1">${deN(m.name)}</div>
                </div>
                <div class="easter-card-body">${m.body}</div>
                <div class="easter-card-reward">🎁 ${m.reward}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Such-Tools
  const eTo=document.getElementById('secp-tools');
  if(eTo){
    eTo.innerHTML=`
      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">🔎</span>Wichtige Such-Tools</div>
        <div class="sec-block-body">
          ${_drB4ToolCards()}
          <div class="lore-callout" style="margin-top:14px">
            <strong>Reflex:</strong> An jeder neuen erhöhten Vista <strong>UND</strong> an jedem neuen Zone-Eingang <strong>beide</strong> aktivieren (Laterne + Guiding Light). Spart Stunden.
          </div>
        </div>
      </div>
    `;
  }

  // Priorität
  const ePr=document.getElementById('secp-priority');
  if(ePr){
    ePr.innerHTML=`
      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">⚡</span>Was zuerst freischalten?</div>
        <div class="sec-block-body">
          <p>Reihenfolge für effizientes Secret-Hunting:</p>
          <ol class="priority-list">
            <li><strong>Visione</strong> (Kap. 2 Hernand) — Pflicht für Erinnerungsfragmente</li>
            <li><strong>Dunkle Nebellaterne</strong> (Alfonso-Quest, Hernand) — Mehrzweck-Secret-Scanner</li>
            <li>${linkifyXrefs('Force Palm')} + ${linkifyXrefs('Aerial Force Palm')} — für Abyss Cressets</li>
            <li><strong>Flug</strong> (Kap. 1, Quest „Die Frau in Weiß“: Weiße Krähe verleiht die Flugfähigkeit) — Horizontal-Reach Cressets</li>
            <li><strong>Macht des Axioms</strong> — Archiv des Axioms 3. Stock = Hidden Ending Books</li>
            <li>Alle Main Quests + 40 Abyss Challenges → <strong>Hidden Ending</strong></li>
          </ol>
        </div>
      </div>

      <div class="sec-block cd-spot">
        <div class="sec-block-hd"><span class="sec-block-hd-ico">📰</span>Quellen (Stand: 20.05.2026)</div>
        <div class="sec-block-body">
          <ul style="font-size:var(--fs-11);color:#beb5a8">
            <li><a href="https://vulkk.com" target="_blank" rel="noopener" style="color:var(--gold)">vulkk.com</a> — Visione-Guide + Hidden-Ending-Guide (RubyRose, Vulkk)</li>
            <li><a href="https://dropreference.com" target="_blank" rel="noopener" style="color:var(--gold)">dropreference.com</a> — Easter-Eggs-Guide 2026 (yuux, 28.03.2026)</li>
            <li><a href="https://crimsondesert.th.gl" target="_blank" rel="noopener" style="color:var(--gold)">crimsondesert.th.gl</a> — interaktive Memory-Fragment-Karte</li>
            <li><a href="https://mapmaster.io/games/crimson-desert" target="_blank" rel="noopener" style="color:var(--gold)">mapmaster.io</a> — 201 Fragment Locations</li>
            <li><a href="https://powerpyx.com" target="_blank" rel="noopener" style="color:var(--gold)">powerpyx.com</a> — Erinnerungsfragment Walkthrough</li>
            <li><a href="https://crimsondesertwiki.net" target="_blank" rel="noopener" style="color:var(--gold)">crimsondesertwiki.net</a> — Hidden Secrets-Guide</li>
          </ul>
        </div>
      </div>
    `;
  }
  _drB4Init();
}
/* Eigene Listener (B4): Pillenklick der Bereiche -> secretsTab */
document.addEventListener('cd-pills',e=>{
  const d=e.detail;if(!d||d.name!=='drb4-tab')return;
  if(typeof secretsTab==='function')secretsTab(d.value);
});

// ===== FAVORITEN-SYSTEM (universal) =====
function loadFavs(){return lsJson('cd_favs',{});}
function saveFavs(d){lsSet('cd_favs',JSON.stringify(d));}
function isFav(kind,name){
  const f=loadFavs();
  return !!(f[kind]&&f[kind].includes(name));
}
function toggleFav(kind,name){
  const f=loadFavs();
  if(!f[kind])f[kind]=[];
  if(f[kind].includes(name))f[kind]=f[kind].filter(x=>x!==name);
  else f[kind].push(name);
  saveFavs(f);
  // Update all fav-btns for this kind+name in DOM
  document.querySelectorAll(`.fav-btn[data-fav-kind="${kind}"][data-fav-name="${name.replace(/"/g,'&quot;')}"]`).forEach(b=>{
    b.classList.toggle('on',f[kind].includes(name));
    b.setAttribute('aria-pressed',f[kind].includes(name)?'true':'false');
  });
  // Re-render fav section if visible
  if(typeof renderFavorites==='function')renderFavorites();
}
function favBtn(kind,name,inline){
  const on=isFav(kind,name);
  const safe=name.replace(/'/g,"\\'").replace(/"/g,'&quot;');
  return `<button class="fav-btn${on?' on':''}${inline?' fav-inline':''}" data-fav-kind="${kind}" data-fav-name="${name.replace(/"/g,'&quot;')}" onclick="event.stopPropagation();toggleFav('${kind}','${safe}')" aria-pressed="${on?'true':'false'}" title="${on?'Aus Favoriten entfernen':'Zu Favoriten hinzufügen'}">★</button>`;
}
function renderFavorites(){
  const el=document.getElementById('fav-list');
  if(!el)return;
  const f=loadFavs();
  const totalCount=Object.values(f).reduce((a,c)=>a+(c?c.length:0),0);
  if(totalCount===0){
    el.innerHTML=`<div class="fav-empty">
      <div style="font-size:38px;margin-bottom:9px;opacity:.4">⭐</div>
      <div style="font-family:var(--f-display);font-weight:700;font-size:15px;color:var(--iron-gall);margin-bottom:6px;letter-spacing:.02em">Keine Favoriten</div>
      <div>Klick auf ⭐ bei einem Boss, Skill, Waffe oder Mount um ihn hier zu sammeln.</div>
    </div>`;
    return;
  }
  let out='';
  Object.entries(FAV_KINDS).forEach(([k,info])=>{
    const list=f[k]||[];
    if(!list.length)return;
    const cards=list.map(n=>_favItemCard(k,n)).filter(Boolean);
    if(!cards.length)return;
    out+=`<div class="fav-cat-hd">${info.ico} ${info.label}<span class="fav-cat-count">${cards.length}</span></div>
      <div class="fav-grid">`;
    out+=cards.join('');
    out+=`</div>`;
  });
  el.innerHTML=out;
}
function _favItemCard(kind,name){
  const safe=name.replace(/'/g,"\\'").replace(/"/g,'&quot;');
  let ico='';
  let meta='';
  let action='';
  if(kind==='boss'){
    const b=BOSSES.find(x=>x.name===name);
    if(!b)return '';
    ico=BOSS_IMGS[name]?`<img class="fav-item-ico" src="${BOSS_IMGS[name]}" alt="${deN(name).replace(/"/g,'&quot;')}" loading="lazy" onerror="_fexFb(this)">`:'';
    meta=(b.chapter?'Kap. '+b.chapter+' · ':'')+b.region;
    action=`showSec('bosses');document.getElementById('si').value='${safe}';doSearch('${safe}')`;
  } else if(kind==='skill'){
    const m=_buildXrefMap();
    const sk=m.skills[name];
    if(!sk)return '';
    const _skImg=skillImg(name,((m.skillVariants[name]||[])[0]||{}).ch);
    ico=_skImg?`<img class="fav-item-ico" src="${_skImg}" alt="${deN(name).replace(/"/g,'&quot;')}" loading="lazy">`:`<div class="fav-item-ico" style="display:flex;align-items:center;justify-content:center;font-size:18px;color:rgba(201,162,39,.4)">✦</div>`;
    meta=sk.effect||sk.prereq||'';
    action=`showSec('skills');document.getElementById('si').value='${safe}';doSearch('${safe}')`;
  } else if(kind==='weapon'){
    const w=WEAPONS.find(x=>x.name===name);
    if(!w)return '';
    ico=WEAPON_IMGS[name]?`<img class="fav-item-ico" src="${WEAPON_IMGS[name]}" alt="${deN(name).replace(/"/g,'&quot;')}" loading="lazy" onerror="_fexFb(this)">`:'';
    meta=w.type+(w.atk?' · ATK '+w.atk:'');
    action=`showSec('weapons');document.getElementById('si').value='${safe}';doSearch('${safe}')`;
  } else if(kind==='mount'){
    const mt=MOUNTS.find(x=>x.name===name);
    if(!mt)return '';
    ico=MOUNT_IMGS[name]?`<img class="fav-item-ico" src="${MOUNT_IMGS[name]}" alt="${deN(name).replace(/"/g,'&quot;')}" loading="lazy">`:'';
    meta=mt.type;
    action=`showSec('mounts');document.getElementById('si').value='${safe}';doSearch('${safe}')`;
  } else if(kind==='build'){
    meta='Eigener Build';
    action=`showSec('builds')`;
    ico=`<div class="fav-item-ico" style="display:flex;align-items:center;justify-content:center;font-size:20px;color:rgba(201,162,39,.6)">⚙️</div>`;
  }
  if(!action)return '';
  return `<div class="fav-item" onclick="${action}">
    ${ico||'<div class="fav-item-ico"></div>'}
    <div class="fav-item-info">
      <div class="fav-item-name">${name}</div>
      <div class="fav-item-meta">${meta}</div>
    </div>
    <button class="fav-remove" onclick="event.stopPropagation();toggleFav('${kind}','${safe}')" title="Aus Favoriten entfernen" aria-label="Entfernen">✕</button>
  </div>`;
}

// ===== RECENTLY-VIEWED =====
function loadRecent(){return lsJson('cd_recent',[]);}
function trackRecent(entry){
  // entry: {kind, name, sec}
  let r=loadRecent().filter(x=>!(x.kind===entry.kind&&x.name===entry.name));
  r.unshift(entry);
  r=r.slice(0,8);
  lsSet('cd_recent',JSON.stringify(r));
  renderRecentSidebar();
}
function renderRecentSidebar(){
  const el=document.getElementById('sb-recent-list');
  const wrap=document.getElementById('sb-recent');
  if(!el||!wrap)return;
  const r=loadRecent();
  if(!r.length){wrap.style.display='none';return;}
  wrap.style.display='block';
  el.innerHTML=r.map(x=>{
    const info=FAV_KINDS[x.kind]||{ico:'·'};
    const safe=x.name.replace(/'/g,"\\'");
    return `<div class="recent-item" role="button" tabindex="0" onclick="showSec('${x.sec}');document.getElementById('si').value='${safe}';doSearch('${safe}')" title="${deN(x.name).replace(/"/g,'&quot;')}">
      <span class="recent-item-ico">${info.ico}</span>${deN(x.name)}
    </div>`;
  }).join('');
}

// ===== ITEM COMPARE (Weapons) =====
let _icState={a:null,b:null};
function openItemCompare(){
  if(typeof WEAPONS==='undefined')return;
  const sa=document.getElementById('ic-sel-a');
  const sb=document.getElementById('ic-sel-b');
  if(!sa||!sb)return;
  // Filter zu Waffen mit gesetztem ATK (kuratiert) priorisieren
  const sorted=[...WEAPONS].sort((a,b)=>(a.source&&!b.source)?-1:(b.source&&!a.source)?1:0);
  const opts=sorted.map(w=>`<option value="${w.name.replace(/"/g,'&quot;')}">${deN(w.name)} (${deT(w.type)})</option>`).join('');
  sa.innerHTML='<option value="">— Waffe A wählen —</option>'+opts;
  sb.innerHTML='<option value="">— Waffe B wählen —</option>'+opts;
  if(_icState.a){sa.value=_icState.a;}else{sa.value=sorted[0]?.name||'';_icState.a=sa.value;}
  if(_icState.b){sb.value=_icState.b;}else{sb.value=sorted[1]?.name||'';_icState.b=sb.value;}
  renderItemCompare();
  document.getElementById('ic-modal').classList.add('show');
  modalFocusOpen('ic-modal');
}
function closeItemCompare(){
  document.getElementById('ic-modal').classList.remove('show');
  modalFocusClose();
}
function _icDetail(w){
  if(!w)return '<div style="text-align:center;color:var(--dim);padding:30px 0;font-size:12px">Waffe auswählen…</div>';
  const img=WEAPON_IMGS[w.name];
  return `${img?`<img class="cmp-img" style="height:96px;object-fit:contain;background:rgba(255,255,255,.04);padding:8px" src="${img}" alt="${escHtml(deN(w.name))}" loading="lazy" onerror="if(_fexFb(this))return;this.style.display='none'">`:''}
    <div class="cmp-name">${escHtml(deN(w.name))}</div>
    <div class="cmp-meta"><span class="tag tx">${escHtml(deT(w.type))}</span></div>
    <div class="cmp-row"><span class="cmp-row-lbl">ATK</span><span class="cmp-row-val">${w.atk!=null?w.atk:'<span style="color:var(--dim)">–</span>'}</span></div>
    <div class="cmp-row"><span class="cmp-row-lbl">Crit</span><span class="cmp-row-val">${w.crit!=null?w.crit:(w.crit_none?'<span style="color:var(--dim)" title="kein Crit-Stat (questlog.gg / gaming.tools führen kein Feld)">–</span>':'<span style="color:var(--dim)">–</span>')}</span></div>
    <div class="cmp-row"><span class="cmp-row-lbl">Slots</span><span class="cmp-row-val">${w.slots!=null?w.slots:'<span style="color:var(--dim)">–</span>'}</span></div>
    <div class="cmp-row"><span class="cmp-row-lbl">Quelle</span><span class="cmp-row-val">${w.source&&w.source.trim()?escHtml(deT(w.source)):'<span style="color:var(--dim)">Sammelimport</span>'}</span></div>
    <div class="cmp-row"><span class="cmp-row-lbl">Cores</span><span class="cmp-row-val">${escHtml(deT(w.built_in))||'<span style="color:var(--dim)">–</span>'}</span></div>
    <div class="cmp-row"><span class="cmp-row-lbl">Notizen</span><span class="cmp-row-val" style="font-size:var(--fs-10-5);color:#beb5a8">${escHtml(deT(w.notes))||'<span style="color:var(--dim)">–</span>'}</span></div>`;
}
function renderItemCompare(){
  const sa=document.getElementById('ic-sel-a');
  const sb=document.getElementById('ic-sel-b');
  _icState.a=sa.value;_icState.b=sb.value;
  const wA=WEAPONS.find(x=>x.name===sa.value);
  const wB=WEAPONS.find(x=>x.name===sb.value);
  document.getElementById('ic-detail-a').innerHTML=_icDetail(wA);
  document.getElementById('ic-detail-b').innerHTML=_icDetail(wB);
  // Diff-Highlight ATK
  if(wA&&wB){
    const aDoc=document.getElementById('ic-detail-a');
    const bDoc=document.getElementById('ic-detail-b');
    const fields=['atk','crit','slots'];
    fields.forEach((f,i)=>{
      if(wA[f]!=null&&wB[f]!=null&&wA[f]!==wB[f]){
        const winner=wA[f]>wB[f]?'a':'b';
        const rowA=aDoc.querySelectorAll('.cmp-row')[i];
        const rowB=bDoc.querySelectorAll('.cmp-row')[i];
        if(rowA&&rowB){
          rowA.querySelector('.cmp-row-val').classList.toggle('cmp-row-diff',winner==='a');
          rowB.querySelector('.cmp-row-val').classList.toggle('cmp-row-diff',winner==='b');
        }
      }
    });
  }
}

// ===== EIGENE BUILDS SPEICHERN =====
function loadSavedBuilds(){return lsJson('cd_saved_builds',[]);}
function saveBuildPreset(){
  if(!_boState.style||!_boState.phase)return alert('Wähle Stil und Phase, bevor du speicherst.');
  const key=_boState.style+'-'+_boState.phase;
  const recipe=BUILD_RECIPES[key];
  if(!recipe)return alert('Keine Empfehlung für diese Kombination — nicht speicherbar.');
  const nameInput=document.getElementById('bo-save-name');
  const customName=(nameInput?.value||'').trim();
  const style=BUILD_STYLES.find(s=>s.k===_boState.style);
  const phase=BUILD_PHASES.find(p=>p.k===_boState.phase);
  const builds=loadSavedBuilds();
  const newBuild={
    id:'b'+Date.now(),
    name:customName||`${style.name} · ${phase.l}`,
    style:_boState.style,
    phase:_boState.phase,
    recipe:{...recipe},
    saved:Date.now()
  };
  builds.unshift(newBuild);
  lsSet('cd_saved_builds',JSON.stringify(builds));
  if(nameInput)nameInput.value='';
  renderSavedBuilds();
  // Show micro-toast
  const toast=document.getElementById('toast');
  if(toast){toast.textContent='Build gespeichert!';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1500);}
}
function deleteSavedBuild(id){
  if(!confirm('Diesen Build löschen?'))return;
  const builds=loadSavedBuilds().filter(b=>b.id!==id);
  lsSet('cd_saved_builds',JSON.stringify(builds));
  renderSavedBuilds();
}
function loadSavedBuild(id){
  const b=loadSavedBuilds().find(x=>x.id===id);
  if(!b)return;
  _boState.style=b.style;
  _boState.phase=b.phase;
  renderBuildOptimizer();
}
function renderSavedBuilds(){
  const cont=document.getElementById('bo-saved');
  if(!cont)return;
  const builds=loadSavedBuilds();
  if(!builds.length){cont.innerHTML='';return;}
  cont.innerHTML=`<div class="bo-saved-hd"><span>Eigene Builds</span><span class="drb1-sv-n">${builds.length} gespeichert</span></div>
    <div class="bo-saved-list">
      ${builds.map(b=>{
        const style=BUILD_STYLES.find(s=>s.k===b.style);
        const phase=BUILD_PHASES.find(p=>p.k===b.phase);
        const dt=new Date(b.saved||Date.now()).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit'});
        return `<div class="bo-saved-card cd-spot">
          <span class="drb1-sv-g" aria-hidden="true">${style?style.ico:'⊞'}</span>
          <div class="bo-saved-info">
            <div class="bo-saved-name">${escHtml(deN(b.name))}</div>
            <div class="bo-saved-meta">${style?style.name:'?'} · ${phase?phase.l:'?'} · ${dt}</div>
          </div>
          <div class="bo-saved-actions">
            <button class="bo-saved-btn" onclick="loadSavedBuild('${escJsStr(b.id)}')" title="Build laden">Laden</button>
            <button class="bo-saved-btn danger" onclick="deleteSavedBuild('${escJsStr(b.id)}')" title="Löschen" aria-label="Build löschen">✕</button>
          </div>
        </div>`;
      }).join('')}
    </div>`;
}

// ===== SMART FILTER (Tag-Click) =====
function applyBossFilter(kind,val){
  const sec=document.getElementById('sec-bosses');
  if(!sec)return;
  if(kind==='region'){
    const s=document.getElementById('bf-reg');
    if(s){s.value=val;}
  } else if(kind==='type'){
    // Typ-Chip der Bosskarte: Wert stammt aus bossType(b), also derselben Logik wie der bf-type-Filter
    const t=document.getElementById('bf-type');
    if(t){t.value=val;}
  } else if(kind==='chapter'){
    // No direct chapter-filter — use search instead
    const si=document.getElementById('si');
    if(si){si.value=val;doSearch(val);}
    return;
  }
  if(typeof renderBosses==='function')renderBosses();
  if(typeof renderRegionHeatmap==='function')renderRegionHeatmap();
  if(typeof refreshSectionStats==='function')refreshSectionStats();
}

// ===== REGION HEATMAP =====
// Volle Region-Gradienten (datei-global, damit Boss-Heatmap UND Quest-Hero dieselben nutzen).
// Kapitel -> Haupt-Schauplatz, verifiziert vs PowerPyx/Fextralife/game8 (2026-06).
// Nur high/medium werden farbcodiert; low (Kap.10) bleibt neutral. ch ist String wie in MAIN_QUESTS.
function regAccent(region){return region?(REGION_ACCENT[region]||null):null;}
function normReg(s){s=String(s||'');const h=s.split(/ - | — | \(/)[0].trim();if(/^(The )?Abyss\b/.test(h))return 'The Abyss';return REG_KEYS.find(k=>h.startsWith(k))||REG_KEYS.find(k=>s.includes(k))||null;}
// Region-Akzent eines Kapitels nur wenn Faktenlage sicher genug (conf!=low), sonst null -> neutral gold.
function chapAccent(ch){const m=CH_REGION[ch];if(!m||m.conf==='low'||!m.region)return null;return{region:m.region,col:regAccent(m.region)};}
function applyRegionAtmosphere(reg){
  const sec=document.getElementById('sec-bosses');
  if(!sec)return;
  const col=REGION_ACCENT[reg];
  if(col){sec.style.setProperty('--reg-atm',col);sec.classList.add('reg-atm-on');}
  else{sec.classList.remove('reg-atm-on');}
}
function renderRegionHeatmap(){
  const el=document.getElementById('region-heatmap');
  if(!el||typeof BOSSES==='undefined')return;
  const REGIONS=['Hernand','Pailune','Demeniss','Delesyia','Crimson Desert','The Abyss'];
  // REGION_COLORS ist jetzt datei-global (oben neben REGION_ACCENT, inkl. Crimson Desert).
  const filterReg=document.getElementById('bf-reg')?document.getElementById('bf-reg').value:'';
  const done=loadBossDone();
  const counts={};
  const doneCounts={};
  REGIONS.forEach(r=>{counts[r]=0;doneCounts[r]=0;});
  BOSSES.forEach(b=>{
    const r=REGIONS.find(reg=>reg===normReg(b.region));
    if(r){counts[r]++;if(done.includes(b.name))doneCounts[r]++;}
  });
  const max=Math.max(...Object.values(counts),1);
  el.innerHTML='<div class="rh-cap">Bosse pro Region · Klick filtert die Liste</div>'+REGIONS.map(r=>{
    const cnt=counts[r];
    const dn=doneCounts[r];
    const h=Math.round(cnt/max*32)+6;
    const dim=filterReg&&filterReg!==r?'dim':'';
    return `<div class="rh-bar" data-reg="${r}" role="button" tabindex="0" aria-label="${deT(r)}: ${cnt} Bosse, ${dn} besiegt. Klick filtert die Liste" data-tip="${dn} von ${cnt} besiegt" data-tip-title="${deT(r)}" onclick="_drA1PickRegion('${r}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();_drA1PickRegion('${r}')}">
      <div class="rh-bar-fill ${dim}" style="height:${h}px;background:${REGION_COLORS[r]||'inherit'}">
        <div class="rh-bar-val">${cnt}</div>
      </div>
      <div class="rh-bar-lbl">${deT(r)}</div>
    </div>`;
  }).join('');
  _drA1Head();
}

// ===== BOSS COMPARE =====
let _cmpState={a:null,b:null};
function openCompare(){
  if(typeof BOSSES==='undefined')return;
  const sa=document.getElementById('cmp-sel-a');
  const sb=document.getElementById('cmp-sel-b');
  const opts=BOSSES.map(b=>`<option value="${b.name.replace(/"/g,'&quot;')}">${deN(b.name)}</option>`).join('');
  sa.innerHTML='<option value="">— Boss A wählen —</option>'+opts;
  sb.innerHTML='<option value="">— Boss B wählen —</option>'+opts;
  if(_cmpState.a){sa.value=_cmpState.a;}else{sa.value=BOSSES[0]?.name||'';_cmpState.a=sa.value;}
  if(_cmpState.b){sb.value=_cmpState.b;}else{sb.value=BOSSES[1]?.name||'';_cmpState.b=sb.value;}
  renderCompare();
  document.getElementById('cmp-modal').classList.add('show');
  modalFocusOpen('cmp-modal');
}
function closeCompare(){
  document.getElementById('cmp-modal').classList.remove('show');
  modalFocusClose();
}
function _cmpDetail(b){
  if(!b)return '<div style="text-align:center;color:var(--dim);padding:30px 0;font-size:12px">Boss auswählen…</div>';
  const img=BOSS_IMGS[b.name];
  const chap=b.chapter?'Kap. '+b.chapter:'Side/Faction';
  return `${img?`<img class="cmp-img" src="${img}" alt="${escHtml(deN(b.name))}" loading="lazy">`:''}
    <div class="cmp-name">${escHtml(deN(b.name))}</div>
    <div class="cmp-meta">
      <span class="tag tr">${chap}</span>
      <span class="tag tg">${escHtml(deT(normReg(b.region)||b.region.split(' - ')[0]))}</span>
      <span class="tag tx">${escHtml(deN(b.quest))}</span>
    </div>
    <div class="cmp-row"><span class="cmp-row-lbl">Region</span><span class="cmp-row-val">${escHtml(deT(b.region))}</span></div>
    <div class="cmp-row"><span class="cmp-row-lbl">Quest</span><span class="cmp-row-val">${escHtml(deN(b.quest))}</span></div>
    <div class="cmp-row"><span class="cmp-row-lbl">Waffe-Drop</span><span class="cmp-row-val">${b.drop_weapon&&b.drop_weapon!=='–'?escHtml(deT(b.drop_weapon)):'<span style="color:var(--dim)">–</span>'}</span></div>
    <div class="cmp-row"><span class="cmp-row-lbl">Abyss Core</span><span class="cmp-row-val">${b.drop_abyss_gear&&b.drop_abyss_gear!=='–'?escHtml(deT(b.drop_abyss_gear)):'<span style="color:var(--dim)">–</span>'}</span></div>
    <div class="cmp-row"><span class="cmp-row-lbl">Schwäche</span><span class="cmp-row-val" style="color:var(--warn)">${b.weakness&&b.weakness!=='–'?escHtml(deT(b.weakness)):'<span style="color:var(--dim)">–</span>'}</span></div>
    <div class="cmp-row"><span class="cmp-row-lbl">Blitz-Konter/Schnelles Ausweichen</span><span class="cmp-row-val">${escHtml(deT(b.parry_or_dodge))}</span></div>
    <div class="cmp-row"><span class="cmp-row-lbl">Strategie</span><span class="cmp-row-val" style="font-size:var(--fs-10-5);line-height:1.45;color:#c4bcb4">${escHtml(deT(b.strategy))}</span></div>`;
}
function renderCompare(){
  const sa=document.getElementById('cmp-sel-a');
  const sb=document.getElementById('cmp-sel-b');
  _cmpState.a=sa.value;
  _cmpState.b=sb.value;
  const bA=BOSSES.find(x=>x.name===sa.value);
  const bB=BOSSES.find(x=>x.name===sb.value);
  document.getElementById('cmp-detail-a').innerHTML=_cmpDetail(bA);
  document.getElementById('cmp-detail-b').innerHTML=_cmpDetail(bB);
}

// ===== ACHIEVEMENTS =====
function loadAchUnlocked(){return lsJson('cd_ach_unlocked',[]);}
function checkAchievements(silent){
  const prev=loadAchUnlocked();
  const next=[...prev];
  let newly=[];
  ACHIEVEMENTS.forEach(a=>{
    try{
      if(a.check()&&!next.includes(a.id)){next.push(a.id);newly.push(a);}
    }catch(e){/* skip */}
  });
  if(next.length!==prev.length){
    lsSet('cd_ach_unlocked',JSON.stringify(next));
    if(!silent)newly.forEach(showAchToast);
  }
  return next;
}
function showAchToast(a){
  const live=document.getElementById('ach-live');
  if(live)live.textContent='Achievement entsperrt: '+a.name+'. '+(a.desc||'');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const t=document.createElement('div');
  t.style.cssText='position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:900;pointer-events:none;background:linear-gradient(135deg,rgba(20,15,8,.98) 0%,rgba(36,28,12,.98) 100%);border:1px solid var(--gold);border-radius:10px;padding:13px 18px 13px 14px;display:flex;gap:11px;align-items:center;box-shadow:0 12px 40px rgba(0,0,0,.85),0 0 24px rgba(201,162,39,.22);min-width:260px'+(reduce?'':';animation:achSlideIn .4s cubic-bezier(.2,0,.1,1)');
  t.innerHTML=`<div style="font-size:26px">${a.ico}</div>
    <div>
      <div style="font-family:var(--f-mono);font-size:var(--fs-9-5);font-weight:700;color:#e0bb54;letter-spacing:.14em;text-transform:uppercase">Achievement entsperrt</div>
      <div style="font-family:var(--f-display);font-size:15px;font-weight:700;color:#e7dcc9;margin-top:1px">${deN(a.name)}</div>
      <div style="font-size:var(--fs-11);color:#beb5a8;margin-top:1px">${a.desc}</div>
    </div>`;
  document.body.appendChild(t);
  setTimeout(()=>{
    t.style.transition='opacity .35s ease, transform .35s ease';
    t.style.opacity='0';
    t.style.transform='translateX(-50%) translateY(8px)';
    setTimeout(()=>t.remove(),400);
  },4200);
}
// ===== ECHTE TROPHAEEN (PS5/Xbox/Steam) =====
// Recherchiert 2026-06-10: PowerPyx Trophy Guide, PSNProfiles, Fextralife, TrueAchievements
// (Grade PowerPyx+Fextralife-bestaetigt, Verteilung 1/4/10/20 gegen PSNProfiles abgeglichen).
// 'miss'-Flags folgen PowerPyx (begrenzte Challenge-Verfuegbarkeit, KEIN Story-Cutoff; andere
// Quellen stufen die Liste als komplett nicht-verpassbar ein -> conf medium an diesen Stellen).
/* ===== R2 B8: Trophäen & Errungenschaften (Redesign 2, 21.10.2026) =====
   Seitenkopf = Platin-Roadmap (cdHero, Szene "trophies") mit Etappen-Route, Trophäen-Schrein (Fortschritt je Grad),
   Faltkarte "Über diese Liste", Filter-Pillen, Trophäen als Faltkarten nach Grad mit Medaille zum Abhaken,
   Wiki-Achievements mit Fortschrittsring. CSS: Anker R2-B8. Alle Texte wortgetreu aus TROPHIES/TROPHY_ROADMAP/TROPHY_NOTE
   bzw. der früheren Einleitung; Etappen-Titel und Chips sind nur Kurzlabels aus dem Text der jeweiligen Etappe.
   Neue localStorage-Schlüssel: cd_r2_b8_tr (erhaltene Trophäen, Liste aus cdSlug(name)), cd_r2_b8_rm (erledigte Etappen). */
let _trFilter='all';
function trophyFilter(f){_trFilter=f||'all';_b8ApplyFilter();}
const _B8_GR=['platinum','gold','silver','bronze'];
const _B8_KTR='cd_r2_b8_tr',_B8_KRM='cd_r2_b8_rm';
/* Gedankenstriche aus den Daten (" — ") sichtbar als Semikolon (LEITPLANKEN 2.9); data-s behält den Originaltext */
function _b8Dash(s){return String(s==null?'':s).replace(/\s+—\s+/g,'; ');}
/* escaped + Zahlen hervorgehoben (nicht in Entities wie &#39;) */
function _b8Hi(s){return cdEsc(_b8Dash(s)).replace(/(?<![#\d&.,])(\d+(?:[.,]\d+)*(?:–\d+)?\+?(?:\/10)?)/g,'<b class="b8-num">$1</b>');}
/* Etappen: Kurztitel + Chips; ein Chip erscheint nur, wenn sein Beleg ("need") wörtlich im Etappentext steht.
   tr = Trophäen, die der Etappentext bzw. deren eigene Beschreibung/Tipp benennt:
   1 "1 Playthrough" → Platin; 2 Challenge-Kategorien mit Sealed Abyss Artifact (Meisterschaft, Training/Battle/Operation,
   Hunting/Life/Trade/Above the Law/Challenges and Changes); 3 Camps (Tipp Brilliant Tactician) und Spezialwaffen (Tipps
   Grand Collector of Arms, Unvanquished Strategist); 4 Kapitel 7 und Proud Returnee; 5 Story-Ende (Expert Storyteller,
   Tipp Conqueror of the Abysses) und kumulative Challenges (Tipp Natural Collector). */
const _B8_RM=[
  {t:'Aufwand einschätzen',g:'⚖',chips:[['200–300+ Stunden',{v:'200–300+',t:'Stunden',c:'gold'}],['7/10 auf Normal',{v:'7/10',t:'auf Normal'}],['1 Playthrough',{v:'1',t:'Playthrough'}],['keine Online-',{t:'keine Online-Trophäen',i:'check',c:'ok'}]],
    tr:['Pywel Legend']},
  {t:'Vorarbeit',g:'⚒',chips:[['25+ Stunden Vorarbeit',{v:'25+',t:'Stunden',c:'gold'}],['8 versteckten Glocken',{v:'8',t:'Glocken'}],['141 Sealed Abyss Artifacts',{v:'141',t:'Sealed Abyss Artifacts'}],['nicht rückwirkend',{t:'zählt nicht rückwirkend',i:'warn',c:'warn'}]],
    tr:['Unvanquished Strategist','Relentless Warrior','Battlefield Conqueror','Brilliant Tactician','Ultimate Hunter','Natural Collector','The Golden Merchant','Shadowlord','Lord of Honor']},
  {t:'Story und Challenges parallel',g:'⚔',chips:[['Camps NICHT vorzeitig befreien',{t:'Camps nicht vorzeitig befreien',i:'warn',c:'red'}],['10 Spezialwaffen niemals verkaufen',{v:'10',t:'Spezialwaffen behalten',i:'warn',c:'red'}]],
    tr:['Brilliant Tactician','Grand Collector of Arms','Unvanquished Strategist']},
  {t:'Nach Kapitel 7: Pailune',g:'⛺',chips:[["Mission 'Reconstructing Pailune'",{t:'Reconstructing Pailune',i:'pin'}],['sechs Schritte',{v:'6',t:'Schritte'}],['Greymane-Fraktionsquests',{t:'Greymane-Fraktionsquests'}],['Ressourcen dafür farmen',{t:'Ressourcen farmen',c:'gold'}]],
    tr:['Protector of Pailune','Proud Returnee']},
  {t:'Nach dem Story-Ende: Free-Roam',g:'⛰',chips:[['Free-Roam',{t:'Free-Roam',i:'pin',c:'ok'}],['kein Quest-Replay',{t:'kein Quest-Replay',i:'warn',c:'warn'}],['kumulative Challenges möglichst früh',{t:'Kumulatives früh starten'}]],
    tr:['Expert Storyteller','Conqueror of the Abysses','Natural Collector']}
];
/* frühere Einleitung (wortgetreu, nur in Abschnitte gegliedert) */
const _B8_ABOUT={
  lead:'Die offizielle Trophäen-Liste: 35 Trophäen auf PS5 (1 Platin · 4 Gold · 10 Silber · 20 Bronze), auf Xbox/Steam dieselben 34 Achievements ohne Platin.',
  facts:[['Aufbau','Außer Platin und den Story-/Lager-Trophäen hängt jede Trophäe an einer Herausforderungs-Kategorie im Journal (Challenges).'],
    ['Durchgänge','Platin ist laut PowerPyx („Minimum Playthroughs: 1“) und ConsolePulse in einem Durchgang möglich, nach dem Epilog bleibt Free-Roam; 8BitToast beschreibt denselben Ablauf (Story, danach Free-Roam für die restlichen Challenges).']],
  miss:'PowerPyx führt fünf Trophäen als verpassbar (Shadowlord, Battlefield Conqueror, Brilliant Tactician, Grand Collector of Arms, Unvanquished Strategist), 8BitToast kennt keine dauerhaft verpassbaren Trophäen und nur zwei Wachturm-Challenges (Sinking Fort, Barraging Cannon V), die nach der Befreiung aller Feindlager entfallen könnten; Leserkommentare bei PowerPyx berichten dagegen, dass der Wachturm-Abbau auch in befreiten Lagern zählt. Die Markierungen im Wiki folgen PowerPyx (conf medium).',
  none:'Drei Challenge-Kategorien, die questlog in einer eigenen Gruppe führt, kommen in keiner der 35 Trophäenbeschreibungen vor (Schluss aus der Trophäenliste, keine Quellenaussage): Mysterious Animals (2: Hyacinth Macaw, Iron Eagle), Toys (5) und Pets (4, schalten Pet-Plätze frei), zusammen 11 Challenges.',
  src:['PowerPyx','Steam-Erfolgsliste','questlog.gg (Herausforderungs-Zahlen)','ConsolePulse','Fextralife (Stand 10/2026)']
};
function _b8Stages(name){const r=[];_B8_RM.forEach((m,i)=>{if(i<TROPHY_ROADMAP.length&&m.tr.includes(name))r.push(i);});return r;}
function _b8Grade(g){return TROPHY_GRADES[g]||{lbl:String(g||''),ico:'',col:''};}
function _b8Medal(t){if(t.grade==='platinum')return '✦';const s=t.sec&&typeof SECTIONS!=='undefined'&&SECTIONS.find(x=>x.id===t.sec);return (s&&s.glyph)||'★';}
/* Feinschliff: Zähler "x/y" je Etappe, Etappen-Perlen über der Route (Sprung zur Etappe), Platin-Ring */
function _b8SideN(k,n){return '<b>'+k+'</b>/'+n;}
function _b8Pips(doneRm){
  const N=TROPHY_ROADMAP.length;let nd=0,h='';
  for(let i=1;i<=N;i++){const d=doneRm.has('e'+i);if(d)nd++;
    h+='<li><a class="b8-pip'+(d?' is-done':'')+'" href="'+cdGoHref('achievements','b8-etappe-'+i)+'" data-go="achievements" data-goq="b8-etappe-'+i+'" title="Etappe '+i+': '+cdEsc(deT((_B8_RM[i-1]||{}).t||''))+'" aria-label="Etappe '+i+': '+cdEsc(deT((_B8_RM[i-1]||{}).t||''))+(d?' (erledigt)':'')+'">'+i+'</a></li>';}
  return '<ol class="b8-pips">'+h+'</ol><span class="b8-route-n'+(nd===N?' is-full':'')+'"><b>'+nd+'</b>/'+N+' erledigt</span>';
}
function _b8PlatRing(k,n){const p=n?Math.round(k/n*100):0;return '<span class="b8-ring b8-plat-ring" style="--p:'+p+'" aria-hidden="true"><span class="b8-ring-v">'+k+'<small>/'+n+'</small></span></span><span class="b8-plat-l">für Platin</span>';}
/* Etappe der Route */
function _b8Stage(txt,i,got,doneRm){
  const m=_B8_RM[i]||{t:'Etappe '+(i+1),g:'★',chips:[],tr:[]},n=i+1,nn=(n<10?'0':'')+n,done=doneRm.has('e'+n);
  const chips=m.chips.filter(c=>txt.indexOf(c[0])>-1).map(c=>c[1]);
  /* langer Text: erster Satz sichtbar, Rest in einer Mini-Faltkarte (Suche öffnet sie über die Fundament-Hilfe) */
  let head=txt,rest='';
  if(txt.length>360){const k=txt.indexOf('. ',120);if(k>-1&&txt.length-k>80){head=txt.slice(0,k+1);rest=txt.slice(k+2);}}
  const trs=m.tr.map(nm=>TROPHIES.find(t=>t.name===nm)).filter(Boolean);
  const badges=trs.map(t=>'<li><a class="b8-badge b8-g-'+cdEsc(t.grade)+(got.has(cdSlug(t.name))?' is-got':'')+'" data-b8b="'+cdEsc(cdSlug(t.name))+'" href="'+cdGoHref('achievements',t.name)+'" data-go="achievements" data-goq="'+cdEsc(t.name)+'" title="'+cdEsc(_b8Grade(t.grade).lbl+': '+t.desc)+'">'
    +'<span class="b8-bmed cd-g" aria-hidden="true">'+cdEsc(deT(_b8Medal(t)))+'</span><span class="b8-bname">'+cdEsc(deN(t.name))+'</span></a></li>').join('');
  const s=['etappe',n,m.t,txt,trs.map(t=>t.name).join(' '),'platin roadmap'].join(' ');
  return '<li class="b8-stage'+(done?' is-done':'')+'" data-s="'+cdEsc(s.toLowerCase())+'">'
    +'<div class="b8-node" aria-hidden="true"><span class="b8-node-n">'+nn+'</span><span class="b8-node-ok">'+cdIcon('check')+'</span></div>'
    +'<article class="b8-stage-card cd-spot cd-scened" data-go-id="b8-etappe-'+n+'">'+cdScene([],{tone:'gold',glyph:m.g})
    +'<div class="b8-stage-main"><p class="b8-stage-k">Etappe '+n+' von '+TROPHY_ROADMAP.length+'</p>'
    +'<h4 class="b8-stage-t">'+cdEsc(deT(m.t))+'</h4>'+cdChips(chips,'b8-stage-chips')
    +'<p class="b8-stage-txt">'+_b8Hi(head)+'</p>'
    +(rest?'<details class="cd-fold b8-more"><summary><span class="b8-more-o">Weiterlesen</span><span class="b8-more-c">Weniger</span>'+cdIcon('chev')+'</summary><div class="cd-fold-body"><p class="b8-stage-txt">'+_b8Hi(rest)+'</p></div></details>':'')
    +'</div>'
    +'<div class="b8-stage-side">'+(badges?'<p class="b8-side-h"><span>Passende Trophäen</span><span class="b8-side-n" data-b8-sn>'+_b8SideN(trs.filter(t=>got.has(cdSlug(t.name))).length,trs.length)+'</span></p><ul class="b8-badges">'+badges+'</ul>':'')
    +cdCheck({key:_B8_KRM,id:'e'+n,title:'Etappe erledigt',cls:'b8-stage-ck'})+'</div>'
    +'</article></li>';
}
/* Performance: je 5 Karten ein Block mit content-visibility + eigener Scroll-Einblendung (data-cd-reveal). So fragt die
   Einblendung nur den Block ab, nicht jede Karte, und Unsichtbares wird nicht gelayoutet. */
function _b8Chunks(h){let o='';for(let i=0;i<h.length;i+=5)o+='<div class="b8-chunk" data-cd-reveal>'+h.slice(i,i+5).join('')+'</div>';return o;}
/* Trophäe: Hülle trägt data-s (Volltext) + Medaillen-Knopf "erhalten" (außerhalb von summary), darin die Faltkarte */
function _b8Trophy(t,got){
  const g=_b8Grade(t.grade),id=cdSlug(t.name),on=got.has(id),st=_b8Stages(t.name);
  const sec=t.sec&&typeof SECTIONS!=='undefined'?SECTIONS.find(x=>x.id===t.sec):null;
  const m=/\bAlle (\d+) (\S+)/.exec(t.desc)||/\b(\d+) (Einzel-Challenges)/.exec(t.desc);
  const chips=[{h:'<span class="cd-chip b8-gc b8-g-'+cdEsc(t.grade)+'"><b>'+cdEsc(deT(g.lbl))+'</b></span>'}];
  if(m)chips.push({v:m[1],t:/Kategorien$/.test(m[2])?'Kategorien':/rätsel$/i.test(m[2])?'Rätsel':/Challenges$/.test(m[2])?'Challenges':'Herausforderungen'});
  if(t.miss)chips.push({t:'Verpassbar',i:'miss',c:'red'});
  else if(t.tip)chips.push({t:'Tipp',i:'info',c:'violet'});
  const pl=t.grade==='platinum',base=pl?TROPHIES.filter(x=>x.grade!=='platinum'):null;
  const body=()=>{
    let h='';
    if(t.miss)h+=cdNote(_b8Dash(t.tip||'Laut PowerPyx verpassbar.'),{kind:'miss'});
    else if(t.tip)h+=cdNote(_b8Dash(t.tip),{title:'Tipp'});
    const stl=st.map(i=>'<a class="cd-go" href="'+cdGoHref('achievements','b8-etappe-'+(i+1))+'" data-go="achievements" data-goq="b8-etappe-'+(i+1)+'">Etappe '+(i+1)+': '+cdEsc(deT((_B8_RM[i]||{}).t||''))+'</a>').join('<br>');
    h+=cdFacts([['Grad',g.lbl],['Plattform',t.grade==='platinum'?'nur PS5 (Xbox/Steam ohne Platin)':'PS5, Xbox, Steam'],
      ['Quellenlage',t.conf==='high'?'gesichert':t.conf==='medium'?'teils belegt':t.conf==='low'?'unsicher':''],['Platin-Roadmap',stl?{h:stl}:'']]);
    if(sec)h+='<p class="b8-acts">'+cdGoLink(t.sec,'','Zur Wiki-Seite: '+sec.name,'b8-golink')+'</p>';
    return h;
  };
  const s=[t.name,t.desc,t.tip||'',g.lbl,t.miss?'verpassbar missable':'','trophäe trophy'].join(' ');
  return '<div class="b8-tr b8-g-'+cdEsc(t.grade)+(t.grade==='platinum'?' b8-tr--plat':'')+(on?' is-got':'')+'" data-s="'+cdEsc(s.toLowerCase())+'" data-tr="'+cdEsc(id)+'" data-grade="'+cdEsc(t.grade)+'"'+(t.miss?' data-miss="1"':'')+'>'
    +cdFold({title:t.name,lead:_b8Dash(t.desc),icon:_b8Medal(t),chips,tone:'var(--b8-'+t.grade+')',aside:pl?_b8PlatRing(base.filter(x=>got.has(cdSlug(x.name))).length,base.length):'',cls:'b8-fold'+(t.grade==='platinum'?' b8-fold--plat':''),attrs:{'data-go-id':t.name},body})
    +'<button type="button" class="b8-got" aria-pressed="'+on+'" aria-label="'+cdEsc(deN(t.name))+': als erhalten markieren" title="Als erhalten markieren"></button>'
    +'</div>';
}
function renderTrophies(){
  const wrap=document.getElementById('trophy-list'); if(!wrap)return;
  const sec=document.getElementById('sec-achievements');
  const got=cdCheckGet(_B8_KTR),doneRm=cdCheckGet(_B8_KRM);
  const cnt=g=>TROPHIES.filter(t=>t.grade===g).length;
  const missCnt=TROPHIES.filter(t=>t.miss).length;
  /* Kopf + Route */
  const rm=document.getElementById('trophy-roadmap');
  if(rm){
    const hero=cdHero({kicker:'Platin-Roadmap · nach PowerPyx',title:'Weg zur Platin: '+((TROPHIES.find(t=>t.grade==='platinum')||{}).name||'Platin'),
      sub:'1 Playthrough, keine Online- oder Glitch-Trophäen: der Aufwand ist zeit-, nicht skill-getrieben.',
      scene:{keys:['cl-missables']},glyph:'✦',tone:'gold',h:3,cls:'b8-hero', /* R2 Abnahme: Spielszene (Glockenturm, Toll of Pywel) statt Trophäen-Artwork mit fremdem Markenlogo */
      stats:[[TROPHIES.length,'Trophäen'],[TROPHY_ROADMAP.length,'Etappen'],[missCnt,'verpassbar (PowerPyx)']]}).replace('class="cd-hero-t"','class="cd-hero-t" data-toc');
    const nd=TROPHY_ROADMAP.filter((_,i)=>doneRm.has('e'+(i+1))).length;
    rm.innerHTML=hero
      +'<nav class="b8-route-bar" aria-label="Etappen der Platin-Roadmap"><span class="b8-route-l">Deine Route</span><span class="b8-route-p" data-b8-rmp>'+_b8Pips(doneRm)+'</span></nav>'
      +'<ol class="b8-route">'+TROPHY_ROADMAP.map((r,i)=>_b8Stage(r,i,got,doneRm)).join('')+'</ol>';
  }
  /* Schrein: Fortschritt je Grad (Platin = alle anderen) */
  const sh=document.getElementById('b8-shrine');
  if(sh)sh.innerHTML='<div class="b8-shrine" role="list">'+_B8_GR.map(gr=>{
    const g=_b8Grade(gr),n=cnt(gr),pl=gr==='platinum';
    const tot=pl?TROPHIES.length-n:n,lbl=pl?'für Platin':'erhalten';
    return '<div class="b8-shr cd-spot b8-g-'+gr+'" role="listitem" data-b8-shr="'+gr+'">'
      +'<span class="b8-shr-med" aria-hidden="true"><i class="cd-g">'+(pl?'✦':'★')+'</i></span>'
      +'<div class="b8-shr-main"><p class="b8-shr-l">'+cdEsc(deT(g.lbl))+'</p><p class="b8-shr-n"><b>'+n+'</b> '+(n===1?'Trophäe':'Trophäen')+'</p>'
      +'<p class="b8-shr-got"><span class="b8-shr-bar"><i style="--p:0%"></i></span><span><b data-b8-c>0</b>/'+tot+' '+lbl+'</span></p></div></div>';
  }).join('')+'</div><p class="b8-hint">'+cdIcon('info')+'<span>Ein Klick auf eine Medaille markiert die Trophäe als erhalten. Der Stand bleibt nur in diesem Browser.</span></p>';
  /* Über diese Liste */
  const ab=document.getElementById('b8-about');
  if(ab){
    const A=_B8_ABOUT,s=[A.lead,A.facts.map(f=>f.join(' ')).join(' '),'Uneinig sind die Quellen bei der Verpassbarkeit:',A.miss,A.none,TROPHY_NOTE,'Quellen:',A.src.join(', ')].join(' ');
    ab.innerHTML=cdFold({title:'Über diese Liste: Plattformen, Quellen, Verpassbarkeit',lead:A.lead,icon:'ⓘ',tone:'slate',cls:'b8-about',
      chips:[{v:'35',t:'PS5'},{v:'34',t:'Xbox / Steam'},{v:String(missCnt),t:'verpassbar laut PowerPyx',c:'red'}],s,
      body:()=>cdFacts(A.facts)+cdNote(A.miss,{kind:'warn',title:'Uneinig bei der Verpassbarkeit'})+cdNote(A.none,{title:'Challenges ohne eigene Trophäe'})
        +cdNote(_b8Dash(TROPHY_NOTE),{title:'Datenstand der Liste'})+cdSrc(A.src)})+_thFolds('erfolge');
  }
  /* Filter-Pillen */
  const fb=document.getElementById('trophy-filter');
  if(fb){
    const open=TROPHIES.filter(t=>!got.has(cdSlug(t.name))).length;
    fb.innerHTML=cdPills([{v:'all',t:'Alle',n:TROPHIES.length},{v:'platinum',t:'Platin',n:cnt('platinum'),g:'✦'},{v:'gold',t:'Gold',n:cnt('gold'),g:'★'},
      {v:'silver',t:'Silber',n:cnt('silver'),g:'★'},{v:'bronze',t:'Bronze',n:cnt('bronze'),g:'★'},{v:'miss',t:'Verpassbar',n:missCnt,g:'⚠'},{v:'open',t:'Noch offen',n:open,g:'○'}]
      .map(p=>Object.assign(p,{on:p.v===_trFilter})),{name:'b8-tr',label:'Trophäen filtern',cls:'b8-pills'});
  }
  /* Liste nach Grad */
  wrap.innerHTML=_B8_GR.map(gr=>{
    const L=TROPHIES.filter(t=>t.grade===gr);if(!L.length)return '';
    return '<section class="b8-grp b8-g-'+gr+'" data-grade="'+gr+'" aria-label="'+cdEsc(deT(_b8Grade(gr).lbl))+'-Trophäen">'
      +'<h4 class="b8-grp-t"><span class="b8-grp-med" aria-hidden="true"></span><span class="b8-grp-l">'+cdEsc(deT(_b8Grade(gr).lbl))+'</span><span class="b8-grp-n">'+L.length+'</span>'
      +'<span class="b8-grp-p" data-b8-gp></span></h4>'
      +'<div class="b8-trs">'+_b8Chunks(L.map(t=>_b8Trophy(t,got)))+'</div></section>';
  }).join('');
  _b8Sync();_b8ApplyFilter();
  if(sec&&!sec._b8){
    sec._b8=1;
    sec.addEventListener('cd-pills',e=>{if(e.detail.name!=='b8-tr')return;_trFilter=e.detail.value||'all';_b8ApplyFilter();});
    sec.addEventListener('click',e=>{
      const b=e.target.closest('.b8-got');
      if(b){const w=b.closest('.b8-tr'),on=b.getAttribute('aria-pressed')!=='true';cdCheckSet(_B8_KTR,w.dataset.tr,on);_b8Sync();if(_trFilter==='open')_b8ApplyFilter();return;}
      /* Sprung zu einer Trophäe: Filter vorher lösen, sonst läge das Ziel verdeckt */
      const a=e.target.closest('a[data-go="achievements"]');
      if(a&&_trFilter!=='all'){_trFilter='all';_b8ApplyFilter();}
    });
    sec.addEventListener('cd-check',e=>{if(e.detail.key===_B8_KRM)_b8Sync();});
  }
}
/* Zustände nachziehen (ohne Neuaufbau): Medaillen, Badges, Schrein, Gruppen, Route, Pillen-Zahl */
function _b8Sync(){
  const sec=document.getElementById('sec-achievements');if(!sec)return;
  const got=cdCheckGet(_B8_KTR),doneRm=cdCheckGet(_B8_KRM);
  sec.querySelectorAll('.b8-tr').forEach(w=>{const on=got.has(w.dataset.tr);w.classList.toggle('is-got',on);const b=w.querySelector('.b8-got');if(b){b.setAttribute('aria-pressed',on);b.title=on?'Erhalten (Klick: zurücknehmen)':'Als erhalten markieren';}});
  sec.querySelectorAll('.b8-badge').forEach(a=>a.classList.toggle('is-got',got.has(a.dataset.b8b)));
  const has=t=>got.has(cdSlug(t.name));
  _B8_GR.forEach(gr=>{
    const L=TROPHIES.filter(t=>t.grade===gr),pl=gr==='platinum',base=pl?TROPHIES.filter(t=>t.grade!=='platinum'):L,n=base.filter(has).length;
    const sh=sec.querySelector('[data-b8-shr="'+gr+'"]');
    if(sh){sh.querySelector('[data-b8-c]').textContent=n;sh.querySelector('.b8-shr-bar>i').style.setProperty('--p',(base.length?Math.round(n/base.length*100):0)+'%');sh.classList.toggle('is-full',!!base.length&&n>=base.length);}
    const gp=sec.querySelector('.b8-grp[data-grade="'+gr+'"] [data-b8-gp]');if(gp){const k=L.filter(has).length;gp.textContent=k?k+'/'+L.length+' erhalten':'';}
  });
  const nd=TROPHY_ROADMAP.filter((_,i)=>doneRm.has('e'+(i+1))).length,route=sec.querySelector('.b8-route');
  if(route){route.querySelectorAll('.b8-stage').forEach((li,i)=>li.classList.toggle('is-done',doneRm.has('e'+(i+1))));}
  const rp=sec.querySelector('[data-b8-rmp]');if(rp)rp.innerHTML=_b8Pips(doneRm);
  sec.querySelectorAll('.b8-stage').forEach(li=>{const sn=li.querySelector('[data-b8-sn]');if(sn)sn.innerHTML=_b8SideN(li.querySelectorAll('.b8-badge.is-got').length,li.querySelectorAll('.b8-badge').length);});
  const pr=sec.querySelector('.b8-tr--plat .cd-fold-aside');if(pr){const base=TROPHIES.filter(t=>t.grade!=='platinum');pr.innerHTML=_b8PlatRing(base.filter(has).length,base.length);}
  const pn=sec.querySelector('[data-cd-pills="b8-tr"] .cd-pill[data-v="open"] .cd-pill-n');if(pn)pn.textContent=TROPHIES.filter(t=>!has(t)).length;
}
/* Filter über Klassen (kein Neuaufbau); data-filtered lässt cdGo gefilterte Karten überspringen */
function _b8ApplyFilter(){
  const sec=document.getElementById('sec-achievements');if(!sec)return;
  const f=_trFilter;
  sec.querySelectorAll('.b8-tr').forEach(w=>{
    const ok=f==='all'||(f==='miss'?w.dataset.miss==='1':f==='open'?!w.classList.contains('is-got'):w.dataset.grade===f);
    w.classList.toggle('b8-off',!ok);if(ok)delete w.dataset.filtered;else w.dataset.filtered='1';
  });
  const p=sec.querySelector('[data-cd-pills="b8-tr"]');
  if(p)p.querySelectorAll('.cd-pill').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===f));
}

function renderAchievements(){
  const el=document.getElementById('ach-grid');
  if(!el)return;
  const unlocked=checkAchievements(true);
  const total=ACHIEVEMENTS.length;
  const done=unlocked.length;
  const pct=total?Math.round(done/total*100):0;
  const overview=document.getElementById('ach-overview');
  if(overview){
    overview.innerHTML='<div class="b8-ach-head cd-spot">'
      +'<span class="b8-ring b8-ring--lg" style="--p:'+pct+'" role="img" aria-label="'+done+' von '+total+' Wiki-Achievements freigeschaltet"><span class="b8-ring-v">'+pct+'<small>%</small></span></span>'
      +'<div class="b8-ach-head-main"><p class="b8-ach-k">Wiki-Achievements</p><p class="b8-ach-n"><b>'+done+'</b> von '+total+' freigeschaltet</p>'
      +'<p class="b8-ach-lead">Gamification deines Wiki-Fortschritts. Achievements werden automatisch bei Aktionen entsperrt (Boss markieren, Notiz schreiben, Theme wechseln, etc.). Alle Daten bleiben lokal.</p></div></div>'
      +cdNote('Gleichnamige Einträge wie „Pilgrim of Wonders“ werten nur deine Häkchen im Wiki aus.',{title:'Nicht mit den echten Trophäen verwechseln',cls:'b8-ach-note'});
  }
  el.innerHTML=ACHIEVEMENTS.map(a=>{
    const isUnlocked=unlocked.includes(a.id);
    let prog=isUnlocked?1:(a.prog?a.prog():0);
    const p=Math.max(0,Math.min(100,Math.round((+prog||0)*100)));
    return '<div class="ach-card b8-ach'+(isUnlocked?' unlocked':'')+'" data-s="'+cdEsc([a.name,a.desc].join(' ').toLowerCase())+'">'
      +'<span class="b8-ring" style="--p:'+p+'" aria-hidden="true"><span class="ach-ico">'+cdEsc(deT(a.ico))+'</span></span>'
      +'<div class="ach-info"><div class="ach-name">'+cdEsc(deN(a.name))+'</div><div class="ach-desc">'+cdEsc(a.desc)+'</div>'
      +'<div class="b8-ach-st">'+(isUnlocked?cdIcon('check')+'<span>Freigeschaltet</span>':a.prog?'<span class="b8-ach-bar"><i style="--p:'+p+'%"></i></span><span>'+p+' %</span>':'<span>Noch gesperrt</span>')+'</div></div>'
      +'</div>';
  }).join('');
}

// Theme-switching auch in cd_themes_seen tracken (für Achievement)
const _origSetTheme = (typeof setTheme==='function')?setTheme:null;
if(_origSetTheme){
  window.setTheme=function(t){
    _origSetTheme(t);
    const seen=lsJson('cd_themes_seen',[]);
    if(!seen.includes(t)){seen.push(t);lsSet('cd_themes_seen',JSON.stringify(seen));checkAchievements();}
  };
}

// ===== SKILL-TREE-GRAPH =====
let _skGraphActive='kliff-stamina';
function _skGraphTreeData(which){
  if(which==='kliff-stamina')return KLIFF_STAMINA;
  if(which==='kliff-spirit')return KLIFF_SPIRIT;
  if(which==='kliff-health')return KLIFF_HEALTH;
  if(which==='damiane')return typeof DAMIANE_SKILLS!=='undefined'?DAMIANE_SKILLS:[];
  if(which==='oongka')return typeof OONGKA_SKILLS!=='undefined'?OONGKA_SKILLS:[];
  return KLIFF_STAMINA;
}
function _skGraphLayout(tree){
  // Heuristic layout: nodes grouped by "depth" based on prereq dependencies
  // Layer 0: nodes with no prereq match in tree, or "Default"
  // Layer N+1: nodes whose prereq mentions a layer-N node's name
  const names=tree.map(s=>s.name);
  const depth={};
  const visited={};
  function getDepth(node,visiting){
    if(visited[node.name]!==undefined)return visited[node.name];
    if(visiting&&visiting[node.name])return 0;
    visiting=visiting||{};
    visiting[node.name]=true;
    if(!node.prereq||/Default|automatisch|Watch & Learn|Story|Geist-NPC|Boss|Trial|NPC|Quest|Kap|Abyss|Path of/i.test(node.prereq)){
      visited[node.name]=0;
      return 0;
    }
    // find dependencies in tree
    let maxDep=-1;
    names.forEach(n=>{
      if(n===node.name)return;
      if(node.prereq.includes(n)){
        const other=tree.find(x=>x.name===n);
        if(other){
          const d=getDepth(other,visiting);
          if(d>maxDep)maxDep=d;
        }
      }
    });
    const result=maxDep>=0?maxDep+1:0;
    visited[node.name]=result;
    return result;
  }
  tree.forEach(s=>{depth[s.name]=getDepth(s);});
  const maxD=Math.max(...Object.values(depth),0);
  // Group nodes by depth
  const layers=[];
  for(let i=0;i<=maxD;i++)layers.push([]);
  tree.forEach(s=>layers[depth[s.name]].push(s));
  return {depth,layers,maxDepth:maxD};
}
function renderSkillGraph(which){
  if(which)_skGraphActive=which;
  const cont=document.getElementById('skill-graph-wrap');
  if(!cont)return;
  const tree=_skGraphTreeData(_skGraphActive);
  const layout=_skGraphLayout(tree);
  const COL_W=160, ROW_H=58, PAD_X=40, PAD_Y=30, NODE_W=130, NODE_H=34;
  const maxRows=Math.max(...layout.layers.map(l=>l.length),1);
  const w=PAD_X*2+(layout.maxDepth+1)*COL_W;
  const h=PAD_Y*2+maxRows*ROW_H;
  // Position map
  const pos={};
  layout.layers.forEach((arr,layer)=>{
    const rowOff=(maxRows-arr.length)/2;
    arr.forEach((s,i)=>{
      pos[s.name]={
        x:PAD_X+layer*COL_W,
        y:PAD_Y+(rowOff+i)*ROW_H,
        layer,row:i
      };
    });
  });
  // Edges
  const edges=[];
  tree.forEach(s=>{
    if(!s.prereq)return;
    tree.forEach(other=>{
      if(other.name===s.name)return;
      if(s.prereq.includes(other.name)&&pos[other.name]&&pos[s.name]){
        edges.push({from:other.name,to:s.name});
      }
    });
  });
  const have=loadBossDone(); // placeholder — could be skill-progress in future
  const isMiss=s=>s.prereq&&(s.prereq.includes('MISSABLE')||s.prereq.includes('NICHT erlernbar'));

  const tabs=[
    {k:'kliff-stamina',l:'Kliff · Stamina',c:'#ff5a44'},
    {k:'kliff-spirit',l:'Kliff · Spirit',c:'#b08e34'},
    {k:'kliff-health',l:'Kliff · Health',c:'#9430c5'},
    {k:'damiane',l:'Damiane',c:'#3a7ec8'},
    {k:'oongka',l:'Oongka',c:'#4ea83a'}
  ];
  cont.innerHTML=`
    <div class="skill-graph-tabs">
      ${tabs.map(t=>`<button class="skill-graph-tab${_skGraphActive===t.k?' active':''}" onclick="renderSkillGraph('${t.k}')">${t.l}</button>`).join('')}
    </div>
    <svg class="skill-graph-svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Skill-Tree-Graph">
      ${edges.map(e=>{
        const a=pos[e.from],b=pos[e.to];
        const x1=a.x+NODE_W, y1=a.y+NODE_H/2;
        const x2=b.x, y2=b.y+NODE_H/2;
        const mx=(x1+x2)/2;
        return `<path class="skill-graph-edge" d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}"/>`;
      }).join('')}
      ${tree.map(s=>{
        const p=pos[s.name];
        const miss=isMiss(s);
        const cls=`skill-graph-node${miss?' miss':''}`;
        const safe=s.name.replace(/'/g,"\\'").replace(/"/g,'&quot;');
        const tipBody=`Voraussetzung: ${(s.prereq||'–').replace(/"/g,'&quot;')}<br>Kosten: ${(s.cost||'–').replace(/"/g,'&quot;')}<br>Effekt: ${(s.effect||'–').replace(/"/g,'&quot;')}`;
        // Truncate name if too long
        const label=s.name.length>18?s.name.slice(0,17)+'…':s.name;
        return `<g class="${cls}" data-tip="${tipBody}" data-tip-title="${safe}" onclick="document.getElementById('si').value='${safe}';doSearch('${safe}')">
          <rect x="${p.x}" y="${p.y}" width="${NODE_W}" height="${NODE_H}" rx="6" ry="6" fill="rgba(20,16,14,.78)" stroke="${miss?'var(--warn)':'rgba(201,162,39,.4)'}" stroke-width="1.5"/>
          <text x="${p.x+NODE_W/2}" y="${p.y+NODE_H/2+4}">${label}</text>
        </g>`;
      }).join('')}
    </svg>
    <div class="skill-graph-legend">
      <span><i></i> Skill verfügbar</span>
      <span><i class="miss"></i> Verpassbar / NICHT erlernbar</span>
      <span>· Klick = Suche · Hover = Details</span>
    </div>
  `;
}

// ===== CUSTOM BOSS NOTES =====
function loadBossNotes(){return lsJson('cd_boss_notes',{});}
function saveBossNote(name,text){
  const n=loadBossNotes();
  if(text&&text.trim())n[name]=text.trim();
  else delete n[name];
  lsSet('cd_boss_notes',JSON.stringify(n));
}
function toggleBossNote(name,btn){
  const card=btn.closest('.card');
  const area=card.querySelector('.boss-notes-area');
  if(!area)return;
  area.classList.toggle('open');
  if(area.classList.contains('open')){
    area.value=loadBossNotes()[name]||'';
    area.focus();
  }
}
const _afterNoteAction=_debounce(()=>{
  if(typeof refreshSectionStats==='function')refreshSectionStats();
  if(typeof checkAchievements==='function')checkAchievements();
  if(typeof renderAchievements==='function')renderAchievements();
  if(typeof renderRoadmap==='function')renderRoadmap();
},400);

function persistBossNote(name,el,btn){
  saveBossNote(name,el.value);
  if(btn)btn.classList.toggle('has-note',!!el.value.trim());
  if(typeof _syncBossNoteChip==='function')_syncBossNoteChip(el.closest('.card'),!!el.value.trim());
  if(typeof _drA1Head==='function')_drA1Head();
  _afterNoteAction();
}

// ===== LAZY-RENDERING PRO SEKTION =====
// Sektionen werden erst beim ersten Oeffnen gerendert (Time-to-Interactive: beim Start
// liefen vorher ~40 Render-Funktionen fuer alle Sektionen synchron).
// Funktionsnamen als Strings: renderRuins lebt in einem spaeteren <script>-Block,
// Aufloesung via window[...] daher erst zur Laufzeit.
const _secRendered={};
function ensureSecRendered(id){
  if(_secRendered[id])return;
  const fns=SEC_RENDERERS[id];
  if(!fns)return;
  _secRendered[id]=true;
  fns.forEach(n=>{
    const f=window[n];
    if(typeof f!=='function'){console.error('Lazy-Render: Funktion fehlt:',n);return;}
    try{f();}catch(e){console.error('Lazy-Render fehlgeschlagen:',id,n,e);}
  });
}
// Fuer DOM-basierte Features ueber alle Sektionen (sektionsuebergreifende Suche)
function ensureAllRendered(){Object.keys(SEC_RENDERERS).forEach(ensureSecRendered);}

/* ============================================================
   DIE REGISTRATUR — additive Navigations-Engine
   Rail (6 Ressorts) + Konsole (Blätter des Ressorts) + Blattbar.
   data-sec-IDs 1:1 Bestand, #sidebar-ID erhalten, Sektionen bleiben
   direkte #main-Kinder. showSec bekommt am Ende _registraturSync(id).
   ============================================================ */
/* 34 Blätter. data-sec-ID = Bestand. plate = bestehende §NN aus dem
   Feldatlas-CSS (Blattbar stimmt mit Sektionskopf überein). coord = neue
   Registratur-Koordinate. count = statischer Fallback (Live-Zahlen s. _leafCount). */

function _leafCount(id){
  try{
    if(id==='bosses' && typeof BOSSES!=='undefined' && Array.isArray(BOSSES)) return String(BOSSES.length);
    if(id==='weapons' && typeof WEAPONS!=='undefined' && Array.isArray(WEAPONS)) return String(WEAPONS.length);
    // DLC-Teilseiten (01.11.2026): Anzahl ihres Inhalts (Bosse, Ausrüstung, Questreihen, Schiffsteile)
    if(/^dlc-/.test(id) && typeof _dlcPartCount==='function'){ const n=_dlcPartCount(id.slice(4)); if(n) return String(n); }
    if(id==='crafting' && typeof CRAFTING!=='undefined' && Array.isArray(CRAFTING)) return String(CRAFTING.length);
    if(id==='armorsets' && typeof ARMOR_SETS!=='undefined' && Array.isArray(ARMOR_SETS)) return String(ARMOR_SETS.filter(s=>!s.pieceCount).length);
    if(id==='cores' && typeof CORES!=='undefined' && Array.isArray(CORES)) return String(CORES.length);
    if(id==='synthesis' && typeof WITCH_SYNTHESIS!=='undefined' && Array.isArray(WITCH_SYNTHESIS)) return String(WITCH_SYNTHESIS.filter(c=>c.role!=='witch-other').length);
    // NPCS ist ein Objekt mit vier Gruppen, kein Array — die alte Array.isArray-Pruefung
    // konnte nie greifen, der Zaehler zeigte deshalb dauerhaft das Wort "NPCs" statt einer Zahl.
    if(id==='npcs' && typeof NPCS!=='undefined' && NPCS && !Array.isArray(NPCS))
      return String(Object.keys(NPCS).reduce((n,k)=>n+(Array.isArray(NPCS[k])?NPCS[k].length:0),0));
    if(id==='pets' && typeof PETS!=='undefined' && Array.isArray(PETS)) return String(PETS.length);
    if(id==='dyes' && typeof DYES!=='undefined' && Array.isArray(DYES)) return String(DYES.length);
    if(id==='accessories' && typeof ACCESSORIES!=='undefined' && Array.isArray(ACCESSORIES)) return String(ACCESSORIES.length);
    if(id==='patches' && typeof PATCHES!=='undefined' && Array.isArray(PATCHES) && PATCHES.length) return String(PATCHES[0].ver||(SECTION_BY_ID[id]||{}).count||'');
  }catch(e){}
  return (SECTION_BY_ID[id]||{}).count || '';
}
let _curRes = 'start';
let _contentRes = 'start';
function _isMobile(){ return window.matchMedia('(max-width:860px)').matches; }
/* Navigations-Umbau 10/2026: Texte kommen aus RESSORTS/SECTIONS (d04). Kleine Helfer fuer
   sicheres HTML und den Vergleich DE-Name/EN-Begriff (EN nur zeigen, wenn er sich unterscheidet). */
function _navEsc(s){ return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function _navKey(s){ return String(s||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,''); }   // „Rüstung“ = „Ruestung“
function _navEn(s){ return (s && s.en && _navKey(s.en)!==_navKey(s.name)) ? s.en : ''; }
function _navPageCount(n){ return n+(n===1?' Seite':' Seiten'); }
/* Anzahl neben dem Seitennamen nur, wenn sie etwas zählt (Ziffer enthalten: „100“, „6 Zweige“, Patch-Stand).
   Reine Wörter wie „Liste“ oder „Tabellen“ waren nur Füllrauschen und kosten auf schmalen Kacheln Platz. */
function _navCountShown(id){ const c=String(_leafCount(id)||''); return /\d/.test(c)?c:''; }

function renderRail(){
  const host=document.getElementById('railScroll');
  if(!host)return;
  host.innerHTML=RESSORTS.map(r=>
    '<button class="rail-item" type="button" data-res="'+r.id+'" title="'+_navEsc(r.label+': '+r.tag)+'">'
    +'<span class="glyph" aria-hidden="true">'+r.glyph+'</span>'
    +'<span class="rl">'+_navEsc(r.short||r.label)+'</span>'
    +'</button>').join('');
  host.querySelectorAll('.rail-item').forEach(b=>{ b.addEventListener('click',()=>openRessort(b.dataset.res)); });
}
function renderConsole(resId){
  const r=RESSORT_BY_ID[resId]; if(!r)return;
  const leaves=SECTIONS.filter(s=>s.res===resId);
  const kick=document.getElementById('conKick'); if(kick)kick.textContent=r.tag;
  const nm=document.getElementById('conName'); if(nm)nm.textContent=r.label;
  const meta=document.getElementById('conMeta'); if(meta)meta.textContent=_navPageCount(leaves.length);
  const host=document.getElementById('conList'); if(!host)return;
  /* Seiten mit sub (Reiter derselben Seite, z. B. Quests) erscheinen als eigene Blätter je Reiter,
     damit „Fraktionsquests“ direkt in der Liste steht statt nur als Reiter oben auf der Seite. */
  host.innerHTML=leaves.map(s=>{
    if(Array.isArray(s.sub)&&s.sub.length)return s.sub.map(u=>
      '<button class="leaf" type="button" data-sec="'+s.id+'" data-tab="'+u.tab+'" title="'+_navEsc(u.desc||u.name)+'">'
      +'<span class="lsym" aria-hidden="true">'+u.glyph+'</span>'
      +'<span class="ltxt"><span class="lname">'+_navEsc(u.name)+'</span>'+(u.en?'<span class="len">'+_navEsc(u.en)+'</span>':'')+'</span>'
      +'<span class="lmeta"><span class="lcount"></span></span>'
      +'</button>').join('');
    const en=_navEn(s);
    return '<button class="leaf" type="button" data-sec="'+s.id+'" title="'+_navEsc(s.desc||s.name)+'">'
    +'<span class="lsym" aria-hidden="true">'+s.glyph+'</span>'
    +'<span class="ltxt"><span class="lname">'+_navEsc(s.name)+'</span>'+(en?'<span class="len">'+_navEsc(en)+'</span>':'')+'</span>'
    +'<span class="lmeta"><span class="lcount">'+_navEsc(_navCountShown(s.id))+'</span></span>'
    +'</button>';}).join('');
  host.querySelectorAll('.leaf').forEach(b=>{ b.addEventListener('click',()=>{
    showSec(b.dataset.sec);
    if(b.dataset.tab){
      _applyTabParam(b.dataset.sec,b.dataset.tab);
      try{ history.replaceState(null,'','#sec='+b.dataset.sec+'&tab='+b.dataset.tab); }catch(e){}
      markConsoleActive();
    }
  }); });
  // Die Blaetter sind frisch per innerHTML erzeugt und starten leafIn ohnehin beim Einfuegen;
  // das fruehere remove + offsetWidth + add erzwang dafuer nur ein komplettes Layout.
  host.classList.add('swap');
  markConsoleActive();
}
function markConsoleActive(){
  const cur=localStorage.getItem('cd_sec')||'';
  document.querySelectorAll('#conList .leaf').forEach(l=>{
    // Reiter-Blätter (data-tab) sind nur aktiv, wenn auch ihr Reiter auf der Seite gerade offen ist
    const pre=l.dataset.tab&&typeof _TAB_PREFIX!=='undefined'?_TAB_PREFIX[l.dataset.sec]:null;
    const tb=pre?document.getElementById(pre+l.dataset.tab):null;
    const on=l.dataset.sec===cur&&(!l.dataset.tab||!!(tb&&tb.classList.contains('active')));
    l.classList.toggle('active',on);
    // Navigations-Semantik (kein tab-Pattern): aktives Blatt = aria-current="page"
    if(on)l.setAttribute('aria-current','page');else l.removeAttribute('aria-current');
  });
}
function markRailActive(){
  document.querySelectorAll('#rail .rail-item').forEach(i=>{
    const on=i.dataset.res===_curRes;
    const reading = i.dataset.res===_contentRes && _contentRes!==_curRes;
    i.classList.toggle('active',on);
    i.classList.toggle('reading', reading);
    // Aktives Ressort = aria-current="true" (nicht "page": das Blatt ist die Seite, nicht das Ressort)
    if(on)i.setAttribute('aria-current','true');else i.removeAttribute('aria-current');
    // .reading (Ressort haelt aktuellen Inhalt, waehrend man woanders blaettert) auch nicht-visuell melden
    let sr=i.querySelector('.vh.rail-reading-sr');
    if(reading){
      if(!sr){ sr=document.createElement('span'); sr.className='vh rail-reading-sr'; sr.textContent='(enthält die geöffnete Seite)'; i.appendChild(sr); }
    } else if(sr){ sr.remove(); }
  });
}
function _consoleCollapsed(){ return document.getElementById('app').classList.contains('console-collapsed'); }
/* Tablet im Querformat (861-1200px): Rail (74px) + Konsole (262px) nehmen dem Inhalt ein Drittel der
   Breite. Auf einem 1024er Gerät bleiben 678px -- WENIGER als die 758px im Hochformat, wo ab 860px
   das Sheet-Layout greift. Das breitere Format zeigte also weniger Inhalt als das schmalere. Darum
   startet die Konsole hier eingeklappt (Inhalt 940px) und fährt nach der Blattwahl wieder zu, genau
   wie das Sheet auf Mobil. Entscheidet der Nutzer selbst (Einklapp-Knopf/Griff), gilt seine Wahl
   dauerhaft; navigationsbedingtes Auf- und Zufahren wird bewusst NICHT gemerkt (persist=false). */
function _isTabletWide(){ return window.matchMedia('(min-width:861px) and (max-width:1200px)').matches; }
function _consolePref(){ try{ return localStorage.getItem('cd_console_collapsed'); }catch(e){ return null; } }
function collapseConsole(persist){ document.getElementById('app').classList.add('console-collapsed'); if(persist!==false){ try{localStorage.setItem('cd_console_collapsed','1');}catch(e){} } }
function expandConsole(persist){ document.getElementById('app').classList.remove('console-collapsed'); if(persist!==false){ try{localStorage.setItem('cd_console_collapsed','0');}catch(e){} } }
function toggleConsole(){ _consoleCollapsed()?expandConsole():collapseConsole(); }
function applyConsoleDefault(){
  const pref=_consolePref();
  if(pref==='1'){ collapseConsole(false); return; }
  if(pref==='0'){ expandConsole(false); return; }
  _isTabletWide()?collapseConsole(false):expandConsole(false);
}
/* Mobile-Sheet = bestehendes #sidebar.open (+ #mob-overlay Scrim). Nur CSS-Transform
   wechselt bei max-width:860px von Drawer-links auf Sheet-unten. showSec entfernt
   #sidebar.open weiterhin -> schliesst das Sheet bei Blattwahl (Auflage 4). */
function openSheet(){ document.getElementById('sidebar').classList.add('open'); const s=document.getElementById('mob-overlay'); if(s)s.classList.add('show'); const h=document.getElementById('ham'); if(h)h.setAttribute('aria-expanded','true'); }
function closeSheet(){ document.getElementById('sidebar').classList.remove('open'); const s=document.getElementById('mob-overlay'); if(s)s.classList.remove('show'); const h=document.getElementById('ham'); if(h)h.setAttribute('aria-expanded','false'); }
function openRessort(resId){
  /* Kategorie „Start“ öffnet direkt die Übersichtsseite (alle Geräte), statt nur ihre Seitenliste. */
  if(resId==='start'){ if(!_isMobile()) expandConsole(false); showSec('start'); return; }
  _curRes=resId;
  expandConsole(false);
  renderConsole(resId);
  markRailActive();
  const leaves=SECTIONS.filter(s=>s.res===resId);
  let jump=null;
  if(leaves.length===1){ jump=leaves[0].id; }
  else { let last=null; try{ last=localStorage.getItem('cd_lastleaf_'+resId); }catch(e){} if(last && SECTION_BY_ID[last] && SECTION_BY_ID[last].res===resId) jump=last; }
  /* Mobile-Nav-Fix 09.07.: Rail-Tap sprang stumm zum zuletzt besuchten Blatt — wirkte wie
     "Tap tut nichts" und machte andere Seiten des Ressorts unerreichbar. Mobil bei mehreren
     Blättern IMMER das Sheet mit der Liste öffnen; Desktop-Verhalten unverändert. */
  if(_isMobile() && leaves.length>1){ openSheet(); }
  /* Tablet quer folgt demselben Gedanken: erst die Blattliste zeigen statt stumm zum zuletzt
     gelesenen Blatt zu springen. Der Sprung passiert bei der Blattwahl, die die Konsole dann
     auch wieder zufahren lässt. */
  else if(_isTabletWide() && leaves.length>1){ /* Konsole steht offen, Auswahl abwarten */ }
  /* Desktop: ohne gemerkte Seite die erste Seite der Kategorie öffnen (Admin 08.10.2026),
     sonst wechselte nur die Liste und der Klick wirkte wirkungslos. */
  else if(jump||leaves.length){ showSec(jump||leaves[0].id); }
}
function updateBlattbar(s){
  const r=RESSORT_BY_ID[s.res]; if(!r)return;
  /* Brotkrume „Start / Kategorie / Seite“. Seiten der Kategorie Start zeigen nur „Start / Seite“. */
  const own=s.res==='start';
  const er=document.getElementById('bbRes'); if(er){ er.textContent=r.label; er.hidden=own; }
  const es=document.getElementById('bbResSep'); if(es)es.hidden=own;
  const el=document.getElementById('bbLeaf'); if(el)el.textContent=s.name;
}
/* additiver showSec-Hook: NUR Registratur-Ableitung (Rail/Konsole/Blattbar/lastleaf). */
function _registraturSync(id){
  const s=SECTION_BY_ID[id]; if(!s)return;
  const res=s.res;
  _contentRes=res;
  if(res!==_curRes){ _curRes=res; renderConsole(res); }
  else { markConsoleActive(); }
  markRailActive();
  updateBlattbar(s);
  /* Tablet quer: Blatt gewählt -> Konsole wieder zu, damit der Inhalt die volle Breite bekommt
     (dasselbe Muster wie das Sheet auf Mobil). Wer die Konsole ausdrücklich offen haben will
     (cd_console_collapsed==='0'), behält sie. */
  if(_isTabletWide() && _consolePref()!=='0') collapseConsole(false);
  try{ localStorage.setItem('cd_lastleaf_'+res, id); }catch(e){}
  /* Sprungtreffer an den Suchstand angleichen (showSec leert die Suche ohne input-Event). */
  try{ const si=document.getElementById('si'); renderNavJump(si?si.value:''); }catch(e){}
}
function _syncRailThemeLbl(){
  const map={dark:'Tag',sepia:'Nacht',amoled:'AMOLED'};
  const t=document.documentElement.getAttribute('data-theme')||'dark';
  const el=document.getElementById('railThemeLbl'); if(el)el.textContent=map[t]||'Tag';
}
function initRegistratur(){
  renderRail();
  applyConsoleDefault();
  /* Drehen ohne Neuladen: beim Wechsel in oder aus dem Tablet-Querformat den Vorgabezustand neu
     setzen, solange der Nutzer nicht selbst entschieden hat. Sorgt nebenbei dafür, dass die
     Collapse-Klasse beim Wechsel ins Sheet-Layout (<=860px) wieder verschwindet. */
  try{ window.matchMedia('(min-width:861px) and (max-width:1200px)').addEventListener('change',()=>{ if(_consolePref()===null) applyConsoleDefault(); }); }catch(e){}
  const start=localStorage.getItem('cd_sec')||'start';
  _curRes=SECTION_RESSORT[start]||'start';
  renderConsole(_curRes);
  markRailActive();
  const rf=document.getElementById('railFind'); if(rf)rf.addEventListener('click',()=>{const si=document.getElementById('si');if(si){ if(_isMobile())openSheet(); else expandConsole(false); si.focus(); si.select(); }});
  const rt=document.getElementById('railTheme'); if(rt)rt.addEventListener('click',()=>{ if(typeof cycleTheme==='function')cycleTheme(); _syncRailThemeLbl(); });
  /* EN-Link: maschinelle Übersetzung über den Google-Proxy, erst auf Klick (kein Google-Skript auf der Seite).
     Beim Klick die aktuelle Seite mitgeben; in der übersetzten Ansicht selbst ausblenden. */
  document.querySelectorAll('.cd-en-link').forEach(a=>{
    if(/\.translate\.goog$/.test(location.hostname)){ a.hidden=true; return; }
    a.addEventListener('click',()=>{ a.href='https://crimson--desert--wiki-com.translate.goog'+location.pathname+'?_x_tr_sl=de&_x_tr_tl=en&_x_tr_hl=en'+location.hash; });
  });
  _syncRailThemeLbl();
  /* Einklapp-Knopf und Griff sind ausdrückliche Nutzerwahl und werden gemerkt. Der Menü-Knopf
     in der Blattbar holt die Liste dagegen nur kurz hervor (mobil das Sheet) und soll die Vorgabe
     im Tablet-Querformat nicht dauerhaft aushebeln. */
  const cc=document.getElementById('conCollapse'); if(cc)cc.addEventListener('click',()=>collapseConsole(true));
  const cr=document.getElementById('conReopen'); if(cr)cr.addEventListener('click',()=>expandConsole(true));
  const bc=document.getElementById('bbConsole'); if(bc)bc.addEventListener('click',()=>{ if(_isMobile())openSheet(); else expandConsole(false); });
  const bh=document.getElementById('bbHome'); if(bh)bh.addEventListener('click',()=>showSec('start'));
  const grip=document.querySelector('#sidebar .sheet-grip'); if(grip)grip.addEventListener('click',closeSheet);
  const nj=document.getElementById('navJump'); if(nj)nj.addEventListener('click',_navJumpClick);
  window.addEventListener('resize',()=>{ if(!_isMobile()){ closeSheet(); } });
}

/* ── Such-Sprungtreffer (A4) ──────────────────────────────────────────────
   Tippt man einen Seiten- oder Kategorienamen, den englischen Spielbegriff oder ein
   Suchwort aus SECTIONS[].aka, erscheint unter dem Suchfeld „Seite: Reittiere, öffnen“.
   Rein additiv: die Volltextsuche (_doSearchImpl) bleibt unverändert und ruft nur
   renderNavJump(q) auf. Treffer-Güte: 3 = exakt, 2 = Wortanfang/Singular, 1 = enthalten. */
function _navTermScore(term,k){
  const t=_navKey(term); if(!t)return 0;
  if(t===k)return 3;
  if(t.startsWith(k))return 2;
  if(t.length>=4 && k.startsWith(t) && k.length-t.length<=2)return 2;   // „Reittiere“ findet „Reittier“
  if(k.length>=4 && t.includes(k))return 1;
  return 0;
}
function _navJumpHits(q){
  const k=_navKey(q);
  if(k.length<3)return [];
  const cur=(function(){ try{ return localStorage.getItem('cd_sec')||''; }catch(e){ return ''; } })();
  const out=[];
  RESSORTS.forEach(r=>{
    if(r.id==='start')return;
    const sc=Math.max(_navTermScore(r.label,k),_navTermScore(r.short,k));
    if(sc>=2)out.push({kind:'res',id:r.id,glyph:r.glyph,name:r.label,en:'',score:sc+.5});
  });
  SECTIONS.forEach(s=>{
    if(s.id===cur)return;
    // Treffer auf Name/EN-Begriff wiegen etwas mehr als ein Suchwort (aka): „abyss“ zeigt Abyss-Ausrüstung vor Fähigkeiten
    const nameSc=Math.max(_navTermScore(s.name,k),_navTermScore(s.en,k));
    let sc=nameSc?nameSc+.5:0;
    (s.aka||[]).forEach(a=>{ sc=Math.max(sc,_navTermScore(a,k)); });
    if(sc)out.push({kind:'sec',id:s.id,glyph:s.glyph,name:s.name,en:_navEn(s),score:sc+(_navKey(s.name)===k?1:0)});
  });
  out.sort((a,b)=>b.score-a.score);
  return out.slice(0,4);
}
function renderNavJump(q){
  const box=document.getElementById('navJump'); if(!box)return;
  const hits=_navJumpHits(q||'');
  if(!hits.length){ box.hidden=true; box.innerHTML=''; return; }
  box.innerHTML='<div class="nj-hd" id="njHd">Direkt öffnen</div>'
    +hits.map(h=>'<button type="button" class="nj-hit" data-kind="'+h.kind+'" data-id="'+h.id+'" aria-describedby="njHd">'
      +'<span class="nj-g" aria-hidden="true">'+h.glyph+'</span>'
      +'<span class="nj-t"><span class="nj-k">'+(h.kind==='res'?'Kategorie':'Seite')+':</span> <span class="nj-n">'+_navEsc(h.name)+'</span>'
      +(h.en?' <span class="nj-en">'+_navEsc(h.en)+'</span>':'')+'</span>'
      +'<span class="nj-go" aria-hidden="true">öffnen &rarr;</span></button>').join('');
  box.hidden=false;
}
function _navJumpClick(e){
  const b=e.target.closest('.nj-hit'); if(!b)return;
  if(b.dataset.kind==='res'){
    const si=document.getElementById('si'); if(si)si.value='';
    if(typeof _doSearchImpl==='function')_doSearchImpl('');
    openRessort(b.dataset.id);
    /* Mobil bleibt das Sheet offen und zeigt die Seiten der Kategorie; Desktop: Fokus in die Liste */
    const first=document.querySelector('#conList .leaf'); if(first)first.focus();
  } else {
    showSec(b.dataset.id);
  }
}

/* ── Übersichtsseite „Start“ (A3) ────────────────────────────────────────
   Wird aus RESSORTS/SECTIONS gerendert (keine doppelt gepflegten Listen), lazy über
   SEC_RENDERERS.start. Kacheln sind echte Links (#sec=<id>), damit Mittelklick/neuer Tab
   funktioniert; ein normaler Klick geht über showSec. */
const START_POPULAR=[
  {sec:'bosses'},{sec:'weapons'},
  {sec:'quests',tab:'mq',label:'Hauptquests'},{sec:'quests',tab:'te',label:'True Ending'},
  {sec:'map'},{sec:'checklists'},{sec:'crafting'},{sec:'cores'},
  {sec:'dlc',label:'DLC: Charting the Unknown'}
];
function _startHref(sec,tab){ return '#sec='+sec+(tab?'&tab='+tab:''); }
/* R2 B11 (21.10.2026): Anfänger-Guide. Das Markup steht statisch in #sec-beginner (durchsuchbar, data-s je Karte).
   r2b11Beginner läuft lazy beim ersten Öffnen (eigener SEC_RENDERERS-Eintrag, additiv): setzt die Kopf-Szene über
   cdScene ein und schaltet die Plattform-Pillen der Steuerung (nur Attribut am Container, gemerkt in cd_r2_b11_plat). */
function r2b11Beginner(){
  const sec=document.getElementById('sec-beginner'); if(!sec)return;
  sec.querySelectorAll('[data-r2b11-scene]').forEach(ph=>{
    // Feinschliff: Merksatz 01 trägt eine Szene rechts (Karten-Variante), der Kopf die volle Breite
    ph.outerHTML=ph.dataset.r2b11Card
      ? cdScene([ph.dataset.r2b11Scene],{glyph:'⚔',tone:'var(--gold)',w:66})
      : cdScene([ph.dataset.r2b11Scene],{full:true,hero:true,glyph:'➤',tone:'red'});
  });
  const fo=sec.querySelector('.r2b11-cfolds'); if(fo)fo.insertAdjacentHTML('afterend',_thFolds('system','Spielsysteme kurz erklärt'));
  const box=sec.querySelector('.r2b11-ctrl'); if(!box)return;
  const set=v=>{
    if(!/^(all|ps|xb|pc)$/.test(v))v='all';
    box.dataset.plat=v;
    box.querySelectorAll('.r2b11-plats .cd-pill').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===v)));
  };
  try{ set(localStorage.getItem('cd_r2_b11_plat')||'all'); }catch(e){}
  box.addEventListener('cd-pills',e=>{
    if(e.detail.name!=='r2b11-plat')return;
    set(e.detail.value);
    try{ localStorage.setItem('cd_r2_b11_plat',box.dataset.plat); }catch(err){}
  });
}
if(typeof SEC_RENDERERS!=='undefined'&&!SEC_RENDERERS.beginner)SEC_RENDERERS.beginner=['r2b11Beginner'];

/* R2 B11 (21.10.2026): Übersicht mit Seitenkopf (Szene „start“), Ressort-Farben und Leitkachel je Kategorie.
   Farbe mit Bedeutung: jede Kategorie hat eine Farbe (CSS --r2b11-c-<id>), die in Pillen, Häufig-gesucht-Chips,
   Kategoriekopf, Kacheln und Lichtkegel gleich bleibt. Die erste Seite jeder Kategorie wird zur Leitkachel mit Szene.
   Texte kommen weiter nur aus RESSORTS/SECTIONS, Zahlen nur aus _leafCount (Daten). */
const R2B11_RES_SCENE={start:['beginner'],kampf:['cl-bosses'],ausruestung:['cl-weapons'],quests:['q-main'],welt:['reg-pailune'],sammeln:['mg-angeln']};
function _r2b11Tile(s,lead){
  const en=_navEn(s),c=_navCountShown(s.id);
  return '<a class="so-tile r2b11-t'+(lead?' r2b11-lead cd-scened':'')+'" href="'+_startHref(s.id)+'" data-go="'+s.id+'">'
    +(lead?cdScene(R2B11_RES_SCENE[s.res]||[],{tone:'var(--rc)',glyph:s.glyph,full:true,hero:true}):'')
    +'<span class="so-tile-g" aria-hidden="true"><i class="cd-g">'+s.glyph+'</i></span>'
    +'<span class="so-tile-body"><span class="so-tile-top"><span class="so-tile-n">'+_navEsc(s.name)+'</span>'
    +(c?'<span class="so-tile-c">'+_navEsc(c)+'</span>':'')+'</span>'
    +(en?'<span class="so-tile-en">'+_navEsc(en)+'</span>':'')
    +'<span class="so-tile-d">'+_navEsc(s.desc)+'</span>'
    +(lead?'<span class="r2b11-cta">Seite öffnen'+cdIcon('go')+'</span>':'')+'</span>'
    +(lead?'':'<span class="r2b11-arr" aria-hidden="true">'+cdIcon('go')+'</span>')+'</a>';
}
/* 01.11.2026: Hinweis auf den DLC mit Sprung in seine Seite je Kategorie (aus SECTIONS: alle Seiten mit id dlc/dlc-*) */
function _r2b11DlcBanner(){
  const list=SECTIONS.filter(s=>s.id==='dlc'||/^dlc-/.test(s.id));
  if(!list.length)return '';
  const links=list.map(s=>{
    const r=RESSORT_BY_ID[s.res],c=_navCountShown(s.id);
    return '<a class="so-chip r2b11-r-'+s.res+'" role="listitem" href="'+_startHref(s.id)+'" data-go="'+s.id+'">'
      +'<span class="g" aria-hidden="true">'+(r?r.glyph:s.glyph)+'</span>'+_navEsc(r?r.short:s.name)+(c?' <span class="r2b11-dlc-n">'+_navEsc(c)+'</span>':'')+'</a>';
  }).join('');
  return '<aside class="r2b11-dlc" aria-labelledby="r2b11-dlc-t"><div class="r2b11-dlc-hd"><span class="r2b11-dlc-g" aria-hidden="true">⚓</span>'
    +'<span class="r2b11-dlc-k">Neu · erster DLC seit 29.10.2026</span><h3 class="r2b11-dlc-t" id="r2b11-dlc-t">Charting the Unknown</h3></div>'
    +'<p class="r2b11-dlc-s">Jede Kategorie hat jetzt eine eigene DLC-Seite „Charting the Unknown“ als letzten Eintrag in der linken Leiste. Direkt hinein:</p>'
    +'<div class="r2b11-dlc-l" role="list">'+links+'</div></aside>';
}
function renderStartOverview(){
  const root=document.getElementById('start-root'); if(!root)return;
  const pages=SECTIONS.filter(s=>s.id!=='start');
  const cats=RESSORTS.map(r=>({r,list:pages.filter(s=>s.res===r.id)})).filter(x=>x.list.length);
  const pop=START_POPULAR.filter(p=>SECTION_BY_ID[p.sec]).map(p=>{
    const s=SECTION_BY_ID[p.sec];
    return '<span role="listitem"><a class="so-chip r2b11-r-'+s.res+'" href="'+_startHref(p.sec,p.tab)+'" data-go="'+p.sec+'"'+(p.tab?' data-tab="'+p.tab+'"':'')+'>'
      +'<span class="g" aria-hidden="true">'+s.glyph+'</span>'+_navEsc(p.label||s.name)+'</a></span>';
  }).join('');
  const num=id=>{const c=_navCountShown(id);return /^\d+$/.test(c)?+c:0;};
  const stats=[[pages.length,'Seiten'],[cats.length,'Kategorien']];
  if(num('bosses'))stats.push([num('bosses'),'Bosse']);
  if(num('weapons'))stats.push([num('weapons'),'Waffen']);
  let h=cdHero({kicker:'Wiki-Atlas für Pywel',title:'Alle Seiten, sortiert nach dem, was du im Spiel gerade brauchst',
      sub:'Tippe auf eine Kachel oder suche direkt nach einem Boss, einer Waffe oder einem Ort.',
      scene:{keys:['start'],prio:true},glyph:'▦',tone:'red',stats,cls:'r2b11-hero',h:3})
    +'<div class="r2b11-quick">'
    +'<button type="button" class="so-search" id="soSearch"><span class="so-search-g" aria-hidden="true">&#9906;</span>'
    +'<span class="so-search-t">Suchen: Bosse, Waffen, Quests, Orte …</span><span class="so-search-k" aria-hidden="true">Strg K</span></button>'
    +'<div class="so-pop"><span class="so-pop-l" id="soPopL">Häufig gesucht</span><div class="so-pop-list" role="list" aria-labelledby="soPopL">'+pop+'</div></div></div>'
    +_r2b11DlcBanner()
    +cdPills([{v:'all',t:'Alle',n:pages.length,on:true}].concat(cats.map(x=>({v:x.r.id,t:x.r.short,g:x.r.glyph,n:x.list.length}))),{name:'r2b11-res',label:'Kategorien filtern',cls:'r2b11-pills'});
  cats.forEach(({r,list})=>{
    const tag=r.id==='start'?'Einsteiger-Tipps, Neuigkeiten und deine Merkliste':r.tag;
    h+='<div class="so-cat r2b11-cat r2b11-r-'+r.id+'" role="group" aria-labelledby="so-cat-'+r.id+'" data-res="'+r.id+'">'
      +'<div class="so-cat-hd"><span class="so-cat-g" aria-hidden="true">'+r.glyph+'</span>'
      +'<h3 class="so-cat-t" id="so-cat-'+r.id+'" data-toc>'+_navEsc(r.label)+'</h3>'
      +'<span class="so-cat-tag">'+_navEsc(tag)+'</span>'
      +'<span class="so-cat-n">'+_navPageCount(list.length)+'</span></div>'
      +'<div class="r2b11-body'+(list.length<2?' r2b11-body--one':'')+'">'+_r2b11Tile(list[0],true)
      +(list.length>1?'<div class="r2b11-tiles">'+list.slice(1).map(s=>_r2b11Tile(s,false)).join('')+'</div>':'')
      +'</div></div>';
  });
  root.innerHTML=h;
  if(!root.dataset.wired){
    root.dataset.wired='1';
    root.addEventListener('click',e=>{
      if(e.target.closest('#soSearch')){ _startFocusSearch(); return; }
      const a=e.target.closest('a[data-go]'); if(!a)return;
      if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;   // neuer Tab/Fenster: Browser machen lassen
      e.preventDefault();
      showSec(a.dataset.go);
      if(a.dataset.tab && typeof _applyTabParam==='function'){
        _applyTabParam(a.dataset.go,a.dataset.tab);
        try{ history.replaceState(null,'',_startHref(a.dataset.go,a.dataset.tab)); }catch(err){}   // Reload behält den Reiter
      }
    });
    /* Kategorie-Pillen: nur Kategorien ein-/ausblenden (Attribut, kein Neuaufbau) */
    root.addEventListener('cd-pills',e=>{
      if(e.detail.name!=='r2b11-res')return;
      const v=e.detail.value;
      root.querySelectorAll('.r2b11-cat').forEach(c=>{ c.hidden=!(v==='all'||c.dataset.res===v); });
      if(window.cdMotion&&cdMotion.revealAll)cdMotion.revealAll();
    });
  }
}
function _startFocusSearch(){
  const si=document.getElementById('si'); if(!si)return;
  if(_isMobile())openSheet(); else expandConsole(false);
  si.focus();
}

// ===== NAVIGATION =====
function showSec(id, opts){
  opts=opts||{};
  // DoS-Schutz: Sektions-IDs sind ausschliesslich lowercase alphanumerisch mit Bindestrich
  // (gleiches Muster wie das Legacy-Hash-Regex ^sec-([a-z0-9-]+)$ in _readUrlState). Ein
  // manipulierter Hash wie #sec=%22 dekodiert valide zu '"' und wuerde unten einen ungueltigen
  // querySelector-Selektor bauen -> SyntaxError. Darum hier auf '' normalisieren, damit der
  // bestehende !sec-Fallback (seit 10/2026 die Übersicht 'start') greift.
  if(id&&!/^[a-z0-9-]+$/.test(id))id='';
  document.documentElement.classList.remove('cd-boot-start','cd-boot-seo'); // cd-boot-seo: Block „Mehr zu diesem Thema“ der SEO-Seiten, gesetzt von gen-seo
  const sec=document.getElementById('sec-'+id);
  // Registratur: das Nav-Item ist jetzt ein Konsolen-.leaf und existiert nur, wenn
  // sein Ressort gerade in der Konsole steht. Der Guard haengt deshalb NUR an der
  // Sektion; die aktive Blatt-Markierung uebernimmt markConsoleActive() im Hook,
  // nachdem renderConsole das Ressort des Ziels gerendert hat.
  const nav=document.querySelector('#conList .leaf[data-sec="'+id+'"]');
  // Ungueltige Sektion: Fallback Übersicht (bis 10/2026: Bosse), und der kaputte Hash (#sec=nichtvorhanden) wird dabei ersetzt statt stehenzubleiben
  if(!sec){ if(id!=='start') return showSec('start',Object.assign({},opts,{skipUrl:false,replaceUrl:true})); return; }
  ensureSecRendered(id);
  // 14.11.2026: eigene Weltkarte statt MapGenie als Standard; das iframe lädt erst beim Reiter "MapGenie" (d17-weltkarte-app.js)
  if(id==='map'&&typeof renderWeltkarte==='function')renderWeltkarte({ort:opts.ort||'',suche:opts.suche||''});
  // Re-render favorites when entering that section (favs may have changed since init)
  if(id==='favorites'&&typeof renderFavorites==='function')renderFavorites();
  if(id==='roadmap'&&typeof renderRoadmap==='function')renderRoadmap();
  if(id==='achievements'&&typeof renderAchievements==='function')renderAchievements();
  if(id==='secrets'){
    if(!localStorage.getItem('cd_secrets_visited')){
      lsSet('cd_secrets_visited','1');
      if(typeof checkAchievements==='function')checkAchievements();
      if(typeof renderAchievements==='function')renderAchievements();
    }
  }
  document.querySelectorAll('.sec').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.ni,#conList .leaf').forEach(n=>{n.classList.remove('active');n.removeAttribute('aria-current');});
  sec.classList.add('active');
  // Nav-Item nur markieren, wenn es (im aktuellen Ressort) existiert; sonst uebernimmt
  // der showSec-Hook (renderConsole + markConsoleActive) die Blatt-Markierung.
  if(nav){nav.classList.add('active');nav.setAttribute('aria-current','page');}
  if(!opts.keepSearch){
    document.querySelectorAll('.sk-hit-chips').forEach(e=>e.remove());
    if(typeof _closeSearchOpened==='function')_closeSearchOpened();
    if(typeof _resetHitOrder==='function')_resetHitOrder();
    if(typeof _hideSearchResults==='function')_hideSearchResults();
    document.getElementById('si').value='';
    {const qs=document.getElementById('sec-quests');if(qs)qs.classList.remove('q5-srch');}
    document.getElementById('scnt').textContent='';
    document.querySelectorAll('.hide').forEach(el=>{if(el.dataset.filtered!=='1')el.classList.remove('hide');});
    document.querySelectorAll('[data-s]').forEach(el=>{
      if(typeof clearHighlight==='function')clearHighlight(el);
    });
  }
  if(id==='weapons'&&typeof renderWeapons==='function')renderWeapons();
  if(id==='inseln'&&typeof renderInseln==='function')renderInseln(opts.insel||'');
  lsSet('cd_sec',id);
  if(!opts.skipUrl)_writeUrlState(!opts.replaceUrl);
  // Schliesse Sidebar auf Mobile nach Klick
  if(typeof closeSheet==='function')closeSheet();
  // Motion 10/2026: sofort nach oben (immediate, sonst zieht eine laufende Lenis-Trägheit die neue Seite zurück)
  if(window.cdMotion)cdMotion.scrollTo(0,{immediate:true});else window.scrollTo({top:0});
  // Registratur: Ressort ableiten, Rail/Konsole/Blattbar synchronisieren (additiv)
  if(typeof _registraturSync==='function')_registraturSync(id);
  // Motion 10/2026: Seitenauftritt, Abschnitts-Navigation und Kopfzeile nachziehen
  if(window.cdMotion&&cdMotion._page)cdMotion._page(id);
}

// ── URL-State (hash-basiert) ──────────────────────────────────────
function _readUrlState(){
  const h=location.hash.replace(/^#/,'');
  if(!h)return{};
  // Klassische Anker-Links wie #sec-bosses weiterhin unterstuetzen
  const legacy=h.match(/^sec-([a-z0-9-]+)$/);
  if(legacy)return{sec:legacy[1]};
  // Defekte Prozent-Kodierung (z.B. #q=% oder #q=%E0) wirft in decodeURIComponent einen URIError.
  // Pro Parameter abfangen und dann den Rohwert nehmen, damit ein kaputter Hash nicht den
  // restlichen Init (DOMContentLoaded, Keyboard-Shortcuts) killt — deckt alle Aufrufer ab.
  const _dec=s=>{try{return decodeURIComponent(s);}catch(_){return s;}};
  const p={};
  h.split('&').forEach(kv=>{
    const [k,v]=kv.split('=');
    if(k)p[_dec(k)]=v?_dec(v):'';
  });
  return p;
}
function _writeUrlState(pushEntry){
  const sec=localStorage.getItem('cd_sec')||'start';
  const q=document.getElementById('si').value.trim();
  const parts=['sec='+encodeURIComponent(sec)];
  if(q)parts.push('q='+encodeURIComponent(q));
  const newHash='#'+parts.join('&');
  if(location.hash!==newHash){
    // Sektionswechsel = neuer History-Eintrag (Browser-Back springt zur vorherigen Sektion);
    // reine Suchtext-Updates und der allererste Load ersetzen nur
    if(pushEntry&&location.hash)history.pushState(null,'',newHash);
    else history.replaceState(null,'',newHash);
  }
}
// Optionaler Hash-Parameter tab=<id> (z. B. #sec=quests&tab=fac): klickt den Tab-Knopf der Sektion (qt-/skt-/clt-/sect-<id>).
// Unbekannte Werte werden ignoriert; ohne tab bleibt der Standard-Tab. Die Tabs rendern ihre Panes selbst, daher kein eigener Zustand.
const _TAB_PREFIX={quests:'qt-',skills:'skt-',checklists:'clt-',secrets:'sect-'};
function _applyTabParam(sec,tab){
  const pre=_TAB_PREFIX[sec];
  if(!pre||!/^[a-z0-9-]+$/.test(tab||''))return;
  const btn=document.getElementById(pre+tab);
  if(btn&&btn.tagName==='BUTTON')btn.click();
}
// Direktlink auf eine Sprungmarke im Block „Mehr zu diesem Thema“ (z. B. /hexen#a-hexen): Bereich öffnen, in dem der Block steht,
// Aufklapper öffnen und hinspringen. Ist der Bereich schon offen, springt der Browser selbst. Gibt false zurück, wenn es keine solche Marke ist.
function _seoAnker(start){
  const id=location.hash.slice(1);
  if(!/^[a-z0-9-]+$/.test(id))return false;
  const el=document.getElementById(id),block=el&&el.closest('.seo-more'),sec=block&&block.closest('.sec');
  if(!sec)return false;
  if(!start&&sec.classList.contains('active'))return true;
  showSec(sec.id.replace(/^sec-/,''),{skipUrl:true});
  if(typeof _cdGoOpen==='function')_cdGoOpen(el);
  let bewegt=false;
  const stopp=()=>{bewegt=true;};
  ['wheel','touchstart','keydown','pointerdown'].forEach(n=>window.addEventListener(n,stopp,{once:true,passive:true}));
  const hin=()=>{if(bewegt||location.hash.slice(1)!==id)return;if(window.cdMotion)cdMotion.scrollTo(el,{immediate:true});else el.scrollIntoView({block:'start'});};
  setTimeout(hin,60);
  // Nach load noch einmal: Bilder und nachgeladene Teile darüber verschieben das Ziel
  if(document.readyState!=='complete')window.addEventListener('load',()=>setTimeout(hin,250),{once:true});
  return true;
}
function _applyUrlState(){
  const s=_readUrlState();
  if(!s.sec&&!s.q&&_seoAnker())return;
  if(s.sec)showSec(s.sec,{skipUrl:true,keepSearch:!!s.q,insel:s.insel,ort:s.ort});
  if(s.sec&&s.tab)_applyTabParam(s.sec,s.tab);
  // R2 Fundament: #sec=x&go=<Eintrag> (cdGoHref, z. B. Mittelklick auf einen Sprung-Link) springt zum Eintrag
  if(s.sec&&s.go&&!s.q&&typeof cdGo==='function')cdGo(s.sec,s.go,{noShow:true});
  if(s.q){
    const si=document.getElementById('si');
    si.value=s.q;
    if(typeof doSearch==='function')doSearch(s.q);
  }
}
window.addEventListener('hashchange',_applyUrlState);

// ===== PETS =====
let _petFilter='all';
function _petEmoji(cat){
  cat=(cat||'').toLowerCase();
  if(/rabbit|hase|kaninchen|bunny/.test(cat))return '🐰';
  if(/vogel|bird|kuku|huhn|hahn|hen|chicken|duck|ente|goose|gans|owl|eule|parrot|papagei|peacock|pfau|crane|kranich|sparrow|swan|schwan|raptor|oriole|jay|dove|crow|cuckoo|plover|tit|bunting|pigeon|grouse|woodpecker|redstart|oxpecker|condor|eagle|hawk|falcon|macaw|phoenix|cockatoo|conure|tern|loon|mallard|shelduck|seagull|teal|smew|coot|crake|grebe|kakapo|kiwi|mesite|partridge|swamphen|wheatear/.test(cat))return '🐦';
  if(/nager|rabbit|hase|kaninchen|squirrel|eichh|maus|mouse|rat|ratte|hamster|hedgehog|igel/.test(cat))return '🐹';
  if(/reptil|lizard|echse|iguana|gecko|snake|schlange|turtle|tortoise|schildkr/.test(cat))return '🦎';
  if(/amphib|frog|frosch|toad|kröte/.test(cat))return '🐸';
  if(/nutztier|farm|sheep|schaf|lamb|lamm|goat|ziege|pig|schwein|piglet|ferkel|cow|kuh|calf|kalb|chick/.test(cat))return '🐑';
  if(/wild|fox|fuchs|deer|reh|hirsch|fawn|boar|eber|wolf|bear|bär|raccoon|otter|monkey|affe|weasel|ferret/.test(cat))return '🦊';
  if(/insekt|insect|crab|krabbe|krebs|butterfly|schmetter|käfer|beetle/.test(cat))return '🦋';
  if(/fish|fisch/.test(cat))return '🐟';
  return '🐾';
}
function _petCardImg(p){
  const src=p.icon?(/^(https?:|cd_assets\/)/.test(p.icon)?p.icon:PET_CDN+p.icon):'';
  const emoji=_petEmoji((p.cat||'')+' '+(p.name||p.type||''));
  // DR-B3: width/height + decoding, Emoji-Platzhalter nur noch als Ausweichbild bei Ladefehler (alle 200 Pets haben ein Icon, G7 erfüllt)
  if(src)return `<img class="pet-card-img" src="${src}" width="88" height="88" alt="${deN(p.name).replace(/"/g,'&quot;')}" loading="lazy" decoding="async" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="pet-card-ph" style="display:none">${emoji}</div>`;
  return `<div class="pet-card-ph">${emoji}</div>`;
}
// Nur echte Farb- und Musterangaben aus dem Dateinamen anzeigen. Die Asset-Nummern
// (z.B. cat_domestic_30024) sind interne IDs, sagen dem Leser nichts und bleiben weg —
// lieber kein Untertitel als einer, der wie Datenmuell aussieht.
const PET_VARIANT_LABELS={russianblue:'Russian Blue',ragdoll:'Ragdoll'};
function petVariant(p){
  const m=(p.icon||'').match(/(?:^|_)(yellow|white|black|bicolor|tricolor|brown|striped|russianblue|ragdoll)(?=[_.]|$)/i);
  if(!m)return '';
  const k=m[1].toLowerCase();
  return PET_VARIANT_LABELS[k]||k.replace(/^./,c=>c.toUpperCase());
}
/* DR-B3 Haustiere: Kopf (drHead), die beiden Textwände als drInfo (wortgleich), Filter als cdPills mit Anzahl,
   Filter per Klasse (data-filtered + .hide) statt Neuaufbau der 200 Karten. */
const _DRB3_PET_INTRO=`Alle zähmbaren Begleiter in Crimson Desert. Zeigt Lieblingsessen und Porträt-Icon.`;
const _DRB3_PET_PATCH=[
`<span style="color:var(--gold)">Patch 1.08:</span> +20 weitere Kleintier-Arten und ein Baby Wyvern (Ei in SW-Delesyia, schlüpft am nahen Nest; Mount-Funktion später geplant).`,
`<span style="color:var(--gold)">Patch 1.09:</span> ~30 weitere Kleintier-Arten als Pets registrierbar.`,
`<span style="color:var(--gold)">Patch 1.10:</span> Neues Pet 'Kuku Bird Chick' und neues Reittier 'Wyvern'. Kuku Bird Chicks und Baby-Wyverns wachsen durchs Füttern und werden ab einem Wachstumsgrad als Spezial-Mounts registrierbar; 'Sigil of Valor' jetzt auf Hunde und Baby-Wyverns anlegbar.`,
`<span style="color:var(--gold)">Patch 1.11:</span> 4 neue Herausforderungen schalten zusätzliche Pet-Slots frei — max. <strong>100</strong> registrierbare Haustiere (Summon-Limit im Camp bleibt 50). Die Plätze kommen über Werkzeuge: je ein <em>Kleines Haustierheim</em> (+5) aus den vier Missionen der Challenge „Pets“ (Start of Companionship, Speedy Tamer, A New Reliable Companion, Bye, My Little Friend), <em>Haustierheim</em> (+10) als Belohnung für die Jagd auf den legendären Phoenix (Challenge „Legendary Animals“) sowie für das Zähmen von Hyacinth Macaw und Iron Eagle (auch bei Conrad, Vincent und Erik kaufbar) und <em>Großes Haustierheim</em> (+20) aus der Mission „Little Companions“ (Challenge „Life“); Baby-Wyverns mit eigenem Karten-Icon; Pet-Namen bleiben beim Aufwachsen erhalten.`,
`<span style="color:var(--gold)">Patch 1.13:</span> Beschworene Pets ruhen jetzt gemeinsam mit dem Charakter, wenn dieser sich in ein Bett legt.`
];
const _DRB3_PET_TAME=`Vertrauen durch Füttern oder Streicheln auf max. <strong>100</strong> steigern. Streicheln gibt +5 (bis zu 5×/Tag = 25). Bei Katzen und Hunden gibt Füttern je nach Futter +10 oder +20 (Hunde: Knochen +25), das <strong>Lieblingsessen</strong> +35 und bei Katzen ein legendärer Fisch sogar +100. Kleintiere und Vögel haben eigene Vorlieben (Lieblingsfutter je nach Art meist +35 bis +100); viele Wildtiere und flugunfähige Vögel nehmen außerdem einen <strong>Goldenen Apfel</strong> für +100 (Werte laut questlog-Spieldaten). Das Tageslimit resettet um Mitternacht (Spielzeit). Gezähmte Pets begleiten dich und helfen beim Einsammeln von Beute nach Kämpfen.`;
const _DRB3_PET_LBL={cat:'Katzen',dog:'Hunde',critter:'Kleintiere'};
function _drB3Txt(h){const t=document.createElement('div');t.innerHTML=h;return (t.textContent||'').replace(/\s+/g,' ').trim();}
function _drB3PetCard(p){
  const variant=petVariant(p);
  const s=[p.name,variant,p.food,p.cat,p.type,_DRB3_PET_LBL[p.type]].filter(Boolean).join(' ').toLowerCase();
  return `<div class="pet-card" data-pt="${escHtml(p.type)}" data-s="${escHtml(s)}">${_petCardImg(p)}<div class="pet-card-name">${deN(p.name)}</div>${variant?`<div class="pet-card-variant">${deT(variant)}</div>`:''}<div class="pet-card-food-lbl">Lieblingsessen</div><div class="pet-card-food">${deT(p.food)||'—'}</div></div>`;
}
function _drB3PetApply(){
  const grid=document.getElementById('pet-grid');if(!grid)return;
  const f=_petFilter;
  grid.querySelectorAll('.pet-card').forEach(c=>{
    const off=f!=='all'&&c.dataset.pt!==f;
    c.dataset.filtered=off?'1':'0';c.classList.toggle('hide',off);
  });
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(document.getElementById('sec-pets'));
}
document.addEventListener('cd-pills',e=>{
  const d=e.detail||{};
  if(d.name!=='drb3-pet')return;
  _petFilter=d.value;_drB3PetApply();
});
function renderPets(filter){
  _petFilter=filter||_petFilter;
  const filterRow=document.getElementById('pet-filter-row');
  const grid=document.getElementById('pet-grid');
  if(!filterRow||!grid)return;
  const counts={}; PETS.forEach(p=>{counts[p.type]=(counts[p.type]||0)+1;});
  if(_petFilter!=='all'&&!counts[_petFilter])_petFilter='all';
  // Kopf + Info-Boxen (Texte wortgleich aus der früheren Textwand)
  const patchInfo=drInfo({title:'Patch-Historie',lead:_drB3Txt(_DRB3_PET_PATCH[0]),h:_DRB3_PET_PATCH.map(x=>'<p>'+x+'</p>').join('')});
  const tameInfo=drInfo({title:'Zähmen',lead:'Vertrauen durch Füttern oder Streicheln auf max. 100 steigern.',icon:'❥',h:'<p>'+_DRB3_PET_TAME+'</p>'});
  drMount('pets',drHead({kicker:'Welt & Karte',title:'Haustiere',sub:_DRB3_PET_INTRO,glyph:'❥',scene:['beginner','reg-hernand'],
    stats:[[PETS.length,'Haustiere'],[counts.cat||0,'Katzen'],[counts.dog||0,'Hunde'],[counts.critter||0,'Kleintiere']].filter(x=>x[0]>0),
    links:[['mounts','Reittiere'],['reitausruestung','Reit- & Tierausrüstung'],['camp','Graumähnen-Camp'],['food','Kochen & Elixiere'],['collectibles','Unique Pets (30)','Unique Pets']],
    after:patchInfo+tameInfo}));
  // Textboxen durchsuchbar machen (die frühere Textwand hatte kein data-s)
  document.querySelectorAll('#dr-head-pets .dr-info').forEach((d,i)=>d.setAttribute('data-s',_drB3Txt(i?_DRB3_PET_TAME:_DRB3_PET_PATCH.join(' ')).toLowerCase()+(i?' zähmen':' patch-historie')));
  renderLegendaryPetGuide();
  const filters=[{k:'all',l:'Alle',n:PETS.length},{k:'cat',l:'Katzen',n:counts.cat||0},{k:'dog',l:'Hunde',n:counts.dog||0}];
  if(counts.critter)filters.push({k:'critter',l:'Kleintiere',n:counts.critter});
  filterRow.innerHTML='<div class="drb3-gh"><h3 class="drb3-gt">Alle Haustiere</h3><span class="drb3-gn">'+PETS.length+'</span></div>'+cdPills(filters.map(f=>({v:f.k,t:f.l,n:f.n,on:_petFilter===f.k})),{name:'drb3-pet',label:'Haustiere nach Art filtern',wrap:true});
  grid.innerHTML=PETS.map(_drB3PetCard).join('');
  _drB3PetApply();
}

// ===== LEGENDÄRE BEGLEITER — FREISCHALT-GUIDE (Iron Eagle, seit 2026-07-01) =====
// Featured-Guide fuer den mechanischen Adler "Iron Eagle" (der oft als "Marnis Adler" gesuchte Pet).
// Existenz OFFIZIELL belegt (Pearl Abyss Patch 1.05.00, boardNo=88); die Freischalt-/Zaehm-Schritte
// sind NUR ueber Community-Guides belegt und teils widerspruechlich -> im Card als (≈) markiert.
function renderLegendaryPetGuide(){
  const box=document.getElementById('legendary-pet-guide');
  if(!box)return;
  // DR-B3: beide Guides als Faltkarten (cdFold, Kopf: Bild, Titel, erster Satz, Chips; Körper: Einleitung + alle Faktenzeilen
  // wortgleich, lazy beim Öffnen; data-s trägt den Volltext). Texte unverändert aus den früheren Karten übernommen.
  const ironIntro='Der mechanische Adler, den viele als „Marnis Adler" suchen. Offizieller Ingame-Name: <strong style="color:var(--gold)">Uhrwerk-Adler</strong>. Ein legendärer bio-mechanischer Vogel-<strong>Begleiter</strong> (kein Reittier), laut Lore „vom genialen Erfinder <strong>Marni</strong> erschaffen" — daher die Marni-Verbindung. Offiziell mit <strong>Patch 1.05.00</strong> als zähmbares Pet eingeführt (Pearl Abyss: „erscheint, wenn bestimmte Bedingungen erfüllt sind"). Nicht mit <em>Marni\'s Mechahorse</em> (mechanisches Pferd, siehe Reittiere) verwechseln.';
  const ironBody='<div class="drb3-intro">'+ironIntro+'</div>'
    +'<div class="crows" style="margin-top:14px;gap:9px;display:flex;flex-direction:column">'
      +'<div class="crow"><span class="cl">📍 Fundort</span><span class="cv">Falkenstein-Ruinen, Ost-Region <strong>Delesyia</strong> — auf der Karte nahe dem „A" in „Delesyia", weit im Osten des Kontinents (in Marnis Maschinen-Gebiet, nahe Marni Mechworks).</span></div>'
      +'<div class="crow"><span class="cl">🗝️ Voraussetzungen</span><span class="cv"><strong>(a)</strong> Item <strong>„Sotdae of Bond"</strong> (Vogel-Futterstelle) — laut questlog-Spieldaten Belohnung der Mission „Das Tor entriegeln“ (Questreihe <em>Zitternde Wälder</em> bei Pororin, beginnt mit „The Unreachable Village“; TheGamer und method.gg meinen also dieselbe Questreihe) sowie der Mission „Fallen God“ (Questreihe <em>Herr des Donners</em>); landet im Camp-Lager. <strong>(b)</strong> Seltenes Metall als Futter: <strong>1× Platin</strong> (Platin; laut questlog +100 Vertrauen, also sofort voll) <em>oder</em> <strong>Quecksilber</strong> (Quecksilber; laut questlog +15 je Stück, also etwa 7 Stück — Guides nennen +5 je Stück bzw. ca. 20 Stück). Mercury aus Silber-Flüssigkeits-Pfützen (mit Frost-Charge-Shot einfrieren) oder Kauf bei Scholastone.</span></div>'
      +'<div class="crow"><span class="cl">🌅 Schritte</span><span class="cv"><strong>1.</strong> Zu den Falkenstein-Ruinen reisen. <strong>2.</strong> In der Morgendämmerung (Ingame ~<strong>4:45–5:00 Uhr</strong>) am zentralen Zahnrad-Mechanismus interagieren → Zahnräder rasten ein, der Mechanismus öffnet sich und der Uhrwerk-Adler erwacht (Cutscene). <strong>3.</strong> „Sotdae of Bond" in seine Flugbahn stellen und mit Metall bestücken. <strong>4.</strong> Füttern, bis <strong>Trust 100</strong> erreicht ist. <strong>5.</strong> Wenn er landet: Option <strong>„Take In"</strong> wählen → als Pet registriert. Das Zähmen gehört zur Challenge <strong>„Unbekanntes Tier“</strong> (Teilschritte u. a. „The Secret of the Eagle Clockwork Tower“, „Soaring Iron Eagle“, „Tame the iron eagle“; Belohnung u. a. <strong>Haustierheim</strong>, +10 Pet-Plätze). <strong style="color:var(--warn)">Nicht auf ihn schießen</strong> — zählt als Angriff und bricht das Zähmen ab.</span></div>'
      +'<div class="crow"><span class="cl">🎯 Nutzen</span><span class="cv">Legendärer Loot-Begleiter: folgt dir und sammelt nach Kämpfen automatisch Beute/Materialien vom Boden und von Kadavern ein. Im Standardzustand kein direkter Kampfbonus — aber <strong style="color:var(--gold)">seit Patch 1.13.00</strong> kann der Iron Eagle das „Sigil of Valor" tragen und dann aktiv am Kampf teilnehmen (greift nahe Gegner automatisch an). Alternativ macht ihn das neue „Hunter\'s Sigil" (ebenfalls 1.13.00) zum spezialisierten Sammler, der Beute und passende Sammelobjekte apportiert.</span></div>'
      +'<div class="crow"><span class="cl">⚠️ Unsicher</span><span class="cv" style="color:var(--gdim)">Offiziell nennt Pearl Abyss nur Existenz + „bestimmte Bedingungen", nicht die Schritte — alle Detailschritte stammen aus Community-Guides und sind teils widersprüchlich: Uhrzeit 4:45 vs 5:00 Uhr; benötigte Mercury-Menge (Guides: +5 je Stück, questlog: +15). Herkunft des Sotdae of Bond und Platinum als Sofort-Futter (+100) sind inzwischen über questlog-Spieldaten belegt (Fextralife führt Platinum ebenfalls als Lieblingsfutter). Im Zweifel im Spiel gegenprüfen.</span></div>'
      +'<div class="crow"><span class="cl">🔗 Quellen</span><span class="cv" style="font-size:var(--fs-11)"><a href="https://crimsondesert.pearlabyss.com/en-US/News/Notice/Detail?_boardNo=88" target="_blank" rel="noopener">Pearl Abyss Patch 1.05.00 (offiziell)</a> · <a href="https://www.thegamer.com/crimson-desert-iron-eagle-pet-location-tame-mercury-guide/" target="_blank" rel="noopener">TheGamer</a> · <a href="https://www.method.gg/crimson-desert/iron-eagle-how-to-get-the-bio-mechanical-bird-pet-in-crimson-desert" target="_blank" rel="noopener">method.gg</a> · <a href="https://gamerant.com/crimson-desert-legendary-iron-eagle-pet-location-mercury/" target="_blank" rel="noopener">GameRant</a> · <a href="https://www.pcgamer.com/games/action/crimson-desert-iron-eagle-location-tame/" target="_blank" rel="noopener">PC Gamer</a> · <a href="https://questlog.gg/crimson-desert/en/db/npc/1000798" target="_blank" rel="noopener">questlog (Spieldaten)</a></span></div>'
    +'</div>';
  const phoenixIntro='Der <strong>Phönix</strong> ist laut spielinternem Codex ein <strong>legendärer Vogel, der immer wieder wiedergeboren wird</strong> — seine Flügel sind golden und <strong>glänzen wie die Sonne</strong>; der Mythos besagt, er erscheine, <strong>wenn sich die Welt ihrem Ende nähert</strong>. Am Himmel erkennt man ihn als markant großen, feurig gold-orange gefärbten Vogel, der einen kleinen Schwarm anführt. Funktional ist er — wie der <strong>Uhrwerk-Adler</strong> — ein <strong>fliegender Loot-Begleiter</strong>. Anders als andere Legendär-Tiere wird er nicht gezähmt, sondern aus der Luft geschossen und gehäutet; der eigentliche Pet entsteht erst durch einen Crafting-Schritt bei einer Hexe.';
  const phoenixBody='<div class="drb3-intro">'+phoenixIntro+'</div>'
    +'<div class="crows" style="margin-top:14px;gap:9px;display:flex;flex-direction:column">'
      +'<div class="crow"><span class="cl">📍 Fundort</span><span class="cv"><strong>Südlich bis südwestlich von Trader\'s Expanse</strong> in der Region <strong>Varnia</strong> (nördlicher Teil der Crimson Desert; „Norden" meint die Gesamtkarte — relativ zu Trader\'s Expanse liegt der Ort südlich). Landmarke: ein kleiner <strong>Oasen-/Kraterbereich mit großen Felsen bzw. zentralem Steinpfeiler</strong> nahe <strong>Merchant\'s Resting Place</strong>; nächster Schnellreisepunkt ist ein <strong>Abyss-Nexus/Cresset östlich</strong> davon — von dort auf die Felsen klettern. Der Phönix patrouilliert eine feste Flugschleife und passiert das Oasenzentrum laut Community <strong>etwa alle 7:30 Minuten</strong>. Warten ist effektiver als Verfolgen; keine harte Tageszeit-Bedingung.</span></div>'
      +'<div class="crow"><span class="cl">🗝️ Voraussetzungen</span><span class="cv">Ein <strong>Bogen</strong> ist Pflicht (fliegendes Ziel, Nahkampf nutzlos). Munition: <strong>Explosionspfeile</strong>, kaufbar beim <strong>Back Alley Trader in Tommaso</strong> (führt nur 2 Stück; Tommaso liegt auf dem Weg). Für den Craft-Schritt Zugang zu einer <strong>Hexe</strong> mit Menü „Craft Abyss Gear" — laut den meisten Guides genügt <strong>jede Hexe</strong>; Community-Referenz ist <strong>Elowen</strong> in den Witchwoods (ab Kap. 5). Der optionale <strong>Amulett der Tapferkeit</strong> (ab Patch 1.13.00) wird bei <strong>Lacey</strong> in Pororin/Florindale gekauft (~8 Silber).</span></div>'
      +'<div class="crow"><span class="cl">🌅 Schritte</span><span class="cv"><strong>1.</strong> Zum <strong>Abyss Nexus östlich von Merchant\'s Resting Place</strong> reisen (südlich Trader\'s Expanse, Varnia) und auf den <strong>Steinpfeiler/die Felsen</strong> der Oase stellen. <strong>2.</strong> Vorher beim <strong>Back Alley Trader in Tommaso</strong> die <strong>Explosionspfeile</strong> kaufen. <strong>3.</strong> Auf den Phönix warten — großer gold-oranger Vogel an der Spitze eines Schwarms (ca. alle 7:30 Min). <strong>4.</strong> Mit <strong>Fokus-Schuss</strong> markieren und einen <strong>Präzisionsschuss</strong> mit Explosionspfeil abfeuern, um ihn vom Himmel zu holen (zweiten Schuss bereithalten). <strong>5.</strong> Zur Absturzstelle gehen und den Kadaver <strong>häuten („Skin")</strong> → <strong>Phönixfeder</strong>. <strong>6.</strong> Eine <strong>Hexe</strong> aufsuchen (z. B. Elowen), <strong>„Craft Abyss Gear" › „Special Items"</strong> wählen und den <strong>„Sigil of Solidarity (Phoenix)"</strong> aus der Feder craften. <strong>7.</strong> Im Inventar den Sigil <strong>benutzen („Use")</strong> → Phönix landet im Pet-Roster. <strong>8.</strong> Über den <strong>„Pets"-Reiter</strong> beschwören. <strong>9. (optional, ab 1.13.00)</strong> Bei Bedarf den <strong>Amulett der Tapferkeit</strong> (von Lacey) ausrüsten für eine Feuerattacke.</span></div>'
      +'<div class="crow"><span class="cl">🎯 Nutzen</span><span class="cv">Standardmäßig ein reiner <strong>Loot-Sammel-Begleiter</strong>: sammelt automatisch Beute/Materialien gefallener Gegner ein und steht als Flug-Pet nie im Weg — ohne Zusatz-Sigil <strong>kein Kampfnutzen</strong>. Mit dem <strong>Amulett der Tapferkeit</strong> (offiziell ab Patch 1.13.00) erhält er laut Community eine <strong>Feuerattacke</strong> und greift starke Gegner an, lootet dann aber weniger (Trade-off; für reines Farmen raten Guides vom Valor ab). Ebenfalls ab 1.13.00: der <strong>Hunter\'s Sigil</strong> fürs gezielte Sammeln (Patchnote nennt allgemein „a bird pet", den Phoenix nicht namentlich).</span></div>'
      +'<div class="crow"><span class="cl">⚠️ Unsicher</span><span class="cv" style="color:var(--gdim)"><strong>Item-Verwechslung:</strong> Das Erlangungs-Item heißt <strong>„Sigil of Solidarity (Phoenix)"</strong>, NICHT „Sigil of Valor" (das ist ein separates, späteres Ausrüstungs-Item) — viele Guides vermischen beide. Weiter uneinheitlich: die <strong>Kampf-/Wiederbelebungs-Mechanik</strong> (manche Quellen beschreiben eine Auferstehung, die hohen Burst-Schaden erfordert; TheGamer widerspricht mit „kein großer Kampf"), die Skill-Angabe „Fire Lv 1" ist in keiner Primärquelle belegt; <strong>Elowen</strong> nennen nur 2 Quellen (die meisten sagen „jede Hexe"); Geländebezeichnung (Oase vs. Krater) und der ~7:30-Min-Zyklus sind Community-Beobachtungen. <strong>Keine offizielle Pearl-Abyss-Note beschreibt die konkrete Phönix-Erlangung.</strong></span></div>'
      +'<div class="crow"><span class="cl">🔗 Quellen</span><span class="cv" style="font-size:var(--fs-11)"><a href="https://crimsondesert.pearlabyss.com/en-US/News/Notice/Detail?_boardNo=105" target="_blank" rel="noopener">Pearl Abyss 1.13.00 (offiziell)</a> · <a href="https://crimsondesert.pearlabyss.com/en-US/News/Notice/Detail?_boardNo=84" target="_blank" rel="noopener">Pearl Abyss 1.04.00 „Added birds as pets"</a> · <a href="https://vulkk.com/2026/04/25/how-to-get-the-legendary-phoenix-pet-in-crimson-desert/" target="_blank" rel="noopener">VULKK</a> · <a href="https://game8.co/games/Crimson-Desert/archives/596430" target="_blank" rel="noopener">game8</a> · <a href="https://www.powerpyx.com/crimson-desert-all-legendary-animals-locations/" target="_blank" rel="noopener">PowerPyx</a> · <a href="https://www.thegamer.com/crimson-desert-legendary-phoenix-pet-guide/" target="_blank" rel="noopener">TheGamer</a></span></div>'
    +'</div>';
  const guide=(o)=>{
    const s=[o.title,o.lead,o.chips.map(c=>c.t).join(' '),_drB3Txt(o.body)].join(' ').toLowerCase();
    return cdFold({title:o.title,lead:o.lead,icon:{src:o.img,alt:o.alt,photo:true},chips:o.chips,body:()=>o.body,s:s,id:o.id,cls:'drb3-guide',tone:'gold'});
  };
  box.innerHTML='<div class="drb3-gh"><h3 class="drb3-gt">Legendäre Begleiter</h3></div><div class="cd-folds drb3-legend">'
    +guide({id:'drb3-iron-eagle',title:'Iron Eagle — Freischalten & Zähmen',lead:'Der mechanische Adler, den viele als „Marnis Adler" suchen.',img:'cd_assets/pets/cd_pet_iron-eagle.webp',alt:'Iron Eagle',
      chips:[{t:'Legendär · Mechanisch',c:'red'},{t:'Begleiter-Pet (kein Mount)',c:'gold'},{t:'Patch 1.05.00',c:'warn'},{t:'EXISTENZ: OFFIZIELL',c:'ok'},{t:'DETAILS: COMMUNITY (≈)',title:'Schritte nur über Community-Guides belegt, teils widersprüchlich'}],body:ironBody})
    +guide({id:'drb3-phoenix',title:'Phoenix — Erlegen & Beschwören',lead:'Der Phoenix ist laut spielinternem Codex ein legendärer Vogel, der immer wieder wiedergeboren wird — seine Flügel sind golden und glänzen wie die Sonne; der Mythos besagt, er erscheine, wenn sich die Welt ihrem Ende nähert.',img:'cd_assets/pets/cd_pet_phoenix.webp',alt:'Phoenix',
      chips:[{t:'Legendär · Feuervogel',c:'red'},{t:'Begleiter-Pet (kein Mount)',c:'gold'},{t:'Vogel-Pet-System 1.04.00',c:'warn'},{t:'EXISTENZ: OFFIZIELL',c:'ok'},{t:'DETAILS: COMMUNITY (≈)',title:'Erlangungs-Schritte nur über Community-Guides belegt; keine offizielle Note nennt die konkrete Phoenix-Erlangung'}],body:phoenixBody})
    +'</div>';
}

// ===== MOBILE SIDEBAR =====
function toggleSidebar(){
  const open=document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('mob-overlay').classList.toggle('show');
  const ham=document.getElementById('ham');
  if(ham)ham.setAttribute('aria-expanded',open?'true':'false');
}

// ===== COPY STRATEGIE =====
let _toastTimer;

// ===== EASTER EGG =====
(function(){
  // Konami Code: ↑↑↓↓←→←→BA
  const SEQ=[38,38,40,40,37,39,37,39,66,65];
  let idx=0;
  document.addEventListener('keydown',e=>{
    if(e.keyCode===SEQ[idx]){idx++;if(idx===SEQ.length){idx=0;openEE();}}
    else idx=(e.keyCode===SEQ[0]?1:0);
  });
  // 5× schnell auf den Sidebar-Titel klicken
  let titleClicks=0,titleTimer;
  document.addEventListener('DOMContentLoaded',()=>{
    const t=document.querySelector('.sb-t');
    if(t){t.style.cursor='default';t.addEventListener('click',()=>{
      titleClicks++;clearTimeout(titleTimer);
      titleTimer=setTimeout(()=>titleClicks=0,1400);
      if(titleClicks>=5){titleClicks=0;openEE();}
    });}
    // Ei-Hint klickbar
    const egg=document.getElementById('ee-hint');
    if(egg)egg.addEventListener('click',openEE);
  });
})();
function openEE(){
  const o=document.getElementById('ee-overlay');
  if(o){o.style.display='flex';document.body.style.overflow='hidden';}
}
function closeEE(){
  const o=document.getElementById('ee-overlay');
  if(o){o.style.display='none';document.body.style.overflow='';}
}

function copyStrat(e,text){
  e.stopPropagation();
  navigator.clipboard.writeText(text).catch(()=>{
    const ta=document.createElement('textarea');
    ta.value=text; ta.style.position='fixed'; ta.style.opacity='0';
    document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); document.body.removeChild(ta);
  });
  const t=document.getElementById('toast');
  t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer=setTimeout(()=>t.classList.remove('show'),1800);
}

// ===== SEARCH =====
// ── Performance: Debounce + Throttle Helpers ───────────────────────
function _debounce(fn,ms){
  let t;
  return function(...args){
    clearTimeout(t);
    t=setTimeout(()=>fn.apply(this,args),ms);
  };
}
function _throttle(fn,ms){
  let last=0, pending=null;
  return function(...args){
    const now=Date.now();
    if(now-last>=ms){
      last=now;
      fn.apply(this,args);
    } else {
      clearTimeout(pending);
      pending=setTimeout(()=>{last=Date.now();fn.apply(this,args);},ms-(now-last));
    }
  };
}
function _rafBatch(fn){
  let scheduled=false;
  return function(...args){
    if(scheduled)return;
    scheduled=true;
    requestAnimationFrame(()=>{scheduled=false;fn.apply(this,args);});
  };
}

function clearHighlight(el){
  // Quick path: skip if no marks present (avoids unnecessary querySelectorAll)
  if(!el._hadHL)return;
  el._hadHL=false;
  el.querySelectorAll('mark.hl').forEach(m=>{
    const t=document.createTextNode(m.textContent);
    m.parentNode.replaceChild(t,m);
    t.parentNode.normalize();
  });
}
// Zeichenweise gefalteter Text samt Rueckabbildung auf den Originalindex, damit der Treffer im ORIGINALtext
// markiert wird, auch wenn er nur ueber _fold gefunden wurde (Haendler/Händler, Marnis/Marni's, T'rukan).
const _hlCharCache=new Map();
function _hlFoldMap(text){
  let f='';const map=[];
  for(let i=0;i<text.length;i++){
    const c=text[i];
    let x=_hlCharCache.get(c);
    if(x===undefined){x=_foldBase(c);_hlCharCache.set(c,x);}
    for(let k=0;k<x.length;k++){
      const ch=x[k];
      if(/\s/.test(ch)){if(f===''||f.charCodeAt(f.length-1)===32)continue;f+=' ';}else f+=ch;
      map.push(i);
    }
  }
  return {f,map};
}
// needles: bereits gefaltete Suchbegriffe (Standard: der gefaltete Suchtext)
function highlightInElement(el,q,needles){
  if(!q)return;
  const ns=(needles&&needles.length?needles:[_fold(q)||q.toLowerCase()]).filter(Boolean);
  if(!ns.length)return;
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{
    acceptNode:n=>{
      const p=n.parentNode;
      if(!p||p.closest('script,style,mark.hl,.sk-ico-ph'))return NodeFilter.FILTER_REJECT;
      if(p.tagName==='OPTION')return NodeFilter.FILTER_REJECT;
      const fv=_fold(n.nodeValue);
      return ns.some(x=>fv.includes(x))?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
    }
  });
  const nodes=[];let n;while(n=walker.nextNode())nodes.push(n);
  if(!nodes.length)return;
  let any=false;
  nodes.forEach(node=>{
    const txt=node.nodeValue;
    const {f,map}=_hlFoldMap(txt);
    let ranges=[];
    ns.forEach(x=>{let p=0,i;while((i=f.indexOf(x,p))>=0){ranges.push([map[i],map[i+x.length-1]+1]);p=i+x.length;}});
    if(!ranges.length)return;
    ranges.sort((a,b)=>a[0]-b[0]||b[1]-a[1]);
    const merged=[];
    ranges.forEach(r=>{const l=merged[merged.length-1];if(l&&r[0]<=l[1])l[1]=Math.max(l[1],r[1]);else merged.push(r.slice());});
    const frag=document.createDocumentFragment();
    let pos=0;
    merged.forEach(([a,b])=>{
      if(a>pos)frag.appendChild(document.createTextNode(txt.slice(pos,a)));
      const m=document.createElement('mark');m.className='hl';m.textContent=txt.slice(a,b);frag.appendChild(m);
      pos=b;
    });
    if(pos<txt.length)frag.appendChild(document.createTextNode(txt.slice(pos)));
    node.parentNode.replaceChild(frag,node);
    any=true;
  });
  if(any)el._hadHL=true;
}
// Diakritik-/Umlaut-Folding fuer die Suche: lowercase, ß->ss, dann NFD-Decompose + Combining-Marks strippen
// (ae/oe/ue -> a/o/u, é->e ...). Damit finden "schwache"/"fahigkeit"/"trophae"/"rustung" auch die Umlaut-Eintraege.
// _foldBase: lower, ß->ss, Diakritik weg, Apostrophe weg (Marni's = Marnis = Marni’s), Komma/Semikolon -> Leerzeichen
// (questlog schreibt "Kailok, the Hornsplitter", das Wiki "Kailok the Hornsplitter"). _fold zusaetzlich Whitespace gekuerzt.
function _foldBase(s){return String(s==null?'':s).toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/['\u2019\u2018`\u00b4]/g,'').replace(/[,;]/g,' ');}
function _fold(s){return _foldBase(s).replace(/\s+/g,' ').trim();}

// ===== SUCHBARKEIT: die vier Helfer der Umbaurunde vom 22.08.2026 =====
//
// Ausgangslage: 650 Blattknoten in 16 Sektionen trugen kein data-s. Die globale Suche
// fasst nur [data-s]-Knoten an -- alles andere blieb bei jeder Suche unveraendert stehen.
// Die datengetriebenen Renderer geben ihre Zeilen seither ein kuratiertes data-s aus den
// Feldern mit. Was von Hand im HTML steht (statische Tabellen in beginner/disarm/secrets/
// skills/items/cores, die Pet-Steckbriefe), hat keine Datenquelle -- dort ist der
// Elementtext die einzige ehrliche Grundlage, und genau das macht autoSearchTags.
function autoSearchTags(scope){
  if(!scope||!scope.querySelectorAll)return 0;
  let n=0;
  scope.querySelectorAll(_AUTO_SEL+', .sk-c').forEach(el=>{
    if(el.hasAttribute('data-s'))return;
    // Knoten, dessen Vorfahr schon data-s traegt, ist ueber diesen erreichbar --
    // ein zweites data-s wuerde ihn nur doppelt zaehlen.
    if(el.parentElement&&el.parentElement.closest('[data-s]'))return;
    const t=(el.textContent||'').replace(/\s+/g,' ').trim();
    if(!t)return;
    el.dataset.s=t.toLowerCase();
    el.dataset.autoS='1';
    n++;
  });
  return n;
}

// Ein Treffer in einem zugeklappten <details> ist unsichtbar: der Zaehler nennt
// Treffer, das Bild zeigt nichts. Betrifft vor allem die 218 Fraktionsquests, die in
// <details class="fac-fac"> stecken. Nur VORFAHREN aufklappen, nicht den Treffer
// selbst -- sonst klappen bei jeder Suche alle 107 Nebenquest-Details auf.
function _openForSearch(el,needles){
  // R2 Fundament: Faltkarte (.cd-fold) des Treffers aufklappen, wenn der Treffer nicht schon im Kopf steht
  if(needles&&typeof _cdFoldSearch==='function')_cdFoldSearch(el,needles);
  let d=el.parentElement?el.parentElement.closest('details'):null;
  while(d){
    if(!d.open){d.open=true;d.dataset.srchOpen='1';}
    d=d.parentElement?d.parentElement.closest('details'):null;
  }
  // Hauptquest-Kapitel: .chap-body ist per display:none zu, bis toggleChap es oeffnet
  const cb=el.closest('.chap-body');
  if(cb&&!cb.classList.contains('open')){
    cb.classList.add('open');cb.dataset.srchOpen='1';
    const hd=cb.previousElementSibling;
    if(hd){hd.setAttribute('aria-expanded','true');const a=hd.querySelector('.chap-arr');if(a)a.classList.add('open');}
  }
}
function _closeSearchOpened(scope=document){
  scope.querySelectorAll('details[data-srch-open]').forEach(d=>{d.open=false;delete d.dataset.srchOpen;});
  scope.querySelectorAll('.chap-body[data-srch-open]').forEach(cb=>{
    cb.classList.remove('open');delete cb.dataset.srchOpen;
    const hd=cb.previousElementSibling;
    if(hd){hd.setAttribute('aria-expanded','false');const a=hd.querySelector('.chap-arr');if(a)a.classList.remove('open');}
  });
  scope.querySelectorAll('.craft-card[data-srch-open], .npc-card[data-srch-open]').forEach(c=>{c.classList.remove('open');c.setAttribute('aria-expanded','false');delete c.dataset.srchOpen;});
}
// Eingeklappte Karten (Crafting seit dd4c321, NPCs): steht der Treffer nur im Detailteil
// (.craft-more/.npc-more), klappt die Suche die Karte auf, sonst zaehlt der Zaehler einen Treffer,
// den niemand sieht. Kopf = alles ausser dem Detailteil (Name, Kategorie-Leiste).
function _openCardForSearch(el,needles){
  // Mount-Karten: Notizen stecken in <details class="mount-notes">; steht der Treffer nur dort, aufklappen
  const mn=el.querySelector&&el.querySelector(':scope>details.mount-notes');
  if(mn&&!mn.open){
    if(el._srchHead===undefined){let h='';el.childNodes.forEach(n=>{if(n!==mn)h+=' '+n.textContent;});el._srchHead=_fold(h);}
    if(_nHit(el._srchHead,needles))return false;
    mn.open=true;mn.dataset.srchOpen='1';return true;
  }
  if(!el.classList||el.classList.contains('open')||!(el.classList.contains('craft-card')||el.classList.contains('npc-card')))return false;
  if(el._srchHead===undefined){
    let h='';
    el.childNodes.forEach(n=>{if(!(n.nodeType===1&&n.matches('.craft-more, .npc-more')))h+=' '+n.textContent;});
    // data-grp: Gruppenbezeichner/Schlagwoerter, die nur in data-s stehen (NPC-Gruppe "Händler" usw.): Treffer darauf ist kein Grund, die Karte aufzuklappen
    h+=' '+(el.dataset.grp||'');
    el._srchHead=_fold(h);
  }
  if(_nHit(el._srchHead,needles))return false;
  el.classList.add('open');el.setAttribute('aria-expanded','true');el.dataset.srchOpen='1';
  return true;
}
function _snapshotOpenItemDetails(scope){
  const out={};
  if(!scope)return out;
  scope.querySelectorAll('.card[data-item-id] details.item-more').forEach(d=>{
    if(!d.open||d.dataset.srchOpen==='1')return;
    const k=d.closest('.card')?.dataset.itemId;
    if(k) out[k]='1';
  });
  return out;
}
function _openItemDetailsForSearch(el,qF){
  if(!el||!qF)return;
  const ns=Array.isArray(qF)?qF:[qF];
  const d=el.querySelector('details.item-more');
  if(!d)return;
  const h=el._itemHidden||(_fold(el.dataset.itemHidden||''));
  if(!h) return;
  el._itemHidden=h;
  const v=el._itemVisible||(_fold(el.dataset.itemVisible||''));
  if(v) el._itemVisible=v;
  if(_nHit(v,ns)) return;
  if(ns.some(x=>!v.includes(x)&&h.includes(x))&&!d.open){
    d.open=true;
    d.dataset.srchOpen='1';
  }
}

// Mehrseitige Sektionen (Quests, Skills, Checklisten, Secrets) haben Tabs mit je einem .pane. Treffer in einem
// verdeckten Pane zaehlt der Zaehler, das Bild zeigt nichts. Hat das aktive Pane keinen sichtbaren Treffer,
// springt die Suche auf den Tab des ersten Panes mit Treffer. Rueckgabe: Zusatztext fuer den Zaehler.
function _focusPaneForSearch(sec,total){
  if(!sec||!sec.querySelectorAll)return '';
  const panes=[...sec.querySelectorAll(':scope > .pane')];
  if(panes.length<2)return '';
  const hits=p=>[...p.querySelectorAll('[data-s]')].filter(e=>!e.classList.contains('hide')&&!e.closest('.hide'));
  // aktives Pane: nur was auch gerendert ist zaehlt (Treffer in zugeklapptem Kapitel/Karte sind unsichtbar)
  const shown=p=>hits(p).filter(e=>e.getClientRects().length>0);
  const act=panes.find(p=>p.classList.contains('active'));
  if(!(act&&shown(act).length)){
    const idx=panes.findIndex(p=>p!==act&&hits(p).length);
    const tabs=[...sec.querySelectorAll(':scope > .tabs > button')];
    // Klassen direkt umschalten statt tab.click(): secretsTab/clTab rendern Panes neu und wuerden den Filter verlieren
    if(idx>=0&&tabs.length===panes.length){
      panes.forEach((p,i)=>p.classList.toggle('active',i===idx));
      tabs.forEach((b,i)=>b.classList.toggle('active',i===idx));
    }
  }
  const here=panes.find(p=>p.classList.contains('active'));
  const n=here?shown(here).length:0;
  return n<total?' · '+n+' in diesem Tab':'';
}

// Rangfolge: Treffer, deren NAME die Anfrage enthaelt, vor reinen Volltext-Treffern (Brice/Andrew, deren Bio
// "Tranan" erwaehnt, standen vor Tranan selbst). In Raster-/Flex-Containern per CSS order, ohne DOM-Umbau;
// Tabellenzeilen behalten ihre Reihenfolge. Rueckgabe: Treffer, beste zuerst (DOM-Reihenfolge bleibt stabil).
function _hitScore(el,needles){
  const ne=el.querySelector('.ct, .sk-n, .pet-card-name, .fac-qh, td strong, .cd-fold-t'); /* .cd-fold-t: R2 Integration (Wunsch B5/B9) */
  if(!ne)return 0;
  const t=_fold(ne.textContent.replace(/\u25be/g,''));
  if(!_nHit(t,needles))return 0;
  const _g=needles.oder||needles.map(x=>[x]);return _g.length===1&&_g[0].some(x=>t===x||t.startsWith(x))?2:1;
}
function _rankHits(hits,needles){
  const grid=new Map();
  hits.forEach(el=>{el._hs=_hitScore(el,needles);});
  const ranked=hits.map((el,i)=>[el,i]).sort((a,b)=>b[0]._hs-a[0]._hs||a[1]-b[1]).map(x=>x[0]);
  ranked.forEach(el=>{
    if(!el._hs)return;
    const p=el.parentElement;
    let g=grid.get(p);
    if(g===undefined){g=/grid|flex/.test(getComputedStyle(p).display);grid.set(p,g);}
    if(g){el.style.order=String(-el._hs);el.dataset.srchOrd='1';}
  });
  return ranked;
}
function _resetHitOrder(){
  document.querySelectorAll('[data-srch-ord]').forEach(e=>{e.style.order='';delete e.dataset.srchOrd;});
}
// Liegt der beste Treffer ausserhalb des Sichtfensters (Nutzer stand weit unten in der Liste), nach oben holen.
function _scrollToHit(el){
  if(!el)return;
  const r=el.getBoundingClientRect();
  if(!r.height)return;
  if(r.top<70||r.top>window.innerHeight-90){ if(window.cdMotion)cdMotion.scrollTo(el,{immediate:true,offset:100}); else window.scrollTo({top:Math.max(0,window.scrollY+r.top-100)}); }
}

// Suchlaeufe in Reihenfolge: (1) Phrase wie getippt; nur bei 0 Treffern (2) ae/oe/ue als ä/ö/ü gelesen
// ("haendler", "ruestung" -> data-s traegt "händler"/"rüstung", gefaltet "handler"/"rustung") und
// (3) alle Woerter einzeln ("kailok hornsplitter" -> "Kailok the Hornsplitter"). Als Fallback, nie als
// Ersatz, damit "blue"/"queen" nicht zu "blu"/"qen" werden. Waffen/Ruestungen haben eine eigene Filterkette
// (renderWeapons/armorFilter, nur Phrase) und bleiben bei Lauf (1).
// Nadeln mit Gegenstücken aus deQ: n ist die flache Liste (Markierung), n.oder die Bedingung: jede Gruppe trifft mit mindestens einem Begriff. Bewusst EINE Spezifikation statt je Alternative einer: die Läufe brechen beim ersten Treffer ab, getrennte Läufe lieferten für englisch und deutsch verschiedene Mengen.
function _nGruppen(tk){const g=tk.map(t=>{const a=typeof deQ==='function'?deQ(t):[];return a.length>1?[t].concat(a.slice(1)):[t];});const n=[].concat.apply([],g);n.oder=g;return n;}
function _nHit(sf,n){const g=n.oder;if(!g){for(let i=0;i<n.length;i++)if(!sf.includes(n[i]))return false;return true;}for(let i=0;i<g.length;i++){let t=false;for(let k=0;k<g[i].length;k++)if(sf.includes(g[i][k])){t=true;break;}if(!t)return false;}return true;}
// Suchtext eines Knotens: gefaltet, dazu die deutschen Namen der darin erkannten englischen Namen (data-s bleibt, wie die Renderer es schreiben).
function _foldS(s){return _fold(typeof _deS==='function'?_deS(s):s);}
function _searchSpecs(qF,allowFb){
  const out=[{n:_nGruppen([qF]),note:''}];
  if(!allowFb)return out;
  const qB=qF.replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u');
  if(qB!==qF)out.push({n:_nGruppen([qB]),note:' · gelesen als ä/ö/ü'});
  const tk=qF.split(' ').filter(t=>t.length>1);
  if(tk.length>1)out.push({n:_nGruppen(tk),note:' · alle Wörter einzeln'});
  return out;
}
function _specHit(sf,n){return _nHit(sf,n);}

// Gruppenkoepfe tragen selbst kein data-s und blieben deshalb als leere Huelsen stehen
// ("House Roberts - 10 Quests" ohne eine einzige sichtbare Quest). Eine Gruppe wird
// ausgeblendet, sobald keines ihrer durchsuchbaren Kinder mehr sichtbar ist.
function _collapseEmptyGroups(scope,aktiv){
  // R2 Fundament: Faltkarte ohne eigenes data-s, die durchsuchbare Zeilen gruppiert, verschwindet wie eine Gruppe
  const GRP='.fac-fac, .fac-reg, .sq-lane, .ruin-region, .cd-fold:not([data-s])';
  const root=scope||document;
  root.querySelectorAll(GRP).forEach(g=>{
    if(!aktiv){g.classList.remove('hide');return;}
    const kinder=g.querySelectorAll('[data-s]');
    if(!kinder.length)return;
    let sichtbar=false;
    for(let i=0;i<kinder.length;i++){if(!kinder[i].classList.contains('hide')){sichtbar=true;break;}}
    g.classList.toggle('hide',!sichtbar);
  });
  // Gruppen ohne Huelle: Ueberschrift(en) und Koerper sind Geschwister (Skill-Trees: h3.sub-t + .sk-grid;
  // Bestiarium/NPCs: h3.sub-t + p.best-sub + .grid; Checklisten: .cl-group-hd/.ms-cat-hd + .cl-group-bar + .cl-group-body/.comm-grid).
  // Koerper und die direkt davor stehenden Kopfelemente werden gemeinsam ausgeblendet, sobald kein Kind mehr sichtbar ist.
  const KOPF='h3.sub-t, p.best-sub, .cl-group-hd, .ms-cat-hd, .cl-group-bar';
  root.querySelectorAll('.sk-grid, #npcs-root > .grid, #bestiary-root > .grid, .cl-group-body, .comm-grid').forEach(b=>{
    const kinder=b.querySelectorAll('[data-s]');
    let sichtbar=true;
    if(aktiv&&kinder.length){
      sichtbar=false;
      for(let i=0;i<kinder.length;i++){if(!kinder[i].classList.contains('hide')){sichtbar=true;break;}}
    }
    b.classList.toggle('hide',!sichtbar);
    for(let p=b.previousElementSibling;p&&p.matches(KOPF);p=p.previousElementSibling)p.classList.toggle('hide',!sichtbar);
  });
}

// renderCompendium & Co. bauen ihre Zeilen bei jedem Filterwechsel komplett neu auf --
// das ist die zweite Filter-Architektur des Projekts (Array filtern + neu rendern statt
// hide togglen). Eine laufende globale Suche waere danach wirkungslos, weil die frischen
// Zeilen kein hide tragen. Deshalb nach jedem Neuaufbau die aktive Suche erneut anwenden;
// so arbeiten die beiden Wege nicht mehr gegeneinander.
function reapplySearch(root,cntEl,gesamt){
  if(!root)return;
  const si=document.getElementById('si');
  const q=((si&&si.value)||'').trim();
  if(!q){if(cntEl)cntEl.textContent=gesamt+' Einträge';return;}
  const nq=_nGruppen([_fold(q)]);
  const qF=_fold(q);
  let n=0;
  root.querySelectorAll('[data-s]').forEach(el=>{
    const m=_specHit(el._sf||(el._sf=_foldS(el.dataset.s)),nq);
    el.classList.toggle('hide',!m);
    if(m){n++;if(typeof _cdFoldSearch==='function')_cdFoldSearch(el,nq);}
  });
  if(cntEl)cntEl.textContent=n+' von '+gesamt+' (Suche aktiv)';
}
// Fuer Listen, die sich nach einem Klick selbst neu aufbauen (Pets-Filter, Checklisten-Haken, Kapitel "abgeschlossen"):
// Die frischen Knoten tragen weder data-s noch hide noch Highlight, eine laufende Suche waere dort sonst weg.
// Gleiche Trefferlogik wie _doSearchImpl (Phrase, dann ae/oe/ue, dann Einzelwoerter), aber ohne Zaehler, Scroll und Empty-State.
function _reapplyActiveSearch(root){
  if(!root)return;
  const si=document.getElementById('si');
  const q=((si&&si.value)||'').trim();
  if(!q)return;
  autoSearchTags(root);
  const qF=_fold(q)||q.toLowerCase();
  const specs=_searchSpecs(qF,true);
  let sp=specs[0],hits=[];
  for(let k=0;k<specs.length;k++){
    sp=specs[k];hits=[];
    root.querySelectorAll('[data-s]').forEach(el=>{
      const m=_specHit(el._sf||(el._sf=_foldS(el.dataset.s)),sp.n)&&el.dataset.filtered!=='1';
      el.classList.toggle('hide',!m);
      if(m)hits.push(el);
    });
    if(hits.length)break;
  }
  hits.forEach(el=>_openForSearch(el,sp.n));
  hits.slice(0,80).forEach(el=>highlightInElement(el,q,sp.n));
  _collapseEmptyGroups(root.closest&&root.closest('.sec')||root,true);
}
function _doSearchImpl(q){
  q=q.trim();
  // Globalen Suchindex bauen, BEVOR die geoeffnete Seite fuer die Suche neu gerendert wird.
  // Sonst wuerde der Index den Suchzustand der gerade aktiven Seite mit aufnehmen.
  if(q&&typeof _sresEnsure==='function'){try{_sresEnsure();}catch(e){}}
  {const qs=document.getElementById('sec-quests');if(qs)qs.classList.toggle('q5-srch',!!q);} /* R2 Abnahme: ersetzt html:has(#si:not(:placeholder-shown)) */
  // Autofill-Schutz: Chrome schreibt trotz autocomplete="off" gelegentlich die gespeicherte
  // Login-Mail ins Suchfeld. Sieht der Wert wie eine E-Mail aus UND ist das Feld nicht fokussiert
  // (stammt also nicht von echter Nutzereingabe) ODER hat der Browser ihn als Autofill markiert,
  // verwerfen wir ihn — kein Fehltreffer, keine Mail im URL-Hash. Bewusst getippte E-Mails
  // (fokussiert und NICHT autofilled) bleiben erlaubt.
  const _MAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const _si=document.getElementById('si');
  // matches(':-webkit-autofill') kann in Engines ohne diese Pseudoklasse werfen -> gekapselt
  const _isAutofill=el=>{try{return el.matches(':-webkit-autofill');}catch(_){return false;}};
  if(_si&&_MAIL_RE.test(q)&&(document.activeElement!==_si||_isAutofill(_si))){
    _si.value='';
    if(typeof _writeUrlState==='function')_writeUrlState();
    if(typeof _hideSearchResults==='function')_hideSearchResults();
    return;
  }
  // Navigations-Umbau 10/2026 (A4): Sprungtreffer zu Seiten/Kategorien, additiv vor den normalen Treffern
  if(typeof renderNavJump==='function'){try{renderNavJump(q);}catch(e){}}
  const qLow=q.toLowerCase();
  const qF=_fold(q)||qLow;
  const cnt=document.getElementById('scnt');
  // Clear highlights only on elements that actually had them
  document.querySelectorAll('[data-s]').forEach(el=>clearHighlight(el));
  _closeSearchOpened();
  _resetHitOrder();
  // URL-State sync
  if(typeof _writeUrlState==='function')_writeUrlState();
  // Track recent: wenn Suche genau einen Item-Namen matcht
  if(q.length>=3&&typeof trackRecent==='function'){
    const sec=localStorage.getItem('cd_sec')||'';
    let kind=null;
    if(sec==='bosses'&&BOSSES.find(b=>b.name===q))kind='boss';
    else if(sec==='skills'&&_buildXrefMap().skills[q])kind='skill';
    else if(sec==='weapons'&&WEAPONS.find(w=>w.name===q))kind='weapon';
    else if(sec==='mounts'&&typeof MOUNTS!=='undefined'&&MOUNTS.find(m=>m.name===q))kind='mount';
    if(kind)trackRecent({kind,name:q,sec});
  }
  if(!q){
    cnt.textContent='';
    if(typeof _hideSearchResults==='function')_hideSearchResults();
    document.querySelectorAll('.sk-hit-chips').forEach(e=>e.remove());
    document.querySelectorAll('.hide').forEach(el=>{if(el.dataset.filtered!=='1')el.classList.remove('hide');});
    _collapseEmptyGroups(document,false);
    document.querySelectorAll('.empty-state-injected').forEach(el=>el.remove());
    if(document.getElementById('sec-weapons')&&document.getElementById('sec-weapons').classList.contains('active')&&typeof renderWeapons==='function')renderWeapons();
    if(typeof armorFilter==='function')armorFilter();
    return;
  }
  // Only operate within the active section — drastically reduces work
  const activeSec=document.querySelector('.sec.active');
  const scope=activeSec||document;
  // Waffenliste ist seitenweise gerendert (40 pro Seite, off-page = data-filtered="1"); mit aktiver
  // Suche rendert renderWeapons() ALLE Treffer (liest #si). Ohne das sucht die Suche nur Seite 1.
  if(activeSec&&activeSec.id==='sec-weapons'&&typeof renderWeapons==='function')renderWeapons();
  autoSearchTags(scope);
  let total=0,openedCards=0,hits=[];
  const specs=_searchSpecs(qF,!(activeSec&&/^sec-(weapons|armor)$/.test(activeSec.id)));
  let sp=specs[0];
  for(let k=0;k<specs.length;k++){
    sp=specs[k];total=0;hits=[];
    scope.querySelectorAll('[data-s]').forEach(el=>{
      // Von einem Sektionsfilter ausgeschlossene Karten bleiben ausgeschlossen —
      // sonst holt ein Texttreffer sie zurueck und haebelt den Filter aus.
      const m=_specHit(el._sf||(el._sf=_foldS(el.dataset.s)),sp.n)&&el.dataset.filtered!=='1';
      el.classList.toggle('hide',!m);
      if(m){total++;hits.push(el);}
    });
    if(total)break;
  }
  // Namens-Treffer zuerst: gehen sie nicht in den ersten 80 (Highlight-Grenze) unter
  const ranked=_rankHits(hits,sp.n);
  ranked.forEach(el=>{
    _openForSearch(el,sp.n);
    _openItemDetailsForSearch(el,sp.n);
    if(openedCards<12&&_openCardForSearch(el,sp.n))openedCards++;
  });
  const matchedForHL=ranked.slice(0,80);
  // Hide elements outside active section (only if any non-active section element has data-s)
  // — they remain in DOM but won't render due to .sec not having active
  // Highlight only top 80 matches (perceptual highlight, full-list-highlight would freeze on big lists)
  matchedForHL.forEach(el=>highlightInElement(el,q,sp.n));
  _collapseEmptyGroups(scope,true);
  // Skills-Sektion: Treffer in einem nicht sichtbaren Tab (Kliff/Damiane/Oongka/Watch & Learn/Freischalt-Details) wären unsichtbar —
  // dann auf den ersten Tab mit Treffer umschalten; genau ein Skillname gesucht: Tab des ersten Trägers (Kliff vor Damiane vor Oongka).
  function _skillsRevealPane(sec,q){
    if(!sec||sec.id!=='sec-skills'||typeof skTab!=='function')return;
    const has=p=>!!p&&[...p.querySelectorAll('[data-s]')].some(el=>!el.classList.contains('hide'));
    const vs=_buildXrefMap().skillVariants[q];
    const want=vs&&vs[0]?document.getElementById('skp-'+vs[0].ch.toLowerCase()):null;
    if(has(want)){skTab(want.id.slice(4));return;}
    if(has(sec.querySelector('.pane.active')))return;
    const p=[...sec.querySelectorAll('.pane')].find(has);
    if(p&&p.id.indexOf('skp-')===0)skTab(p.id.slice(4));
  }
  _skillsRevealPane(activeSec,q);
  _skillsHitChips(activeSec);
  const paneNote=_focusPaneForSearch(activeSec,total);
  cnt.textContent=total+' Treffer'+(total>matchedForHL.length?' (Highlight nur erste 80)':'')+(total?sp.note:'')+paneNote;
  // Treffer aller Seiten unter dem Suchfeld (Seitenleiste). Der Zaehler nennt zusaetzlich
  // die Gesamtzahl, wenn auf anderen Seiten mehr Treffer liegen.
  let _gTot=0;
  try{if(typeof _renderSearchResults==='function')_gTot=_renderSearchResults(q);}catch(e){}
  if(_gTot>total){
    if(total===0)cnt.textContent='0 auf dieser Seite · '+_gTot+' auf anderen Seiten';
    else cnt.textContent+=' · '+_gTot+' im Wiki';
  }
  {const _wp=document.getElementById('weapon-pager');const _sw=document.getElementById('sec-weapons');if(_wp&&_sw&&_sw.classList.contains('active'))_wp.innerHTML='';}
  if(typeof armorFilter==='function')armorFilter();
  if(total)_scrollToHit(ranked.find(el=>!el.classList.contains('hide')));
  // Empty-State — mit sektionsuebergreifendem Fallback ("Alles durchsuchen" einloesen)
  document.querySelectorAll('.empty-state-injected').forEach(el=>el.remove());
  if(total===0&&activeSec){
    const other=_searchOtherSections(qLow,activeSec);
    const chips=other.map(o=>`<button class="empty-state-action" style="margin:3px 4px" onclick="_searchJump('${o.key}')">${o.label} (${o.count})</button>`).join('');
    const es=document.createElement('div');
    es.className='empty-state empty-state-injected';
    es.innerHTML=`
      <span class="empty-state-icon">🔍</span>
      <div class="empty-state-title">Keine Treffer für "${q.replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]))}" auf dieser Seite</div>
      ${other.length
        ?`<div class="empty-state-desc">Aber auf anderen Seiten gefunden — direkt hinspringen (oder links in der Seitenleiste):</div><div style="display:flex;flex-wrap:wrap;justify-content:center;gap:2px;max-width:560px;margin:0 auto">${chips}</div>`
        :`<div class="empty-state-desc">Auch auf den anderen Seiten nichts gefunden. Versuch's mit anderen Begriffen — z.B. Boss-Namen, Region oder Skill.</div>`}
      <button class="empty-state-action" style="margin-top:10px;opacity:.75" onclick="document.getElementById('si').value='';doSearch('');document.getElementById('si').focus()">Suche zurücksetzen</button>
    `;
    // Übersichtsseite (Navigations-Umbau 10/2026): Hinweis oben statt unter 34 Kacheln, sonst sieht ihn niemand
    if(activeSec.id==='sec-start'&&activeSec.children[1])activeSec.insertBefore(es,activeSec.children[1]);
    else activeSec.appendChild(es);
  }
}
// Skills-Sektion: Hat ein Suchbegriff Treffer in mehreren Panes (gleichnamige Skills bei Kliff/Damiane/Oongka, Watch & Learn, Freischaltungen),
// zeigt eine Chip-Zeile unter den Tabs die Trefferzahl je Pane ("Damiane (3)"); ein Klick wechselt den Tab, ohne die Suche zu loeschen.
function _skillsHitChips(sec){
  document.querySelectorAll('.sk-hit-chips').forEach(e=>e.remove());
  if(!sec||sec.id!=='sec-skills')return;
  const L={kliff:'Kliff',damiane:'Damiane',oongka:'Oongka',watch:'Watch & Learn',unlock:'Freischaltungen'};
  const cnt=Object.keys(L).map(k=>{
    const p=document.getElementById('skp-'+k);
    return [k,p?[...p.querySelectorAll('[data-s]')].filter(e=>!e.classList.contains('hide')&&!e.closest('.hide')).length:0];
  }).filter(x=>x[1]>0);
  if(cnt.length<2)return;
  const act=sec.querySelector('.pane.active');
  const el=document.createElement('div');
  el.className='sk-hit-chips';
  el.innerHTML='<span>Treffer in:</span>'+cnt.map(([k,n])=>`<button type="button" class="pet-filter-btn${act&&act.id==='skp-'+k?' active':''}" onclick="skTab('${k}');_skillsHitChips(document.getElementById('sec-skills'))">${L[k]} (${n})</button>`).join('');
  const tabs=sec.querySelector(':scope > .tabs');
  if(tabs)tabs.insertAdjacentElement('afterend',el);
}
// Zaehlt Treffer in allen nicht-aktiven Sektionen (Top 8, absteigend)
function _searchOtherSections(qLow,activeSec){
  // Lazy-Rendering: [data-s]-Attribute existieren erst nach dem Rendern einer Sektion
  if(typeof ensureAllRendered==='function')ensureAllRendered();
  const qF=_fold(qLow)||qLow;
  const specs=_searchSpecs(qF,true);
  let out=[];
  for(let k=0;k<specs.length&&!out.length;k++){
  const sp=specs[k];
  document.querySelectorAll('.sec').forEach(sec=>{
    if(sec===activeSec)return;
    if(k>0&&/^sec-(weapons|armor)$/.test(sec.id))return;
    autoSearchTags(sec);
    let count=0;
    // Sektionsfilter-Ausschluss (data-filtered="1") zaehlt nicht mit, sonst springt der Chip auf eine Sektion mit weniger Treffern.
    // Ausnahme Waffen: dort markiert data-filtered die Seitenaufteilung (40 pro Seite), beim Sprung rendert renderWeapons() alle Treffer.
    const _paged=sec.id==='sec-weapons';
    sec.querySelectorAll('[data-s]').forEach(el=>{if((_paged||el.dataset.filtered!=='1')&&_specHit(el._sf||(el._sf=_foldS(el.dataset.s)),sp.n))count++;});
    if(!count)return;
    const key=sec.id.replace(/^sec-/,'');
    // Registratur: Konsole zeigt nur 5-9 Blaetter -> nav-Item existiert evtl. nicht im DOM.
    // Blatt-Namen daher aus SECTIONS lesen (Fallback: gerendertes Item, dann key).
    let label=key;
    if(typeof SECTION_BY_ID!=='undefined'&&SECTION_BY_ID[key]){label=SECTION_BY_ID[key].name;}
    else{const nav=document.querySelector('[data-sec="'+key+'"] .lname, [data-sec="'+key+'"] .nlabel, [data-sec="'+key+'"]');if(nav)label=nav.textContent.trim();}
    // Gleiche Seitennamen (DLC-Unterseiten) unterscheidbar machen
    if(typeof SECTION_BY_ID!=='undefined'&&typeof _sresSecLabel==='function')label=_sresSecLabel(key);
    out.push({key,label,count});
  });
  }
  out.sort((a,b)=>b.count-a.count);
  return out.slice(0,8);
}
function _searchJump(secId){
  showSec(secId,{keepSearch:true});
  const si=document.getElementById('si');
  if(si)_doSearchImpl(si.value);
}

/* ===== GLOBALE SUCHERGEBNISSE (Seitenleiste) =====
   Die Suche filtert weiterhin die geoeffnete Seite und markiert die Treffer. Zusaetzlich
   steht unter dem Suchfeld eine Trefferliste ALLER Seiten (gruppiert nach Seite): Das war
   die Luecke — bisher erschienen Treffer anderer Seiten nur als Chips, wenn die geoeffnete
   Seite null Treffer hatte. Ein Klick auf einen Treffer oeffnet die Seite, setzt die Suche
   dort, klappt den Eintrag auf, scrollt hin und hebt ihn kurz hervor.
   Der Index entsteht einmalig aus allen [data-s]-Knoten (ensureAllRendered + autoSearchTags),
   damit auch noch nie geoeffnete Seiten durchsucht werden. */
let _SRES=null;            // {list:[{sec,label,lf,ds,sf,itemId}],built}
let _SRES_SHOWN=[];        // zuletzt gerenderte Treffer; data-i der Zeile = Index hier
let _SRES_ACTIVE=null;     // {sec,label} des zuletzt geoeffneten Treffers

/* Reihenfolge der Namensquellen: erst echte Eintragsnamen, dann Überschriften.
   Bewusst als Liste abgearbeitet (nicht als ein querySelector): sonst gewinnt das
   im DOM zuerst stehende Element, z. B. ein <strong> im Fließtext vor dem Kartentitel. */
const _SRES_TITLE_SELS=['.ct','td strong','.sk-n','.pet-card-name','.fac-qh','.cd-fold-t','h2','h3','h4','.lc-n','strong','b'];
function _sresSecInfo(secId){
  const s=(typeof SECTION_BY_ID!=='undefined'&&SECTION_BY_ID)?SECTION_BY_ID[secId]:null;
  if(!s)return{name:secId,glyph:'▸',res:''};
  return{name:s.name,glyph:s.glyph||'▸',res:s.res||''};
}
/* Gleiche Seitennamen („Charting the Unknown“ gibt es vier Mal) mit Ressort unterscheiden. */
function _sresSecLabel(secId){
  const info=_sresSecInfo(secId);
  if(typeof SECTIONS==='undefined'||!Array.isArray(SECTIONS))return info.name;
  let dup=false;
  for(let i=0;i<SECTIONS.length;i++){if(SECTIONS[i].id!==secId&&SECTIONS[i].name===info.name){dup=true;break;}}
  if(!dup)return info.name;
  const r=(typeof RESSORT_BY_ID!=='undefined'&&RESSORT_BY_ID)?RESSORT_BY_ID[info.res]:null;
  return info.name+(r?' · '+r.label:' · '+secId);
}
/* Anzeigename eines Eintrags: data-item-id (deutsch ueber deN), sonst erste Ueberschrift im
   Knoten, sonst zusammengezogener Text. Nur Knoten mit Anzeigename werden gelistet. */
function _sresNameLike(id){return !!id&&(/\s/.test(id)||/[A-ZÄÖÜ]/.test(id));}
function _sresText(el,max){
  let out='',n;
  try{
    const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode(node){
      const p=node.parentNode;
      if(!p||p.closest('script,style'))return NodeFilter.FILTER_REJECT;
      return (node.nodeValue||'').trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
    }});
    while((n=w.nextNode())&&out.length<max)out+=n.nodeValue.replace(/\s+/g,' ')+' ';
  }catch(e){}
  out=out.replace(/\s+/g,' ').trim();
  if(out.length>max)out=out.slice(0,max).replace(/\s+\S*$/,'')+' …';
  return out;
}
function _sresLabel(el){
  let id=el.dataset.itemId||'';
  if(_sresNameLike(id)){
    if(typeof deN==='function')id=deN(id);
    id=String(id||'').replace(/\s+/g,' ').trim();
    if(id)return id.slice(0,110);
  }
  for(let i=0;i<_SRES_TITLE_SELS.length;i++){
    const t=el.querySelector(_SRES_TITLE_SELS[i]);
    if(!t)continue;
    const x=(t.textContent||'').replace(/\s+/g,' ').trim();
    if(x)return x.slice(0,110);
  }
  return _sresText(el,70);
}
function _sresBuild(){
  // Ohne die spaeteren Datendateien gaebe es nur einen halben Index — dann lieber spaeter neu versuchen.
  if(typeof ensureAllRendered!=='function'||typeof autoSearchTags!=='function')return null;
  /* Mehrere Bereiche lesen beim Rendern das Suchfeld (Checklisten zeigen dann Treffer statt der Liste). Steht dort schon
     Text (Querverweis mit Suche, sehr schnelles Tippen), käme ein anderer Index heraus als bei leerem Feld und bliebe bis
     zum Neuladen. Deshalb während des Aufbaus leeren und danach samt Schreibmarke zurücksetzen. */
  const si=document.getElementById('si'),alt=si?si.value:'';
  let von=null,bis=null;
  if(alt){try{von=si.selectionStart;bis=si.selectionEnd;}catch(e){}si.value='';}
  try{
    ensureAllRendered();
    autoSearchTags(document);
  }finally{
    if(alt){si.value=alt;if(von!=null)try{si.setSelectionRange(von,bis);}catch(e){}}
  }
  const list=[],seen=new Set();
  document.querySelectorAll('.sec').forEach(sec=>{
    const secId=sec.id.replace(/^sec-/,'');
    sec.querySelectorAll('[data-s]').forEach(el=>{
      const ds=el.dataset.s||'';
      if(!ds)return;
      const label=_sresLabel(el);
      if(!label)return;
      const lf=_fold(label);
      if(!lf)return;
      const key=secId+'|'+lf;
      if(seen.has(key))return;
      seen.add(key);
      let sf=el._sf;
      if(!sf){try{sf=_foldS(ds);}catch(e){sf=_fold(ds);}}
      /* Englischer Name eines deutschen Anzeigenamens: damit findet „Tigerfang“ auch
         „Tigerzahn-Ring“ als Namens-, nicht nur als Volltexttreffer. */
      let lfe='';
      try{if(typeof deE==='function')lfe=_fold(deE(label));}catch(e){}
      list.push({sec:secId,label,lf,lfe,ds,sf,itemId:_sresNameLike(el.dataset.itemId||'')?el.dataset.itemId:''});
    });
  });
  _SRES={list,built:Date.now()};
  return _SRES;
}
function _sresEnsure(){
  if(_SRES)return _SRES;
  let idx=null;
  try{idx=_sresBuild();}catch(e){idx=null;}
  // Noch nicht bereit (App startet gerade): nicht als leeren Index zwischenspeichern.
  return idx||{list:[],built:0};
}
function _sresWordStart(s,t){
  let i=s.indexOf(t);
  while(i>=0){if(i===0||!/[a-z0-9]/.test(s.charAt(i-1)))return true;i=s.indexOf(t,i+1);}
  return false;
}
function _sresScore(e,needles){
  const groups=(needles&&needles.oder)?needles.oder:[needles];
  let total=0,label=0;
  for(let g=0;g<groups.length;g++){
    let best=0;
    for(let k=0;k<groups[g].length;k++){
      const t=groups[g][k];
      if(!t)continue;
      [e.lf,e.lfe].forEach(s=>{
        if(!s)return;
        if(s===t)best=Math.max(best,6);
        else if(s.startsWith(t))best=Math.max(best,5);
        else if(_sresWordStart(s,t))best=Math.max(best,4);
        else if(s.includes(t))best=Math.max(best,3);
      });
    }
    total+=best;label+=best;
  }
  return{total,label};
}
function _sresFind(q){
  const idx=_sresEnsure();
  if(!idx||!idx.list.length)return null;
  const qF=_fold(q);
  if(!qF)return null;
  let specs;
  try{specs=_searchSpecs(qF,true);}catch(e){specs=[{n:_nGruppen([qF]),note:''}];}
  const activeEl=document.querySelector('.sec.active');
  const activeSec=activeEl?activeEl.id:'';
  for(let s=0;s<specs.length;s++){
    const sp=specs[s],hits=[];
    for(let i=0;i<idx.list.length;i++){
      const e=idx.list[i];
      let ok=false;
      try{ok=_nHit(e.sf,sp.n);}catch(err){ok=e.sf.indexOf(qF)>=0;}
      if(!ok)continue;
      const sc=_sresScore(e,sp.n);
      hits.push({e,score:sc.total+(activeSec==='sec-'+e.sec?0.5:0),labelScore:sc.label});
    }
    if(!hits.length)continue;
    hits.sort((a,b)=>b.score-a.score||(a.e.label<b.e.label?-1:a.e.label>b.e.label?1:0));
    return{hits,spec:sp,activeSec,qF};
  }
  return{hits:[],spec:specs[0],activeSec,qF};
}
function _sresGroups(hits,activeSec){
  const map=new Map(),order=[];
  hits.forEach(h=>{
    const k=h.e.sec;
    let g=map.get(k);
    if(!g){g={sec:k,best:-1,count:0,items:[]};map.set(k,g);order.push(g);}
    g.count++;
    if(h.score>g.best)g.best=h.score;
    if(g.items.length<7)g.items.push(h);
  });
  order.sort((a,b)=>{
    const act=String(activeSec||'').replace(/^sec-/,'');
    const ac=(a.sec===act)?1:0;
    const bc=(b.sec===act)?1:0;
    return bc-ac||b.best-a.best||b.count-a.count||String(a.sec).localeCompare(String(b.sec));
  });
  return order;
}
function _sresMark(text,q){
  const vars=[q];
  try{if(typeof deQ==='function')deQ(q).forEach(x=>{if(x.length>=2)vars.push(x);});}catch(e){}
  const uniq=[];
  const seen=new Set();
  vars.forEach(v=>{v=String(v||'').trim();if(v.length>=2&&!seen.has(v.toLowerCase())){seen.add(v.toLowerCase());uniq.push(v);}});
  if(!uniq.length)return escHtml(text);
  uniq.sort((a,b)=>b.length-a.length);
  let re;
  try{re=new RegExp('('+uniq.map(v=>v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','gi');}catch(e){return escHtml(text);}
  let out='',last=0,m;
  while((m=re.exec(text))){
    if(m[0]===''){re.lastIndex++;continue;}
    out+=escHtml(text.slice(last,m.index))+'<mark class="hl">'+escHtml(m[0])+'</mark>';
    last=m.index+m[0].length;
  }
  return out+escHtml(text.slice(last));
}
/* Textausschnitt fuer reine Volltexttreffer (Name enthält die Anfrage nicht). */
function _sresSnippet(e,needles){
  const ds=e.ds||'';
  if(!ds)return '';
  const groups=(needles&&needles.oder)?needles.oder:[needles||[]];
  const fds=_fold(ds);
  let pos=-1,len=0;
  for(let g=0;g<groups.length;g++){
    for(let k=0;k<groups[g].length;k++){
      const t=groups[g][k];
      if(!t)continue;
      const i=fds.indexOf(t);
      if(i>=0&&(pos<0||i<pos)){pos=i;len=t.length;}
    }
  }
  if(pos<0)return '';
  const start=Math.max(0,Math.min(pos-38,ds.length-1));
  const end=Math.min(ds.length,pos+len+60);
  return ((start>0?'… ':'')+ds.slice(start,end)+(end<ds.length?' …':''))
    .replace(/\s+/g,' ')
    .replace(/(^|\s)([a-zäöüß0-9][a-zäöüß0-9'-]*)(?:\s+\2(?=\s|$))+/g,'$1$2')
    .trim();
}
function _hideSearchResults(){
  const box=document.getElementById('sres');
  const sb=document.getElementById('sidebar');
  if(box)box.innerHTML='';
  if(sb)sb.classList.remove('searching');
  _SRES_SHOWN=[];
}
/* Rendert die Trefferliste; Rueckgabe: Gesamtzahl der Treffer ueber alle Seiten. */
function _renderSearchResults(q){
  const box=document.getElementById('sres');
  const sb=document.getElementById('sidebar');
  if(!box||!sb)return 0;
  const query=String(q||'').trim();
  if(query.length<2){_hideSearchResults();return 0;}
  const res=_sresFind(query);
  if(!res){_hideSearchResults();return 0;}
  const hits=res.hits,total=hits.length;
  if(!total){
    _SRES_SHOWN=[];
    sb.classList.add('searching');
    box.innerHTML='<div class="sres-hd"><span class="sres-hd-l">Treffer</span><span class="sres-hd-n">0</span></div>'
      +'<div class="sres-empty">Keine Treffer für <b>„'+escHtml(query)+'“</b> auf allen Seiten.<br>'
      +'Deutsch und englisch funktionieren beide, zum Beispiel „Umbra“ oder „Antumbra“.</div>';
    return 0;
  }
  const groups=_sresGroups(hits,res.activeSec);
  const shown=[];
  let html='<div class="sres-hd"><span class="sres-hd-l">Treffer</span><span class="sres-hd-n">'
    +total+' auf '+groups.length+(groups.length===1?' Seite':' Seiten')+'</span></div>';
  groups.slice(0,8).forEach(g=>{
    const info=_sresSecInfo(g.sec);
    html+='<div class="sres-grp"><button type="button" class="sres-gh" data-sec="'+_navEsc(g.sec)+'" title="Alle Treffer auf dieser Seite anzeigen">'
      +'<span class="sres-gg" aria-hidden="true">'+escHtml(info.glyph)+'</span>'
      +'<span class="sres-gn">'+escHtml(_sresSecLabel(g.sec))+'</span>'
      +'<span class="sres-gc">'+g.count+'</span></button>';
    g.items.slice(0,5).forEach(h=>{
      const i=shown.length;
      shown.push(h.e);
      const cur=_SRES_ACTIVE&&_SRES_ACTIVE.sec===h.e.sec&&_SRES_ACTIVE.label===h.e.label;
      const snippet=h.labelScore?'' :_sresSnippet(h.e,res.spec&&res.spec.n);
      /* Englischer Name als zweite Zeile, wenn der Anzeigename die Anfrage nicht selbst enthaelt
         (Suche „Tigerfang“ -> Zeile „Tigerzahn-Ring“ mit „Tigerfang Ring“ darunter). */
      const en=_sresEnName(h.e,res.spec&&res.spec.n,query);
      html+='<button type="button" class="sres-hit" data-i="'+i+'"'+(cur?' aria-current="true"':'')+'>'
        +'<span class="sres-t">'+_sresMark(h.e.label,query)+'</span>'
        +(en?'<span class="sres-x">'+_sresMark(en,query)+'</span>':'')
        +(snippet?'<span class="sres-s">'+_sresMark(snippet,query)+'</span>':'')
        +'</button>';
    });
    if(g.count>5)html+='<button type="button" class="sres-hit sres-more" data-sec="'+_navEsc(g.sec)+'">Alle '+g.count+' Treffer auf dieser Seite →</button>';
    html+='</div>';
  });
  if(groups.length>8){
    html+='<div class="sres-empty sres-empty--more">Weitere '+(groups.length-8)+' Seiten mit Treffern — '
      +'oben in der Liste eine Seite wählen oder den Suchbegriff eingrenzen.</div>';
  }
  box.innerHTML=html;
  _SRES_SHOWN=shown;
  sb.classList.add('searching');
  return total;
}
/* Treffer oeffnen: Seite wechseln, Suche dort anwenden, Ziel hervorheben. */
function _sresFindEl(sec,e){
  const all=sec.querySelectorAll('[data-s]');
  if(e.itemId){for(let i=0;i<all.length;i++)if(all[i].dataset.itemId===e.itemId)return all[i];}
  for(let i=0;i<all.length;i++)if(all[i].dataset.s===e.ds)return all[i];
  return null;
}
function _sresReveal(e,q){
  const sec=document.getElementById('sec-'+e.sec);
  if(!sec)return;
  const el=_sresFindEl(sec,e);
  if(!el)return;
  /* Treffer in einem verdeckten Reiter einer mehrseitigen Seite: Reiter umschalten. */
  const pane=el.closest('.pane');
  if(pane&&!pane.classList.contains('active')){
    const panes=[...sec.querySelectorAll(':scope > .pane')];
    const tabs=[...sec.querySelectorAll(':scope > .tabs > button')];
    const idx=panes.indexOf(pane);
    if(idx>=0&&tabs.length===panes.length){
      panes.forEach((p,i)=>p.classList.toggle('active',i===idx));
      tabs.forEach((b,i)=>b.classList.toggle('active',i===idx));
      try{if(typeof _collapseEmptyGroups==='function')_collapseEmptyGroups(sec,true);}catch(err){}
    }
  }
  let nq=[_fold(q)];
  try{nq=_nGruppen(nq);}catch(err){}
  /* Ist der Treffer selbst eine Faltkarte, klappt der Sprung sie auf (ihr Inhalt ist sonst zu). */
  if(el.tagName==='DETAILS'&&!el.open){el.open=true;el.dataset.srchOpen='1';}
  try{if(typeof _openForSearch==='function')_openForSearch(el,nq);}catch(err){}
  try{if(typeof _openItemDetailsForSearch==='function')_openItemDetailsForSearch(el,_fold(q));}catch(err){}
  try{if(typeof _openCardForSearch==='function')_openCardForSearch(el,_fold(q));}catch(err){}
  /* Steht der Suchtext nicht im Titel des Treffers, aber im Titel eines eingebetteten Aufklappers (z. B. Themen im DLC-Bereich):
     diesen öffnen und dorthin springen statt an den Anfang der umgebenden Karte. */
  let ziel=el;
  const fw=_fold(q).split(' ').filter(Boolean),hat=t=>{t=_fold(t||'');return fw.every(w=>t.includes(w));};
  if(fw.join('').length>2&&!hat(e.label))for(const d of el.querySelectorAll('details')){
    const s=d.querySelector(':scope > summary');
    if(s&&hat(s.textContent)){d.open=true;ziel=d;break;}
  }
  const flash=()=>{
    if(!ziel.isConnected)return;
    if(window.cdMotion&&typeof cdMotion.scrollTo==='function'){
      try{cdMotion.scrollTo(ziel,{immediate:true,offset:110});return;}catch(err){}
    }
    const r=ziel.getBoundingClientRect();
    const top=Math.max(0,window.scrollY+r.top-110);
    try{window.scrollTo({top,behavior:'smooth'});}catch(err){window.scrollTo(0,top);}
  };
  /* content-visibility legt Höhen erst beim Scrollen fest, das Ziel rutscht danach oft noch weg: dreimal nachsehen.
     Scrollt, tippt oder klickt der Besucher inzwischen selbst, bleibt die Seite stehen. */
  let selbst=false;const halt=()=>{selbst=true;},ARTEN=['wheel','touchstart','keydown','mousedown'];
  setTimeout(()=>{flash();ARTEN.forEach(a=>window.addEventListener(a,halt,{passive:true}));},60);
  [300,650,1100].forEach(ms=>setTimeout(()=>{if(!selbst&&ziel.isConnected&&Math.abs(ziel.getBoundingClientRect().top-110)>30)flash();},ms));
  setTimeout(()=>ARTEN.forEach(a=>window.removeEventListener(a,halt)),1200);
  try{ziel.setAttribute('tabindex','-1');ziel.focus({preventScroll:true});}catch(err){}
  ziel.classList.remove('sres-flash');
  void ziel.offsetWidth;
  ziel.classList.add('sres-flash');
  clearTimeout(ziel._sresFlashT);
  ziel._sresFlashT=setTimeout(()=>{ziel.classList.remove('sres-flash');},1900);
}
function _sresRefreshActive(){
  const box=document.getElementById('sres');
  if(!box)return;
  box.querySelectorAll('.sres-hit[aria-current]').forEach(b=>b.removeAttribute('aria-current'));
  if(!_SRES_ACTIVE)return;
  box.querySelectorAll('.sres-hit[data-i]').forEach(b=>{
    const e=_SRES_SHOWN[+b.dataset.i];
    if(e&&e.sec===_SRES_ACTIVE.sec&&e.label===_SRES_ACTIVE.label)b.setAttribute('aria-current','true');
  });
}
function _sresPick(e){
  if(!e)return;
  const si=document.getElementById('si');
  const q=((si&&si.value)||'').trim();
  if(!q)return;
  _SRES_ACTIVE={sec:e.sec,label:e.label};
  const activeEl=document.querySelector('.sec.active');
  if(!activeEl||activeEl.id!=='sec-'+e.sec){
    try{showSec(e.sec,{keepSearch:true});}catch(err){}
    if(si)si.value=q;
    try{if(typeof _doSearchImpl==='function')_doSearchImpl(q);}catch(err){}
  }else if(si&&si.value!==q){
    si.value=q;
    try{if(typeof _doSearchImpl==='function')_doSearchImpl(q);}catch(err){}
  }
  _sresReveal(e,q);
  _sresRefreshActive();
  // Mobil das Sheet schliessen, damit der angesprungene Eintrag sichtbar wird —
  // auch wenn der Treffer auf der bereits geoeffneten Seite liegt (dann laeuft kein showSec).
  try{if(typeof _isMobile==='function'&&_isMobile()&&typeof closeSheet==='function')closeSheet();}catch(err){}
}
function _sresJump(secId){
  if(!secId)return;
  _SRES_ACTIVE=null;
  try{_searchJump(secId);}catch(err){}
}
/* Treffer, dessen Anzeigename die Anfrage nicht enthaelt, aber der englische Spielname:
   den englischen Namen als zweite Zeile zeigen (z. B. Suche „Tigerfang“ -> „Tigerzahn-Ring“). */
function _sresEnName(e,needles,query){
  const id=e.itemId;
  if(!id)return '';
  const fid=_fold(id);
  if(!fid||fid===e.lf)return '';
  let hit=false;
  try{hit=_nHit(fid,needles);}catch(err){hit=fid.indexOf(_fold(query))>=0;}
  if(!hit)return '';
  let lab=false;
  try{lab=_nHit(e.lf,needles);}catch(err){lab=e.lf.indexOf(_fold(query))>=0;}
  return lab?'':id;
}
function _sresClick(ev){
  const box=document.getElementById('sres');
  if(!box||!box.contains(ev.target))return;
  const hit=ev.target.closest('.sres-hit');
  if(hit&&hit.dataset.i!=null&&hit.dataset.i!==''){
    const e=_SRES_SHOWN[+hit.dataset.i];
    if(e){ev.preventDefault();_sresPick(e);}
    return;
  }
  const jump=ev.target.closest('[data-sec]');
  if(jump&&jump.dataset.sec){ev.preventDefault();_sresJump(jump.dataset.sec);}
}
/* Tastatur im Suchfeld: Pfeil runter fuehrt in die Trefferliste, Enter oeffnet den ersten
   Treffer; ohne Treffer schliesst Enter auf dem Handy wie bisher das Menue. */
function _sresKeyInput(ev){
  if(ev.defaultPrevented)return false;
  const box=document.getElementById('sres');
  const sb=document.getElementById('sidebar');
  const on=!!(box&&sb&&sb.classList.contains('searching'));
  if(on){
    const first=box.querySelector('.sres-hit[data-i]');
    if(first&&ev.key==='ArrowDown'){ev.preventDefault();first.focus();return true;}
    if(first&&ev.key==='Enter'){ev.preventDefault();first.click();return true;}
  }
  if(ev.key==='Enter'&&typeof _isMobile==='function'&&_isMobile()){
    ev.preventDefault();
    try{ev.target.blur();closeSheet();}catch(e){}
    return true;
  }
  return false;
}
function _sresKeyPanel(ev){
  const box=document.getElementById('sres');
  if(!box||!box.contains(ev.target))return;
  if(ev.key==='Escape'){
    ev.preventDefault();
    const si=document.getElementById('si');
    if(si){si.focus();si.select();}
    return;
  }
  const hit=ev.target.closest('.sres-hit');
  if(!hit)return;
  const hits=[...box.querySelectorAll('.sres-hit[data-i]')];
  const i=hits.indexOf(hit);
  if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){
    ev.preventDefault();
    const n=i+(ev.key==='ArrowDown'?1:-1);
    if(hits[n])hits[n].focus();
    else if(i<=0&&ev.key==='ArrowUp'){const si=document.getElementById('si');if(si)si.focus();}
    return;
  }
  if(ev.key==='Home'||ev.key==='End'){
    ev.preventDefault();
    const t=ev.key==='Home'?hits[0]:hits[hits.length-1];
    if(t)t.focus();
  }
}
(function _initSearchResults(){
  const run=()=>{
    const box=document.getElementById('sres');
    const si=document.getElementById('si');
    if(box){
      box.addEventListener('click',_sresClick);
      box.addEventListener('keydown',_sresKeyPanel);
    }
    if(si){
      /* Index im Hintergrund vorbereiten, sobald der Nutzer das Feld anfasst —
         dann ist die erste Eingabe ohne Aufbau-Pause. */
      si.addEventListener('focus',()=>{
        if(_SRES)return;
        setTimeout(()=>{try{_sresEnsure();}catch(e){}},60);
      });
    }
    /* NIE wieder ohne Nutzeraktion aufbauen (Leerlauf, load, Timer), so war es vom 16.11. bis 27.12.2026:
       Der Aufbau rendert ALLE Bereiche ins Dokument. Google sah dadurch auf jeder Unterseite dieselben rund
       125.000 Wörter und brach vor dem eigenen Inhalt ab. verify-seo prüft das. */
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
const doSearch=_debounce(_doSearchImpl,120);
// Trefferzaehler-Pille (mobil): #scnt steckt im Register-Sheet und ist bei geschlossenem Sheet unsichtbar. Die Pille spiegelt den Text
// ausserhalb des Sheets und loescht die Suche per Knopf. Nur sichtbar, wenn Text da ist und das Sheet zu ist (Anzeige per CSS nur <=860px).
function _syncCountPill(){
  const pill=document.getElementById('scnt-pill'),c=document.getElementById('scnt'),sb=document.getElementById('sidebar');
  if(!pill||!c||!sb)return;
  const txt=(c.textContent||'').trim();
  pill.classList.toggle('show',!!txt&&!sb.classList.contains('open'));
  const t=document.getElementById('scnt-pill-t');
  if(t)t.textContent=txt;
}
function _clearSearchPill(){
  const si=document.getElementById('si');
  if(si)si.value='';
  _doSearchImpl('');
}
(function _initCountPill(){
  const run=()=>{
    const c=document.getElementById('scnt'),sb=document.getElementById('sidebar');
    if(!c||!sb||typeof MutationObserver==='undefined')return;
    new MutationObserver(_syncCountPill).observe(c,{childList:true,characterData:true,subtree:true});
    new MutationObserver(_syncCountPill).observe(sb,{attributes:true,attributeFilter:['class']});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();

// ===== DESIGN-REST Fundament (Nachtlauf design-rest 01.11.2026, Besitz Admin) =====
/* Gemeinsame Bausteine der Zielseiten bosses, bestiary, witches, accessories, armor, armorsets, weapons, builds, mounts,
   pets, secrets, food. Nutzen, nicht ändern (Wünsche in den Bericht). Vorbild: Köpfe der DLC-Ansichten (_dlcHead, _dlcJump).
   drHead(o)  Seitenkopf = cdHero (Szene, Kennzahl-Kacheln) + Wegweiser-Leiste (cdGoLink-Pillen) + Zusatz-HTML.
              o = {kicker, title, sub, scene:[Schlüssel spezifisch → allgemein], glyph, tone|region, stats:[[wert,'Label'],…] (max. 4,
              nur echte Zählungen), links:[[sec,'Label'(,q)],…], after:html, cls}
   drMount(sec,html)  setzt html in <div class="dr-head" id="dr-head-<sec>"> direkt nach h2.sec-t der Seite; beim erneuten
              Rendern wird der Inhalt ersetzt (idempotent). Die automatische Kennzahl-Leiste .sec-stats-auto blendet CSS auf
              Seiten mit .dr-head aus (die Kacheln im Kopf ersetzen sie).
   drInfo(o)  einklappbare Info-Box (cdFold) für lange Erklärtexte, Text wortgleich als rohes HTML:
              o = {title, lead (wortgleicher Auszug), h, icon, tone, open, id}. Liefert die Box samt Hülle .cd-folds.dr-info-w.
   drSelPills(selId,o) / drSelPillsMount(selId,o)  Filter-Pillen mit Anzahl aus einem vorhandenen <select>. Das Select bleibt
              (versteckt) die Quelle der Wahrheit: Pillenklick setzt select.value und feuert 'change', die bestehende
              Filterlogik (onchange/Listener) läuft unverändert. o = {count:v=>Zahl|null, label (Screenreader), title (sichtbar
              klein davor), g:{wert:Glyphe}, skip:[werte], text:{wert:'Beschriftung'}, wrap}. Mount setzt die Pillen vor das
              Select (Hülle .dr-pillrow, idempotent) und versteckt das Select; erneut aufrufen aktualisiert Zahlen und Zustand.
              drSelSync(selId) gleicht den Pillenzustand an, wenn Code das Select direkt setzt. */
function drHead(o){
  o=o||{};
  var links=[].concat(o.links||[]).filter(Boolean);
  return cdHero({kicker:o.kicker,title:o.title,sub:o.sub,glyph:o.glyph,tone:o.tone,region:o.region,stats:o.stats,
      scene:o.scene&&o.scene.length?{keys:o.scene}:null,cls:'dr-hero'+(o.cls?' '+o.cls:'')})
    +(links.length?'<nav class="dr-jump" aria-label="Verwandte Seiten">'+links.map(function(l){return cdGoLink(l[0],l[2]||'',l[1],'dr-jl');}).join('')+'</nav>':'')
    +(o.after||'');
}
function drMount(sec,html){
  var s=document.getElementById('sec-'+sec);if(!s)return null;
  var d=document.getElementById('dr-head-'+sec);
  if(!d){
    d=document.createElement('div');d.className='dr-head';d.id='dr-head-'+sec;
    var t=s.querySelector(':scope>.sec-t');
    if(t)t.insertAdjacentElement('afterend',d);else s.insertAdjacentElement('afterbegin',d);
  }
  d.innerHTML=html;
  return d;
}
function drInfo(o){
  o=o||{};
  return '<div class="cd-folds dr-info-w">'+cdFold({title:o.title||'Gut zu wissen',lead:o.lead||'',icon:o.icon||{h:cdIcon('info')},tone:o.tone||'gold',
    open:!!o.open,id:o.id,cls:'dr-info',body:'<div class="dr-info-b">'+(o.h||'')+'</div>'})+'</div>';
}
function _drSelItems(sel,o){
  var skip=new Set([].concat(o.skip||[]).map(String)),g=o.g||{},tx=o.text||{};
  return [].slice.call(sel.options).filter(function(op){return !skip.has(op.value)&&!op.disabled;}).map(function(op){
    var n=o.count?o.count(op.value):null;
    return {v:op.value===''?'__all':op.value,t:tx[op.value]!=null?tx[op.value]:op.textContent.trim(),n:n==null?null:n,g:g[op.value],on:sel.value===op.value};
  });
}
function drSelPills(selId,o){
  o=o||{};var sel=document.getElementById(selId);if(!sel)return '';
  return cdPills(_drSelItems(sel,o),{name:'dr-sel-'+selId,label:o.label||sel.getAttribute('aria-label')||'',wrap:!!o.wrap,cls:'dr-pills'});
}
function drSelPillsMount(selId,o){
  o=o||{};var sel=document.getElementById(selId);if(!sel)return null;
  var w=document.querySelector('.dr-pillrow[data-dr-for="'+selId+'"]');
  if(!w){w=document.createElement('div');w.className='dr-pillrow';w.setAttribute('data-dr-for',selId);sel.insertAdjacentElement('beforebegin',w);}
  w.innerHTML=(o.title?'<span class="dr-pl" aria-hidden="true">'+cdEsc(deT(o.title))+'</span>':'')+drSelPills(selId,o);
  sel.classList.add('dr-sel-hidden');sel.setAttribute('data-dr-pills','');
  return w;
}
function drSelSync(selId){
  var sel=document.getElementById(selId),g=document.querySelector('[data-cd-pills="dr-sel-'+selId+'"]');if(!sel||!g)return;
  var v=sel.value===''?'__all':sel.value;
  g.querySelectorAll('.cd-pill').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===v);});
}
document.addEventListener('cd-pills',function(e){
  var n=e.detail&&e.detail.name;if(!n||n.indexOf('dr-sel-')!==0)return;
  var sel=document.getElementById(n.slice(7));if(!sel)return;
  var v=e.detail.value==='__all'?'':e.detail.value;
  if(sel.value===v)return;
  sel.value=v;sel.dispatchEvent(new Event('change',{bubbles:true}));
});
document.addEventListener('change',function(e){var t=e.target;if(t&&t.matches&&t.matches('select[data-dr-pills]'))drSelSync(t.id);});

// ===== BOSSES =====
function loadBossDone(){return lsJson('cd_bosses',[]);}
function saveBossDone(a){lsSet('cd_bosses',JSON.stringify(a));updateStats();}
// Throttled side-effects nach Boss-Done — verhindert Render-Stuttering bei schnellen Klicks
const _afterBossAction=_throttle(()=>{
  if(typeof refreshSectionStats==='function')refreshSectionStats();
  if(typeof renderRegionHeatmap==='function')renderRegionHeatmap();
  if(typeof checkAchievements==='function')checkAchievements();
  if(typeof renderAchievements==='function')renderAchievements();
  if(typeof renderRoadmap==='function')renderRoadmap();
},250);

function toggleBossDone(name){
  let d=loadBossDone();
  d=d.includes(name)?d.filter(x=>x!==name):[...d,name];
  saveBossDone(d);
  // In-place toggle visual state ohne full re-render
  const cards=document.querySelectorAll('#boss-grid .card');
  cards.forEach(c=>{
    const btn=c.querySelector('.defeat-btn');
    if(!btn)return;
    const onclick=btn.getAttribute('onclick')||'';
    if(onclick.includes(`'${name.replace(/'/g,"\\'")}'`)||onclick.includes(`'${name}'`)){
      const isDone=d.includes(name);
      c.classList.toggle('boss-done',isDone);
      btn.classList.toggle('on',isDone);
      btn.innerHTML=isDone?'✓ Besiegt':'Als besiegt markieren';
    }
  });
  // Checklist needs full re-render (different structure)
  if(typeof renderBossChecklist==='function')renderBossChecklist();
  _afterBossAction();
}

// #boss-grid .record-img ist fix auf 16/9 (aspect-ratio, kein CLS wg. Crosshair/Lore-Overlay).
// ~44 Boss-Bilder sind selbst 16:9 (cd_assets/bosses/fex/) -> object-fit:cover passt nahezu verlustfrei.
// ~54 Boss-Bilder sind quadratische 512x512-Assets -> cover wuerde ~42% vertikal wegschneiden.
// Fix: nach dem Laden echtes Seitenverhaeltnis pruefen und bei starker Abweichung vom
// 16:9-Container auf object-fit:contain umschalten (Letterboxing auf dunklem .boss-img-Hintergrund).
// Nur fuer #boss-grid-Bosskarten relevant (Aufruf ist scope-lokal auf diese Render-Funktion).
function _bossImgFit(img){
  if(img&&img.naturalWidth&&img.naturalHeight&&(img.naturalWidth/img.naturalHeight)<1.5){
    // Seit den kompakten Karten (17.09.2026): quadratische Sprites nicht mehr letterboxen (kleine Figur
    // mit dunklen Balken), sondern moderat heranzoomen: cover schneidet im 280x176-Portrait ~18 % oben und
    // unten ab; der Ausschnitt sitzt etwas oberhalb der Mitte, damit Koepfe und Kronen im Bild bleiben.
    img.style.objectFit='cover';
    img.style.objectPosition='center 28%';
  }
}
function bossPlaceholder(b){
  const key=BOSS_PH_PALETTES[normReg(b.region)]?normReg(b.region):'Hernand';
  const {bg,acc,text}=BOSS_PH_PALETTES[key];
  const letter=b.name.charAt(0).toUpperCase();
  const cap=b.chapter?'Kap. '+b.chapter:b.quest.includes('Faction')?'Faction':b.quest.includes('Sanctum')?'Sanctum':'Side';
  return `<div class="boss-img-ph" style="background:linear-gradient(135deg,${bg} 0%,#080808 100%);border:1px solid ${acc}">
    <div class="boss-ph-inner">
      <div class="boss-ph-letter" style="color:${text}">${letter}</div>
      <div class="boss-ph-cap" style="color:${text.replace(/[\d.]+\)$/,'0.45)')}">Kein Bild · ${cap}</div>
    </div>
  </div>`;
}

// ===== PLAY-MODE / SECOND-SCREEN COMPANION =====
let _pmList=[],_pmIndex=0,_pmTouchX=0;
function openPlayMode(name){
  _pmList=(typeof _cheatBosses==='function')?_cheatBosses():BOSSES.slice();
  let i=_pmList.findIndex(b=>b.name===name);
  if(i<0){_pmList=BOSSES.slice();i=_pmList.findIndex(b=>b.name===name);}
  if(!_pmList.length){_pmList=BOSSES.slice();i=Math.max(0,_pmList.findIndex(b=>b.name===name));}
  _pmIndex=i>=0?i:0;
  let ov=document.getElementById('playmode-overlay');
  if(!ov){
    ov=document.createElement('div');ov.id='playmode-overlay';ov.className='pm-overlay';
    ov.innerHTML='<button class="pm-close" onclick="closePlayMode()" aria-label="Schließen">✕</button><button class="pm-nav pm-prev" onclick="pmNav(-1)" aria-label="Vorheriger Boss">‹</button><button class="pm-nav pm-next" onclick="pmNav(1)" aria-label="Nächster Boss">›</button><div class="pm-body"></div><div class="pm-footer"><button class="pm-foot-btn" onclick="pmToggleQR()">📱 Auf Handy öffnen</button><div id="pm-qr" class="pm-qr"></div></div>';
    document.body.appendChild(ov);
    ov.addEventListener('touchstart',e=>{_pmTouchX=e.changedTouches[0].clientX;},{passive:true});
    ov.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-_pmTouchX;if(Math.abs(dx)>55)pmNav(dx<0?1:-1);},{passive:true});
  }
  _pmRender();
  ov.classList.add('show');document.body.style.overflow='hidden';
  document.addEventListener('keydown',_pmKey);
}
function closePlayMode(){const ov=document.getElementById('playmode-overlay');if(ov)ov.classList.remove('show');document.body.style.overflow='';document.removeEventListener('keydown',_pmKey);}
function pmNav(d){if(!_pmList.length)return;_pmIndex=(_pmIndex+d+_pmList.length)%_pmList.length;_pmRender();}
function _pmKey(e){if(e.key==='Escape')closePlayMode();else if(e.key==='ArrowLeft')pmNav(-1);else if(e.key==='ArrowRight')pmNav(1);}
function _pmRender(){
  const ov=document.getElementById('playmode-overlay');if(!ov)return;
  const b=_pmList[_pmIndex];if(!b){closePlayMode();return;}
  const chap=b.chapter?'Kap. '+b.chapter:'Side/Faction';
  const combo=(typeof comboChips==='function')?comboChips(b.name):'';
  const weak=b.weakness&&b.weakness!=='–'?b.weakness:null;
  ov.querySelector('.pm-body').innerHTML=`
    <div class="pm-tags"><span class="pm-tag">${escHtml(deT(chap))}</span><span class="pm-tag">${escHtml(deT(b.region))}</span></div>
    <h2 class="pm-name">${escHtml(deN(b.name))}</h2>
    <div class="pm-pd">${escHtml(deT(b.parry_or_dodge))}</div>
    ${weak?`<div class="pm-weak"><span class="pm-weak-lbl">Schwäche</span>${escHtml(deT(weak))}</div>`:''}
    ${combo?`<div class="pm-combo">${combo}</div>`:''}
    <div class="pm-strat">${escHtml(deT(b.strategy))}</div>
    <div class="pm-counter">${_pmIndex+1} / ${_pmList.length}</div>`;
  const qd=document.getElementById('pm-qr');if(qd){qd.classList.remove('show');qd.innerHTML='';}
}
function pmToggleQR(){
  const qd=document.getElementById('pm-qr');if(!qd)return;
  if(qd.classList.contains('show')){qd.classList.remove('show');qd.innerHTML='';return;}
  const b=_pmList[_pmIndex];if(!b)return;
  const url=location.origin+location.pathname+'#sec=bosses&q='+encodeURIComponent(b.name);
  if(typeof qrcode==='undefined'){
    qd.innerHTML='<div class="pm-qr-fallback">QR-Code lädt…</div>';qd.classList.add('show');
    if(!document.getElementById('qrjs')){
      const s=document.createElement('script');s.id='qrjs';s.src='cd_assets/qrcode.js';
      s.onload=()=>{qd.classList.remove('show');qd.innerHTML='';pmToggleQR();};
      s.onerror=()=>{qd.innerHTML='<div class="pm-qr-fallback">QR-Bibliothek nicht ladbar.<br>Link:<br>'+escHtml(url)+'</div>';};
      document.head.appendChild(s);
    }
    return;
  }
  try{
    const qr=qrcode(0,'M');qr.addData(url);qr.make();
    qd.innerHTML='<div class="pm-qr-inner">'+qr.createImgTag(5,8)+'<div class="pm-qr-cap">Scannen → öffnet '+escHtml(deN(b.name))+' auf dem Handy</div></div>';
    qd.classList.add('show');
  }catch(e){qd.innerHTML='<div class="pm-qr-fallback">'+escHtml(url)+'</div>';qd.classList.add('show');}
}

// ===== BOSS CHEAT-SHEET GENERATOR =====
// Leitet den Quest-Typ eines Bosses aus den vorhandenen Feldern ab (heuristisch — der echte Quest-Text bleibt sichtbar)
function bossType(b){
  const q=b.quest||"", r=b.region||"";
  if(/Sanctum/i.test(r)) return "Sanctum";
  if(b.chapter!=null||/^Story\b/.test(q)) return "Story";
  if(/World-Boss|World\/|wandernd|keine Quest/i.test(q)) return "World";
  if(/Faction|Fraktion|House[- ]|Militia|Tribe|Clan|Lords of Unclaimed|Dusksong|Trade-?Group|Silvermoon|Faceless|Society of Progress|Parish|Guild|Wells |Longleaf|Stjar|Order|Wyvernflame|Bounty|Savage Fang|Wetlands|Witches|Hexen|Name Written in Blood|Wings across the Sky|Emperor of the Bonepit|Marauder of the Desert/i.test(q)) return "Faction";
  if(/Side/i.test(q)) return "Side";
  return "Optional";
}
// Leitet Parry-/Dodge-Tags aus dem Freitext ab
function bossPD(b){
  const p=(b.parry_or_dodge||"").toLowerCase(), t=[];
  if(/parr|parier/.test(p)&&!/nie parry|kein parry|niemals parry|nicht parier/.test(p)) t.push("Parry");
  if(/dodg|ausweich|rollen|roll|evasi|weben/.test(p)) t.push("Dodge");
  if(/\bmix\b|beides|both/.test(p)){if(!t.includes("Parry"))t.push("Parry");if(!t.includes("Dodge"))t.push("Dodge");}
  return t;
}
function _cheatBosses(){
  const reg=document.getElementById('bf-reg').value,type=document.getElementById('bf-type').value,pd=document.getElementById('bf-pd').value;
  const sp=(typeof loadSpoilerChapter==='function')?loadSpoilerChapter():0;
  return BOSSES.filter(b=>(!reg||normReg(b.region)===reg)&&(!type||bossType(b)===type)&&(!pd||bossPD(b).includes(pd))&&!(sp>0&&b.chapter!=null&&b.chapter>sp));
}
function openCheatSheet(){
  let ov=document.getElementById('cheatsheet-modal');
  if(!ov){ov=document.createElement('div');ov.id='cheatsheet-modal';ov.className='cs-overlay';ov.onclick=e=>{if(e.target===ov)closeCheatSheet();};document.body.appendChild(ov);}
  const list=_cheatBosses();
  const rows=list.map(b=>`<tr><td class="cs-n">${escHtml(deN(b.name))}</td><td>${escHtml(deT(b.region))}</td><td>${escHtml(deT(b.parry_or_dodge))}</td><td>${b.weakness&&b.weakness!=='–'?escHtml(deT(b.weakness)):'<span class="cs-dim">–</span>'}</td></tr>`).join('');
  ov.innerHTML=`<div class="cs-box">
    <div class="cs-hd"><div class="cs-title">📋 Boss Cheat-Sheet<span class="cs-cnt">${list.length} Bosse</span></div>
      <div class="cs-actions"><button class="sim-btn" onclick="printCheatSheet()">🖨️ Drucken / PDF</button><button class="cs-close" onclick="closeCheatSheet()" aria-label="Schließen">✕</button></div>
    </div>
    <div class="cs-hint">Folgt den aktiven Boss-Filtern (Region / Typ / Blitz-Konter-Schnelles Ausweichen). Kompakt zum Ausdrucken oder als Second-Screen-Spickzettel.</div>
    <div class="cs-tbl-wrap"><table class="cs-tbl"><thead><tr><th>Boss</th><th>Region</th><th>Blitz-Konter / Schnelles Ausweichen</th><th>Schwäche</th></tr></thead><tbody>${rows||'<tr><td colspan="4" class="cs-dim">Keine Bosse für die aktuelle Filterung.</td></tr>'}</tbody></table></div>
  </div>`;
  ov.classList.add('show');document.body.style.overflow='hidden';
}
function closeCheatSheet(){const ov=document.getElementById('cheatsheet-modal');if(ov)ov.classList.remove('show');document.body.style.overflow='';}
function printCheatSheet(){
  const list=_cheatBosses();
  const rows=list.map(b=>`<tr><td><b>${escHtml(deN(b.name))}</b></td><td>${escHtml(deT(b.region))}</td><td>${escHtml(deT(b.parry_or_dodge))}</td><td>${b.weakness&&b.weakness!=='–'?escHtml(deT(b.weakness)):'–'}</td></tr>`).join('');
  const w=window.open('','_blank');
  if(!w){_simToast('Popup blockiert — bitte erlauben');return;}
  w.document.write('<!DOCTYPE html><html lang="de"><head><meta charset="UTF-8"><title>Crimson Desert — Boss Cheat-Sheet</title><style>body{font-family:Georgia,\'Times New Roman\',serif;color:#2a2320;background:#efe4d1;margin:24px}h1{font-size:19px;margin:0 0 3px;color:#2a2320;letter-spacing:.01em}.meta{color:#5c5147;font-size:11px;margin-bottom:14px;font-family:ui-monospace,\'Courier New\',monospace;letter-spacing:.06em;text-transform:uppercase}table{width:100%;border-collapse:collapse;font-size:12px}th,td{border:1px solid #b8a889;padding:5px 8px;text-align:left}th{background:#2a2320;color:#efe4d1;font-family:ui-monospace,\'Courier New\',monospace;font-size:10px;text-transform:uppercase;letter-spacing:.08em}tr:nth-child(even) td{background:#e4d5be}@media print{body{margin:0;background:#fff}}</style></head><body><h1>Crimson Desert — Boss Cheat-Sheet</h1><div class="meta">'+list.length+' Bosse · '+new Date().toLocaleDateString('de-DE')+'</div><table><thead><tr><th>Boss</th><th>Region</th><th>Blitz-Konter / Schnelles Ausweichen</th><th>Schwäche</th></tr></thead><tbody>'+rows+'</tbody></table></body></html>');
  w.document.close();
  setTimeout(()=>{try{w.print();}catch(e){}},350);
}

// ===== SPOILER HORIZON (nach Kapitel) =====
function loadSpoilerChapter(){return parseInt(localStorage.getItem('cd_spoiler_chapter')||'0',10)||0;}
// Kapitel-Reihenfolge fuer Spoiler-Horizont: Zahlen wie gehabt, Prolog=0, Epilog=hinter dem letzten nummerierten Kapitel.
function chOrd(n){const s=String(n);if(/^\d+$/.test(s))return parseInt(s,10);if(s==='Prolog')return 0;if(s==='Epilog'){const m=(typeof CHAPTERS!=='undefined'?CHAPTERS:[]).filter(c=>typeof c.num==='number').reduce((a,c)=>Math.max(a,c.num),12);return m+1;}return NaN;}
function setSpoilerChapter(v){
  lsSet('cd_spoiler_chapter',String(parseInt(v,10)||0));
  renderBosses();
  if(typeof renderChapters==='function')renderChapters();
  if(typeof renderMQ==='function')renderMQ();
}
function revealSpoiler(btn){const c=btn.closest('.card,.ch-card,.chap');if(c)c.classList.remove('spoiler-locked');}

/* ===== DR-A1 (design-rest): Kopf, Filter-Pillen, Heatmap-Anbindung der Bossseite ===== */
// Kopf der Seite: beim ersten Aufruf mounten, danach nur die Kennzahlen (Besiegt, mit Notiz) in den vorhandenen Kacheln nachziehen.
// Zahlen wie refreshSectionStats (besiegt = Länge der Liste cd_bosses, Notizen = Schlüssel in cd_boss_notes).
function _drA1Head(){
  if(typeof drMount!=='function'||typeof drHead!=='function'||typeof BOSSES==='undefined')return;
  const n=BOSSES.length,done=loadBossDone().length,notes=Object.keys(loadBossNotes()).length;
  const host=document.getElementById('dr-head-bosses'),dd=host?host.querySelectorAll('.cd-hero-stat dd'):[];
  if(dd.length===4){
    const v=[String(n),done+'/'+n,dd[2].textContent,String(notes)];
    [1,3].forEach(i=>{if(dd[i].textContent!==v[i])dd[i].textContent=v[i];});
    return;
  }
  const regs=new Set(BOSSES.map(b=>normReg(b.region)||b.region)).size;
  drMount('bosses',drHead({kicker:'Kampf',title:'Bosse',glyph:'☠',tone:'red',scene:['cl-bosses'],
    sub:'Fundort, Schwächen, Taktik und Beute aller Bosse.',
    stats:[[n,'Bosse'],[done+'/'+n,'Besiegt'],[regs,'Regionen'],[notes,'mit Notiz']],
    links:[['bestiary','Gegner'],['dlc-kampf','DLC · Kampf'],['checklists','Checklisten'],['builds','Builds']]}));
}
// Zahlen je Filterwert über alle Bosse (Pille „Hernand“ zeigt dieselbe Zahl wie die Karten, solange die übrigen Filter auf „Alle“ stehen).
let _drA1C=null;
function _drA1Counts(){
  if(_drA1C)return _drA1C;
  const c={reg:{},type:{},pd:{}};
  BOSSES.forEach(b=>{
    const r=normReg(b.region),t=bossType(b);
    c.reg[r]=(c.reg[r]||0)+1;c.type[t]=(c.type[t]||0)+1;
    bossPD(b).forEach(p=>{c.pd[p]=(c.pd[p]||0)+1;});
  });
  return (_drA1C=c);
}
// Pillen einmal bauen (ein Neubau bei jedem Filter würde den Tastaturfokus verlieren); danach nur Zustand angleichen.
function _drA1Pills(){
  if(typeof drSelPillsMount!=='function'||typeof BOSSES==='undefined')return;
  const c=_drA1Counts(),n=BOSSES.length,all={'':'Alle'};
  const mk=(id,title,key,extra)=>{
    if(document.querySelector('.dr-pillrow[data-dr-for="'+id+'"]'))return;
    drSelPillsMount(id,Object.assign({title:title,text:all,count:v=>v===''?n:(c[key][v]||0)},extra||{}));
  };
  mk('bf-reg','Region','reg',{g:{'Hernand':'●','Pailune':'●','Demeniss':'●','Delesyia':'●','Crimson Desert':'●','The Abyss':'●'}});
  // Punktfarbe aus REGION_COLORS (gleiche Quelle wie die Heatmap): erste Farbe des Verlaufs
  document.querySelectorAll('[data-cd-pills="dr-sel-bf-reg"] .cd-pill').forEach(b=>{
    const m=/#[0-9a-f]{3,8}/i.exec(REGION_COLORS[b.dataset.v]||''),g=b.querySelector('.cd-pill-g');
    if(m&&g)g.style.setProperty('--rc',m[0]);
  });
  mk('bf-type','Quest-Typ','type');
  mk('bf-pd','Parry & Dodge','pd');
}
// Nach direktem Setzen der Selects (applyBossFilter, Heatmap-Klick): Pillen und Heatmap-Hervorhebung angleichen.
function _drA1Sync(){
  ['bf-reg','bf-type','bf-pd'].forEach(id=>{if(typeof drSelSync==='function')drSelSync(id);});
  const reg=(document.getElementById('bf-reg')||{}).value||'';
  document.querySelectorAll('#region-heatmap .rh-bar').forEach(b=>{
    const f=b.querySelector('.rh-bar-fill');if(f)f.classList.toggle('dim',!!reg&&b.dataset.reg!==reg);
  });
}
// Klick auf einen Heatmap-Balken: Region setzen und filtern wie bisher (nach oben scrollen bleibt).
function _drA1PickRegion(r){
  const s=document.getElementById('bf-reg');if(!s)return;
  s.value=r;renderBosses();renderRegionHeatmap();
  if(window.cdMotion)cdMotion.scrollTo(0);else window.scrollTo({top:0,behavior:'smooth'});
}
function renderBosses(){
  const reg=document.getElementById('bf-reg').value;
  applyRegionAtmosphere(reg);
  const sp=loadSpoilerChapter();
  const spSel=document.getElementById('bf-spoiler');if(spSel&&(+spSel.value)!==sp)spSel.value=sp;
  const type=document.getElementById('bf-type').value;
  const pd=document.getElementById('bf-pd').value;
  const done=loadBossDone();
  const notes=loadBossNotes();
  // Kompakte Bosskarten (Lauf 2026-09-17): Aufklapp-Zustand der details.boss-more ueber den
  // Neu-Render hinweg erhalten (Such-Oeffnungen mit data-srch-open werden dabei ignoriert).
  const savedOpen=_snapshotOpenItemDetails(document.getElementById('boss-grid'));
  const openAll=loadBossOpenAll();
  document.getElementById('boss-grid').innerHTML=BOSSES.map(b=>{
    const show=(!reg||normReg(b.region)===reg)&&(!type||bossType(b)===type)&&(!pd||bossPD(b).includes(pd));
    const chap=b.chapter?'Kap. '+b.chapter:'Side/Faction';
    const regKey=normReg(b.region)||b.region.split(' - ')[0];
    const chapTag=b.chapter?('K.'+String(b.chapter).padStart(2,'0')):'Optional';
    const isDone=done.includes(b.name);
    const hasNote=!!notes[b.name];
    const safeName=b.name.replace(/'/g,"\\'");
    const s=[b.name,b.region,b.quest,b.strategy,b.drop_weapon,b.drop_abyss_gear,b.weakness,b.parry_or_dodge,b.recur||'',notes[b.name]||''].join(' ').toLowerCase();
    const _spLock=sp>0&&b.chapter!=null&&b.chapter>sp;
    // Sichtbarer vs. eingeklappter Text fuer die Suche (_openItemDetailsForSearch oeffnet den
    // Aufklapper nur, wenn der Treffer ausschliesslich im eingeklappten Teil liegt).
    const loreDesc=(typeof BOSS_LORE!=='undefined'&&BOSS_LORE[b.name]&&BOSS_LORE[b.name].desc)||'';
    const itemVisible=[b.name,b.region,chap,b.quest,bossPD(b).join('/')].filter(Boolean).join(' ').toLowerCase();
    const itemHidden=[b.strategy,b.weakness,b.drop_weapon,b.drop_abyss_gear,b.recur||'',loreDesc,notes[b.name]||''].filter(v=>v&&v!=='–').join(' ').toLowerCase();
    const wasOpen=openAll||savedOpen[b.name]==='1';
    return `<div class="card record-card boss-compact${show?'':' hide'}${isDone?' boss-done':''}${_spLock?' spoiler-locked':''}" data-filtered="${show?'0':'1'}" data-s="${escHtml(s)}" data-item-id="${escHtml(b.name)}" data-item-visible="${escHtml(itemVisible)}" data-item-hidden="${escHtml(itemHidden)}">
      ${_spLock?`<div class="spoiler-cover"><div class="spoiler-cover-ico">🔒</div><div class="spoiler-cover-tx">Kapitel ${b.chapter} · Spoiler</div><button class="spoiler-reveal-btn" onclick="event.stopPropagation();revealSpoiler(this)">Trotzdem anzeigen</button></div>`:''}
      <div class="record-rail">
      <div class="record-img">
        <span class="record-tag">${escHtml(deT(chapTag))}</span>
        <span class="crosshair" aria-hidden="true"></span>
        <div class="boss-done-badge">BESIEGT</div>
        ${favBtn('boss',b.name)}
        <button class="pm-trigger" onclick="event.stopPropagation();openPlayMode('${safeName}')" title="Spielmodus / Fokus-Ansicht" aria-label="Spielmodus für ${escHtml(deN(b.name))}">▶</button>
        ${BOSS_IMGS[b.name]
          ?`<div class="boss-img-wrap"><img class="boss-img" src="${BOSS_IMGS[b.name]}" data-cdn-fallback="${BOSS_IMGS_CDN[b.name]||''}" onerror="if(_fexFb(this))return;if(this.dataset.cdnFallback&&this.src!==this.dataset.cdnFallback){this.src=this.dataset.cdnFallback;}else{this.parentElement.innerHTML=bossPlaceholder({name:'${b.name.replace(/'/g,"\\'")}',region:'${b.region.replace(/'/g,"\\'")}',chapter:${b.chapter||'null'},quest:'${b.quest.replace(/'/g,"\\'")}'});}" onload="_bossImgFit(this)" loading="lazy" decoding="async" alt="${deN(b.name)}" style="object-position:center center"></div>`
          :bossPlaceholder(b)
        }
      </div>
      </div>
      <div class="record-body">
      <div class="ct">${deN(b.name)}${b.conf==='low'?` <span class="boss-unconf" title="${escHtml(deT(b.notes||'Nicht bestätigt – im Spiel prüfen'))}">NICHT BESTÄTIGT</span>`:''}</div>
      <div class="record-desig">${escHtml(deT(chap))} &middot; ${escHtml(deT(b.region))} &middot; ${escHtml(deN(b.quest))}</div>
      <div class="boss-sum">${_bossSumChips(b,hasNote)}</div>
      <div class="boss-actions">
      <button class="defeat-btn${isDone?' on':''}" onclick="toggleBossDone('${safeName}')">
        ${isDone?'✓ Besiegt':'Als besiegt markieren'}
      </button>
      </div>
      </div>
      <details class="item-more boss-more"${wasOpen?' open':''}>
        <summary onclick="this.parentElement.removeAttribute('data-srch-open')"><span class="boss-more-lbl">Details &amp; Strategie</span></summary>
        <div class="item-more-body boss-more-body">
        <div class="cs">${linkifyXrefs(b.strategy)}</div>
        ${comboChips(b.name)}
        <button class="copy-btn" onclick="copyStrat(event,'${b.strategy.replace(/'/g,"\\'").replace(/"/g,'&quot;')}')">📋 Strategie kopieren</button>
        ${renderBossPhases(b)}
        ${renderBossRecs(b)}
        <dl class="datagrid">
          <div><dt>Kapitel</dt><dd class="mono">${b.chapter?String(b.chapter).padStart(2,'0'):'—'}</dd></div>
          <div><dt>Region</dt><dd>${escHtml(deT(b.region))}</dd></div>
          <div><dt>Quest</dt><dd>${escHtml(deN(b.quest))}</dd></div>
          <div><dt>Blitz-Konter / Schnelles Ausweichen</dt><dd class="mono">${escHtml(deT(b.parry_or_dodge))}</dd></div>
          ${b.drop_weapon!=='–'?`<div><dt>Waffe-Drop</dt><dd>${escHtml(deT(b.drop_weapon))}</dd></div>`:''}
          ${b.drop_abyss_gear!=='–'?`<div><dt>Abyss Core</dt><dd>${escHtml(deT(b.drop_abyss_gear))}</dd></div>`:''}
          ${b.weakness!=='–'?`<div><dt>Schwäche</dt><dd style="color:var(--warn)">${escHtml(deT(b.weakness))}</dd></div>`:''}
          ${b.conf==='low'&&b.notes?`<div><dt>Quellenlage</dt><dd>${escHtml(deT(b.notes))}</dd></div>`:''}
        </dl>
        <div class="cm">
          <span class="tag tr tag-clickable" onclick="event.stopPropagation();applyBossFilter('chapter','${chap}')" title="Filter: ${deT(chap)}" data-tip="Klick filtert nach diesem Kapitel">${deT(chap)}</span>
          <span class="tag tg tag-clickable" onclick="event.stopPropagation();applyBossFilter('region','${regKey}')" title="Filter: ${deT(regKey)}" data-tip="Klick filtert nach Region">${deT(regKey)}</span>
          <span class="tag tx tag-clickable" onclick="event.stopPropagation();applyBossFilter('type','${bossType(b)}')" title="Filter: ${deN(b.quest)}" data-tip="Klick filtert nach Quest-Typ">${deN(b.quest)}</span>
        </div>
        ${b.recur?`<div class="boss-recur" title="Dieser Boss tritt mehrfach auf: Phase, spätere Wiederbegegnung oder Variante"><span class="ri">↻</span><span>${escHtml(deT(b.recur))}</span></div>`:''}
        ${BOSS_ALT_IMGS[b.name]?`<button class="boss-alt-btn" onmouseenter="showBossAlt(event,'${safeName}')" onmouseleave="hideMountIG()" onclick="event.stopPropagation();openBossAlt('${safeName}')" title="${escHtml(deT(BOSS_ALT_IMGS[b.name].label))}" aria-label="${escHtml(deT(BOSS_ALT_IMGS[b.name].label))}">${escHtml(deT(BOSS_ALT_IMGS[b.name].btn))}</button>`:''}
        ${renderBossLore(b)}
        <button class="boss-notes-btn${hasNote?' has-note':''}" onclick="toggleBossNote('${safeName}',this)" aria-label="Eigene Notiz">
          📝 ${hasNote?'Notiz bearbeiten':'Eigene Notiz'}
        </button>
        <textarea class="boss-notes-area" placeholder="Eigene Strategie / Build / Erinnerung..." oninput="persistBossNote('${safeName}',this,this.previousElementSibling)">${escHtml(deT(notes[b.name]||''))}</textarea>
        </div>
      </details>
    </div>`;
  }).join('');
  _syncBossMoreAllBtn();
  _drA1Head();_drA1Pills();_drA1Sync();
  // Cache-Hit-Fallback: onload feuert normalerweise auch bei gecachten Bildern,
  // aber falls ein img durch fruehere Navigation bereits complete ist bevor der
  // Handler haengt (z.B. sehr schnelles Layout), hier zusaetzlich direkt pruefen.
  document.querySelectorAll('#boss-grid .boss-img-wrap .boss-img').forEach(img=>{
    if(img.complete)_bossImgFit(img);
  });
}

// ===== BOSS-KOMPAKT-LOGIK (Lauf 2026-09-17-Bosskarten, Orchestrator A) =====
// Aufklapp-Zustand, Kurz-Chips und "Alle Details"-Schalter der kompakten Bosskarten.
// === BOSS-KOMPAKT-LOGIK-ANFANG ===
// Kuerzt einen Anzeigetext an der Wortgrenze auf hoechstens max Zeichen (inklusive "…")
// und escapt das Ergebnis. Volltext gehoert in das title-Attribut des Chips.
function _bossShort(text,max){
  const t=String(text==null?'':text).trim();
  if(t.length<=max)return escHtml(t);
  let cut=t.slice(0,max-1);
  // Endet der Schnitt mitten im Wort, auf die letzte Wortgrenze zurueck (aber nicht unter 40 %).
  if(!/\s/.test(t.charAt(max-1))){const sp=cut.lastIndexOf(' ');if(sp>Math.floor(max*0.4))cut=cut.slice(0,sp);}
  return escHtml(cut.replace(/[\s,;:·/()\-–]+$/,'')+'…');
}
// Drop-Felder tragen oft Quellen- und Zusatzangaben ("Melted Ambition (Drop nach Phase 1) (game8-Bossliste,
// geprueft …)", "Golden Fire; …"). Fuer den Chip zaehlt nur der erste Name ohne Klammern; Volltext im title.
function _bossDropShort(text,max){
  // Trenner: Semikolon, Komma, Gedankenstriche, Satzende. Kein " - ": das steckt in Item-Namen
  // ("Power Core - Verse of Sowing").
  const t=String(text==null?'':text).replace(/\s*\([^)]*\)/g,'').split(/\s*(?:;|,|—|–|\.\s)\s*/)[0].trim();
  // Prosa statt Item-Name (Verneinung oder ueber 40 Zeichen): kein Chip, der Volltext steht im Aufklapper.
  if(!t||/^(kein|nicht)\b/i.test(t)||t.length>40)return '';
  return _bossShort(t,max);
}
// Kurz-Chips der zugeklappten Karte. Feste Reihenfolge: Parry/Dodge, Schwaeche, Waffe-Drop,
// Abyss Core, Notiz. Leere Felder ('–') erzeugen keinen Chip. Die Schwaeche erscheint nur als Chip,
// wenn sie ein kurzes Stichwort ist ("Feuer", "Blitz"; ohne Klammerzusatz hoechstens 16 Zeichen), damit
// sie neben den Parry/Dodge-Chip passt; Prosa-Schwaechen stehen nur im Aufklapper.
const BOSS_SUM_WEAK_MAX=16;
function _bossSumChips(b,hasNote){
  const out=[];
  const pd=bossPD(b);
  if(pd.length)out.push(`<span class="boss-sum-chip bsc-pd" title="${escHtml(deT(b.parry_or_dodge)||'')}">${pd.map(deN).join('/')}</span>`);
  const weakKurz=(b.weakness&&b.weakness!=='–')?String(b.weakness).replace(/\s*\([^)]*\)/g,'').trim():'';
  if(weakKurz&&weakKurz.length<=BOSS_SUM_WEAK_MAX)out.push(`<span class="boss-sum-chip bsc-weak" title="${escHtml(deT(b.weakness))}">Schwäche · ${escHtml(deT(weakKurz))}</span>`);
  const dropKurz=(b.drop_weapon&&b.drop_weapon!=='–')?_bossDropShort(deT(b.drop_weapon),28):'';
  if(dropKurz)out.push(`<span class="boss-sum-chip bsc-drop" title="${escHtml(deT(b.drop_weapon))}">🗡 ${dropKurz}</span>`);
  const coreKurz=(b.drop_abyss_gear&&b.drop_abyss_gear!=='–')?_bossDropShort(deT(b.drop_abyss_gear),28):'';
  if(coreKurz)out.push(`<span class="boss-sum-chip bsc-core" title="${escHtml(deT(b.drop_abyss_gear))}">◈ ${coreKurz}</span>`);
  if(hasNote)out.push(_bossNoteChip());
  return out.join('');
}
// Direktdruck (Strg+P) der Bosse-Sektion: zugeklappte Aufklapper wuerden ohne Strategie drucken.
// Vor dem Druck alle oeffnen, danach den vorherigen Zustand wiederherstellen. Der druckbare
// Cheat-Sheet bleibt der bessere Druckweg.
let _bossPrintRestore=null;
window.addEventListener('beforeprint',()=>{
  const sec=document.getElementById('sec-bosses');
  const grid=document.getElementById('boss-grid');
  if(!sec||!grid||!sec.classList.contains('active'))return;
  _bossPrintRestore=[...grid.querySelectorAll('details.boss-more')].filter(d=>!d.open);
  _bossPrintRestore.forEach(d=>{d.open=true;});
});
window.addEventListener('afterprint',()=>{
  if(!_bossPrintRestore)return;
  _bossPrintRestore.forEach(d=>{d.open=false;});
  _bossPrintRestore=null;
});
function _bossNoteChip(){return '<span class="boss-sum-chip bsc-note" title="Eigene Notiz vorhanden (im Aufklapper)">📝 Notiz</span>';}
// Notiz-Chip der Karte sofort nachziehen (persistBossNote), nicht erst beim naechsten Re-Render.
function _syncBossNoteChip(card,hasNote){
  const sum=card&&card.querySelector('.boss-sum');
  if(!sum)return;
  const chip=sum.querySelector('.bsc-note');
  if(hasNote&&!chip)sum.insertAdjacentHTML('beforeend',_bossNoteChip());
  else if(!hasNote&&chip)chip.remove();
}
// Einstellung "Alle Details" (localStorage cd_boss_open_all: '1' oder '0'). Einzelne Karten
// werden absichtlich nicht gemerkt: Standard nach Reload ist zugeklappt.
function loadBossOpenAll(){return String(lsJson('cd_boss_open_all','0'))==='1';}
function saveBossOpenAll(v){lsSet('cd_boss_open_all',v?'1':'0');}
// Knopftext und aria-pressed von #boss-more-all aus der Einstellung setzen.
function _syncBossMoreAllBtn(){
  const btn=document.getElementById('boss-more-all');
  if(!btn)return;
  const on=loadBossOpenAll();
  btn.textContent=on?'▴ Alle einklappen':'▾ Alle Details';
  btn.setAttribute('aria-pressed',on?'true':'false');
}
// Ist mindestens eine sichtbare (nicht .hide) Karte zu, werden alle sichtbaren geoeffnet und die
// Einstellung auf '1' gesetzt; sonst werden alle geschlossen und die Einstellung auf '0'.
function toggleAllBossDetails(){
  const grid=document.getElementById('boss-grid');
  if(!grid)return;
  const visible=[...grid.querySelectorAll('.card.boss-compact:not(.hide) details.boss-more')];
  const openAll=visible.some(d=>!d.open);
  const target=openAll?visible:[...grid.querySelectorAll('.card.boss-compact details.boss-more')];
  target.forEach(d=>{d.open=openAll;delete d.dataset.srchOpen;});
  saveBossOpenAll(openAll);
  _syncBossMoreAllBtn();
}
// === BOSS-KOMPAKT-LOGIK-ENDE ===

// ===== DLC „Charting the Unknown“ (31.10.2026): Seite sec-dlc =====
// Daten: data/d12-dlc.js (Feldvertrag im Kopf der Datei: Wert = Text | {v,c,q} | Liste; c ok/unb/nb).
// Neue Waffen und Rüstungen kommen datengetrieben aus WEAPONS/ARMOR mit gesetztem Feld dlc (Vertrag:
// dlc:"Charting the Unknown"), nie über fest verdrahtete Namen. Unbestätigtes und nicht Belegtes steht grau
// (var(--gdim)) mit Vermerk. Inseln abhaken: localStorage cd_r2_dlc_inseln (Liste der Insel-Slugs).
const DLC_KEY_ISLANDS='cd_r2_dlc_inseln';
function _dlcObj(x){return x&&typeof x==='object'&&!Array.isArray(x)?x:{v:x};}
function _dlcFlag(c,q){return '<i class="dlc-flag">'+cdEsc(deT((c==='nb'?'nicht belegt':'unbestätigt')+(q?': '+q:'')))+'</i>';}
/* Wert -> HTML. Nur eigenes c zählt; eine ganz unbestätigte Zeile färbt die Tabelle über ihre Zeilenklasse. */
function _dlcV(x){
  if(x==null||x==='')return '';
  if(Array.isArray(x))return x.map(_dlcV).filter(Boolean).join(' ');
  const o=_dlcObj(x),c=o.c||'ok',t=cdEsc(deT(o.v));
  if(c==='ok')return t;
  const flag=c==='nb'&&/nicht belegt/i.test(String(o.v))?'':' '+_dlcFlag(c,o.q);
  return '<span class="dlc-'+(c==='nb'?'nb':'unb')+'">'+t+flag+'</span>';
}
function _dlcP(x){if(x==null)return '';if(Array.isArray(x))return x.map(_dlcP).join(' ');return String(_dlcObj(x).v==null?'':_dlcObj(x).v);}
function _dlcName(e,label){
  return '<b class="dlc-n">'+cdEsc(deT(label||e.name))+'</b>'+(e.de&&deT(e.de)!==deT(label||e.name)?' <span class="dlc-de">'+cdEsc(deT(e.de))+'</span>':'')
    +(e.c&&e.c!=='ok'?' '+_dlcFlag(e.c,e.q):'');
}
function _dlcTbl(cols,rows,o){
  o=o||{};
  return '<div class="dlc-tw"><table class="dlc-tbl'+(o.cls?' '+o.cls:'')+'">'+(o.cap?'<caption class="vh">'+cdEsc(deT(o.cap))+'</caption>':'')
    +'<thead><tr>'+cols.map(c=>'<th scope="col">'+cdEsc(deT(c))+'</th>').join('')+'</tr></thead><tbody'+(o.id?' id="'+o.id+'"':'')+'>'
    +rows.map(r=>'<tr'+(r.c&&r.c!=='ok'?' class="dlc-row-'+r.c+'"':'')+(r.attrs||'')+' data-s="'+cdEsc(String(r.s||'').toLowerCase())+'">'
      +r.cells.map((h,i)=>'<td data-l="'+cdEsc(cols[i])+'">'+h+'</td>').join('')+'</tr>').join('')
    +'</tbody></table></div>';
}
/* Etikett „DLC“ auf Waffen- und Rüstungskarten (Vertrag: Feld dlc, z. B. "Charting the Unknown") */
function _dlcTag(e){return e&&e.dlc?'<span class="tag tdlc" title="'+cdEsc(deT('Neu mit dem DLC „'+e.dlc+'“'))+'">DLC</span>':'';}
function _dlcFacts(rows){return cdFacts(rows.map(r=>[r[0],{h:_dlcV(r[1])}]),{wide:true,cls:'dlc-facts'});}
function _dlcList(arr,cls){return '<ul class="dlc-list'+(cls?' '+cls:'')+'">'+[].concat(arr||[]).map(x=>'<li>'+_dlcV(x)+'</li>').join('')+'</ul>';}
function _dlcH(t){return '<h4 class="dlc-h">'+cdEsc(deT(t))+'</h4>';}
function _dlcPlain(h){return String(h||'').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/gi,' ').replace(/\s+/g,' ').trim();}
/* Wert einer Waffe/Ruestung mit Vermerk, wenn die Zahl nur aus einer Quelle stammt (val_q); val_part: nur ein Teil des Werts ist unbestätigt, daher nicht grau. */
function _dlcQ(t,x){const s=cdEsc(deT(t));if(!x||!x.val_q)return s;const f=' '+_dlcFlag('unb',x.val_q);return x.val_part?s+f:'<span class="dlc-unb">'+s+f+'</span>';}
/* Konstante defensiv lesen (Nachtlauf 01.11.2026): fehlt sie oder ist sie kein Array, gilt [] (ReferenceError wird abgefangen). */
function _dlcA(f){try{const v=f();return Array.isArray(v)?v.filter(Boolean):[];}catch(e){return [];}}
/* Zelle: ist das Feld leer und leer=true, steht „nicht belegt“ (grau); sonst bleibt die Zelle leer (mobil ausgeblendet). */
function _dlcCell(x,leer){const t=_dlcV(x);return t||(leer?'<span class="dlc-nb">nicht belegt</span>':'');}
/* Hat mindestens ein Eintrag das optionale Feld k? Nur dann bekommt die Tabelle die Spalte. */
function _dlcAny(arr,k){return arr.some(e=>e&&_dlcP(e[k])!=='');}
/* Quest-Schritte {name,d,reward,c,q} als nummerierte Liste; unbestätigte Schritte grau mit Vermerk. */
function _dlcSteps(steps){
  return '<ol class="dlc-ol">'+steps.map(st=>{
    const o=typeof st==='string'?{name:st}:(st||{}),bad=o.c&&o.c!=='ok';
    let t='<b class="dlc-n">'+cdEsc(o.de||deN(o.name)||'Schritt')+'</b>';
    const d=_dlcV(o.d),rw=_dlcV(o.reward);
    if(d)t+='<br>'+d;
    if(rw)t+='<br>Belohnung: '+rw;
    if(bad)t+=' '+_dlcFlag(o.c,o.q);
    return '<li'+(bad?' class="dlc-unb"':'')+'>'+t+'</li>';
  }).join('')+'</ol>';
}
function _dlcGear(){
  const w=typeof WEAPONS!=='undefined'&&Array.isArray(WEAPONS)?WEAPONS.filter(x=>x&&x.dlc):[];
  const a=typeof ARMOR!=='undefined'&&Array.isArray(ARMOR)?ARMOR.filter(x=>x&&x.dlc):[];
  const x=typeof ACCESSORIES!=='undefined'&&Array.isArray(ACCESSORIES)?ACCESSORIES.filter(y=>y&&y.dlc):[];
  const k=typeof CORES!=='undefined'&&Array.isArray(CORES)?CORES.filter(y=>y&&y.dlc):[];
  const e=_dlcA(()=>DLC_GEAR_EXTRA);
  return {w,a,x,k,e};
}
function _dlcIslandsProg(){
  const el=document.getElementById('dlc-isl-prog');if(!el||typeof DLC_ISLANDS==='undefined')return;
  const done=cdCheckGet(DLC_KEY_ISLANDS),ids=DLC_ISLANDS.map(i=>cdSlug(i.name));
  el.innerHTML=cdProg(ids.filter(i=>done.has(i)).length,ids.length,'Inseln abgehakt');
}
/* 01.11.2026: Teilseiten je Kategorie. Teil -> Seiten-ID, Abschnitte (Schlüssel aus SECS in renderDlc) und Kopf; t = Titel im Wegweiser.
   Die Übersicht sec-dlc zeigt alle übrigen Abschnitte und verweist auf die Teilseiten, kein Abschnitt steht doppelt. */
const DLC_PARTS={
  kampf:{t:'Bosse und Garten der Prüfungen',sec:'dlc-kampf',keys:['bosse'],res:'Kampf',sub:'Bosse und Gegner aus den DLC-Questreihen und der Garten der Prüfungen mit allen Gruppen und Belohnungen.'},
  ausruestung:{t:'Neue DLC-Ausrüstung',sec:'dlc-ausruestung',keys:['ausruestung'],res:'Ausrüstung',sub:'Alle neuen Waffen, Rüstungen, Accessoires und Abyss-Kerne aus dem DLC, dazu Atemgeräte, Wagen- und Haustierausrüstung, Vorbesteller-Set und Twitch-Drops.'},
  quests:{t:'DLC-Quests',sec:'dlc-quests',keys:['quests'],res:'Quests',sub:'Alle Questreihen aus dem DLC mit Start, Voraussetzung, Schritten und Belohnungen.'},
  sammeln:{t:'Schiffsteile',sec:'dlc-sammeln',keys:['teile'],res:'Herstellen & Sammeln',sub:'Segel, Kanonen, Galionsfiguren und Heckteile für dein Schiff mit Händler, Preis und Boni.'}
};
function _dlcPartCount(p){
  try{
    if(p==='kampf')return DLC_BOSSES.length;
    if(p==='ausruestung'){const G=_dlcGear();return G.w.length+G.a.length+G.x.length+G.k.length+G.e.length;}
    if(p==='quests')return DLC_QUESTS.length;
    if(p==='sammeln')return DLC_SHIP_PARTS.length;
  }catch(e){}
  return 0;
}
function renderDlcKampf(){renderDlc('kampf');}
function renderDlcAusruestung(){renderDlc('ausruestung');}
function renderDlcQuests(){renderDlc('quests');}
function renderDlcSammeln(){renderDlc('sammeln');}
/* Icon vor dem Namen in DLC-Tabellen (Bilder aus den Spieldateien: WEAPON_IMGS, ARMOR_IMGS, DLC_IMGS) */
function _dlcIco(src){return src?'<img class="dlc-ico" src="'+cdEsc(src)+'" width="40" height="40" alt="" loading="lazy" decoding="async" onerror="this.remove()">':'';}
function _dlcImg(n){
  const set=_dlcSetImgs(n);if(set.length)return set[0][1]; /* Sammeleintrag: erstes Bild, damit die Gruppenregel _dlcAllImg greift */
  return typeof DLC_IMGS!=='undefined'?DLC_IMGS[n]:'';
}
/* Sammeleinträge (DLC_SET_IMGS): Liste [Itemname, Bild] oder leer */
function _dlcSetImgs(n){return typeof DLC_SET_IMGS!=='undefined'&&Array.isArray(DLC_SET_IMGS[n])?DLC_SET_IMGS[n].filter(x=>Array.isArray(x)&&x[1]):[];}
/* Gemeinsame Helfer (Fundament dlc-design). Wert-Chip: x = Text | {v,c,q} | Liste (eine Chip je Wert).
   o.l = kleine Beschriftung vorn, o.g Glyphe oder o.i Icon (cdIcon), o.c Ton (gold|red|violet|ok|warn|ice, nur bei belegten Werten).
   Unbestätigt/nicht belegt: Chip grau gestrichelt (dlc-chip--unb/--nb), Vermerk sichtbar wie _dlcFlag, Quelle im title. */
function _dlcChip(x,o){
  o=o||{};
  if(x==null||x==='')return '';
  if(Array.isArray(x))return x.map(y=>_dlcChip(y,o)).join('');
  const v=_dlcObj(x),c=v.c||'ok',t=v.v==null?'':String(v.v);if(!t)return '';
  const bad=c!=='ok',kind=c==='nb'?'nb':'unb',flag=bad&&!(c==='nb'&&/nicht belegt/i.test(t))?_dlcFlag(c,v.q):'';
  return '<span class="cd-chip dlc-chip'+(bad?' dlc-chip--'+kind:(o.c?' cd-chip--'+cdEsc(o.c):''))+'"'
    +(bad&&v.q?' title="'+cdEsc(deT((kind==='nb'?'nicht belegt':'unbestätigt')+': '+v.q))+'"':'')+'>'
    +(o.i?cdIcon(o.i):o.g?'<i class="cd-g" aria-hidden="true">'+cdEsc(deT(o.g))+'</i>':'')
    +(o.l?'<span class="dlc-chip-l">'+cdEsc(deT(o.l))+'</span>':'')+'<b>'+cdEsc(deT(t))+'</b>'+flag+'</span>';
}
/* Bildregel des Users: eine Gruppe zeigt nur dann Bilder, wenn JEDER Eintrag ein Bild hat (get liefert die Quelle). */
function _dlcAllImg(arr,get){return Array.isArray(arr)&&arr.length>0&&arr.every(x=>!!get(x));}
/* Ist ein Wert (oder ein Teil davon) unbestätigt/nicht belegt? Für graue Kartenzustände. */
/* ===== DLC-Fundament (01.11.2026, Lauf dlc-design) =====
   renderDlc(part) sammelt nur noch. Jeder Abschnitt hat eine Builder-Funktion _dlcSec<Name>(), die ein Abschnitts-Objekt
   liefert: {title, lead, icon, chips, body, tone?, open?, flat?, s?, after?}; Schlüssel und Reihenfolge stehen in SECS
   (renderDlc), die Anker-ID ist dlc-b-<Schlüssel>, die Teilseite folgt aus DLC_PARTS[..].keys.
     body   HTML-String oder Funktion (lazy; auf der Übersicht als Faltkarte, dann s setzen).
     flat   true = auf der Teilseite ohne Faltkarte direkt unter Kopf und Legende (<section class="dlc-flat" id="dlc-b-<k>">).
     s      Suchtext der Faltkarte (Standard: Titel + Klartext des Körpers).
     after  Funktion(root), läuft nach dem Einsetzen (z. B. Fortschritt nachziehen).
   Besitz laut Briefing (Abschnitt 4): Orchestrator renderDlc, _dlcHead, _dlcJump, _dlcLegend, _dlcFoot und gemeinsame
   _dlc-Helfer; kampf _dlcSecBosse (Helfer _dlcK davor); gear _dlcSecGear (Helfer _dlcA_/_dlcG davor); quests _dlcSecQuests
   (Helfer _dlcQ_ davor); sammeln _dlcSecTeile, _dlcSecZugang, _dlcSecSchiffe, _dlcSecInseln, _dlcSecTauchen,
   _dlcSecReittiere, _dlcSecLeben, _dlcSecOffen, _dlcSecWege (Helfer _dlcS davor). */
/* 1 Überblick und Zugang (Abschnitt dlc-b-zugang, Besitz: sammeln) */
function _dlcSecZugang(){
  const M=DLC_META;
  let b=_dlcFacts([['Voller Titel',M.full],['Erschienen',M.release],['Patch',M.patch+'; danach '+M.hotfixes],['Preis',M.price],['Plattformen',M.platforms]]);
  b+=_dlcH('Voraussetzungen und Start')+cdStepper(DLC_ACCESS.map(s=>({t:s.t,d:{h:cdEsc(s.d)+(s.u?' '+_dlcV(s.u):'')}})),'dlc-steps');
  b+=DLC_WARN.map(w=>cdNote(w.d,{kind:'warn',title:w.t})).join('');
  b+='<p class="dlc-p">Release-Termine, Plattformen, Märkte und die vollständige Featureliste: '+cdGoLink('patches','','DLC-Kasten auf der Seite Patch-Notes')+'</p>';
  return {title:'Überblick und Zugang',lead:'Was du brauchst, wo es losgeht und was nur als Kliff funktioniert.',icon:'⌖',open:true,
    chips:[{v:M.patch,t:'Patch',c:'gold'},{t:'Ozean ab „Heulender Hügel“',c:'ice'},{t:'Story ab „Ende der Reise“'}],body:b};
}
/* Gemeinsame Karte der Übersicht und der Schiffsteile (Besitz: sammeln). Gleiche Hülle wie die Rezeptkarte auf Kochen & Elixiere (fd-card):
   Kachel mit Spiel-Icon (o.img) oder Glyphe, Name, Tags (Zweitname o.de, o.tags als HTML, Vermerk bei o.c), Wert-Chips (o.chips als HTML)
   und Wertezeilen o.rows = [[Beschriftung, HTML]] (leere Werte entfallen). o.s = Suchtext, o.attrs = zusätzliche Attribute. */
function _dlcSCard(o){
  const bad=!!(o.c&&o.c!=='ok');
  const ico='<span class="fd-ico"><span class="fd-ico-g" aria-hidden="true">'+cdEsc(deT(o.glyph||'⚓'))+'</span>'
    +(o.img?'<img src="'+cdEsc(o.img)+'" width="56" height="56" alt="" loading="lazy" decoding="async" onerror="this.remove()">':'')+'</span>';
  const tags=(o.de&&deT(o.de)!==deN(o.name)?'<span class="dlc-de">'+cdEsc(deT(o.de))+'</span>':'')+(o.tags||'')+(bad?_dlcFlag(o.c,o.q):'');
  const rows=(o.rows||[]).filter(r=>r&&r[1]).map(r=>'<div class="crow"><span class="cl">'+cdEsc(deT(r[0]))+'</span><span class="cv">'+r[1]+'</span></div>').join('');
  return '<article class="card cd-spot fd-card dlcs-card'+(bad?' dlcs-card--unb':'')+(o.cls?' '+o.cls:'')+'"'+(o.attrs||'')+' data-s="'+cdEsc(String(o.s||o.name).toLowerCase())+'">'
    +'<header class="fd-hd">'+ico+'<div class="fd-hd-t"><h4 class="fd-name">'+cdEsc(deN(o.name))+'</h4>'+(tags?'<div class="fd-tags">'+tags+'</div>':'')+'</div></header>'
    +(o.chips?'<div class="cd-chips dlcs-chips">'+o.chips+'</div>':'')+(rows?'<div class="crows">'+rows+'</div>':'')+'</article>';
}
/* Kartenraster der Übersicht; leere Liste ergibt nichts */
function _dlcSCards(arr){return arr.length?'<div class="dlcs-cards">'+arr.join('')+'</div>':'';}
/* ===== Themen ohne eigene Seite (WIKI_THEMEN in data/d12-dlc.js, 24.12.2026) =====
   _thKarten(cat): Faltkarten für ein vorhandenes .cd-folds; _thFolds(cat,titel): mit eigenem Rahmen und Überschrift;
   _thFlach(cat): schlichte Aufklapper (_dlcA_more, ohne Kasten) für Stellen, die schon in einer Faltkarte liegen. Ohne Einträge überall ''. */
function _thZ(x){return x&&typeof x==='object'&&x.name?_dlcName({name:x.name,c:x.c,q:x.q})+(x.d!=null?' '+_dlcV(x.d):''):_dlcV(x);}
function _thS(x){
  if(x==null||typeof x!=='object')return String(x==null?'':x);
  if(Array.isArray(x))return x.map(_thS).join(' ');
  return Object.keys(x).filter(k=>!/^(id|cat|icon|tone|c|key)$/.test(k)).map(k=>k==='name'?x[k]+' '+deN(x[k]):_thS(x[k])).join(' ');
}
function _thBody(e){
  return (e.abschnitte||[]).map(a=>(a.ueberschrift?_dlcH(a.ueberschrift):'')
    +(a.text!=null?[].concat(a.text).map(x=>'<p class="dlc-p">'+_dlcV(x)+'</p>').join(''):'')
    +(a.liste&&a.liste.length?'<ul class="dlc-list">'+a.liste.map(x=>'<li>'+_thZ(x)+'</li>').join('')+'</ul>':'')
    +(a.tabelle?_dlcTbl(a.tabelle.kopf,a.tabelle.zeilen.map(z=>({cells:z.map(_thZ),s:_thS(z)})),{cap:a.ueberschrift||e.t,cls:'th-tbl'}):'')).join('')
    +(e.go||[]).map(g=>'<p class="dlc-p">'+cdGoLink(g.key,g.id||'',g.t)+'</p>').join('')+(e.q?cdSrc(e.q):'');
}
function _thListe(cat){return _dlcA(()=>WIKI_THEMEN).filter(e=>e.cat===cat);}
function _thKarten(cat){return _thListe(cat).map(e=>cdFold({id:'th-'+e.id,title:e.t,lead:e.lead,icon:e.icon||'✦',tone:e.tone,chips:e.chips,cls:'dlcq-fold',s:_thS(e),body:()=>_thBody(e)})).join('');}
function _thFolds(cat,titel){const k=_thKarten(cat);return k?(titel?'<div class="sub-t">'+cdEsc(titel)+'</div>':'')+'<div class="cd-folds" style="margin-top:12px">'+k+'</div>':'';}
function _thFlach(cat){return _thListe(cat).map(e=>_dlcA_more(e.t,(e.lead?'<p class="dlc-p dlc-p--top">'+_dlcV(e.lead)+'</p>':'')+_thBody(e),null,'th-'+e.id)).join('');}
/* 2 Schiffe (Abschnitt dlc-b-schiffe, Besitz: sammeln) */
function _dlcSecSchiffe(){
  const TRADE=_dlcA(()=>DLC_TRADE);
  let b='<p class="dlc-p dlc-p--top">Werte in der Reihenfolge Health / Inventar / Tempo / Beschleunigung / Handling.</p>';
  const sV=_dlcAny(DLC_SHIPS,'vendor'),sC=_dlcAny(DLC_SHIPS,'crew');
  const shImg=_dlcAllImg(DLC_SHIPS,s=>_dlcImg(s.name));
  b+=_dlcSCards(DLC_SHIPS.map(s=>_dlcSCard({name:s.name,c:s.c,q:s.q,glyph:'⚓',img:shImg?_dlcImg(s.name):'',
    s:[s.name,_dlcP(s.price),_dlcP(s.vendor),_dlcP(s.obtain),_dlcP(s.stats),_dlcP(s.crew)].join(' '),
    rows:[['Preis',_dlcV(s.price)]].concat(sV?[['Verkäufer',_dlcCell(s.vendor,true)]]:[],[['Erhalt',_dlcV(s.obtain)],['Werte',_dlcV(s.stats)]],sC?[['Besatzung',_dlcCell(s.crew,true)]]:[])})));
  b+=_dlcList(DLC_SHIP_NOTES);
  b+=_dlcH('Händler, Währung, Seekampf')+_dlcFacts(DLC_SHIP_FACTS);
  if(TRADE.length){
    const tImg=_dlcAllImg(TRADE,t=>_dlcImg(t.name));
    b+=_dlcH('Seehandel: Waren ('+TRADE.length+')')+_dlcSCards(TRADE.map(t=>_dlcSCard({name:t.name,c:t.c,q:t.q,glyph:'⚖',img:tImg?_dlcImg(t.name):'',
      s:[t.name,_dlcP(t.buy),_dlcP(t.sell),_dlcP(t.note)].join(' '),
      rows:[['Einkauf',_dlcCell(t.buy,true)],['Verkauf',_dlcCell(t.sell,true)],['Hinweis',_dlcCell(t.note)]]})));
  }
  b+=_dlcH('Schiffsbau per Entsendung')+_dlcFacts(DLC_SHIPBUILD);
  b+=_dlcH('Besatzung: '+DLC_CREW.length+' Rollen')+'<ul class="dlc-crew dlcs-crew">'+DLC_CREW.map(r=>'<li class="cd-spot"><b>'+cdEsc(deT(r.role))+'</b><span>'+cdEsc(deT(r.d))+'</span></li>').join('')+'</ul>'+_dlcList(DLC_CREW_NOTES,'dlc-list--note');
  return {title:'Schiffe und Schiffsbau',lead:DLC_SHIPS.length+' benannte Schiffe, Preise in Camp Funds und Händler, soweit belegt, Schiffsbau-Entsendung und die '+DLC_CREW.length+' Besatzungsrollen.',icon:'⚓',
    chips:[{v:DLC_SHIPS.length,t:'Schiffe',c:'ice'},{v:DLC_CREW.length,t:'Besatzungsrollen'}].concat(TRADE.length?[{v:TRADE.length,t:'Handelswaren'}]:[]),body:b};
}
/* 3 Schiffsteile (Abschnitt dlc-b-teile, Besitz: sammeln). Karten wie Kochen & Elixiere, je Typ ein Regal mit Anzahl.
   Bildregel: ein Regal zeigt Spiel-Icons nur, wenn JEDES Teil darin eins hat (seit 02.11.2026 alle Regale:
   Segel, Kanonen, Galionsfiguren, Heck); fehlt in einem Regal ein Bild, zeigt es einheitlich die Typ-Glyphe in derselben Kachelgröße. */
const _DLC_S_TYPEN=[['Sail','Segel','⚑'],['Front Cannon','Bugkanonen','◎'],['Side Cannon','Seitenkanonen','◎'],['Figurehead','Galionsfiguren','♛'],['Stern','Heck','⚓']];
function _dlcSPart(p,img,lbl,gl){
  const chips=[],rows=[['Händler / Erhalt',_dlcV(p.vendor)]];let sz='';
  [['Größe',p.size,{}],['Preis',p.price,{c:'gold'}],['Boni',p.bonus,{c:'ice'}]].forEach(([l,x,o])=>{
    if(x==null||x==='')return;
    if(_dlcP(x).length<=46){const h=_dlcChip(x,Object.assign({l:l},o));if(l==='Größe')sz=h;else chips.push(h);}else rows.push([l,_dlcV(x)]);
  });
  return _dlcSCard({name:p.name,c:p.c,q:p.q,glyph:gl,img:img?_dlcImg(p.name):'',tags:'<span class="tag tx fd-cat">'+cdEsc(deT(p.type))+'</span>'+sz,
    chips:chips.join(''),rows:rows,attrs:' data-type="'+cdEsc(p.type)+'"',
    s:[p.name,p.type,lbl,_dlcP(p.size),_dlcP(p.vendor),_dlcP(p.price),_dlcP(p.bonus)].join(' ')});
}
function _dlcSecTeile(){
  const typen=[['','Alle']].concat(_DLC_S_TYPEN.map(t=>[t[0],t[1]]));
  let b=_dlcList(DLC_PART_NOTES,'dlc-list--note dlcs-notes');
  b+='<div class="ibar fd-bar dlcs-bar" role="group" aria-label="Schiffsteile nach Typ filtern"><span class="ibar-l">Typ</span>'
    +cdPills(typen.map(([v,t],i)=>({v:v,t:t,on:i===0,n:v?DLC_SHIP_PARTS.filter(p=>p.type===v).length:DLC_SHIP_PARTS.length})),{name:'dlc-parts',label:'Schiffsteile nach Typ filtern',wrap:true,cls:'dlcs-pills'})
    +'<span class="fd-cnt" id="dlc-parts-cnt">'+DLC_SHIP_PARTS.length+' Teile</span></div>';
  const known=new Set(_DLC_S_TYPEN.map(t=>t[0]));
  const shelves=_DLC_S_TYPEN.map(t=>[t[0],t[1],t[2]]).concat(DLC_SHIP_PARTS.some(p=>!known.has(p.type))?[['','Weitere','⚓']]:[]);
  b+='<div class="dlcs-list" id="dlc-parts-grid">'+shelves.map(([ty,lbl,gl])=>{
    const items=DLC_SHIP_PARTS.filter(p=>ty?p.type===ty:!known.has(p.type));
    if(!items.length)return '';
    const img=_dlcAllImg(items,p=>_dlcImg(p.name));
    return '<section class="fd-grp dlcs-grp"><h3 class="sub-t fd-grp-t">'+cdEsc(deT(lbl))+'</h3><div class="dlcs-grid">'+items.map(p=>_dlcSPart(p,img,lbl,gl)).join('')+'</div><span class="fd-grp-n" aria-hidden="true"></span></section>';
  }).join('')+'</div>';
  return {title:'Schiffsteile',lead:'Segel, Kanonen, Galionsfiguren und Heckteile mit Händler, Preis in Silver und Boni.',icon:'⛵',flat:true,
    chips:[{v:DLC_SHIP_PARTS.length,t:'Teile',c:'ice'}],body:b};
}
/* Filter nach Typ: Klassen auf den Karten (hide + data-filtered), kein Neuaufbau; leere Regale blendet CSS aus (.fd-grp:has) */
document.addEventListener('cd-pills',e=>{
  const d=e.detail;if(!d||d.name!=='dlc-parts')return;
  const root=document.getElementById('dlc-parts-grid');if(!root)return;
  let n=0,tot=0;
  root.querySelectorAll('.dlcs-card').forEach(c=>{const ok=!d.value||c.dataset.type===d.value;tot++;if(ok)n++;c.dataset.filtered=ok?'0':'1';c.classList.toggle('hide',!ok);});
  const cnt=document.getElementById('dlc-parts-cnt');if(cnt)cnt.textContent=n===tot?tot+' Teile':n+' von '+tot+' Teilen';
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(root);
});
/* 4 Inseln (Abschnitt dlc-b-inseln, Besitz: sammeln) */
function _dlcSecInseln(){
  let b='<div class="dlc-isl-hd"><span>Abhaken, welche Inseln du schon besucht hast (bleibt in diesem Browser gespeichert).</span><span id="dlc-isl-prog"></span></div>';
  /* 11.11.2026: Verweis auf die Seite Inseln, je Insel Link auf ihre Detailansicht */
  b+='<p class="ins-dlc-hin">Alle '+INSEL_LINKS.length+' Inseln mit Orten, Höhlen, Quests und Spieltexten: <a class="ins-link" href="#sec=inseln">Seite Inseln</a></p>';
  const islSeite=i=>{const x=INSEL_LINKS.find(l=>l[2]===i.name);return x?'<span class="ctu-pt"><a class="ins-link" href="#sec=inseln&amp;insel='+x[0]+'">Zur Inselseite</a></span>':'';};
  /* Beschriftete Teile (Lage, Abyss Nexus, Erschließung), dann die freien Angaben (info); fehlende Felder entfallen. */
  const islSub=i=>[['Lage',i.where],['Abyss Nexus',i.nexus],['Erschließung',i.unlock]].map(([k,v])=>{const t=_dlcV(v);return t?'<span class="ctu-pt"><b class="ctu-pk">'+k+':</b> '+t+'</span>':'';}).join('')
    +(i.info!=null?'<span class="ctu-pt">'+[].concat(i.info).map(_dlcV).join(' ')+'</span>':'')+islSeite(i);
  b+='<div class="cd-checks dlc-isl">'+DLC_ISLANDS.map(i=>cdCheck({key:DLC_KEY_ISLANDS,id:cdSlug(i.name),
    title:{h:_dlcName(i)},sub:{h:islSub(i)},cls:'dlc-ck'+(i.c&&i.c!=='ok'?' dlc-row-'+i.c:''),
    s:[i.name,_dlcP(i.where),_dlcP(i.nexus),_dlcP(i.unlock),_dlcP(i.info)].join(' ')})).join('')+'</div>';
  b+=_dlcH('Ozean, Erschließung, Häfen')+_dlcFacts(DLC_ISLAND_FACTS);
  return {title:'Inseln und Ozean',lead:'Benannte Inseln zum Abhaken, Erschließungs-Missionen, Häfen, Schatzkarten.',icon:'◉',
    chips:[{v:DLC_ISLANDS.length,t:'Inseln benannt',c:'ice'},{t:'Gesamtzahl offiziell nicht genannt'}],body:b};
}
/* 5 Tauchen (Abschnitt dlc-b-tauchen, Besitz: sammeln) */
function _dlcSecTauchen(){
  const RSHOPS=_dlcA(()=>DLC_RELIC_SHOPS);
  let b=_dlcFacts(DLC_DIVE);
  if(RSHOPS.length)b+=_dlcH('Relic-Händler ('+RSHOPS.length+')')+_dlcSCards(RSHOPS.map(r=>_dlcSCard({name:r.name,de:r.de,c:r.c,q:r.q,glyph:'◈',
    s:[r.name,_dlcP(r.where),_dlcP(r.sells),_dlcP(r.unlock)].join(' '),
    rows:[['Ort',_dlcCell(r.where,true)],['Sortiment',_dlcCell(r.sells,true)],['Freischaltung',_dlcCell(r.unlock)]]})));
  return {title:'Tauchen',lead:'Atemanzeige, Tauchanzug, Atemgeräte, Ancient Relics und Relic-Händler.',icon:'≋',
    chips:[{t:'ohne Voraussetzung',c:'ok'},{t:'Atem über Tauchanzug'}].concat(RSHOPS.length?[{v:RSHOPS.length,t:'Relic-Händler'}]:[]),body:b};
}
/* 6 Reittiere (Abschnitt dlc-b-reittiere, Besitz: sammeln) */
function _dlcSecReittiere(){
  const mW=_dlcAny(DLC_MOUNTS,'where'),mT=_dlcAny(DLC_MOUNTS,'trust'),mS=_dlcAny(DLC_MOUNTS,'stats');
  const mImg=_dlcAllImg(DLC_MOUNTS,m=>_dlcImg(m.name));
  let b=_dlcSCards(DLC_MOUNTS.map(m=>_dlcSCard({name:m.name,de:m.de,c:m.c,q:m.q,glyph:'♒',img:_dlcImg(m.name)||'',s:[m.name,m.de,_dlcP(m.where),_dlcP(m.how),_dlcP(m.trust),_dlcP(m.stats)].join(' '),
    rows:[].concat(mW?[['Fundort',_dlcCell(m.where,true)]]:[],[['Zähmen',_dlcV(m.how)]],mT?[['Vertrauen',_dlcCell(m.trust,true)]]:[],mS?[['Werte',_dlcCell(m.stats,true)]]:[])})));
  b+=_dlcFacts(DLC_MOUNT_FACTS);
  b+='<p class="dlc-p">Alle übrigen Pferde, Drachen und Fahrzeuge: '+cdGoLink('mounts','','Reittiere')+'</p>';
  return {title:'Unterwasser- und neue Reittiere',lead:'Hai, Orca, Meeresschildkröte und Co.: wie du sie bezwingst oder fütterst.',icon:'♒',
    chips:[{v:DLC_MOUNTS.length,t:'Unterwasser-Reittiere',c:'ice'}],body:b};
}
/* 7 Quests (Abschnitt dlc-b-quests, Besitz: quests). Helfer _dlcQ_* (Achtung: _dlcQ ohne Unterstrich gehört den Waffen/Rüstungen). */
const _dlcQ_KEY='cd_r2_dlc_quests';
/* 05.11.2026: Die Schritte von „Romanze: Bari“ und „Romanze: Lyselia“ wurden neu sortiert, die Haken hängen am Index. Einmalig umschreiben, damit sie auf ihrem Schritt bleiben. */
(function(){const F='cd_r2_dlc_quests_mig1';try{if(localStorage.getItem(F))return;const s=cdCheckGet(_dlcQ_KEY);
if(s.size){const sw=(a,b)=>{const x=s.has(a),y=s.has(b);x?s.add(b):s.delete(b);y?s.add(a):s.delete(a);};
sw('romanze-bari-1','romanze-bari-2');sw('romanze-lyselia-1','romanze-lyselia-3');lsSet(_dlcQ_KEY,JSON.stringify([...s]));}
lsSet(F,'1');}catch(e){}})();
/* Gruppen der Filter-Pillen, abgeleitet nur per Stichwort aus dem ersten Teil von who (vor dem ersten Komma).
   Szene je Gruppe: Charakter-Porträts bzw. der Graumähnen-Strang; Ozean-Reihen zeigen das Schiffsmotiv (roadmap, wie der Kopf der Übersicht). */
const _dlcQ_GROUPS=[
  {v:'kliff',t:'Kliff',g:'K',tone:'red',scene:'char-kliff'},
  {v:'damiane',t:'Damiane',g:'D',tone:'violet',scene:'char-damiane'},
  {v:'oongka',t:'Oongka',g:'O',tone:'amber',scene:'char-oongka'},
  {v:'fraktion',t:'Graumähnen & Fraktion',g:'⚑',tone:'gold',scene:'q-faction'},
  {v:'ozean',t:'Großer Ozean',g:'⚓',tone:'ice',scene:'roadmap'},
  {v:'romanze',t:'Romanze',g:'♥',tone:'gold',scene:'romanze'},
  {v:'weitere',t:'Weitere',g:'❢',tone:'ice',scene:'q-faction'}];
function _dlcQ_grp(q){
  const w=String(q&&q.who||'').split(',')[0].trim().toLowerCase();
  const k=/kliff/.test(w)?'kliff':/damiane/.test(w)?'damiane':/oongka/.test(w)?'oongka':/great ocean|ozean/.test(w)?'ozean':/romanze/.test(w)?'romanze':/graum|fraktion/.test(w)?'fraktion':'weitere';
  return _dlcQ_GROUPS.find(g=>g.v===k);
}
function _dlcQ_steps(q){return Array.isArray(q.steps)?q.steps.filter(Boolean):[];}
function _dlcQ_ids(q){return _dlcQ_steps(q).map((s,i)=>cdSlug(q.name)+'-'+i);}
/* Kommas außerhalb von Klammern trennen (Belohnungsliste als Text) */
function _dlcQ_split(s){
  const out=[];let d=0,cur='';
  String(s).split('').forEach(ch=>{if(ch==='(')d++;else if(ch===')')d=Math.max(0,d-1);if(ch===','&&!d){out.push(cur.trim());cur='';}else cur+=ch;});
  if(cur.trim())out.push(cur.trim());return out.filter(Boolean);
}
/* Belohnung kurz: erste Belohnung wortgetreu (Abschneiden nur an einem Komma), sonst keine */
function _dlcQ_rw(q){
  const r=[].concat(q.rewards==null?[]:q.rewards).filter(x=>x!=null&&x!=='');
  if(!r.length)return null;
  const f=r[0],full=_dlcP(q.rewards);
  if(f&&typeof f==='object'&&!Array.isArray(f))return _dlcP(f).length<=50?{h:_dlcChip(f,{g:'◆'})}:null;
  const parts=_dlcQ_split(Array.isArray(f)?_dlcP(f):f),single=parts.length===1&&r.length===1;
  if(!parts.length||parts[0].length>(single?50:40))return null;
  return {g:'◆',t:parts[0],title:'Belohnung: '+full};
}
/* Schritt (steps[i]) → Abhak-Zeile: Titel = Schritt-Name, sub = Beschreibung + Belohnung, unbestätigt grau mit Vermerk */
function _dlcQ_step(q,st,i){
  const o=typeof st==='string'?{name:st}:st,bad=!!(o.c&&o.c!=='ok'),d=_dlcV(o.d),rw=_dlcV(o.reward);
  const sub=(d?'<span class="dlcq-pt">'+d+'</span>':'')+(rw?'<span class="dlcq-pt"><b class="ctu-pk">Belohnung:</b> '+rw+'</span>':'')
    +(bad?'<span class="dlcq-pt dlcq-fl">'+_dlcFlag(o.c,o.q)+'</span>':'');
  const img=_dlcQ_img(o.name);
  const h=cdCheck({key:_dlcQ_KEY,id:cdSlug(q.name)+'-'+i,title:{h:'<span class="dlcq-n" aria-hidden="true">'+(i+1)+'.</span> '+cdEsc(o.de||deN(o.name)||'Schritt')},sub:sub?{h:sub}:null,
    cls:'dlc-ck dlcq-st'+(bad?' dlc-row-'+o.c:'')+(img?' dlcq-st--img':'')});
  /* Vorschaubild (DLC_QUEST_IMGS) rechts neben der Abhak-Zeile, außerhalb des Labels (Klick vergrößert, hakt nicht ab); kaputtes Bild entfernt den Knopf */
  return img?h.replace(/<\/div>$/,'<button type="button" class="dlcq-thumb" aria-label="Steckbrief vergrößern: '+cdEsc(deN(o.name))+'" title="Steckbrief vergrößern" onclick="_dlcQ_zoom(\''+escJsStr(img)+'\',\''+escJsStr(deN(o.name))+'\')">'
    +'<img src="'+cdEsc(img)+'" width="52" height="52" alt="Steckbrief '+cdEsc(deN(o.name))+'" loading="lazy" decoding="async" onerror="this.parentElement.remove()"></button></div>'):h;
}
function _dlcQ_img(n){return n&&typeof DLC_QUEST_IMGS!=='undefined'?DLC_QUEST_IMGS[n]||'':'';}
/* Großansicht im gemeinsamen Bildfenster (wie openRuinImg) */
function _dlcQ_zoom(url,cap){
  const im=document.getElementById('mim-img');if(im){im.src=url;im.alt=cap||'';}
  const n=document.getElementById('mim-name');if(n)n.textContent=cap||'';
  if(typeof _mimSrcLbl==='function')_mimSrcLbl('Steckbrief aus den Spieldaten');
  const m=document.getElementById('mount-ingame-modal');if(m)m.classList.add('show');
}
function _dlcQ_fold(q,i,useScene){
  const G=_dlcQ_grp(q),steps=_dlcQ_steps(q),ids=_dlcQ_ids(q),done=cdCheckGet(_dlcQ_KEY),dc=ids.filter(x=>done.has(x)).length;
  const subs=Array.isArray(q.subs)?q.subs:[q.subs];
  const subObj=_dlcObj(subs[0]),subList=String(subObj.v||'').split(/\s*;\s*/).filter(Boolean);
  const subsNb=!subList.length&&subObj.c!=='nb'||subObj.c==='nb',bad=!!(q.c&&q.c!=='ok');
  const chips=[];
  if(steps.length)chips.push({v:steps.length,t:steps.length===1?'Schritt':'Schritte',c:'gold'});
  else if(subsNb)chips.push({h:_dlcChip({v:'nicht belegt',c:'nb'},{l:'Unterquests'})});
  else chips.push({v:subList.length,t:subList.length===1?'Unterquest':'Unterquests',c:'gold'});
  const rw=_dlcQ_rw(q);if(rw)chips.push(rw);
  if(bad)chips.push({h:_dlcFlag(q.c,q.q)});
  const s=[q.name,q.de,q.who,G.t,_dlcP(q.start),_dlcP(q.req),_dlcP(q.subs),steps.map(x=>[x.name,x.de,_dlcP(x.d),_dlcP(x.reward)].join(' ')).join(' '),_dlcP(q.rewards),_dlcP(q.note)].join(' ');
  const body=()=>{
    let h=q.req?_dlcFacts([['Voraussetzung',q.req]]):'';
    if(steps.length)h+=_dlcH('Schritte')+'<div class="cd-checks dlcq-steps">'+steps.map((st,k)=>_dlcQ_step(q,st,k)).join('')+'</div>';
    /* Unterquests auch bei eigenen Schritten zeigen (Nebelmeer, 21.11.2026): belegte Namen stehen jetzt neben den Schritten. */
    if(!subsNb&&subList.length){
      const sb=subObj.c&&subObj.c!=='ok';
      h+=_dlcH('Unterquests')+'<div class="dlcq-subs'+(sb?' dlc-unb':'')+'">'+cdStepper(subList.map(x=>({t:x})))+(sb?'<p class="dlcq-pt">'+_dlcFlag(subObj.c,subObj.q)+'</p>':'')+'</div>';
    } else if(!steps.length&&subsNb) h+=_dlcH('Unterquests')+'<p class="dlcq-nb">'+_dlcV(subObj.c==='nb'?subObj:{v:'nicht belegt',c:'nb'})+'</p>';
    h+=_dlcFacts([['Belohnungen',q.rewards]]);
    if(q.note)h+=cdNote({h:_dlcV(q.note)},{kind:'info',title:'Notiz'});
    if(G.v==='romanze')h+='<p class="dlc-p">Fundorte, Voraussetzungen und Antrag: '+cdGoLink('romanze',cdSlug(q.name).replace(/^romanze-/,''),'Romanze & Ehe')+'</p>';
    return h;
  };
  return cdFold({id:'dlc-q-'+cdSlug(q.name),title:{h:cdEsc(q.de||deN(q.name))},
    lead:{h:cdEsc(q.who)+(q.start?' · Start: '+_dlcV(q.start):'')},icon:G.g,tone:G.tone,chips,
    scene:useScene?{keys:[G.scene],tone:G.tone,glyph:G.g}:undefined,
    prog:steps.length?{done:dc,total:ids.length,label:dc+' von '+ids.length+' Schritten abgehakt'}:null,
    s,body,cls:'dlcq-fold'+(bad?' dlcq-unb':'')+(steps.length&&dc===ids.length?' dlcq-done':''),
    attrs:{'data-dlcq-i':i,'data-dlcq-g':G.v,'data-filtered':'0'}});
}
function _dlcSecQuests(){
  const Gs=DLC_QUESTS.map(_dlcQ_grp),useScene=_dlcAllImg(DLC_QUESTS,(q,i)=>cdSceneHas([_dlcQ_grp(q).scene]));
  const total=DLC_QUESTS.reduce((n,q)=>n+_dlcQ_steps(q).length,0),done=cdCheckGet(_dlcQ_KEY);
  const dn=DLC_QUESTS.reduce((n,q)=>n+_dlcQ_ids(q).filter(x=>done.has(x)).length,0);
  let b=cdNote({h:'<ul class="dlcq-notes">'+DLC_QUEST_NOTES.map(x=>'<li>'+_dlcV(x)+'</li>').join('')+'</ul>'},{kind:'info',title:'Hinweise zu den DLC-Quests'});
  b+='<div class="dlcq-stat cd-spot" id="dlc-q-stat"><span class="dlcq-stat-k">Dein DLC-Quest-Stand</span>'
    +'<b class="dlcq-stat-t" id="dlc-q-stat-t">'+dn+' von '+total+' Schritten abgehakt</b><span class="dlcq-stat-p" id="dlc-q-stat-p">'+cdProg(dn,total,dn+' von '+total+' Schritten abgehakt')+'</span></div>';
  const pills=[{v:'all',t:'Alle',n:DLC_QUESTS.length,on:true}].concat(_dlcQ_GROUPS.map(g=>({v:g.v,t:g.t,g:g.g,n:Gs.filter(x=>x===g).length})).filter(p=>p.n));
  b+='<div class="dlcq-bar">'+cdPills(pills,{name:'dlc-q-who',label:'Reihe oder Charakter'})+'<span class="dlcq-cnt" id="dlc-q-cnt" aria-live="polite">'+DLC_QUESTS.length+' Questreihen</span></div>';
  b+='<div class="cd-folds dlcq-folds">'+DLC_QUESTS.map((q,i)=>_dlcQ_fold(q,i,useScene)).join('')+'</div>';
  b+='<p class="dlc-p">Alle übrigen Fraktionsquests der Graumähnen: '+cdGoLink('quests','','Quests')+'</p>';
  return {title:'DLC-Quests',lead:'Die drei Charakter-Reihen, „Auf in eine größere Welt“ und weitere Questreihen mit Unterquests und Belohnungen.',icon:'❢',flat:true,
    chips:[{v:DLC_QUESTS.length,t:'Questreihen',c:'ice'}],body:b,after:_dlcQ_refresh};
}
/* Fortschritt live: Faltkarten-Köpfe und Gesamtstand aus dem Speicher (auch für noch nicht geöffnete Karten) */
function _dlcQ_refresh(){
  const root=document.getElementById('dlc-b-quests');if(!root||typeof DLC_QUESTS==='undefined')return;
  const done=cdCheckGet(_dlcQ_KEY);let D=0,T=0;
  root.querySelectorAll('.dlcq-fold[data-dlcq-i]').forEach(f=>{
    const ids=_dlcQ_ids(DLC_QUESTS[+f.dataset.dlcqI]);if(!ids.length)return;
    const d=ids.filter(x=>done.has(x)).length;D+=d;T+=ids.length;
    const p=f.querySelector(':scope>summary .cd-fold-aside .cd-prog');
    if(p)p.outerHTML=cdProg(d,ids.length,d+' von '+ids.length+' Schritten abgehakt');
    f.classList.toggle('dlcq-done',d===ids.length);
  });
  const t=document.getElementById('dlc-q-stat-t'),p=document.getElementById('dlc-q-stat-p');
  if(t)t.textContent=D+' von '+T+' Schritten abgehakt';
  if(p)p.innerHTML=cdProg(D,T,D+' von '+T+' Schritten abgehakt');
}
/* Filter über Klassen (hide + data-filtered), danach Suche erneut anwenden */
function _dlcQ_filter(v){
  const root=document.getElementById('dlc-b-quests');if(!root)return;
  let n=0,tot=0;
  root.querySelectorAll('.dlcq-fold').forEach(f=>{
    tot++;const ok=!v||v==='all'||f.dataset.dlcqG===v;
    f.dataset.filtered=ok?'0':'1';f.classList.toggle('hide',!ok);if(ok)n++;
  });
  const c=document.getElementById('dlc-q-cnt');if(c)c.textContent=n===tot?tot+' Questreihen':n+' von '+tot+' Questreihen';
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(root);
}
document.addEventListener('cd-pills',e=>{const d=e.detail;if(d&&d.name==='dlc-q-who')_dlcQ_filter(d.values[0]||'all');});
document.addEventListener('cd-check',e=>{if(e.detail&&e.detail.key===_dlcQ_KEY)_dlcQ_refresh();});
/* ===== DLC-K Kampf (01.11.2026, Lauf dlc-design): Bosskarten wie auf der Bossseite, Garten der Prüfungen als abhakbare Karten =====
   #dlc-boss-grid erbt das Bosskarten-CSS der Bossseite. Besiegt-Speicher: alle DLC-Bosse in cd_r2_dlc_bosse (Liste der
   Namen). Bewusst NICHT cd_bosses, auch nicht für Bosse mit w: ob der DLC-Kampf dieselbe Begegnung wie im Hauptspiel ist,
   ist laut Daten unbestätigt, und der Haken soll Statistik und Erfolge der Bossseite nicht verändern (Gegenprüfung 01.11.2026); Gartengruppen cd_r2_dlc_garten (Liste der IDs g1 bis g10). Kein Boss der DLC-Liste hat ein Porträt für alle,
   daher tragen alle Karten eine Glyphen-Schiene statt eines Bildes (Bildregel). */
const DLC_K_BOSSE='cd_r2_dlc_bosse',DLC_K_GARTEN='cd_r2_dlc_garten';
let _dlcKF={st:'all',grp:'all'};
/* Besiegt-Zustand als Funktion (Speicher einmal gelesen): Eintrag -> bool */
function _dlcKDoneFn(){const b=cdCheckGet(DLC_K_BOSSE);return x=>b.has(x.name);}
/* Kurzform für Kennzeile und Chips: vor dem ersten „: “, „; “ oder „ (“ abschneiden, ggf. an der Wortgrenze kürzen */
function _dlcKShort(t,max){
  let s=String(t==null?'':t).split(/\s*:\s|\s*;\s*|\s+\(/)[0].replace(/[\s.,;:]+$/,'');
  if(max&&s.length>max){let c=s.slice(0,max-1);const sp=c.lastIndexOf(' ');if(sp>max*0.4)c=c.slice(0,sp);s=c.replace(/[\s,;:]+$/,'')+'…';}
  return s;
}
/* Gruppe „Großer Ozean“: nur die Namen, die die th.gl-Notiz in DLC_BOSS_NOTES ausdrücklich dort einordnet */
function _dlcKOcean(x){const t=_dlcA(()=>DLC_BOSS_NOTES).map(n=>_dlcP(n)).find(s=>/Great Ocean/.test(s));return !!t&&t.includes(x.name);}
function _dlcKQs(v){if(v==null||typeof v!=='object')return [];return Array.isArray(v)?v.flatMap(_dlcKQs):(v.q?[v.q]:[]);}
/* Kennzeile der zugeklappten Karte: erstes Ortsstück (mit grauem Vermerk, wenn dieser Teil unbestätigt ist) */
function _dlcKDesig(x){
  const first=[].concat(x.where==null?[]:x.where)[0];if(first==null)return {h:'',p:''};
  const o=_dlcObj(first),s=_dlcKShort(o.v,80);if(!s)return {h:'',p:''};
  return {h:_dlcV(o.c&&o.c!=='ok'?{v:s,c:o.c,q:o.q}:s),p:s};
}
/* Beute-Chips: ein Chip je Stück (an Komma/Semikolon außerhalb von Klammern geteilt), Unbestätigtes grau gestrichelt mit sichtbarem Vermerk */
function _dlcKChips(x){
  const out=[],split=t=>t.split(/\s*[,;]\s*(?![^(]*\))/).map(p=>p.trim().replace(/\.$/,'')).filter(Boolean);
  [].concat(x.drop==null?[]:x.drop).forEach(el=>{
    const o=_dlcObj(el),t=String(o.v==null?'':o.v).trim();if(!t)return;
    if(!o.c||o.c==='ok'){split(t).forEach(p=>out.push('<span class="boss-sum-chip bsc-drop" title="'+cdEsc(deT(p))+'">'+cdEsc(deT(p))+'</span>'));return;}
    const noflag=o.c==='nb'&&/nicht belegt/i.test(t),sp=split(t),parts=noflag||sp.some(p=>p.length>40)?[t.replace(/\.$/,'')]:sp; /* Prosa (ein Stück über 40 Zeichen) bleibt ein Chip */
    parts.forEach((p,i)=>{
      const flag=i===parts.length-1&&!noflag?_dlcFlag(o.c,o.q):'';
      out.push('<span class="boss-sum-chip bsc-drop dlc-k-unb" title="'+cdEsc(deT(p+(o.q?' ('+(o.c==='nb'?'nicht belegt':'unbestätigt')+': '+deN(o.q)+')':'')))+'">'
        +(parts.length===1&&p.length>40?_bossShort(p,38):cdEsc(p))+flag+'</span>');
    });
  });
  if(x.note)out.push('<span class="boss-sum-chip bsc-note dlc-k-unb" title="Hinweis im Aufklapper">ⓘ Hinweis</span>');
  return out.join('');
}
function _dlcKCard(x,isDone){
  const n=x.name,sn=escJsStr(n),dz=_dlcKDesig(x),chips=_dlcKChips(x),qs=[x.q].concat(_dlcKQs(x.where),_dlcKQs(x.drop),_dlcKQs(x.note)).filter(Boolean).join(' ');
  const rows=[['Ort und Kontext',_dlcV(x.where)],['Beute',_dlcV(x.drop)],['Hinweis',_dlcV(x.note)]].filter(r=>r[1])
    .map(r=>'<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>').join('');
  const s=[n,_dlcP(x.where),_dlcP(x.drop),_dlcP(x.note),x.w||'',qs].join(' ').toLowerCase();
  const img=(typeof DLC_BOSS_IMGS!=='undefined'&&DLC_BOSS_IMGS[n])||(x.w&&BOSS_IMGS[x.w])||'';
  const vis=[n,dz.p,_dlcPlain(chips)].join(' ').toLowerCase(),hid=[_dlcP(x.where),_dlcP(x.drop),_dlcP(x.note),qs].join(' ').toLowerCase();
  return '<div class="card cd-spot record-card boss-compact dlc-k-card'+(isDone?' boss-done':'')+(x.c&&x.c!=='ok'?' dlc-k-row-'+(x.c==='nb'?'nb':'unb'):'')+'" data-dlc-k="'+cdEsc(n)+'" data-ocean="'+(_dlcKOcean(x)?'1':'0')
    +'" data-filtered="0" data-s="'+cdEsc(s)+'" data-item-id="'+cdEsc(n)+'" data-item-visible="'+cdEsc(vis)+'" data-item-hidden="'+cdEsc(hid)+'">'
    +'<div class="record-rail"><div class="record-img dlc-k-img'+(img?' dlc-k-hasimg':'')+'"><span class="record-tag">DLC</span><span class="crosshair" aria-hidden="true"></span>'
    +'<div class="boss-done-badge">BESIEGT</div>'+(x.w?favBtn('boss',x.w):'')
    +(img?'<div class="boss-img-wrap"><img class="boss-img" src="'+cdEsc(img)+'" alt="'+cdEsc(deT(n))+'" width="512" height="512" loading="lazy" decoding="async"></div>'
      :'<div class="dlc-k-gl" aria-hidden="true"><b>'+cdEsc(n.charAt(0).toUpperCase())+'</b></div>')+'</div></div>'
    +'<div class="record-body"><div class="ct">'+cdEsc(deT(n))+(x.c&&x.c!=='ok'?' '+_dlcFlag(x.c,x.q):'')+'</div>'
    +(dz.h?'<div class="record-desig">'+dz.h+'</div>':'')
    +'<div class="boss-sum">'+chips+'</div>'
    +'<div class="boss-actions"><button type="button" class="defeat-btn'+(isDone?' on':'')+'" aria-pressed="'+(isDone?'true':'false')+'" onclick="_dlcKToggle(\''+sn+'\')">'
    +(isDone?'✓ Besiegt':'Als besiegt markieren')+'</button></div></div>'
    +'<details class="item-more boss-more"><summary onclick="this.parentElement.removeAttribute(\'data-srch-open\')"><span class="boss-more-lbl">Details &amp; Hinweise</span></summary>'
    +'<div class="item-more-body boss-more-body"><dl class="datagrid dlc-k-dg">'+rows+'</dl>'
    +(x.w?'<div class="dlc-k-more-l">'+cdGoLink('bosses',x.w,'In der Bossliste')+'</div>':'')+'</div></details></div>';
}
function _dlcKGarden(g,isDone){
  const id='g'+g.n,bad=g.bc!=='ok',bs=[].concat(g.b||[]),N=DLC_GARDEN.length;
  const s=[g.name,bs.join(' '),g.reward,bad?(g.bq||'GameRant'):'','gruppe',g.n].join(' ').toLowerCase();
  return '<div class="card cd-spot dlc-kg'+(isDone?' is-done':'')+'" data-gid="'+id+'" data-item-id="'+id+'" data-s="'+cdEsc(s)+'">'
    +'<div class="dlc-kg-h"><span class="dlc-kg-n" aria-hidden="true">'+cdEsc(deT(g.n))+'</span><div class="dlc-kg-t"><h4 class="ct">'+cdEsc(deN(g.name))+'</h4>'
    +'<span class="dlc-kg-sub">Gruppe '+cdEsc(deT(g.n))+' von '+N+'</span></div></div>'
    +'<div><span class="dlc-kg-l">Bosse</span><div class="dlc-kg-bl">'+bs.map(b=>cdGoLink('bosses',b,b,'dlc-kg-b'+(bad?' dlc-kg-b--unb':''))).join('')
    +(bad?_dlcFlag('unb',g.bq||'GameRant'):'')+'</div></div>'
    +'<p class="dlc-kg-rw"><span class="dlc-kg-l">Belohnung</span>'+cdEsc(deT(g.reward))+'</p>'
    +cdCheck({key:DLC_K_GARTEN,id:id,title:'Gruppe geschafft',checked:isDone})+'</div>';
}
/* Zustand nachziehen, ohne neu zu rendern: Karten, Knöpfe, Fortschritt, Pillen-Zähler, Filter (Aufruf nach jedem Klick und beim Öffnen der Seite) */
function _dlcKSync(){
  const root=document.getElementById('dlc-b-bosse');if(!root)return;
  const isD=_dlcKDoneFn(),grid=document.getElementById('dlc-boss-grid'),f=_dlcKF;
  let n=0,open=0,shown=0;
  root.querySelectorAll('#dlc-boss-grid .dlc-k-card').forEach(c=>{
    const x=DLC_BOSSES.find(b=>b.name===c.dataset.dlcK);if(!x)return;
    const d=isD(x);if(d)n++;else open++;
    c.classList.toggle('boss-done',d);
    const b=c.querySelector('.defeat-btn');
    if(b){b.classList.toggle('on',d);b.setAttribute('aria-pressed',d?'true':'false');b.textContent=d?'✓ Besiegt':'Als besiegt markieren';}
    const ok=(f.st==='all'||(f.st==='done')===d)&&(f.grp==='all'||c.dataset.ocean==='1');
    c.dataset.filtered=ok?'0':'1';c.classList.toggle('hide',!ok);if(ok)shown++;
  });
  const set=(id,h)=>{const e=document.getElementById(id);if(e)e.innerHTML=h;};
  set('dlc-k-prog',cdProg(n,DLC_BOSSES.length,n+' von '+DLC_BOSSES.length+' besiegt'));
  const pn=(v,c)=>{const e=root.querySelector('[data-cd-pills="dlc-k-st"] .cd-pill[data-v="'+v+'"] .cd-pill-n');if(e)e.textContent=c;};
  pn('open',open);pn('done',n);
  const em=document.getElementById('dlc-k-empty');if(em)em.hidden=shown>0;
  if(grid)_reapplyActiveSearch(grid);
  const gd=cdCheckGet(DLC_K_GARTEN);let g=0;
  root.querySelectorAll('.dlc-kg').forEach(c=>{
    const d=gd.has(c.dataset.gid);if(d)g++;c.classList.toggle('is-done',d);
    const i=c.querySelector('.cd-check-in');if(i&&i.checked!==d)i.checked=d;
  });
  set('dlc-g-prog',cdProg(g,DLC_GARDEN.length,g+' von '+DLC_GARDEN.length+' Gruppen geschafft'));
}
/* „Als besiegt markieren“: alle DLC-Bosse in cd_r2_dlc_bosse (getrennt von cd_bosses der Bossseite) */
function _dlcKToggle(name){
  const x=DLC_BOSSES.find(b=>b.name===name);if(!x)return;
  cdCheckSet(DLC_K_BOSSE,x.name,!cdCheckGet(DLC_K_BOSSE).has(x.name));
  _dlcKSync();
}
/* 8 Bosse und Garten der Prüfungen (Abschnitt dlc-b-bosse, Besitz: kampf) */
function _dlcSecBosse(){
  const N=DLC_BOSSES.length,isD=_dlcKDoneFn(),done=DLC_BOSSES.filter(isD).length,nOcean=DLC_BOSSES.filter(_dlcKOcean).length,gd=cdCheckGet(DLC_K_GARTEN),f=_dlcKF;
  let b='<div class="sec-stats dlc-k-stats"><div class="sec-stat"><span class="sec-stat-val">'+N+'</span><span class="sec-stat-lbl">Bosse und Gegner</span></div>'
    +'<div class="sec-stat"><span id="dlc-k-prog">'+cdProg(done,N,done+' von '+N+' besiegt')+'</span><span class="sec-stat-lbl">besiegt</span></div></div>';
  b+='<div class="dlc-k-notes">'+_dlcList(DLC_BOSS_NOTES,'dlc-list--note')+'</div>';
  b+='<div class="dlc-k-bar">'+cdPills([{v:'all',t:'Alle',n:N,on:f.st==='all'},{v:'open',t:'Offen',n:N-done,on:f.st==='open'},{v:'done',t:'Besiegt',n:done,on:f.st==='done'}],{name:'dlc-k-st',label:'Bosse nach Fortschritt filtern'})
    +(nOcean?cdPills([{v:'all',t:'Alle Orte',on:f.grp==='all'},{v:'ocean',t:'Großer Ozean (th.gl)',n:nOcean,on:f.grp==='ocean'}],{name:'dlc-k-grp',label:'Bosse nach Ort filtern'}):'')+'</div>';
  b+='<div class="grid" id="dlc-boss-grid">'+DLC_BOSSES.map(x=>_dlcKCard(x,isD(x))).join('')+'</div>';
  b+='<p class="dlc-k-empty" id="dlc-k-empty" hidden>Keine Bosse in dieser Auswahl.</p>';
  b+='<div class="dlc-k-sub"><h3 class="dlc-k-h">Garten der Prüfungen</h3><span id="dlc-g-prog">'+cdProg(DLC_GARDEN.filter(g=>gd.has('g'+g.n)).length,DLC_GARDEN.length,'Gruppen geschafft')+'</span></div>';
  b+=_dlcFacts(DLC_GARDEN_RULES);
  b+='<div class="dlc-kg-grid">'+DLC_GARDEN.map(g=>_dlcKGarden(g,gd.has('g'+g.n))).join('')+'</div>';
  b+='<div class="dlc-k-notes">'+_dlcList([DLC_GARDEN_NOTE],'dlc-list--note')+'</div>';
  return {title:'Bosse und Garten der Prüfungen',lead:'Gegner aus den DLC-Questreihen, teils mit bekannten Namen aus dem Hauptspiel, und die '+DLC_GARDEN.length+' Gruppen im Garten der Prüfungen mit Belohnung.',icon:'☠',
    chips:[{v:DLC_BOSSES.length,t:'Bosse und Gegner',c:'ice'},{v:DLC_GARDEN.length,t:'Gruppen im Garten'},{t:'Lumen Longsword als Abschluss',c:'gold'}],body:b,flat:true,
    after:function(){
      _dlcKSync();
      const sec=document.getElementById('sec-dlc-kampf');
      if(sec&&!sec._dlcKObs&&window.MutationObserver){sec._dlcKObs=new MutationObserver(()=>{if(sec.classList.contains('active'))_dlcKSync();});sec._dlcKObs.observe(sec,{attributes:true,attributeFilter:['class']});}
    }};
}
document.addEventListener('cd-pills',e=>{
  const d=e.detail;if(!d)return;
  if(d.name==='dlc-k-st')_dlcKF.st=d.value||'all';else if(d.name==='dlc-k-grp')_dlcKF.grp=d.value||'all';else return;
  _dlcKSync();
});
document.addEventListener('cd-check',e=>{if(e.detail&&e.detail.key===DLC_K_GARTEN)_dlcKSync();});
/* 9 Burgen, Wohnen, Verwaltung, Soziales (Abschnitt dlc-b-leben, Besitz: sammeln) */
function _dlcSecLeben(){
  const HOMES=_dlcA(()=>DLC_HOMES);
  const gruppen=[...new Set(DLC_LIVING.map(x=>x.g))];
  let b=gruppen.map(g=>_dlcH(g)+'<ul class="dlc-list dlc-list--rows">'+DLC_LIVING.filter(x=>x.g===g).map(x=>'<li><b>'+cdEsc(deT(x.t))+'</b> '+_dlcV(x.d)+'</li>').join('')+'</ul>').join('');
  if(HOMES.length)b+=_dlcH('Wohnsitze ('+HOMES.length+')')+_dlcSCards(HOMES.map(x=>_dlcSCard({name:x.name,de:x.de,c:x.c,q:x.q,glyph:'⌂',
    s:[x.name,_dlcP(x.where),_dlcP(x.how),_dlcP(x.note)].join(' '),
    rows:[['Ort',_dlcCell(x.where,true)],['Erwerb',_dlcCell(x.how,true)],['Hinweis',_dlcCell(x.note)]]})));
  b+='<p class="dlc-p">Camp-Ausbau und Voraussetzungen: '+cdGoLink('camp','','Graumähnen-Camp')+'</p>';
  b+='<p class="dlc-p">Flirten, Kandidaten, Antrag und Scheidung im Überblick: '+cdGoLink('romanze','','Romanze & Ehe')+'</p>';
  return {title:'Burgen, Wohnen, Verwaltung und Soziales',lead:'Zwei gestaltbare Burgen, freies Bauen, Einrichtungen pachten, Ehe, Feste und Würfelspiel.',icon:'⌂',
    chips:gruppen.map(g=>({t:g})),body:b};
}
/* ===== DLC-A (Ausrüstung, Arbeiter gear): Karten wie auf den Seiten Waffen und Rüstungen =====
   Waffen und Rüstungen nutzen _wepCardHtml/_armorCardHtml (dieselben Karten wie die Vorbildseiten, ohne Stern, mit .map-pin-btn).
   Weitere Ausrüstung, Accessoire und Abyss-Kerne sind .card im selben Aufbau (Kopf, .ct, .cm, .crows/.crow, details.item-more).
   Filter: cdPills name "dlc-gear" blendet Gruppen (.dlc-a-grp) per hidden aus und setzt data-filtered auf deren Karten (Suche respektiert das). */
const DLC_A_GLYPH={'Abyss-Ausrüstung':'⧫','Taucher-Zubehör':'◎','Wagenausrüstung':'⚙','Haustier-Ausrüstung':'✦','Reittier-Ausrüstung':'♞','Werkzeug':'⚒','Ausrüstung':'✦'};
function _dlcA_row(l,v,cls){return '<div class="crow"><span class="cl">'+cdEsc(deT(l))+'</span><span class="cv'+(cls?' '+cls:'')+'">'+v+'</span></div>';}
/* Erster Wert mit Vermerk (c unb/nb) in x, sonst null; für den sichtbaren Hinweis an eingeklappten Zeilen. */
function _dlcA_bad(x){if(x==null)return null;if(Array.isArray(x)){for(const y of x){const b=_dlcA_bad(y);if(b)return b;}return null;}const o=_dlcObj(x);return o.c&&o.c!=='ok'?o:null;}
/* Kopf einer bildlosen Karte: Akzentleiste und Glyphe wie die bildlose Waffenkarte (grad = optionaler Verlauf, svg = fertiges Symbol). */
function _dlcA_hd(glyph,svg,grad){
  return '<div class="dlc-a-hd2"'+(grad?' style="background:'+grad+'"':'')+'>'+(svg||'<i class="cd-g" aria-hidden="true">'+cdEsc(deT(glyph||'✦'))+'</i>')+'</div>';
}
/* Bildkopf 90 px wie auf den Vorbildseiten (Klassen statt Inline-Style), mit Rückfall: kaputtes Bild blendet den Kopf aus. */
function _dlcA_img(src,alt){
  return '<div class="dlc-a-img"><img src="'+cdEsc(src)+'" width="78" height="78" loading="lazy" decoding="async" alt="'+cdEsc(deT(alt||''))+'" onerror="this.parentElement.style.display=\'none\'"></div>';
}
/* Mehrere Icons eines Sammeleintrags (DLC_SET_IMGS) im 90-px-Kopf: höchstens 5 Icons à 44 px, Rest als „+N“; Tooltip/alt = Itemname.
   Kaputtes Icon wird entfernt; sind alle weg, blendet sich der Kopf aus. */
function _dlcA_set(list){
  const max=5,shown=list.slice(0,max),rest=list.length-shown.length;
  return '<div class="dlc-a-img dlc-a-set">'+shown.map(x=>'<img src="'+cdEsc(x[1])+'" width="44" height="44" loading="lazy" decoding="async" alt="'+cdEsc(deT(x[0]))+'" title="'+cdEsc(deT(x[0]))+'"'
      +' onerror="var p=this.parentElement;this.remove();if(p&&!p.querySelector(\'img\'))p.style.display=\'none\'">').join('')
    +(rest>0?'<span class="dlc-a-more" title="'+cdEsc(deT(list.slice(max).map(x=>x[0]).join(', ')))+'">+'+rest+'</span>':'')+'</div>';
}
/* Video-Knopf wie auf der Seite Abyss-Kerne (_r2b13CoreCard), wenn CORE_VIDS[name] existiert */
function _dlcA_vid(n){
  if(typeof CORE_VIDS==='undefined'||!CORE_VIDS[n])return '';
  return '<button type="button" class="r2b13-vid dlc-a-vid" aria-label="Video-Vorschau '+cdEsc(deT(n))+'" title="Video-Vorschau" onmouseenter="showCoreVid(event,\''+escJsStr(n)+'\')" onmouseleave="hideCoreVid()" onclick="showCoreVid(event,\''+escJsStr(n)+'\')"><span aria-hidden="true">▶</span><span class="r2b13-vid-t">Vorschau</span></button>';
}
/* Gemeinsame Karte: o = {id,s,vis,hid,head,name,tags,rows,more,pin:{n,src,t},go} */
function _dlcA_card(o){
  return '<div class="card cd-spot dlc-a-card" data-filtered="0" data-s="'+cdEsc(String(o.s).toLowerCase())+'" data-item-id="'+cdEsc(o.id)+'" data-item-hidden="'+cdEsc(o.hid||'')+'" data-item-visible="'+cdEsc(String(o.vis||'').toLowerCase())+'">'
    +o.head+'<div class="ct">'+deN(o.name)+'</div><div class="cm">'+o.tags+'</div><div class="crows">'+o.rows+(o.more||'')+'</div>'
    +(o.go?'<div class="dlc-a-go">'+o.go+'</div>':'')
    +'<button class="map-pin-btn" onclick="showMapLoc(\''+escJsStr(o.id)+'\',\''+escJsStr(o.pin)+'\',\''+escJsStr(o.pt)+'\')">'+foBtn(o.id)+'</button></div>';
}
/* Aufklapper „Quelle / Notiz“ wie auf den Vorbildseiten; flag = sichtbarer Vermerk in der Kopfzeile, wenn drinnen etwas unbestätigt oder nicht belegt ist. */
function _dlcA_more(label,rows,flag,id){
  return '<details class="item-more"'+(id?' id="'+cdEsc(id)+'"':'')+'><summary onclick="this.parentElement.removeAttribute(\'data-srch-open\')">'+cdEsc(deT(label))+(flag?' '+_dlcFlag(flag.c,flag.q):'')+'</summary><div class="item-more-body">'+rows+'</div></details>';
}
/* Weitere Ausrüstung (DLC_GEAR_EXTRA): Art als Etikett, Slot/Charakter/Werte als Zeilen, Erhalt und Voraussetzung im Aufklapper. */
function _dlcA_extraCard(g,img){
  const kind=_dlcP(g.kind),base=kind.replace(/\s*\(.*$/,''),slot=_dlcV(g.slot),chr=_dlcV(g.char),st=_dlcV(g.stats),src=_dlcV(g.source),req=_dlcV(g.req);
  const vis=[g.name,g.de,kind,_dlcP(g.slot),_dlcP(g.char),_dlcP(g.stats)].join(' ');
  const hid=[_dlcP(g.source),_dlcP(g.req),g.q].filter(Boolean).join(' ');
  const bad=_dlcA_bad(g.source)||_dlcA_bad(g.req);
  let rows=(slot?_dlcA_row('Slot',slot):'')+(chr?_dlcA_row('Charakter',chr):'')+_dlcA_row('Werte',st||'<span class="dlc-nb">nicht belegt</span>');
  const more=_dlcA_more(req?'Erhalt / Voraussetzung':'Erhalt',_dlcA_row('Erhalt',src||'<span class="dlc-nb">nicht belegt</span>','dlc-a-sm')+(req?_dlcA_row('Voraussetzung',req,'dlc-a-sm'):''),bad);
  const set=img?_dlcSetImgs(g.name):[];
  return _dlcA_card({id:g.name,s:[vis,hid,set.map(x=>x[0]).join(' '),'dlc'].join(' '),vis:vis,hid:hid,
    head:set.length?_dlcA_set(set):img?_dlcA_img(img,g.name):_dlcA_hd(DLC_A_GLYPH[base]),
    name:_dlcName(g),tags:'<span class="tag tx">'+cdEsc(deT(kind))+'</span>'+_dlcA_vid(g.name),rows:rows,more:more,pin:_dlcP(g.source),pt:'Ausrüstung · '+kind});
}
function _dlcA_accCard(a){
  const badge=a.type==='Ring'?'tw':a.type==='Necklace'?'tr':a.type==='Earring'?'tg':'tx';
  const hid=[a.source,a.notes].filter(Boolean).join(' ');
  return _dlcA_card({id:a.name,s:[a.name,a.type,a.effect,a.source,a.notes,'dlc '+a.dlc].join(' '),vis:[a.name,a.type,a.effect].join(' '),hid:hid,
    head:a.icon?_dlcA_img(SYNTH_CDN+a.icon,a.name):_dlcA_hd('',accTypeIcon(a.type),accTypeGrad(a.type)),name:cdEsc(deN(a.name)),
    tags:'<span class="tag '+badge+'">'+cdEsc(deT(a.type))+'</span>'+_dlcTag(a),
    rows:_dlcA_row('Effekt',cdEsc(deT(a.effect)),'dlc-a-eff')+_dlcA_more('Quelle / Notiz',_dlcA_row('Quelle',cdEsc(deT(a.source)),'dlc-a-sm')+(a.notes?_dlcA_row('Notiz',cdEsc(deT(a.notes)),'dlc-a-sm dlc-a-dim'):'')),
    pin:a.source,pt:'Accessoire · '+a.type});
}
function _dlcA_coreCard(c){
  const m=(typeof R2B13_SLOT!=='undefined'&&R2B13_SLOT[c.slot])||{g:'⧫',t:c.slot||''};
  const hid=c.source||'';
  return _dlcA_card({id:c.name,s:[c.name,c.effect,c.source,c.slot,slotDe(c.slot),'dlc '+c.dlc].join(' '),vis:[c.name,c.effect,m.t].join(' '),hid:hid,
    head:CORE_IMGS[c.name]?_dlcA_img(CORE_IMGS[c.name],c.name):_dlcA_hd(m.g),name:cdEsc(deN(c.name)),tags:'<span class="tag tx">'+cdEsc(deT(m.t))+'</span>'+_dlcTag(c)+_dlcA_vid(c.name),
    rows:_dlcA_row('Effekt',cdEsc(deT(c.effect)),'dlc-a-eff')+_dlcA_more('Quelle',_dlcA_row('Quelle',cdEsc(deT(c.source)),'dlc-a-sm')),
    pin:c.source,pt:'Abyss-Kern · '+(m.t||'')});
}
function _dlcA_hdr(tag,glyph,title,n,go){
  return '<div class="dlc-a-hd">'+(glyph?'<i class="cd-g" aria-hidden="true">'+cdEsc(deT(glyph))+'</i>':'')+'<'+tag+' class="sub-t dlc-a-t">'+cdEsc(deT(title))+'</'+tag+'><span class="dlc-a-n">'+n+'</span>'+(go||'')+'</div>';
}
/* 10 Neue DLC-Ausrüstung (datengetrieben aus WEAPONS/ARMOR) (Abschnitt dlc-b-ausruestung, Besitz: gear) */
function _dlcSecGear(){
  const G=_dlcGear(),nGear=G.w.length+G.a.length+G.x.length+G.k.length+G.e.length;
  let b=cdNote({h:_dlcList(DLC_GEAR_NOTES,'dlc-list--note')},{kind:'info',title:'Zum Stand der DLC-Ausrüstung'});
  const gearNames=new Set(G.w.map(w=>w.name));
  const tools=DLC_GEAR_TOOLS.filter(t=>!gearNames.has(t));
  if(tools.length)b+=cdNote({h:'Offiziell neu sind im Kampf einsetzbare Alltagswerkzeuge: '+tools.map(t=>'<b>'+cdEsc(deT(t))+'</b> ('+cdEsc(deT(DLC_GEAR_TOOLS_DE[t]||''))+')').join(', ')+'. '+_dlcV({v:'Werte, Fundort und Waffentyp',c:'nb'})},{kind:'info',title:'Kampf-Alltagswerkzeuge'});
  b+='<p class="dlc-p dlc-a-link">Alle Einträge tragen auf den Seiten '+cdGoLink('weapons','','Waffen')+' und '+cdGoLink('armor','','Rüstungen')+' das Etikett <span class="tag tdlc">DLC</span>.</p>';
  if(!nGear)return {title:'Neue DLC-Ausrüstung',lead:'Alle im Wiki als DLC-Inhalt gekennzeichneten Waffen, Rüstungen, Accessoires und Abyss-Kerne sowie weitere Ausrüstung, dazu Vorbesteller-Set und Twitch-Drops.',icon:'†',flat:true,
    chips:[],body:b+cdNote('Im Datenbestand ist noch keine Waffe und keine Rüstung als DLC-Inhalt gekennzeichnet. Sobald die Einträge stehen, erscheinen sie hier automatisch.',{kind:'info',title:'Noch keine Einträge'})};
  const nW=G.w.length,nA=G.a.length,nX=G.x.length+G.k.length+G.e.length;
  b+=cdPills([{v:'all',t:'Alle',n:nW+nA+nX,on:true},{v:'w',t:'Waffen',g:'†',n:nW},{v:'a',t:'Rüstungen',g:'◈',n:nA},{v:'x',t:'Weitere',g:'✦',n:nX}].filter(p=>p.v==='all'||p.n>0),{name:'dlc-gear',label:'DLC-Ausrüstung filtern',wrap:true,cls:'dlc-a-pills'});
  if(nW)b+='<section class="ruin-region dlc-a-grp" data-grp="w">'+_dlcA_hdr('h3','†','Waffen',nW)+'<div class="grid dlc-a-grid" id="dlc-wep-grid">'+G.w.map(w=>_wepCardHtml(w,false,{dlc:true})).join('')+'</div></section>';
  if(nA){
    const ord=typeof ARMOR_TYPE_ORDER!=='undefined'?ARMOR_TYPE_ORDER:[];
    const arm=G.a.slice().sort((p,q)=>(ord.indexOf(p.type)-ord.indexOf(q.type))||deN(p.name).localeCompare(deN(q.name),'de'));
    b+='<section class="ruin-region dlc-a-grp" data-grp="a">'+_dlcA_hdr('h3','◈','Rüstungen',nA)+'<div class="grid dlc-a-grid" id="dlc-arm-grid">'+arm.map(a=>_armorCardHtml(a,false,{dlc:true})).join('')+'</div></section>';
  }
  if(nX){
    b+='<section class="ruin-region dlc-a-grp" data-grp="x">'+_dlcA_hdr('h3','✦','Weitere Ausrüstung',nX);
    const sub=(id,title,n,cards,go)=>'<section class="ruin-region dlc-a-sub">'+_dlcA_hdr('h4','',title,n,go)+'<div class="grid dlc-a-grid" id="dlc-ext-'+id+'">'+cards+'</div></section>';
    if(G.x.length)b+=sub('acc','Accessoires',G.x.length,G.x.map(_dlcA_accCard).join(''),'<span class="dlc-a-gol">'+cdGoLink('accessories','','Auf der Seite Accessoires')+'</span>');
    if(G.k.length)b+=sub('cores','Abyss-Kerne',G.k.length,G.k.map(_dlcA_coreCard).join(''),'<span class="dlc-a-gol">'+cdGoLink('cores','','Auf der Seite Abyss-Ausrüstung')+'</span>');
    const order=[],by={};
    G.e.forEach(g=>{const base=_dlcP(g.kind).replace(/\s*\(.*$/,'')||'Weitere';if(!by[base]){by[base]=[];order.push(base);}by[base].push(g);});
    order.forEach(base=>{
      const list=by[base],all=_dlcAllImg(list,g=>_dlcImg(g.name));
      let title=base;
      if(base==='Ausrüstung'){const ps=[...new Set(list.map(g=>(/\(([^)]*)\)/.exec(_dlcP(g.kind))||[])[1]).filter(Boolean))];if(ps.length)title=base+' ('+ps.join(', ')+')';}
      b+=sub('x-'+cdSlug(base),title,list.length,list.map(g=>_dlcA_extraCard(g,all?_dlcImg(g.name):'')).join(''));
    });
    b+='</section>';
  }
  return {title:'Neue DLC-Ausrüstung',lead:'Alle im Wiki als DLC-Inhalt gekennzeichneten Waffen, Rüstungen, Accessoires und Abyss-Kerne sowie weitere Ausrüstung, dazu Vorbesteller-Set und Twitch-Drops.',icon:'†',flat:true,
    chips:[{v:G.w.length,t:'Waffen',c:'ice'},{v:G.a.length,t:'Rüstungen',c:'ice'}].concat(G.x.length?[{v:G.x.length,t:'Accessoires'}]:[],G.k.length?[{v:G.k.length,t:'Abyss-Kerne'}]:[],G.e.length?[{v:G.e.length,t:'Weitere'}]:[]),body:b};
}
/* Filter der Gruppen (Pillen „dlc-gear“): Gruppe per hidden aus, Karten data-filtered=1, damit die Suche sie nicht zurückholt */
document.addEventListener('cd-pills',e=>{
  const d=e.detail;if(!d||d.name!=='dlc-gear')return;
  const root=document.getElementById('dlc-root-ausruestung');if(!root)return;
  const v=d.value||'all';
  root.querySelectorAll('.dlc-a-grp').forEach(g=>{
    const ok=v==='all'||g.dataset.grp===v;
    g.hidden=!ok;
    g.querySelectorAll('[data-s]').forEach(el=>{el.dataset.filtered=ok?'0':'1';if(ok)el.classList.remove('hide');});
  });
  const si=document.getElementById('si'),q=((si&&si.value)||'').trim();
  _collapseEmptyGroups(root,false);
  if(q){_reapplyActiveSearch(root);_collapseEmptyGroups(root,true);}
});
/* Großansicht per Klick aufs Bild wie auf den Vorbildseiten (deren Klick-Handler kennt nur die eigenen Raster) */
document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey)return;
  const t=e.target;
  if(!t||!t.closest||t.closest('#card-focus')||t.closest('a,button,input,select,textarea,label,summary'))return;
  const area=t.tagName==='IMG'?t:(t.firstElementChild&&t.children.length===1&&t.firstElementChild.tagName==='IMG'?t:null);
  if(!area)return;
  const card=area.closest('.card');
  if(!card||!card.closest('#dlc-root-ausruestung')||card.classList.contains('hide'))return;
  openCardFocus(card);
});
/* 11 Was noch offen ist (Abschnitt dlc-b-offen, Besitz: sammeln) */
function _dlcSecOffen(){
  return {title:'Was noch offen ist',lead:'Diese Punkte sind gesucht, aber nicht belegt. Stand 24.12.2026, Spielversion 2.07.03.',icon:'?',tone:'warn',
    chips:[{v:DLC_OPEN.length,t:'offene Punkte',c:'warn'}],body:'<ol class="dlc-ol">'+DLC_OPEN.map(x=>'<li>'+cdEsc(deT(x))+'</li>').join('')+'</ol>'};
}
/* Kopf je Ansicht (Fundament, Orchestrator). part leer = Übersicht. Szenen-Schlüssel aus SCENES (d09):
   Übersicht roadmap (Schiff mit Kliff, Damiane, Oongka über dem Wasser), Kampf cl-bosses (Queen Stoneback Crab; der DLC hat
   die Scrap Metal Queen Stoneback Crab), Ausrüstung cl-weapons, Quests q-faction (Graumähnen-Lager; DLC-Questreihen sind
   Graumähnen-Fraktionsquests), Sammeln mg-angeln (Steg mit Ruderboot, Startseiten-Kachel „Herstellen & Sammeln“). */
const DLC_HEAD_SCENES={dlc:['roadmap'],kampf:['cl-bosses'],ausruestung:['cl-weapons'],quests:['q-faction','q-side'],sammeln:['mg-angeln']};
function _dlcHead(part){
  const P=part?DLC_PARTS[part]:null,G=_dlcGear(),nGear=G.w.length+G.a.length+G.x.length+G.k.length+G.e.length;
  const PART_STATS={kampf:[[DLC_BOSSES.length,'Bosse und Gegner'],[DLC_GARDEN.length,'Gruppen im Garten']],
    ausruestung:[[G.w.length,'Waffen'],[G.a.length,'Rüstungsteile'],[G.x.length+G.k.length+G.e.length,'Weitere Ausrüstung']],
    quests:[[DLC_QUESTS.length,'Questreihen'],[DLC_QUESTS.reduce((n,q)=>n+(Array.isArray(q.steps)?q.steps.filter(Boolean).length:0),0),'Schritte erfasst']],
    sammeln:[[DLC_SHIP_PARTS.length,'Schiffsteile'],[new Set(DLC_SHIP_PARTS.map(p=>p.type)).size,'Typen']]};
  /* Szenen (K1): kein eigenes DLC-Bild vorhanden, daher Motive, die die Vorbildseiten derselben Kategorie nutzen. */
  return P?cdHero({kicker:'Erster DLC · '+P.res,title:'Charting the Unknown',sub:P.sub,glyph:'⚓',tone:'ice',stats:PART_STATS[part],
      scene:{keys:DLC_HEAD_SCENES[part]||[]},cls:'dlc-hero dlc-hero--'+part})
    :cdHero({kicker:'Erster DLC · erschienen am 29.10.2026',title:'Charting the Unknown',scene:{keys:DLC_HEAD_SCENES.dlc},cls:'dlc-hero',
    sub:'Schiffe, Pywels Großer Ozean mit unerschlossenen Inseln, Tauchen, Unterwasser-Reittiere, neue Questreihen, der Garten der Prüfungen, Burgen und Ehe: alles Neue aus dem DLC an einem Ort.',
    glyph:'⚓',tone:'ice',stats:[[DLC_SHIPS.length,'Schiffe'],[DLC_ISLANDS.length,'Inseln benannt'],[DLC_GARDEN.length,'Gruppen im Garten'],[nGear,'DLC-Ausrüstung im Wiki']]});
}
/* Wegweiser der Übersicht in die DLC-Seiten der anderen Kategorien (Besitz: sammeln). Kacheln wie auf der Startseite (so-tile / r2b11-t):
   Glyphe der Kategorie, Kategorie, Titel, Anzahl, Eisblau als Akzent. Einheit = Beschriftung der Kennzahl im Kopf der Teilseite. */
const _DLC_S_WEGE={kampf:'Bosse und Gegner',ausruestung:'Ausrüstungen im Wiki',quests:'Questreihen',sammeln:'Schiffsteile'};
function _dlcSecWege(){
  return '<div class="dlcs-wege" role="list" aria-label="Charting the Unknown in den anderen Kategorien">'+Object.keys(DLC_PARTS).map(p=>{
    const D=DLC_PARTS[p],r=typeof RESSORT_BY_ID!=='undefined'?RESSORT_BY_ID[p]:null;
    return '<a role="listitem" class="so-tile dlcs-t cd-spot" href="'+cdGoHref(D.sec,'')+'" data-go="'+D.sec+'">'
      +'<span class="so-tile-g" aria-hidden="true"><i class="cd-g">'+cdEsc(deT(r&&r.glyph||'⚓'))+'</i></span>'
      +'<span class="so-tile-body"><span class="so-tile-en dlcs-k">'+cdEsc(deT(D.res))+'</span>'
      +'<span class="so-tile-top"><b class="so-tile-n dlcs-tt">'+cdEsc(deT(D.t||D.res))+'</b><span class="so-tile-c dlcs-n">'+_dlcPartCount(p)+'</span></span>'
      +'<span class="so-tile-d">'+cdEsc(deT(_DLC_S_WEGE[p]||''))+'</span></span>'
      +'<span class="dlcs-arr" aria-hidden="true">'+cdIcon('go')+'</span></a>';
  }).join('')+'</div>';
}
/* Sprungleiste: Teilseite = Übersicht + die anderen Teilseiten; Übersicht = eigene Abschnitte, dann Wegweiser */
function _dlcJump(part,B){
  if(part)return '<nav class="dlc-jump" aria-label="Weitere DLC-Bereiche">'+cdGoLink('dlc','','DLC-Übersicht: Schiffe, Inseln, Tauchen','dlc-jl')
    +Object.keys(DLC_PARTS).filter(p=>p!==part).map(p=>cdGoLink(DLC_PARTS[p].sec,'','DLC · '+DLC_PARTS[p].res,'dlc-jl')).join('')+'</nav>';
  return '<nav class="dlc-jump" aria-label="Abschnitte dieser Seite">'+B.map(x=>cdGoLink('dlc',x.id,x.title,'dlc-jl')).join('')+'</nav>'+_dlcSecWege();
}
function _dlcLegend(){
  return cdNote({h:'Belegt heißt: offizielle Notes von Pearl Abyss oder mindestens zwei unabhängige Guides. <span class="dlc-unb">Grau mit Vermerk '+_dlcFlag('unb')+'</span> nennt nur eine Quelle, <span class="dlc-nb">'+_dlcFlag('nb')+'</span> heißt gesucht, aber nichts gefunden. Item-, Orts-, Boss- und Questnamen stehen in der englischen Spielschreibweise.'},{kind:'info',title:'So liest du die Seite'});
}
function _dlcFoot(){
  const M=DLC_META;
  return cdSrc(DLC_SOURCES.map(s=>({t:s.t,url:s.url})),'Quellen')+'<p class="cd-src dlc-checked">Geprüft am '+cdEsc(deT(M.checked))+(M.recheck&&M.recheck!==M.checked?' (einzelne Seiten erneut am '+cdEsc(deT(M.recheck))+')':'')+'.</p>';
}
/* Bei einem Sprung in einen Unterpunkt ermittelt Chrome die Höhe der langen
   DLC-Karte teils erst nach dem Fokus. Nur diesen Sprung nachführen, solange
   der Fokus dort bleibt. Die erste eigene Eingabe beendet die Korrektur. */
function _dlcThemenFokus(e){
  const kopf=e.target, ziel=kopf.parentElement;
  if(!kopf.matches('summary')||!ziel.matches('details.item-more[id^="th-"]')||!window.cdMotion||typeof ResizeObserver!=='function')return;
  const root=e.currentTarget;
  requestAnimationFrame(()=>{
    if(!ziel.classList.contains('cd-flash')||document.activeElement!==kopf)return;
    const abbruch=new AbortController();
    const beobachter=new ResizeObserver(()=>{
      if(document.activeElement!==kopf||!ziel.open||!root.closest('.sec.active'))return ende();
      if(Math.abs(ziel.getBoundingClientRect().top-cdMotion.headerOffset())>4)cdMotion.scrollTo(ziel,{immediate:true});
    });
    function ende(){beobachter.disconnect();abbruch.abort();}
    for(const ev of ['wheel','touchstart','pointerdown','keydown'])window.addEventListener(ev,ende,{passive:true,capture:true,signal:abbruch.signal});
    beobachter.observe(root);
    setTimeout(ende,1000);
  });
}
/* Sammelt die Abschnitte der Ansicht. Reihenfolge = Reihenfolge auf der Übersicht. Ein Abschnitt steht auf der
   Teilseite, deren DLC_PARTS[..].keys seinen Schlüssel enthält, sonst auf der Übersicht (nie doppelt). */
function renderDlc(part){
  const P=part?DLC_PARTS[part]:null;if(part&&!P)return;
  const root=document.getElementById(P?'dlc-root-'+part:'dlc-root');if(!root)return;
  if(typeof DLC_META==='undefined'){root.innerHTML=cdNote('Die Daten dieser Seite (data/d12-dlc.js) konnten nicht geladen werden. Bitte die Seite neu laden.',{kind:'warn'});return;}
  const SECS=[['zugang',_dlcSecZugang],['schiffe',_dlcSecSchiffe],['teile',_dlcSecTeile],['inseln',_dlcSecInseln],['tauchen',_dlcSecTauchen],
    ['reittiere',_dlcSecReittiere],['quests',_dlcSecQuests],['bosse',_dlcSecBosse],['leben',_dlcSecLeben],['ausruestung',_dlcSecGear],['offen',_dlcSecOffen]];
  const partOf={};Object.keys(DLC_PARTS).forEach(p=>DLC_PARTS[p].keys.forEach(k=>{partOf[k]=p;}));
  const B=SECS.filter(([k])=>P?partOf[k]===part:!partOf[k])
    .map(([k,f])=>{const o=Object.assign({id:'dlc-b-'+k,tone:'ice',cls:'dlc-fold'},f(),P?{open:true}:{}),z=(P&&o.flat?_thFolds:_thFlach)('dlc-'+k);
      if(z)o.body=(typeof o.body==='function'?o.body():o.body||'')+z;return o;});
  const flats=B.filter(o=>P&&o.flat),folds=B.filter(o=>!(P&&o.flat));
  let h=_dlcHead(part)+_dlcJump(part,B)+_dlcLegend();
  h+=flats.map(o=>'<section class="dlc-flat" id="'+cdEsc(o.id)+'" aria-label="'+cdEsc(deT(_dlcPlain(o.title)))+'">'+(typeof o.body==='function'?o.body():o.body||'')+'</section>').join('');
  if(folds.length)h+='<div class="cd-folds dlc-folds">'+folds.map(o=>cdFold(Object.assign({},o,{s:o.s!=null?o.s:o.title+' '+_dlcPlain(typeof o.body==='function'?'':o.body)}))).join('')+'</div>';
  h+=_dlcFoot();
  root.innerHTML=h;
  if(!P)root.addEventListener('focusin',_dlcThemenFokus);
  _dlcIslandsProg();
  B.forEach(o=>{if(typeof o.after==='function')try{o.after(root);}catch(e){console.warn('DLC after',e);}});
}
document.addEventListener('cd-check',e=>{if(e.detail&&e.detail.key===DLC_KEY_ISLANDS)_dlcIslandsProg();});

// ===== WEAPONS =====
let _wepPage=0; const WEP_PER=40;
/* DR-A3: Kopf (Szene, Kacheln, Wegweiser) und Typ-Pillen mit Anzahl, je einmal; Zahlen aus WEAPONS gerechnet */
let _drA3Cnt=null;
function _drA3Init(){
  if(!_drA3Cnt){
    _drA3Cnt={};
    WEAPONS.forEach(w=>{_drA3Cnt[w.type]=(_drA3Cnt[w.type]||0)+1;});
  }
  if(!document.getElementById('dr-head-weapons')){
    drMount('weapons',drHead({kicker:'Ausrüstung',title:'Waffen',glyph:'†',tone:'gold',scene:['cl-weapons'],
      sub:'Alle Waffen mit Werten, Fundort und Verfeinerung.',
      stats:[[WEAPONS.length,'Waffen'],[Object.keys(_drA3Cnt).length,'Typen'],[WEAPONS.filter(w=>w.source&&w.source.trim()).length,'mit Quelle']],
      links:[['armor','Rüstungen'],['items','Waffen-Upgrade & Refinement','wt-upgrade'],['dyes','Färbemittel'],['dlc-ausruestung','DLC · Ausrüstung']]}));
  }
  if(!document.querySelector('.dr-pillrow[data-dr-for="wf-type"]')){
    drSelPillsMount('wf-type',{label:'Waffen nach Typ filtern',count:v=>v===''?WEAPONS.length:(_drA3Cnt[v]||0)});
  }
}
function changeWepPage(d){
  _wepPage=Math.max(0,_wepPage+d);
  renderWeapons();
  const s=document.getElementById('sec-weapons'); if(s){ if(window.cdMotion)cdMotion.scrollTo(s,{immediate:true}); else s.scrollIntoView({block:'start'}); }
}
/* ===== ITK (Itemkarte im Spielstil, 03.11.2026): Werteblock für Waffen, Rüstungen und Accessoires =====
   Liest nur vorhandene Felder. Der effect-Text wird in Hauptwert + Wertezeilen zerlegt; was kein Muster trifft, bleibt
   wortgetreu als Textzeile stehen. Der Schalter +0/+10 erscheint nur, wenn die Notiz beide Stufen nennt UND ihr +10-Wert
   dem angezeigten Wert entspricht. Umschalten über einen gemeinsamen Klick-Listener (kein Neu-Rendern). */
const ITK_LBL=[
  [/^(atk|attack|angriff)$/i,'Angriff','atk'],
  [/^(def|defense|verteidigung)$/i,'Verteidigung','def'],
  [/^hp$/i,'HP','hp'],
  [/^(atk spd|attack speed)$/i,'Angriffstempo'],
  [/^move speed$/i,'Bewegungstempo'],
  [/^crit(ical)? rate$/i,'Krit.-Rate'],
  [/^crit$/i,'Krit.'],
  [/^stamina-regen$/i,'Ausdauer-Regen'],
  [/^lightning resist(ance)?$/i,'Blitz-Resistenz']
];
const ITK_MAT={plate:'Platte',leather:'Leder',cloth:'Stoff',chainmail:'Kettenhemd'};
function _itkLbl(raw){const t=String(raw).trim();for(const [re,de,k] of ITK_LBL)if(re.test(t))return {l:de,k:k||''};return {l:t,k:''};}
function _itkParse(eff){
  let s=String(eff||'').trim(),full=false;
  if(/\s*\(\+10\)\s*$/.test(s)){full=true;s=s.replace(/\s*\(\+10\)\s*$/,'');}
  const out={mat:'',stats:[],text:[],uniq:[],full};
  s.split(/[,;]\s*(?![^()]*\))/).map(x=>x.trim()).filter(Boolean).forEach(t=>{
    let m;
    if(/\s\(\+10\)$/.test(t)){out.full=true;t=t.replace(/\s*\(\+10\)$/,'');}
    if((m=/^Unique\b\s*(?:'([^']+)')?\s*:\s*(.+)$/i.exec(t))){out.uniq.push({n:m[1]||'',t:m[2]});return;}
    if(ITK_MAT[t.toLowerCase()]){out.mat=ITK_MAT[t.toLowerCase()];return;}
    if((m=/^(.+?)\s*([+\-−]\s?\d[\d.,]*\s?(?:%|\/s)?)$/.exec(t))&&/[a-zäöü]/i.test(m[1])){const L=_itkLbl(m[1]);out.stats.push({l:L.l,k:L.k,v:m[2].replace(/^([+\-−])\s+/,'$1')});return;}
    if((m=/^([+\-−]\d[\d.,]*\s?(?:%|\/s)?)\s+([A-Za-zÄÖÜäöü].*)$/.exec(t))){const L=_itkLbl(m[2]);out.stats.push({l:L.l,k:L.k,v:m[1]});return;}
    if((m=/^(.+?)\s*\bLv\.?\s?(\d+(?:\s?-\s?\d+)?)\s*(\(.+\))?$/i.exec(t))){const L=_itkLbl(m[1]);out.stats.push({l:L.l,k:L.k,v:'Lv. '+m[2]+(m[3]?' '+m[3]:'')});return;}
    if((m=/^([A-Za-zÄÖÜäöü][A-Za-zÄÖÜäöü .\-]*?)\s+(\d[\d.,]*\s?(?:%|\/s)?)$/.exec(t))){const L=_itkLbl(m[1]);out.stats.push({l:L.l,k:L.k,v:m[2]});return;}
    out.text.push(t);
  });
  return out;
}
/* Stufenwerte aus der Notiz (nur die belegten Formate der Daten) */
function _itkRefWeapon(w){
  const n=String(w.notes||''),v=w.def!=null?w.def:w.atk;
  const m=/(?:ATK|DEF) nach Refinement: \+0 = (\d+), \+10 = (\d+)/.exec(n)||/Defense \+0 = (\d+)\s*…\s*\+10 = (\d+)/.exec(n)||/\+0\s?=\s?(\d+)\s*…\s*\+10\s?=\s?(\d+)/.exec(n);
  return m&&v!=null&&+m[2]===+v?{v0:+m[1],v10:+m[2]}:null;
}
function _itkRefArmor(a,stats){
  const m=/Def \+0: (\d+)(?:, Atk \+0: (\d+))?; Höchststufe \(\+10\): (?:Def )?(\d+)(?:, Atk (\d+))?/.exec(String(a.notes||''));
  if(!m)return null;
  const num=k=>{const s=stats.find(x=>x.k===k);return s?+String(s.v).replace(/[^\d]/g,''):null;};
  const r={};
  if(+m[3]===num('def'))r.def={v0:+m[1],v10:+m[3]};else return null;
  if(m[2]!=null&&m[4]!=null&&+m[4]===num('atk'))r.atk={v0:+m[2],v10:+m[4]};
  return r;
}
/* o: {main:{l,v,ref,html,na}, lvl:bool, rows:[{l,h}|{l,v,ref}], text:[], sub:{l,t}, flag:html} */
function _itkHtml(o){
  const val=(v,r)=>r?`<span class="itk-v" data-v0="${r.v0}" data-v10="${r.v10}">${r.v10}</span>`:cdEsc(v);
  const mn=o.main,hasRef=!!(mn&&mn.ref)||(o.rows||[]).some(x=>x.ref);
  let h='<div class="itk" data-l="10">';
  if(mn){
    const mv=mn.html!=null?mn.html:val(String(mn.v).replace(/^\+/,''),mn.ref);
    h+=`<div class="itk-main"><span class="itk-ml">${cdEsc(deT(mn.l))}${o.lvl?'<span class="itk-lvl" title="Wert bei voller Verfeinerung (+10)">+10</span>':''}</span><span class="itk-mv${mn.na?' is-na':''}">${mv}</span></div>`;
    if(mn.ref)h+=`<span class="itk-up">+${mn.ref.v10-mn.ref.v0} durch Verfeinerung</span>`;
    if(o.flag)h+=`<div class="itk-flag">${o.flag}</div>`;
  }
  const rows=o.rows||[];
  if(rows.length){
    h+=(mn?'<div class="itk-sep" aria-hidden="true"></div>':'')+'<dl class="itk-rows">';
    rows.forEach(r=>{h+=`<div class="itk-r"><dt>${cdEsc(deT(r.l))}</dt><dd>${r.h!=null?r.h:val(r.v,r.ref)}</dd></div>`;});
    h+='</dl>';
  }
  (o.text||[]).forEach(t=>{h+=`<p class="itk-tx">${cdEsc(deT(t))}</p>`;});
  if(o.sub)h+=`<div class="itk-sep" aria-hidden="true"></div><div class="itk-sub">${cdEsc(deT(o.sub.l))}</div><p class="itk-sk">${cdEsc(deT(o.sub.t))}</p>`;
  (o.uniq||[]).forEach(u=>{h+=`<div class="itk-sep" aria-hidden="true"></div><div class="itk-sub">Einzigartiger Effekt${u.n?' · '+cdEsc(deT(u.n)):''}</div><p class="itk-sk">${cdEsc(deT(u.t))}</p>`;});
  if(hasRef)h+='<div class="itk-foot"><span class="itk-fl" aria-hidden="true">Verfeinerungsstufe</span><div class="itk-ref" role="group" aria-label="Verfeinerungsstufe"><button type="button" aria-pressed="false" data-l="0">+0</button><button type="button" aria-pressed="true" data-l="10">+10</button></div></div>';
  return h+'</div>';
}
/* Werteblock aus einem effect-Text (Rüstungen, Accessoires); prefer = Reihenfolge der Hauptwert-Schlüssel */
function _itkFromEffect(eff,prefer,refFn,flag){
  const p=_itkParse(eff),refs=refFn?refFn(p.stats):null;
  let mi=-1;for(const k of prefer){mi=p.stats.findIndex(s=>s.k===k);if(mi>=0)break;}
  const main=mi>=0?p.stats[mi]:null,rest=p.stats.filter((s,i)=>i!==mi);
  const rows=[];
  if(p.mat)rows.push({l:'Material',v:p.mat});
  rest.forEach(s=>rows.push({l:s.l,v:s.v,ref:refs&&s.k&&refs[s.k]?refs[s.k]:null}));
  if(!main&&!rows.length&&!p.uniq.length)return _itkHtml({text:[String(eff||'')],flag});
  return _itkHtml({main:main?{l:main.l,v:main.v,ref:refs&&refs[main.k]||null}:null,lvl:p.full,rows,text:p.text,uniq:p.uniq,flag});
}
function _itkSock(n){return n>0?`<span class="itk-sock" role="img" aria-label="${n} Abyss-Sockel">${'<i></i>'.repeat(n)}</span>`:'keine';}
document.addEventListener('click',function(e){
  const b=e.target.closest&&e.target.closest('.itk-ref button');if(!b)return;
  const box=b.closest('.itk'),l=b.dataset.l;
  box.querySelectorAll('.itk-ref button').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
  box.querySelectorAll('.itk-v').forEach(v=>{v.textContent=v.dataset['v'+l];});
  box.dataset.l=l;
});
/* Waffenkarte als reine Funktion (renderWeapons und DLC-Ausrüstung nutzen sie). Werteblock seit 03.11.2026 als ITK. */
function _wepItk(w,o){
  const v=w.def!=null?w.def:w.atk,dlc=!!(o&&o.dlc);
  const ref=v!=null&&!w.val_q?_itkRefWeapon(w):null;
  let flag='';
  if(w.val_q&&v!=null)flag=dlc?_dlcFlag('unb',w.val_q):'<i class="dlc-flag" title="'+cdEsc('Wert nur laut '+w.val_q)+'">unbestätigt</i>';
  const mainHtml=v==null?'<span class="dm">nicht erfasst</span>':(w.val_q&&dlc&&!w.val_part?'<span class="dlc-unb">'+v+'</span>':null);
  const crit=w.crit!=null?cdEsc(w.crit):(w.crit_none?'<span class="dm" title="Diese Waffe führt laut questlog.gg und gaming.tools kein Critical-Rate-Feld (Stand 07.09.2026)">kein Crit-Stat</span>':'<span class="dm" title="Wert noch nicht recherchiert">nicht erfasst</span>');
  const slots=w.slots!=null?_itkSock(+w.slots):'<span class="dm" title="Wert noch nicht recherchiert">nicht erfasst</span>';
  const bi=w.built_in&&w.built_in.trim()&&w.built_in.trim()!=='–'?w.built_in:'';
  return _itkHtml({main:{l:w.def!=null?'Verteidigung':'Angriff',v,ref,html:mainHtml,na:v==null},rows:[{l:'Krit.',h:crit},{l:'Abyss-Sockel',h:slots}],sub:bi?{l:'Eingebaute Cores',t:bi}:null,flag});
}
function _wepCardHtml(w,wasOpen,o){
    const sourceText=w.source&&w.source.trim()?w.source:'Sammelimport';
    const s=[w.name,w.type,sourceText,w.built_in,w.notes,w.dlc?'dlc '+w.dlc:''].join(' ').toLowerCase();
    const hidden=[sourceText,w.notes].filter(Boolean).join(' ');
    const visible=[w.name,w.type,w.built_in,w.def,w.atk,w.crit,w.slots].filter(v=>v!==undefined&&v!==null&&v!=='').join(' ').toLowerCase();
    const show=true;
    const src=sourceText!=='Sammelimport'?sourceText:'<span class="tag tx" title="Sammelimport — Quelle nicht recherchiert">Sammelimport</span>';
    const alt=(w.name||'Waffe-Icon').replace(/"/g,'&quot;');
    return `<div class="card${show?'':' hide'}" data-filtered="${show?'0':'1'}" data-s="${s}" data-item-id="${escHtml(w.name)}" data-item-hidden="${escHtml(hidden)}" data-item-visible="${escHtml(visible)}">
      ${WEAPON_IMGS[w.name]?`<div style="display:flex;justify-content:center;align-items:center;margin:-14px -15px 12px -15px;height:90px;border-radius:calc(var(--radius) - 2px) calc(var(--radius) - 2px) 0 0;border-bottom:1px solid var(--bdr);background:linear-gradient(135deg,#131313,#0e0e0e)"><img src="${WEAPON_IMGS[w.name]}" onerror="if(_fexFb(this))return;this.parentElement.style.display='none'" loading="lazy" decoding="async"${o&&o.dlc?'':' width="78" height="78"'} alt="${deT(alt)}" style="height:78px;width:78px;object-fit:contain;filter:drop-shadow(0 2px 8px rgba(0,0,0,.7))"></div>`:`<div${o&&o.dlc?'':' class="dra3-ph"'} style="display:flex;align-items:center;gap:10px;margin:-14px -15px 12px -15px;padding:10px 14px;border-radius:calc(var(--radius) - 2px) calc(var(--radius) - 2px) 0 0;border-bottom:1px solid var(--bdr);background:linear-gradient(90deg,rgba(224,69,53,.07) 0%,transparent 70%)">${wTypeIcon(w.type)}</div>`}
      <div class="ct">${deN(w.name)}</div>
      <div class="cm"><span class="tag tx">${deT(w.type)}</span>${_dlcTag(w)}</div>
      <div class="crows"><div class="itk-face">${o&&o.dlc?'':'<div class="dra3-vals">'}
        <div class="crow"><span class="cl">${w.def!=null?'DEF':'ATK'}</span><span class="cv">${o&&o.dlc&&w.val_q&&(w.atk!=null||w.def!=null)?(w.val_part?'<span class="atk">'+(w.def!=null?w.def:w.atk)+'</span> '+_dlcFlag('unb',w.val_q):'<span class="dlc-unb">'+(w.def!=null?w.def:w.atk)+' '+_dlcFlag('unb',w.val_q)+'</span>'):(w.def!=null?'<span class="atk">'+w.def+'</span>':(w.atk!=null?'<span class="atk">'+w.atk+'</span>':'<span class="dm">–</span>'))+(w.val_q&&(w.atk!=null||w.def!=null)?' <i class="dlc-flag" title="'+cdEsc('Wert nur laut '+w.val_q)+'">unbestätigt</i>':'')}</span></div>
        <div class="crow"><span class="cl">Crit</span><span class="cv">${w.crit!=null?'<span class="crt">'+w.crit+'</span>':(w.crit_none?'<span class="dm" title="Diese Waffe führt laut questlog.gg und gaming.tools kein Critical-Rate-Feld (Stand 07.09.2026)" style="font-size:var(--fs-11)">kein Crit-Stat</span>':'<span class="dm" title="Wert noch nicht recherchiert" style="font-size:var(--fs-11)">nicht erfasst</span>')}</span></div>
        <div class="crow"><span class="cl">Slots</span><span class="cv">${w.slots!=null?w.slots:'<span class="dm" title="Wert noch nicht recherchiert" style="font-size:var(--fs-11)">nicht erfasst</span>'}</span></div>${o&&o.dlc?'':'</div>'}
        ${w.built_in?`<div class="crow"><span class="cl">Built-in Cores</span><span class="cv" style="font-size:var(--fs-11)">${deT(w.built_in)}</span></div>`:''}
        </div><div class="itk-fx">${_wepItk(w,o)}</div>
        <details class="item-more"${wasOpen?' open':''}>
          <summary onclick="this.parentElement.removeAttribute('data-srch-open')">Quelle / Notiz</summary>
          <div class="item-more-body">
            <div class="crow"><span class="cl">Quelle</span><span class="cv" style="font-size:var(--fs-11)">${src}</span></div>
            ${w.notes?`<div class="crow"><span class="cl">Notiz</span><span class="cv" style="font-size:var(--fs-11);color:var(--dim)">${w.notes}</span></div>`:''}
          </div>
        </details>
      </div>
      <button class="map-pin-btn" onclick="showMapLoc('${escJsStr(w.name)}','${escJsStr(w.source)}','Waffe — ${w.type}')">${foBtn(w.name)}</button>${o&&o.dlc?'<button type="button" class="map-pin-btn dlc-a-jump" onclick="waffeZeigeTeil(\''+escJsStr(w.name)+'\')">Auf der Seite Waffen</button>':''}
    </div>`;
}
function renderWeapons(){
  _drA3Init();
  const f=document.getElementById('wf-type').value;
  const si=document.getElementById('si');
  const savedOpenState=_snapshotOpenItemDetails(document.getElementById('weapon-tb'));
  const q=((si&&si.value)||'').trim().toLowerCase();
  const searching=!!q;
  const qF=_fold(q);
  const total=f?WEAPONS.filter(w=>w.type===f).length:WEAPONS.length,nq=_nGruppen([qF]);
  const pages=Math.max(1,Math.ceil(total/WEP_PER));
  if(_wepPage>=pages)_wepPage=pages-1;
  if(_wepPage<0)_wepPage=0;
  const start=_wepPage*WEP_PER, end=start+WEP_PER;
  let fi=-1;
  let shown=0;
  document.getElementById('weapon-tb').innerHTML=WEAPONS.map(w=>{
    const passFilter=!f||w.type===f;
    const sourceText=w.source&&w.source.trim()?w.source:'Sammelimport';
    const s=[w.name,w.type,sourceText,w.built_in,w.notes,w.dlc?'dlc '+w.dlc:''].join(' ').toLowerCase();
    const hidden=[sourceText,w.notes].filter(Boolean).join(' ');
    const visible=[w.name,w.type,w.built_in,w.def,w.atk,w.crit,w.slots].filter(v=>v!==undefined&&v!==null&&v!=='').join(' ').toLowerCase();
    let show=false;
    if(passFilter){ if(searching){show=_specHit(_foldS(s),nq);} else {fi++;show=(fi>=start&&fi<end);} }
    if(show)shown++;
    // Nicht angezeigte Waffen (andere Seite, Typfilter, kein Suchtreffer) nur als leere Platzhalter: data-s bleibt fuer die
    // Sektions-Chips erhalten, der Aufbau von 500 Karten je Eingabe entfaellt (Pi: ca. 500 ms je Tastendruck).
    if(!show)return `<div class="card hide" data-filtered="1" data-s="${s}" data-item-id="${escHtml(w.name)}"></div>`;
    return _wepCardHtml(w,savedOpenState[w.name]==='1');
  }).join('');
  if(searching){const cnt=document.getElementById('scnt');if(cnt)cnt.textContent=shown+' Treffer';}
  const pg=document.getElementById('weapon-pager');
  if(pg){
    if(searching||pages<=1){ pg.innerHTML=''; }
    else {
      const shownEnd=Math.min(end,total);
      pg.innerHTML=`<button class="wpg-btn"${_wepPage<=0?' disabled':''} onclick="changeWepPage(-1)">‹ Zurück</button><span class="wpg-info">${start+1}–${shownEnd} von ${total} Waffen · Seite ${_wepPage+1}/${pages}</span><button class="wpg-btn"${_wepPage>=pages-1?' disabled':''} onclick="changeWepPage(1)">Weiter ›</button>`;
    }
  }
  drSelSync('wf-type');
}

// Slot-Typ deutsch anzeigen. Der Datenwert bleibt englisch: Filter-value,
// CORES-Daten und saemtliche Vergleiche auf den Slot haengen daran.
const slotDe=s=>SLOT_DE[s]||s||'';
// ===== R2-B13 (Redesign 2, 21.10.2026): Abyss-Ausrüstung, Abyss-Synthese, Färbemittel =====
// Karten statt Tabelle/Dropdown, Filter als Pillen (cdPills), Rezepte als Formel A + B → C mit Stufenfarben.
// Alle Texte wortgetreu aus CORES / WITCH_SYNTHESIS / DYES; Datenfelder unverändert. Gedankenstriche aus den
// Daten werden nur in der Anzeige zu " · " (data-s behält den Originaltext). Hilfen mit Präfix _r2b13.
const _r2b13Dash=s=>String(s==null?'':s).replace(/\s+—\s+/g,' · ').replace(/—/g,'-');
const R2B13_SLOT={Weapon:{t:'Waffe',g:'⚔',k:'w'},Armor:{t:'Rüstung',g:'⛨',k:'a'},Both:{t:'Waffe/Hand/Fuß',g:'✦',k:'b'}};
const R2B13_ROMAN=['','I','II','III','IV','V'];
function _r2b13Kind(t){return /reduction|reduktion/i.test(String(t||''))?'def':cdFxKind(t);}
function _r2b13Silver(n){n=+n||0;return n.toLocaleString('de-DE')+' Silber';}
function _r2b13SlotChip(slot){const m=R2B13_SLOT[slot];return m?`<span class="r2b13-slot r2b13-slot--${m.k}" title="Slot-Typ"><i class="cd-g" aria-hidden="true">${m.g}</i>${escHtml(deT(m.t))}</span>`:'';}
// Hero einmal je Seite in seinen Platzhalter setzen (die Kennzahlen zählen beim ersten Besuch hoch)
function _r2b13Hero(id,o,extra){const el=document.getElementById(id);if(!el||el.firstChild)return;let h=cdHero(o);if(extra)h=h.replace(/<\/header>$/,extra+'</header>');el.innerHTML=h;}

// ---------- Abyss-Ausrüstung ----------
// Stufen-Werte passiver Stat-Cores (CORE_TIERS, verifiziert questlog.gg + Fextralife): als Leiter mit Balken.
function _r2b13Tiers(name){
  const t=CORE_TIERS[name];if(!t)return '';
  const fmt=v=>t.lv?'Lv.'+v:''+v;
  if(t.single!=null)return `<div class="r2b13-ladder is-single" aria-label="Stufen-Wert"><span class="r2b13-ladder-l">Stufe</span><span class="r2b13-rung r2b13-t--g" style="--p:100%"><b>${escHtml(deT(t.stat))}</b><span>${fmt(t.single)}</span></span></div>`;
  const mx=Math.max(...t.vals);
  return `<div class="r2b13-ladder" aria-label="Stufen-Werte"><span class="r2b13-ladder-l">Stufen-Werte · ${escHtml(deT(t.stat))}</span>${t.vals.map((v,i)=>`<span class="r2b13-rung r2b13-t--${i+1}" style="--p:${Math.round(v/mx*100)}%"><b>${R2B13_ROMAN[i+1]}</b><span>${fmt(v)}</span></span>`).join('')}</div>`;
}
function _r2b13Greater(c){
  const isRampaging=/^Rampaging\b/.test(c.name);
  const isGreater=/^Greater\b/.test(c.name)||(/Greater/.test(c.source||'')&&!isRampaging);
  if(isRampaging)return {chip:'<span class="r2b13-badge r2b13-badge--g">Wütend</span>',note:cdNote('Rampaging-Core (im dt. Spiel „Wütend“): wahrscheinlich Alias des gleichnamigen „Greater“-Cores (dessen deutscher Name ebenfalls „Wütende …“ lautet); als eigene Reihe nicht belegt',{kind:'info',cls:'r2b13-note-sm'})};
  if(isGreater)return {chip:'<span class="r2b13-badge r2b13-badge--g" title="Greater-Core: nur per Spezial-Synthese (~4%), mit Haltbarkeit; zerbricht und ist nicht reparierbar">Greater · Spezial-Synthese</span>',note:''};
  return {chip:'',note:''};
}
function _r2b13CoreCard(c,wasOpen){
  const m=R2B13_SLOT[c.slot]||R2B13_SLOT.Both;
  const ico=CORE_IMGS[c.name],vid=CORE_VIDS[c.name];
  const pm=/^(.*?)[.\s]*?\s([\d.]+)\s+Silber\s*$/.exec(c.effect||'');
  const eff=_r2b13Dash(pm?pm[1].replace(/\.\s*$/,''):c.effect);
  const src=_r2b13Dash(c.source).replace(/\s+-\s+(?=\D)/g,' · '),sp=_locSplit(src,150);
  const gr=_r2b13Greater(c);
  const s=[c.name,c.effect,c.source,c.slot,slotDe(c.slot)].join(' ').toLowerCase();
  const gem=ico?`<img src="${escHtml(ico)}" data-cdn="${escHtml(CORE_IMGS_CDN[c.name]||'')}" width="52" height="52" loading="lazy" decoding="async" alt="" onerror="if(this.dataset.cdn&&this.src!==this.dataset.cdn){this.src=this.dataset.cdn;}else{this.parentNode.classList.add('no-img');this.remove();}">`:'';
  return `<article class="r2b13-core cd-spot r2b13-k--${m.k}" data-slot="${escHtml(c.slot)}" data-go-id="${escHtml(cdSlug(c.name))}" data-s="${escHtml(s)}" data-item-id="${escHtml(c.name)}" data-item-visible="${escHtml([c.name,eff,sp.head,m.t].join(' '))}" data-item-hidden="${escHtml(sp.rest)}">
    <header class="r2b13-core-hd"><span class="r2b13-gem${ico?'':' no-img'}" aria-hidden="true" data-r="${cdFxKind(c.effect)==='neutral'?'◈':'⧫'}">${gem}</span>
      <div class="r2b13-core-t"><h4 class="r2b13-core-n">${escHtml(deN(c.name))}</h4><div class="r2b13-core-tags">${gr.chip}${_dlcTag(c)}${pm?`<span class="r2b13-price">${escHtml(deT(pm[2]))} Silber</span>`:''}</div></div>
      ${vid?`<button type="button" class="r2b13-vid" aria-label="Video-Vorschau ${escHtml(deN(c.name))}" title="Video-Vorschau" onmouseenter="showCoreVid(event,'${escJsStr(c.name)}')" onmouseleave="hideCoreVid()" onclick="showCoreVid(event,'${escJsStr(c.name)}')"><span aria-hidden="true">▶</span><span class="r2b13-vid-t">Vorschau</span></button>`:''}
    </header>
    <div class="r2b13-core-fx">${cdFx(eff,{split:false,bare:true,kind:_r2b13Kind(eff)})}</div>
    ${_r2b13Tiers(c.name)}${gr.note}
    <div class="r2b13-core-src"><span class="r2b13-lbl">${cdIcon('pin')}Quelle</span><p>${escHtml(deT(sp.head))}</p>${sp.rest?`<details class="item-more r2b13-more"${wasOpen?' open':''}><summary onclick="this.parentElement.removeAttribute('data-srch-open')">Ganze Quelle</summary><div class="item-more-body"><p>${escHtml(deT(sp.rest))}</p></div></details>`:''}</div>
  </article>`;
}
const R2B13_CORE_GRPS=[{slot:'Weapon',t:'Waffen-Cores',sub:'nur Waffen-Slot'},{slot:'Both',t:'Waffe, Handschuhe, Schuhe',sub:'passt in Waffe und Rüstung'},{slot:'Armor',t:'Rüstungs-Cores',sub:'nur Rüstungs-Slot'}];
function renderCores(){
  const sel=document.getElementById('cf-slot'),root=document.getElementById('core-tb');if(!root)return;
  const f=(sel&&sel.value)||'';
  const n=k=>CORES.filter(c=>c.slot===k).length;
  _r2b13Hero('r2b13-cores-hero',{kicker:'Abyss Gear',title:'Effekt, Quelle und Slot jeder Abyss-Ausrüstung',sub:'Kerne aus dem Abyss, gesockelt in Waffe oder Rüstung. Filter nach Slot-Typ, Stufen-Werte direkt an der Karte.',
    region:'The Abyss',glyph:'⧫',scene:{keys:['cores','reg-the-abyss'],region:'The Abyss'},stats:[[CORES.length,'Abyss Cores'],[n('Weapon'),'Waffen-Slot'],[n('Armor'),'Rüstungs-Slot'],[n('Both'),'Waffe/Hand/Fuß']]});
  const pills=document.getElementById('r2b13-core-pills');
  if(pills&&!pills.firstChild){
    pills.innerHTML=cdPills([{v:'',t:'Alle',n:CORES.length,on:!f},{v:'Weapon',t:'Waffe',g:'⚔',n:n('Weapon')+n('Both'),on:f==='Weapon'},{v:'Armor',t:'Rüstung',g:'⛨',n:n('Armor')+n('Both'),on:f==='Armor'},{v:'Both',t:'Nur Waffe/Hand/Fuß',g:'✦',n:n('Both'),on:f==='Both'}],{name:'r2b13-slot',label:'Abyss-Cores nach Slot-Typ filtern',cls:'r2b13-slotpills'});
  }
  // "Both" (Waffe/Hand/Fuß) passt in Waffen UND in Handschuhe/Schuhe: Filter Waffe bzw. Rüstung schließt diese Cores nicht aus
  const show=c=>!f||c.slot===f||(c.slot==='Both'&&(f==='Weapon'||f==='Armor'));
  const open=_r2b13OpenSnap(root);
  let shown=0;
  root.innerHTML=R2B13_CORE_GRPS.map(g=>{
    const list=CORES.filter(c=>c.slot===g.slot&&show(c));if(!list.length)return '';
    shown+=list.length;const m=R2B13_SLOT[g.slot];
    return `<section class="r2b13-grp r2b13-k--${m.k}"><div class="r2b13-grp-hd"><i class="cd-g" aria-hidden="true">${m.g}</i><h3 class="sub-t r2b13-grp-t">${escHtml(deT(g.t))}</h3><span class="r2b13-grp-n">${list.length} · ${escHtml(deT(g.sub))}</span></div><div class="r2b13-core-grid">${list.map(c=>_r2b13CoreCard(c,open[c.name])).join('')}</div></section>`;
  }).join('');
  const cnt=document.getElementById('core-cnt');
  reapplySearch(root,cnt,shown);
  const si=document.getElementById('si'),q=((si&&si.value)||'').trim();
  if(q){const qF=_nGruppen([_fold(q)]);root.querySelectorAll('[data-s]:not(.hide)').forEach(el=>_openItemDetailsForSearch(el,qF));}
}
function _r2b13OpenSnap(root){const o={};root.querySelectorAll('[data-item-id] details.item-more[open]').forEach(d=>{if(d.dataset.srchOpen!=='1'){const k=d.closest('[data-item-id]');if(k)o[k.dataset.itemId]=1;}});return o;}
// Sprung-Links (a[data-go]) auf eine meiner Seiten: aktiven Filter vorher zurücksetzen, sonst fehlt das Ziel (Filter rendert nur Treffer)
function _r2b13ResetFilter(sec){
  const v=id=>document.getElementById(id);
  if(sec==='cores'){const s=v('cf-slot');if(s&&s.value){s.value='';const p=v('r2b13-core-pills');if(p)p.innerHTML='';renderCores();}}
  else if(sec==='synthesis'){const s=v('sf-tier'),c=v('sf-eff');if((s&&s.value)||(c&&c.checked)){if(s)s.value='';if(c)c.checked=false;const p=v('r2b13-tier-pills');if(p)p.innerHTML='';renderSynthesis();}}
  else if(sec==='dyes'){const s=v('dyes-cat');if(s&&s.value){s.value='';const p=v('r2b13-dye-pills');if(p)p.innerHTML='';renderDyes();}}
}
document.addEventListener('click',e=>{const a=e.target&&e.target.closest&&e.target.closest('a[data-go]');if(a&&/^(cores|synthesis|dyes)$/.test(a.dataset.go))_r2b13ResetFilter(a.dataset.go);},true);
document.addEventListener('cd-pills',e=>{
  const d=e.detail||{};
  if(d.name==='r2b13-slot'){const s=document.getElementById('cf-slot');if(s){s.value=d.value||'';renderCores();}}
  else if(d.name==='r2b13-tier'){const s=document.getElementById('sf-tier');if(s){s.value=d.value||'';renderSynthesis();}}
  else if(d.name==='r2b13-eff'){const c=document.getElementById('sf-eff');if(c){c.checked=(d.values||[]).length>0;renderSynthesis();}}
  else if(d.name==='r2b13-dye'){const s=document.getElementById('dyes-cat');if(s){s.value=d.value||'';renderDyes();}}
});

// ---------- Abyss-Synthese ----------
let _r2b13SynIdx=null;
function _r2b13Syn(){
  if(_r2b13SynIdx)return _r2b13SynIdx;
  const by={},fam={};
  WITCH_SYNTHESIS.forEach(c=>{by[c.name]=c;if(c.role!=='witch-other')(fam[c.family]=fam[c.family]||[]).push(c);});
  return _r2b13SynIdx={by,fam};
}
const _r2b13FamId=f=>'syn-'+cdSlug(f);
function _r2b13Ico(c,sz){return c&&c.icon?`<img src="${escHtml(SYNTH_CDN+c.icon)}" width="${sz}" height="${sz}" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.add('no-img');this.remove()">`:'';}
// Zutat als Marke: Core (Stufenfarbe + römische Stufe, Sprung zum Rezept) oder Material (neutral). Schlank: 1 bis 2 Elemente je Marke,
// "+" und "→" kommen aus CSS (mit Alternativtext für Screenreader).
function _r2b13Tok(part,selfFam,noQty){
  const m=/^(\d+)x\s+(.+)$/.exec(String(part).trim());if(!m)return `<span class="r2b13-tok is-mat" data-r="◆">${escHtml(deT(part))}</span>`;
  const c=_r2b13Syn().by[m[2]];
  const core=c&&c.role!=='witch-other';
  const cls='r2b13-tok '+(core?'is-core r2b13-t--'+(c.tier||0):'is-mat'),r=core?(c.roman||'✦'):'◆';
  const inner=(noQty?'':`<b>${escHtml(deT(m[1]))}×</b>`)+escHtml(deT(m[2]));
  if(core&&c.family!==selfFam){const id=_r2b13FamId(c.family);return `<a class="${cls}" data-r="${r}" href="${cdGoHref('synthesis',id)}" data-go="synthesis" data-goq="${escHtml(id)}" title="Zum Rezept: ${escHtml(deN(c.family))}">${inner}</a>`;}
  return `<span class="${cls}" data-r="${r}">${inner}</span>`;
}
function _r2b13Eq(recipe,selfFam,res,noQty){
  const parts=String(recipe||'').split(/\s+\+\s+/).filter(Boolean);
  return `<div class="r2b13-eq"><span class="r2b13-ins">${parts.map(p=>_r2b13Tok(p,selfFam,noQty)).join('')}</span>${res?`<span class="r2b13-res">${res}</span>`:''}</div>`;
}
function _r2b13Res(c){return `<span class="r2b13-tok is-res r2b13-t--${c.tier||0}" data-r="${c.roman||'✦'}">${escHtml(deN(c.name))}</span>`;}
function _r2b13Eff(c){return c.effect?cdFx(_r2b13Dash(c.effect),{split:false,kind:_r2b13Kind(c.effect)}):'<span class="r2b13-noeff">Effekt nicht erfasst</span>';}
// Blaupausen-Fundorte (15.11.2026): Daten in data/d18-synthese-blaupausen.js (SYNTH_BP je Familie, SYNTH_BP_DLC), erzeugt aus G:\Claude\Crimson-Wiki-Blaupausen
const R2B13_BPT={haendler:['⚖','Händler'],entsendung:['⚑','Entsendung'],quest:['❖','Quest'],drop:['☠','Beute'],truhe:['▣','Truhe'],sonstiges:['◇','Sonstiges'],unbekannt:['?','offen']};
function _r2b13BpData(fam){return (typeof SYNTH_BP!=='undefined'&&SYNTH_BP[fam])||null;}
function _r2b13BpText(b){return b?[b.bp,...b.q.map(q=>q.x)].join(' ')+' blaupause fundort':'';}
function _r2b13Bp(b){
  if(!b)return '';
  const li=q=>{const m=R2B13_BPT[q.t]||R2B13_BPT.sonstiges;return `<li class="r2b13-bp-q r2b13-bp--${escHtml(q.t)}${q.u?' is-u':''}"><span class="r2b13-bp-t"><i class="cd-g" aria-hidden="true">${m[0]}</i>${escHtml(m[1])}</span><span class="r2b13-bp-x">${escHtml(q.x)}${q.u?' <em class="r2b13-bp-u">unbestätigt</em>':''}</span></li>`;};
  return `<div class="r2b13-bp"><div class="r2b13-bp-hd"><span class="r2b13-lbl">${cdIcon('key')}Blaupause</span><span class="r2b13-bp-n">${escHtml(b.bp)}</span></div><ul class="r2b13-bp-l">${b.q.map(li).join('')}</ul></div>`;
}
function _r2b13FamCard(fam,items,match){
  const c0=items[0],chain=items.length>1,anyEff=items.some(c=>c.effect);
  const effs=new Set(items.map(c=>c.effect||''));const oneEff=effs.size===1;
  const bp=_r2b13BpData(fam);
  const s=(fam+' '+items.map(c=>[c.name,c.recipe,c.effect,c.slot,slotDe(c.slot)].filter(Boolean).join(' ')).join(' ')+' synthese familie '+_r2b13BpText(bp)).toLowerCase();
  const last=items[items.length-1];
  // Effekt je Stufe nur zeigen, wenn er sich von der (sichtbaren) Vorstufe unterscheidet: kein dreifach wiederholter Satz
  const effHere=(c,i)=>i===0||(c.effect||'')!==(items[i-1].effect||'')||!match(items[i-1]);
  const rows=chain?`<ol class="r2b13-chain">${items.map((c,i)=>`<li class="r2b13-step r2b13-t--${c.tier||0}${match(c)?'':' r2b13-off'}" data-go-id="${escHtml(cdSlug(c.name))}"><span class="r2b13-tn" aria-label="Stufe ${escHtml(deT(c.roman||''))}">${escHtml(deT(c.roman||'·'))}</span>${oneEff?_r2b13Eq(c.recipe,fam,_r2b13Res(c)):`<div class="r2b13-step-b">${_r2b13Eq(c.recipe,fam,_r2b13Res(c))}${effHere(c,i)?`<div class="r2b13-step-fx">${_r2b13Eff(c)}</div>`:''}</div>`}${c.price?`<span class="r2b13-price">${_r2b13Silver(c.price)}</span>`:''}</li>`).join('')}</ol>`
    :`<div class="r2b13-single${match(c0)?'':' r2b13-off'}" data-go-id="${escHtml(cdSlug(c0.name))}">${_r2b13Eq(c0.recipe,fam,_r2b13Res(c0))}</div>`;
  return `<article class="r2b13-fam cd-spot ${chain?'is-chain':'is-single'} r2b13-k--${(R2B13_SLOT[c0.slot]||{k:'n'}).k}" data-go-id="${_r2b13FamId(fam)}" data-s="${escHtml(s)}">
    <header class="r2b13-fam-hd"><span class="r2b13-fam-ico r2b13-t--${last.tier||0}${last.icon?'':' no-img'}" aria-hidden="true" data-r="⧫">${_r2b13Ico(last,44)}</span>
      <div class="r2b13-fam-t"><h4 class="r2b13-fam-n">${escHtml(deN(fam))}</h4><div class="r2b13-core-tags">${_r2b13SlotChip(c0.slot)}${chain?`<span class="r2b13-badge">${items.length} Stufen</span>`:''}${!chain&&c0.price?`<span class="r2b13-price">${_r2b13Silver(c0.price)}</span>`:''}</div></div></header>
    ${oneEff||!chain?`<div class="r2b13-fam-fx${anyEff?'':' is-none'}">${_r2b13Eff(chain?last:c0)}</div>`:''}
    ${rows}
    ${_r2b13Bp(bp)}
  </article>`;
}
// DLC-Blaupausen: Cores aus „Charting the Unknown“, deren Synthese-Rezept noch nicht im Baum steht
function _r2b13BpDlc(){
  if(typeof SYNTH_BP_DLC==='undefined'||!SYNTH_BP_DLC.length)return '';
  const cards=SYNTH_BP_DLC.map(d=>`<article class="r2b13-fam r2b13-bp-dlc cd-spot is-single" data-go-id="${_r2b13FamId(d.fam)}" data-s="${escHtml((d.fam+' '+deN(d.fam)+' dlc '+_r2b13BpText(d)).toLowerCase())}">
    <header class="r2b13-fam-hd"><span class="r2b13-fam-ico r2b13-t--0 no-img" aria-hidden="true" data-r="⚓"></span><div class="r2b13-fam-t"><h4 class="r2b13-fam-n">${escHtml(deN(d.fam))}</h4><div class="r2b13-core-tags"><span class="r2b13-badge">DLC</span></div></div></header>
    ${_r2b13Bp(d)}</article>`);
  return `<section class="r2b13-syn-grp"><div class="r2b13-grp-hd"><i class="cd-g" aria-hidden="true">⚓</i><h3 class="sub-t r2b13-grp-t">DLC-Blaupausen</h3><span class="r2b13-grp-n">${cards.length} Blaupausen · Synthese-Rezept noch nicht erfasst</span></div><div class="r2b13-syn-grid">${cards.join('')}</div></section>`;
}
function renderSynthesis(){
  const tf=document.getElementById('sf-tier');const tier=tf?tf.value:'';
  const ef=document.getElementById('sf-eff');const effOnly=!!(ef&&ef.checked);
  const {fam}=_r2b13Syn();
  const SYNTH_CORES=WITCH_SYNTHESIS.filter(c=>c.role!=='witch-other');
  _r2b13Hero('r2b13-syn-hero',{kicker:'Hexen-Werkstatt',title:'Aus zwei Cores wird einer',sub:'Reguläre Synthese hebt die Stufe, Spezial-Synthese würfelt den Typ. Darunter alle Rezepte als Formel, gefärbt nach Stufe.',
    region:'The Abyss',glyph:'⚗',scene:{keys:['synthesis','cl-sanctum','reg-the-abyss'],region:'The Abyss'}, /* R2 Abnahme: eigenes Bild (Sanctum der Hexen) statt desselben Abyss-Bilds wie die Nachbarseite */stats:[[SYNTH_CORES.length,'Synthese-Rezepte'],[Object.keys(fam).length,'Core-Familien'],[WITCH_SYNTHESIS.length-SYNTH_CORES.length,'Sonstiges bei der Hexe']]});
  _r2b13Guide();
  const tp=document.getElementById('r2b13-tier-pills');
  if(tp&&!tp.firstChild){
    const nt=t=>SYNTH_CORES.filter(c=>String(c.tier)===t).length;
    tp.innerHTML=cdPills([{v:'',t:'Alle Stufen',n:SYNTH_CORES.length,on:!tier},{v:'1',t:'Stufe I',n:nt('1'),on:tier==='1'},{v:'2',t:'Stufe II',n:nt('2'),on:tier==='2'},{v:'3',t:'Stufe III',n:nt('3'),on:tier==='3'},{v:'0',t:'Basis / Sonstige',n:nt('0'),on:tier==='0'}],{name:'r2b13-tier',label:'Synthese nach Stufe filtern',cls:'r2b13-tierpills'})
      // Effekt-Filter nur anbieten, solange es Rezepte ohne erfassten Effekt gibt (Stand 10/2026: alle 175 haben einen)
      +(SYNTH_CORES.some(c=>!c.effect)?cdPills([{v:'eff',t:'nur mit bekanntem Effekt',g:'✓',n:SYNTH_CORES.filter(c=>c.effect).length,on:effOnly}],{name:'r2b13-eff',multi:true,label:'Nur Cores mit bekanntem Effekt',cls:'r2b13-effpill'}):'');
  }
  const matchC=c=>(tier===''||String(c.tier)===tier)&&(!effOnly||!!c.effect);
  let shown=0;
  const order=Object.keys(fam).sort((a,b)=>a.localeCompare(b));
  const grp=(chain)=>order.filter(f=>(fam[f].length>1)===chain).map(f=>{
    const items=fam[f].slice().sort((a,b)=>(a.tier||0)-(b.tier||0));
    const n=items.filter(matchC).length;shown+=n;
    const card=_r2b13FamCard(f,items,matchC);
    return n?card:card.replace('class="r2b13-fam ','class="r2b13-fam hide ').replace(' data-s=',' data-filtered="1" data-s=');
  });
  const chains=grp(true),singles=grp(false);
  const vis=a=>a.filter(h=>!/class="r2b13-fam hide /.test(h)).length;
  const sec=(t,sub,g,cards)=>`<section class="r2b13-syn-grp${vis(cards)?'':' r2b13-off'}"><div class="r2b13-grp-hd"><i class="cd-g" aria-hidden="true">${g}</i><h3 class="sub-t r2b13-grp-t">${t}</h3><span class="r2b13-grp-n">${vis(cards)} ${vis(cards)===1?'Familie':'Familien'} · ${sub}</span></div><div class="r2b13-syn-grid">${cards.join('')}</div></section>`;
  const host=document.getElementById('synth-grid');
  host.innerHTML=sec('Stufen-Ketten I → II → III','reguläre Synthese','⇈',chains)+sec('Effekt-Cores','eigene Rezepte mit Sonderwirkung','✦',singles)+(tier===''&&!effOnly?_r2b13BpDlc():'');
  const cnt=document.getElementById('synth-count');if(cnt)cnt.textContent=shown+' / '+SYNTH_CORES.length+' Cores';
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(host);
  renderWitchCraftables();
}
// Mechanik-Block: Hexen-Karten und benannte Kombi (Texte wortgetreu aus der bisherigen Tabelle)
const R2B13_WITCHES=[
  {n:'Elowen',v:'Wisdom',reg:'Hernand',home:'Witchwoods (Alfonso Estate)',r:['Vigor I','Vitality I','Composure I']},
  {n:'Areciel',v:'Strength',reg:'Crimson Desert',home:'nahe Urdavah',r:['Destruction I','Insight I']},
  {n:'Bari',v:'Kindness',reg:'Pailune',home:'Crimson Lake (Silver Wolf Mountain)',r:['Haste I','Swift I','Ascent I']},
  {n:'Lyselia',v:'Humility',reg:'Demeniss',home:'Serpent Marsh',r:['Fortification I','Aegis I','Fortitude I']},
  {n:'Sylvia',v:'Hermit',reg:'Hernand',home:"Shadow's Whisper Cave (Kap.3)",none:'keine Händlerware (questlog); laut Guides nur Socket/Embed/Extract, KEINE Synthese'}
];
function _r2b13Guide(){
  const w=document.getElementById('r2b13-witches');
  if(w&&!w.firstChild){
    w.innerHTML=R2B13_WITCHES.map(x=>{
      const acc=cdTone({region:x.reg});
      return `<article class="r2b13-witch cd-spot${x.none?' is-none':''}"${acc?` style="--cd-acc:${acc}"`:''} data-s="${escHtml([x.n,x.v,x.reg,x.home,(x.r||[]).join(' '),x.none||'','hexe synthese rezepte'].join(' ').toLowerCase())}">
        <header class="r2b13-witch-hd"><span class="r2b13-witch-av" aria-hidden="true">${escHtml(x.n.charAt(0))}<img src="cd_assets/npcs/witch-${x.n.toLowerCase()}.webp" width="384" height="384" alt="" loading="lazy" decoding="async" onerror="this.remove()"></span><div><h4 class="r2b13-witch-n">${escHtml(deT(x.n))} <span>(${escHtml(x.v)})</span></h4><span class="r2b13-witch-reg">${cdIcon('pin')}${escHtml(deT(x.reg))} / ${escHtml(deT(x.home))}</span></div></header>
        ${x.r?`<div class="r2b13-witch-r"><span class="r2b13-lbl">verkaufte Rezepte</span><div class="r2b13-eq r2b13-eq--list">${x.r.map(r=>_r2b13Tok('1x '+r,'',true)).join('')}</div></div>`:`<p class="r2b13-witch-none">${escHtml(deT(x.none))}</p>`}
      </article>`;}).join('');
  }
  // R2 Abnahme: Kopf-Chips der Hexen-Faltkarte aus R2B13_WITCHES (die Faltkarte selbst trägt kein data-s: die Hexen-Karten darin sind durchsuchbar)
  const wc=document.getElementById('r2b13-witch-chips');
  if(wc&&!wc.firstChild)wc.innerHTML=[{v:R2B13_WITCHES.length,t:'Hexen'},{v:R2B13_WITCHES.filter(x=>x.r).length,t:'verkaufen Rezepte',c:'violet'}].map(cdChip).join('');
  // Statische Faltkarten "So funktioniert Synthese" und "Datenstand" durchsuchbar machen (Suche öffnet sie bei Treffer im eingeklappten Teil)
  document.querySelectorAll('#synth-guide .r2b13-datafold, #r2b13-syn-how').forEach(df=>{if(!df.dataset.s)df.dataset.s=df.textContent.replace(/\s+/g,' ').trim().toLowerCase();});
  const k=document.getElementById('r2b13-wod');
  if(k&&!k.firstChild){
    const wod={name:'Wound of Darkness',tier:0};
    k.innerHTML=_r2b13Eq('1x Destruction I + 1x Aegis I + 1x Haste I + 1x Ascent I','',_r2b13Res(wod),true);
  }
}

// ===== WITCH-CRAFTABLES: Sigil-Mount-Amulette + sonstige Nicht-Core-Items (separat vom Core-Synthese-Baum) =====
// Hinweis: Im Datamine heissen die Sigil-Amulette "Riding [Tier] Amulet 0" (interne IDs). Der IM SPIEL
// angezeigte Name ist "Sigil of Solidarity (X)" / dt. "Siegel der Solidaritaet" (verifiziert: gaming.tools,
// game8, Gamingdeputy DE). Hier wird daher der Spielname angezeigt + das Reittier verlinkt.
function renderWitchCraftables(){
  const host=document.getElementById('witch-craftables');if(!host)return;
  const other=WITCH_SYNTHESIS.filter(c=>c.role==='witch-other');
  const clean=n=>String(n||'').replace(/\s+\d+$/,'');
  const amulets=other.filter(c=>SIGIL_AMULETS[clean(c.name)]);
  const misc=other.filter(c=>!SIGIL_AMULETS[clean(c.name)]);
  const amuletCard=c=>{
    const m=SIGIL_AMULETS[clean(c.name)];
    return `<article class="r2b13-fam r2b13-wc is-amulet cd-spot" data-s="${escHtml([m.sigil,m.mount,clean(c.name),c.recipe,'sigil amulett reittier hexe'].join(' ').toLowerCase())}">
      <header class="r2b13-fam-hd"><span class="r2b13-fam-ico r2b13-t--3${c.icon?'':' no-img'}" aria-hidden="true" data-r="✦">${_r2b13Ico(c,44)}</span><div class="r2b13-fam-t"><h4 class="r2b13-fam-n">${escHtml(deN(m.sigil))}</h4><div class="r2b13-core-tags"><span class="r2b13-badge r2b13-badge--gold">Sigil-Mount</span>${c.price?`<span class="r2b13-price">${_r2b13Silver(c.price)}</span>`:''}</div></div></header>
      <p class="r2b13-wc-mount"><span class="r2b13-lbl">Reittier</span>${cdGoLink('mounts',m.mount,m.mount)} <span class="r2b13-dim">dauerhaft freigeschaltet</span></p>
      <div class="r2b13-single"><span class="r2b13-lbl">Material</span>${_r2b13Eq(c.recipe,'',_r2b13Res({name:m.sigil,tier:3,icon:c.icon}))}</div>
    </article>`;
  };
  const miscCard=c=>`<article class="r2b13-fam r2b13-wc cd-spot" data-s="${escHtml([clean(c.name),c.recipe,c.effect||'','hexe craftable'].join(' ').toLowerCase())}">
      <header class="r2b13-fam-hd"><span class="r2b13-fam-ico${c.icon?'':' no-img'}" aria-hidden="true" data-r="◆">${_r2b13Ico(c,44)}</span><div class="r2b13-fam-t"><h4 class="r2b13-fam-n">${escHtml(deT(clean(c.name)))}</h4><div class="r2b13-core-tags">${c.price?`<span class="r2b13-price" title="Wert/Kosten">${_r2b13Silver(c.price)}</span>`:''}</div></div></header>
      ${c.effect?`<div class="r2b13-fam-fx">${cdFx(_r2b13Dash(c.effect),{split:false,kind:'neutral'})}</div>`:''}
      <div class="r2b13-single"><span class="r2b13-lbl">Rezept</span>${_r2b13Eq(c.recipe,'','')}</div>
    </article>`;
  let html='';
  if(amulets.length){
    html+=`<h4 class="r2b13-sub-h"><i class="cd-g" aria-hidden="true">✦</i>Sigil-Mount-Amulette <span>${amulets.length} · schalten je ein legendäres Reittier dauerhaft frei</span></h4>`;
    html+=`<div class="r2b13-path" aria-label="Herstellung"><span class="r2b13-lbl">Herstellung</span><span class="r2b13-crumb">Hexe</span><span class="r2b13-crumb">„Abyss-Ausrüstung herstellen“</span><span class="r2b13-crumb">„Besondere Gegenstände“</span><span class="r2b13-dim">danach aus dem Inventar benutzen</span></div>`;
    html+=`<div class="r2b13-syn-grid">${amulets.map(amuletCard).join('')}</div>`;
  }
  if(misc.length){
    html+=`<h4 class="r2b13-sub-h"><i class="cd-g" aria-hidden="true">◆</i>Sonstige Hexen-Craftables <span>${misc.length} · Wertmaterialien &amp; Spezial-Items, keine Cores</span></h4>`;
    html+=`<div class="r2b13-syn-grid">${misc.map(miscCard).join('')}</div>`;
  }
  host.innerHTML=html||'<div class="r2b13-dim">Keine Einträge.</div>';
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(host);
}

// ===== CRAFTING =====
// ===== R2 B1 · Herstellen & Farmen (Redesign 2, 21.10.2026) =====
// Rezeptkarten im Stil von Kochen & Elixiere: großes Icon, Wirkung als Effekt-Badges (cdFx) direkt unter dem Namen,
// Kernfakten (Station, Stufe, Grad) als Chips, Zutaten als Mengen-Chips (mit Icon und Sprung, wo das Material als
// Sammelobjekt oder Rezept bekannt ist), Stufen-Werte als Leiste. Fundort, Tipp, Quellen und die Stufen im Einzelnen
// stehen im aufgeklappten Teil (details.item-more; Inhalt erst beim ersten Öffnen erzeugt, data-s trägt weiter den
// Volltext, die Suche öffnet den Teil über el._itemVisible/_itemHidden, als Getter erst bei Bedarf gebildet).
// Karten bewusst knotenarm (Performance-Bremse "crafting" aus FUNDAMENT.md). Rezepte stehen in Regalen je Station.
// Filter als Pillen (cdPills); die versteckten Selects #kf-cat/#kf-fx/#kf-tier bleiben Quelle des Zustands.
// Filtern schaltet nur Klassen um, neu gebaut wird nur beim Wechsel der Koch-Stufen-Darstellung.
// Keine Umformulierung: Effekt-Texte werden nur an sicheren Stellen geteilt (";" sowie ", " / " + " / " und " direkt
// vor einem Wirkungs-Stichwort), die Spannweite "+400 bis +700 HP" fasst nur vorhandene Stufen-Werte zusammen.
var R2B1_ICONS={
  wildpot:'<path d="M6 5h12v3.5a6 6 0 0 1-12 0z"/><path d="M4 5h2M18 5h2"/><path d="M12 21c-1.9 0-3-1.1-3-2.5 0-1.3.9-2 1.5-3.1.3.7.8 1.2 1.4 1.4.2-.9.8-1.7 1.5-2.2.3 1.3 1.6 2.4 1.6 3.9 0 1.4-1.1 2.5-3 2.5z"/>',
  pot:'<path d="M5 10h14v5.5a4.5 4.5 0 0 1-4.5 4.5h-5A4.5 4.5 0 0 1 5 15.5z"/><path d="M3 10h2M19 10h2M7.5 7h9M12 4.5V7"/>',
  pan:'<path d="M3 11h12v.5a5.5 5.5 0 0 1-5.5 5.5h-1A5.5 5.5 0 0 1 3 11.5z"/><path d="M15 12.5h6"/><path d="M7 8c0-1 1-1.4 1-2.5M11 8c0-1 1-1.4 1-2.5"/>',
  plate:'<path d="M5 16.5a7 7 0 0 1 14 0z"/><path d="M3 19.5h18M12 9.5V7.5M10.5 7.5h3"/>',
  cauldron:'<path d="M4.5 9h15M5.5 9l.6 5.2A6 6 0 0 0 12 19.5a6 6 0 0 0 5.9-5.3L18.5 9"/><path d="M8 19l-1 2.5M16 19l1 2.5"/><circle cx="10" cy="5.5" r="1.4"/><circle cx="14.2" cy="4" r=".9"/>',
  gear:'<circle cx="12" cy="12" r="2.6"/><circle cx="12" cy="12" r="6.4"/><path d="M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M5.6 18.4l1.7-1.7M16.7 7.3l1.7-1.7"/>',
  flask:'<path d="M9.5 3h5M10.5 3v5.6L5.4 18.2A2 2 0 0 0 7.2 21h9.6a2 2 0 0 0 1.8-2.8L13.5 8.6V3"/><path d="M7.6 14.5h8.8"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.4 15.4L21 21"/>',
  core:'<path d="M12 3l7.5 4.5v9L12 21l-7.5-4.5v-9z"/><path d="M12 8.5l3 1.75v3.5L12 15.5l-3-1.75v-3.5z"/>',
  bench:'<path d="M3 9h18M5 9v11M19 9v11M5 14h14"/><path d="M8 9V5.5h8V9"/>',
  sprout:'<path d="M12 21v-8"/><path d="M12 13c0-4.4 3-7.5 7.5-7.5 0 4.4-3 7.5-7.5 7.5z"/><path d="M12 15.5c0-3.4-2.4-6-6-6 0 3.4 2.4 6 6 6z"/>',
  bag:'<path d="M5.5 8.5h13l-1.2 12h-10.6z"/><path d="M9 8.5V6.5a3 3 0 0 1 6 0v2"/>',
  layers:'<path d="M12 4l8.5 4.5L12 13 3.5 8.5z"/><path d="M3.5 12.5L12 17l8.5-4.5M3.5 16.5L12 21l8.5-4.5"/>'
};
function _r2b1I(n,cls){return '<svg class="cd-i r2b1-i'+(cls?' '+cls:'')+'" aria-hidden="true" focusable="false"><use href="#r2b1-i-'+n+'"/></svg>';}
(function(){
  if(document.getElementById('r2b1-sprite'))return;
  var s='';for(var k in R2B1_ICONS)s+='<symbol id="r2b1-i-'+k+'" viewBox="0 0 24 24">'+R2B1_ICONS[k]+'</symbol>';
  document.body.insertAdjacentHTML('afterbegin','<svg id="r2b1-sprite" class="cd-sprite" aria-hidden="true" focusable="false">'+s+'</svg>');
})();
// Regale je Station (Reihenfolge = Seitenreihenfolge). tone: Kategorie-Farbe (Elixiere violett, Kochen gold, Kuku türkis)
var R2B1_SHELVES=[
  {k:'elixir',st:'Cauldron (Kessel)',t:'Elixiere & Tees',en:'Kessel · Cauldron',short:'Kessel',i:'cauldron',tone:'var(--violet)',unit:['Rezept','Rezepte']},
  {k:'wildpot',st:'Wild Pot',t:'Wild Pot',en:'Wild-Pot',short:'Wild Pot',i:'wildpot',tone:'var(--gold)',unit:['Gericht','Gerichte']},
  {k:'pot',st:'Kochtopf',t:'Kochtopf',en:'Pot',short:'Kochtopf',i:'pot',tone:'var(--gold)',unit:['Gericht','Gerichte']},
  {k:'pan',st:'Bratpfanne',t:'Bratpfanne',en:'Frying Pan',short:'Bratpfanne',i:'pan',tone:'var(--gold)',unit:['Gericht','Gerichte']},
  {k:'plate',st:'Spezial-Kochtopf',t:'Spezial-Kochtopf',en:'Plate',short:'Spezial-Kochtopf',i:'plate',tone:'var(--gold)',unit:['Gericht','Gerichte']},
  {k:'kuku',st:'Kuku-Werkstatt',t:'Kuku-Gadgets',en:'Kuku-Werkstatt · Kilnden',short:'Kuku-Werkstatt',i:'gear',tone:'var(--cd-fx-speed)',unit:['Gadget','Gadgets'],scene:'pz-kilnden-workshop-ancient-generator'},
  {k:'other',st:'',t:'Weitere Rezepte',en:'',short:'',i:'flask',tone:'var(--gold)',unit:['Rezept','Rezepte']}
];
function _r2b1Shelf(st){for(var i=0;i<R2B1_SHELVES.length-1;i++)if(R2B1_SHELVES[i].st===st)return R2B1_SHELVES[i];var o=R2B1_SHELVES[R2B1_SHELVES.length-1];return {k:o.k,t:o.t,en:o.en,short:st||'',i:o.i,tone:o.tone,unit:o.unit};}
var R2B1_CATDE={Food:'Kochen Gericht',Elixir:'Elixier Tee Kessel',"Kuku-Gadget":'Kuku Gadget Werkstatt'};
// grade ist ein INTERNER Datenwert 0-5 ohne belegte Bedeutung (siehe Kommentar in data/d02-crafting.js); der Chip sagt das im title.
var R2B1_GRADE=['var(--ink-faint)','var(--cd-ok)','var(--cd-fx-spirit)','var(--violet)','var(--gold)','var(--cd-fx-fire)'];
var R2B1_KLBL={hp:'Heilung',ice:'Eis',fire:'Feuer',bolt:'Blitz',stam:'Ausdauer',spirit:'Spirit',atk:'Angriff',def:'Verteidigung',speed:'Tempo',res:'Resistenz',poison:'Gift',neutral:'Sonstige'};
var R2B1_HP=/^\+\s*(\d+)\s*HP$/i;
var R2B1_FXKEY=/^(?:[+-]?\d|Feuer|Eis|Blitz|Spirit|Stamina|Ausdauer|Angriff|Verteidigung|Max-HP|HP\b|Health|Heilt|kein|Schlaf|Fallschaden)/i;
function _r2b1Parts(e){
  var out=[];
  String(e||'').replace(/<\/?b>/g,'').split(/\s*;\s*/).forEach(function(r){
    var t=r.split(/(,\s+|\s+\+\s+|\s+und\s+)/),cur='';
    for(var i=0;i<t.length;i++){
      if(i%2&&R2B1_FXKEY.test(t[i+1]||'')){if(cur.trim())out.push(cur.trim());cur='';}
      else cur+=t[i];
    }
    if(cur.trim())out.push(cur.trim());
  });
  return out;
}
function _r2b1Kind(p){return /nicht erfasst/i.test(p)?'na':/reduktion/i.test(p)?'def':cdFxKind(p);}
function _r2b1Fx(p,k){
  k=k||_r2b1Kind(p);
  return k==='na'?'<span class="cd-fx r2b1-fx-na" title="nicht erfasst">'+cdIcon('info')+'<span>'+cdEsc(deT(p))+'</span></span>':cdFx(p,{split:false,kind:k,bare:true});
}
function _r2b1Val(id){var s=document.getElementById(id);return s?s.value:'';}
var _r2b1FoodSet=null;
function _r2b1Food(n){
  if(!_r2b1FoodSet){_r2b1FoodSet=new Map();if(typeof FOOD_ELIXIRS!=='undefined')FOOD_ELIXIRS.forEach(function(f){_r2b1FoodSet.set(String(f.name).toLowerCase(),f.name);});}
  return _r2b1FoodSet.get(String(n).toLowerCase())||'';
}
// Material -> Icon + Sprungziel (Sammelobjekt oder anderes Rezept), nur bei exakt gleichem Namen
var _r2b1IngMap=null;
function _r2b1IngIdx(){
  if(_r2b1IngMap)return _r2b1IngMap;
  var m=new Map();
  if(typeof GATHERABLES!=='undefined')GATHERABLES.forEach(function(g){
    var src=typeof _sgSrc==='function'?_sgSrc(g.icon||(Array.isArray(g.icons)&&g.icons[0])||''):'';
    String(g.name).split(/\s*\/\s*/).forEach(function(n){var k=n.trim().toLowerCase();if(k&&!m.has(k))m.set(k,{src:src,sec:'gatherables',q:g.name,t:'Fundort: Seite Sammelobjekte'});});
  });
  CRAFTING.forEach(function(c){var k=c.name.toLowerCase();if(!m.has(k))m.set(k,{src:c.icon?CRAFT_CDN+c.icon:'',sec:'crafting',q:c.name,t:'Zum Rezept '+c.name});});
  return _r2b1IngMap=m;
}
function _r2b1Split(s){
  var out=[],d=0,cur='';s=String(s||'');
  for(var i=0;i<s.length;i++){
    var ch=s[i];if(ch==='(')d++;else if(ch===')')d=Math.max(0,d-1);
    if(!d&&s.substr(i,3)===' + '){out.push(cur);cur='';i+=2;continue;}
    cur+=ch;
  }
  out.push(cur);return out.map(function(x){return x.trim();}).filter(Boolean);
}
// Zutaten ohne eigenes Bild: Symbol nach Zutatenart (rein dekorativ, per Stichwort im Namen; CSS-Hintergrund über data-ig,
// kein zusätzlicher Knoten). Reihenfolge = Vorrang (z. B. "Holy Water" ist Alchemie, nicht Wasser).
var R2B1_IG=[
  ['core',/\bcores?\b|abyss cell/],['alch',/reagent|catalyst|holy water|mercury|brimstone|diamond|rubber/],['bottle',/bottle|flask|vial/],
  ['oil',/\boil\b|lubricant/],['water',/water/],['egg',/\beggs?\b/],['fish',/fish|fillet|clam|shrimp|crab|\beel|squid|octopus|seafood|oyster|salmon|trout|lobster/],
  ['meat',/meat|steak|ribs|bacon|\bham\b|sausage|poultry|venison/],['dairy',/milk|cheese|butter|honey|cream|yogurt/],['spice',/salt|sugar|pepper|spice|vinegar|sauce|seasoning/],
  ['mush',/mushroom|truffle|fung/],['grain',/grain|wheat|barley|lentil|bean|\bpeas?\b|rice|flour|corn|\boats?\b|bread|dough|noodle/],
  ['fruit',/fruit|berry|berries|apple|\bpears?\b|grape|plum|cherry|lemon|orange|banana|peach|melon|\bfigs?\b|cactus|prickly/],
  ['veg',/vegetable|onion|cucumber|turnip|beet|potato|carrot|cabbage|garlic|lettuce|pumpkin|flax|tomato|chaya|seaweed|leek/],
  ['herb',/herb|ginseng|flower|root|leaf|lavender|peony|mint|thyme|sage|clover|moss/],
  ['tech',/battery|component|cogwheel|\bores?\b|timber|iron|copper|steel|metal|spring|gear|wire|ingot|wood|leather|cloth|plank|screw|azurite|silver|platinum|kuku|a\.t\.a\.g/]
];
function _r2b1Ig(n){n=String(n||'').toLowerCase();for(var i=0;i<R2B1_IG.length;i++)if(R2B1_IG[i][1].test(n))return R2B1_IG[i][0];return '';}
function _r2b1FlexTxt(c){return c.flex?(c.cat==='Elixir'?'+ Reagenz/Katalysator':'+ flexible Zutaten: Fleisch/Fisch/Korn'):'';}
// Zutaten-Chips, bewusst knotenarm (Menge <b>, Text direkt im Chip; Icon nur bei bekanntem Material)
function _r2b1Ing(c,lbl){
  var idx=_r2b1IngIdx();
  var h=_r2b1Split(c.ingr).map(function(p){
    var q=/^(\d+)\s*x?\s+(.+)$/i.exec(p),n=q?q[2]:p,note='',pm=/^(.*?)\s*(\((?:[^()]|\([^()]*\))*\))\s*$/.exec(n);
    if(pm&&pm[1]){n=pm[1];note=pm[2];}
    var hit=idx.get(n.toLowerCase()),cl='r2b1-in'+(q?'':' r2b1-in--nq'),ig=hit&&hit.src?'':_r2b1Ig(n),at=ig?' data-ig="'+ig+'"':'';
    var inner=(q?'<b>'+q[1]+'×</b>':'')+(hit&&hit.src?'<img src="'+cdEsc(hit.src)+'" alt="" width="20" height="20" loading="lazy" decoding="async" onerror="this.remove()">':'')
      +(note?'<span class="r2b1-in-t">'+cdEsc(deT(n))+'<small>'+cdEsc(deT(note.replace(/\s+[—–]\s+/g,': ')))+'</small></span>':cdEsc(deT(n))); /* R2 Abnahme: Strich nur in der Anzeige */
    return hit?'<a class="'+cl+' r2b1-in--go"'+at+' href="'+cdGoHref(hit.sec,hit.q)+'" data-go="'+hit.sec+'" data-goq="'+cdEsc(hit.q)+'" title="'+cdEsc(deT(hit.t))+'">'+inner+'</a>':'<span class="'+cl+'"'+at+'>'+inner+'</span>';
  });
  if(c.flex)h.push('<span class="r2b1-in r2b1-in--nq r2b1-in--flex">'+cdEsc(deT(_r2b1FlexTxt(c)))+'</span>');
  return '<p class="r2b1-ing" data-k="'+cdEsc(lbl||'Zutaten')+'">'+h.join('')+'</p>';
}
// Ansichtsmodell einer Karte: ts = Koch-Stufen (sortiert), name = Kartentitel
function _r2b1Model(ts,name,icon){
  var c0=ts[0],m={ts:ts,c0:c0,name:name,icon:icon||c0.icon,kuku:c0.cat==='Kuku-Gadget'};
  m.same=function(f){return ts.every(function(c){return String(c[f]==null?'':c[f])===String(c0[f]==null?'':c0[f]);});};
  m.food=c0.cat!=='Kuku-Gadget'?_r2b1Food(name):'';
  if(m.kuku){
    var d=String(c0.effect||'').replace(/<\/?b>/g,''),bm=/\s*\[([^\]]+)\]\s*$/.exec(d);
    m.kcat=bm?bm[1]:'';m.desc=bm?d.slice(0,bm.index):d;
    m.lead=typeof _locSplit==='function'?_locSplit(m.desc,170).head:m.desc;
    m.kind='kuku';m.hp=[];m.common=[];m.rest=[];m.spirit='';
    return m;
  }
  var P=ts.map(function(c){return _r2b1Parts(c.effect);});
  m.hp=P.map(function(ps){for(var i=0;i<ps.length;i++){var x=R2B1_HP.exec(ps[i]);if(x)return +x[1];}return null;});
  m.common=P[0].filter(function(p){return !R2B1_HP.test(p)&&P.every(function(ps){return ps.indexOf(p)>-1;});});
  m.rest=P.map(function(ps){return ps.filter(function(p){return !R2B1_HP.test(p)&&m.common.indexOf(p)<0;});});
  var hs=m.hp.filter(function(x){return x!=null;});
  m.hpMin=hs.length?Math.min.apply(null,hs):null;m.hpMax=hs.length?Math.max.apply(null,hs):null;
  m.spirit=m.same('spirit')&&c0.spirit?c0.spirit:'';
  // Akzentfarbe = erste gemeinsame Wirkung ausser HP (Feuer-/Eis-Res, Ausdauer …), sonst Heilung, sonst Spirit
  var k0=m.common.map(_r2b1Kind).filter(function(k){return k!=='na'&&k!=='neutral';})[0];
  m.kind=k0||(hs.length?'hp':(m.spirit?'spirit':(P[0][0]?_r2b1Kind(P[0][0]):'neutral')));
  if(m.kind==='na')m.kind='neutral';
  return m;
}
function _r2b1FxHtml(m){
  var h='';
  if(m.hpMin!=null)h+=_r2b1Fx(m.hpMin===m.hpMax?'+'+m.hpMin+' HP':'+'+m.hpMin+' bis +'+m.hpMax+' HP','hp');
  m.common.forEach(function(p){h+=_r2b1Fx(p);});
  if(!h&&m.rest[0]&&m.rest[0].length)m.rest[0].forEach(function(p){h+=_r2b1Fx(p);});
  if(m.spirit)h+=_r2b1Fx(m.spirit,'spirit');
  if(!h)h=_r2b1Fx('Effekt nicht erfasst','na');
  return '<span class="cd-fx-list r2b1-fx" aria-label="Wirkung">'+h+'</span>';
}
function _r2b1Ladder(m){
  var ts=m.ts;if(ts.length<2||m.kuku)return '';
  var anyVal=m.hpMin!=null||m.rest.some(function(r){return r.length;});
  var gleichZ=ts.every(function(c){return c.ingr===ts[0].ingr;});
  var cells=ts.map(function(c,i){
    var nm='<span title="'+cdEsc(deN(c.name))+'">'+cdEsc(deT(c.tier))+'</span>';
    if(!anyVal)return gleichZ?'<li>'+nm+'</li>':'<li class="r2b1-tx">'+nm+'<i>'+cdEsc(deT(String(c.ingr||'').replace(/ \(Gruppe\)/g,'')))+'</i></li>';
    var v=m.hp[i],r=m.rest[i].filter(function(p){return !/nicht erfasst/i.test(p);}),h=v!=null&&m.hpMax?Math.round(v/m.hpMax*100):0;
    var val=v!=null?'<b>+'+v+'</b>':(r.length?'<i>'+cdEsc(deT(r.join(', ')))+'</i>':'<i class="r2b1-na">nicht erfasst</i>');
    // Text statt Zahl: Stufe und Text untereinander (sonst wird der Stufenname auf "Hea…" gekürzt)
    return '<li'+(v==null?' class="r2b1-tx"':'')+(h?' style="--h:'+h+'%"':'')+'>'+nm+val+'</li>';
  }).join('');
  var lb=anyVal?'Stufen-Werte':'Stufen';
  return '<ol class="r2b1-tiers" data-n="'+ts.length+'" data-k="'+lb+'" aria-label="'+lb+'">'+cells+'</ol>'
    +(anyVal?'':'<p class="r2b1-lad-note">'+(gleichZ?'Zutaten und Effekt sind in allen Stufen identisch erfasst':'Effekt in allen Stufen gleich erfasst, die Zutatenmengen steigen je Stufe')+'; stufenabhängige HP nennen die Quellen hier nicht.</p>');
}
function _r2b1Conf(c){return c.conf&&c.conf!=='high'?(c.conf==='low'?'geringe Konfidenz':'mittlere Konfidenz'):'';}
function _r2b1TierLbl(c){
  if(c.cat==='Elixir'){var x=/\b(Lesser|Greater)\b/.exec(c.name);return x?x[1]:'';}
  if(c.cat==='Kuku-Gadget'||!c.tier)return '';
  return c.tier;
}
function _r2b1Facts(m){
  var c0=m.c0,ts=m.ts,ch=[],sh=_r2b1Shelf(c0.station);
  // Kernfakt Station: Kurzname mit Stationssymbol (Hintergrundbild über data-st, kein zusätzlicher Knoten)
  if(c0.station)ch.push('<span class="cd-chip r2b1-st" data-st="'+sh.i+'" title="Station: '+cdEsc(deT(c0.station))+'">'+cdEsc(deT(sh.short||c0.station))+'</span>');
  if(ts.length>1)ch.push('<span class="cd-chip cd-chip--gold r2b1-lv" title="'+cdEsc(deT(ts.map(function(c){return c.tier;}).join(' · ')))+'"><b>'+ts.length+'</b>Stufen</span>');
  else{var t=_r2b1TierLbl(c0);if(t)ch.push('<span class="cd-chip cd-chip--gold r2b1-lv" title="Stufe">'+cdEsc(deT(t))+'</span>');}
  if(m.kcat)ch.push('<span class="cd-chip cd-chip--ice">'+cdEsc(deT(m.kcat))+'</span>');
  var g=Math.max(0,Math.min(5,+c0.grade||0));
  ch.push('<span class="cd-chip r2b1-grade" style="--g:'+R2B1_GRADE[g]+'" title="Interner Datenwert grade='+g+', Bedeutung im Spiel nicht belegt">Grad '+g+'</span>');
  if(m.same('conf')&&_r2b1Conf(c0))ch.push('<span class="cd-chip cd-chip--warn" title="'+(c0.conf==='low'?'unbestätigt, im Spiel prüfen':'Wert teils quellenabhängig')+'">≈ '+_r2b1Conf(c0)+'</span>');
  return '<p class="cd-chips r2b1-facts">'+ch.join('')+'</p>';
}
// aufgeklappter Teil (lazy): Beschreibung (Kuku), Stufen im Einzelnen, Tipp, Hinweis, Fundort & Quelle, Datenlage
function _r2b1Body(m){
  var ts=m.ts,c0=m.c0,o=[],same=m.same;
  if(m.kuku&&c0.effect)o.push('<p class="r2b1-desc">'+cdEsc(deT(String(c0.effect).replace(/<\/?b>/g,'')))+'</p>');
  if(ts.length>1){
    o.push('<div class="r2b1-tl-w"><p class="r2b1-k">'+_r2b1I('layers')+'Stufen im Einzelnen</p><ol class="r2b1-tl">'+ts.map(function(c){
      var f=[];
      if(!same('effect'))f.push(['Effekt',c.effect||'nicht erfasst']);
      if(!same('ingr'))f.push(['Zutaten',c.ingr+(c.flex?' ('+_r2b1FlexTxt(c)+')':'')]);
      if(!same('spirit')&&c.spirit)f.push(['Spirit',c.spirit]);
      if(!same('note')&&c.note)f.push(['Tipp',c.note]);
      if(!same('conflict')&&c.conflict)f.push(['Hinweis',c.conflict]);
      if(!same('source')&&c.source)f.push(['Fundort',c.source]);
      if(!same('conf')&&_r2b1Conf(c))f.push(['Datenlage',_r2b1Conf(c)]);
      return '<li><div class="r2b1-tl-h"><b>'+cdEsc(deN(c.name))+'</b><span class="cd-chip cd-chip--gold"><span>'+cdEsc(deT(c.tier))+'</span></span></div>'
        +(f.length?'<dl class="r2b1-tl-d">'+f.map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+cdEsc(deT(x[1]))+'</dd></div>';}).join('')+'</dl>':'')+'</li>';
    }).join('')+'</ol></div>');
  }
  if(same('note')&&c0.note)o.push(cdNote(c0.note,{kind:'info',title:'Tipp'}));
  if(same('conflict')&&c0.conflict)o.push(cdNote(c0.conflict,{kind:'warn',title:'Hinweis zu den Quellen'}));
  if(same('source')&&c0.source)o.push('<div class="r2b1-src"><p class="r2b1-k">'+cdIcon('pin')+'Fundort &amp; Quelle</p><p>'+cdEsc(deT(c0.source))+'</p></div>');
  if(same('conf')&&_r2b1Conf(c0))o.push('<p class="cd-src"><span class="cd-src-l">Datenlage</span>'+_r2b1Conf(c0)+'</p>');
  if(m.food)o.push('<p class="r2b1-xref">'+cdGoLink('food',m.food,'Ausführlich im Guide Kochen & Elixiere')+'</p>');
  return o.join('');
}
// Texte für _openItemDetailsForSearch (sichtbar vs. nur im aufgeklappten Teil), erst bei Bedarf gebildet
function _r2b1VisTxt(m){
  var c0=m.c0,ts=m.ts;
  return [m.name,c0.station,_r2b1Shelf(c0.station).short,R2B1_CATDE[c0.cat]||'',m.kuku?m.lead+' '+m.kcat:m.common.join(' ')+' '+m.hp.filter(function(x){return x!=null;}).join(' ')+' hp '+m.spirit,ts.map(function(c){return c.tier;}).join(' '),c0.ingr,'grad '+c0.grade].join(' ');
}
function _r2b1HidTxt(m){
  var col=function(f){return m.ts.map(function(c){return c[f]||'';}).join(' ');};
  return [col('name'),col('effect'),col('ingr'),col('spirit'),col('note'),col('source'),col('conflict')].join(' ');
}
function _r2b1Lazy(el,m){
  var v=null,h=null;
  Object.defineProperty(el,'_itemVisible',{configurable:true,get:function(){return v!=null?v:(v=_fold(_r2b1VisTxt(m)));},set:function(x){v=x;}});
  Object.defineProperty(el,'_itemHidden',{configurable:true,get:function(){return h!=null?h:(h=_fold(_r2b1HidTxt(m)));},set:function(x){h=x;}});
}
// Karte = Hülle (data-s mit Volltext, Titel) + Inhalt. Außerhalb des ersten Bildschirms startet die Karte als leichte Hülle
// (r2b1-stub) und bekommt ihren Inhalt kurz vor dem Sichtbarwerden (IntersectionObserver) bzw. im Leerlauf: die Suche
// sieht von Anfang an alle Einträge, der Erstaufbau erzeugt aber nur einen Bruchteil der Knoten.
function _r2b1Card(m,idx,show,open,stub){
  var c0=m.c0,s=m.ts.map(craftSearchStr).join(' ')+' '+c0.cat+' '+(R2B1_CATDE[c0.cat]||'');
  var acc=m.kuku?'var(--cd-fx-speed)':'var(--cd-fx-'+m.kind+')';
  return '<article class="card cd-spot r2b1-card'+(stub?' r2b1-stub':'')+(show?'':' hide')+'" data-filtered="'+(show?'0':'1')+'" data-r2b1="'+idx+'" data-item-id="'+cdEsc(m.name)+'" data-s="'+cdEsc(s.toLowerCase())+'" style="--cd-acc:'+acc+'">'
    +(stub?'<h4 class="r2b1-name ct">'+cdEsc(deN(m.name))+'</h4>':_r2b1Inner(m,open))+'</article>';
}
function _r2b1Inner(m,open){
  var c0=m.c0,ts=m.ts,sh=_r2b1Shelf(c0.station),multi=ts.length>1;
  var img=m.icon?'<img src="'+cdEsc(CRAFT_CDN+m.icon)+'" alt="" width="56" height="56" loading="lazy" decoding="async" onerror="this.parentNode.classList.add(\'r2b1-noimg\');this.remove()">':'';
  // Eine Hülle (display:contents) als einziges Kind der Karte: Einblendung und Lichtkegel ändern Stil/Custom Properties
  // an der Karte; Chrome rechnet dann je Bild die direkten Kinder neu. Mit einer Hülle ist das 1 statt ~9 Elemente
  // (gemessen: Einblendung je Karte 440 -> 160 Stil-Elemente). Layout unverändert, die Kinder bleiben Flex-Elemente.
  return '<div class="r2b1-cw"><header class="r2b1-hd"><span class="r2b1-ico'+(img?'':' r2b1-noimg')+'" data-st="'+sh.i+'">'+img
    +'</span>'
    +'<div class="r2b1-hd-t"><h4 class="r2b1-name ct">'+cdEsc(deN(m.name))+'</h4>'
    +(m.kuku?'<p class="r2b1-lead">'+cdEsc(deT(m.lead))+'</p>':_r2b1FxHtml(m))+'</div></header>'
    +_r2b1Facts(m)+_r2b1Ladder(m)
    +_r2b1Ing(c0,multi&&!m.same('ingr')?'Zutaten · '+c0.tier:'Zutaten')
    +'<details class="item-more r2b1-more"'+(open?' open':'')+'><summary onclick="this.parentElement.removeAttribute(\'data-srch-open\')">'+(m.kuku?'Beschreibung, Fundort &amp; Details':multi?'Stufen, Fundort &amp; Details':'Fundort &amp; Details')+'</summary>'
    +'<div class="item-more-body r2b1-more-b"'+(open?' data-done="1"':'')+'>'+(open?_r2b1Body(m):'')+'</div></details></div>';
}
var _r2b1IO=null,_r2b1BF=0;
function _r2b1Upgrade(el){
  if(!el||!el.classList.contains('r2b1-stub'))return;
  var m=_r2b1M[+el.dataset.r2b1];if(!m)return;
  el.innerHTML=_r2b1Inner(m,false);el.classList.remove('r2b1-stub');
  if(_r2b1IO)_r2b1IO.unobserve(el);
  // laufende Suche auf den neuen Inhalt anwenden (Aufklappen bei Treffer nur im Detail, Markierung)
  var si=document.getElementById('si'),q=si&&si.value.trim();
  if(q&&!el.classList.contains('hide')&&typeof _fold==='function'){
    var n=_nGruppen([_fold(q)]);
    if(typeof _openItemDetailsForSearch==='function')_openItemDetailsForSearch(el,n);
    if(typeof highlightInElement==='function'){highlightInElement(el,q,n);el._hadHL=true;}
  }
}
function _r2b1Stubs(){
  var rest=_r2b1Els.filter(function(e){return e.classList.contains('r2b1-stub');});
  if(!rest.length)return;
  if('IntersectionObserver' in window){
    if(_r2b1IO)_r2b1IO.disconnect();
    _r2b1IO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)_r2b1Upgrade(e.target);});},{rootMargin:'1400px 0px'});
    rest.forEach(function(e){_r2b1IO.observe(e);});
  }
  // Rest im Leerlauf nachziehen (höchstens ~8 ms je Schritt), damit Strg+F, Druck und Sprünge vollständige Karten finden
  var bf=++_r2b1BF,i=0,ric=window.requestIdleCallback||function(f){return setTimeout(f,40);};
  var step=function(dl){
    if(bf!==_r2b1BF)return;
    var t0=performance.now();
    while(i<rest.length&&(dl&&dl.timeRemaining?dl.timeRemaining()>2:performance.now()-t0<8))_r2b1Upgrade(rest[i++]);
    if(i<rest.length)ric(step,{timeout:800});
  };
  ric(step,{timeout:1200});
}
function _r2b1ShelfHd(sh,list){
  var nC=list.length,nR=list.reduce(function(a,m){return a+m.ts.length;},0),mix='';
  if(sh.k!=='kuku'){
    var z={};list.forEach(function(m){z[m.kind]=(z[m.kind]||0)+1;});
    mix=Object.keys(z).sort(function(a,b){return z[b]-z[a];}).slice(0,4).map(function(k){
      return '<span class="cd-fx cd-fx--'+k+'" title="'+z[k]+' Karten mit Schwerpunkt '+(R2B1_KLBL[k]||k)+'">'+cdIcon(k)+'<span><b>'+z[k]+'</b> '+(R2B1_KLBL[k]||k)+'</span></span>';
    }).join('');
  }
  var keys=['craft-'+sh.k];if(sh.scene)keys.push(sh.scene);
  return '<header class="r2b1-shelf-hd cd-scened cd-spot" style="--cd-acc:'+sh.tone+'">'+cdScene(keys,{tone:sh.tone})
    +'<svg class="r2b1-shelf-wm" aria-hidden="true" focusable="false"><use href="#r2b1-i-'+sh.i+'"/></svg>'
    +'<span class="r2b1-shelf-ico" aria-hidden="true">'+_r2b1I(sh.i)+'</span>'
    +'<div class="r2b1-shelf-main"><h3 class="r2b1-shelf-t" id="r2b1-sh-'+sh.k+'" data-toc>'+cdEsc(deT(sh.t))+'</h3><p class="r2b1-shelf-sub">'+(sh.en?'<span>'+cdEsc(deT(sh.en))+'</span>':'')
    +'<span class="r2b1-shelf-c" data-n="'+nC+'" data-u="'+cdEsc(nC===1?sh.unit[0]:sh.unit[1])+'"><b>'+nC+'</b> '+(nC===1?sh.unit[0]:sh.unit[1])+'</span>'+(nR!==nC?'<span><b>'+nR+'</b> Rezepte</span>':'')+'</p></div>'
    +(mix?'<div class="r2b1-shelf-mix">'+mix+'</div>':'')+'</header>';
}
var _r2b1Mode=null,_r2b1M=[],_r2b1Els=[],_r2b1Init=false;
function _r2b1Build(mode){
  var grid=document.getElementById('craft-grid');if(!grid)return;
  var open=_snapshotOpenItemDetails(grid);
  var ms=mode==='group'?craftGroups().map(function(g){return _r2b1Model(g.tiers,g.base,g.icon);}):CRAFTING.map(function(c){return _r2b1Model([c],c.name,c.icon);});
  var by={};ms.forEach(function(m,i){var k=_r2b1Shelf(m.c0.station).k;(by[k]=by[k]||[]).push(i);});
  var full=0;
  grid.innerHTML=R2B1_SHELVES.map(function(sh){
    var ix=by[sh.k];if(!ix)return '';
    var list=ix.map(function(i){return ms[i];});
    if(sh.k==='other'){var o=_r2b1Shelf(list[0].c0.station);sh=Object.assign({},sh,{short:o.short});}
    return '<section class="r2b1-shelf" data-shelf="'+sh.k+'">'+_r2b1ShelfHd(sh,list)
      +'<div class="r2b1-grid">'+ix.map(function(i){var o=!!open[ms[i].name];return _r2b1Card(ms[i],i,true,o,!o&&full++>=6);}).join('')+'</div></section>';
  }).join('')+'<p class="r2b1-empty" hidden>Keine Rezepte für diese Filter. <button type="button" class="r2b1-reset">Filter zurücksetzen</button></p>';
  _r2b1M=ms;_r2b1Els=[].slice.call(grid.querySelectorAll('.r2b1-card'));_r2b1Mode=mode;
  _r2b1Els.forEach(function(el){_r2b1Lazy(el,ms[+el.dataset.r2b1]);});
  _r2b1Stubs();
}
function _r2b1Filter(){
  var fc=_r2b1Val('kf-cat'),ff=_r2b1Val('kf-fx'),mode=_r2b1Val('kf-tier')||'group',shown=0,rec=0;
  var match=function(c){var ok=true;if(fc)ok=(fc==='Food'||fc==='Elixir'||fc==='Kuku-Gadget')?c.cat===fc:c.station===fc;if(ok&&ff)ok=craftHasFx(c,ff);return ok;};
  _r2b1Els.forEach(function(el){
    var m=_r2b1M[+el.dataset.r2b1],show=!!m&&m.ts.some(match);
    if(show&&mode==='basis')show=m.c0.tier==='Basis';
    el.classList.toggle('hide',!show);el.dataset.filtered=show?'0':'1';
    if(show){shown++;rec+=m.ts.length;}
  });
  var cnt=document.getElementById('craft-count');
  if(cnt)cnt.innerHTML=(mode==='group'&&rec!==shown)?'<b>'+shown+'</b> Karten · <b>'+rec+'</b> Rezepte':'<b>'+shown+'</b> '+(shown===1?'Rezept':'Rezepte');
  var grid=document.getElementById('craft-grid'),em=grid&&grid.querySelector('.r2b1-empty');
  if(em)em.hidden=shown>0;
  // Regal-Zähler: "x / y Gerichte", solange ein Filter Karten ausblendet
  if(grid)grid.querySelectorAll('.r2b1-shelf').forEach(function(s){
    var c=s.querySelector('.r2b1-shelf-c');if(!c)return;
    var v=s.querySelectorAll('.r2b1-card[data-filtered="0"]').length,n=+c.dataset.n;
    c.innerHTML=v<n?'<b>'+v+'</b> / '+n+' '+c.dataset.u:'<b>'+n+'</b> '+c.dataset.u;
  });
  if(grid&&typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(grid);
}
function _r2b1PillIco(h,map){
  Object.keys(map).forEach(function(k){h=h.replace(new RegExp('(<button[^>]*data-v="'+cdEsc(k).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'"[^>]*>)'),function(a){return a+map[k];});});
  return h;
}
function _r2b1Bar(){
  var bar=document.getElementById('r2b1-bar');if(!bar)return;
  if(!bar.firstChild){
    var n=function(f){return CRAFTING.filter(f).length;};
    var cat=cdPills([{v:'',t:'Alle',n:CRAFTING.length},{v:'Food',t:'Kochen',n:n(function(c){return c.cat==='Food';})},{v:'Elixir',t:'Elixiere & Tees',n:n(function(c){return c.cat==='Elixir';})},{v:'Kuku-Gadget',t:'Kuku-Gadgets',n:n(function(c){return c.cat==='Kuku-Gadget';})}],{name:'r2b1-cat',label:'Kategorie',cls:'r2b1-p-cat'});
    var st=cdPills(['Wild Pot','Kochtopf','Bratpfanne','Spezial-Kochtopf'].map(function(s){return {v:s,t:s,n:n(function(c){return c.station===s;})};}),{name:'r2b1-cat',label:'Kochstation',cls:'r2b1-p-st'});
    var fx=cdPills([{v:'',t:'Alle'},{v:'Heilung',t:'Heilung'},{v:'Eis-Res',t:'Eis-Res'},{v:'Feuer-Res',t:'Feuer-Res'},{v:'Blitz-Res',t:'Blitz-Res'},{v:'Buff',t:'Buff'}].map(function(x){x.n=n(function(c){return !x.v||craftHasFx(c,x.v);});return x;}),{name:'r2b1-fx',label:'Wirkung',cls:'r2b1-p-fx'});
    var md=cdPills([{v:'group',t:'gebündelt'},{v:'all',t:'einzeln'},{v:'basis',t:'nur Basis'}],{name:'r2b1-mode',label:'Koch-Stufen',cls:'r2b1-p-md'});
    cat=_r2b1PillIco(cat,{Food:_r2b1I('pot'),Elixir:_r2b1I('flask'),'Kuku-Gadget':_r2b1I('gear')});
    st=_r2b1PillIco(st,{'Wild Pot':_r2b1I('wildpot'),Kochtopf:_r2b1I('pot'),Bratpfanne:_r2b1I('pan'),'Spezial-Kochtopf':_r2b1I('plate')});
    fx=_r2b1PillIco(fx,{Heilung:cdIcon('hp'),'Eis-Res':cdIcon('ice'),'Feuer-Res':cdIcon('fire'),'Blitz-Res':cdIcon('bolt'),Buff:cdIcon('atk')});
    md=_r2b1PillIco(md,{group:_r2b1I('layers')});
    bar.innerHTML='<div class="r2b1-bg r2b1-bg--cat"><span class="r2b1-bl">Kategorie</span>'+cat+'</div>'
      +'<div class="r2b1-bg r2b1-bg--st"><span class="r2b1-bl">Kochstation</span>'+st+'</div>'
      +'<div class="r2b1-bg r2b1-bg--fx"><span class="r2b1-bl">Wirkung</span>'+fx+'</div>'
      +'<div class="r2b1-bg r2b1-bg--md"><span class="r2b1-bl">Koch-Stufen</span>'+md+'</div>';
    bar.addEventListener('cd-pills',function(e){
      var d=e.detail,id={'r2b1-cat':'kf-cat','r2b1-fx':'kf-fx','r2b1-mode':'kf-tier'}[d.name];
      if(!id)return;var s=document.getElementById(id);if(s)s.value=d.value;renderCrafting();
    });
  }
  var val={'r2b1-cat':_r2b1Val('kf-cat'),'r2b1-fx':_r2b1Val('kf-fx'),'r2b1-mode':_r2b1Val('kf-tier')||'group'};
  bar.querySelectorAll('[data-cd-pills]').forEach(function(g){var v=val[g.dataset.cdPills];g.querySelectorAll('.cd-pill').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.v===v));});});
}
function _r2b1Hero(){
  var el=document.getElementById('r2b1-hero');if(!el||el.firstChild)return;
  var n=function(cat){return CRAFTING.filter(function(c){return c.cat===cat;}).length;};
  el.innerHTML=cdHero({title:'Kochen, Brauen, Bauen',sub:'Jedes Rezept mit Wirkung, Zutaten und Station: Gerichte in bis zu vier Koch-Stufen, Elixiere vom Kessel und Kuku-Gadgets aus der Kilnden-Werkstatt.',
    scene:cdScene(['crafting'],{hero:true,full:true,tone:'var(--gold)'})+'<svg class="r2b1-shelf-wm r2b1-hero-wm" aria-hidden="true" focusable="false"><use href="#r2b1-i-cauldron"/></svg>',tone:'gold',h:3,cls:'r2b1-hero',stats:[[n('Food'),'Koch-Rezepte'],[n('Elixir'),'Elixiere & Tees'],[n('Kuku-Gadget'),'Kuku-Gadgets']]});
}
function _r2b1Fill(d){
  var b=d.querySelector('.r2b1-more-b'),card=d.closest('.r2b1-card');if(!b||!card||b.dataset.done)return;
  var m=_r2b1M[+card.dataset.r2b1];if(!m)return;
  b.innerHTML=_r2b1Body(m);b.dataset.done='1';
  var si=document.getElementById('si'),q=si&&si.value.trim();
  if(q&&typeof highlightInElement==='function'){highlightInElement(b,q);card._hadHL=true;}
}
// Sprung innerhalb der Seite (Zutat, Kuku-Core, Fundsuche -> Rezeptkarte): ausgefilterte Ziele erst freigeben
function _r2b1Jump(q){
  if(!q)return;
  var i=-1;_r2b1M.some(function(m,k){if(m.name===q||m.ts.some(function(c){return c.name===q;})){i=k;return true;}return false;});
  var el=i>-1?_r2b1Els.filter(function(e){return +e.dataset.r2b1===i;})[0]:null;
  if(el&&el.dataset.filtered==='1'){
    ['kf-cat','kf-fx'].forEach(function(id){var s=document.getElementById(id);if(s)s.value='';});
    renderCrafting();
    if(el.dataset.filtered==='1'){var t=document.getElementById('kf-tier');if(t)t.value='group';renderCrafting();i=-1;_r2b1M.some(function(m,k){if(m.ts.some(function(c){return c.name===q;})){i=k;return true;}return false;});el=_r2b1Els.filter(function(e){return +e.dataset.r2b1===i;})[0];}
  }
  if(el&&el.classList.contains('hide')){var si=document.getElementById('si');if(si&&si.value){si.value='';if(typeof doSearch==='function')doSearch('');}}
  if(el)_r2b1Upgrade(el);
  cdGo('crafting',el?_r2b1M[+el.dataset.r2b1].name:q,{noShow:true});
}
function _r2b1Setup(){
  if(_r2b1Init)return;
  var sec=document.getElementById('sec-crafting');if(!sec)return;
  _r2b1Init=true;
  sec.addEventListener('toggle',function(e){var d=e.target;if(d&&d.classList&&d.classList.contains('r2b1-more')&&d.open)_r2b1Fill(d);},true);
  sec.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-go="crafting"]');
    if(a){if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();_r2b1Jump(a.dataset.goq||'');return;}
    var t=e.target.closest&&e.target.closest('.r2b1-rl-try');
    if(t){var inp=document.getElementById('rl-input');if(inp){inp.value=t.dataset.q;renderReverseLookup();inp.focus();}return;}
    if(e.target.closest&&e.target.closest('.r2b1-reset')){['kf-cat','kf-fx'].forEach(function(id){var s=document.getElementById(id);if(s)s.value='';});renderCrafting();}
  });
  // Kuku-Cores: Core-Symbol als Anker der Karte (Hexenfarbe), Rezept-Link mit dem Bild des Kuku-Gadgets
  var byName={};CRAFTING.forEach(function(c){byName[c.name]=c;});
  sec.querySelectorAll('.r2b1-core').forEach(function(a){
    a.insertAdjacentHTML('afterbegin','<span class="r2b1-core-ico" aria-hidden="true">'+_r2b1I('core')+'</span>');
    var l=a.querySelector('a[data-goq]'),c=l&&byName[l.dataset.goq];
    if(c&&c.icon)l.insertAdjacentHTML('afterbegin','<img src="'+cdEsc(CRAFT_CDN+c.icon)+'" alt="" width="22" height="22" loading="lazy" decoding="async" onerror="this.remove()">');
  });
}
// Meistgebrauchte Zutaten (gezählt über alle Rezepte, je Rezept einmal) für den leeren Zustand der Fundsuche
var _r2b1TopIng=null;
function _r2b1Top(){
  if(_r2b1TopIng)return _r2b1TopIng;
  var cnt=new Map();
  CRAFTING.forEach(function(c){
    var seen={};
    _r2b1Split(c.ingr).forEach(function(p){
      var q=/^(\d+)\s*x?\s+(.+)$/i.exec(p);if(!q)return;
      var n=q[2],pm=/^(.*?)\s*\((?:[^()]|\([^()]*\))*\)\s*$/.exec(n);if(pm&&pm[1])n=pm[1];n=n.trim();
      if(!n||seen[n])return;seen[n]=1;cnt.set(n,(cnt.get(n)||0)+1);
    });
  });
  return _r2b1TopIng=Array.from(cnt.entries()).sort(function(a,b){return b[1]-a[1];}).slice(0,10);
}
// Bild zu einem Treffer der Fundsuche (nur vorhandene Bildquellen derselben Daten)
function _r2b1RlImg(kind,n,extra){
  var s='';
  if(kind==='w'&&typeof WEAPON_IMGS!=='undefined')s=WEAPON_IMGS[n]||'';
  else if(kind==='a'&&typeof ARMOR_IMGS!=='undefined')s=ARMOR_IMGS[n]||'';
  else if(kind==='c')s=(typeof CORE_IMGS!=='undefined'&&CORE_IMGS[n])||(typeof CORE_IMGS_CDN!=='undefined'&&CORE_IMGS_CDN[n])||'';
  else if(kind==='g')s=typeof _sgSrc==='function'?_sgSrc(extra||''):'';
  else if(kind==='r')s=extra?CRAFT_CDN+extra:'';
  return s;
}
// ===== REVERSE LOOKUP: WO BEKOMME ICH X? =====
// Gruppen wie bisher (direkte Quelle, Boss-Drop, eingebauter Core, Craftbar, als Zutat) plus Sammelorte aus GATHERABLES.
// Jede Zeile springt zur Quelle: Waffen/Rüstungen über die Suche (#sec=…&q=, Listen sind seitenweise), sonst cdGo.
function renderReverseLookup(){
  var el=document.getElementById('rl-results');if(!el)return;
  var inp=document.getElementById('rl-input'),q=((inp&&inp.value)||'').trim().toLowerCase();
  if(q.length<2){
    var idx=_r2b1IngIdx();
    var tops=_r2b1Top().map(function(t){
      var hit=idx.get(t[0].toLowerCase()),ig=hit&&hit.src?'':_r2b1Ig(t[0]);
      return '<button type="button" class="r2b1-rl-try r2b1-rl-top"'+(ig?' data-ig="'+ig+'"':'')+' data-q="'+cdEsc(t[0])+'" title="Zutat in '+t[1]+' Rezepten">'
        +(hit&&hit.src?'<img src="'+cdEsc(hit.src)+'" alt="" width="20" height="20" loading="lazy" decoding="async" onerror="this.remove()">':'')+cdEsc(deT(t[0]))+' <b>'+t[1]+'</b></button>';
    }).join('');
    el.innerHTML='<div class="r2b1-rl-hint r2b1-rl-tops"><span class="r2b1-rl-hl">'+_r2b1I('layers')+'Meistgebrauchte Zutaten <small>(Zahl = Rezepte)</small></span>'+tops+'</div>'
      +'<div class="r2b1-rl-hint"><span>Mindestens 2 Zeichen eingeben … oder probier:</span>'+['Iron Ore','Kuku Pot','Crow Whisperer'].map(function(x){return '<button type="button" class="r2b1-rl-try" data-q="'+cdEsc(x)+'">'+cdEsc(deT(x))+'</button>';}).join('')+'</div>';
    return;
  }
  var inc=function(s){return !!s&&String(s).toLowerCase().indexOf(q)>-1;},L=16,G=[];
  var srch=function(sec,n){return '#sec='+sec+'&q='+encodeURIComponent(n);};
  var gico='';
  // Zeile: Bild (falls vorhanden) bzw. Symbol nach Zutatenart bzw. Gruppen-Symbol, Name, Quelle, Sprung
  var row=function(o){
    var go=o.go?'<a class="r2b1-rl-go" href="'+cdGoHref(o.go,o.goq)+'" data-go="'+o.go+'" data-goq="'+cdEsc(o.goq)+'" aria-label="'+cdEsc(deT(o.lbl))+'" title="'+cdEsc(deT(o.lbl))+'">'+cdIcon('go')+'</a>'
      :(o.href?'<a class="r2b1-rl-go" href="'+cdEsc(o.href)+'" aria-label="'+cdEsc(deT(o.lbl))+'" title="'+cdEsc(deT(o.lbl))+'">'+cdIcon('go')+'</a>':'');
    var ig=o.img?'':(o.ig||''),ico='<span class="r2b1-rl-ri"'+(ig?' data-ig="'+ig+'"':'')+' aria-hidden="true">'
      +(o.img?'<img src="'+cdEsc(o.img)+'" alt="" width="30" height="30" loading="lazy" decoding="async" onerror="this.remove()">':'')+(ig?'':gico)+'</span>';
    return '<div class="r2b1-rl-row">'+ico+'<div class="r2b1-rl-nm">'+(o.tag?'<span class="cd-chip"><span>'+cdEsc(deT(o.tag))+'</span></span>':'')+'<strong>'+cdEsc(deT(o.n))+'</strong></div><p class="r2b1-rl-s">'+cdEsc(deT(o.sub))+'</p>'+go+'</div>';
  };
  var grp=function(t,ico,c,items){
    if(!items.length)return;
    gico=ico;
    G.push('<section class="r2b1-rl-g cd-spot" style="--c:'+c+'"><h4 class="r2b1-rl-gh">'+ico+'<span>'+t+'</span><span class="r2b1-rl-n">'+items.length+'</span></h4>'
      +items.slice(0,L).map(row).join('')+(items.length>L?'<p class="r2b1-rl-more">+ '+(items.length-L)+' weitere, Suchbegriff genauer fassen</p>':'')+'</section>');
  };
  var direct=[];
  WEAPONS.forEach(function(w){if(inc(w.name)&&w.source)direct.push({tag:'Waffe',n:w.name,sub:w.source,href:srch('weapons',w.name),lbl:'Zur Waffe '+w.name,img:_r2b1RlImg('w',w.name)});});
  ARMOR.forEach(function(a){if(inc(a.name)&&a.source)direct.push({tag:'Rüstung',n:a.name,sub:a.source,href:srch('armor',a.name),lbl:'Zur Rüstung '+a.name,img:_r2b1RlImg('a',a.name)});});
  CORES.forEach(function(c){if(inc(c.name)&&c.source)direct.push({tag:'Core',n:c.name,sub:c.source,go:'cores',goq:c.name,lbl:'Zum Core '+c.name,img:_r2b1RlImg('c',c.name)});});
  grp('Direkte Quelle',_r2b1I('bag'),'var(--gold)',direct);
  var drops=[];
  BOSSES.forEach(function(b){
    if(inc(b.drop_weapon))drops.push({n:b.drop_weapon,sub:'Drop von '+b.name+' · '+b.region,go:'bosses',goq:b.name,lbl:'Zum Boss '+b.name,img:_r2b1RlImg('w',b.drop_weapon)});
    if(inc(b.drop_abyss_gear))drops.push({n:b.drop_abyss_gear,sub:'Drop von '+b.name+' · '+b.region,go:'bosses',goq:b.name,lbl:'Zum Boss '+b.name,img:_r2b1RlImg('c',b.drop_abyss_gear)});
  });
  grp('Boss-Drop',cdIcon('atk'),'var(--red)',drops);
  var bi=[];WEAPONS.forEach(function(w){if(inc(w.built_in))bi.push({n:w.name,sub:'enthält: '+w.built_in,href:srch('weapons',w.name),lbl:'Zur Waffe '+w.name,img:_r2b1RlImg('w',w.name)});});
  grp('Eingebauter Core',_r2b1I('core'),'var(--violet)',bi);
  var ga=[];if(typeof GATHERABLES!=='undefined')GATHERABLES.forEach(function(g){if(inc(g.name))ga.push({tag:g.cat,n:g.name,sub:String(g.loc||''),go:'gatherables',goq:g.name,lbl:'Zum Sammelobjekt '+g.name,img:_r2b1RlImg('g',g.name,g.icon||(Array.isArray(g.icons)&&g.icons[0])||''),ig:_r2b1Ig(g.name)});});
  grp('Sammeln',_r2b1I('sprout'),'var(--cd-ok)',ga);
  var mk=[],ing=[];
  if(typeof CRAFTING!=='undefined')CRAFTING.forEach(function(c){
    if(inc(c.name))mk.push({n:c.name,sub:c.station+' · Zutaten: '+c.ingr,go:'crafting',goq:c.name,lbl:'Zum Rezept '+c.name,img:_r2b1RlImg('r',c.name,c.icon)});
    else if(inc(c.ingr))ing.push({n:c.name,sub:'braucht: '+c.ingr,go:'crafting',goq:c.name,lbl:'Zum Rezept '+c.name,img:_r2b1RlImg('r',c.name,c.icon)});
  });
  grp('Craftbar',_r2b1I('flask'),'var(--cd-fx-spirit)',mk);
  grp('Als Zutat verwendet',_r2b1I('layers'),'var(--cd-fx-speed)',ing);
  el.innerHTML=G.length?G.join(''):'<div class="r2b1-rl-hint"><span>Nichts gefunden für „'+cdEsc(q)+'“. Versuch einen Boss-Drop, eine Waffe, einen Core oder ein Material.</span></div>';
}

function craftHasFx(c,ff){
  const e=((c.effect||'')+' '+(c.spirit||'')).toLowerCase();
  if(ff==='Heilung')return /\bhp\b|health|heil/.test(e);
  if(ff==='Eis-Res')return /eis-res|eis-resist/.test(e);
  if(ff==='Feuer-Res')return /feuer-res|feuer-resist/.test(e);
  if(ff==='Blitz-Res')return /blitz-res|blitz-resist/.test(e);
  if(ff==='Buff')return /angriff|spirit|stamina|ausdauer|tempo|%|verteidigung|verbrauch/.test(e);
  return true;
}
// ===== Koch-Stufen-Buendelung =====
// Ein Gericht existiert in bis zu vier Koch-Stufen (Basis -> Filling -> Satisfying -> Hearty),
// die sich NUR in Zutatenmenge und geheilten HP unterscheiden - Station, Item-Stufe, Icon und
// Resistenz-Level sind identisch. Frueher war jede Stufe eine eigene Karte (310 Karten fuer
// 150 Gerichte), was die Sektion mit Beinah-Dubletten geflutet hat. Jetzt: eine Karte pro
// Gericht, auf der ALLE Stufen gleichzeitig stehen (Vorbild: Stufen-Werte der Abyss-Cores).
// Gruppierungsschluessel = Name ohne Stufen-Praefix + Station + Kategorie. Station/Kategorie
// gehoeren in den Schluessel, damit gleichnamige Gerichte verschiedener Stationen getrennt
// bleiben. 'Lavish' wird bewusst NICHT als Praefix gestrippt: "Lavish Meal" ist ein eigenes
// Gericht (Grundstufe) mit "Hearty Lavish Meal" als hoeherer Stufe - ein Strip wuerde die
// Karte auf den sinnlosen Titel "Meal" reduzieren.
let _craftGroups=null;
function craftGroups(){
  if(_craftGroups)return _craftGroups;
  const map=new Map();
  CRAFTING.forEach(c=>{
    const base=c.name.replace(CRAFT_TIER_PREFIX,'');
    const key=base+'||'+c.station+'||'+c.cat;
    let g=map.get(key);
    if(!g){g={base,cat:c.cat,station:c.station,grade:c.grade,icon:c.icon,tiers:[]};map.set(key,g);}
    g.tiers.push(c);
  });
  _craftGroups=[...map.values()];
  _craftGroups.forEach(g=>g.tiers.sort((a,b)=>(CRAFT_TIER_RANK[a.tier]??9)-(CRAFT_TIER_RANK[b.tier]??9)));
  return _craftGroups;
}
// Geheilte HP + Effekt-Rest aus dem Effekt-Text ("+420 HP, Feuer-Res Lv 4 (60s)").
// null, wenn der Text NICHT dem HP-Muster folgt (Prozent-Heiler wie Chocolate, reine
// Resistenz-/Buff-Gerichte) -> dann wird der Effekt unveraendert je Stufe ausgegeben.
function craftEffSplit(c){const m=CRAFT_HP_RE.exec((c.effect||'').trim());return m?{hp:+m[1],rest:(m[2]||'').trim()}:null;}
function craftSearchStr(c){return [c.name,c.station,c.tier,c.ingr,c.effect,c.spirit,c.note,c.source].filter(Boolean).join(' ');}
function renderCrafting(){
  _r2b1Setup();_r2b1Hero();_r2b1Bar();
  const grid=document.getElementById('craft-grid');if(!grid)return;
  const mode=_r2b1Val('kf-tier')||'group';
  if(_r2b1Mode!==mode||!_r2b1Els.length||!grid.querySelector('.r2b1-card'))_r2b1Build(mode);
  _r2b1Filter();
  renderReverseLookup();
  if(typeof renderZutatGruppen==='function')renderZutatGruppen();
}

// ===== TRUE ENDING =====
function loadTE(){return lsJson('cd_te',[])}
function saveTE(a){
  lsSet('cd_te',JSON.stringify(a));
  // R2 Abnahme: schon gebaute Checklisten-Seite (Sanctums, True-Ending-Kachel) nachziehen, auch bei Häkchen auf der Seite Quests und beim Sync-Import
  if(typeof _r2b6Render==='function')_r2b6Render();
  // Sync-Code (seit 09/2026): _syncProgress prüft selbst, ob ein Code aktiv ist, und entprellt.
  if(typeof window._syncProgress==='function'){
    window._syncProgress(a).catch(()=>{});
  }
}

/* ==== R2 B5 · Quests (Redesign 2, 21.10.2026) ====
   Vier Stränge (True Ending, Hauptquests, Fraktionen, Nebenquests): oben Cockpit + Strang-Reiter mit Fortschritt,
   je Strang ein Kopf (cdHero mit Szene q-*) und schlanke Faltkarten (cdFold). Eingeklappt: Name, Kurzsatz, Kernfakten
   als Chips; aufgeklappt: Schritte als Stepper (lazy, data-s trägt den Volltext). Fortschritt: cd_te, cd_ch_done (nur
   Anzeige), cd_sq_done (Liste der Questnamen) und neu cd_r2_b5_fac (abgehakte Fraktionsquests). */
const _Q5_FAC_KEY='cd_r2_b5_fac';
/* Einmalige Umstellung der Haken (12.11.2026): Ketten wurden in Einzelquests aufgeteilt (FAC_ID_MIGRATION in d05).
   War eine alte Zeile abgehakt, gelten alle neuen Quests als abgehakt; die alte ID entfällt. Wiederholbar ohne Wirkung. */
(function _q5FacMigrate(){
  try{
    if(typeof FAC_ID_MIGRATION==='undefined')return;
    var raw=JSON.parse(localStorage.getItem(_Q5_FAC_KEY));if(!raw||typeof raw!=='object')return;
    var isArr=Array.isArray(raw),ids=isArr?raw.map(String):Object.keys(raw).filter(function(k){return raw[k];}),set=new Set(ids),ch=false;
    ids.forEach(function(id){var n=FAC_ID_MIGRATION[id];if(!n)return;set.delete(id);n.forEach(function(x){set.add(x);});ch=true;});
    if(!ch)return;
    var out;if(isArr)out=Array.from(set);else{out={};set.forEach(function(k){out[k]=true;});}
    localStorage.setItem(_Q5_FAC_KEY,JSON.stringify(out));
  }catch(e){}
})();
const _Q5_TE_ORDER=['Story','Abyss','Companions','Sanctums','Hexen','Greymane','Misc'];
const _Q5_TE_META={
  Story:{t:'Hauptstory',g:'❢',keys:['q-main']},
  Abyss:{t:'Abyss-Challenges',g:'✺',keys:['reg-the-abyss']},
  Companions:{t:'Gefährten',g:'⚭',keys:['char-damiane']},
  Sanctums:{t:'Sanktum',g:'✠',keys:['cl-sanctum']},
  Hexen:{t:'Hexen',g:'☾',keys:['te-witches']},
  Greymane:{t:'Graumähnen',g:'⛨',keys:['cl-greymane']},
  Misc:{t:'Sonstiges',g:'✧',keys:[]}
};
const _Q5_TE_SRC='https://vulkk.com/2026/05/17/how-to-unlock-the-hidden-ending-in-crimson-desert/';
function _q5Reg(r){return (typeof normReg==='function'&&r)?(normReg(r)||null):null;}
function _q5RegCol(r){return cdTone({region:r})||'var(--gold)';}
/* Regions-Chip: Farbpunkt + Name (Farbe aus REGION_COLORS) */
function _q5RegChip(label,reg){
  return '<span class="cd-chip q5-regc" style="--c:'+cdEsc(_q5RegCol(reg||label))+'"><i class="q5-dot" aria-hidden="true"></i><span>'+cdEsc(deT(label))+'</span></span>';
}
/* erster Teilsatz (wortgetreu) für den Kurzsatz eingeklappter Karten */
function _q5First(s,max){
  s=String(s||'').trim();
  const parts=s.split(/\s[—–]\s/);
  let m=parts[0];
  if(m.length<40&&parts[1])m=m.replace(/[.:;,]$/,'')+': '+parts[1];
  const dot=m.search(/[.!?](\s|$)/);
  if(dot>24)m=m.slice(0,dot+1);
  if(max&&m.length>max)m=m.slice(0,m.lastIndexOf(' ',max)>20?m.lastIndexOf(' ',max):max)+' …';
  return m;
}
/* kurzer Belohnungs-Chip: erstes Element der Aufzählung, nur wenn knapp */
function _q5Short(s,max){
  s=String(s||'').trim();if(!s||s==='—'||s==='-')return '';
  const p=s.split(/\s*(?:;|,|\(|\s[—–]\s|\s→\s)\s*/)[0].trim();
  return p&&p.length<=(max||34)?p:'';
}
/* 'Kapitel N …' am Anfang einer Voraussetzung → Chip 'Kap. N' (Volltext im title) */
function _q5ChapChip(pre){
  const m=/^(?:ab\s+)?Kapitel\s+(\d{1,2})\b/i.exec(String(pre||'').trim());
  return m?{i:'key',t:'Kap. '+m[1],title:'Voraussetzung: '+pre}:null;
}
function _q5Badges(q){
  let b='';
  if(q.miss)b+=cdChip({t:'verpassbar',i:'miss',c:'red',title:'Kann verpasst werden, Details im Text'});
  if(q.conf==='medium')b+=cdChip({t:'Quelle: teils belegt',title:'Quellenabhängige Angabe'});
  else if(q.conf==='low')b+=cdChip({t:'Quelle: unsicher',c:'warn',title:'Quellenabhängige Angabe'});
  return b?'<span class="cd-chips q5-st-b">'+b+'</span>':'';
}
/* Abhak-Knopf (in Faltkarten-Köpfen und Stepper-Zeilen); Klick wird delegiert (_q5Wire) */
function _q5Ck(key,id,on,label){
  return '<button type="button" class="q5-ck" data-q5-k="'+cdEsc(key)+'" data-q5-id="'+cdEsc(id)+'" aria-pressed="'+(on?'true':'false')+'" aria-label="'+cdEsc(deT('Erledigt: '+deT(label)))+'" title="Als erledigt markieren">'+cdIcon('check')+'</button>';
}
/* Questschritt im Stepper: Name + Badges + Fakten-Raster + Lösung/Notiz */
function _q5Step(q,o){
  o=o||{};
  if(!q||typeof q!=='object')return '<li><span class="cd-step-t">'+cdEsc(q)+'</span></li>';
  const ck=o.key?_q5Ck(o.key,o.id,o.on,q.q):'';
  return '<li class="q5-st'+(q.miss?' is-miss':'')+(o.on?' is-done':'')+'"'+(o.id?' data-q5-id="'+cdEsc(o.id)+'"':'')+'>'
    +'<div class="q5-st-hd"><span class="cd-step-t">'+cdEsc(deN(q.q))+'</span>'+ck+'</div>'+_q5Badges(q)
    +cdFacts([['Trigger',q.trigger],['Voraussetzung',q.prereq],['Belohnung',q.reward]],{cls:'q5-st-f'})
    +(q.tip?_q5Clamp('<p class="q5-st-tip q5-clp-t"><b>'+cdEsc(deT(o.tipLbl||'Lösung'))+'</b> '+cdEsc(deT(q.tip))+'</p>',String(q.tip).length>230,{l:3,more:'Ganze '+(o.tipLbl||'Lösung')}):'')
    +_q5Shots(o.imgs,q.q)+'</li>';
}
/* Bildanleitung: [[Datei,Unterschrift],...] aus FAC_QUEST_IMGS als nummerierte Vorschaubilder */
function _q5Shots(imgs,name){
  if(!imgs||!imgs.length)return '';
  return '<ol class="q5-shots" aria-label="Bildanleitung '+cdEsc(deN(name))+'">'+imgs.map((m,i)=>{
    const src=FAC_QUEST_IMG_DIR+m[0];
    return '<li><button type="button" class="q5-shot" data-full="'+cdEsc(src)+'" data-cap="'+cdEsc((i+1)+'. '+m[1])+'" aria-label="Bild '+(i+1)+' vergrößern: '+cdEsc(deT(m[1]))+'">'
      +'<span class="q5-shot-i"><img src="'+cdEsc(src)+'" alt="'+cdEsc(deT(m[1]))+'" loading="lazy" decoding="async"></span>'
      +'<span class="q5-shot-c">'+cdEsc(deT(m[1]))+'</span></button></li>';
  }).join('')+'</ol>';
}
function _q5FacImgs(f,q){return typeof FAC_QUEST_IMGS!=='undefined'&&FAC_QUEST_IMGS[f.name+'|'+q.q]||null;}
/* Feinschliff: lange Texte auf wenige Zeilen kürzen, Knopf klappt auf (Text bleibt im DOM, Suche zeigt alles).
   m = nur mobil kürzen (Hinweis-Kästen über der Liste). */
function _q5Clamp(html,on,o){
  o=o||{};if(!on)return html;
  return '<div class="q5-clp'+(o.m?' q5-clp--m':'')+'" style="--l:'+(o.l||3)+'">'+html
    +'<button type="button" class="q5-clp-b" aria-expanded="false" data-more="'+cdEsc(o.more||'Weiterlesen')+'"><span>'+cdEsc(deT(o.more||'Weiterlesen'))+'</span>'+cdIcon('chev')+'</button></div>';
}
/* Strang-Kopf: cdHero mit Szene + großem Fortschrittsbalken */
function _q5Head(o){
  const pr=[].concat(o.prog||[]).map(p=>'<span class="q5-hprog" data-q5-hprog>'+cdProg(p.done,p.total,p.label)+'<span class="q5-hprog-l">'+cdEsc(deT(p.lbl))+'</span></span>').join('');
  return cdHero({kicker:o.kicker,title:o.title,sub:{h:cdEsc(o.sub)+pr},scene:{keys:o.keys,pos:o.pos},glyph:o.glyph,tone:o.tone,stats:o.stats,cls:'q5-head',h:3});
}
function _q5SetProg(el,done,total,label){
  const p=el&&el.querySelector('.cd-prog');
  if(p)p.outerHTML=cdProg(done,total,label);
}
/* Performance: verdeckte Reiter (Hauptquests, Fraktionen, Nebenquests) erst nach dem ersten Bild aufbauen.
   Reiter-Klick (qTab) baut sofort; cdGo sucht bis 1,2 s nach, die Suche wird nach dem Aufbau erneut angewandt. */
const _q5Pending={};
function _q5Lazy(id,fn){
  const p=document.getElementById('qp-'+id);
  if(!p||p.classList.contains('active')||_q5Pending[id]==='now'){delete _q5Pending[id];return false;}
  if(!_q5Pending[id]){_q5Pending[id]=fn;requestAnimationFrame(()=>setTimeout(()=>_q5Flush(id),0));}
  return true;
}
function _q5Flush(id){const fn=_q5Pending[id];if(typeof fn!=='function')return;_q5Pending[id]='now';fn();}
/* ein Satz delegierter Handler für die ganze Quest-Seite */
function _q5Wire(){
  const sec=document.getElementById('sec-quests');
  if(!sec||sec.dataset.q5Wired)return;
  sec.dataset.q5Wired='1';
  sec.addEventListener('click',e=>{
    const b=e.target.closest('.q5-ck');
    if(b){
      e.preventDefault();e.stopPropagation();
      const key=b.dataset.q5K,id=b.dataset.q5Id,on=b.getAttribute('aria-pressed')!=='true';
      cdCheckSet(key,id,on);
      b.setAttribute('aria-pressed',on?'true':'false');
      const host=b.closest('.q5-st,.cd-fold')||(b.parentElement.classList.contains('q5-sqw')?b.parentElement.querySelector(':scope>.cd-fold'):null);if(host)host.classList.toggle(host.classList.contains('q5-st')?'is-done':'q5-done',on);
      if(key==='cd_sq_done'){saveSQ(loadSQ());_q5SqRefresh();}
      else if(key===_Q5_FAC_KEY)_q5FacRefresh(b.closest('.cd-fold'));
      renderQuestHero();
      return;
    }
    const cb=e.target.closest('.q5-clp-b');
    if(cb){
      e.preventDefault();e.stopPropagation();
      const w=cb.closest('.q5-clp'),open=!w.classList.contains('is-open');
      w.classList.toggle('is-open',open);cb.setAttribute('aria-expanded',open?'true':'false');
      cb.firstChild.textContent=open?'Weniger anzeigen':cb.dataset.more;
      return;
    }
    const sp=e.target.closest('.q5-spoil-btn');
    if(sp){e.preventDefault();e.stopPropagation();const f=sp.closest('.cd-fold');if(f)f.classList.remove('q5-spoil');sp.remove();return;}
    // Spoiler-Sperre: gesperrte Kapitelkarte nicht aufklappen
    if(e.target.closest('.q5-spoil>summary'))e.preventDefault();
  });
  sec.addEventListener('cd-check',e=>{
    if(e.detail.key!=='cd_te')return;
    saveTE(loadTE()); // Sync + Fortschritt nachziehen (cdCheckSet hat schon gespeichert)
    _q5TeRefresh();
    if(typeof updateStats==='function')updateStats();
    if(typeof checkAchievements==='function')checkAchievements();
    if(typeof renderAchievements==='function')renderAchievements();
  });
  sec.addEventListener('cd-pills',e=>{
    const n=e.detail.name,v=e.detail.values[0]||'all';
    if(n==='q5-sq-reg'){_q5SqF.reg=v;_q5SqApply();}
    else if(n==='q5-sq-st'){_q5SqF.st=v;_q5SqApply();}
    else if(n==='q5-fac-reg'){_q5FacF=v;_q5FacApply();}
  });
}

function renderTE(){
  const list=document.getElementById('te-list');if(!list)return;
  _q5Wire();
  const done=new Set(loadTE().map(String));
  const cats=_Q5_TE_ORDER.filter(c=>TRUE_ENDING.some(t=>t.cat===c)).concat([...new Set(TRUE_ENDING.map(t=>t.cat))].filter(c=>!_Q5_TE_ORDER.includes(c)));
  const req=TRUE_ENDING.filter(t=>t.required),reqDone=req.filter(t=>done.has(t.id)).length;
  const opt=TRUE_ENDING.filter(t=>!t.required),optDone=opt.filter(t=>done.has(t.id)).length;
  const nAbyss=TRUE_ENDING.filter(t=>t.cat==='Abyss').length;
  const head=_q5Head({kicker:'Strang 1 · Verstecktes Ende',title:'True Ending',
    sub:'Pflicht: Hauptstory samt Epilog und alle '+nAbyss+' Abyss-Challenges. Alles andere ist Empfehlung.',
    keys:['q-true-ending'],glyph:'✺',tone:'red',
    stats:[[req.length,'Pflichtaufgaben'],[opt.length,'Empfehlungen'],[cats.length,'Bereiche']],
    prog:[{done:reqDone,total:req.length,lbl:'Pflicht',label:reqDone+' von '+req.length+' Pflichtaufgaben erledigt'},{done:optDone,total:opt.length,lbl:'Empfehlungen',label:optDone+' von '+opt.length+' Empfehlungen erledigt'}]});
  const split=s=>{
    s=String(s);if(s.length<=64)return [s,''];
    const i=s.search(/\s[—–]\s|\s\(/);
    if(i>8&&i<70)return [s.slice(0,i),s.slice(i).replace(/^\s[—–]\s/,'').trim()];
    return [s,''];
  };
  const fix=h=>h.replace(/(id|for)="cdck-/g,'$1="cdck-q5-');
  const folds=cats.map(cat=>{
    const m=_Q5_TE_META[cat]||{t:cat,g:'✧',keys:[]};
    const items=TRUE_ENDING.filter(t=>t.cat===cat);
    const isReq=items.some(t=>t.required);
    const dc=items.filter(t=>done.has(t.id)).length;
    const names=items.slice(0,3).map(t=>split(t.task)[0].replace(/^Optional:\s*/,'')).join(', ')+(items.length>3?' …':'');
    const lead=(isReq?(cat==='Abyss'?'Alle '+items.length+' Challenges einschließlich Dimensional Bonds: ':'Pflicht: '):'Empfehlung: ')+names;
    const checks=items.map(t=>{const [a,b]=split(t.task);return cdCheck({key:'cd_te',id:t.id,title:a,sub:b||'',s:t.task+' '+cat+' '+m.t+' true ending'});}).join('');
    return cdFold({title:m.t,lead,icon:m.g,
      chips:[isReq?{t:'Pflicht',i:'warn',c:'red'}:{t:'Empfohlen',c:'gold'},{v:items.length,t:items.length===1?'Aufgabe':'Aufgaben'}],
      prog:{done:dc,total:items.length},tone:isReq?'red':'gold',
      scene:{keys:m.keys,glyph:m.g,tone:isReq?'red':'gold'},
      cls:'q5-te'+(isReq?' q5-req':'')+(dc===items.length?' q5-full':''),attrs:{'data-q5-cat':cat},
      body:'<div class="cd-checks q5-te-grid'+(items.length>8?' is-many':'')+'">'+fix(checks)+'</div>'});
  }).join('');
  list.innerHTML=head
    +'<div class="q5-notes">'+cdNote('Abyss-Stand im Spiel prüfen: Journal → Challenges → Exploration → The Abyss. Die vier Eternal-Corridor-Rätsel zählen nicht zu den 40.',{kind:'info',title:'Im Spiel prüfen'})
    +cdSrc([{t:'vulkk.com',url:_Q5_TE_SRC}],'Quelle')+'</div>'
    +'<div class="cd-folds q5-folds" id="te-folds">'+folds+'</div>';
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(list);
  renderQuestHero();
}
/* nach einem Haken: Zähler in Köpfen nachziehen, ohne neu zu rendern (offene Karten bleiben offen) */
function _q5TeRefresh(){
  const list=document.getElementById('te-list');if(!list)return;
  const done=new Set(loadTE().map(String));
  list.querySelectorAll('.cd-fold[data-q5-cat]').forEach(f=>{
    const items=TRUE_ENDING.filter(t=>t.cat===f.dataset.q5Cat),dc=items.filter(t=>done.has(t.id)).length;
    _q5SetProg(f.querySelector(':scope>summary .cd-fold-aside'),dc,items.length);
    f.classList.toggle('q5-full',dc===items.length);
  });
  const req=TRUE_ENDING.filter(t=>t.required),rd=req.filter(t=>done.has(t.id)).length;
  const opt=TRUE_ENDING.filter(t=>!t.required),od=opt.filter(t=>done.has(t.id)).length;
  const hd=list.querySelector('.q5-head');
  if(hd){
    const hp=hd.querySelectorAll('[data-q5-hprog]');
    _q5SetProg(hp[0],rd,req.length,rd+' von '+req.length+' Pflichtaufgaben erledigt');
    _q5SetProg(hp[1],od,opt.length,od+' von '+opt.length+' Empfehlungen erledigt');
  }
  // Häkchen anderer Karten mit demselben Schlüssel (z. B. Checklisten-Seite) bleiben über renderTE synchron
  list.querySelectorAll('.cd-check-in[data-ck-key="cd_te"]').forEach(i=>{const on=done.has(i.dataset.ckId);if(i.checked!==on)i.checked=on;});
  renderQuestHero();
}
function toggleTE(id){
  let d=loadTE();
  d=d.includes(id)?d.filter(x=>x!==id):[...d,id];
  saveTE(d);renderTE();
  if(typeof updateStats==='function')updateStats();
  if(typeof checkAchievements==='function')checkAchievements();
  if(typeof renderAchievements==='function')renderAchievements();
}

// ===== SIDE-QUEST ABHAKEN (lokal, cd_sq_done) =====
function loadSQ(){return lsJson('cd_sq_done',[])}
function saveSQ(a){lsSet('cd_sq_done',JSON.stringify(a));if(typeof updateStats==='function')updateStats();if(typeof renderOverview==='function')renderOverview();}
function toggleSQ(key,el){
  let d=loadSQ();
  const now=!d.includes(key);
  d=now?[...d,key]:d.filter(x=>x!==key);
  saveSQ(d);
  if(el){el.setAttribute('aria-pressed',now?'true':'false');const f=el.closest('.cd-fold');if(f)f.classList.toggle('q5-done',now);}
  sqUpdateCounts();
  if(typeof renderQuestHero==='function')renderQuestHero();
}
function sqUpdateCounts(){_q5SqRefresh();}

// ===== QUEST TABS =====
function qTab(id){
  _q5Flush(id);
  ['te','mq','fac','sq'].forEach(t=>{
    const b=document.getElementById('qt-'+t),p=document.getElementById('qp-'+t);
    if(b){b.classList.toggle('active',t===id);b.setAttribute('aria-selected',t===id?'true':'false');}
    if(p)p.classList.toggle('active',t===id);
  });
  if(typeof markConsoleActive==='function')markConsoleActive();   // Reiter-Blätter in der linken Liste mitziehen
}

// ===== MAIN QUESTS =====
function _q5ChId(ch){return 'mq-'+(/^\d+$/.test(ch.ch)?'ch-'+ch.ch:cdSlug(ch.ch));}
function renderMQ(){
  if(_q5Lazy('mq',renderMQ))return;
  _q5Wire();
  const list=document.getElementById('mq-list');if(!list)return;
  const sp=(typeof loadSpoilerChapter==='function')?loadSpoilerChapter():0;
  const chDone=(typeof lsJson==='function')?lsJson('cd_ch_done',[]):[];
  const numCh=MAIN_QUESTS.filter(c=>/^\d+$/.test(c.ch));
  const doneN=numCh.filter(c=>chDone.includes(parseInt(c.ch,10))).length;
  const totalQ=MAIN_QUESTS.reduce((n,c)=>n+c.quests.length,0);
  const missN=MAIN_QUESTS.reduce((n,c)=>n+c.quests.filter(q=>q&&q.miss).length,0);
  const info=MAIN_QUESTS.map(ch=>{
    const isNum=/^\d+$/.test(ch.ch),acc=(typeof chapAccent==='function')?chapAccent(ch.ch):null;
    const num=chOrd(ch.ch);
    return {ch,isNum,acc,reg:acc?acc.region:null,lbl:isNum?ch.ch:(ch.ch==='Prolog'?'P':ch.ch==='Epilog'?'E':'•'),
      locked:sp>0&&!isNaN(num)&&num>sp,done:isNum&&chDone.includes(parseInt(ch.ch,10)),id:_q5ChId(ch)};
  });
  // Kapitelfolge als Route: Punkte in Regionsfarbe, erledigte gefüllt; Klick springt zur Karte
  const route='<nav class="q5-route" aria-label="Kapitelfolge">'+info.map(x=>
    '<a class="q5-rt'+(x.done?' is-done':'')+(x.locked?' is-locked':'')+'" href="'+cdGoHref('quests',x.id)+'" data-go="quests" data-goq="'+x.id+'" style="--c:'+cdEsc(x.reg?_q5RegCol(x.reg):'var(--dim)')+'" title="'+cdEsc(deT((x.isNum?'Kapitel ':'')+x.ch.ch+(x.locked?' · Spoiler':' · '+x.ch.name)+(x.reg?' · '+x.reg:'')))+'"><span>'+cdEsc(deT(x.lbl))+'</span></a>'
  ).join('<i class="q5-rt-ln" aria-hidden="true"></i>')+'</nav>';
  const regs=REG_KEYS.filter(r=>info.some(x=>x.reg===r));
  const legend='<div class="cd-chips q5-route-leg"><span class="q5-route-k">Schauplätze</span>'+regs.map(r=>_q5RegChip(r+' · '+info.filter(x=>x.reg===r).length,r)).join('')+'</div>';
  const hd=document.getElementById('mq-head');
  if(hd)hd.innerHTML=_q5Head({kicker:'Strang 2 · Hauptstory',title:'Hauptquests',
    sub:'Prolog, '+numCh.length+' Kapitel und Epilog. Jede Quest mit Trigger, Voraussetzung und Belohnung.',
    keys:['q-main'],glyph:'❢',tone:'gold',
    stats:[[MAIN_QUESTS.length,'Abschnitte'],[totalQ,'Quests'],[missN,'verpassbar'],[doneN,'Kapitel erledigt']],
    prog:{done:doneN,total:numCh.length,lbl:'Kapitel abgeschlossen (Kapitel-Guide)',label:doneN+' von '+numCh.length+' Kapiteln abgeschlossen'}})
    +'<div class="q5-routebox cd-spot">'+route+legend+'</div>';
  list.innerHTML='<div class="cd-folds q5-folds q5-chaps">'+info.map(x=>{
    const ch=x.ch,detailed=ch.quests.length&&typeof ch.quests[0]==='object';
    const hasMiss=detailed&&ch.quests.some(q=>q.miss);
    const names=ch.quests.slice(0,3).map(q=>String(typeof q==='object'?q.q:q).replace(/\s*\(.*$/,'')).join(' → ')+(ch.quests.length>3?' …':'');
    const lead=ch.boss?'Boss: '+ch.boss:'Quests: '+names;
    const unl=ch.unlock?String(ch.unlock).split(/\s*[(.]/)[0].trim():'';
    const chips=[];
    if(x.reg)chips.push({h:_q5RegChip(x.reg,x.reg)});
    chips.push({v:ch.quests.length,t:'Quests',c:'gold'});
    if(unl&&unl.length<=28)chips.push({i:'key',t:'Neu: '+unl,c:'ok',title:'Freischaltung: '+ch.unlock});
    if(hasMiss)chips.push({t:'verpassbar',i:'miss',c:'red'});
    const s=[(x.isNum?'Kapitel ':'')+ch.ch,ch.name,ch.boss||'',ch.unlock||'',ch.warn||'',
      ...ch.quests.map(q=>typeof q==='object'?[q.q,q.trigger,q.prereq,q.reward,q.tip||''].join(' '):q)].join(' ');
    const keys=x.isNum?['ch-'+ch.ch]:(ch.ch==='Prolog'?[]:['ch-epilog','ch-13']);
    if(x.reg)keys.push('reg-'+cdSlug(x.reg));
    const guide=x.isNum?'ch-'+ch.ch:(ch.ch==='Prolog'?'ch-1':'ch-Epilog');
    const body=()=>
      cdFacts([['Freischaltung',ch.unlock||'']]) /* Boss steht schon im Kurzsatz (aufgeklappt ungekürzt) */
      +(ch.warn?cdNote(ch.warn,{kind:'warn',title:'Achtung'}):'')
      +(detailed?'<ol class="cd-stepper q5-steps">'+ch.quests.map(q=>_q5Step(q)).join('')+'</ol>'
        :cdStepper(ch.quests.map(q=>String(q))))
      +'<p class="q5-more">'+cdGoLink('chapters',guide,'Im Kapitel-Guide öffnen')+'</p>';
    return cdFold({id:x.id,title:{h:'<span class="q5-kick">'+cdEsc(deT(x.isNum?'Kapitel '+ch.ch:ch.ch))+' </span>'+cdEsc(deN(ch.name))},lead,
      icon:x.lbl,chips,region:x.reg||undefined,tone:x.reg?undefined:'gold',
      scene:{keys:keys.concat('q-main'),region:x.reg||undefined,tone:x.reg?undefined:'gold',glyph:x.lbl},
      aside:(x.locked?'<button type="button" class="q5-spoil-btn"><span aria-hidden="true">🔒</span> Spoiler zeigen</button>':'')
        +(x.done?cdChip({t:'Abgeschlossen',i:'check',c:'ok'}):''),
      s,body,cls:'q5-chap'+(x.locked?' q5-spoil':'')+(x.done?' q5-done':''),attrs:{'data-go-id':x.id}});
  }).join('')+'</div>';
  const sel=document.getElementById('mq-spoiler');if(sel)sel.value=String(sp);
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(list);
}
function toggleChap(hd){
  delete hd.nextElementSibling.dataset.srchOpen;
  hd.nextElementSibling.classList.toggle('open');
  hd.querySelector('.chap-arr').classList.toggle('open');
  hd.setAttribute('aria-expanded', hd.nextElementSibling.classList.contains('open')?'true':'false');
}

// ===== SIDE QUESTS (frei) =====
let _q5SqF={reg:'all',st:'all'};
function renderSideQuests(){
  if(_q5Lazy('sq',renderSideQuests))return;
  _q5Wire();
  const el=document.getElementById('sq-list');
  if(!el||typeof SIDE_QUESTS==='undefined')return;
  const specials=SIDE_QUESTS.filter(q=>q.special);
  const normal=SIDE_QUESTS.filter(q=>!q.special);
  const done=new Set(loadSQ());
  const order=r=>{const i=REG_KEYS.indexOf(normReg(r));return i<0?99:i;};
  const regions=[...new Set(normal.map(q=>q.region))].sort((a,b)=>order(a)-order(b));
  const missN=SIDE_QUESTS.filter(q=>q.miss).length,doneAll=SIDE_QUESTS.filter(q=>done.has(q.q)).length;
  const card=q=>{
    const sp=!!q.special,reg=_q5Reg(q.region),on=done.has(q.q);
    const chips=sp?[{h:_q5RegChip(q.region,reg)}]:[];
    if(sp&&q.mount)chips.push({g:'♞',t:q.mount,c:'gold'});
    else if(q.prereq==='—')chips.push({i:'key',t:'kein Gate',c:'ok',title:'„—“ = kein eigenes Gate (ab Regions-Ankunft verfügbar)'});
    else{const cc=_q5ChapChip(q.prereq);if(cc)chips.push(cc);}
    const rw=_q5Short(q.reward);if(rw&&!sp)chips.push({g:'◆',t:rw,title:'Belohnung: '+q.reward});
    if(q.miss)chips.push({t:'verpassbar',i:'miss',c:'red'});
    else if(q.conf==='low')chips.push({t:'unsicher',c:'warn',title:'Quelle: unsicher'});
    const s=[q.q,q.region,q.trigger,q.prereq,q.boss||'',q.reward,q.craft||'',q.mount||'',q.tip||'',sp?'legendär mount sigil':'','nebenquest side quest'].join(' ');
    const body=()=>{
      const st=[{t:sp?'Voraussetzung (Auslösen)':'Voraussetzung',d:q.prereq},{t:'Start (Trigger)',d:q.trigger}];
      if(q.boss&&q.boss!=='—')st.push({t:'Boss & Sieg-Voraussetzung',d:q.boss});
      if(q.craft&&q.craft!=='—')st.push({t:'Crafting (Sigil)',d:q.craft});
      st.push({t:'Belohnung',d:q.reward});
      return cdStepper(st,'q5-steps q5-sq-steps')
        +(q.tip?cdNote(q.tip,{kind:q.miss?'miss':'info',title:q.miss?'Verpassbar':(sp?'Hinweis':'Notiz')}):'')
        +(q.conf&&q.conf!=='high'?'<p class="cd-src"><span class="cd-src-l">Quellenlage</span>'+(q.conf==='low'?'unsicher':'teils belegt')+'</p>':'');
    };
    /* R2 Abnahme (Barrierefreiheit): der Abhak-Knopf steckt nicht mehr im Faltkarten-Kopf (summary), sondern liegt als Geschwister
       daneben und wird per CSS über den Platzhalter im Kopf gelegt. Kein verschachteltes Bedienelement mehr; Optik und Klicklogik bleiben. */
    return '<div class="q5-sqw" data-cd-reveal>'+cdFold({title:q.q,lead:_q5First(q.trigger,170),icon:sp?'★':'❖',chips,
      region:reg||undefined,tone:sp?'gold':(reg?undefined:'gold'),
      scene:sp?{keys:['reg-'+cdSlug(reg||'')],region:reg||undefined,tone:'gold',glyph:'♞'}:undefined,
      aside:'<span class="q5-ck-ph" aria-hidden="true"></span>',s,body,
      cls:'q5-sq'+(sp?' q5-sp':'')+(on?' q5-done':''),
      attrs:{'data-q5-reg':cdSlug(reg||q.region),'data-q5-sp':sp?'1':null,'data-q5-miss':q.miss?'1':null,'data-filtered':'0'}})
      +_q5Ck('cd_sq_done',q.q,on,q.q)+'</div>';
  };
  const lane=(id,title,col,list,glyph)=>'<section class="q5-grp sq-lane" id="'+id+'" style="--c:'+cdEsc(col)+'">'
    +'<header class="q5-grp-hd"><span class="q5-grp-g cd-g" aria-hidden="true">'+glyph+'</span><h4 class="q5-grp-t">'+cdEsc(deT(title))+'</h4>'
    +'<span class="q5-grp-n" data-q5-n>'+list.filter(q=>done.has(q.q)).length+'/'+list.length+'</span></header>'
    +'<div class="cd-folds q5-folds q5-grid2">'+list.map(card).join('')+'</div></section>';
  const head=_q5Head({kicker:'Strang 4 · Nebenquests',title:'Nebenquests',
    sub:normal.length+' freie Side-Quests und '+specials.length+' legendäre Mount-Quests außerhalb von Hauptstory und Fraktionen, nach Region.',
    keys:['q-side'],glyph:'❖',tone:'ok',
    stats:[[normal.length,'Nebenquests'],[specials.length,'Legendäre Mounts'],[missN,'verpassbar'],[doneAll,'erledigt']],
    prog:{done:doneAll,total:SIDE_QUESTS.length,lbl:'erledigt',label:doneAll+' von '+SIDE_QUESTS.length+' Nebenquests erledigt'}});
  const notes='<div class="q5-notes q5-notes-2">'
    +_q5Clamp('<div class="q5-clp-t">'+cdNote('Townsfolk-Requests und Commissions skalieren mit dem Hauptquest-/Kapitel-Fortschritt (nicht mit Ruf): neue Aushänge erscheinen Stück für Stück, der Übergang Kapitel 4/5 öffnet einen großen Block. Fraktions-Quests haben eigene Ruf-/Contribution-Schwellen (Reiter Fraktionen).',{kind:'info',title:'Gating-Regel'})+'</div>',true,{m:1,l:4,more:'Ganze Gating-Regel'})
    +cdNote('Offene Pailune-Händler-Requests von Lola, Gunter und Harry können beim späteren Camp-Umzug als fehlgeschlagen markiert werden, vorher erledigen. Die Bewohner-Requests im Greymane Camp stehen auf der Seite Graumähnen-Camp.',{kind:'miss'})
    +'</div>';
  const pReg=[{v:'all',t:'Alle',n:SIDE_QUESTS.length},{v:'sp',t:'Legendäre Mounts',g:'★',n:specials.length}]
    .concat(regions.map(r=>({v:cdSlug(_q5Reg(r)||r),t:r,n:normal.filter(q=>q.region===r).length})))
    .map(x=>Object.assign(x,{on:x.v===_q5SqF.reg}));
  const pSt=[{v:'all',t:'Alle'},{v:'open',t:'Offen'},{v:'done',t:'Erledigt'},{v:'miss',t:'Verpassbar',n:missN}].map(x=>Object.assign(x,{on:x.v===_q5SqF.st}));
  const bar='<div class="q5-bar">'+cdPills(pReg,{name:'q5-sq-reg',label:'Region'})
    +'<div class="q5-bar-r">'+cdPills(pSt,{name:'q5-sq-st',label:'Status',cls:'cd-pills--violet q5-pills-st'})
    +'<span class="q5-cnt" id="q5-sq-cnt" aria-live="polite"></span>'
    +'<button type="button" class="q5-reset" onclick="if(confirm(\'Alle Side-Quest-Haken zurücksetzen?\')){saveSQ([]);renderSideQuests();renderQuestHero();}">Haken zurücksetzen</button></div></div>';
  el.innerHTML=head+notes+bar
    +(specials.length?lane('sq-lane-sp','Legendäre Mount-Quests (Sigil)','var(--gold)',specials,'★'):'')
    +regions.map((r,i)=>lane('sq-lane-'+i,r,_q5RegCol(r),normal.filter(q=>q.region===r),'❖')).join('');
  _q5SqApply();
}
/* Filter über Klassen (hide + data-filtered), kein Neuaufbau; Gruppen ohne sichtbare Karte: q5-off */
function _q5SqApply(){
  const el=document.getElementById('sq-list');if(!el)return;
  const done=new Set(loadSQ()),F=_q5SqF;let n=0,tot=0;
  el.querySelectorAll('.q5-sq').forEach(f=>{
    tot++;
    const name=(f.querySelector('.q5-ck')||f.parentElement.querySelector(':scope>.q5-ck'))?.dataset.q5Id||'';
    let ok=F.reg==='all'||(F.reg==='sp'?f.dataset.q5Sp==='1':f.dataset.q5Reg===F.reg);
    if(ok&&F.st==='open')ok=!done.has(name);
    else if(ok&&F.st==='done')ok=done.has(name);
    else if(ok&&F.st==='miss')ok=f.dataset.q5Miss==='1';
    f.dataset.filtered=ok?'0':'1';
    if(!ok)f.classList.add('hide');else if(f.classList.contains('hide'))f.classList.remove('hide');
    if(ok)n++;
  });
  el.querySelectorAll('.q5-grp').forEach(g=>g.classList.toggle('q5-off',!g.querySelector('.q5-sq[data-filtered="0"]')));
  const c=document.getElementById('q5-sq-cnt');if(c)c.textContent=n===tot?tot+' Quests':n+' von '+tot;
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(el);
}
function _q5SqRefresh(){
  const el=document.getElementById('sq-list');if(!el)return;
  const done=new Set(loadSQ());
  el.querySelectorAll('.q5-grp').forEach(g=>{
    const ks=[...g.querySelectorAll('.q5-sqw>.q5-ck')],d=ks.filter(k=>done.has(k.dataset.q5Id)).length;
    const n=g.querySelector('[data-q5-n]');if(n)n.textContent=d+'/'+ks.length;
  });
  const all=SIDE_QUESTS.filter(q=>done.has(q.q)).length,hd=el.querySelector('.q5-head');
  if(hd){_q5SetProg(hd.querySelector('[data-q5-hprog]'),all,SIDE_QUESTS.length,all+' von '+SIDE_QUESTS.length+' Nebenquests erledigt');
    const dd=hd.querySelectorAll('.cd-hero-stat dd');if(dd[3])dd[3].textContent=all;}
  if(_q5SqF.st==='open'||_q5SqF.st==='done')_q5SqApply();
}

// ===== QUEST HERO (Cockpit: True-Ending-Ring, nächste Schritte, Fortschritt der Strang-Reiter) =====
function _q5FacStats(){
  let tF=0,tQ=0,dQ=0;
  if(typeof FAC_DATA!=='undefined'&&FAC_DATA.regions){
    const d=cdCheckGet(_Q5_FAC_KEY);
    FAC_DATA.regions.forEach(r=>r.factions.forEach(f=>{tF++;f.quests.forEach(q=>{tQ++;if(d.has(_q5FacId(f,q)))dQ++;});}));
  }
  return {tF,tQ,dQ};
}
function renderQuestHero(){
  const el=document.getElementById('quest-hero');if(!el)return;
  const doneTE=(typeof loadTE==='function')?loadTE():[];
  const teTotal=TE_REQUIRED_IDS.size, teDone=doneTE.filter(id=>TE_REQUIRED_IDS.has(id)).length;
  const tePct=teTotal?Math.round(teDone/teTotal*100):0;
  const chDone=(typeof lsJson==='function')?lsJson('cd_ch_done',[]):[];
  const numCh=MAIN_QUESTS.filter(c=>/^\d+$/.test(c.ch));
  const doneChCount=numCh.filter(c=>chDone.includes(parseInt(c.ch,10))).length;
  const fs=_q5FacStats();
  const sqTotal=(typeof SIDE_QUESTS!=='undefined')?SIDE_QUESTS.length:0;
  const sqL=loadSQ(),sqDone=(typeof SIDE_QUESTS!=='undefined')?SIDE_QUESTS.filter(q=>sqL.includes(q.q)).length:0;
  const nextCh=numCh.find(c=>!chDone.includes(parseInt(c.ch,10)));
  const nextTE=TRUE_ENDING.find(t=>t.required&&!doneTE.includes(t.id));
  const sp=(typeof loadSpoilerChapter==='function')?loadSpoilerChapter():0;
  const chLocked=nextCh&&sp>0&&parseInt(nextCh.ch,10)>sp;
  const step=(g,k,t,go,tone)=>'<a class="q5-next" href="'+go.href+'" data-go="'+go.sec+'" data-goq="'+cdEsc(go.q)+'"'+(go.tab?' data-tab="'+go.tab+'"':'')+' style="--c:'+tone+'">'
    +'<span class="q5-next-g cd-g" aria-hidden="true">'+g+'</span><span class="q5-next-tx"><span class="q5-next-k">'+cdEsc(k)+'</span><span class="q5-next-t">'+cdEsc(deT(t))+'</span></span>'+cdIcon('go')+'</a>';
  let nx='';
  nx+=nextCh?step(nextCh.ch,'Weiter in der Story','Kap. '+nextCh.ch+(chLocked?'':' · '+nextCh.name),{href:cdGoHref('chapters','ch-'+nextCh.ch),sec:'chapters',q:'ch-'+nextCh.ch},'var(--gold)')
    :'<span class="q5-next is-done"><span class="q5-next-g cd-g" aria-hidden="true">✓</span><span class="q5-next-tx"><span class="q5-next-k">Story</span><span class="q5-next-t">Alle Kapitel erledigt</span></span></span>';
  nx+=nextTE?step('✺','Nächste Pflicht für das True Ending',nextTE.task.length>60?nextTE.task.slice(0,58)+' …':nextTE.task,{href:cdGoHref('quests',nextTE.task),sec:'quests',q:nextTE.task,tab:'te'},'var(--red)')
    :'<span class="q5-next is-done"><span class="q5-next-g cd-g" aria-hidden="true">✓</span><span class="q5-next-tx"><span class="q5-next-k">True Ending</span><span class="q5-next-t">Alle Pflichtaufgaben erledigt</span></span></span>';
  el.innerHTML='<div class="q5-ring" style="--p:'+tePct+'" role="img" aria-label="True Ending: '+teDone+' von '+teTotal+' Pflichtaufgaben erledigt"><span><b>'+tePct+'%</b><small>True Ending</small></span></div>'
    +'<div class="q5-ck-main"><p class="q5-ck-k">Dein Quest-Stand</p><p class="q5-ck-t">'+teDone+' von '+teTotal+' Pflichtaufgaben fürs versteckte Ende</p>'
    +'<div class="q5-nexts">'+nx+'</div></div>';
  const tab=(id,txt,d,t)=>{const s=document.getElementById('q5-ts-'+id),b=document.getElementById('q5-tb-'+id);if(s)s.textContent=txt;if(b)b.style.setProperty('--p',(t?Math.round(d/t*100):0)+'%');};
  tab('te',teDone+'/'+teTotal+' Pflicht',teDone,teTotal);
  tab('mq',doneChCount+'/'+numCh.length+' Kapitel',doneChCount,numCh.length);
  tab('fac',fs.dQ+'/'+fs.tQ+' Quests',fs.dQ,fs.tQ); /* Fraktionszahl steht im Strang-Kopf; einzeilig wie die übrigen Reiter */
  tab('sq',sqDone+'/'+sqTotal+' erledigt',sqDone,sqTotal);
}

// ===== FACTIONS =====
// Einheitliche Kennzeichnung verpassbarer Inhalte: Text „verpassbar“ (CSS setzt Großbuchstaben),
// Klasse tag tw (Warnfarbe). MISS_CHIP_SM ist die kompakte Form neben Namen in Tabellenzellen.
const MISS_CHIP='<span class="tag tw" title="Kann verpasst werden – Details im Text">verpassbar</span>';
const MISS_CHIP_SM='<span class="tag tw miss-chip-sm" title="Kann verpasst werden – Details im Text">verpassbar</span>';
function facBadges(q){
  let b='';
  if(q.special) b+='<span class="tag tsp">&#9733; '+escHtml(deT(typeof q.special==='string'?q.special:'Legendär'))+'</span>';
  if(q.miss) b+=MISS_CHIP;
  if(q.conf==='medium') b+='<span class="tag tx">Quelle: teils belegt</span>';
  else if(q.conf==='low') b+='<span class="tag tr">Quelle: unsicher</span>';
  return b;
}
function _q5FacId(f,q){return cdSlug(f.name)+'--'+cdSlug(q.q);}
/* Symbol je Fraktionsart, nur aus dem Namen abgeleitet (Darstellung, keine Spielangabe) */
function _q5FacGlyph(n){
  n=String(n);
  if(/Hexen|Witch/i.test(n))return '☾';
  if(/House|Haus|Count/i.test(n))return '⚜';
  if(/Guild|Merchant|Trad|Company|Collective|Confection|Oil/i.test(n))return '⚖';
  if(/Institute|Society|Research|Academy|Ironwheel|H\.A\.L\.L|Tinker|rail/i.test(n))return '⚙';
  if(/Militia|Order|Force|knight|Fangs|Outlaws|Orcs|Wyvern/i.test(n))return '⚔';
  if(/Tribe|Clan|Alliance|Guardians|Sage|Dusksong|Lords/i.test(n))return '⛺';
  if(/Parish|Healing|Retreat|Serpent/i.test(n))return '✠';
  if(/Requests|Commissions|Politics/i.test(n))return '✉';
  return '⚑';
}
/* Banner aus dem Spiel, wenn belegt; sonst das Textsymbol */
function _q5FacIcon(n){const s=facWappen(n);return s?{src:s,alt:'Banner: '+n}:_q5FacGlyph(n);}
let _q5FacF='all';
function renderFactions(){
  if(_q5Lazy('fac',renderFactions))return;
  _q5Wire();
  const el=document.getElementById('fac-list');if(!el)return;
  const done=cdCheckGet(_Q5_FAC_KEY);
  const tF=FAC_DATA.regions.reduce((n,r)=>n+r.factions.length,0);
  const tQ=FAC_DATA.regions.reduce((n,r)=>n+r.factions.reduce((m,f)=>m+f.quests.length,0),0);
  const tN=FAC_DATA.regions.reduce((n,r)=>n+r.factions.filter(f=>f.isNew).length,0);
  const dQ=FAC_DATA.regions.reduce((n,r)=>n+r.factions.reduce((m,f)=>m+f.quests.filter(q=>done.has(_q5FacId(f,q))).length,0),0);
  const head=_q5Head({kicker:'Strang 3 · Fraktionen',title:'Fraktionsquests',
    sub:tF+' Fraktionen in '+FAC_DATA.regions.length+' Regionen. Jede Quest mit Trigger (Start-NPC/Ort), Voraussetzung (Kapitel-Gate, Vorquest, Ruf, Item) und Belohnung.',
    keys:['q-faction'],glyph:'⚑',tone:'violet',
    stats:[[tF,'Fraktionen'],[tQ,'Quests'],[tN,'neu erfasst'],[dQ,'erledigt']],
    prog:{done:dQ,total:tQ,lbl:'Quests abgehakt',label:dQ+' von '+tQ+' Fraktionsquests abgehakt'}});
  const legend='<div class="q5-notes">'+cdNote({h:cdChip({t:'verpassbar',i:'miss',c:'red'})+' kann verpasst werden · '+cdChip({t:'Quelle: teils belegt'})+' / '+cdChip({t:'Quelle: unsicher',c:'warn'})+' quellenabhängige Angabe. Haken hier sind neu und nur in diesem Browser gespeichert.'},{kind:'info',title:'Kennzeichnung'})
    +cdSrc(['game8','PowerPyx','Fextralife','gamerant','thegamer'],'Hauptquellen')+'</div>';
  const rName=r=>String(r).split(' (')[0];
  const pills=cdPills([{v:'all',t:'Alle',n:tF,on:_q5FacF==='all'}].concat(FAC_DATA.regions.map(r=>({v:cdSlug(r.region),t:rName(r.region),n:r.factions.length,on:_q5FacF===cdSlug(r.region)}))),{name:'q5-fac-reg',label:'Region'});
  const fold=(f,r)=>{
    const reg=_q5Reg(r.region),ids=f.quests.map(q=>_q5FacId(f,q)),dc=ids.filter(i=>done.has(i)).length;
    const lead=_q5First(f.overview,190),hasOv=lead!==String(f.overview).trim();
    const chips=[f.quests.length?{v:f.quests.length,t:f.quests.length===1?'Quest':'Quests',c:'gold'}:{t:'nur Übersicht'}];
    const cc=f.quests[0]&&_q5ChapChip(f.quests[0].prereq);if(cc)chips.push(cc);
    if(f.isNew)chips.push({t:'NEU',c:'ok'});
    if(f.quests.some(q=>q.miss))chips.push({t:'verpassbar',i:'miss',c:'red'});
    const imgs=f.quests.map(q=>_q5FacImgs(f,q)),ni=imgs.reduce((n,l)=>n+(l?l.length:0),0);
    if(ni)chips.push({v:ni,t:'Bilder',c:'ok'});
    const s=[f.name,f.overview,r.region,'fraktion fraktionsquest',ni?'bilder bildanleitung':'',...f.quests.map(q=>[q.q,q.trigger,q.prereq,q.reward].join(' '))].join(' ');
    const body=()=>(hasOv?'<p class="q5-ov">'+cdEsc(deT(f.overview))+'</p>':'')
      +(f.quests.length?'<ol class="cd-stepper q5-steps">'+f.quests.map((q,i)=>_q5Step(q,{key:_Q5_FAC_KEY,id:ids[i],on:done.has(ids[i]),imgs:imgs[i]})).join('')+'</ol>'
        :cdNote('Für diese Fraktion sind keine einzelnen Quests erfasst.',{kind:'info'}));
    return cdFold({title:f.name,lead,icon:_q5FacIcon(f.name),chips,region:reg||undefined,tone:reg?undefined:'gold',
      prog:f.quests.length?{done:dc,total:f.quests.length}:null,s,body,
      cls:'q5-fac'+(hasOv?' q5-hasov':'')+(f.quests.length&&dc===f.quests.length?' q5-done':''),attrs:{'data-q5-fac':cdSlug(f.name)}});
  };
  const groups=FAC_DATA.regions.map(r=>{
    const fq=r.factions.reduce((n,f)=>n+f.quests.length,0),reg=_q5Reg(r.region);
    return '<section class="q5-grp sq-lane" data-q5-reg="'+cdSlug(r.region)+'" style="--c:'+cdEsc(reg?_q5RegCol(reg):'var(--gold)')+'">'
      +'<header class="q5-grp-hd">'+(facWappen(r.region,'reg')?'<span class="q5-grp-g is-wappen" aria-hidden="true">'+facWappenImg(r.region,'reg')+'</span>':'<span class="q5-grp-g cd-g" aria-hidden="true">⚑</span>')+'<h4 class="q5-grp-t">'+cdEsc(deT(r.region))+'</h4><span class="q5-grp-n">'+r.factions.length+' Fraktionen · '+fq+' Quests</span></header>'
      +'<div class="cd-folds q5-folds q5-grid2">'+r.factions.map(f=>fold(f,r)).join('')+'</div></section>';
  }).join('');
  const libS='Liberation Re-Blockade 1.05 23 Forts und Steinbrüche Stand Patch 1.05.00 regionsübergreifendes Endgame-System 13 Fraktionen nicht belegt Notable Forts Fort Warspike Multishot-Lehrer Gorthak Ironworks Delesyia beste Armaments-Quelle Karin Quarry House Roberts';
  const liberation='<section class="q5-grp sq-lane" data-q5-reg="liberation" style="--c:'+cdEsc(_q5RegCol('Endgame'))+'">'
    +'<header class="q5-grp-hd"><span class="q5-grp-g cd-g" aria-hidden="true">⛫</span><h4 class="q5-grp-t">Regionsübergreifend</h4><span class="q5-grp-n">Endgame-System</span></header>'
    +'<div class="cd-folds q5-folds">'+cdFold({title:'Liberation · Re-Blockade [1.05]',lead:'23 Forts und Steinbrüche (Stand Patch 1.05.00; regionsübergreifendes Endgame-System).',icon:'⛫',
      chips:[{v:23,t:'Forts & Steinbrüche',c:'gold'},{t:'Patch 1.05.00'}],tone:'red',s:libS,cls:'q5-fac',
      body:'<p>Die frühere Angabe „13 Fraktionen“ ist <b title="Die Patch-Notes 1.05.00 nennen nur die Re-Blockade für 23 Forts, keine Zahl beteiligter Fraktionen">nicht belegt</b>.</p>'
        +cdFacts([['Fort Warspike','Multishot-Lehrer!'],['Gorthak Ironworks Delesyia','beste Armaments-Quelle'],['Karin Quarry','House Roberts']],{cls:'q5-forts'})})+'</div></section>';
  el.innerHTML=head+legend+'<div class="q5-bar">'+pills+'</div>'+groups+liberation;
  if(!el.dataset.q5Shots){el.dataset.q5Shots='1';
    el.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.q5-shot');if(!b)return;
      openRuinImg(b.getAttribute('data-full'),b.getAttribute('data-cap'));if(typeof _mimSrcLbl==='function')_mimSrcLbl('Bildanleitung');});}
  _q5FacApply();
}
function _q5FacApply(){
  const el=document.getElementById('fac-list');if(!el)return;
  el.querySelectorAll('.q5-grp').forEach(g=>{
    const ok=_q5FacF==='all'||g.dataset.q5Reg===_q5FacF;
    g.classList.toggle('q5-off',!ok);
    g.querySelectorAll('.q5-fac').forEach(f=>{f.dataset.filtered=ok?'0':'1';if(!ok)f.classList.add('hide');else if(f.classList.contains('hide'))f.classList.remove('hide');});
  });
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(el);
}
function _q5FacRefresh(fold){
  const el=document.getElementById('fac-list');if(!el)return;
  const done=cdCheckGet(_Q5_FAC_KEY);
  if(fold){
    const ids=[...fold.querySelectorAll('.q5-st[data-q5-id]')].map(x=>x.dataset.q5Id),dc=ids.filter(i=>done.has(i)).length;
    _q5SetProg(fold.querySelector(':scope>summary .cd-fold-aside'),dc,ids.length);
    fold.classList.toggle('q5-done',!!ids.length&&dc===ids.length);
  }
  const s=_q5FacStats(),hd=el.querySelector('.q5-head');
  if(hd){_q5SetProg(hd.querySelector('[data-q5-hprog]'),s.dQ,s.tQ,s.dQ+' von '+s.tQ+' Fraktionsquests abgehakt');
    const dd=hd.querySelectorAll('.cd-hero-stat dd');if(dd[3])dd[3].textContent=s.dQ;}
}
/* ==== /R2 B5 · Quests ==== */

// ===== LOCATIONS =====
// Orte-Karten (B5, 08.10.2026): Typ-Symbol auf Regionsband, Anriss + "Mehr lesen", Gruppen je Hauptregion,
// Patch-Hinweise (Typ mit [x.xx] bzw. Region Einstellungen/Skill-Tree/...) als eingeklappter Block am Ende.
// Farben je Hauptregion aus BOSS_PH_PALETTES (d04). Symbole sind Text-Glyphen (U+FE0E = Textdarstellung), damit sie die Regionsfarbe annehmen.
const _LOC_REGS=['Hernand','Pailune','Demeniss','Delesyia','Crimson Desert','The Abyss'];
const _LOC_HINT_REG=/^(Einstellungen|PC-Performance|Skill-Tree|Überall|Alle Regionen|Wild)$/;
const _LOC_KINDS=[
  {re:/Stadt/,g:'⌂',de:'Stadt',c:'tx'},
  {re:/Dungeon|Farm/,g:'⛏︎',de:'Dungeon / Farm',c:'tx'},
  {re:/Alchemy/,g:'⚗︎',de:'Alchemie',c:'tx'},
  {re:/Witch/,g:'☾',de:'Hexe',c:'tg'},
  {re:/Sanctum/,g:'✠',de:'Sanktum',c:'tg'},
  {re:/Boss/,g:'☠︎',de:'Boss',c:'tr'},
  {re:/Mount/,g:'♞',de:'Reittier',c:'tx'},
  {re:/Unique/,g:'⚔︎',de:'Einzigartige Waffe',c:'tw'},
  {re:/Camp/,g:'▲',de:'Camp',c:'tx'},
  {re:/Crafting/,g:'⚒︎',de:'Werkstatt',c:'tx'},
  {re:/Abyss/,g:'✺',de:'Abyss',c:'tx'},
  {re:/Faction/,g:'⚑',de:'Fraktion',c:'tx'},
  {re:/Quest Item/,g:'❢',de:'Quest-Item',c:'tx'},
  {re:/Skill/,g:'✧',de:'Skill',c:'tx'},
  {re:/Story/,g:'✎',de:'Story',c:'tx'}
];
function _locMain(r){r=String(r||'').trim();return _LOC_REGS.find(k=>r.indexOf(k)===0)||'';}
function _locSub(r){const m=String(r||'').match(/\(([^)]*)\)/);return m?m[1].trim():'';}
// Admin 08.10.2026: Boss-Revanchen und Minispiel-Orte (z. B. The Laughing Marionette) sind echte Orte und bleiben im Raster.
function _locIsHint(l){const t=String(l.type||'');return (/\[\d[\d.]*\]/.test(t)&&!/Rematch|Minigame/.test(t))||_LOC_HINT_REG.test(String(l.region||'').trim());}
// Typ-Schluesselwoerter in Reihenfolge ihres Auftretens im type-String: erstes = grosses Symbol, weitere = Chips.
function _locKinds(type){
  type=String(type||'');
  const hit=[];
  _LOC_KINDS.forEach(k=>{const i=type.search(k.re);if(i>=0)hit.push([i,k]);});
  hit.sort((a,b)=>a[0]-b[0]);
  return hit.map(h=>h[1]);
}
function _locPal(key){
  const p=(typeof BOSS_PH_PALETTES!=='undefined')?BOSS_PH_PALETTES[key]:null;
  return p?'--lc-bg:'+p.bg+';--lc-acc:'+p.acc+';--lc-tx:'+p.text:'--lc-bg:var(--vellum-deep);--lc-acc:var(--line-strong);--lc-tx:var(--iron-soft)';
}
function _locKap(desc){const out=[];String(desc||'').replace(/Kap\.\s*(\d+)/g,(m,n)=>{if(out.indexOf(n)<0)out.push(n);return m;});return out;}
// Anriss: erster Satz (45 bis 200 Zeichen) bzw. ca. 160 Zeichen an der Wortgrenze; ab max Zeichen Gesamtlaenge wird gekuerzt.
function _locSplit(t,max){
  t=String(t==null?'':t).trim();
  if(t.length<=max)return {head:t,rest:''};
  const headMax=Math.min(200,max);
  const abbr=/(?:^|[\s(])(?:Kap|ca|Nr|bzw|vgl|inkl|ggf|evtl|etc|Dr|St)$/i;
  const re=/[.!?](?=\s+[A-ZÄÖÜ„"'(])/g;
  let m,end=0;
  while((m=re.exec(t))){
    if(abbr.test(t.slice(0,m.index)))continue;
    if(m.index+1<45)continue;
    if(m.index+1<=headMax)end=m.index+1;
    break;
  }
  if(!end){
    let c=t.lastIndexOf(' ',160);
    if(c<90)c=160;
    return {head:t.slice(0,c).replace(/[\s,;:(–—-]+$/,'')+'…',rest:'…'+t.slice(c).trim()};
  }
  return {head:t.slice(0,end),rest:t.slice(end).trim()};
}
function _locMoreHtml(rest,wasOpen){
  return rest?`<details class="item-more"${wasOpen?' open':''}><summary onclick="this.parentElement.removeAttribute('data-srch-open')">Mehr lesen</summary><div class="item-more-body"><p class="loc-rest">${escHtml(deT(rest))}</p></div></details>`:'';
}
function _locCard(l,show,wasOpen){
  const kinds=_locKinds(l.type);
  const k0=kinds[0]||{g:'◈',de:String(l.type||''),c:'tx'};
  const main=_locMain(l.region),sub=_locSub(l.region);
  const regTxt=main?(main+(sub?' · '+sub:'')):String(l.region||'');
  const sp=_locSplit(l.desc,230);
  const s=[l.name,l.region,l.type,l.desc].concat(kinds.map(k=>k.de)).join(' ').toLowerCase();
  const vis=[l.name,l.region,l.type,sp.head].concat(kinds.map(k=>k.de)).join(' ').toLowerCase();
  const chips=(kinds.length?kinds.slice(0,2).map(k=>`<span class="tag ${k.c}">${escHtml(deT(k.de))}</span>`):[`<span class="tag tx">${escHtml(deT(l.type))}</span>`]);
  _locKap(l.desc).slice(0,2).forEach(n=>chips.push(`<span class="tag pv" title="Im Text genannt: Kap. ${n}">Kap. ${n}</span>`));
  return `<div class="card loc-card${show?'':' hide'}" data-filtered="${show?'0':'1'}" data-s="${escHtml(s)}" data-item-id="${escHtml(l.name)}" data-item-visible="${escHtml(vis)}" data-item-hidden="${escHtml(sp.rest)}" style="${_locPal(main)}">
    <div class="loc-hd"><span class="loc-wm" aria-hidden="true">${k0.g}</span><span class="loc-sym" aria-hidden="true">${k0.g}</span>
      <div class="loc-hd-t"><div class="loc-reg" title="${escHtml(deT(l.region))}">${escHtml(deT(regTxt))}</div><h4 class="loc-name">${escHtml(deN(l.name))}</h4></div></div>
    <div class="loc-bd"><div class="cm loc-chips">${chips.slice(0,4).join('')}</div>
      <p class="loc-teaser">${escHtml(deT(sp.head))}</p>${_locMoreHtml(sp.rest,wasOpen)}</div>
  </div>`;
}
function _locPatchHtml(hints){
  const items=hints.map(l=>{
    const s=[l.name,l.region,l.type,l.desc].join(' ').toLowerCase();
    return `<div class="loc-pc" data-filtered="0" data-s="${escHtml(s)}"><div class="loc-pc-h"><span class="loc-pc-n">${escHtml(deN(l.name))}</span><span class="tag tx">${escHtml(deT(l.type))}</span></div><div class="loc-pc-r">${escHtml(deT(l.region))}</div><p class="loc-pc-d">${escHtml(l.desc)}</p></div>`;
  }).join('');
  return `<details class="loc-patch"><summary onclick="this.parentElement.removeAttribute('data-srch-open')">Weitere Hinweise aus Patches (${hints.length})</summary><div class="loc-patch-list">${items}</div></details>`;
}
function renderLocs(){
  const reg=document.getElementById('lf-reg').value;
  const type=document.getElementById('lf-type').value;
  const host=document.getElementById('loc-grid');
  const was={};
  host.querySelectorAll('.card[data-item-id] details.item-more[open]').forEach(d=>{if(d.dataset.srchOpen!=='1')was[d.closest('.card').dataset.itemId]=1;});
  const places=[],hints=[];
  LOCATIONS.forEach(l=>(_locIsHint(l)?hints:places).push(l));
  const by={};
  let shown=0;
  places.forEach(l=>{
    const main=_locMain(l.region);
    const show=(!reg||main===reg)&&(!type||String(l.type).includes(type));
    if(show)shown++;
    (by[main]=by[main]||[]).push(_locCard(l,show,!!was[l.name]));
  });
  const order=_LOC_REGS.concat(['']);
  host.innerHTML=order.filter(k=>by[k]).map(k=>`<div class="loc-grp" style="${_locPal(k)}"><h3 class="loc-grp-t">${k?escHtml(k):'Weitere Orte'}</h3><div class="loc-grp-bd">${by[k].join('')}</div><span class="loc-grp-n" aria-hidden="true"></span></div>`).join('')+(shown?'':'<p class="loc-empty">Keine Orte für diese Auswahl.</p>');
  const pc=document.getElementById('loc-patch');
  if(pc){
    if(hints.length&&!pc.dataset.built){pc.innerHTML=_locPatchHtml(hints);pc.dataset.built='1';}
    const off=!!(reg||type);
    pc.classList.toggle('hide',off);
    pc.dataset.filtered=off?'1':'0';
  }
  const intro=document.getElementById('loc-intro');
  if(intro)intro.innerHTML=`<b>${places.length}</b> Orte in <b>${order.filter(k=>k&&by[k]).length}</b> Regionen und <b>${BELL_TOWERS.length}</b> Glocken. Eine Weltkarte findest du unter <a href="#" onclick="showSec('map');return false;">Karte</a>.`;
}
// Glocken als Karten (B5): Farbe nur, wenn eine Paletten-Region woertlich in Name oder Ort steht; sonst neutral.
function renderBells(){
  const host=document.getElementById('bell-grid');
  if(!host)return;
  const was={};
  host.querySelectorAll('.card[data-item-id] details.item-more[open]').forEach(d=>{if(d.dataset.srchOpen!=='1')was[d.closest('.card').dataset.itemId]=1;});
  host.innerHTML=BELL_TOWERS.map(b=>{
    const nm=String(b.name||''),lc=String(b.loc||'');
    const key=_LOC_REGS.find(k=>nm.indexOf(k)>=0)||_LOC_REGS.find(k=>lc.indexOf(k)>=0)||'';
    const lbl=nm.replace(/^Toll of\s+/i,'');
    const sp=_locSplit(b.warn,200);
    const id='Glocke '+b.n;
    const s=[b.name,b.loc,b.mech,b.warn,'glocke glockenturm bell tower'].join(' ').toLowerCase();
    const vis=[b.name,b.loc,b.mech,sp.head,'glocke'].join(' ').toLowerCase();
    return `<div class="card loc-card bell-card" data-filtered="0" data-s="${escHtml(s)}" data-item-id="${escHtml(id)}" data-item-visible="${escHtml(vis)}" data-item-hidden="${escHtml(sp.rest)}" style="${_locPal(key)}">
    <div class="loc-hd"><span class="loc-wm" aria-hidden="true">\u{1F514}︎</span><span class="loc-sym" aria-hidden="true">\u{1F514}︎</span>
      <div class="loc-hd-t"><div class="loc-reg">${escHtml(deT(lbl))}</div><h4 class="loc-name">${escHtml(deT(nm))}</h4></div>
      <span class="bell-no" title="Glocke Nr. ${escHtml(deT(b.n))}">Nr. ${escHtml(deT(b.n))}</span></div>
    <div class="loc-bd">
      <p class="bell-row"><span class="bell-k">Ort</span><span>${escHtml(deT(lc))}</span></p>
      <p class="bell-row"><span class="bell-k">Mechanik</span><span>${escHtml(deT(b.mech))}</span></p>
      ${b.warn?`<div class="bell-warn"><div class="bell-warn-t"><span aria-hidden="true">⚠︎</span><span>${escHtml(deT(sp.head))}</span></div>${_locMoreHtml(sp.rest,!!was[id])}</div>`:''}
    </div>
  </div>`;
  }).join('');
}

// ===== ARMOR HELPERS =====
function wTypeIcon(type){
  const svgs={
    'Sword':'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0"><path d="M3 3l11 11M14 3l-1.5 1.5M3 14l1.5-1.5M10 6l-4 4M6 16l-2-2 1-2 3-1" stroke="#e04535" stroke-width="1.5" stroke-linecap="round"/><circle cx="4" cy="16" r="1.2" fill="#c9a227"/></svg>',
    'Greatsword':'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0"><path d="M2 2l16 16M16 2l-1 1M2 16l1-1M9 5L5 9" stroke="#e04535" stroke-width="2" stroke-linecap="round"/><rect x="2" y="14.5" width="4" height="1.5" rx="0.7" fill="#c9a227"/></svg>',
    'Curved Sword':'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0"><path d="M3 17 Q3 8 14 3" stroke="#e04535" stroke-width="1.5" stroke-linecap="round" fill="none"/><circle cx="4" cy="16" r="1.2" fill="#c9a227"/><path d="M14 3l1.5-1 .5 1.5" stroke="#e04535" stroke-width="1.2" stroke-linecap="round"/></svg>',
    'Halberd':'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0"><path d="M4 16L16 4" stroke="#e04535" stroke-width="1.5" stroke-linecap="round"/><path d="M16 4l-3 1 2-3z" fill="#e04535"/><path d="M14 6l3-2" stroke="#c9a227" stroke-width="1"/></svg>',
    'Rapier':'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0"><path d="M3 17L17 3" stroke="#e04535" stroke-width="1" stroke-linecap="round"/><path d="M7 13l3-3" stroke="#c9a227" stroke-width="2.5" stroke-linecap="round"/><circle cx="4" cy="16" r="1.2" fill="#c9a227"/></svg>',
    'Knuckles':'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0"><rect x="4" y="8" width="12" height="7" rx="2" stroke="#e04535" stroke-width="1.5"/><rect x="5" y="5" width="2.5" height="4" rx="1" fill="#e04535"/><rect x="8.7" y="5" width="2.5" height="4" rx="1" fill="#e04535"/><rect x="12.5" y="5" width="2.5" height="4" rx="1" fill="#e04535"/></svg>',
    'Shield':'<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0"><path d="M10 2L3 5v5c0 3.5 3 6.5 7 8 4-1.5 7-4.5 7-8V5z" stroke="#c9a227" stroke-width="1.5" fill="rgba(201,162,39,.08)"/></svg>'
  };
  for(const k of Object.keys(svgs)){if(type.includes(k))return svgs[k];}
  return svgs['Sword'];
}
function armorTypeIcon(type){
  const map={
    'Kopf':'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4C8.7 4 6 6.7 6 10v4h12v-4c0-3.3-2.7-6-6-6z" stroke="#c9a227" stroke-width="1.5" fill="rgba(201,162,39,.1)"/><rect x="7" y="14" width="10" height="3" rx="1" stroke="#c9a227" stroke-width="1.5" fill="rgba(201,162,39,.1)"/></svg>',
    'Torso':'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 4l-3 3v10h14V7l-3-3H8z" stroke="#e04535" stroke-width="1.5" fill="rgba(180,45,32,.1)"/><line x1="12" y1="4" x2="12" y2="17" stroke="#e04535" stroke-width="1" opacity=".4"/></svg>',
    'Hände':'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 12V7a1 1 0 012 0v4m0-4V6a1 1 0 012 0v5m0-4a1 1 0 012 0v4m0-3a1 1 0 012 0v6c0 3-2 5-5 5H9c-1.5 0-3-1-3-3v-3l1-2" stroke="#d4742a" stroke-width="1.5" stroke-linecap="round" fill="rgba(212,116,42,.08)"/></svg>',
    'Schuhe':'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 17h12l2-5H8L6 8H4z" stroke="#c9a227" stroke-width="1.5" fill="rgba(201,162,39,.08)" stroke-linejoin="round"/><rect x="4" y="17" width="14" height="2.5" rx="1" stroke="#c9a227" stroke-width="1.5" fill="rgba(201,162,39,.1)"/></svg>',
    'Mantel':'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3C8 3 5 5 5 8v10l7-3 7 3V8c0-3-3-5-7-5z" stroke="#8a6d18" stroke-width="1.5" fill="rgba(138,109,24,.12)"/></svg>'
  };
  return map[type]||map['Torso'];
}
function armorTypeGrad(type){
  const map={
    'Kopf':'linear-gradient(90deg,rgba(201,162,39,.07) 0%,transparent 70%)',
    'Torso':'linear-gradient(90deg,rgba(180,45,32,.07) 0%,transparent 70%)',
    'Hände':'linear-gradient(90deg,rgba(212,116,42,.07) 0%,transparent 70%)',
    'Schuhe':'linear-gradient(90deg,rgba(201,162,39,.05) 0%,transparent 70%)',
    'Mantel':'linear-gradient(90deg,rgba(138,109,24,.07) 0%,transparent 70%)'
  };
  return map[type]||'transparent';
}

// ===== ARMOR =====
// Provenienz-Marke. prov sagt, WOHER der Wert eines Eintrags stammt — nicht, wie
// gut er belegt ist. Die Grenze import/guide ist in Wahrheit die Schreibweise des
// Wertformats im Datenbestand und trennt Import-Chargen; deshalb steht das auch
// so im Erklaerkasten ueber dem Raster und wird nicht als Guetesiegel verkauft.
function armorProvBadge(p){const m=ARMOR_PROV[p];return m?`<span class="tag ${m.cls}" title="${escHtml(deT(m.tip))}">${m.lbl}</span>`:'';}
// Material steckt laut Fakten-Audit nur im Namen, nicht in den Werten — deshalb
// wird es aus dem Namen gelesen und nicht als eigener Stat behauptet.
function armorMat(n){return /\bchain\b/i.test(n)?'Chain':/\bplate\b/i.test(n)?'Plate':/\bleather\b/i.test(n)?'Leather':/\bcloth\b/i.test(n)?'Cloth':'';}
// Def/Atk fuer die Sortierung aus dem Effekt-Text lesen. Nur der Teil VOR einer
// Klammer zaehlt: dahinter stehen Quellenangaben mit eigenen Zahlen ("Def 2-4
// (game8 3, Fextralife 4)"). Bei Spannen gilt der untere Wert, das ist die
// vorsichtigere Lesart. 301 der 337 Eintraege haben so eine Zahl, der Rest
// sortiert ans Ende.
function armorNum(eff,key){const vorn=String(eff||'').split('(')[0];const m=new RegExp(key+'\\s*[+→]?\\s*(\\d+)','i').exec(vorn);return m?+m[1]:null;}

/* Rüstungskarte als reine Funktion (renderArmor und DLC-Ausrüstung nutzen sie; Markup byte-gleich zum früheren Inline-Template). */
function _armorCardHtml(a,wasOpen,o){
    const typeColor=a.type==='Kopf'?'tw':a.type==='Torso'?'tr':a.type==='Schuhe'?'tg':a.type==='Hände'?'tw':'tx';
    const sourceText=a.source&&a.source.trim()?a.source:'Sammelimport';
    const s=[a.name,a.type,sourceText,a.effect,a.notes,a.dlc?'dlc '+a.dlc:''].join(' ').toLowerCase();
    const hidden=[sourceText,a.notes].filter(Boolean).join(' ');
    const visible=[a.name,a.type,a.effect].filter(v=>v).join(' ').toLowerCase();
    const srcDisp=sourceText!=='Sammelimport'?sourceText:'<span class="tag tx" title="Sammelimport — Quelle nicht recherchiert">Sammelimport</span>';
    return `<div class="card" data-s="${s}" data-item-id="${escHtml(a.name)}" data-item-hidden="${escHtml(hidden)}" data-item-visible="${escHtml(visible)}" data-type="${escHtml(a.type)}" data-mat="${armorMat(a.name)}" data-prov="${escHtml(a.prov||'import')}" data-res="${armorRes(a).join(' ')}">
      ${ARMOR_IMGS[a.name]?`<div style="display:flex;justify-content:center;align-items:center;margin:-14px -15px 12px -15px;height:90px;border-radius:calc(var(--radius) - 2px) calc(var(--radius) - 2px) 0 0;border-bottom:1px solid var(--bdr);background:linear-gradient(135deg,#131313,#0e0e0e)"><img src="${ARMOR_IMGS[a.name]}" loading="lazy" decoding="async" alt="" onerror="this.parentElement.style.display='none'" style="height:78px;width:78px;object-fit:contain;filter:drop-shadow(0 2px 8px rgba(0,0,0,.7))"></div>`:`<div style="display:flex;align-items:center;gap:10px;margin:-14px -15px 12px -15px;padding:10px 14px;border-radius:calc(var(--radius) - 2px) calc(var(--radius) - 2px) 0 0;border-bottom:1px solid var(--bdr);background:${armorTypeGrad(a.type)}">${armorTypeIcon(a.type)}</div>`}
      <div class="ct">${deN(a.name)}</div>
      <div class="cm"><span class="tag ${typeColor}">${deT(a.type)}</span>${armorProvBadge(a.prov)}${_dlcTag(a)}</div>
      <div class="crows">
        <div class="itk-face"><div class="crow"><span class="cl">Effekt</span><span class="cv" style="color:var(--gold)">${o&&o.dlc&&a.val_q?_dlcQ(a.effect||'',a):deT(a.effect)+(a.val_q?' <i class="dlc-flag" title="'+cdEsc(a.val_q)+'">unbestätigt</i>':'')}</span></div></div><div class="itk-fx">${_itkFromEffect(a.effect,['def','atk','hp'],a.val_q?null:st=>_itkRefArmor(a,st),a.val_q?(o&&o.dlc?_dlcFlag('unb',a.val_q):'<i class="dlc-flag" title="'+cdEsc(a.val_q)+'">unbestätigt</i>'):'')}</div>
        <details class="item-more"${wasOpen?' open':''}>
          <summary onclick="this.parentElement.removeAttribute('data-srch-open')">Quelle / Notiz</summary>
          <div class="item-more-body">
            <div class="crow"><span class="cl">Quelle</span><span class="cv" style="font-size:var(--fs-11)">${srcDisp}</span></div>
            ${a.notes?`<div class="crow"><span class="cl">Notiz</span><span class="cv" style="font-size:var(--fs-11);color:var(--dim)">${a.notes}</span></div>`:''}
          </div>
        </details>
      </div>
      <button class="map-pin-btn" onclick="showMapLoc('${escJsStr(a.name)}','${escJsStr(a.source)}','Rüstung — ${a.type}')">${foBtn(a.name)}</button>${o&&o.dlc?'<button type="button" class="map-pin-btn dlc-a-jump" onclick="armorZeigeTeil(\''+escJsStr(a.name)+'\')">Auf der Seite Rüstungen</button>':''}
    </div>`;
}
/* ===== DR-A4 Helfer (Rüstungen + Rüstungssets, design-rest 01.11.2026) ===== */
/* Kopf der Seite Rüstungen: einmal montieren (Zahlen ändern sich zur Laufzeit nicht). Die Quellenlage-Box steht als statisches Markup in der Sektion. */
function _drA4ArmorHead(){
  if(typeof drMount!=='function'||document.getElementById('dr-head-armor'))return;
  const prov=p=>ARMOR.filter(a=>a.prov===p).length;
  const sets=typeof ARMOR_SETS!=='undefined'?ARMOR_SETS.filter(s=>!s.pieceCount).length:0;
  drMount('armor',drHead({kicker:'Ausrüstung',title:'Rüstungen',sub:'Alle Rüstungsteile mit Werten und Fundort.',scene:['char-oongka'],glyph:'⛓',tone:'gold',
    stats:[[ARMOR.length,'Rüstungsteile'],[sets,'Sets'],[prov('guide'),'aus Guides belegt'],[prov('import'),'Datenimport']],
    links:[['armorsets','Rüstungssets'],['weapons','Waffen'],['accessories','Accessoires'],['dlc-ausruestung','DLC-Ausrüstung']]}));
  document.querySelectorAll('#sec-armor [data-dr-n="total"]').forEach(el=>{el.textContent=ARMOR.length;});
}
/* Filter-Pillen mit Anzahl über ALLE Teile (Zählung wie armorFilter: data-type, data-mat, data-prov). Die Selects bleiben versteckt die Quelle der Wahrheit. */
function _drA4ArmorPills(){
  if(typeof drSelPillsMount!=='function')return;
  const n=f=>v=>v===''?ARMOR.length:ARMOR.filter(a=>f(a,v)).length;
  drSelPillsMount('af-type',{title:'Typ',text:{'':'Alle'},count:n((a,v)=>a.type===v)});
  drSelPillsMount('af-mat',{title:'Material',text:{'':'Alle',none:'ohne Angabe'},count:n((a,v)=>v==='none'?!armorMat(a.name):armorMat(a.name)===v)});
  drSelPillsMount('af-prov',{title:'Quellenlage',text:{'':'Alle',import:'Datenimport',guide:'aus Guides belegt',altbestand:'ungeprüft',ohnewert:'kein Zahlenwert'},count:n((a,v)=>(a.prov||'import')===v)});
  drSelPillsMount('af-res',{title:'Resistenz',text:{'':'Alle'},count:n((a,v)=>armorResOk(armorRes(a).join(' '),v))});
  _drA4ArmorRegPills();
}
/* Regionsfilter (11.11.2026): Zählung erst, wenn die Beschaffungskarten geladen sind (d14 wird nachgeladen). */
function _drA4ArmorRegPills(){
  if(typeof drSelPillsMount!=='function')return;
  const da=typeof BESCHAFFUNG!=='undefined';
  drSelPillsMount('af-reg',{title:'Erhältlich in',text:{'':'Alle',dlc:'DLC-Gebiete',none:'ohne Ortsangabe'},count:da?(v=>v===''?ARMOR.length:ARMOR.filter(a=>armorRegOk(a.name,v)).length):null});
}
/* Resistenzen eines Teils, NUR aus dem Effekt-Feld: In den Notizen stehen auch widerlegte
   Angaben („Die Angabe ‚Ice Resist‘ ist weder in questlog …“), die dürfen nicht zählen. */
const _ARMOR_RES_RE={feuer:/(Feuer|Fire|Flammen|Flame)[- ]?(Res|Resist|Widerstand)/i,eis:/(Eis|Ice|Frost|Kälte|Cold)[- ]?(Res|Resist|Widerstand)/i,blitz:/(Blitz|Lightning|Electric)[- ]?(Res|Resist|Widerstand)/i};
function armorRes(a){const t=String((a&&a.effect)||'');return Object.keys(_ARMOR_RES_RE).filter(k=>_ARMOR_RES_RE[k].test(t));}
function armorResOk(res,v){const r=String(res||'').split(' ').filter(Boolean);return !v||(v==='any'?r.length>0:v==='none'?!r.length:r.includes(v));}
/* Regionen, in denen man ein Teil bekommt: aus den Wegen der Beschaffungskarten (ORTE[ort].reg).
   Freitext-Regionen wie „Winterberg / West-Hernand“ zählen zu jeder genannten Hauptregion. null = noch nicht geladen. */
const _ARMOR_REG_KEYS=['Hernand','Demeniss','Pailune','Delesyia','Crimson Desert','Calphade','Abyss'];
const _armorRegCache=new Map();
let _armorRegLadeFehler=false;
function armorRegionen(name){
  if(typeof BESCHAFFUNG==='undefined'||typeof ORTE==='undefined')return null;
  if(_armorRegCache.has(name))return _armorRegCache.get(name);
  const s=new Set(),b=BESCHAFFUNG[name];
  ((b&&b.wege)||[]).forEach(w=>{
    const o=w&&w.ort&&ORTE[w.ort];if(!o||!o.reg)return;
    if(/DLC/.test(o.reg)){s.add('dlc');return;}
    _ARMOR_REG_KEYS.forEach(k=>{if(o.reg.includes(k))s.add(k);});
    if(/Krimsonwüste|Tashkalp/.test(o.reg))s.add('Crimson Desert');
  });
  _armorRegCache.set(name,s);return s;
}
function armorRegOk(name,v){if(!v)return true;const s=armorRegionen(name);if(!s)return true;return v==='none'?!s.size:s.has(v);}
// Baut das Raster neu. Noetig nur, wenn sich die SORTIERUNG aendert — Filter und
// Suche laufen ueber armorFilter() und fassen das DOM nicht neu an, sonst wuerde
// jeder Tastendruck 337 Karten samt <img> neu erzeugen.
function renderArmor(){
  _drA4ArmorHead();
  const sortEl=document.getElementById('af-sort');
  const sort=sortEl?sortEl.value:'type';
  const liste=ARMOR.slice();
  const savedOpenState=_snapshotOpenItemDetails(document.getElementById('armor-grid'));
  const nachName=(a,b)=>deN(a.name).localeCompare(deN(b.name),'de');
  if(sort==='name')liste.sort(nachName);
  else if(sort==='def')liste.sort((a,b)=>((armorNum(b.effect,'def')??-1)-(armorNum(a.effect,'def')??-1))||nachName(a,b));
  else if(sort==='atk')liste.sort((a,b)=>((armorNum(b.effect,'atk')??-1)-(armorNum(a.effect,'atk')??-1))||nachName(a,b));
  else if(sort==='prov')liste.sort((a,b)=>((ARMOR_PROV_ORDER[a.prov]??9)-(ARMOR_PROV_ORDER[b.prov]??9))||nachName(a,b));
  else liste.sort((a,b)=>(ARMOR_TYPE_ORDER.indexOf(a.type)-ARMOR_TYPE_ORDER.indexOf(b.type))||nachName(a,b));
  document.getElementById('armor-grid').innerHTML=liste.map(a=>{
    return _armorCardHtml(a,savedOpenState[a.name]==='1');
  }).join('');
  armorFilter();
  _drA4ArmorPills();
}

// Wendet Sektionsfilter UND beide Suchfelder an, ohne das DOM neu zu bauen.
//
// data-filtered="1" markiert eine Karte als "von dieser Sektion ausgefiltert".
// Die globale Suche (_doSearchImpl) respektiert diese Markierung, statt die
// Sichtbarkeit allein nach Texttreffer zu setzen — vorher hat sie den Typ-Filter
// stillschweigend ausgehebelt.
function armorFilter(){
  const g=document.getElementById('armor-grid');
  if(!g||!g.children.length)return;
  const wert=id=>{const el=document.getElementById(id);return el?el.value:'';};
  const ft=wert('af-type'),fm=wert('af-mat'),fp=wert('af-prov'),fx=wert('af-res'),fr=wert('af-reg');
  // Regionsfilter braucht die Beschaffungskarten (d14, ~1 MB, sonst erst im Fundort-Fenster geladen).
  // Scheitert das Laden, filtert der Rest normal weiter (armorRegOk lässt dann alles durch) und die Zahl sagt es.
  if(fr&&typeof BESCHAFFUNG==='undefined'&&typeof beschLaden==='function'&&!_armorRegLadeFehler){
    const c=document.getElementById('armor-count');if(c)c.textContent='Fundorte werden geladen …';
    beschLaden().then(ok=>{
      if(ok)_drA4ArmorRegPills();else _armorRegLadeFehler=true;
      armorFilter();
    });
    return;
  }
  const lq=_fold(wert('af-q').trim());
  const si=document.getElementById('si');
  const gq=_fold(((si&&si.value)||'').trim()),ln=_nGruppen([lq]),gn=_nGruppen([gq]);
  _closeSearchOpened(g);
  g.querySelectorAll('.card').forEach(el=>{
    const d=el.dataset;
    let ok=(!ft||d.type===ft)&&(!fp||d.prov===fp)&&(!fm||(fm==='none'?!d.mat:d.mat===fm))&&armorResOk(d.res,fx)&&armorRegOk(d.itemId,fr);
    const txt=el._sf||(el._sf=_foldS(d.s));
    if(ok&&lq)ok=_specHit(txt,ln);
    d.filtered=ok?'0':'1';
    el.classList.toggle('hide',!(ok&&(!gq||_specHit(txt,gn))));
    if(ok&&(!gq||_specHit(txt,gn))){
      _openItemDetailsForSearch(el,lq&&ln);
      _openItemDetailsForSearch(el,gq&&gn);
    }
  });
  armorCount();
}

// Trefferzahl. Wird auch von der globalen Suche aufgerufen, damit die Anzeige
// nicht stehen bleibt, waehrend diese die Sichtbarkeit veraendert.
function armorCount(){
  const g=document.getElementById('armor-grid'),c=document.getElementById('armor-count');
  if(!g||!c||!g.children.length)return;
  const sichtbar=g.querySelectorAll('.card:not(.hide)').length;
  c.textContent=(sichtbar===ARMOR.length?ARMOR.length+' Rüstungsteile':sichtbar+' von '+ARMOR.length+' Rüstungsteilen')
    +(_armorRegLadeFehler&&(document.getElementById('af-reg')||{}).value?' (Regionsfilter wirkt nicht: Fundorte nicht geladen)':'');
}

// ===== ARMOR SETS =====
// Standard-Bonussatz. Er stand wortgleich auf 20 von 22 Karten; seit dem
// 22.08.2026 steht die Aussage EINMAL ueber dem Raster, und die Karte zeigt das
// Feld nur noch, wenn es davon abweicht.

// Sucht ein Set-Teil oben in der Ruestungsliste. Die uebrigen Filter werden
// zurueckgesetzt, sonst faende die Suche das Teil nicht, wenn gerade ein Typ-
// oder Quellenlagen-Filter aktiv ist.
// Ein Set kann Teile enthalten, die keine Ruestung sind (bisher genau eines: die
// Waffe Ashen Execution). Ihr Eintrag steht in WEAPONS, der Sprung geht deshalb in
// die Waffensektion. Die Waffenliste hat kein eigenes Suchfeld, sie filtert ueber
// die globale Suche -- deshalb #si setzen und renderWeapons neu laufen lassen,
// sonst greift die Seitenblaetterung und das Teil steht auf einer anderen Seite.
function waffeZeigeTeil(name){
  const si=document.getElementById('si');
  const wf=document.getElementById('wf-type'); if(wf)wf.value='';
  if(si)si.value=name;
  showSec('weapons',{keepSearch:true});
  if(typeof renderWeapons==='function')renderWeapons();
  if(typeof _doSearchImpl==='function')_doSearchImpl(name);
  const g=document.getElementById('weapon-tb');
  if(g){ if(window.cdMotion)cdMotion.scrollTo(g); else g.scrollIntoView({behavior:'smooth',block:'start'}); }
}
function armorZeigeTeil(name){
  // Seit 10.10.2026 stehen die Sets auf einer eigenen Seite: erst zur Rüstungsliste wechseln (rendert sie bei Bedarf)
  if(typeof showSec==='function'&&!document.getElementById('sec-armor')?.classList.contains('active'))showSec('armor');
  const q=document.getElementById('af-q');
  if(!q||typeof armorFilter!=='function')return;
  ['af-type','af-mat','af-prov','af-res','af-reg'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';if(typeof drSelSync==='function')drSelSync(id);});
  q.value=name;
  armorFilter();
  const g=document.getElementById('armor-grid');
  if(g){ if(window.cdMotion)cdMotion.scrollTo(g); else g.scrollIntoView({behavior:'smooth',block:'start'}); }
}

// ===== RÜSTUNGSSETS (eigene Seite #sec-armorsets seit 10.10.2026) =====
// Jedes Set als Vitrine: die Teile stehen wie an einer Figur (Kopf oben; Hände, Torso,
// Mantel in der Mitte; Schuhe unten). Typ, Bild und Def kommen aus ARMOR/ARMOR_IMGS,
// geschaetzt wird nichts: Teile ohne eigenen Eintrag bleiben als solche markiert.
// Sammelgruppen (pieceCount gesetzt, z. B. die 1.13-Einzelteile) sind keine Sets und
// stehen als Bildleiste darunter.
const ASET_SLOTS=['Kopf','Hände','Torso','Mantel','Schuhe'];
let _asetIdx=null;
function _asetPiece(p){
  if(!_asetIdx)_asetIdx={
    ar:new Map(ARMOR.map(a=>[a.name,a])),
    wp:new Map((typeof WEAPONS!=='undefined'?WEAPONS:[]).map(w=>[w.name,w]))
  };
  // Klammerzusaetze ("Name (Fundort)") gehoeren nicht zum Itemnamen
  const blank=p.replace(/\s*\(.*\)$/,'').trim();
  const a=_asetIdx.ar.get(p)||_asetIdx.ar.get(blank);
  if(a)return {kind:'armor',name:a.name,label:p,type:a.type,img:ARMOR_IMGS[a.name]||'',def:armorNum(a.effect,'def'),atk:armorNum(a.effect,'atk'),mat:armorMat(a.name)};
  const w=_asetIdx.wp.get(p)||_asetIdx.wp.get(blank);
  if(w)return {kind:'weapon',name:w.name,label:p,type:'Waffe',img:(typeof WEAPON_IMGS!=='undefined'&&WEAPON_IMGS[w.name])||'',def:null,atk:w.atk!=null?w.atk:null,mat:''};
  // "3 weitere Rüstungsteile (Namen nicht belegt)" ist ein Sammelposten, kein fehlendes Teil
  return {kind:/^\d+\s+weitere/.test(p)?'luecke':'fehlt',name:blank,label:p,type:'',img:'',def:null,atk:null,mat:armorMat(p)};
}
function _asetGo(t){
  return t.kind==='armor'?`armorZeigeTeil('${escJsStr(t.name)}')`:t.kind==='weapon'?`waffeZeigeTeil('${escJsStr(t.name)}')`:'';
}
function _asetWerte(t){
  return [t.def!=null?'Def '+t.def:'',t.atk!=null?'Atk '+t.atk:''].filter(Boolean).join(' · ');
}
function _asetSlot(t,slot){
  if(!t)return `<div class="aset-slot aset-empty" data-slot="${slot}" title="${slot}: kein Teil in diesem Set belegt">${armorTypeIcon(slot)}<span class="aset-sl">${slot}</span></div>`;
  const w=_asetWerte(t);
  const tip=`${t.name}${w?' · '+w+' (Höchststufe)':''} · ${t.kind==='weapon'?'auf der Seite Waffen':'in der Rüstungsliste'} anzeigen`;
  return `<button type="button" class="aset-slot" data-slot="${slot}" onclick="${_asetGo(t)}" title="${escHtml(deT(tip))}" aria-label="${escHtml(deT(tip))}">`
    +(t.img?`<img src="${t.img}" loading="lazy" decoding="async" alt="" onerror="this.style.visibility='hidden'">`:armorTypeIcon(slot))
    +(t.def!=null?`<span class="aset-sv">${t.def}</span>`:'')
    +`</button>`;
}
function _asetChip(t,color){
  if(t.kind==='luecke')return `<li class="aset-chip aset-chip-off"><span class="luecke" title="Sammelposten: die Namen dieser Teile sind in keiner Quelle belegt, ein eigener Eintrag ist deshalb nicht möglich">${escHtml(deT(t.label))}</span></li>`;
  if(t.kind==='fehlt')return `<li class="aset-chip aset-chip-off"><span class="fehlt" title="Im Spiel belegt, aber noch ohne eigenen Eintrag in der Rüstungsliste">${escHtml(deT(t.label))}</span></li>`;
  const w=_asetWerte(t);
  return `<li class="aset-chip"><button type="button" onclick="${_asetGo(t)}" title="${t.kind==='weapon'?'Keine Rüstung: Eintrag auf der Seite Waffen anzeigen':'In der Rüstungsliste anzeigen'}">`
    +`<span class="aset-ci" style="--set:${color}">${t.img?`<img src="${t.img}" loading="lazy" decoding="async" alt="" onerror="this.style.visibility='hidden'">`:''}</span>`
    +`<span class="aset-ct"><span class="aset-cn">${escHtml(deT(t.label))}</span><span class="aset-cm">${escHtml(deT(t.type))}${w?' · '+w:''}</span></span>`
    +`</button></li>`;
}
function _asetSuch(s){
  return [s.name,s.tag,s.kurz,s.detail,s.quelle,s.bonus,s.pieces.join(' ')].filter(Boolean).join(' ').toLowerCase();
}
function _asetDetails(s){
  return (s.detail||s.quelle)
    ?`<details class="set-more"><summary>Details & Quellen</summary><div class="set-more-body">${s.detail?escHtml(deT(s.detail)):''}${s.quelle?`<div class="set-quelle">${escHtml(s.quelle)}</div>`:''}</div></details>`
    :'';
}
function _asetInfo(s){
  const teile=s.pieces.map(_asetPiece);
  const slots={},extra=[];
  teile.forEach(t=>{
    if(ASET_SLOTS.includes(t.type)&&!slots[t.type])slots[t.type]=t;
    else if(t.kind==='armor'||t.kind==='weapon')extra.push(t);
  });
  const belegt=ASET_SLOTS.filter(k=>slots[k]);
  // Def-Summe nur ueber die Figur (je Platz ein Teil): zwei Torso-Teile kann niemand gleichzeitig tragen
  const mitDef=belegt.filter(k=>slots[k].def!=null);
  const def=mitDef.reduce((n,k)=>n+slots[k].def,0);
  const mats=[...new Set(teile.filter(t=>t.kind==='armor'&&t.mat).map(t=>t.mat))];
  return {teile,slots,extra,belegt:belegt.length,def,defLuecke:belegt.length-mitDef.length,mats};
}
function _asetCard(s,i){
  const color=/^#[0-9a-f]{3,8}$/i.test(s.color||'')?s.color:'#4a4038';
  const I=_asetInfo(s);
  const fig=`<div class="aset-doll">${ASET_SLOTS.map(k=>_asetSlot(I.slots[k],k)).join('')}</div>`;
  const extra=I.extra.length?`<div class="aset-extra"><span class="aset-xl">+ ${I.extra.length===1?'1 weiteres Teil':I.extra.length+' weitere Teile'}</span>${I.extra.map(t=>`<button type="button" class="aset-xb" onclick="${_asetGo(t)}" title="${escHtml(deT(t.name+' ('+deT(t.type)+')'))}">${t.img?`<img src="${t.img}" loading="lazy" decoding="async" alt="" onerror="this.style.visibility='hidden'">`:armorTypeIcon('Torso')}</button>`).join('')}</div>`:'';
  const defTxt=I.def?`<span class="aset-st" title="${escHtml(deT('Summe der Def-Höchstwerte (Refinement +10) der Teile in der Figur, je Platz ein Teil'+(I.defLuecke?'; '+I.defLuecke+' Teil(e) ohne Zahlenwert nicht mitgezählt':'')))}"><b>${I.defLuecke?'≥ ':''}${I.def}</b> Def gesamt</span>`:'';
  const n=s.pieceCount||s.pieces.length;
  return `<article class="set-card aset" data-cd-reveal data-s="${escHtml(_asetSuch(s))}" data-mat="${escHtml(I.mats.join(' '))}" data-full="${I.belegt===5?1:0}" data-def="${I.def}" data-n="${n}" data-i="${i}" style="--set:${color}">
    <div class="aset-stage">
      <span class="aset-badge" title="${I.belegt} von 5 Ausrüstungsplätzen mit einem Teil dieses Sets belegt">${I.belegt}/5</span>
      ${fig}${extra}
    </div>
    <div class="aset-body">
      <h3 class="set-name">${escHtml(deN(s.name))}</h3>
      ${s.tag?`<div class="set-tag">${escHtml(deT(s.tag))}</div>`:''}
      <div class="aset-stats">${defTxt}<span class="aset-st"><b>${n}</b> ${n===1?'Teil':'Teile'}</span>${I.mats.length?`<span class="aset-st">${escHtml(I.mats.map(m=>({Plate:'Platte',Cloth:'Stoff',Chain:'Kette'}[m]||deT(m))).join(' · '))}</span>`:''}</div>
      <div class="set-desc">${escHtml(deT(s.kurz))}</div>
      ${_asetDetails(s)}
      ${s.bonus&&s.bonus!==SET_BONUS_STD?`<div class="set-bonus">${escHtml(deT(s.bonus))}</div>`:''}
      <ul class="aset-chips">${I.teile.map(t=>_asetChip(t,color)).join('')}</ul>
    </div>
  </article>`;
}
function _asetGroup(s){
  const color=/^#[0-9a-f]{3,8}$/i.test(s.color||'')?s.color:'#3a3a3a';
  const teile=s.pieces.map(_asetPiece);
  return `<article class="set-card aset aset-group" data-cd-reveal data-s="${escHtml(_asetSuch(s))}" style="--set:${color}">
    <div class="aset-body">
      <h3 class="set-name">${escHtml(deN(s.name))}</h3>
      ${s.tag?`<div class="set-tag">${escHtml(deT(s.tag))}</div>`:''}
      <div class="set-desc">${escHtml(deT(s.kurz))}</div>
      ${_asetDetails(s)}
      <ul class="aset-chips aset-chips-grid">${teile.map(t=>_asetChip(t,color)).join('')}</ul>
      <div class="set-count">${s.pieceCount||s.pieces.length} Teile in dieser Gruppe</div>
    </div>
  </article>`;
}
/* Kopf der Seite Rüstungssets (einmal montiert). Pflichtsatz als sub, der Rest der früheren Textwand wortgleich in der Info-Box. */
function _drA4SetsHead(){
  if(typeof drMount!=='function'||document.getElementById('dr-head-armorsets'))return;
  const echte=ARMOR_SETS.filter(s=>!s.pieceCount);
  const voll=echte.filter(s=>_asetInfo(s).belegt===5).length;
  const info=drInfo({title:'So liest du die Sets',icon:{h:cdIcon('info')},tone:'gold',
    lead:'Die Sets stehen hier als Gruppierung und Fundort-Übersicht, nicht als Bauempfehlung.',
    h:'<p>Ein vollständiges Set gibt <em>keinen</em> zusätzlichen Effekt — der Wert entsteht allein aus den Werten der Einzelteile und den Abyss-Cores, die du selbst hineinsetzt (game8: „sets do not provide set bonuses“, Fextralife: vor allem kosmetisch). Die Sets stehen hier als <b>Gruppierung und Fundort-Übersicht</b>, nicht als Bauempfehlung.</p>'
      +'<p>Jedes Set steht als Figur: Kopf oben, Hände, Torso und Mantel in der Mitte, Schuhe unten; leere Plätze sind gestrichelt. Die Zahl im Bild ist der Def-Höchstwert (Refinement +10) des Teils, „Def gesamt“ die Summe der Teile in der Figur. Ein Klick auf ein Teil öffnet es in der <a href="#" onclick="showSec(\'armor\');return false;">Rüstungsliste</a>; Teile ohne eigenen Eintrag sind als solche markiert.</p>'});
  drMount('armorsets',drHead({kicker:'Ausrüstung',title:'Rüstungssets',sub:'Crimson Desert hat keine Set-Boni.',scene:['char-damiane'],glyph:'⛉',tone:'gold',
    stats:[[echte.length,'Sets'],[echte.reduce((n,s)=>n+s.pieces.length,0),'Set-Teile'],[echte.filter(s=>/Boss-Set/.test(s.tag||'')).length,'Boss-Sets (1.13)'],[voll,'Sets mit allen 5 Plätzen']],
    links:[['armor','Rüstungen'],['weapons','Waffen'],['accessories','Accessoires'],['dyes','Färbemittel']],after:info}));
}
/* Material-Pillen und Umschalt-Pille „alle 5 Plätze“ mit Anzahl; gezählt an den gerenderten Karten (data-mat, data-full), also genau wie armorSetFilter. */
function _drA4SetsPills(){
  const g=document.getElementById('set-grid');if(!g||typeof drSelPillsMount!=='function')return;
  const karten=[].slice.call(g.querySelectorAll('.aset'));
  const mats=karten.map(k=>(k.dataset.mat||'').split(' '));
  drSelPillsMount('asf-mat',{title:'Material',text:{'':'Alle',Plate:'Plate',Leather:'Leather',Cloth:'Cloth',mix:'Gemischt'},
    count:v=>v===''?karten.length:v==='mix'?mats.filter(m=>m.length>1).length:mats.filter(m=>m.includes(v)).length});
  const cb=document.getElementById('asf-full'),lab=cb&&cb.closest('label');
  if(!cb||!lab)return;
  let row=document.querySelector('.dr-pillrow[data-dr-for="asf-full"]');
  if(!row){row=document.createElement('div');row.className='dr-pillrow dr-a4-trow';row.setAttribute('data-dr-for','asf-full');lab.insertAdjacentElement('beforebegin',row);}
  row.innerHTML='<span class="dr-pl" aria-hidden="true">Plätze</span>'+cdPills([{v:'full',t:'Nur alle 5 Plätze',n:karten.filter(k=>k.dataset.full==='1').length,on:cb.checked}],
    {name:'dr-a4-full',label:'Nur Sets mit allen fünf Plätzen anzeigen',multi:true,cls:'dr-pills'});
}
function renderArmorSets(){
  const g=document.getElementById('set-grid'),gg=document.getElementById('set-groups');
  if(!g)return;
  const sort=(document.getElementById('asf-sort')||{}).value||'std';
  const sets=ARMOR_SETS.map((s,i)=>({s,i})).filter(x=>!x.s.pieceCount);
  if(sort!=='std'){
    const info=new Map(sets.map(x=>[x.i,_asetInfo(x.s)]));
    const nachName=(a,b)=>a.s.name.localeCompare(b.s.name,'de');
    if(sort==='name')sets.sort(nachName);
    else if(sort==='def')sets.sort((a,b)=>(info.get(b.i).def-info.get(a.i).def)||nachName(a,b));
    else if(sort==='slots')sets.sort((a,b)=>(info.get(b.i).belegt-info.get(a.i).belegt)||nachName(a,b));
  }
  g.innerHTML=sets.map(x=>_asetCard(x.s,x.i)).join('');
  if(gg)gg.innerHTML=ARMOR_SETS.filter(s=>s.pieceCount).map(_asetGroup).join('');
  armorSetFilter();
  _drA4SetsHead();
  _drA4SetsPills();
}
/* Suche: steht ein Suchbegriff nur im Aufklapper „Details & Quellen“ einer sichtbaren Set-Karte, klappt er auf (data-srch-open wie bei den Rüstungskarten;
   die globale Suche schließt solche Aufklapper bei jedem Lauf selbst). Die globale Suche setzt nur die Klasse hide, darum beobachtet ein kleiner Observer das Raster. */
function _drA4SetsSearchOpen(){
  const g=document.getElementById('set-grid');if(!g)return;
  const si=document.getElementById('si'),aq=document.getElementById('asf-q');
  const need=_fold(((si&&si.value)||'')+' '+((aq&&aq.value)||'')).split(' ').filter(Boolean);
  if(!need.length)return;
  g.querySelectorAll('.aset:not(.aset-off):not(.hide)').forEach(k=>{
    const d=k.querySelector('details.set-more');if(!d||d.open)return;
    if(k._drHead===undefined)k._drHead=_fold(k.textContent.replace(d.textContent,''));
    const dt=_fold(d.textContent);
    if(need.some(w=>!k._drHead.includes(w)&&dt.includes(w))){d.open=true;d.dataset.srchOpen='1';}
  });
}
(function(){
  const g=document.getElementById('set-grid');if(!g||typeof MutationObserver==='undefined')return;
  let t=0;
  new MutationObserver(()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;_drA4SetsSearchOpen();});}).observe(g,{subtree:true,attributes:true,attributeFilter:['class']});
})();
/* Umschalt-Pille „alle 5 Plätze“: setzt die versteckte Checkbox, die armorSetFilter liest */
document.addEventListener('cd-pills',e=>{
  if(!e.detail||e.detail.name!=='dr-a4-full')return;
  const cb=document.getElementById('asf-full');if(!cb)return;
  cb.checked=e.detail.values.indexOf('full')>=0;armorSetFilter();
});
function armorSetFilter(){
  const g=document.getElementById('set-grid');if(!g)return;
  _closeSearchOpened(g);
  const q=((document.getElementById('asf-q')||{}).value||'').trim().toLowerCase();
  const mat=(document.getElementById('asf-mat')||{}).value||'';
  const full=!!(document.getElementById('asf-full')||{}).checked;
  const worte=q.split(/\s+/).filter(Boolean);
  let n=0;const karten=g.querySelectorAll('.aset');
  karten.forEach(k=>{
    const m=(k.dataset.mat||'').split(' ');
    const ok=worte.every(w=>_nHit(k._sf||(k._sf=_foldS(k.dataset.s||'')),_nGruppen([_fold(w)])))
      &&(!mat||(mat==='mix'?m.length>1:m.includes(mat)))
      &&(!full||k.dataset.full==='1');
    k.classList.toggle('aset-off',!ok);if(ok)n++;
  });
  const c=document.getElementById('aset-count');
  if(c)c.textContent=n===karten.length?karten.length+' Sets':n+' von '+karten.length+' Sets';
  _drA4SetsSearchOpen();
}

// ===== MOUNTS =====
/* DR-B3 Reittiere: Kartenbild = MOUNT_INGAME_IMGS (scharfe Spielportraits). Die generierten Karikaturen MOUNT_IMGS
   (scripts/generate-mount-caricatures.mjs, unscharfe Silhouetten) sind Platzhalter und erscheinen nicht mehr (Bildregel G7:
   Bild nur in Gruppen, in denen JEDE Karte eines hat). Die Unterwasser-Reittiere haben kein Bild und bilden eine eigene Gruppe. */
const _DRB3_MKEY='cd_r2_mounts_have';
function _drB3MC(m,withImg){
  const sig=m.type.includes('Sigil');
  const badge=m.type==='Drache'?'tw':sig?'tg':m.type.startsWith('Fahrzeug')?'tx':'tr';
  const img=withImg?MOUNT_INGAME_IMGS[m.name]:'';
  const s=[m.name,m.type,m.unlock,m.stats,m.notes,m.dlc].join(' ').toLowerCase();
  return `<div class="card cd-spot drb3-mc${img?'':' drb3-mc--noimg'}" data-mn="${escHtml(m.name)}" data-s="${escHtml(s)}">
    ${favBtn('mount',m.name)}
    ${img?`<div class="drb3-mi"><img src="${img}" width="512" height="512" loading="lazy" decoding="async" alt="${escHtml(deN(m.name))}" onerror="this.parentElement.style.display='none'"></div>`:''}
    <div class="ct">${deN(m.name)}</div>
    <div class="cm"><span class="tag ${badge}">${deT(m.type)}</span>${_dlcTag(m)}</div>
    <div class="crows">
      <div class="crow"><span class="cl">Freischalten</span><span class="cv">${m.unlock}</span></div>
    </div>
    ${cdCheck({key:_DRB3_MKEY,id:m.name,title:'Besessen',cls:'drb3-have'})}
    ${(m.stats||m.notes)?`<details class="mount-notes"><summary>${m.stats&&m.notes?'Stats &amp; Notizen':m.stats?'Stats':'Notizen'}</summary><div class="mount-notes-body">${m.stats?`<div class="crow"><span class="cl">Stats</span><span class="cv" style="color:var(--gold)">${deT(m.stats)}</span></div>`:''}${m.notes?`<div class="crow"><span class="cl">Notiz</span><span class="cv" style="color:var(--dim)">${m.notes}</span></div>`:''}</div></details>`:''}
    ${MOUNT_INGAME_IMGS[m.name]?`<button class="mount-ig-btn" onmouseenter="showMountIG(event,'${escJsStr(m.name)}')" onmouseleave="hideMountIG()" onclick="openMountIG('${escJsStr(m.name)}')">👁 In-Game Ansicht</button>`:''}
  </div>`;
}
function mountCard(m){return _drB3MC(m,!!MOUNT_INGAME_IMGS[m.name]);}
function makeToc(items){
  const btn=i=>`<button onclick="if(window.cdMotion)cdMotion.scrollTo(document.getElementById('${i.id}'));else document.getElementById('${i.id}').scrollIntoView({behavior:'smooth',block:'start'})" style="background:rgba(201,162,39,.1);border:1px solid rgba(201,162,39,.28);color:var(--gold);padding:5px 13px;border-radius:20px;cursor:pointer;font-size:12px;font-weight:600;transition:background .18s,border-color .18s" onmouseover="this.style.background='rgba(201,162,39,.22)';this.style.borderColor='rgba(201,162,39,.5)'" onmouseout="this.style.background='rgba(201,162,39,.1)';this.style.borderColor='rgba(201,162,39,.28)'">${i.label}</button>`;
  return `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin-bottom:22px;padding:12px 16px;background:rgba(201,162,39,.05);border:1px solid rgba(201,162,39,.18);border-radius:8px"><span style="font-size:var(--fs-11);color:var(--dim);margin-right:4px;white-space:nowrap">Springe zu:</span>${items.map(btn).join('')}</div>`;
}
let _drB3Mg='all',_drB3Ms='all';
function _drB3MBar(groups){
  const have=cdCheckGet(_DRB3_MKEY),n=MOUNTS.length,nh=MOUNTS.filter(m=>have.has(m.name)).length;
  const gp=[{v:'all',t:'Alle',n:n,on:_drB3Mg==='all'}].concat(groups.map(g=>({v:g.id,t:g.title,n:g.items.length,on:_drB3Mg===g.id})));
  const sp=[{v:'all',t:'Alle',n:n,on:_drB3Ms==='all'},{v:'open',t:'Offen',n:n-nh,on:_drB3Ms==='open'},{v:'done',t:'Besessen',n:nh,on:_drB3Ms==='done'}];
  return '<div class="drb3-bar"><div class="dr-pillrow"><span class="dr-pl">Gruppe</span>'+cdPills(gp,{name:'drb3-mgrp',label:'Reittiere nach Gruppe filtern',wrap:true})+'</div>'
    +'<div class="dr-pillrow"><span class="dr-pl">Besitz</span>'+cdPills(sp,{name:'drb3-mst',label:'Reittiere nach Besitz filtern'})+'</div></div>';
}
function renderMounts(){
  // Audit 23.08.2026: /pferd/i statt includes('Pferd') und startsWith('Wildtier') statt ===,
  // sonst fallen "Kriegspferd (Tier 4)" (kleines p) und "Wildtier (Wolf/Baer/Temporal)" durch
  // ALLE Gruppenfilter und werden nie gerendert — traf 5 Kriegspferde + Kuku Bird Hatchling.
  // DR-B3: Gruppe "Unterwasser" nur aus dem type-Feld abgeleitet ("Wildtier (Unterwasser…").
  const UW=/^Wildtier \(Unterwasser/;
  const horses=MOUNTS.filter(m=>/pferd/i.test(m.type)&&!m.type.includes('Legendary'));
  const legendary=MOUNTS.filter(m=>m.type.includes('Legendary'));
  const dragon=MOUNTS.filter(m=>m.type==='Drache');
  const sigil=MOUNTS.filter(m=>m.type.includes('Sigil'));
  const wildAll=MOUNTS.filter(m=>m.type.startsWith('Wildtier'));
  const wild=wildAll.filter(m=>!UW.test(m.type));
  const water=wildAll.filter(m=>UW.test(m.type));
  const vehicle=MOUNTS.filter(m=>m.type.startsWith('Fahrzeug'));
  const groups=[
    {id:'ms-horses',title:'Pferde',items:[...horses,...legendary]},
    {id:'ms-dragon',title:'Drachen-Mounts',items:dragon},
    {id:'ms-sigil',title:'Sigil Mounts',items:sigil},
    {id:'ms-wild',title:'Zähmbare Wildtiere',items:wild},
    {id:'ms-vehicle',title:'Fahrzeuge',items:vehicle},
    {id:'ms-water',title:'Unterwasser',items:water}
  ].filter(g=>g.items.length);
  groups.forEach(g=>{g.img=g.items.every(m=>!!MOUNT_INGAME_IMGS[m.name]);}); // G7: Bild nur, wenn JEDE Karte der Gruppe eines hat
  if(_drB3Mg!=='all'&&!groups.some(g=>g.id===_drB3Mg))_drB3Mg='all';
  const sec=(SECTIONS.find(x=>x.id==='mounts')||{});
  const have=cdCheckGet(_DRB3_MKEY),nh=MOUNTS.filter(m=>have.has(m.name)).length;
  drMount('mounts',drHead({kicker:'Welt & Karte',title:'Reittiere',sub:sec.desc||'Pferde und besondere Reittiere mit Fundort',glyph:'♞',
    scene:['start','mg-pferderennen'],
    stats:[[MOUNTS.length,'Mounts gesamt'],[nh+'/'+MOUNTS.length,'Besessen'],[sigil.length,'Sigil'],[wildAll.length,'Wildtiere']],
    links:[['pets','Haustiere'],['reitausruestung','Reit- & Tierausrüstung'],['minigames','Minispiel Pferderennen','Pferderennen'],['camp','Graumähnen-Camp'],['map','Karte']],
    after:_drB3MBar(groups)}));
  document.getElementById('mount-sections').innerHTML=groups.map(g=>
    `<div id="${g.id}" class="drb3-grp">
      <div class="drb3-gh"><h3 class="drb3-gt">${g.title}</h3><span class="drb3-gn">${g.items.length}</span>${g.img?'':'<span class="drb3-gn drb3-gn--hint">ohne Spielbild</span>'}</div>
      <div class="grid">${g.items.map(m=>_drB3MC(m,g.img)).join('')}</div>
    </div>`
  ).join('');
  _drB3MApply();
}
/* Filter per Klasse (Gruppe x Besitz): ausgeblendete Karten tragen data-filtered=1 + .hide, die Suche respektiert das */
function _drB3MApply(){
  const root=document.getElementById('mount-sections');if(!root)return;
  const have=cdCheckGet(_DRB3_MKEY);
  root.querySelectorAll('.drb3-grp').forEach(g=>{
    const gOff=_drB3Mg!=='all'&&g.id!==_drB3Mg;let vis=0;
    g.querySelectorAll('.drb3-mc').forEach(c=>{
      const has=have.has(c.dataset.mn);
      const off=gOff||(_drB3Ms==='open'&&has)||(_drB3Ms==='done'&&!has);
      c.dataset.filtered=off?'1':'0';c.classList.toggle('hide',off);if(!off)vis++;
    });
    g.classList.toggle('hide',vis===0);
  });
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(document.getElementById('sec-mounts'));
}
/* Zähler im Kopf und in den Besitz-Pillen nachziehen (ohne den Kopf neu zu bauen) */
function _drB3MCounts(){
  const have=cdCheckGet(_DRB3_MKEY),n=MOUNTS.length,nh=MOUNTS.filter(m=>have.has(m.name)).length;
  const set=(v,x)=>{const b=document.querySelector('[data-cd-pills="drb3-mst"] .cd-pill[data-v="'+v+'"] .cd-pill-n');if(b)b.textContent=x;};
  set('all',n);set('open',n-nh);set('done',nh);
  const st=document.querySelectorAll('#dr-head-mounts .cd-hero-stat');
  for(let i=0;i<st.length;i++){const dt=st[i].querySelector('dt'),dd=st[i].querySelector('dd');if(dt&&dd&&dt.textContent==='Besessen'){dd.textContent=nh+'/'+n;break;}}
}
/* Sprunglink auf ein gefiltertes Reittier: Filter lösen, Pillen auf „Alle“ setzen */
document.addEventListener('cd-go-miss',e=>{
  if((e.detail||{}).sec!=='mounts'||(_drB3Mg==='all'&&_drB3Ms==='all'))return;
  _drB3Mg=_drB3Ms='all';
  document.querySelectorAll('[data-cd-pills="drb3-mgrp"] .cd-pill,[data-cd-pills="drb3-mst"] .cd-pill').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v==='all')));
  _drB3MApply();
});
document.addEventListener('cd-pills',e=>{
  const d=e.detail||{};
  if(d.name==='drb3-mgrp'){_drB3Mg=d.value;_drB3MApply();}
  else if(d.name==='drb3-mst'){_drB3Ms=d.value;_drB3MApply();}
});
document.addEventListener('cd-check',e=>{
  const d=e.detail||{};
  if(d.key!==_DRB3_MKEY)return;
  _drB3MCounts();
  if(_drB3Ms!=='all')_drB3MApply();
});

// Zentrale Escape-Helfer (Konsolidierung 2026-06-12, Audit-Optionalpunkt):
// escHtml fuer Text UND Attribute (escapt auch Quotes), escJsStr fuer Strings in inline-Handlern
// (onclick='fn(\'...\')'). Fruehere lokale esc-Varianten mit abweichender Semantik sind entfernt.
function escHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function escJsStr(s){return String(s??'').replace(/'/g,"\\'").replace(/"/g,'&quot;');}

// ===== KARTEN-FOKUS (seit 08.10.2026) =====
// Klick auf das Bild einer Karte in den unten genannten Rastern holt eine Kopie der Karte in den Vordergrund:
// Hintergrund abgedunkelt und unscharf, Bild groß, eingeklappte Details offen. Schließen per X,
// Klick auf den Hintergrund oder Escape. Interaktive Elemente (Buttons, Links, Details-Köpfe,
// Eingaben) behalten ihr eigenes Verhalten. Bosse, NPCs und Crafting haben eigene Klicklogik
// und sind deshalb bewusst nicht dabei.
const CARD_FOCUS_SCOPES='#weapon-tb, #armor-grid, #set-grid, #acc-grid, #synth-grid, #mount-sections, #pet-grid, #bestiary-root';
let _cfLastFocus=null;
function closeCardFocus(){
  const ov=document.getElementById('card-focus');
  if(!ov)return;
  ov.remove();
  document.documentElement.classList.remove('cf-open');
  if(_cfLastFocus&&document.contains(_cfLastFocus)){try{_cfLastFocus.focus({preventScroll:true});}catch(_){}}
  _cfLastFocus=null;
}
function openCardFocus(card){
  closeCardFocus();
  _cfLastFocus=card;
  const clone=card.cloneNode(true);
  clone.classList.remove('hide','cdx-wait');clone.classList.add('cf-card');
  clone.removeAttribute('data-s');clone.removeAttribute('tabindex');clone.removeAttribute('role');
  clone.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
  clone.querySelectorAll('[data-s]').forEach(n=>n.removeAttribute('data-s'));
  clone.querySelectorAll('details').forEach(d=>d.open=true);
  clone.querySelectorAll('img').forEach(i=>{i.loading='eager';i.classList.add('cf-img');});
  const ov=document.createElement('div');
  ov.id='card-focus';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
  const name=(card.querySelector('.ct,.pet-card-name')||{}).textContent||'Karte';
  ov.setAttribute('aria-label',name.trim()+' — Großansicht');
  const box=document.createElement('div');box.className='cf-box';
  const x=document.createElement('button');x.type='button';x.className='cf-close';x.setAttribute('aria-label','Großansicht schließen');x.textContent='✕';
  x.addEventListener('click',closeCardFocus);
  box.appendChild(x);box.appendChild(clone);ov.appendChild(box);
  ov.addEventListener('click',e=>{if(e.target===ov)closeCardFocus();});
  document.body.appendChild(ov);
  document.documentElement.classList.add('cf-open');
  try{x.focus({preventScroll:true});}catch(_){}
}
document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey)return;
  const t=e.target;
  if(!t||!t.closest||t.closest('#card-focus'))return;
  if(t.closest('a,button,input,select,textarea,label,summary'))return;
  // Nur das Bild bzw. seine Bildfläche öffnet die Großansicht (User-Wunsch 08.10.2026)
  const area=t.tagName==='IMG'?t:(t.firstElementChild&&t.children.length===1&&t.firstElementChild.tagName==='IMG'?t:null);
  if(!area)return;
  const card=area.closest('.card, .pet-card');
  if(!card||!card.closest(CARD_FOCUS_SCOPES)||card.classList.contains('hide'))return;
  openCardFocus(card);
});
document.addEventListener('keydown',e=>{
  const ov=document.getElementById('card-focus');
  if(!ov)return;
  if(e.key==='Escape'){e.preventDefault();closeCardFocus();return;}
  if(e.key==='Tab'){
    const f=[...ov.querySelectorAll('button,a[href],summary,[tabindex]:not([tabindex="-1"])')].filter(n=>n.offsetParent!==null);
    if(!f.length)return;
    const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
});

// ===== COLLECTIBLES (Redesign 10/2026: Kartenraster, Status- und Themenfilter als Chips) =====
// Themengruppen werden nur aus dem cat-Text abgeleitet (erste passende Regel gewinnt); Glyphen laut Leitplanken.
const COL_GRP=[
  {k:'challenge',g:'🏆',l:'Challenge',re:/Challenge/i},
  {k:'explore',g:'🧭',l:'Exploration',re:/^Exploration/i},
  {k:'knowledge',g:'📖',l:'Knowledge',re:/Knowledge/i},
  {k:'deko',g:'🏺',l:'Collectible',re:/Collectible/i},
  {k:'quest',g:'⏳',l:'Quest & Einmalig',re:/Quest|Skill|einmalig/i}
];
const COL_OTHER={k:'other',g:'❓',l:'Sonstiges'};
let COL_MISS='',COL_TH='';
function _colGrp(cat){return COL_GRP.find(g=>g.re.test(String(cat||'')))||COL_OTHER;}
// Zielzahl am Namensende: "(141)" bzw. "(100 von 133)"; der Name bleibt im Datensatz und in data-s unverändert.
function _colGoal(name){
  name=String(name||'');
  const m=name.match(/\s*\((\d[\d.]*)(?:\s+von\s+(\d[\d.]*))?\)\s*$/);
  return m?{title:name.slice(0,m.index),n:m[1],of:m[2]||''}:{title:name,n:'',of:''};
}
function setColFilter(kind,v){
  if(kind==='reset'){COL_MISS='';COL_TH='';}
  else if(kind==='miss')COL_MISS=v;else COL_TH=v;
  renderCollectibles();
}
function _colBar(){
  const el=document.getElementById('col-bar');if(!el)return;
  if(!el.dataset.built){
    const nMiss=COLLECTIBLES.filter(c=>c.miss).length,z={};
    COLLECTIBLES.forEach(c=>{const k=_colGrp(c.cat).k;z[k]=(z[k]||0)+1;});
    const chip=(kind,v,lbl,n)=>`<button type="button" class="ichip" data-col-f="${kind}" data-col-v="${v}" aria-pressed="false" onclick="setColFilter('${kind}','${v}')">${lbl}<span class="n">${n}</span></button>`;
    el.innerHTML=`<div class="col-fg" role="group" aria-label="Nach Verpassbarkeit filtern"><span class="ibar-l">Status</span>${chip('miss','','Alle',COLLECTIBLES.length)}${chip('miss','1','<span aria-hidden="true">⚠</span> Verpassbar',nMiss)}${chip('miss','0','Nicht verpassbar',COLLECTIBLES.length-nMiss)}</div>
      <div class="col-fg" role="group" aria-label="Nach Thema filtern"><span class="ibar-l">Thema</span>${chip('th','','Alle',COLLECTIBLES.length)}${COL_GRP.concat([COL_OTHER]).filter(g=>z[g.k]).map(g=>chip('th',g.k,`<span aria-hidden="true">${g.g}</span> ${escHtml(deT(g.l))}`,z[g.k])).join('')}</div>`;
    el.dataset.built='1';
  }
  // Zustand nur umschalten statt neu aufbauen: der Tastaturfokus bleibt auf dem gedrückten Chip
  el.querySelectorAll('.ichip').forEach(b=>{const on=b.dataset.colV===(b.dataset.colF==='miss'?COL_MISS:COL_TH);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false');});
}
// Balken der Knowledge-Übersicht: Breite relativ zum größten Wert, Zahlen stehen im Markup
function _colBars(){
  const bars=document.querySelectorAll('#sec-collectibles .col-kb i[data-n]');
  if(!bars.length||bars[0].dataset.done)return;
  const max=Math.max(...[...bars].map(b=>+b.dataset.n||0))||1;
  bars.forEach(b=>{b.style.setProperty('--col-w',(Math.round((+b.dataset.n||0)/max*1000)/10)+'%');b.dataset.done='1';});
}
/* REDESIGN 10/2026: gemeinsame Helfer der Sammeln-Seiten (Sammelobjekte, Kochen & Elixiere, Sammelgegenstände). conf-Text und title wörtlich wie renderCompendium. */
function _sgConf(c,cls){return c.conf&&c.conf!=='high'?`<span class="${cls}" title="${c.conf==='low'?'unbestätigt – im Spiel prüfen':'Wert teils quellenabhängig'}">${c.conf==='low'?'UNBESTÄTIGT':'≈'}</span>`:'';}
function _sgSrc(p){p=String(p||'');return p.startsWith('/assets/')?SYNTH_CDN+p:p.startsWith('cd_assets/items/')?p:'';}
/* 02.11.2026: Spiel-Icon statt Glyphe, wenn der Eintrag eins hat (Feld icon, Pfad wie GATHERABLES über _sgSrc; iconFit:"cover" für Szenenbilder).
   Die Glyphe bleibt Ausweichlösung, auch wenn das Bild nicht lädt. */
function _colSym(c,g){
  const src=_sgSrc(c.icon||'');
  if(!src)return `<span class="col-sym" aria-hidden="true">${g.g}</span>`;
  return `<span class="col-sym col-sym--img${c.iconFit==='cover'?' col-sym--cover':''}" data-g="${escHtml(g.g)}" aria-hidden="true"><img src="${escHtml(src)}" alt="" width="64" height="64" loading="lazy" decoding="async" onerror="var p=this.parentNode;p.className='col-sym';p.textContent=p.dataset.g"></span>`;
}
function _colCard(c,g,wasOpen){
  const gl=_colGoal(c.name),sp=_locSplit(c.detail,200);
  const s=[c.name,c.cat,c.detail,c.loc,c.miss?'missable verpassbar':''].join(' ').toLowerCase();
  const vis=[c.name,c.cat,sp.head,c.loc,c.miss?'verpassbar':''].join(' ').toLowerCase();
  const conf=_sgConf(c,'tag col-conf');
  const goal=gl.n?`<span class="col-goal"><b>${escHtml(deT(gl.n))}</b>${gl.of?`<small>von ${escHtml(deT(gl.of))}</small>`:''}</span>`:'';
  const more=sp.rest?`<details class="item-more"${wasOpen?' open':''}><summary onclick="this.parentElement.removeAttribute('data-srch-open')">Mehr lesen</summary><div class="item-more-body"><p class="col-rest">${escHtml(deT(sp.rest))}</p></div></details>`:'';
  return `<article class="card col-card${c.miss?' col-card--miss':''}" tabindex="-1" data-s="${escHtml(s)}" data-item-id="${escHtml(c.name)}" data-item-visible="${escHtml(vis)}" data-item-hidden="${escHtml(sp.rest)}">
    ${c.miss?`<p class="col-miss"><span aria-hidden="true">⚠</span>${MISS_CHIP_SM}<span>Kann verpasst werden, Details im Text</span></p>`:''}
    <div class="col-hd">${_colSym(c,g)}<div class="col-hd-t"><h4 class="col-name">${escHtml(deT(gl.title))}</h4><div class="col-tags"><span class="tag tx">${escHtml(deT(c.cat))}</span>${conf}</div></div>${goal}</div>
    <p class="col-loc"><span aria-hidden="true">📍</span><span><b>Fundort</b> ${escHtml(deT(c.loc))}</span></p>
    <p class="col-lead">${escHtml(deT(sp.head))}</p>${more}
  </article>`;
}
// Sortierung: verpassbare Einträge als eigene Gruppe zuerst (sie verlangen eine Handlung), danach Themenfolge, innerhalb gleicher Gruppe Datenreihenfolge.
function renderCollectibles(){
  const host=document.getElementById('col-grid');
  if(!host)return;
  _colBars();_colBar();
  const was={};
  host.querySelectorAll('.card[data-item-id] details.item-more[open]').forEach(d=>{if(d.dataset.srchOpen!=='1')was[d.closest('.card').dataset.itemId]=1;});
  const ord=COL_GRP.concat([COL_OTHER]).map(g=>g.k);
  const list=COLLECTIBLES.map((c,i)=>({c,i,g:_colGrp(c.cat)}))
    .filter(x=>(!COL_MISS||(COL_MISS==='1'?x.c.miss:!x.c.miss))&&(!COL_TH||x.g.k===COL_TH))
    .sort((a,b)=>(ord.indexOf(a.g.k)-ord.indexOf(b.g.k))||(a.i-b.i));
  const grp=(arr,cls,t)=>arr.length?`<div class="col-grp${cls}"><h3 class="col-grp-t">${t}</h3><div class="col-grp-bd">${arr.map(x=>_colCard(x.c,x.g,!!was[x.c.name])).join('')}</div><span class="col-grp-n" aria-hidden="true"></span></div>`:'';
  host.innerHTML=grp(list.filter(x=>x.c.miss),' col-grp--miss','<span aria-hidden="true">⚠</span> Verpassbar')
    +grp(list.filter(x=>!x.c.miss),'','Nicht verpassbar')
    +(list.length?'':`<p class="col-empty">Keine Einträge für diese Auswahl. <button type="button" class="ichip" onclick="setColFilter('reset')">Filter zurücksetzen</button></p>`);
  const cnt=document.getElementById('cof-cnt');if(cnt)cnt.textContent=list.length+' Einträge';
  reapplySearch(host,cnt,list.length);
  if(typeof renderSammelUebersicht==='function')renderSammelUebersicht();
}
// Kennzahl-Kachel: springt zur passenden Karte und hebt sie kurz hervor (setzt Filter zurück, falls die Karte ausgefiltert ist)
function colJump(name){
  const find=()=>[...document.querySelectorAll('#col-grid .col-card')].find(e=>e.dataset.itemId===name);
  let el=find();
  if(!el&&(COL_MISS||COL_TH)){COL_MISS='';COL_TH='';renderCollectibles();el=find();}
  if(!el||el.classList.contains('hide'))return;
  if(window.cdMotion&&cdMotion.scrollTo)cdMotion.scrollTo(el);else el.scrollIntoView({behavior:'smooth',block:'center'});
  el.classList.remove('col-hit');void el.offsetWidth;el.classList.add('col-hit');
  try{el.focus({preventScroll:true});}catch(e){}
  clearTimeout(el._colT);el._colT=setTimeout(()=>el.classList.remove('col-hit'),1800);
}

// ===== COMPENDIUM-SEKTIONEN (Gatherables / Raetsel / Dyes / Food&Elixirs, seit 2026-06-06) =====
// preFilter ist optional und greift VOR dem Kategorie-Filter. Nur der Itemdex nutzt ihn
// (Bereichsleiste); Gatherables, Raetsel, Dyes und Food rufen unveraendert mit vier Argumenten auf.
function renderCompendium(secId,DATA,filterId,iconCell,preFilter){
  const tb=document.getElementById(secId+'-tb');
  if(!tb)return;
  const f=(document.getElementById(filterId)||{}).value||'';
  const list=DATA.filter(x=>(!preFilter||preFilter(x))&&(!f||x.cat===f));
  const cnt=document.getElementById(secId+'-cnt');if(cnt)cnt.textContent=list.length+' Einträge';
  const itemIco=c=>{
    if(iconCell)return '';
    const paths=Array.isArray(c.icons)?c.icons:(c.icon?[c.icon]:[]);
    const imgs=paths.map(path=>{
      const src=path.startsWith('/assets/')?SYNTH_CDN+path:path.startsWith('cd_assets/items/')?path:'';
      return src?`<img class="item-ico" src="${escHtml(src)}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">`:'';
    }).filter(Boolean);
    return imgs.length>1?`<span class="item-ico-set">${imgs.join('')}</span>`:imgs[0]||'';
  };
  tb.innerHTML=list.map(c=>`<tr data-s="${escHtml([c.name,c.cat,c.detail,c.loc,c.miss?'missable verpassbar':''].join(' ').toLowerCase())}">${iconCell?'<td class="dye-td">'+iconCell(c)+'</td>':''}
    <td><strong>${itemIco(c)}${escHtml(deN(c.name))}</strong>${c.miss?' '+MISS_CHIP_SM:''}${c.conf&&c.conf!=='high'?` <span title="${c.conf==='low'?'unbestätigt – im Spiel prüfen':'Wert teils quellenabhängig'}" style="font-size:var(--fs-9);font-weight:700;color:var(--gdim);border:1px solid var(--bdr);border-radius:7px;padding:1px 4px;vertical-align:middle">${c.conf==='low'?'UNBESTÄTIGT':'≈'}</span>`:''}</td>
    <td style="color:var(--dim);white-space:nowrap;font-size:var(--fs-11)">${escHtml(deT(c.cat))}</td>
    <td style="line-height:1.5">${escHtml(deT(c.detail))}</td>
    <td style="color:var(--dim);font-size:var(--fs-11)">${escHtml(deT(c.loc))}</td>
  </tr>`).join('');
  reapplySearch(tb,cnt,list.length);
}
// ===== SAMMELOBJEKTE (Redesign 10/2026): eigener Renderer mit Kategorie-Chips =====
// renderCompendium bleibt fuer Raetsel/Dyes/Itemdex unveraendert. Das Select #gatherables-cat bleibt
// (versteckt) die Quelle des Filters, die Chips setzen es nur. Kategorien kommen dynamisch aus GATHERABLES.
var GT_GLYPH={'Erz / Mineral':'⛏','Edelstein':'💎','Kraut':'🌿','Kraut (giftig)':'☠','Pilz':'🍄','Spezialmaterial':'✨','Crafting-Material':'🧵','Gemüse / Frucht':'🍎','Fleisch':'🍖'};
function _gtGlyph(cat){return GT_GLYPH[cat]||'❓';}
function _gtCats(){
  const order=Object.keys(GT_GLYPH),z={};
  GATHERABLES.forEach(g=>{z[g.cat]=(z[g.cat]||0)+1;});
  const rang=c=>{const i=order.indexOf(c);return i<0?99:i;};
  return Object.keys(z).sort((a,b)=>rang(a)-rang(b)||a.localeCompare(b,'de')).map(c=>({cat:c,n:z[c]}));
}
function setGatherCat(cat){
  const sel=document.getElementById('gatherables-cat');if(!sel)return;
  if(sel.options.length<2)renderGatherables();
  sel.value=[...sel.options].some(o=>o.value===cat)?cat:'';
  renderGatherables();
}
function _gtBar(cats,f){
  const el=document.getElementById('gatherables-bar');if(!el)return;
  if(!el.children.length){
    const chips=[{cat:'',label:'Alle',g:'❒',n:GATHERABLES.length}].concat(cats.map(c=>({cat:c.cat,label:c.cat,g:_gtGlyph(c.cat),n:c.n})));
    el.innerHTML='<span class="ibar-l">Kategorie:</span>'+chips.map(c=>`<button type="button" class="ichip" data-cat="${escHtml(c.cat)}" aria-pressed="false" onclick="setGatherCat(this.dataset.cat)"><span class="gt-chip-g" aria-hidden="true">${c.g}</span>${escHtml(deT(c.label))}<span class="n">${deT(c.n)}</span></button>`).join('');
  }
  el.querySelectorAll('.ichip').forEach(b=>{const on=b.dataset.cat===f;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
}
function _gtIco(c){
  const g=_gtGlyph(c.cat);
  const p=c.icon||(Array.isArray(c.icons)&&c.icons[0])||'';
  const src=_sgSrc(p);
  return src?`<span class="gt-ico" data-g="${g}" aria-hidden="true"><img class="item-ico" src="${escHtml(src)}" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.add('gt-noimg');this.remove()"></span>`:`<span class="gt-ico gt-noimg" data-g="${g}" aria-hidden="true"></span>`;
}
function _gtRow(c,wasOpen){
  const sp=_locSplit(c.detail,240);
  const s=[c.name,c.cat,c.detail,c.loc,c.miss?'missable verpassbar':''].join(' ').toLowerCase();
  const lm=String(c.loc||'').match(/^(.+?)\s*(Quelle:.*)$/);
  const conf=_sgConf(c,'gt-conf');
  return `<tr data-s="${escHtml(s)}" data-item-id="${escHtml(c.name)}" data-item-visible="${escHtml([c.name,c.cat,sp.head,c.loc].join(' '))}" data-item-hidden="${escHtml(sp.rest)}">
    <td class="gt-td-name"><div class="gt-name">${_gtIco(c)}<div class="gt-name-tx"><strong>${escHtml(deN(c.name))}</strong>${c.miss||conf?`<div class="gt-flags">${c.miss?MISS_CHIP_SM:''}${conf}</div>`:''}</div></div></td>
    <td class="gt-td-cat"><span class="gt-cat"><span aria-hidden="true">${_gtGlyph(c.cat)}</span>${escHtml(deT(c.cat))}</span></td>
    <td class="gt-td-det"><p class="gt-lead">${escHtml(deT(sp.head))}</p>${sp.rest?`<details class="item-more gt-more"${wasOpen?' open':''}><summary onclick="this.parentElement.removeAttribute('data-srch-open')">Mehr lesen</summary><div class="item-more-body"><p class="gt-rest">${escHtml(deT(sp.rest))}</p></div></details>`:''}</td>
    <td class="gt-td-loc"><span class="gt-loc-l"><span aria-hidden="true">📍</span>Fundort</span><span class="gt-loc">${escHtml(deT(lm?lm[1]:c.loc))}</span>${lm?`<span class="gt-src">${escHtml(deT(lm[2]))}</span>`:''}</td>
  </tr>`;
}
function renderGatherables(){
  const tb=document.getElementById('gatherables-tb');if(!tb)return;
  const sel=document.getElementById('gatherables-cat');
  const cats=_gtCats();
  const nAll=document.getElementById('gt-n-all');if(nAll)nAll.textContent=GATHERABLES.length;
  if(sel&&sel.options.length!==cats.length+1){const v=sel.value;sel.innerHTML='<option value="">Alle Kategorien</option>'+cats.map(c=>`<option value="${escHtml(c.cat)}">${escHtml(deT(c.cat))}</option>`).join('');sel.value=v;}
  const f=(sel&&sel.value)||'';
  _gtBar(cats,f);
  const list=GATHERABLES.filter(x=>!f||x.cat===f);
  const cnt=document.getElementById('gatherables-cnt');if(cnt)cnt.textContent=list.length+' Einträge';
  const was={};
  tb.querySelectorAll('tr[data-item-id] details.item-more[open]').forEach(d=>{if(d.dataset.srchOpen!=='1')was[d.closest('tr').dataset.itemId]=1;});
  tb.innerHTML=list.map(c=>_gtRow(c,was[c.name])).join('');
  reapplySearch(tb,cnt,list.length);
  const si=document.getElementById('si'),q=((si&&si.value)||'').trim();
  if(q){const qF=_fold(q);tb.querySelectorAll('tr[data-s]:not(.hide)').forEach(el=>_openItemDetailsForSearch(el,qF));}
}
/* ===== R2-B7 · Rätsel + Minispiele (Redesign 2, 21.10.2026) =====
   Schlanke Faltkarten (cdFold) mit Szene, gruppiert nach Kategorie, Filter als Pillen. Aufgeklappt: Lösungsweg/Ablauf als Stepper,
   Lösungscodes als große Kacheln (Räder, Tastenfolgen, 2x2-Raster, Symbol-Stufen). PUZZLES/MINIGAMES bleiben unverändert;
   alles Sichtbare ist wortgetreu aus den vorhandenen Feldern abgeleitet (Satzteilung, Stichworte, Regex auf Zahlen/Folgen). */
var R2B7_ICO={
  strongbox:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="12" cy="12" r="3.3"/><path d="M12 7.4v1.4M12 15.2v1.4M7.4 12h1.4M15.2 12h1.4M6.5 19v2M17.5 19v2"/>',
  abyss:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
  story:'<path d="M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z"/><path d="M12 6v13.5"/>',
  faction:'<path d="M6 21V3.5M6 4h12l-3 4 3 4H6"/>',
  maze:'<path d="M12 21v-4h5V7H7v6h6v-2.5M3.5 21v-17.5h17V21M7 17v4"/>',
  auto:'<rect x="5" y="2.5" width="14" height="19" rx="3"/><circle cx="12" cy="8.5" r="2.6"/><path d="M8.3 16.8l3.7-1.7 3.7 1.7M12 11.1v4"/>',
  luck:'<rect x="3.5" y="6" width="10" height="14" rx="2" transform="rotate(-10 8.5 13)"/><rect x="10.5" y="4" width="10" height="14" rx="2"/><path d="M15.5 8.6l-1.8 2.4 1.8 2.4 1.8-2.4z"/>',
  kraft:'<path d="M2.5 9.5v5M5.5 7v10M18.5 7v10M21.5 9.5v5M5.5 12h13"/>',
  duel:'<path d="M4 4l10.5 10.5M20 4L9.5 14.5M13 16l3 3M11 16l-3 3M17.5 20.5l3-3M6.5 20.5l-3-3"/>',
  shot:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  out:'<path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>'
};
function _r2b7Svg(n,cls){return '<svg class="r2b7-svg'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+(R2B7_ICO[n]||'')+'</svg>';}
/* cdFold mit eigenem SVG-Icon statt Glyphe (Platzhalter im fertigen HTML ersetzen) */
function _r2b7Fold(o,ico){
  var h=cdFold(Object.assign({},o,{icon:'⁂'}));
  return h.replace('<span class="cd-fold-ico" aria-hidden="true"><i class="cd-g">⁂</i></span>',
    ico&&ico.charAt(0)==='<'?'<span class="cd-fold-ico r2b7-ico" aria-hidden="true">'+ico+'</span>':'<span class="cd-fold-ico r2b7-ico r2b7-ico--emo" aria-hidden="true"><i>'+cdEsc(deT(ico||''))+'</i></span>');
}
/* Sätze trennen, Klammern bleiben zusammen ("(… . …)" wird nicht zerschnitten) */
function _r2b7Sent(t){
  t=String(t||'').trim();var out=[],d=0,s=0;
  for(var i=0;i<t.length;i++){
    var c=t[i];
    if(c==='(')d++;else if(c===')'&&d>0)d--;
    else if((c==='.'||c==='!'||c==='?')&&d===0&&t[i+1]===' '&&/[A-ZÄÖÜ(]/.test(t[i+2]||'')){out.push(t.slice(s,i+1).trim());s=i+2;}
  }
  if(s<t.length)out.push(t.slice(s).trim());
  return out.filter(Boolean);
}
/* sichtbarer Text: Gedankenstrich als Doppelpunkt (Leitplanke 9), Daten bleiben unverändert */
function _r2b7Dash(s){return String(s==null?'':s).replace(/\s+—\s+/g,': ').replace(/—/g,'-');}
/* escapen + Tasten als Kappen + Geldbeträge betonen */
function _r2b7Rich(s){
  var h=cdEsc(_r2b7Dash(s));
  h=h.replace(/(^|[\s(\/])(L1\+R1|L1\/R1|L2\/LT|R2\/RT|L3\/W|Viereck\/X|D-Pad|L1|R1|L2|R2|L3|R3)(?=[\s),.;:]|$)/g,function(m,a,k){return a+cdKey(k);});
  h=h.replace(/(\d+(?:[.,]\d+)?)\s(Silber|Kupfer|Silver)\b/g,'<b class="r2b7-money">$1 $2</b>');
  return h;
}
function _r2b7RegOf(txt){
  var t=String(txt||''),best=null,bi=1e9;
  ['Hernand','Pailune','Demeniss','Delesyia','Crimson Desert','Abyss'].forEach(function(r){var i=t.indexOf(r);if(i>-1&&i<bi){bi=i;best=r;}});
  return best==='Abyss'?'The Abyss':best;
}
function _r2b7RegChip(reg){
  if(!reg)return '';var col=cdTone({region:reg});
  return {h:'<span class="cd-chip r2b7-reg"'+(col?' style="--c:'+cdEsc(col)+'"':'')+'>'+cdIcon('pin')+'<span>'+cdEsc(deT(reg))+'</span></span>'};
}
/* ---- Lösungs-Kacheln ---- */
function _r2b7Wheels(ds,lbl){
  return '<div class="r2b7-wheels" role="img" aria-label="'+cdEsc(deT((lbl||'Räder')+': '+ds.join(', ')))+'">'
    +ds.map(function(d,i){return '<span class="r2b7-wh"><b>'+cdEsc(deT(d))+'</b><small>Rad '+(i+1)+'</small></span>';}).join('')+'</div>';
}
function _r2b7Keys(seq,lbl){
  var runs=[];seq.forEach(function(k){var l=runs[runs.length-1];if(l&&l.k===k)l.n++;else runs.push({k:k,n:1});});
  return '<div class="r2b7-keys" role="img" aria-label="'+cdEsc(deT((lbl||'Tastenfolge')+': '+seq.join(', ')))+'">'
    +runs.map(function(r,i){var ks='';for(var j=0;j<r.n;j++)ks+='<kbd class="r2b7-k">'+cdEsc(deT(r.k))+'</kbd>';
      return '<span class="r2b7-run">'+ks+(r.n>1?'<small>'+deT(r.n)+'×</small>':'')+'</span>';}).join('')+'</div>';
}
function _r2b7Grid(order){
  var pos={'oben-links':0,'oben-rechts':1,'unten-links':2,'unten-rechts':3},cell=['','','',''];
  order.forEach(function(o,i){if(o in pos)cell[pos[o]]=i+1;});
  return '<div class="r2b7-grid" role="img" aria-label="'+cdEsc(deT('Reihenfolge: '+order.join(', ')))+'">'
    +cell.map(function(n,i){return '<span class="r2b7-gc"><b>'+n+'</b><small>'+['oben links','oben rechts','unten links','unten rechts'][i]+'</small></span>';}).join('')+'</div>';
}
var R2B7_SYM={sand:'<path d="M4 6l7 6-7 6zM20 6l-7 6 7 6z"/>',kreis:'<circle cx="12" cy="12" r="7"/>',dreieck:'<path d="M12 4.5l8 14H4z"/>',quadrat:'<rect x="5.5" y="5.5" width="13" height="13"/>'};
function _r2b7Levels(rows){
  return '<ol class="r2b7-lv" aria-label="Symbole von oben nach unten">'+rows.map(function(r){
    return '<li><svg class="r2b7-sym" viewBox="0 0 24 24" aria-hidden="true" focusable="false">'+R2B7_SYM[r[0]]+'</svg><span><b>'+cdEsc(deT(r[1]))+'</b><small>'+cdEsc(deT(r[2]))+'</small></span></li>';}).join('')+'</ol>';
}
function _r2b7Rings(){
  return '<div class="r2b7-rings" role="img" aria-label="Nur der äußerste und der zweitäußerste Ring werden gedreht">'
    +'<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><circle class="r2b7-r1" cx="60" cy="60" r="52"/><circle class="r2b7-r2" cx="60" cy="60" r="38"/><circle class="r2b7-r3" cx="60" cy="60" r="23"/>'
    +'<path class="r2b7-rot" d="M60 4a56 56 0 0 1 48 27"/><path class="r2b7-rot" d="M60 18a42 42 0 0 1 36 21"/></svg>'
    +'<ul><li><i class="r2b7-dot r2b7-dot--1"></i>äußerster Ring</li><li><i class="r2b7-dot r2b7-dot--2"></i>zweitäußerster Ring</li></ul></div>';
}
function _r2b7Code(cap,inner,foot){return '<figure class="r2b7-code"><figcaption>'+cdEsc(deT(cap))+'</figcaption>'+inner+(foot?'<p class="r2b7-code-f">'+_r2b7Rich(foot)+'</p>':'')+'</figure>';}
/* Lösungskachel je Rätsel, nur wenn der Text eine eindeutige Folge enthält */
function _r2b7PzCode(p){
  var d=p.detail,m,re,w=[];
  re=/(\d)\.\s*=\s*(\d)/g;while((m=re.exec(d)))w.push(m[2]);
  if(w.length>=3)return _r2b7Code('Räder von links nach rechts',_r2b7Wheels(w,'Räder von links nach rechts'),/Schalter rechts/.test(d)?'dann den Schalter rechts betätigen':'');
  if((m=/Reihenfolge:\s*(\d(?:\s*>\s*\d)+)/.exec(d)))return _r2b7Code('Melodie auf der unteren Tastenreihe (1-5)',_r2b7Keys(m[1].split(/\s*>\s*/),'Reihenfolge'));
  if((m=/Reihenfolge gedrückt werden:\s*([a-z>\s-]+?)\./.exec(d)))return _r2b7Code('Würfel in dieser Reihenfolge drücken',_r2b7Grid(m[1].split(/\s*>\s*/).map(function(x){return x.trim();})));
  if(/liegende Sanduhr/.test(d)&&/Quadrat ganz unten/.test(d))return _r2b7Code('Symbole von oben nach unten',_r2b7Levels([['sand','liegende Sanduhr','ganz oben (in anderen Guides als X beschrieben)'],['kreis','Kreis','zweite Stelle von oben (Stufe 3)'],['dreieck','Dreieck','zweite Stelle von unten (Stufe 2)'],['quadrat','Quadrat','ganz unten']]));
  if(/äußerste und der zweitäußerste Ring/.test(d))return _r2b7Code('Nur diese Ringe drehen',_r2b7Rings(),'jeden drehen, bis er aufleuchtet (= verriegelt)');
  if(/Ruby-Set Golden Dagger|Golden(?:er|en) Dolch mit rotem Edelstein/.test(d)&&/Sapphire-Set Golden Dagger|Golden(?:er|en) Dolch mit blauem Edelstein/.test(d))return _r2b7Code('Beide Dolche in die Slots über dem Kamin',
    '<div class="r2b7-slots"><span class="r2b7-slot r2b7-slot--ruby"><i aria-hidden="true"></i><b>Goldener Dolch mit rotem Edelstein</b><small>von einer Wandhalterung</small></span>'
    +'<span class="r2b7-slot r2b7-slot--sapph"><i aria-hidden="true"></i><b>Goldener Dolch mit blauem Edelstein</b><small>Handrad in der Garderobe drehen</small></span></div>');
  return '';
}
/* Strongbox-Methoden (a) bis (d): vier Kacheln mit den Codes */
function _r2b7Methods(p){
  var parts=String(p.detail).split(/\s*\(([a-d])\)\s*/);if(parts.length<9)return '';
  var out=[];
  for(var i=1;i<parts.length;i+=2){
    var txt=parts[i+1].replace(/\.\s*$/,''),cm=/^([^()]*?)\s-\s(.*)$/.exec(txt),title=cm?cm[1]:txt,rest=cm?cm[2]:'',body='';
    var codes=[],m,re=/([A-Z][A-Za-z' ]+?\d?):\s*(\d(?:-\d)+)(?:\s*\(([^)]+)\))?/g;
    while((m=re.exec(rest)))codes.push(m);
    if(codes.length){
      body=codes.map(function(c){var seq=c[2].split('-'),wheel=/Räder/.test(title);
        return '<div class="r2b7-mc"><span class="r2b7-mc-h"><b>'+cdEsc(deT(c[1].trim()))+'</b>'+(c[3]?cdChip({t:c[3],c:'gold',g:'◆'}):'')+'</span>'
          +(wheel?_r2b7Wheels(seq,c[1].trim()):_r2b7Keys(seq,c[1].trim()))+'</div>';}).join('');
    }else{
      var pm=/^(.*?)\s*\(([^)]+)\)$/.exec(title);
      if(pm){title=pm[1];body='<p class="r2b7-mc-p">'+cdEsc(deT(pm[2]))+'</p>';}else if(rest)body='<p class="r2b7-mc-p">'+cdEsc(deT(rest))+'</p>';
    }
    out.push('<div class="r2b7-m"><span class="r2b7-m-l" aria-hidden="true">'+parts[i]+'</span><h5 class="r2b7-m-t">'+cdEsc(deT(title))+'</h5>'+body+'</div>');
  }
  return '<div class="r2b7-methods">'+out.join('')+'</div>';
}
var R2B7_PZ_GRP=[
  {k:'strongbox',cat:'Strongbox',t:'Strongboxes',tone:'gold',ico:'strongbox',glyph:'◎',sub:'Strongboxes folgen vier Mustern: feste Tastenfolge, Räder drehen, Kacheln zu einem Zielbild drehen oder einen Dial bis zum Klacken drehen.'},
  {k:'abyss',cat:'Story / Abyss',t:'Abyss-Rätsel',tone:'violet',ico:'abyss',glyph:'◈',sub:''},
  {k:'story',cat:'Story (Kapitel)',t:'Story-Rätsel der Kapitel',p:'Kapitel',tone:'red',ico:'story',glyph:'✦',sub:''},
  {k:'faction',cat:'Faction-Quest',t:'Fraktionsquests',tone:'amber',ico:'faction',glyph:'⚑',sub:''},
  {k:'labyrinth',cat:'Labyrinth',t:'Labyrinthe',tone:'ok',ico:'maze',glyph:'▦',sub:''}
];
var R2B7_ABIL=[['Force Palm','red'],['Kraftfaust','red'],['Axiom Force','violet'],['Macht des Axioms','violet'],['Flight','ice'],['Flug','ice'],['Lampe','gold'],['Lantern','gold'],['Laterne','gold']];
function _r2b7PzParts(p){
  var r={steps:[],reward:[],warn:[],info:[],result:[],src:[]};
  _r2b7Sent(p.detail).forEach(function(s){
    if(/^Belohnung/.test(s))r.reward.push(s);
    else if(/^dazu laut/.test(s)&&r.reward.length)r.reward.push(s);
    else if(/^Vorsicht/.test(s))r.warn.push(s);
    else if(/^\([^()]*\)\.?$/.test(s))r.src.push(s);
    else if(/^(Öffnet|Aktiviert)\b/.test(s))r.result.push(s);
    else if(/^(Diese Quest|Der Dagger of Radiance|Der Dolch der Ausstrahlung|In questlog|Das angrenzende)/.test(s))r.info.push(s);
    else r.steps.push(s);
  });
  return r;
}
/* "Belohnung laut questlog: A, B und C." → {label, items} */
function _r2b7Loot(s){
  var m=/^(Belohnung[^:]*):\s*(.+?)\.?$/.exec(s);if(!m)return null;
  var semi=m[2].split(/;\s*/),v=semi.shift();
  return {label:m[1],more:semi.join('; '),items:v.split(/,\s*|\s+und\s+(?![^(]*\))/).map(function(x){return x.trim();}).filter(Boolean)};
}
function _r2b7PzBody(p,g){
  var r=_r2b7PzParts(p),code=p.name.indexOf('solving methods')>-1?'':_r2b7PzCode(p),meth=p.name.indexOf('solving methods')>-1?_r2b7Methods(p):'';
  var steps=[];
  r.steps.forEach(function(s){(/\d\.\s*=\s*\d/.test(s)?s.split(/\s+-\s+/):[s]).forEach(function(x){steps.push({h:'<span class="cd-step-d">'+_r2b7Rich(x)+'</span>'});});});
  r.result.forEach(function(s){steps.push({t:'Ergebnis',d:{h:_r2b7Rich(s)}});});
  var main=meth?'<h5 class="r2b7-h">Vier Methoden</h5>'+meth
    :'<h5 class="r2b7-h">Lösungsweg</h5>'+cdStepper(steps,'r2b7-steps');
  main+=r.warn.map(function(s){return cdNote({h:_r2b7Rich(s)},{kind:'warn',title:''});}).join('')
    +r.info.map(function(s){return cdNote({h:_r2b7Rich(s)},{kind:'info',title:''});}).join('');
  var side=code,loot='',one=!!meth;
  r.reward.forEach(function(s){
    var l=_r2b7Loot(s);
    loot+=l?'<div class="r2b7-loot"><span class="r2b7-loot-l">'+cdEsc(deT(l.label))+'</span>'+cdChips(l.items.map(function(x){return {t:x,c:'gold',g:'◆'};}))+(l.more?'<p class="r2b7-loot-x">'+_r2b7Rich(l.more)+'</p>':'')+'</div>'
      :'<p class="r2b7-loot-x">'+_r2b7Rich(s)+'</p>';
  });
  if(loot)side+='<div class="r2b7-lootbox">'+loot+'</div>';
  var ab=R2B7_ABIL.filter(function(a){return p.detail.indexOf(a[0])>-1;});
  side+=cdFacts([['Fundort',p.loc],ab.length?['Benötigt',{h:cdChips(ab.map(function(a){return {t:a[0],c:a[1]};}))}]:null].filter(Boolean),{wide:true,cls:'r2b7-facts'});
  return '<div class="r2b7-split'+(one?' r2b7-split--one':'')+'"><div class="r2b7-main">'+main+'</div><aside class="r2b7-side">'+side+'</aside></div>'
    +(r.src.length||p.conf!=='high'?'<p class="cd-src">'+(p.conf!=='high'?'<span class="cd-src-l">Hinweis</span>Wert teils quellenabhängig. ':'')+r.src.map(cdEsc).join(' ')+'</p>':'');
}
/* Feinschliff: Art der Lösungskachel als Vorschau-Chip im eingeklappten Kopf (zählt nur, was _r2b7PzCode/_r2b7Methods zeigen) */
function _r2b7PzKind(p){
  var d=String(p.detail||''),m,re=/(\d)\.\s*=\s*(\d)/g,w=0;
  if(p.name.indexOf('solving methods')>-1){m=(d.match(/\([a-d]\)/g)||[]).filter(function(x,i,a){return a.indexOf(x)===i;}).length;return m>=4?[m,'Methoden']:null;}
  while(re.exec(d))w++;
  if(w>=3)return [w,'Räder'];
  if((m=/Reihenfolge:\s*(\d(?:\s*>\s*\d)+)/.exec(d)))return [m[1].split(/\s*>\s*/).length,'Töne'];
  if((m=/Reihenfolge gedrückt werden:\s*([a-z>\s-]+?)\./.exec(d)))return [m[1].split(/\s*>\s*/).length,'Würfel'];
  if(/liegende Sanduhr/.test(d)&&/Quadrat ganz unten/.test(d))return [4,'Symbole'];
  if(/äußerste und der zweitäußerste Ring/.test(d))return [2,'Ringe'];
  if(/Ruby-Set Golden Dagger|Golden(?:er|en) Dolch mit rotem Edelstein/.test(d)&&/Sapphire-Set Golden Dagger|Golden(?:er|en) Dolch mit blauem Edelstein/.test(d))return [2,'Dolche'];
  return null;
}
function _r2b7PzCard(p,g){
  var r=_r2b7PzParts(p),tc={gold:'gold',violet:'violet',red:'red',amber:'warn'}[g.tone],chips=[{t:p.cat,c:tc}];
  var km=/Kapitel (\d+)/.exec(p.loc);
  /* "Story (Kapitel)" + "Kapitel 5" lasen sich doppelt: ein Chip, Kategorie als Titel */
  if(km&&g.k==='story')chips[0]={t:'Story · Kapitel '+km[1],c:tc,title:p.cat};else if(km)chips.push({t:'Kapitel '+km[1]});
  var kind=_r2b7PzKind(p);
  if(kind)chips.push({h:'<span class="cd-chip r2b7-kind" title="Lösungskachel im aufgeklappten Teil">'+cdIcon('key')+'<b>'+kind[0]+'</b><span>'+cdEsc(deT(kind[1]))+'</span></span>'});
  var l=r.reward.length&&_r2b7Loot(r.reward[0]);
  if(l)chips.push({g:'◆',t:l.items[0]+(l.items.length>1?' +'+(l.items.length-1):''),c:'gold',title:l.label+': '+l.items.join(', ')});
  if(p.conf!=='high')chips.push({t:'≈ quellenabhängig',title:'Wert teils quellenabhängig'});
  var reg=_r2b7RegOf(p.loc),slug=cdSlug(p.name);
  return _r2b7Fold({title:p.name,lead:{h:cdIcon('pin')+' '+cdEsc(p.loc)},chips:chips,id:'pz-'+slug,h:4,tone:g.tone,cls:'r2b7-card r2b7-pzc',
    attrs:{'data-go-id':slug,'data-grp':g.k},
    scene:{keys:['pz-'+slug].concat(reg?['reg-'+cdSlug(reg)]:[]),tone:g.tone,glyph:g.glyph,cls:'r2b7-scene'},
    s:[p.name,p.cat,p.detail,p.loc,p.miss?'missable verpassbar':''].join(' '),
    body:function(){return _r2b7PzBody(p,g);}},_r2b7Svg(g.ico));
}
function _r2b7Grp(g,n,inner,tone,lbl){
  return '<section class="r2b7-grp" data-grp="'+g.k+'" style="--cd-acc:'+cdEsc(cdTone({tone:tone})||'var(--gold)')+'" aria-label="'+cdEsc(deT(lbl||g.t))+'">'
    +'<header class="r2b7-gh"><span class="r2b7-gh-i">'+_r2b7Svg(g.ico)+'</span><span class="r2b7-gh-tx"><h3 class="r2b7-gh-t">'+cdEsc(deT(g.t))+' <span class="r2b7-gh-n">'+n+'</span></h3>'
    +(g.sub?'<p class="r2b7-gh-s">'+cdEsc(deT(g.sub))+'</p>':'')+'</span></header><div class="cd-folds">'+inner+'</div></section>';
}
/* Pillen-Filter: blendet Gruppen ein/aus (kein Neuaufbau); ausgeblendete Karten zählen nicht für die Suche */
function _r2b7Filter(root,v){
  root.querySelectorAll('.r2b7-grp').forEach(function(s){
    var on=!v||v==='all'||s.dataset.grp===v;s.hidden=!on;
    s.querySelectorAll('[data-s]').forEach(function(el){if(on)delete el.dataset.filtered;else el.dataset.filtered='1';});
  });
}
function renderPuzzles(){
  var tb=document.getElementById('puzzles-tb');if(!tb)return;
  var sel=document.getElementById('puzzles-cat'),f=(sel&&sel.value)||'',hero=document.getElementById('pz-hero');
  var byCat={};PUZZLES.forEach(function(p){(byCat[p.cat]=byCat[p.cat]||[]).push(p);});
  var grps=R2B7_PZ_GRP.filter(function(g){return byCat[g.cat];});
  /* unbekannte Kategorien landen in eigener Gruppe, nichts geht verloren */
  Object.keys(byCat).forEach(function(c){if(!R2B7_PZ_GRP.some(function(g){return g.cat===c;}))grps.push({k:cdSlug(c),cat:c,t:c,tone:'slate',ico:'story',sub:''});});
  if(hero&&!hero.firstChild){
    var story=PUZZLES.filter(function(p){return /^Story/.test(p.cat);}).length;
    hero.innerHTML=cdHero({kicker:'Rätsel',title:'Strongboxes und Story-Rätsel',
      sub:'Pywel steckt voller Strongboxes (verschlossene Truhen mit fester Lösung) und Story-Rätsel im Abyss, die meist mit Axiom Force und Force Palm gelöst werden.',
      scene:{keys:['pz-secret-at-the-church-pillar-of-radiance','pz-precipice-of-truth','reg-the-abyss'],pos:'50% 45%'},tone:'gold',
      stats:[[PUZZLES.length,'Rätsel'],[4,'Strongbox-Methoden'],[story,'Abyss- und Story-Rätsel']],cls:'r2b7-hero'})
      +'<div class="r2b7-tools"><span class="r2b7-tool cd-spot"><span class="r2b7-tool-k">'+cdKey('R3')+'</span><span><b>Kraftfaust</b><small>R3</small></span></span>'
      +'<span class="r2b7-tool cd-spot"><span class="r2b7-tool-k">'+cdKey('L3')+'<i>+</i>'+cdKey('Stick')+'</span><span><b>Macht des Axioms</b><small>L3 + rechter Stick</small></span></span>'
      +'<a class="r2b7-tool r2b7-tool--go cd-spot" href="'+cdGoHref('ruins')+'" data-go="ruins"><span class="r2b7-tool-k">'+cdIcon('go')+'</span><span><b>Ruinen-Rätsel stehen auf „Uralte Ruinen“</b><small>Statuen drehen, Laternen, Tile-Walking, Match-3, Red-Light-Green-Light (alle 37 Ruinen)</small></span></a></div>';
    var pills=document.getElementById('pz-pills');
    if(pills)pills.innerHTML=cdPills([{v:'all',t:'Alle',n:PUZZLES.length,on:!f}].concat(grps.map(function(g){return {v:g.k,t:g.p||g.t,n:byCat[g.cat].length,on:f===g.cat};})),{name:'r2b7-pz',label:'Rätsel nach Kategorie filtern'});
  }
  tb.innerHTML=grps.map(function(g){return _r2b7Grp(g,byCat[g.cat].length,(g.k==='abyss'?_thKarten('abyss'):'')+byCat[g.cat].map(function(p){return _r2b7PzCard(p,g);}).join(''),g.tone);}).join('');
  var gk=(grps.find(function(g){return g.cat===f;})||{}).k;
  _r2b7Filter(tb,gk);
  var cnt=document.getElementById('puzzles-cnt'),n=f?(byCat[f]||[]).length:PUZZLES.length;
  reapplySearch(tb,cnt,n);
}
document.addEventListener('cd-pills',function(e){
  var d=e.detail;if(d.name!=='r2b7-pz'&&d.name!=='r2b7-mg')return;
  var pz=d.name==='r2b7-pz',root=document.getElementById(pz?'puzzles-tb':'minigame-list');if(!root)return;
  if(pz){var sel=document.getElementById('puzzles-cat'),g=R2B7_PZ_GRP.find(function(x){return x.k===d.value;});if(sel)sel.value=g?g.cat:'';}
  _r2b7Filter(root,d.value);
  var vis=root.querySelectorAll('.r2b7-grp:not([hidden]) [data-s]:not([id^="th-"])').length,cnt=document.getElementById(pz?'puzzles-cnt':'mg-cnt');
  reapplySearch(root,cnt,vis);
});
// ===== R2-B13 Färbemittel: Farbfelder je Familie statt Tabelle. Stufe aus dem Namen (Bright/Rich/Dark/Deep, sonst Basis),
// Bezugs-Chips per Stichwort aus detail, Craft-Zutaten wortgetreu aus detail, Volltext + Quelle im aufklappbaren Teil.
const R2B13_DYE_FAM=[
  {cat:'Red',t:'Red'},{cat:'Orange',t:'Orange'},{cat:'Yellow',t:'Yellow'},{cat:'Spring Green',t:'Spring Green'},{cat:'Green',t:'Green'},
  {cat:'Teal',t:'Teal'},{cat:'Blue',t:'Blue'},{cat:'Violet',t:'Violet'},{cat:'Purple',t:'Purple'},
  {cat:'Special (non-craftable)',t:'Grautöne & Spezial',sub:'nicht herstellbar'}
];
const R2B13_DYE_TIER=['Bright','Rich','Basis','Dark','Deep'];
function _r2b13DyeTier(n){const m=/^(Bright|Rich|Dark|Deep)\b/.exec(n||'');return m?m[1]:'Basis';}
function _r2b13Lum(hex){const m=/^#?([0-9a-f]{6})$/i.exec(String(hex||'').trim());if(!m)return .3;const v=parseInt(m[1],16),f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4);};return .2126*f(v>>16&255)+.7152*f(v>>8&255)+.0722*f(v&255);}
function _r2b13DyeSort(list,cat){
  if(/^Special/.test(cat))return list.slice().sort((a,b)=>_r2b13Lum(b.color)-_r2b13Lum(a.color));
  const sub=n=>/Sky Blue/.test(n)?1:0;
  return list.slice().sort((a,b)=>sub(a.name)-sub(b.name)||R2B13_DYE_TIER.indexOf(_r2b13DyeTier(a.name))-R2B13_DYE_TIER.indexOf(_r2b13DyeTier(b.name)));
}
// Zutatenliste "Craft: 10 Medicinal Herb, 3 Rhinoceros, …" (Kommas in Klammern bleiben zusammen)
function _r2b13DyeCraft(detail){
  const re=/(Craft(?:-Rezept)?|[^.;]*?(?:gecraftet|craftbar)[^:.;]*):\s*(.+?)\.(?=\s|$)/;
  const m=re.exec(detail||'');if(!m)return null;
  const items=[];let depth=0,cur='';
  for(const ch of m[2]){if(ch==='(')depth++;if(ch===')')depth--;if(ch===','&&!depth){items.push(cur.trim());cur='';}else cur+=ch;}
  if(cur.trim())items.push(cur.trim());
  if(!items.length||!items.every(x=>/^\d+\s+\S/.test(x)))return null;
  const isLbl=/^Craft(?:-Rezept)?$/.test(m[1].trim());
  let rest=detail.slice(0,m.index)+(isLbl?'':m[1].trim()+'.')+detail.slice(m.index+m[0].length);
  let est='';const em=/\s*\((Kräutermenge nach Familienmuster)\)/.exec(rest);if(em){est=em[1];rest=rest.replace(em[0],'');}
  return {items,rest:rest.replace(/\s{2,}/g,' ').trim(),est};
}
function _r2b13DyeSrc(c){
  const d=c.detail||'',out=[];
  const price=/(\d+(?:,\d+)?)\s*Silver/.exec(d);
  if(price||/Dyehouse|Shop\b|Händler\s+[A-ZÄÖÜ]/.test(d)&&!/^Kein Händler/.test(d))out.push({t:'Händler',g:'⚖',c:'gold'});
  if(/^Kein Händler erfasst/.test(d))out.push({t:'kein Händler erfasst',g:'∅'});
  if(/Craft|gecraftet|craftbar/i.test(d)&&!/nicht craftbar/i.test(d))out.push({t:'Herstellbar',g:'⚒',c:'ok'});
  if(/\bDrop\b/.test(d))out.push({t:'Drop',g:'✧',c:'violet',title:/Dyer\/Expert Dyer/.test(d)?'Drop von Dyer/Expert Dyer':''});
  if(/Quest|Mission|Belohnung/.test(d))out.push({t:/^Kein Händler erfasst; auch Drop/.test(d)&&!/Belohnung|Quest/.test(d)?'Dispatch-Mission':'Quest / Mission',g:'❖',c:'ice'});
  if(/Gestohlen/i.test(d))out.push({t:'Gestohlen',g:'✋',c:'red'});
  return {chips:out,price:price?price[1]+' Silber':''}; /* R2 Abnahme: Anzeige auf Deutsch wie Abyss-Ausrüstung, Daten unverändert */
}
function _r2b13DyeCard(c,wasOpen){
  const col=/^#[0-9a-f]{3,8}$/i.test(c.color||'')?c.color:'#888888';
  const lum=_r2b13Lum(col),tier=_r2b13DyeTier(c.name);
  const cr=_r2b13DyeCraft(c.detail),src=_r2b13DyeSrc(c);
  // Standardsatz der Dyer-Drops steckt schon in den Chips Drop + Quest/Mission: eingeklappt weglassen (Volltext unter "Mehr lesen")
  const R2B13_STD="Kein Händler erfasst; auch Drop von Dyer/Expert Dyer und aus der Dispatch-Mission 'Dyehouse Labor Support'.";
  let leadSrc=cr?cr.rest:c.detail;const std=leadSrc.indexOf(R2B13_STD)===0;if(std)leadSrc=leadSrc.slice(R2B13_STD.length).trim();
  const sp=_locSplit(leadSrc,150);
  const conf=c.conf&&c.conf!=='high'?`<span class="r2b13-conf" title="${c.conf==='low'?'unbestätigt, im Spiel prüfen':'Wert teils quellenabhängig'}">${c.conf==='low'?'unbestätigt':'≈ quellenabhängig'}</span>`:'';
  const s=[c.name,c.cat,c.detail,c.loc,c.miss?'missable verpassbar':''].join(' ').toLowerCase();
  const vis=[c.name,c.cat,tier,sp.head,cr?cr.items.join(' '):'',src.chips.map(x=>x.t).join(' '),src.price].join(' ');
  const ico=c.icon?`<img class="r2b13-sw-ico" src="${escHtml(c.icon)}" width="56" height="56" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:'';
  const ing=cr?`<div class="r2b13-ing"><span class="r2b13-lbl">${cdIcon('key')}Craft</span><ul>${cr.items.map(x=>{const m=/^(\d+)\s+([^(]+?)\s*(?:\((.*)\))?$/.exec(x);return m?`<li${m[3]?` title="${escHtml(deT(m[3]))}"`:''}><b>${escHtml(deT(m[1]))}</b>${escHtml(deT(m[2]))}${m[3]?'<sup aria-hidden="true">*</sup>':''}</li>`:`<li>${escHtml(deT(x))}</li>`;}).join('')}</ul>${cr.est?`<span class="r2b13-est">${escHtml(deT(cr.est))}</span>`:''}</div>`:'';
  return `<article class="r2b13-dye cd-spot${c.miss?' is-miss':''}" style="--sw:${escHtml(col)}" data-go-id="${escHtml(cdSlug(c.name))}" data-s="${escHtml(s)}" data-item-id="${escHtml(c.name)}" data-item-visible="${escHtml(vis)}" data-item-hidden="${escHtml([c.detail,c.loc].join(' '))}">
    <div class="r2b13-sw${lum>.42?' is-light':''}"><span class="r2b13-sw-tier">${escHtml(deT(tier))}</span><code class="r2b13-sw-hex">${escHtml(deT(col.toUpperCase()))}</code>${ico}</div>
    <div class="r2b13-dye-b">
      <h4 class="r2b13-dye-n">${escHtml(deN(c.name))}</h4>
      <div class="r2b13-core-tags">${src.price?`<span class="r2b13-price">${escHtml(src.price)}</span>`:''}${c.miss?MISS_CHIP_SM:''}${conf}</div>
      ${src.chips.length?`<span class="cd-chips r2b13-dye-src">${src.chips.map(x=>`<span class="cd-chip${x.c?' cd-chip--'+x.c:''}"${x.title?` title="${escHtml(deT(x.title))}"`:''}><i class="cd-g" aria-hidden="true">${x.g}</i>${escHtml(deT(x.t))}</span>`).join('')}</span>`:''}
      ${sp.head?`<p class="r2b13-dye-lead">${escHtml(deT(_r2b13Silber(sp.head)))}</p>`:''}
      ${ing}
      <details class="item-more r2b13-more"${wasOpen?' open':''} data-r2b13-more="${escHtml(c.name)}"><summary onclick="this.parentElement.removeAttribute('data-srch-open')">Mehr lesen</summary><div class="item-more-body">${wasOpen?_r2b13DyeMore(c):''}</div></details>
    </div>
  </article>`;
}
// "Mehr lesen" erst beim Öffnen füllen (auch Such-Öffnung und cdGo lösen toggle aus); data-s/data-item-hidden tragen den Volltext
function _r2b13DyeMore(c){return `<p>${escHtml(deT(_r2b13Silber(c.detail)))}</p>${cdSrc([c.loc])}`;}
/* R2 Abnahme: Währung in der Anzeige deutsch ("1,50 Silber"), Daten und data-s unverändert */
function _r2b13Silber(s){return String(s||'').replace(/(\d)\s*Silver\b/g,'$1 Silber');}
document.addEventListener('toggle',e=>{
  const d=e.target;if(!d||!d.open||!d.matches||!d.matches('details[data-r2b13-more]'))return;
  const b=d.querySelector('.item-more-body');if(!b||b.firstChild)return;
  const c=DYES.find(x=>x.name===d.dataset.r2b13More);if(c)b.innerHTML=_r2b13DyeMore(c);
},true);
function renderDyes(){
  const root=document.getElementById('dyes-tb');if(!root)return;
  const sel=document.getElementById('dyes-cat'),f=(sel&&sel.value)||'';
  const fam=R2B13_DYE_FAM.map(x=>Object.assign({},x,{list:_r2b13DyeSort(DYES.filter(d=>d.cat===x.cat),x.cat)})).filter(x=>x.list.length);
  const ramp=l=>l.map(d=>d.color).filter(Boolean);
  const grad=l=>{const c=ramp(l);return c.length>1?'linear-gradient(90deg,'+c.join(',')+')':(c[0]||'#888');};
  const nonCraft=DYES.filter(d=>/^Special/.test(d.cat)).length;
  _r2b13Hero('r2b13-dyes-hero',{kicker:'Dyes · Farbpalette',title:'Jede Farbe, jede Stufe, jede Quelle',sub:'Fünf Stufen je Grundfarbe, dazu zehn Grautöne. Kaufen, finden oder craften: hier steht, wie.',
    tone:'gold',glyph:'◑',scene:{keys:['dyes']},stats:[[DYES.length,'belegte Dyes'],[DYES.length-nonCraft,'herstellbar'],[nonCraft,'Grautöne & Spezial'],[DYES.filter(d=>d.miss).length,'verpassbar']]},
    `<div class="r2b13-spectrum" aria-hidden="true">${fam.map(x=>x.list.map(d=>`<i style="--sw:${escHtml(d.color||'#888')}"></i>`).join('')).join('')}</div>`);
  const ramp5=document.getElementById('r2b13-dye-ramp');
  if(ramp5&&!ramp5.firstChild){const red=fam.find(x=>x.cat==='Red');if(red)ramp5.innerHTML=red.list.map(d=>`<span style="--sw:${escHtml(d.color)}"><b>${escHtml(deT(_r2b13DyeTier(d.name)))}</b></span>`).join('');}
  const pills=document.getElementById('r2b13-dye-pills');
  if(pills&&!pills.firstChild){
    pills.innerHTML=cdPills([{v:'',t:'Alle',n:DYES.length,on:!f}].concat(fam.map(x=>({v:x.cat,t:x.t,n:x.list.length,on:f===x.cat}))),{name:'r2b13-dye',label:'Färbemittel nach Farbfamilie filtern',cls:'r2b13-dyepills'});
    pills.querySelectorAll('.cd-pill').forEach(p=>{const x=fam.find(y=>y.cat===p.dataset.v);p.insertAdjacentHTML('afterbegin',`<i class="r2b13-dot" aria-hidden="true" style="--sw:${escHtml(x?grad(x.list):'conic-gradient('+ramp(DYES.filter(d=>!/^Special/.test(d.cat)&&_r2b13DyeTier(d.name)==='Basis')).join(',')+')')}"></i>`);});
  }
  const open=_r2b13OpenSnap(root);
  const list=fam.filter(x=>!f||x.cat===f);
  root.innerHTML=list.map(x=>`<section class="r2b13-dfam"><div class="r2b13-grp-hd"><span class="r2b13-dfam-sw" aria-hidden="true" style="--sw:${escHtml(grad(x.list))}"></span><h3 class="sub-t r2b13-grp-t">${escHtml(deT(x.t))}</h3><span class="r2b13-grp-n">${x.list.length}${x.sub?' · '+escHtml(deT(x.sub)):''}</span></div><div class="r2b13-dye-grid">${x.list.map(d=>_r2b13DyeCard(d,open[d.name])).join('')}</div></section>`).join('');
  const n=list.reduce((a,x)=>a+x.list.length,0);
  const cnt=document.getElementById('dyes-cnt');
  reapplySearch(root,cnt,n);
  const si=document.getElementById('si'),q=((si&&si.value)||'').trim();
  if(q){const qF=_nGruppen([_fold(q)]);root.querySelectorAll('[data-s]:not(.hide)').forEach(el=>_openItemDetailsForSearch(el,qF));}
}
// ===== KOCHEN & ELIXIERE (Redesign 10/2026): Karten statt Tabelle. Eigener Renderer, renderCompendium bleibt fuer
// Gatherables/Raetsel/Dyes/Itemdex unveraendert. Strukturfelder (lead/fx/tiers/recipe/alt/station/learn/buy/src) stehen
// wortgetreu aus detail/loc in FOOD_ELIXIRS; detail und loc bleiben vollstaendig und stehen in "Volltext lesen".
const FD_CATS=[
  {cat:'Food — Ice Resistance',g:'❄',l:'Ice Resistance',grp:'food',c:'tt'},
  {cat:'Food — Fire Resistance',g:'🔥',l:'Fire Resistance',grp:'food',c:'tr'},
  {cat:'Elixir — Angriff/Tempo',g:'⚔',l:'Angriff/Tempo',grp:'elix',c:'tg'},
  {cat:'Elixir — Verteidigung',g:'🛡',l:'Verteidigung',grp:'elix',c:'tg'},
  {cat:'Elixir — Spirit/Stamina',g:'🌀',l:'Spirit/Stamina',grp:'elix',c:'tg'},
  {cat:'Elixir — Wiederbelebung',g:'✚',l:'Wiederbelebung',grp:'elix',c:'tg'}
];
const FD_GRPS=[{k:'food',t:'Feldgerichte'},{k:'elix',t:'Elixiere'}];
const FD_FX={hp:'❤',ice:'❄',fire:'🔥',spirit:'🌀',stam:'🌀',dur:'⏱',rev:'✚'};
let FOOD_CAT='';
function setFoodCat(c){FOOD_CAT=c||'';renderFood();}
function _fdCard(c,wasOpen){
  const k=FD_CATS.find(x=>x.cat===c.cat)||{g:'❓',l:String(c.cat||'Sonstiges'),c:'tx'};
  const paths=Array.isArray(c.icons)?c.icons:(c.icon?[c.icon]:[]);
  const srcs=paths.map(p=>_sgSrc(p)).filter(Boolean);
  const ico=`<span class="fd-ico${srcs.length>1?' fd-ico-set':''}"><span class="fd-ico-g" aria-hidden="true">${k.g}</span>${srcs.map(s=>`<img src="${escHtml(s)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`).join('')}</span>`;
  const conf=_sgConf(c,'tag pv fd-conf');
  const lead=c.lead||_locSplit(c.detail,160).head;
  const fx=(c.fx||[]).map(x=>`<li class="fd-fx-i fd-fx-${escHtml(x[0])}"><span class="fd-fx-g" aria-hidden="true">${FD_FX[x[0]]||'•'}</span><span class="fd-fx-k">${escHtml(deT(x[1]))}</span><b class="fd-fx-v">${escHtml(deT(x[2]))}</b></li>`).join('');
  const tiers=(c.tiers||[]).map(t=>`<li><span class="fd-tier-n">${escHtml(deT(t[0]))}</span><span class="fd-tier-e">${escHtml(deT(t[1]))}</span><span class="fd-tier-d"><span aria-hidden="true">⏱</span> ${escHtml(deT(t[2]))}</span></li>`).join('');
  const rec=(c.recipe||[]).map(r=>`<li><span class="fd-q">${escHtml(deT(r[0]||''))}</span><span class="fd-ing-n">${escHtml(deT(r[1]))}${r[2]?` <span class="fd-ing-alt">${escHtml(deT(/^oder /.test(r[2])?r[2]:'('+r[2]+')'))}</span>`:''}</span></li>`).join('');
  const rows=[c.station&&['⚒','Herstellen',c.station],c.learn&&['📜','Lernen',c.learn],c.buy&&['💰','Kaufen',c.buy]].filter(Boolean);
  if(!rows.length&&c.loc)rows.push(['📍','Fundort',c.loc]);
  const srcB=(c.src||[]).length?`<div class="fd-row"><dt><span aria-hidden="true">🔗</span> Quellen</dt><dd class="fd-srcs">${c.src.map(s=>`<span class="fd-sb">${escHtml(deT(s))}</span>`).join('')}</dd></div>`:'';
  const s=[c.name,c.cat,c.detail,c.loc,c.miss?'missable verpassbar':''].join(' ').toLowerCase();
  const flat=a=>(a||[]).map(x=>Array.isArray(x)?x.join(' '):x).join(' ');
  const vis=[c.name,c.cat,k.l,lead,flat(c.fx),flat(c.tiers),flat(c.recipe),c.alt,c.station,c.learn,c.buy,flat(c.src)].filter(Boolean).join(' ').toLowerCase();
  const hid=[c.detail,c.loc].join(' ').toLowerCase();
  return `<article class="card fd-card" data-s="${escHtml(s)}" data-item-id="${escHtml(c.name)}" data-item-visible="${escHtml(vis)}" data-item-hidden="${escHtml(hid)}">
    <header class="fd-hd">${ico}<div class="fd-hd-t"><h4 class="fd-name">${escHtml(deN(c.name))}</h4><div class="fd-tags"><span class="tag ${k.c} fd-cat" title="${escHtml(deT(c.cat))}"><span aria-hidden="true">${k.g}</span> ${escHtml(deT(k.l))}</span>${c.miss?MISS_CHIP_SM:''}${conf}</div></div></header>
    <p class="fd-lead">${escHtml(deT(lead))}</p>
    ${fx?`<ul class="fd-fx" aria-label="Wirkung">${fx}</ul>`:''}${tiers?`<ol class="fd-tiers" aria-label="Wirkung je Stufe">${tiers}</ol>`:''}${c.alt?`<p class="fd-alt"><span aria-hidden="true">≈</span> ${escHtml(deT(c.alt))}</p>`:''}
    ${rec?`<div class="fd-rec"><h5 class="fd-k">Rezept</h5><ul class="fd-ing${(c.recipe||[]).some(r=>r[0])?'':' fd-ing-nq'}">${rec}</ul></div>`:''}
    <dl class="fd-meta">${rows.map(r=>`<div class="fd-row"><dt><span aria-hidden="true">${r[0]}</span> ${r[1]}</dt><dd>${escHtml(deT(r[2]))}</dd></div>`).join('')}${srcB}</dl>
    <details class="item-more fd-more"${wasOpen?' open':''}><summary onclick="this.parentElement.removeAttribute('data-srch-open')">Volltext lesen</summary><div class="item-more-body"><p class="fd-full">${escHtml(deT(c.detail))}</p><p class="fd-full"><b>Fundort:</b> ${escHtml(deT(c.loc))}</p></div></details>
  </article>`;
}
/* DR-B2 (design-rest): Kopf der Seite. Texte kommen aus dem vorhandenen Markup (fd-intro = sub, fd-key = cdNote), die Zahlen aus
   FOOD_ELIXIRS; die beiden Wirkwerte standen vorher wortgleich in der Liste fd-stats. Gemountet wird nur einmal (renderFood läuft bei jedem Filterklick). */
function _drB2FoodHead(){
  const intro=document.querySelector('#sec-food .fd-intro'),key=document.querySelector('#sec-food .fd-key');
  const nFood=FOOD_ELIXIRS.filter(x=>(FD_CATS.find(k=>k.cat===x.cat)||{grp:/^Elixir/.test(x.cat)?'elix':'food'}).grp==='food').length;
  return drHead({kicker:'Herstellen & Sammeln',title:'Kochen & Elixiere',glyph:'⚗',tone:'amber',scene:['camp'],
    sub:intro?intro.textContent.trim():'',
    stats:[[FOOD_ELIXIRS.length,'Einträge'],[nFood,'Feldgerichte'],['+10 / 15 Min',"Freya's Greater Elixir"],['30% / 100%','Palmar-Revive']],
    links:[['gatherables','Sammelobjekte'],['items','Materialien & Items'],['crafting','Herstellen & Farmen']],
    after:key?cdNote({h:key.innerHTML},{kind:'info'}):''});
}
function renderFood(){
  const root=document.getElementById('food-tb');
  if(!root)return;
  if(!document.getElementById('dr-head-food'))drMount('food',_drB2FoodHead());
  const chips=document.getElementById('food-chips');
  if(chips){
    if(!chips.firstChild){
      const n=cat=>FOOD_ELIXIRS.filter(x=>!cat||x.cat===cat).length;
      let prev='';
      chips.innerHTML=[{cat:'',g:'❒',l:'Alle'}].concat(FD_CATS).filter(k=>!k.cat||n(k.cat)).map(k=>{const sep=k.grp&&prev&&k.grp!==prev?'<span class="fd-chip-sep" aria-hidden="true"></span>':'';prev=k.grp||'all';return sep+`<button type="button" class="ichip fd-chip" data-c="${escHtml(k.cat)}" title="${escHtml(deT(k.cat)||'Alle Kategorien')}" onclick="setFoodCat(this.dataset.c)" aria-pressed="false"><span class="fd-chip-g" aria-hidden="true">${k.g}</span>${escHtml(deT(k.l))}<span class="n">${n(k.cat)}</span></button>`;}).join('');
    }
    chips.querySelectorAll('.fd-chip').forEach(b=>{const on=b.dataset.c===FOOD_CAT;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
  }
  const open=_snapshotOpenItemDetails(root);
  const list=FOOD_ELIXIRS.filter(x=>!FOOD_CAT||x.cat===FOOD_CAT);
  const grpOf=x=>(FD_CATS.find(k=>k.cat===x.cat)||{grp:/^Elixir/.test(x.cat)?'elix':'food'}).grp;
  root.innerHTML=FD_GRPS.map(g=>{
    const items=list.filter(x=>grpOf(x)===g.k);
    if(!items.length)return '';
    return `<section class="fd-grp"><h3 class="sub-t fd-grp-t">${g.t}</h3><div class="grid fd-grid">${items.map(c=>_fdCard(c,open[c.name])).join('')}</div><span class="fd-grp-n" aria-hidden="true"></span></section>`;
  }).join('');
  const cnt=document.getElementById('food-cnt');
  if(cnt)cnt.textContent=list.length+' Einträge';
  reapplySearch(root,cnt,list.length);
}

// ===== SKILLS (Redesign 2, B9) =====
// Aufbau: Charakterwahl (die sechs .tab-Knöpfe skt-* bleiben, nur als Porträt-/Werkzeugkarten gefüllt), je Charakter ein Steckbrief
// und die Fähigkeiten als Bäume (Linie = Grundfähigkeit + was laut Voraussetzung darauf aufbaut), Watch & Learn als Zeitleiste nach Kapitel,
// Freischaltungen als Leitfaden nach Freischaltweg. Daten unverändert (KLIFF_*, DAMIANE_SKILLS, OONGKA_SKILLS, WATCH_AND_LEARN, SKILL_IMGS);
// Gruppierungen nur per Stichwort aus den vorhandenen Feldern. Deep-Links: #sec=skills&tab=<kliff|damiane|oongka|watch|unlock|graph>,
// Sprung zu einer Fähigkeit per cdGo('skills','sk-<charakter>-<slug>').
function isMiss(s){return s.prereq&&(s.prereq.includes('MISSABLE')||s.prereq.includes('NICHT erlernbar'));}
// Icon eines Skills: gleichnamige Skills verschiedener Charaktere haben bei questlog eigene Icons (SKILL_IMGS_BY_CHAR[Charakter][Name]);
// ohne Eintrag gilt SKILL_IMGS[Name] (Name allein).
function skillImg(name,ch){
  const b=typeof SKILL_IMGS_BY_CHAR!=='undefined'&&SKILL_IMGS_BY_CHAR[ch];
  return (b&&b[name])||SKILL_IMGS[name]||'';
}
function skTab(id){
  if(R2B9_PANES[id])_r2b9Pane(id);
  ['kliff','damiane','oongka','watch','unlock','graph'].forEach(t=>{
    const tab=document.getElementById('skt-'+t);
    const pane=document.getElementById('skp-'+t);
    if(tab){tab.classList.toggle('active',t===id);tab.setAttribute('aria-pressed',String(t===id));}
    if(pane)pane.classList.toggle('active',t===id);
  });
  if(id==='graph'&&typeof renderSkillGraph==='function')renderSkillGraph();
}
const R2B9_CH={
  Kliff:{k:'kliff',acc:'var(--red)',scene:'char-kliff'},
  Damiane:{k:'damiane',acc:'var(--violet)',scene:'char-damiane'},
  Oongka:{k:'oongka',acc:'var(--amber)',scene:'char-oongka'}
};
const R2B9_BR=[
  {k:'stam',list:()=>KLIFF_STAMINA,t:'Ausdauer',en:'Stamina Tree',tree:'Stamina',ico:'stam',acc:'var(--cd-fx-stam)'},
  {k:'spirit',list:()=>KLIFF_SPIRIT,t:'Geist',en:'Spirit Tree',tree:'Geist',ico:'spirit',acc:'var(--cd-fx-spirit)'},
  {k:'hp',list:()=>KLIFF_HEALTH,t:'Leben & Elemente',en:'Health Tree / Elemente',tree:'Health/Elemente',ico:'hp',acc:'var(--cd-fx-hp)'}
];
function _r2b9Lists(ch){
  if(ch==='Kliff')return R2B9_BR.map(b=>({b,list:b.list()}));
  const list=ch==='Damiane'?(typeof DAMIANE_SKILLS!=='undefined'?DAMIANE_SKILLS:[]):(typeof OONGKA_SKILLS!=='undefined'?OONGKA_SKILLS:[]);
  return [{b:{k:R2B9_CH[ch].k,t:'Skill-Tree',en:ch,tree:'',ico:'neutral',acc:R2B9_CH[ch].acc},list}];
}
function _r2b9Id(ch,name){return 'sk-'+ch.toLowerCase()+'-'+cdSlug(name);}
// Watch-&-Learn-Eintrag derselben Fähigkeit: „Nur Damiane“-Einträge gehören zu Damiane, alle übrigen zu Kliffs Bäumen.
function _r2b9WL(name,ch){
  if(typeof WATCH_AND_LEARN==='undefined')return null;
  return WATCH_AND_LEARN.find(w=>w.skill===name&&(/^Nur Damiane/.test(w.loc)?ch==='Damiane':ch==='Kliff'))||null;
}
function _r2b9Miss(s,ch){const w=_r2b9WL(s.name,ch);return !!(isMiss(s)||(w&&w.miss));}
// Kosten kurz für den Kartenkopf: Klammern weg, lange Angaben am ersten Trenner gekürzt; der volle Text steht im Tooltip und aufgeklappt.
function _r2b9Cost(c){
  c=String(c||'');
  let t=c.replace(/\s*\([^)]*\)/g,'').replace(/\s+/g,' ').replace(/ bis Lv \d+$/,'').trim();
  if(t.length>16){const f=t.split(/,\s*|\s·\s/)[0];t=f.length<=16?f:t.slice(0,15).trim()+'…';}
  const k=/nicht erfasst/.test(c)?'dim':(/AA|Artifact/.test(t)?'aa':'free');
  return `<span class="r2b9-cost r2b9-cost--${k}" title="Kosten: ${cdEsc(deT(c))}">${cdEsc(deT(t||'?'))}</span>`;
}
// Linien eines Baums: Elternteil = Fähigkeit derselben Liste, die in der Voraussetzung zuerst genannt wird
// (auch als Kürzel „FS/TS/FP/UC Lv“ bzw. „Flight Lv“). Nennt die Voraussetzung mehr als zwei Fähigkeiten (Auswahl „eine davon“), bleibt sie eine eigene Linie.
const R2B9_ABBR={FS:'Forward Slash',TS:'Turning Slash',FP:'Force Palm',UC:'Unarmed Combat'};
function _r2b9Re(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function _r2b9Families(list){
  const idx=new Map(list.map((s,i)=>[s.name,i])),pats=[];
  list.forEach(s=>{
    pats.push([s.name,new RegExp('(^|[^A-Za-z])'+_r2b9Re(s.name)+'(?![A-Za-z])')]);
    const b=s.name.replace(/\s*\(.*\)$/,'');
    if(b!==s.name&&!idx.has(b))pats.push([s.name,new RegExp('(^|[^A-Za-z])'+_r2b9Re(b)+' Lv')]);
  });
  Object.keys(R2B9_ABBR).forEach(a=>{if(idx.has(R2B9_ABBR[a]))pats.push([R2B9_ABBR[a],new RegExp('(^|[^A-Za-z])'+a+' Lv')]);});
  const par=list.map(s=>{
    const p=s.prereq||'',spans=[];
    pats.forEach(([n,re])=>{if(n===s.name)return;const m=re.exec(p);if(m){const st=m.index+m[1].length;spans.push({n,st,en:st+m[0].length-m[1].length});}});
    const keep=spans.filter(a=>!spans.some(b=>b!==a&&b.st<=a.st&&b.en>=a.en&&(b.en-b.st)>(a.en-a.st)));
    const names=[...new Set(keep.map(x=>x.n))];
    if(!names.length||names.length>2)return -1;
    keep.sort((a,b)=>a.st-b.st||(b.en-b.st)-(a.en-a.st));
    return idx.get(keep[0].n);
  });
  // Kreise auflösen
  par.forEach((p,i)=>{const seen=new Set([i]);let j=p;while(j>-1){if(seen.has(j)){par[i]=-1;break;}seen.add(j);j=par[j];}});
  const kids=list.map(()=>[]);par.forEach((p,i)=>{if(p>-1)kids[p].push(i);});
  const fams=[];
  list.forEach((s,i)=>{
    if(par[i]>-1)return;
    const items=[];(function walk(j,d){items.push({i:j,d});kids[j].forEach(k=>walk(k,d+1));})(i,0);
    fams.push({root:i,items});
  });
  return fams;
}
// ohne Bild: Monogramm (Anfangsbuchstaben) in Zweigfarbe statt leerer Kachel
function _r2b9Mono(name){const w=String(name).replace(/\s*\(.*\)$/,'').replace(/[^A-Za-z\s]/g,'').trim().split(/\s+/);return (w.length>1?w[0][0]+w[1][0]:w[0].slice(0,2)).replace(/^(.)(.?)$/,(m,a,b)=>a.toUpperCase()+b);}
function _r2b9Icon(name,ch){
  const src=skillImg(name,ch);
  return src?{src,alt:''}:_r2b9Mono(name);
}
/* R2 Abnahme: Gedankenstriche nur in der Anzeige des Kurzsatzes durch Doppelpunkt ersetzen (Regel 9); data-s behält den Originaltext */
function _r2b9Dash(s){return String(s==null?'':s).replace(/\s+[—–]\s+/g,': ').replace(/\s+-\s+(?=\D)/g,': ').replace(/—/g,'-');}
function _r2b9Row(s,ch,b,d){
  const wl=_r2b9WL(s.name,ch),miss=_r2b9Miss(s,ch),canWL=/Watch & Learn/.test(s.prereq||'');
  const flags=(canWL?'<span class="r2b9-flag r2b9-flag--wl" title="Auch per Watch &amp; Learn erlernbar">W&amp;L</span>':'')
    +(miss?'<span class="r2b9-flag r2b9-flag--miss" title="Kann verpasst werden, Details im Text">'+cdIcon('miss')+'verpassbar</span>':'');
  const tree=b.tree?(ch+' · '+b.en):ch;
  return cdFold({
    title:{h:'<span class="sk-n">'+cdEsc(deN(s.name))+'</span>'+(flags?'<span class="r2b9-flags">'+flags+'</span>':'')},
    lead:_r2b9Dash(s.effect),
    icon:_r2b9Icon(s.name,ch),
    aside:_r2b9Cost(s.cost),
    id:_r2b9Id(ch,s.name),
    cls:'r2b9-sk'+(d===0?' is-root':''),
    attrs:{'data-d':d},
    s:[s.name,ch,b.tree||'',b.en||'',s.prereq,s.cost,s.effect,wl?'watch & learn '+wl.loc:'',miss?'verpassbar':''].join(' '),
    body:()=>cdFacts([['Voraussetzung',s.prereq],['Kosten',s.cost],['Baum',tree]],{wide:true})
      +(wl?cdNote(wl.loc,{kind:wl.miss?'miss':'info',title:wl.miss?'Watch & Learn · verpassbar':'Watch & Learn'}):'')
      +(miss&&!(wl&&wl.miss)?cdNote('Kann verpasst werden, Details in der Voraussetzung.',{kind:'miss'}):'')
  });
}
function _r2b9Branch(b,list,ch){
  const fams=_r2b9Families(list),n=list.length;
  const cols=[0,1,2].map(()=>({h:0,f:[]}));
  fams.forEach((f,fi)=>{const c=cols.reduce((a,x)=>x.h<a.h?x:a);c.f.push([f,fi]);c.h+=f.items.length+0.9;});
  const famHtml=([f,fi])=>{
    const root=f.items[0],rest=f.items.slice(1);
    return `<div class="sk-grid r2b9-fam" style="order:${fi}">`+_r2b9Row(list[root.i],ch,b,0)
      +(rest.length?'<div class="r2b9-kids">'+rest.map(x=>`<div class="sk-grid r2b9-kid" data-d="${Math.min(x.d,3)}">${_r2b9Row(list[x.i],ch,b,x.d)}</div>`).join('')+'</div>':'')+'</div>';
  };
  const wlN=list.filter(s=>/Watch & Learn/.test(s.prereq||'')).length,missN=list.filter(s=>_r2b9Miss(s,ch)).length;
  return `<section class="sk-grid r2b9-br" id="r2b9-br-${b.k}" data-cd-noreveal style="--br:${b.acc}">
    <header class="r2b9-br-hd"><span class="r2b9-br-ico" aria-hidden="true">${cdIcon(b.ico)}</span>
      <div class="r2b9-br-tx"><h3 class="r2b9-br-t" data-toc>${cdEsc(deT(b.t))}${b.tree?' <span class="r2b9-br-en">'+cdEsc(deT(b.en))+'</span>':''}</h3>
      <p class="r2b9-br-sub">${n} Fähigkeiten in ${fams.length} Linien</p></div>
      ${cdChips([wlN?{v:wlN,t:'per Watch & Learn',c:'ice'}:'',missN?{v:missN,t:'verpassbar',c:'red',i:'miss'}:''],'r2b9-br-chips')}
    </header>
    <div class="r2b9-cols">${cols.map(c=>'<div class="r2b9-col">'+c.f.map(famHtml).join('')+'</div>').join('')}</div>
  </section>`;
}
// Porträt-/Werkzeugkarten in die bestehenden Reiter-Knöpfe
function _r2b9Picks(){
  const cnt={Kliff:KLIFF_STAMINA.length+KLIFF_SPIRIT.length+KLIFF_HEALTH.length,
    Damiane:typeof DAMIANE_SKILLS!=='undefined'?DAMIANE_SKILLS.length:0,Oongka:typeof OONGKA_SKILLS!=='undefined'?OONGKA_SKILLS.length:0};
  const sub={Kliff:'3 Zweige',Damiane:'ab Kap. 3',Oongka:'ab Kap. 7'};
  Object.keys(R2B9_CH).forEach(ch=>{
    const c=R2B9_CH[ch],el=document.getElementById('skt-'+c.k);if(!el)return;
    el.classList.add('r2b9-pick','cd-scened','cd-spot');el.style.setProperty('--cd-acc',c.acc);
    el.innerHTML=cdScene([c.scene],{full:true,glyph:ch[0]})
      +`<span class="r2b9-pick-n">${ch}</span><span class="r2b9-pick-s"><b>${cnt[ch]}</b> Fähigkeiten · ${sub[ch]}</span>`;
    el.setAttribute('aria-label',ch+': '+cnt[ch]+' Fähigkeiten');
  });
  const tools=[['watch','◉','Watch &amp; Learn',(typeof WATCH_AND_LEARN!=='undefined'?WATCH_AND_LEARN.length:0)+' Lernorte'],['unlock','⚿','Freischaltungen','Leitfaden je Weg'],['graph','🌳','Tree-Graph','Abhängigkeiten']];
  tools.forEach(([k,g,t,s])=>{
    const el=document.getElementById('skt-'+k);if(!el)return;
    el.classList.add('r2b9-tool','cd-spot');
    el.innerHTML=`<span class="r2b9-tool-g cd-g" aria-hidden="true">${g}</span><span class="r2b9-tool-tx"><span class="r2b9-tool-t">${t}</span><span class="r2b9-tool-s">${s}</span></span>`;
  });
  ['kliff','damiane','oongka','watch','unlock','graph'].forEach(k=>{const el=document.getElementById('skt-'+k);if(el)el.setAttribute('aria-pressed',String(el.classList.contains('active')));});
}
function _r2b9Jump(k){
  const el=document.getElementById('r2b9-br-'+k);if(!el)return;
  if(window.cdMotion&&cdMotion.scrollTo)cdMotion.scrollTo(el);else el.scrollIntoView({block:'start'});
}
function _r2b9Kliff(){
  const brs=_r2b9Lists('Kliff'),total=brs.reduce((a,x)=>a+x.list.length,0);
  const stats=[['hp','HP','18'],['stam','Ausdauer (Sta)','14'],['spirit','Geist (Spirit)','12']];
  const intro='Stat-Maxima: HP 18 · Sta 14 · Spirit 12';
  const prof=`<div class="r2b9-prof cd-spot cd-scened" style="--cd-acc:${R2B9_CH.Kliff.acc}" data-s="${cdEsc((intro+' kliff').toLowerCase())}">
    ${cdScene(['char-kliff'],{glyph:'K',w:58})}
    <div class="r2b9-prof-hd"><p class="r2b9-kick">Charakter · ${total} Fähigkeiten</p><h3 class="r2b9-prof-t">Kliff</h3>
      <p class="r2b9-prof-lead">Drei Zweige: Ausdauer, Geist und Leben mit den Elementen.</p></div>
    <dl class="r2b9-stats" aria-label="Stat-Maxima">${stats.map(([k,l,v])=>`<div class="r2b9-stat r2b9-stat--${k}">${cdIcon(k)}<dt>${l}</dt><dd>${v}</dd></div>`).join('')}<p class="r2b9-stats-k">Stat-Maxima</p></dl>
  </div>`;
  const nav=`<nav class="r2b9-brnav" aria-label="Zweige von Kliff">${brs.map(({b,list})=>{
      const fams=_r2b9Families(list);
      // Grundfähigkeiten der ersten Linien; ohne Bild als Monogramm, damit alle drei Kacheln gleich gebaut sind
      const stack=fams.slice(0,5).map(f=>{const nm=list[f.root].name,src=skillImg(nm,'Kliff');return src?`<img src="${cdEsc(src)}" alt="" loading="lazy" decoding="async" width="26" height="26" data-mono="${cdEsc(_r2b9Mono(nm))}">`:`<span class="r2b9-mono">${cdEsc(deT(_r2b9Mono(nm)))}</span>`;}).join('');
      return `<button type="button" class="r2b9-brnav-b cd-spot" style="--br:${b.acc}" onclick="_r2b9Jump('${b.k}')">
        <span class="r2b9-br-ico" aria-hidden="true">${cdIcon(b.ico)}</span>
        <span class="r2b9-brnav-tx"><span class="r2b9-brnav-t">${cdEsc(deT(b.t))}</span><span class="r2b9-brnav-s"><b>${list.length}</b> Fähigkeiten</span></span>
        <span class="r2b9-stack" aria-hidden="true">${stack}</span></button>`;}).join('')}</nav>`;
  const legend=[['1 AA','einmalig'],['1 AA/Lv','je Stufe („mindestens bis Lv N“ nennt die höchste belegte Voraussetzung, nicht eine belegte Maximalstufe)'],['0 oder 1 AA','per Watch & Learn kostenlos oder mit 1 Artefakt']];
  const costTxt='Kosten: „AA“ = Abyss-Artefakt (Abyss Artifact), die Skillpunkt-Währung: in der Regel 1 Artefakt pro Skill bzw. Stufe. Eine Fundquelle sind die Uralten Ruinen (Abyss-Grenzsteine). Per Watch & Learn gelernte Skills kosten kein Artefakt. Schreibweise: „1 AA“ = einmalig, „1 AA/Lv“ = je Stufe („mindestens bis Lv N“ nennt die höchste belegte Voraussetzung, nicht eine belegte Maximalstufe), „0 oder 1 AA“ = per Watch & Learn kostenlos oder mit 1 Artefakt. Die Elementar-Skills (Flame/Frost/Lightning/Wind) schaltet der Abschluss der zugehörigen Abyss-Challenges frei (laut Fextralife für alle drei Charaktere, ohne Artefakt). Seit Patch 2.00.00 erhalten die anderen spielbaren Charaktere beim Erlernen per Abyss-Artefakt automatisch gleich viele Abyss-Verknüpfungen (Abyss Link); Zurücksetzen geht je Charakter einzeln.';
  const cost=cdFold({
    title:'Kosten lesen: Abyss-Artefakte (AA)',
    lead:'„AA“ = Abyss-Artefakt (Abyss Artifact), die Skillpunkt-Währung: in der Regel 1 Artefakt pro Skill bzw. Stufe.',
    icon:'◈',tone:'gold',cls:'r2b9-costfold',s:costTxt,
    chips:legend.map(([k])=>({t:k,c:'gold'})),
    body:()=>`<dl class="r2b9-legend">${legend.map(([k,v])=>`<div><dt><span class="r2b9-cost r2b9-cost--aa">${cdEsc(k)}</span></dt><dd>${cdEsc(v)}</dd></div>`).join('')}</dl>`
      +`<ul class="r2b9-points"><li>Eine Fundquelle sind die ${cdGoLink('ruins','','Uralten Ruinen (Abyss-Grenzsteine)')}.</li>`
      +'<li>Per Watch &amp; Learn gelernte Skills kosten kein Artefakt.</li>'
      +'<li>Die Elementar-Fähigkeiten (Flame/Frost/Lightning/Wind) schaltet der Abschluss der zugehörigen Abyss-Herausforderungen frei (laut Fextralife für alle drei Charaktere, ohne Artefakt).</li>'
      +'<li>Seit Patch 2.00.00 erhalten die anderen spielbaren Charaktere beim Erlernen per Abyss-Artefakt automatisch gleich viele <strong>Abyss-Verknüpfungen</strong> (Abyss Link); Zurücksetzen geht je Charakter einzeln.</li></ul>'
  });
  return prof+'<div class="r2b9-pre">'+cost+'</div>'+nav+brs.map(({b,list})=>_r2b9Branch(b,list,'Kliff')).join('');
}
// Steckbrief Damiane/Oongka: Texte wortgleich aus der bisherigen Kartenansicht (Gedankenstriche als Doppelpunkt/Komma)
const R2B9_PROF={
  Damiane:{lead:'Unlock: Kapitel 3, First Step to Rebuilding (Howling Hill Camp)',facts:[
    ['Quick Swap','DEFAULT: kein Armed Combat Lv 5 nötig!'],
    ['Flight','Mechanischer Glider (kein Magie-System), ab Freischaltung verfügbar. Skystep (Abyss-Fan) über die Scholastone-Forschung nach Kap. 4 (The Price of Knowledge); seit Patch 1.14.00 gleiche Eingabe wie Oongkas Vertical Flight'],
    ['Kosten (2.00)','Seit Patch 2.00.00 (25.08.2026) lernt Damiane mit eigenen Abyss-Verknüpfungen: Jedes Abyss-Artefakt, das ein anderer Charakter für einen Skill ausgibt, schreibt ihr eine Verknüpfung gut. Skills lassen sich pro Charakter zurücksetzen.']],
    el:['Flame Rush','Frost Mantle','Lightning Strike','Storm Pillar'],elTxt:'Der Elementfortschritt wird mit Kliff und Oongka geteilt: Wer ein Element mit einem Charakter freischaltet, hat es für alle (Fextralife)'},
  Oongka:{lead:'Unlock: Erstmals spielbar in Kap. 7: Nach der Begegnung mit Myurdin in Ashclaw Keep fällt Kliff aus, Oongka übernimmt bis zum Sieg über One-Armed Ludvig (Twisted Fate). Dauerhaft laut game8 erst nach der Greymane-Fraktionsquest Words Left by the Riverside (Kap. 8).',facts:[
    ['Quick Swap','laut game8 ab Armed Combat Lv 5 (Fextralife: Default)'],
    ['Flight','Kuku Rocket Pack: Fraktionsquest Fire Breathing Pack (Reihe The Giant\'s Leap, Kap. 8), Brief von Grimnir lesen. Vertical Flight über die Forschung „Machine Parts Research“ (questlog-Wissenseintrag: der Raketenrucksack lässt sich damit um Vertical Flight erweitern)'],
    ['Kosten (2.00)','Seit Patch 2.00.00 (25.08.2026) lernt Oongka mit eigenen Abyss-Verknüpfungen: Jedes Abyss-Artefakt, das ein anderer Charakter für einen Skill ausgibt, schreibt ihm eine Verknüpfung gut. Skills lassen sich pro Charakter zurücksetzen.']],
    el:['Flame Quake','Frost Mantle','Storm Howl','Lightning Pulse'],elTxt:'Der Elementfortschritt wird mit Kliff und Damiane geteilt: Wer ein Element mit einem Charakter freischaltet, hat es für alle (Fextralife)'}
};
function _r2b9Other(ch){
  const P=R2B9_PROF[ch],c=R2B9_CH[ch],[{b,list}]=_r2b9Lists(ch);
  const qs=P.facts[0],more=P.facts.slice(1);
  const full=[ch,P.lead,qs.join(' '),'Elemente',P.el.join(' · '),P.elTxt].join(' ');
  const prof=`<div class="r2b9-prof cd-spot cd-scened" style="--cd-acc:${c.acc}" data-s="${cdEsc(full.toLowerCase())}">
    ${cdScene([c.scene],{glyph:ch[0],w:58})}
    <div class="r2b9-prof-hd"><p class="r2b9-kick">Charakter · ${list.length} Fähigkeiten</p><h3 class="r2b9-prof-t">${ch}</h3>
      <p class="r2b9-prof-lead">${cdEsc(deT(P.lead))}</p></div>
    ${cdFacts([qs,['Elemente',{h:cdFx(P.el)+'<span class="r2b9-el-tx">'+cdEsc(deT(P.elTxt))+'</span>'}]],{cls:'r2b9-prof-facts'})}
  </div>`+'<div class="r2b9-pre">'+cdFold({title:'Flug und Kosten seit Patch 2.00.00',lead:more[0][1],icon:'✈',tone:ch==='Damiane'?'violet':'amber',cls:'r2b9-costfold',
    chips:more.map(m=>({t:m[0]})),s:[ch,...more.map(m=>m.join(' '))].join(' '),body:()=>cdFacts(more,{wide:true})})+'</div>';
  const g=ch==='Damiane'?'damiane':'oongka';
  return prof+_r2b9Branch(b,list,ch)
    +`<p class="r2b9-foot">Dieselben Fähigkeiten als Abhängigkeitsbaum: <button type="button" class="r2b9-link" onclick="skTab('graph');renderSkillGraph('${g}')">Tab „🌳 Tree-Graph“ → ${ch}</button>.</p>`;
}
// Watch & Learn: Zeitleiste nach dem ersten Kapitel, das der Lernort nennt
function _r2b9Watch(){
  const W=typeof WATCH_AND_LEARN!=='undefined'?WATCH_AND_LEARN:[];
  const allK=new Set([...KLIFF_STAMINA,...KLIFF_SPIRIT,...KLIFF_HEALTH].map(s=>s.name)),allD=new Set((typeof DAMIANE_SKILLS!=='undefined'?DAMIANE_SKILLS:[]).map(s=>s.name));
  const rows=W.map((w,i)=>{
    const m=/(?:(nach|ab)\s)?Kap\.\s?(\d+)(?:\/\d+)?/.exec(w.loc);
    return {w,i,kap:m?+m[2]:99,kapT:m?m[0]:''};
  }).sort((a,b)=>a.kap-b.kap||a.i-b.i);
  const groups=[];rows.forEach(r=>{let g=groups[groups.length-1];if(!g||g.kap!==r.kap){g={kap:r.kap,items:[]};groups.push(g);}g.items.push(r);});
  const card=({w,kapT})=>{
    const alts=w.loc.split(/\s+ODER\s+/).map(x=>x.trim()).filter(Boolean),dam=/^Nur Damiane/.test(w.loc),life=/^Life Skill/.test(w.loc);
    const ch=dam?'Damiane':'Kliff',tgt=dam?(allD.has(w.skill)?_r2b9Id('Damiane',w.skill):''):(allK.has(w.skill)?_r2b9Id('Kliff',w.skill):'');
    // Kapitel steht schon an der Zeitleisten-Marke: Chip nur, wenn der Lernort mehr sagt („nach Kap. 4“, „Kap. 2/3“)
    const chips=[kapT&&/^(nach|ab)\s|\//.test(kapT)?{t:kapT,c:'gold',i:'pin'}:'',alts.length>1?{v:alts.length,t:'Lernorte'}:'',dam?{t:'Nur Damiane',c:'violet'}:'',life?{t:'Life Skill',c:'ok'}:'',/\bBoss\b/.test(w.loc)?{t:'Boss',c:'red'}:'',w.miss?{t:'verpassbar',c:'red',i:'miss'}:''];
    return cdFold({
      title:w.skill,lead:alts[0],icon:_r2b9Icon(w.skill,ch),chips,tone:w.miss?'red':(dam?'violet':(life?'ok':'ice')),cls:'r2b9-wl'+(alts.length>1?' r2b9-wl--multi':''),
      s:[w.skill,w.loc,w.miss?'verpassbar':'unkritisch','watch & learn'].join(' '),
      body:()=>(alts.length>1?'<ol class="r2b9-alts">'+alts.map((a,k)=>`<li><span class="r2b9-alt-n">${k===0?'Ort':'oder'}</span><span>${cdEsc(deT(a))}</span></li>`).join('')+'</ol>'
          :'')/* ein einziger Lernort steht aufgeklappt schon vollständig als Kurzsatz im Kopf */
        +cdFacts([['Status',w.miss?'verpassbar':'unkritisch'],['Kosten','Per Watch & Learn gelernte Skills kosten kein Artefakt.']])
        +(w.miss?cdNote('Kann verpasst werden, Details im Text.',{kind:'miss'}):'')
        +(tgt?'<p class="r2b9-go">'+cdGoLink('skills',tgt,'Zur Fähigkeit im Baum von '+ch)+'</p>':'')
    });
  };
  return `<p class="r2b9-intro">${cdIcon('info')}<span>Fähigkeiten, die du dir bei NPCs und Bossen abschaust: kostet kein Artefakt. Sortiert nach dem ersten Kapitel, das der Lernort nennt.</span></p>`
    +'<div class="r2b9-tl">'+groups.map(g=>`<section class="sk-grid r2b9-wlg">
      <div class="r2b9-wlg-t" aria-hidden="true"><span class="r2b9-wlg-k">${g.kap<99?'Kap.':'ohne'}</span><span class="r2b9-wlg-n">${g.kap<99?g.kap:'Kap.'}</span></div><h3 class="r2b9-sr" data-toc>${g.kap<99?'Kapitel '+g.kap:'Ohne Kapitelangabe'}</h3>
      <div class="cd-folds">${g.items.map(card).join('')}</div></section>`).join('')+'</div>';
}
// Freischalt-Leitfaden: Fähigkeiten nach Freischaltweg (Stichwort in Voraussetzung/Kosten), je Charakter
const R2B9_UL=[
  {k:'start',t:'Von Anfang an',g:'◆',tone:'ok',lead:'Voraussetzung „Default“: ohne Vorbedingung im Skill-Menü.',test:s=>/^Default/.test(s.prereq)},
  {k:'open',t:'Freischaltweg offen',g:'?',tone:'slate',lead:'Für diesen Charakter nicht erfasst oder nicht belegt.',test:s=>/nicht erfasst|nicht (gesondert )?belegt/.test(s.prereq)},
  {k:'abyss',t:'Abyss-Rätsel & Elemente',g:'✧',tone:'violet',lead:'Voraussetzung ist ein Element oder ein Rätsel im Abyss.',test:s=>/^(Element |Puzzle)/.test(s.prereq)},
  {k:'auto',t:'Automatisch freigeschaltet',g:'↻',tone:'ice',lead:'Laut Voraussetzung oder Kosten ohne eigenen Kauf.',test:s=>/automatisch/i.test(s.cost)||/automatisch freigeschaltet/i.test(s.prereq)},
  {k:'wl',t:'Auch per Watch & Learn',g:'◉',tone:'ice',lead:'Per Watch & Learn gelernte Skills kosten kein Artefakt.',test:s=>/Watch & Learn/.test(s.prereq)},
  {k:'story',t:'Story, Quests & Forschung',g:'❖',tone:'gold',lead:'Voraussetzung nennt ein Kapitel, eine Quest oder eine Forschung.',test:s=>/Kap\.|Kapitel|Quest|Prolog|Forschung|Mission/.test(s.prereq)},
  {k:'art',t:'Direkt mit Abyss-Artefakt',g:'◈',tone:'gold',lead:'Voraussetzung ist das Artefakt selbst.',test:s=>/^(Abyss Artifact|\d+ AA)/.test(s.prereq)},
  {k:'lv',t:'Aufbauend auf Skill-Stufen',g:'⇡',tone:'amber',lead:'Voraussetzung ist die Stufe einer anderen Fähigkeit.',test:s=>/Lv\s?\d|Lv\b/.test(s.prereq)},
  {k:'other',t:'Sonderfälle',g:'…',tone:'slate',lead:'Eigene Bedingungen, siehe Voraussetzung.',test:()=>true}
];
let _r2b9UlCh='Kliff';
function _r2b9Unlock(){
  const sets=Object.keys(R2B9_CH).map(ch=>{
    const all=[];_r2b9Lists(ch).forEach(({b,list})=>list.forEach(s=>all.push({s,b})));
    const cats=R2B9_UL.map(c=>({c,items:[]}));
    all.forEach(x=>{cats.find(k=>k.c.test(x.s)).items.push(x);});
    const off=ch!==_r2b9UlCh;
    return `<div class="r2b9-ulset" data-ch="${ch}"${off?' hidden':''}><div class="cd-folds">`+cats.filter(k=>k.items.length).map(({c,items})=>{
      const missN=items.filter(x=>_r2b9Miss(x.s,ch)).length;
      const stack=items.map(x=>skillImg(x.s.name,ch)).filter(Boolean).slice(0,5).map(src=>`<img src="${cdEsc(src)}" alt="" loading="lazy" decoding="async" width="26" height="26">`).join('');
      return cdFold({
        title:c.t,lead:c.lead,icon:c.g,tone:c.tone,cls:'r2b9-ulg',attrs:{'data-cat':c.k},
        chips:[{v:items.length,t:'Fähigkeiten',c:c.tone==='slate'?'':c.tone},missN?{v:missN,t:'verpassbar',c:'red',i:'miss'}:''],
        aside:stack?'<span class="r2b9-stack" aria-hidden="true">'+stack+'</span>':'',
        body:'<div class="r2b9-uls">'+items.map(({s,b})=>{
          const id=_r2b9Id(ch,s.name),miss=_r2b9Miss(s,ch),tree=b.tree||ch;
          return `<div class="r2b9-ul" style="--br:${b.acc}"${off?' data-filtered="1"':''} data-s="${cdEsc([s.name,ch,tree,s.prereq,s.cost].join(' ').toLowerCase())}">
            <span class="r2b9-ul-dot" title="${cdEsc(deT(b.tree?b.en:ch))}"></span>
            <span class="r2b9-ul-h"><a class="r2b9-ul-n" href="${cdGoHref('skills',id)}" data-go="skills" data-goq="${cdEsc(id)}">${cdEsc(deN(s.name))}</a>${b.tree?'<span class="r2b9-ul-tree">'+cdEsc(deT(b.t))+'</span>':''}${miss?'<span class="r2b9-flag r2b9-flag--miss">'+cdIcon('miss')+'verpassbar</span>':''}</span>
            <span class="r2b9-ul-p">${cdEsc(deT(s.prereq))}</span>${_r2b9Cost(s.cost)}</div>`;}).join('')+'</div>'
      });
    }).join('')+'</div></div>';
  }).join('');
  const pills=cdPills(Object.keys(R2B9_CH).map(ch=>({v:ch,t:ch,n:_r2b9Lists(ch).reduce((a,x)=>a+x.list.length,0),on:ch===_r2b9UlCh})),{name:'r2b9-ulc',label:'Charakter',cls:'r2b9-ulpills'});
  return `<p class="r2b9-intro">${cdIcon('key')}<span>Wie du jede Fähigkeit freischaltest, sortiert nach Weg. Ein Klick auf den Namen springt zur Fähigkeit im Baum.</span></p>`+pills+sets;
}
function _r2b9UlFilter(ch){
  _r2b9UlCh=ch;
  const pane=document.getElementById('skp-unlock');if(!pane)return;
  pane.querySelectorAll('.r2b9-ulset').forEach(set=>{
    const on=set.dataset.ch===ch;set.hidden=!on;
    set.querySelectorAll('.r2b9-ul').forEach(r=>{if(on){delete r.dataset.filtered;r.classList.remove('hide');}else r.dataset.filtered='1';});
  });
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(pane);
}
document.addEventListener('cd-pills',e=>{if(e.detail&&e.detail.name==='r2b9-ulc')_r2b9UlFilter(e.detail.value);});
// Fehlende/kaputte Skill-Icons: Glyphe statt leerer Kachel
document.addEventListener('error',e=>{
  const t=e.target;if(!t||t.tagName!=='IMG'||!t.closest)return;
  const ico=t.closest('#sec-skills .cd-fold-ico');
  if(ico){const tt=ico.parentElement&&ico.parentElement.querySelector('.sk-n,.cd-fold-t');ico.innerHTML='<i class="cd-g" aria-hidden="true">'+cdEsc(deT(tt?_r2b9Mono(tt.textContent):'✦'))+'</i>';return;}
  if(t.closest('#sec-skills .r2b9-stack')){
    if(t.dataset.mono){const m=document.createElement('span');m.className='r2b9-mono';m.textContent=t.dataset.mono;t.replaceWith(m);}else t.remove();
  }
},true);
// Erstaufbau: nur der sichtbare Reiter sofort, die übrigen im Leerlauf direkt danach (spätestens beim Reiterwechsel,
// bei einer Suche oder einem Sprung). data-s aller Einträge ist damit nach dem ersten Bild vollständig.
const R2B9_PANES={kliff:()=>_r2b9Kliff(),damiane:()=>_r2b9Other('Damiane'),oongka:()=>_r2b9Other('Oongka'),watch:()=>_r2b9Watch(),unlock:()=>_r2b9Unlock()};
function _r2b9Pane(k){
  const el=document.getElementById('skp-'+k);if(!el||el.dataset.r2b9||!R2B9_PANES[k])return false;
  el.dataset.r2b9='1';el.innerHTML=R2B9_PANES[k]();return true;
}
function _r2b9RenderRest(){
  let n=0;Object.keys(R2B9_PANES).forEach(k=>{if(_r2b9Pane(k))n++;});
  if(n&&typeof _reapplyActiveSearch==='function'){const si=document.getElementById('si');if(si&&si.value.trim())_reapplyActiveSearch(document.getElementById('sec-skills'));}
}
function renderSkills(){
  _r2b9Picks();
  const act=document.querySelector('#sec-skills>.pane.active'),k=act?act.id.slice(4):'kliff';
  _r2b9Pane(R2B9_PANES[k]?k:'kliff');
  const sec=document.getElementById('sec-skills');
  // eilige Fälle (Suche, globale Suche über alle Seiten, Sprung): sofort alles
  const si=document.getElementById('si');
  if((si&&si.value.trim())||!sec)_r2b9RenderRest();
  else (window.requestIdleCallback||function(f){return setTimeout(f,60);})(_r2b9RenderRest,{timeout:400});
}

// ===== STATS =====
function updateStats(){
  const bossDone=loadBossDone().length;
  const bossTotal=BOSSES.length;
  const teDone=loadTE().filter(id=>TE_REQUIRED_IDS.has(id)).length;
  const teTotal=TE_REQUIRED_IDS.size;
  const gmDone=loadGM().length;
  const gmTotal=GREYMANE_COMMISSIONS.length;
  const sancDone=loadTE().filter(id=>SANCTUM_IDS.includes(id)).length;
  const sancTotal=SANCTUM_IDS.length;
  const sqTotal=(typeof SIDE_QUESTS!=='undefined')?SIDE_QUESTS.length:0;
  const sqDone=(typeof loadSQ==='function'&&typeof SIDE_QUESTS!=='undefined')?SIDE_QUESTS.filter(q=>loadSQ().includes(q.q)).length:0;
  const set=(valId,subId,barId,done,total)=>{
    const el=document.getElementById(valId);
    const sb=document.getElementById(subId);
    const br=document.getElementById(barId);
    if(el)el.textContent=done;
    if(sb)sb.textContent='von '+total;
    if(br)br.style.width=Math.round(done/total*100)+'%';
  };
  set('ss-bosses','ss-bosses-sub','ss-bosses-bar',bossDone,bossTotal);
  set('ss-te','ss-te-sub','ss-te-bar',teDone,teTotal);
  set('ss-gm','ss-gm-sub','ss-gm-bar',gmDone,gmTotal);
  set('ss-sanc','ss-sanc-sub','ss-sanc-bar',sancDone,sancTotal);
  const expEl=document.getElementById('export-stats-strip');
  if(expEl){
    expEl.innerHTML=[
      {label:'Bosse',done:bossDone,total:bossTotal},
      {label:'True Ending',done:teDone,total:teTotal},
      {label:'Greymane',done:gmDone,total:gmTotal},
      {label:'Sanctums',done:sancDone,total:sancTotal},
      {label:'Waffen',done:loadWepDone().length,total:WEAPONS.length},
      {label:'Verpassbares',done:loadMissDone().length,total:MISSABLE_ITEMS.length},
      {label:'Side-Quests',done:sqDone,total:sqTotal}
    ].map(x=>`<div class="stat-block"><div class="stat-label">${x.label}</div><div class="stat-val">${x.done}</div><div class="stat-sub">von ${x.total}</div><div class="stat-mini-bar"><div class="stat-mini-fill" style="width:${Math.round(x.done/x.total*100)}%"></div></div></div>`).join('');
  }
}

// ===== MISSABLES DATA =====
function loadMissDone(){return lsJson('cd_ms',[]);}
function saveMissDone(a){lsSet('cd_ms',JSON.stringify(a));}
function toggleMissable(id){
  let d=loadMissDone();
  d=d.includes(id)?d.filter(x=>x!==id):[...d,id];
  saveMissDone(d);renderMissableChecklist();renderOverview();
  if(typeof updateStats==='function')updateStats();
}

// ===== GREYMANE =====
// Nur existierende Commission-IDs (gm1…gm27) zaehlen: veraltete oder doppelte Eintraege in cd_gm (aus frueheren Staenden/Imports)
// wuerden Zaehler, Prozentbalken und Achievements ueber 27/27 treiben. Der gespeicherte Wert wird beim naechsten Haken bereinigt (saveGM).
function loadGM(){
  const raw=lsJson('cd_gm',[]);
  if(!Array.isArray(raw))return [];
  const ids=new Set(GREYMANE_COMMISSIONS.map(c=>c.id));
  return [...new Set(raw)].filter(id=>ids.has(id));
}
function saveGM(a){lsSet('cd_gm',JSON.stringify(a));updateStats();}
function toggleGM(id){
  let d=loadGM();
  d=d.includes(id)?d.filter(x=>x!==id):[...d,id];
  saveGM(d);renderGreymane();
  if(typeof checkAchievements==='function')checkAchievements();
  if(typeof renderAchievements==='function')renderAchievements();
}

// ===== WEAPON CHECKLIST (Speicher) =====
function loadWepDone(){return lsJson('cd_wep',[]);}
function saveWepDone(a){lsSet('cd_wep',JSON.stringify(a));updateStats();}
function toggleWep(name){
  let d=loadWepDone();
  d=d.includes(name)?d.filter(x=>x!==name):[...d,name];
  saveWepDone(d);renderWeaponChecklist();
}

/* ==== R2-B6 Checklisten (Redesign 2, Bauer B6) ====
   Jede Kategorie ist eine schlanke Faltkarte (cdFold) mit Szene rechts und Fortschrittsring um das Icon; aufgeklappt
   stehen echte Häkchen (cdCheck) mit Sprung-Pfeil zur passenden Seite (cdGo, Rückfall: globale Suche).
   Zustand bleibt in den bisherigen Schlüsseln cd_bosses, cd_gm, cd_te (Sanctums), cd_wep, cd_ms und läuft über die
   bisherigen toggle-Funktionen (Zähler, Sync-Code, Erfolge, Bosskarten). Die Übersicht "noch offen" und die
   Detaillisten haben eigene Checkboxen (ID b6|<Ansicht>|<Speicher>|<Eintrag>); _r2b6Sync() zieht nach jeder
   Änderung alle Häkchen, Ringe und Zähler nach. Die Renderer-Namen aus SEC_RENDERERS bleiben, sie bauen beim
   ersten Aufruf die Seite und gleichen danach nur ab. */
var _r2b6={built:false,wired:false,model:null,pend:false,hv:null};
const R2B6_BOSS_GROUPS=[
  {t:'Hernand',s:'Kapitel 1 bis 4',region:'Hernand',f:b=>b.chapter&&b.chapter<=4},
  {t:"Pailune & Crow's Nest",s:'Kapitel 5 bis 7',region:'Pailune',f:b=>b.chapter&&b.chapter>=5&&b.chapter<=7},
  {t:'Demeniss & Delesyia',s:'Kapitel 8 bis 9',region:'Demeniss',f:b=>b.chapter&&b.chapter>=8&&b.chapter<=9},
  {t:'The Abyss & Endgame',s:'Kapitel 10 bis 12',region:'The Abyss',f:b=>b.chapter&&b.chapter>=10},
  {t:'Side-Bosse & Fraktionen',s:'ohne Kapitelbindung',tone:'gold',f:b=>!b.chapter}
];
const R2B6_SANC_GROUPS=[
  {t:'Elowen (Weisheit)',s:'Sanctums in Hernand',witch:'Hexe Elowen',ids:['te8','te5','te6','te7']},
  {t:'Bari (Güte)',s:'Sanctums in Pailune / Hernand',witch:'Hexe Bari',ids:['te9','te11','te10','te13']},
  {t:'Lyselia (Demut)',s:'Sanctums in Delesyia',witch:'Hexe Lyselia',ids:['te17','te29','te30','te31']},
  {t:'Areciel (Stärke)',s:'Sanctums in Demeniss / am Red River',witch:'Hexe Areciel',ids:['te12','te14','te15']},
  {t:'Story Kap. 9 (Veiled Witch)',s:'Demeniss',go:['chapters','ch-9','Zu Kapitel 9'],ids:['te16']}
];
/* Sprungziele der Verpassbaren, die nicht schon per Namen in WEAPONS/ARMOR stehen (nur Navigation, keine Spielfakten) */
const R2B6_MS_GO={ms2:['weapons','Tauria Curved Sword'],ms4:['weapons','Hollow Visage'],ms6:['witches','Hexe Elowen'],
  ms7:['quests','Strength Held in the Fingertips'],ms8:['quests','Words Left by the Riverside'],ms9:['witches','Hexe Lyselia'],
  ms10:['mounts','Snowwhite Deer'],ms11:['mounts','Icicle Edge Alpine Ibex'],ms12:['mounts','Rock Tusk Warthog'],
  ms13:['checklists','clp-greymane','Zu den Greymane Commissions'],ms14:['quests','qp-te','Zur True-Ending-Checkliste'],ms15:['bosses','Corrupted Caliburn']};
const R2B6_GO_LBL={bosses:'Zum Boss',weapons:'Zur Waffe',armor:'Zur Rüstung',witches:'Zur Hexe',quests:'Zur Quest',mounts:'Zum Reittier',
  npcs:'Zur Person',camp:'Zum Camp',chapters:'Zum Kapitel',checklists:'Zur Liste'};
const R2B6_MS_TAG={'Waffe':'waffe','Rüstung':'ruestung','Quest':'quest','Mount':'mount','True Ending':'true'};
const R2B6_OPEN_KEY='cd_r2_b6_open';

/* Gedankenstriche aus Datentexten nur in der Anzeige ersetzen (Titel/Zeitpunkt: Doppelpunkt, Fließtext: Komma) */
function _r2b6D(s,prose){return String(s==null?'':s).replace(/\s+—\s+/g,prose?', ':': ');}
function _r2b6Go1(sec,q,name,label){return {sec:sec,q:q,label:label||((R2B6_GO_LBL[sec]||'Hinspringen')+': '+(name||q))};}
/* cdCheck plus: attrs (am Zeilenkopf), thumb (Bild vor dem Text), more ({label, html}: Aufklapper unter der Zeile) */
function _r2b6Ck(o){
  let h=cdCheck(o);
  if(o.attrs){const a=Object.keys(o.attrs).filter(k=>o.attrs[k]!=null&&o.attrs[k]!=='').map(k=>k+'="'+cdEsc(o.attrs[k])+'"').join(' ');if(a)h=h.replace(/^<div /,'<div '+a+' ');}
  if(o.thumb)h=h.replace('<span class="cd-check-txt">',o.thumb+'<span class="cd-check-txt">');
  if(o.more){
    const pv=o.more.pv?'<span class="r2b6-more-pv">'+cdEsc(deT(o.more.pv))+'</span>':'';
    const m='<details class="item-more r2b6-more"><summary><span class="r2b6-more-l">'+cdEsc(deT(o.more.label))+'</span>'+pv+'</summary><div class="r2b6-more-b">'+o.more.html+'</div></details>';
    h=/<\/div>$/.test(h)?h.replace(/<\/div>$/,m+'</div>'):h+m;
  }
  return h;
}
function _r2b6Sets(){
  return {bo:new Set(loadBossDone()),gm:new Set(loadGM()),te:new Set(loadTE()),wp:new Set(loadWepDone()),ms:new Set(loadMissDone())};
}
/* Kategorien → Gruppen → Eintrags-IDs (Zähler und Ringe rechnen daraus, nicht aus dem DOM: Waffen-Gruppen sind lazy) */
function _r2b6Model(){
  if(_r2b6.model)return _r2b6.model;
  const wt=[...new Set(WEAPONS.map(w=>w.type))],mc=[...new Set(MISSABLE_ITEMS.map(m=>m.cat))];
  const sd=SANCTUM_DATA.map(s=>s.id),inG=new Set(R2B6_SANC_GROUPS.flatMap(g=>g.ids)),rest=sd.filter(id=>!inG.has(id));
  const sg=R2B6_SANC_GROUPS.map(g=>g.ids.filter(id=>sd.includes(id)));
  if(rest.length)sg.push(rest);
  return _r2b6.model={
    bosses:{store:'bo',fid:'clp-bosses',groups:R2B6_BOSS_GROUPS.map(g=>BOSSES.filter(g.f).map(b=>b.name))},
    greymane:{store:'gm',fid:'clp-greymane',groups:[GREYMANE_COMMISSIONS.map(c=>c.id)]},
    sanctums:{store:'te',fid:'clp-sanctums',groups:sg,rest:rest},
    waffen:{store:'wp',fid:'clp-waffen',types:wt,groups:wt.map(t=>WEAPONS.filter(w=>w.type===t).map(w=>w.name))},
    missables:{store:'ms',fid:'clp-missables',cats:mc,groups:mc.map(c=>MISSABLE_ITEMS.filter(m=>m.cat===c).map(m=>m.id))}
  };
}
function _r2b6Cnt(d,t,word){
  const p=t?Math.round(d/t*100):0;
  return '<span class="r2b6-cnt-n"><b>'+d+'</b>/'+t+'</span><span class="r2b6-cnt-st">'+(t&&d>=t?'Komplett':(word||p+' %'))+'</span>';
}
function _r2b6Gh(t,s,key,done,total,tag){
  return '<div class="cl-group-hd r2b6-gh">'+(tag||'')+'<span class="r2b6-gh-tx"><span class="cl-group-title">'+cdEsc(deT(t))+'</span>'
    +(s?'<span class="r2b6-gh-s">'+cdEsc(deT(s))+'</span>':'')+'</span><span class="r2b6-gp" data-r2b6-g="'+key+'" data-v="'+done+'/'+total+'">'+cdProg(done,total)+'</span></div>';
}

/* ---- Zeilen je Kategorie ---- */
function _r2b6BossRow(b,S){
  const reg=(typeof normReg==='function'&&normReg(b.region))||String(b.region||'').split(' - ')[0];
  const col=cdTone({region:reg}),drop=b.drop_weapon&&b.drop_weapon!=='–'?b.drop_weapon:'',weak=b.weakness&&b.weakness!=='–'?b.weakness:'';
  const meta=(b.chapter?'Kap. '+b.chapter:'Side')+', '+reg;
  return _r2b6Ck({key:'',id:'b6|c|bo|'+b.name,checked:S.bo.has(b.name),title:b.name,
    sub:{h:(col?'<i class="r2b6-dot" style="--c:'+cdEsc(col)+'"></i>':'')+'<span>'+cdEsc(deT(meta))+'</span>'+(drop?'<span class="r2b6-drop">Drop: '+cdEsc(deT(_r2b6D(drop)))+'</span>':'')},
    cls:'r2b6-row'+(weak?' r2b6-rich':''),go:_r2b6Go1('bosses',b.name),
    s:[b.name,meta,b.region,drop?'Drop: '+drop:'',weak?'Schwäche: '+weak:''].join(' '),
    attrs:weak?{'data-go-id':'cl-bo-'+cdSlug(b.name),'data-item-visible':[b.name,meta,drop].join(' '),'data-item-hidden':weak}:{'data-go-id':'cl-bo-'+cdSlug(b.name)},
    more:weak?{label:'Schwäche',pv:_r2b6D(weak,1),html:'<p>'+cdEsc(deT(_r2b6D(weak,1)))+'</p>'}:null});
}
function _r2b6GmRow(c,S,npc){
  const who=String(c.name).replace(/'s Request$/,'');
  const go=npc.has(who)?_r2b6Go1('npcs',who):_r2b6Go1('camp','Greymane Commissions','','Zum Graumähnen-Camp');
  /* lange Aufträge: eingeklappt 2 Zeilen, voller Text im Aufklapper (ersetzt dann die gekürzte Zeile) */
  const note=_r2b6D(c.note,1),long=note.length>150;
  return _r2b6Ck({key:'',id:'b6|c|gm|'+c.id,checked:S.gm.has(c.id),
    title:{h:'<span class="r2b6-n">'+cdEsc(deT(String(c.n).padStart(2,'0')))+'</span>'+cdEsc(deN(c.name))},sub:note,
    cls:'r2b6-row r2b6-gm'+(long?' r2b6-rich':''),go:go,s:[c.name,c.note,c.reward,c.region].join(' '),
    attrs:long?{'data-go-id':'cl-'+c.id,'data-item-visible':c.name,'data-item-hidden':c.note}:{'data-go-id':'cl-'+c.id},
    more:long?{label:'Ganzer Auftrag',html:'<p>'+cdEsc(deT(note))+'</p>'}:null});
}
function _r2b6SancRow(s,g,S){
  const gd=(typeof SANCTUM_GUIDE!=='undefined'&&SANCTUM_GUIDE.find(x=>x.name===s.name))||null;
  const boss=gd&&gd.boss&&gd.boss!=='–'?gd.boss:'',facts=[],hid=[];
  if(gd){
    facts.push(['Voraussetzung',_r2b6D(gd.req,1)],['Belohnung',_r2b6D(gd.reward,1)]);
    if(boss)facts.push(['Boss',{h:cdGoLink('bosses',boss,boss)}]);
    facts.push(['Tipp',_r2b6D(gd.tip,1)]);
    if(gd.region&&gd.region!==s.region)facts.push(['Lage laut Sanctum-Info',_r2b6D(gd.region,1)]);
    hid.push(gd.req,gd.reward,gd.tip,gd.region);
  }
  if(s.note){facts.push(['Notiz',_r2b6D(s.note,1)]);hid.push(s.note);}
  const go=g&&g.witch?_r2b6Go1('witches',g.witch):g&&g.go?_r2b6Go1(g.go[0],g.go[1],'',g.go[2]):null;
  return _r2b6Ck({key:'',id:'b6|c|te|'+s.id,checked:S.te.has(s.id),title:s.name,
    sub:{h:'<span>'+cdEsc(deT(_r2b6D(s.region)))+'</span>'+(boss?'<span class="r2b6-boss">Boss: '+cdEsc(deT(boss))+'</span>':'')},
    cls:'r2b6-row'+(facts.length?' r2b6-rich':''),go:go,s:[s.name,s.region,g?g.t:'',boss].concat(hid).join(' '),
    attrs:{'data-go-id':'cl-'+s.id,'data-item-visible':[s.name,s.region,boss].join(' '),'data-item-hidden':hid.join(' ')},
    more:facts.length?{label:gd?'Belohnung & Tipp':'Notiz',pv:gd?_r2b6D(gd.reward,1):_r2b6D(s.note,1),html:cdFacts(facts,{wide:true})}:null});
}
function _r2b6WepRow(w,S){
  const img=typeof WEAPON_IMGS!=='undefined'&&WEAPON_IMGS[w.name];
  const src=w.source&&String(w.source).trim()?_r2b6D(w.source,1):'';
  return _r2b6Ck({key:'',id:'b6|c|wp|'+w.name,checked:S.wp.has(w.name),title:w.name,
    sub:src?{h:'<span title="'+cdEsc(src)+'">'+cdEsc(src)+'</span>'}:'',cls:'r2b6-row r2b6-wp',go:_r2b6Go1('weapons',w.name),
    s:[w.name,w.type,w.source||''].join(' '),
    thumb:img?'<img class="r2b6-thumb" src="'+cdEsc(img)+'" alt="" width="34" height="34" loading="lazy" decoding="async" onerror="if(window._fexFb&&_fexFb(this))return;this.remove()">'
      :'<span class="r2b6-thumb r2b6-thumb--none" aria-hidden="true"><i class="cd-g">⚔</i></span>'});
}
function _r2b6MsGo(m){
  const g=R2B6_MS_GO[m.id];if(g)return _r2b6Go1(g[0],g[1],'',g[2]);
  if(WEAPONS.some(w=>w.name===m.name))return _r2b6Go1('weapons',m.name);
  if(typeof ARMOR!=='undefined'&&ARMOR.some(a=>a.name===m.name))return _r2b6Go1('armor',m.name);
  return null;
}
function _r2b6MsTag(cat){return '<span class="r2b6-tag r2b6-tag--'+(R2B6_MS_TAG[cat]||'quest')+'">'+cdEsc(deT(cat))+'</span>';}
/* view 'c' = Detailliste (mit Tipp, durchsuchbar), 'p' = Übersicht "noch offen" (kompakt, ohne data-s: zählt nicht doppelt) */
function _r2b6MsRow(m,S,view){
  const p=view==='p';
  return _r2b6Ck({key:'',id:'b6|'+view+'|ms|'+m.id,checked:S.ms.has(m.id),title:_r2b6D(m.name),
    sub:p?{h:_r2b6MsTag(m.cat)+'<span>'+cdEsc(deT(_r2b6D(m.when)))+'</span>'}:_r2b6D(m.when),
    cls:'r2b6-row'+(p?' r2b6-pr':(m.tip?' r2b6-rich':'')),go:_r2b6MsGo(m),
    s:p?null:[m.name,m.cat,m.when,m.tip||''].join(' '),
    attrs:p?null:{'data-go-id':'cl-'+m.id,'data-item-visible':m.name+' '+m.when,'data-item-hidden':m.tip||''},
    more:!p&&m.tip?{label:'Tipp',pv:_r2b6D(m.tip,1),html:'<p>'+cdEsc(deT(_r2b6D(m.tip,1)))+'</p>'}:null});
}

/* ---- Kategorie-Faltkarte: Icon im Fortschrittsring, Szene rechts, Zähler im Kopf ---- */
/* lazy: body als Funktion + full (Volltext). Geschlossen trägt die Kategorie full als data-s, offen gebaut nicht. */
function _r2b6Cat(o){
  const lazy=typeof o.body==='function'&&!o.open&&o.full!=null;
  return cdFold({id:o.id,title:o.t,lead:o.lead,icon:o.glyph,chips:o.chips,tone:o.tone,open:!!o.open,h:3,
    scene:{keys:o.scene?[o.scene]:[],tone:o.tone,glyph:o.glyph},
    aside:'<span class="r2b6-cnt" data-r2b6-cnt="'+o.key+'"></span>',
    body:o.body,s:lazy?o.full:o.s,cls:'r2b6-cat r2b6-cat--'+o.key,attrs:lazy?{'data-r2b6-cat':o.key,'data-r2b6-lazy':'1'}:{'data-r2b6-cat':o.key}});
}
function _r2b6OpenGet(){try{const v=JSON.parse(localStorage.getItem(R2B6_OPEN_KEY));return Array.isArray(v)?v:null;}catch(e){return null;}}
function _r2b6OpenSave(){
  const sec=document.getElementById('sec-checklists');if(!sec)return;
  const ids=[...sec.querySelectorAll('.r2b6-cat')].filter(d=>d.open&&!d.dataset.srchOpen).map(d=>d.id);
  try{localStorage.setItem(R2B6_OPEN_KEY,JSON.stringify(ids));}catch(e){}
}
function _r2b6Link(o){
  return '<a class="r2b6-link cd-spot cd-scened" href="#sec='+o.sec+'&amp;tab='+o.tab+'" data-go="'+o.sec+'" data-tab="'+o.tab+'" data-r2b6-link="'+o.key+'" data-s="'+cdEsc(o.s)+'" style="--cd-acc:'+o.tone+'">'
    +cdScene([o.scene],{tone:o.tone,glyph:o.glyph})
    +'<span class="r2b6-ring" aria-hidden="true"><i class="cd-g">'+cdEsc(deT(o.glyph))+'</i></span>'
    +'<span class="r2b6-link-m"><span class="r2b6-link-t">'+cdEsc(deT(o.t))+'</span><span class="r2b6-link-s">'+cdEsc(deT(o.sub))+'</span></span>'
    +'<span class="r2b6-cnt" data-r2b6-cnt="'+o.key+'"></span><span class="cd-fold-arr" aria-hidden="true">'+cdIcon('go')+'</span></a>';
}
function _r2b6TeSq(){
  const te=loadTE().filter(id=>TE_REQUIRED_IDS.has(id)).length;
  const sqT=(typeof SIDE_QUESTS!=='undefined')?SIDE_QUESTS.length:0;
  const sq=(typeof loadSQ==='function'&&sqT)?SIDE_QUESTS.filter(q=>loadSQ().includes(q.q)).length:0;
  return {te:te,teT:TE_REQUIRED_IDS.size,sq:sq,sqT:sqT};
}
function _r2b6HeroVals(S,M){
  const msOpen=M.missables.groups.flat().filter(id=>!S.ms.has(id)).length;
  const bo=M.bosses.groups.flat().filter(id=>S.bo.has(id)).length;
  const te=M.sanctums.groups.flat().filter(id=>S.te.has(id)).length;
  const gm=M.greymane.groups.flat().filter(id=>S.gm.has(id)).length;
  return [String(msOpen),String(bo),String(te),'+'+gm*3];
}

/* ---- Aufbau (einmal) ---- */
function _r2b6Build(){
  const root=document.getElementById('cl-root');if(!root)return false;
  const S=_r2b6Sets(),M=_r2b6Model(),st=_r2b6OpenGet();
  const isOpen=(id,def)=>st?st.includes(id):def;
  const msOpenN=MISSABLE_ITEMS.filter(m=>!S.ms.has(m.id)).length;
  /* Kopf */
  const hv=_r2b6HeroVals(S,M);_r2b6.hv=hv.slice();
  document.getElementById('cl-hero').innerHTML=cdHero({title:'Was noch offen ist',
    sub:'Hake ab, was du erledigt hast. Der Pfeil an jedem Eintrag bringt dich zur passenden Seite im Wiki.',
    scene:{keys:['cl-overview']},glyph:'☑',tone:'red',cls:'r2b6-hero',
    stats:[[hv[0],'Verpassbares offen'],[hv[1],'Bosse besiegt'],[hv[2],'Sanctums abgeschlossen'],[hv[3],'Inventarslots (Greymane)']]});
  /* Übersicht: noch offen */
  const pend='<div class="cd-checks r2b6-grid r2b6-pend" id="ov-miss-list">'+MISSABLE_ITEMS.map(m=>_r2b6MsRow(m,S,'p')).join('')+'</div>'
    +'<p class="r2b6-pend-empty">'+cdIcon('check')+' Alles Verpassbare erledigt oder abgehakt. Gut gespielt!</p>';
  /* Bosse, Greymane, Sanctums, Verpassbares: Inhalt erst beim ersten Öffnen (cdFold lazy). Bis dahin trägt die Kategorie
     den Volltext als data-s (Suche öffnet sie und filtert die Zeilen); danach tragen die Zeilen ihn selbst (Toggle-Handler). */
  const bossBody=()=>{const S=_r2b6Sets(),M=_r2b6Model(),firstOpen=M.bosses.groups.findIndex(ids=>ids.some(id=>!S.bo.has(id)));
    return '<div class="cd-folds r2b6-grps" id="boss-cl-list">'+R2B6_BOSS_GROUPS.map((g,i)=>{
      const list=BOSSES.filter(g.f);if(!list.length)return '';
      const d=list.filter(b=>S.bo.has(b.name)).length;
      return cdFold({title:g.t,lead:g.s,cls:'r2b6-grp',region:g.region,tone:g.tone,h:4,open:i===firstOpen,id:'cl-bo-g'+i,
        aside:'<span class="r2b6-gp" data-r2b6-g="bosses:'+i+'" data-v="'+d+'/'+list.length+'">'+cdProg(d,list.length)+'</span>',
        body:'<div class="cd-checks r2b6-grid">'+list.map(b=>_r2b6BossRow(b,S)).join('')+'</div>'});
    }).join('')+'</div>';};
  const npc=new Set(typeof NPCS!=='undefined'?Object.values(NPCS).flat().map(n=>n.name):[]);
  const gmBody=()=>{const S=_r2b6Sets();return '<div class="cd-checks r2b6-grid" id="gm-list">'+GREYMANE_COMMISSIONS.map(c=>_r2b6GmRow(c,S,npc)).join('')+'</div>';};
  /* Sanctums: je Hexe eine Gruppe (Belohnung, Boss und Tipp aus der früheren Sanctum-Info im Aufklapper) */
  const sancGroups=R2B6_SANC_GROUPS.concat(M.sanctums.rest.length?[{t:'Weitere',s:'',ids:M.sanctums.rest}]:[]);
  const sancBody=()=>{const S=_r2b6Sets();return '<div class="r2b6-sec" id="sanc-cl-list">'+sancGroups.map((g,i)=>{
    const list=g.ids.map(id=>SANCTUM_DATA.find(s=>s.id===id)).filter(Boolean);if(!list.length)return '';
    const d=list.filter(s=>S.te.has(s.id)).length;
    return _r2b6Gh(g.t,g.s,'sanctums:'+i,d,list.length)+'<div class="cl-group-body cd-checks r2b6-grid">'+list.map(s=>_r2b6SancRow(s,g,S)).join('')+'</div>';
  }).join('')+'</div>';};
  /* Waffen: Typen als innere Faltkarten, Zeilen erst beim Öffnen (data-s der Gruppe trägt bis dahin den Volltext) */
  const wepBody='<div class="cd-folds r2b6-grps" id="wep-cl-list">'+M.waffen.types.map((t,i)=>{
    const list=WEAPONS.filter(w=>w.type===t),d=list.filter(w=>S.wp.has(w.name)).length;
    return cdFold({title:t,cls:'r2b6-grp',h:4,tone:'var(--cd-fx-def)',id:'cl-wp-g'+i,
      aside:'<span class="r2b6-gp" data-r2b6-g="waffen:'+i+'" data-v="'+d+'/'+list.length+'">'+cdProg(d,list.length)+'</span>',
      s:list.map(w=>[w.name,w.type,w.source||''].join(' ')).join(' '),attrs:{'data-r2b6-lazy':'1'},
      body:()=>{const S2=_r2b6Sets();return '<div class="cd-checks r2b6-grid r2b6-grid--wp">'+list.map(w=>_r2b6WepRow(w,S2)).join('')+'</div>';}});
  }).join('')+'</div>';
  /* Verpassbares: alle mit Tipp, nach Art gruppiert */
  const msBody=()=>{const S=_r2b6Sets();return '<div class="r2b6-sec" id="ms-cl-list">'+M.missables.cats.map((c,i)=>{
    const list=MISSABLE_ITEMS.filter(m=>m.cat===c),d=list.filter(m=>S.ms.has(m.id)).length;
    return _r2b6Gh(c,'','missables:'+i,d,list.length,'<i class="r2b6-gh-dot r2b6-tag--'+(R2B6_MS_TAG[c]||'quest')+'"></i>')
      +'<div class="cl-group-body cd-checks r2b6-grid">'+list.map(m=>_r2b6MsRow(m,S,'c')).join('')+'</div>';
  }).join('')+'</div>';};
  const full={
    bosses:BOSSES.map(b=>[b.name,b.chapter?'Kap. '+b.chapter:'Side',b.region,b.drop_weapon,b.weakness].join(' ')).join(' '),
    greymane:GREYMANE_COMMISSIONS.map(c=>[c.name,c.note,c.reward,c.region].join(' ')).join(' '),
    sanctums:SANCTUM_DATA.map(s=>{const g=typeof SANCTUM_GUIDE!=='undefined'&&SANCTUM_GUIDE.find(x=>x.name===s.name);return [s.name,s.region,s.note].concat(g?[g.req,g.reward,g.boss,g.tip,g.region]:[]).join(' ');}).join(' ')+' '+R2B6_SANC_GROUPS.map(g=>g.t).join(' '),
    missables:MISSABLE_ITEMS.map(m=>[m.name,m.cat,m.when,m.tip||''].join(' ')).join(' ')
  };
  const nStory=BOSSES.filter(b=>b.chapter).length,nBossSanc=(typeof SANCTUM_GUIDE!=='undefined'?SANCTUM_GUIDE.filter(g=>g.boss&&g.boss!=='–').length:0);
  const msCats=M.missables.cats.map(c=>({v:MISSABLE_ITEMS.filter(m=>m.cat===c).length,t:c}));
  document.getElementById('cl-stack').innerHTML=[
    _r2b6Cat({key:'pend',id:'clp-overview',t:'Nicht verpassen',lead:'Verpassbares, das du noch nicht abgehakt hast. Erledigtes verschwindet aus dieser Liste.',
      glyph:'⚠',tone:'red',open:isOpen('clp-overview',msOpenN>0),body:pend,s:''}),
    _r2b6Cat({key:'bosses',id:'clp-bosses',t:'Bosse',lead:'Abgehakte Bosse gelten auch auf der Seite Bosse als besiegt. Sortiert nach Kapitelabschnitten.',
      glyph:'☠',tone:'gold',scene:'cl-bosses',chips:[{v:nStory,t:'Story'},{v:BOSSES.length-nStory,t:'Side & Fraktion'}],open:isOpen('clp-bosses',false),body:bossBody,full:full.bosses}),
    _r2b6Cat({key:'greymane',id:'clp-greymane',t:'Greymane Commissions',lead:'Jede Commission gibt +3 Inventarslots, alle '+GREYMANE_COMMISSIONS.length+' zusammen +'+GREYMANE_COMMISSIONS.length*3+'. Für das versteckte Ende nicht erforderlich.',
      glyph:'⛫',tone:'var(--cd-fx-spirit)',scene:'cl-greymane',chips:[{v:'+3',t:'Slots je Auftrag',c:'gold'},{t:'Greymane Camp',i:'pin'}],open:isOpen('clp-greymane',false),body:gmBody,full:full.greymane}),
    _r2b6Cat({key:'sanctums',id:'clp-sanctums',t:'Sanctums',lead:'Nach Hexe geordnet, mit Belohnung und Tipp aus der Sanctum-Info. Abhaken zählt auch in der True-Ending-Checkliste.',
      glyph:'☾',tone:'violet',scene:'cl-sanctum',chips:[{v:R2B6_SANC_GROUPS.filter(g=>g.witch).length,t:'Hexen'},{v:nBossSanc,t:'mit Boss',c:'red'}],open:isOpen('clp-sanctums',false),body:sancBody,full:full.sanctums}),
    _r2b6Cat({key:'waffen',id:'clp-waffen',t:'Waffen',lead:'Alle '+WEAPONS.length+' Waffen nach Typ. Der Pfeil öffnet die Waffe mit Quelle und Werten.',
      glyph:'⚔',tone:'var(--cd-fx-def)',scene:'cl-weapons',chips:[{v:M.waffen.types.length,t:'Waffentypen'}],open:isOpen('clp-waffen',false),body:wepBody}),
    _r2b6Cat({key:'missables',id:'clp-missables',t:'Verpassbares',lead:'Einmalige Items, zeitkritische Quests und Story-Weichen, jeweils mit Tipp. Hake sie ab, sobald sie erledigt sind.',
      glyph:'⧗',tone:'red',scene:'cl-missables',chips:msCats.slice(0,5),open:isOpen('clp-missables',false),body:msBody,full:full.missables})
  ].join('');
  /* Andere Seiten */
  document.getElementById('cl-else').innerHTML='<h3 class="sub-t r2b6-else-t">Weitere Checklisten</h3><div class="r2b6-links">'
    +_r2b6Link({key:'te',sec:'quests',tab:'te',scene:'q-true-ending',glyph:'✦',tone:'var(--cd-fx-res)',t:'True-Ending-Checkliste',
      sub:'Steht auf der Seite Quests (erster Reiter). Die Sanctums von hier zählen dort mit.',s:'true ending true-ending checkliste quests sanctums'})
    +_r2b6Link({key:'sq',sec:'quests',tab:'sq',scene:'q-side',glyph:'❖',tone:'var(--cd-fx-speed)',t:'Side-Quests',
      sub:'Abhaken direkt bei den Nebenquests auf der Seite Quests.',s:'side-quests side quests nebenquests quests'})+'</div>';
  /* Sichern */
  document.getElementById('cl-tail').innerHTML=_r2b6Cat({key:'xp',id:'clp-export',t:'Fortschritt sichern',lead:'Als JSON exportieren oder importieren. Gespeichert wird nur in diesem Browser.',
    glyph:'⇅',tone:'var(--slate)',open:isOpen('clp-export',false),s:'fortschritt sichern exportieren importieren export import json backup sicherung tastenkürzel shortcuts gesamt-fortschritt',
    body:cdNote('Dein Fortschritt wird nur in diesem Browser gespeichert: Cache/Website-Daten leeren löscht ihn unwiderruflich. Tipp: regelmäßig exportieren. Nur die True-Ending-Checkliste lässt sich zusätzlich per Sync-Code (Menü, „🔑 Sync“) auf andere Geräte übertragen.',{kind:'warn',title:'Nur in diesem Browser'})
      +'<p>Exportiere deinen kompletten Fortschritt (Bosse, True Ending, Graumähne, Waffen, Verpassbares, Kapitel, Favoriten, Notizen, Kommentare, eigene Builds) als JSON. Kann jederzeit wieder importiert werden.</p>'
      +'<div class="xp-row"><button type="button" class="xp-btn pri" onclick="exportProgress()">Fortschritt exportieren (JSON)</button><button type="button" class="xp-btn" onclick="document.getElementById(\'import-file\').click()">Fortschritt importieren</button><input type="file" id="import-file" accept=".json" style="display:none" onchange="importProgress(this)"></div>'
      +'<h4 class="r2b6-h4">Tastenkürzel</h4>'+cdFacts([[{h:cdKey('Ctrl')+cdKey('K')},'Suchfeld fokussieren'],[{h:cdKey('Esc')},'Suche leeren / Menü schließen'],['↑ Button','Zurück nach oben (ab 300 px Scroll)']])
      +'<h4 class="r2b6-h4">Gesamt-Fortschritt</h4><div class="stats-strip" id="export-stats-strip" style="margin-bottom:0"></div>'});
  _r2b6.built=true;
  _r2b6Wire();
  _r2b6Sync();
  if(typeof updateStats==='function')updateStats();
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(root);
  return true;
}

/* ---- Abgleich aller Ansichten (Häkchen, Ringe, Zähler, Kennzahlen) ---- */
function _r2b6Sync(){
  if(!_r2b6.built)return;
  const root=document.getElementById('cl-root');if(!root)return;
  const S=_r2b6Sets(),M=_r2b6Model();
  root.querySelectorAll('.cd-check-in[data-ck-id^="b6|"]').forEach(inp=>{
    const p=inp.getAttribute('data-ck-id').split('|'),st=S[p[2]],on=!!st&&st.has(p.slice(3).join('|'));
    if(inp.checked!==on)inp.checked=on;
  });
  const setCnt=(key,html)=>root.querySelectorAll('[data-r2b6-cnt="'+key+'"]').forEach(el=>{if(el._r2b6!==html){el._r2b6=html;el.innerHTML=html;}});
  /* Ring und Komplett-Zustand; wird eine Kategorie gerade komplett, leuchtet der Ring einmal grün auf (nur bei Bewegung, nicht beim Aufbau) */
  const live=_r2b6.synced;
  const pop=el=>{if(!live)return;el.classList.remove('r2b6-pop');void el.offsetWidth;el.classList.add('r2b6-pop');clearTimeout(el._r2b6p);el._r2b6p=setTimeout(()=>el.classList.remove('r2b6-pop'),900);};
  const setDone=(el,on)=>{if(el.classList.contains('r2b6-done')!==on){el.classList.toggle('r2b6-done',on);if(on)pop(el);}};
  const setRing=(el,d,t)=>{if(!el)return;el.style.setProperty('--r2b6-p',t?Math.round(d/t*100):0);setDone(el,t>0&&d>=t);};
  Object.keys(M).forEach(k=>{
    const c=M[k],st=S[c.store];let d=0,t=0;
    c.groups.forEach((ids,i)=>{
      const gd=ids.reduce((n,id)=>n+(st.has(id)?1:0),0),v=gd+'/'+ids.length;d+=gd;t+=ids.length;
      root.querySelectorAll('[data-r2b6-g="'+k+':'+i+'"]').forEach(el=>{if(el.dataset.v!==v){el.dataset.v=v;el.innerHTML=cdProg(gd,ids.length);}});
    });
    c.done=d;c.total=t;
    setRing(document.getElementById(c.fid),d,t);setCnt(k,_r2b6Cnt(d,t));
  });
  /* Übersicht "noch offen": abgehakte Zeilen verschwinden (CSS), außer gerade dort abgehakte (r2b6-keep, kurz sichtbar) */
  const ms=M.missables,open=ms.total-ms.done,pf=document.getElementById('clp-overview');
  if(pf)setDone(pf,open===0);
  setCnt('pend',open?'<span class="r2b6-cnt-n"><b>'+open+'</b></span><span class="r2b6-cnt-st">noch offen</span>':'<span class="r2b6-cnt-n"><b>0</b></span><span class="r2b6-cnt-st">Komplett</span>');
  const pl=document.getElementById('ov-miss-list');
  if(pl){let vis=0;pl.querySelectorAll('.cd-check').forEach(r=>{const i=r.querySelector('.cd-check-in');if(i&&(!i.checked||r.classList.contains('r2b6-keep')))vis++;});pl.classList.toggle('is-empty',!vis);}
  /* Kopf-Kennzahlen: nur bei echter Änderung schreiben (der Zähler der Einblendung bleibt sonst unberührt) */
  const hv=_r2b6HeroVals(S,M),dd=root.querySelectorAll('#cl-hero .cd-hero-stat dd');
  hv.forEach((v,i)=>{if(_r2b6.hv&&_r2b6.hv[i]!==v&&dd[i]){dd[i].textContent=v;dd[i].removeAttribute('aria-label');}});
  _r2b6.hv=hv;
  const hs=root.querySelector('#cl-hero .cd-hero-stat');if(hs){hs.classList.toggle('r2b6-hot',hv[0]!=='0');hs.classList.toggle('r2b6-calm',hv[0]==='0');}
  /* True Ending / Side-Quests (andere Seiten) */
  const x=_r2b6TeSq();
  [['te',x.te,x.teT],['sq',x.sq,x.sqT]].forEach(a=>{setRing(root.querySelector('[data-r2b6-link="'+a[0]+'"]'),a[1],a[2]);setCnt(a[0],_r2b6Cnt(a[1],a[2]));});
  _r2b6.synced=true;
}
function _r2b6SyncSoon(){
  if(_r2b6.pend)return;_r2b6.pend=true;
  Promise.resolve().then(()=>{_r2b6.pend=false;_r2b6Sync();});
}
/* Renderer aus SEC_RENDERERS: erster Aufruf (Sektion wird gerendert) baut, danach nur Abgleich.
   Aufrufe von außen vor dem ersten Besuch (z. B. toggleBossDone auf der Bosse-Seite) bauen nichts. */
function _r2b6Render(){
  if(!_r2b6.built){
    if(typeof _secRendered!=='undefined'&&!_secRendered.checklists)return;
    _r2b6Build();return;
  }
  _r2b6SyncSoon();
}

/* ---- Haken: über die bisherigen toggle-Funktionen speichern (Sync-Code, Erfolge, Bosskarten bleiben wie bisher) ---- */
function _r2b6Has(S,st,raw){return !!S[st]&&S[st].has(raw);}
function _r2b6OnCheck(e){
  const d=e.detail||{},id=String(d.id||'');if(id.indexOf('b6|')!==0)return;
  const p=id.split('|'),view=p[1],st=p[2],raw=p.slice(3).join('|'),on=!!d.checked;
  if(_r2b6Has(_r2b6Sets(),st,raw)!==on){
    if(st==='bo')toggleBossDone(raw);else if(st==='gm')toggleGM(raw);else if(st==='te')toggleTE(raw);
    else if(st==='wp')toggleWep(raw);else if(st==='ms')toggleMissable(raw);
  }
  /* in der Übersicht abgehakt: Zeile bleibt kurz stehen (Rückgängig per erneutem Klick), dann blendet sie aus */
  const row=e.target&&e.target.closest&&e.target.closest('.cd-check');
  if(view==='p'&&row){
    clearTimeout(row._r2b6t);row.classList.remove('r2b6-out');
    if(on){
      row.classList.add('r2b6-keep');
      const still=!document.documentElement.classList.contains('cd-motion');
      row._r2b6t=setTimeout(()=>{row.classList.add('r2b6-out');row._r2b6t=setTimeout(()=>{
        /* Tastaturfokus nicht verlieren: auf die nächste offene Zeile (sonst den Kartenkopf) setzen */
        if(row.contains(document.activeElement)){
          let n=row.nextElementSibling;while(n&&n.querySelector('.cd-check-in:checked'))n=n.nextElementSibling;
          const f=n?n.querySelector('.cd-check-in'):document.querySelector('#clp-overview>summary');if(f)try{f.focus({preventScroll:true});}catch(e){}
        }
        row.classList.remove('r2b6-keep','r2b6-out');_r2b6Sync();},still?0:320);},1500);
    }else row.classList.remove('r2b6-keep');
  }
  _r2b6Sync();
}
/* Sprung: Seite öffnen; steht der Eintrag dort nicht als Karte (z. B. Waffe auf einer anderen Listenseite),
   übernimmt die globale Suche, danach scrollt cdGo hin und lässt ihn aufleuchten */
function _r2b6Findable(sec,q){
  const root=document.getElementById('sec-'+sec);if(!root)return false;
  const f=s=>(typeof _fold==='function'?_fold(s):String(s).toLowerCase()).replace(/\s+/g,' ').trim(),n=f(q);
  if(document.getElementById(q)&&root.contains(document.getElementById(q)))return true;
  const T='.cd-fold-t,.fd-name,.col-name,.ct,.sk-n,.pet-card-name,.fac-qh,h3,h4,strong',c=root.querySelectorAll('[data-s]');
  for(let i=0;i<c.length;i++){
    const el=c[i];if(el.dataset.filtered==='1'||el.classList.contains('hide')||el.closest('.hide'))continue;
    const hd=el.querySelector(T);if(hd&&f(hd.textContent)===n)return true;
  }
  return false;
}
function _r2b6Go(sec,q,o){
  o=o||{};
  if(!q||sec==='checklists'||typeof cdGo!=='function')return typeof cdGo==='function'?cdGo(sec,q,Object.assign({noShow:sec==='checklists'},o)):Promise.resolve(null);
  const cur=document.querySelector('#main > .sec.active');
  if((!cur||cur.id!=='sec-'+sec)&&typeof showSec==='function')showSec(sec);
  if(o.tab&&typeof _applyTabParam==='function')_applyTabParam(sec,o.tab);
  if(!_r2b6Findable(sec,q)){
    const si=document.getElementById('si');
    if(si&&typeof _doSearchImpl==='function'){si.value=q;_doSearchImpl(q);}
  }
  return cdGo(sec,q,{noShow:true});
}
function _r2b6Wire(){
  const sec=document.getElementById('sec-checklists');if(!sec||_r2b6.wired)return;_r2b6.wired=true;
  sec.addEventListener('cd-check',_r2b6OnCheck);
  sec.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest&&e.target.closest('a[data-go][data-goq]');if(!a||!sec.contains(a))return;
    e.preventDefault();_r2b6Go(a.dataset.go,a.dataset.goq,{tab:a.dataset.tab});
  });
  /* nach dem Fundament (cdFoldFill) laufen: geöffnete Waffen-Gruppe trägt ab jetzt ihre Zeilen selbst (kein Doppeltreffer) */
  document.addEventListener('toggle',e=>{
    const d=e.target;if(!d||!d.classList||!sec.contains(d))return;
    if(d.open&&d.hasAttribute('data-r2b6-lazy')&&!d.hasAttribute('data-cd-lazy')){
      d.removeAttribute('data-r2b6-lazy');d.removeAttribute('data-s');delete d._sf;_r2b6Sync();
      /* Suche aktiv: Treffer, die nur im Aufklapper (Tipp, Schwäche, Belohnung) stehen, sichtbar machen */
      const si=document.getElementById('si'),q=si&&si.value.trim();
      if(q&&typeof _openItemDetailsForSearch==='function'){const n=[typeof _fold==='function'?_fold(q):q.toLowerCase()];
        d.querySelectorAll('[data-item-hidden]').forEach(el=>{if(!el.classList.contains('hide'))_openItemDetailsForSearch(el,n);});}
    }
    if(d.id==='clp-export'&&d.open&&typeof updateStats==='function')updateStats();
    if(d.classList.contains('r2b6-cat')&&!d.dataset.srchOpen)_r2b6OpenSave();
  },true);
}

// ===== Renderer (Namen stabil, SEC_RENDERERS) =====
function renderGreymane(){_r2b6Render();}
function renderBossChecklist(){_r2b6Render();}
function renderSanctumChecklist(){_r2b6Render();}
function renderWeaponChecklist(){_r2b6Render();}

// ===== MISSABLES CHECKLIST =====
function renderMissableChecklist(){_r2b6Render();}

// ===== OVERVIEW =====
function renderOverview(){_r2b6Render();}

// ===== CHECKLIST TABS =====
// Frühere Reiter sind jetzt Faltkarten derselben Seite: clTab (Erfolge, Deep-Link #sec=checklists&tab=…) öffnet die
// passende Karte und springt hin. Die Knöpfe #clt-* bleiben (verborgen) für _applyTabParam.
function clTab(id){
  const map={overview:'clp-overview',bosses:'clp-bosses',greymane:'clp-greymane',sanctums:'clp-sanctums',waffen:'clp-waffen',
    missables:'clp-missables','sanctum-guide':'clp-sanctums','export':'clp-export'};
  if(typeof ensureSecRendered==='function')ensureSecRendered('checklists');
  if(id==='export'&&typeof updateStats==='function')updateStats();
  const t=map[id];if(!t||typeof cdGo!=='function')return;
  cdGo('checklists',t,{noShow:true});
}

// ===== BUILDS =====
// ===== BUILD STAT SIMULATOR =====
let _simCurrent=null;
let _simSlots={A:null,B:null};
function _armorStats(effect){
  const o={atk:0,def:0,bonuses:[]};
  if(!effect)return o;
  effect.split(/[,;]/).forEach(p=>{
    const t=p.trim(); if(!t)return; let m;
    if(m=t.match(/^Atk\s*\+\s*(\d+)$/i))o.atk+=+m[1];
    else if(m=t.match(/^Def\s*\+\s*(\d+)$/i))o.def+=+m[1];
    else o.bonuses.push(t);
  });
  return o;
}
function _calcLoadout(){
  const w=WEAPONS.find(x=>x.name===document.getElementById('sim-weapon').value);
  let atkArmor=0,def=0;const bonuses=[],armorNames=[];
  document.querySelectorAll('#sim-armor-row select').forEach(s=>{
    if(!s.value)return;const a=ARMOR.find(x=>x.name===s.value);if(!a)return;
    armorNames.push(a.name);const st=_armorStats(a.effect);atkArmor+=st.atk;def+=st.def;st.bonuses.forEach(b=>bonuses.push(b));
  });
  const cores=[...document.getElementById('sim-cores').selectedOptions].map(o=>CORES.find(c=>c.name===o.value)).filter(Boolean);
  const wSlots=w&&w.slots!=null?w.slots:0;
  // Both = Waffe, Handschuhe oder Schuhe (questlog-Sockelhash) — belegt nicht zwingend einen Waffensockel
  const wCoresUsed=cores.filter(c=>c.slot==='Weapon').length;
  const flexCores=cores.filter(c=>c.slot==='Both').length;
  const base=w&&w.atk!=null?w.atk:0;
  return {weaponName:w?w.name:null,atkBase:base,atkArmor,atk:base+atkArmor,def,crit:w&&w.crit!=null?w.crit:null,slots:wSlots,coresUsed:wCoresUsed,coresFlex:flexCores,armorNames,bonuses,cores:cores.map(c=>({name:c.name,effect:c.effect,slot:c.slot}))};
}
function simRecalc(){
  _simCurrent=_calcLoadout();const r=_simCurrent;const el=document.getElementById('sim-readout');if(!el)return;
  /* DR-B1: Kacheln wie die Hero-Kacheln (Wert oben, Beschriftung darunter); Leerzustand ohne Auswahl */
  const empty=!r.weaponName&&!r.armorNames.length&&!r.cores.length;
  const stat=(lbl,val,extra)=>`<div class="sim-stat"><span class="sim-stat-v">${val}</span><span class="sim-stat-l">${lbl}</span><span class="sim-stat-x">${extra||''}</span></div>`;
  const warn=r.coresUsed>r.slots?' style="color:var(--rhi)"':'';
  el.innerHTML=`<div class="sim-stats${empty?' is-empty':''}">
      ${stat('ATK',empty?'–':r.atk,r.atkArmor?r.atkBase+'+'+r.atkArmor:'')}
      ${stat('DEF',r.def||'–')}
      ${stat('Crit-Lvl',r.crit!=null?r.crit:'–')}
      ${stat('Slots',empty?'–':r.slots)}
    </div>
    ${empty?`<div class="drb1-empty">${cdIcon('atk')}<p>Noch keine Auswahl. Wähle links eine Waffe, Rüstungsteile oder Cores, die Werte erscheinen hier sofort.</p></div>`
    :`<div class="sim-slot-use"${warn}>Waffensockel belegt: ${r.coresUsed} / ${r.slots}${r.coresFlex?` · dazu ${r.coresFlex} Core${r.coresFlex>1?'s':''} für Waffe, Handschuhe oder Schuhe`:''}</div>`}
    ${r.cores.length?`<div class="sim-sub">Cores</div><div class="sim-cores-list">${r.cores.map(c=>`<div class="sim-core"><strong>${escHtml(deN(c.name))}</strong><span class="sim-core-slot">${escHtml(deT(slotDe(c.slot)||'?'))}</span><div class="sim-core-eff">${escHtml(deT(c.effect)||'')}</div></div>`).join('')}</div>`:''}
    ${r.bonuses.length?`<div class="sim-sub">Rüstungs-Boni &amp; Resistenzen</div><div class="sim-bonuses">${r.bonuses.map(b=>`<span class="sim-bonus">${escHtml(deT(b))}</span>`).join('')}</div>`:''}`;
}
function simSnapshot(slot){
  if(!_simCurrent||!_simCurrent.weaponName){_simToast('Erst eine Waffe wählen');return;}
  _simSlots[slot]=_simCurrent;simRenderCompare();_simToast('Loadout '+slot+' gespeichert');
}
function _simToast(msg){const t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.classList.add('show');clearTimeout(window._toastTimer);window._toastTimer=setTimeout(()=>{t.classList.remove('show');t.textContent='Kopiert!';},1700);}
function simRenderCompare(){
  const el=document.getElementById('sim-compare');if(!el)return;const A=_simSlots.A,B=_simSlots.B;
  if(!A&&!B){el.innerHTML='';return;}
  const row=(lbl,a,b)=>{let d='';if(A&&B&&typeof a==='number'&&typeof b==='number'&&a!==b){const diff=b-a;d=`<span class="sim-d ${diff>0?'up':'down'}">${diff>0?'+':''}${diff}</span>`;}return `<tr><td>${lbl}</td><td>${a==null?'–':a}</td><td>${b==null?'–':b}${d}</td></tr>`;};
  el.innerHTML=`<div class="sim-sub">Vergleich A vs B</div>
    <table class="sim-cmp-tbl"><thead><tr><th></th><th>A</th><th>B</th></tr></thead><tbody>
    <tr class="sim-cmp-name"><td>Waffe</td><td>${A?escHtml(deT(A.weaponName)):'–'}</td><td>${B?escHtml(deT(B.weaponName)):'–'}</td></tr>
    ${row('ATK',A?A.atk:null,B?B.atk:null)}
    ${row('DEF',A?A.def:null,B?B.def:null)}
    ${row('Crit-Lvl',A?A.crit:null,B?B.crit:null)}
    ${row('Slots',A?A.slots:null,B?B.slots:null)}
    </tbody></table>`;
}
function renderBuildSim(){
  const el=document.getElementById('build-sim');if(!el)return;
  const escA=s=>escHtml(s).replace(/"/g,'&quot;');
  const wOpts='<option value="">— Waffe wählen —</option>'+WEAPONS.slice().sort((a,b)=>deN(a.name).localeCompare(deN(b.name),'de')).map(w=>`<option value="${escA(w.name)}">${escHtml(deN(w.name))}${w.atk!=null?' · ATK '+w.atk:''}</option>`).join('');
  const types=[...new Set(ARMOR.map(a=>a.type))];
  const armorSelects=types.map(t=>`<label class="drb1-slot"><span class="drb1-slot-l">${escHtml(deT(t))}</span><select class="fs sim-sel" data-slot="${escA(t)}" onchange="simRecalc()" aria-label="${escA(t)}"><option value="">— ${escHtml(deT(t))} —</option>${ARMOR.filter(a=>a.type===t).sort((a,b)=>deN(a.name).localeCompare(deN(b.name),'de')).map(a=>`<option value="${escA(a.name)}">${escHtml(deN(a.name))}</option>`).join('')}</select></label>`).join('');
  const cslots=[...new Set(CORES.map(c=>c.slot))];
  const coreOpts=cslots.map(sl=>`<optgroup label="${escA(slotDe(sl)||'?')}">${CORES.filter(c=>c.slot===sl).sort((a,b)=>deN(a.name).localeCompare(deN(b.name),'de')).map(c=>`<option value="${escA(c.name)}">${escHtml(deN(c.name))}</option>`).join('')}</optgroup>`).join('');
  /* DR-B1: erster Satz sichtbar, „Hinweis: …“ wortgleich als Hinweiskasten */
  el.innerHTML=`<p class="drb1-sim-lead">Waffe, Rüstung &amp; passive Cores wählen → live aggregierte Werte, zwei Loadouts (A/B) vergleichbar.</p>
    ${cdNote('Hinweis: ATK/DEF werden aus den Rüstungs-Effekttexten summiert (Rüstungswerte = Höchststufe Refinement +10); aktive Skill-Cores haben keine öffentlichen Schadenswerte (nur Buff-Effekte) und zählen hier nur Slots.',{kind:'info',cls:'drb1-sim-note'})}
    <div class="sim-grid">
      <div class="sim-editor cd-spot">
        <div class="drb1-sg"><label class="sim-lbl" for="sim-weapon">Waffe</label>
        <select class="fs sim-sel" id="sim-weapon" aria-label="Waffe für den Build-Simulator wählen" onchange="simRecalc()">${wOpts}</select></div>
        <div class="drb1-sg"><span class="sim-lbl" id="sim-armor-lbl">Rüstung</span>
        <div id="sim-armor-row" class="sim-armor-row" role="group" aria-labelledby="sim-armor-lbl">${armorSelects}</div></div>
        <div class="drb1-sg"><label class="sim-lbl" for="sim-cores">Cores (Mehrfachauswahl: Strg/Cmd-Klick)</label>
        <select class="fs sim-sel" id="sim-cores" aria-label="Abyss-Cores für den Build-Simulator wählen (Mehrfachauswahl)" multiple size="5" onchange="simRecalc()">${coreOpts}</select></div>
        <div class="sim-actions">
          <button class="sim-btn" onclick="simSnapshot('A')">→ In A</button>
          <button class="sim-btn" onclick="simSnapshot('B')">→ In B</button>
          <button class="sim-btn sim-btn-ghost" onclick="_simSlots={A:null,B:null};simRenderCompare();_simToast('Vergleich geleert');">Vergleich leeren</button>
        </div>
      </div>
      <div class="sim-output cd-spot" data-lenis-prevent>
        <div class="drb1-out-h"><span class="sim-lbl">Live-Werte</span><span class="drb1-out-s">Waffe, Rüstung, Cores</span></div>
        <div id="sim-readout"></div>
        <div id="sim-compare"></div>
      </div>
    </div>`;
  simRecalc();simRenderCompare();
}

/* ---- DR-B1: Builds. Kopf, vier klassische Build-Vorschläge als große Karten (Szene = Kapitel aus dem Tag „Kap. n“) ---- */
function _drB1Chain(v){
  const parts=String(v==null?'':v).split(/\s*→\s*/).map(s=>s.trim()).filter(Boolean);
  if(parts.length<2)return '<span class="drb1-prio-v">'+cdEsc(v)+'</span>';
  return '<ol class="drb1-chain">'+parts.map(p=>'<li>'+cdEsc(deT(p))+'</li>').join('')+'</ol>';
}
function _drB1Card(b,i){
  const bldId='bld-'+b.name.toLowerCase().replace(/[\s/()]+/g,'-').replace(/[^a-z0-9-]/g,'');
  const m=(b.tags||[]).join(' ').match(/Kap\.\s*(\d+)/),ch=m?+m[1]:0;
  const slot=l=>{const s=b.slots.find(x=>x.label===l);return s?s.val:'';};
  const base=['Waffe','Rüstung','Verfügbar ab','Stat-Prio'];
  const extra=b.slots.filter(s=>base.indexOf(s.label)<0);
  const prio=slot('Stat-Prio');
  const low=_drB1Lc([b.name,b.desc,(b.tags||[]).join(' ')].concat(b.slots.map(s=>s.label+' '+s.val),[b.tip]));
  return '<article id="'+cdEsc(bldId)+'" class="build-card drb1-card cd-spot cd-scened" data-s="'+cdEsc(low)+'">'
    +cdScene(ch>0&&ch<=12?['ch-'+ch,'char-kliff']:['char-kliff'],{glyph:'⊞'})
    +'<div class="drb1-card-in">'
    +'<p class="drb1-no">Vorschlag '+(i+1)+'</p>'
    +'<h3 class="build-title">'+cdEsc(deN(b.name))+'</h3>'
    +cdChips((b.tags||[]).map(t=>/^Kap\./.test(t)?{t:t,c:'gold'}:t))
    +'<p class="build-desc">'+cdEsc(b.desc)+'</p>'
    +cdFacts([['Waffe',slot('Waffe')],['Rüstung',slot('Rüstung')],['Verfügbar ab',slot('Verfügbar ab')]],{cls:'drb1-facts drb1-facts--rows'})
    +(prio?'<div class="drb1-prio"><span class="drb1-prio-l">Stat-Prio</span>'+_drB1Chain(prio)+'</div>':'')
    +cdFold({title:'Key Cores, Skills und Tipp',h:4,cls:'drb1-more',body:function(){
      return cdFacts(extra.map(s=>[s.label,s.val]),{cls:'drb1-facts drb1-facts--rows'})+cdNote({h:cdEsc(b.tip)},{kind:'info',title:'Tipp'});
    }})
    +'</div></article>';
}
function renderBuilds(){
  drMount('builds',drHead({kicker:'Kampf',title:'Builds',glyph:'⊞',scene:['char-kliff'],
    sub:'Empfohlene Loadouts für verschiedene Spielstile. Alle Builds basieren auf Items, die nach dem angegebenen Kapitel verfügbar sind.',
    stats:[[BUILDS.length,'Build-Vorschläge'],[Object.keys(BUILD_RECIPES).length,'Rezepte'],[BUILD_STYLES.length,'Spielstile'],[BUILD_PHASES.length,'Spielphasen']],
    links:[['skills','Fähigkeiten'],['weapons','Waffen'],['armor','Rüstungen'],['cores','Abyss-Ausrüstung']]}));
  document.getElementById('builds-list').innerHTML='<div class="drb1-cards">'+BUILDS.map(_drB1Card).join('')+'</div>';
  renderBuildSim();
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(document.getElementById('sec-builds'));
}

// ===== MOUNT IN-GAME PREVIEW =====
function showMountIG(e,name){
  const url=MOUNT_INGAME_IMGS[name];if(!url)return;
  const im=document.getElementById('mfp-img');
  im.src=url;im.style.objectFit='';
  document.getElementById('mfp-label').textContent=name+' — In-Game';
  document.getElementById('mount-float-preview').style.display='block';
  _moveMFP(e);
}
function _moveMFP(e){
  const el=document.getElementById('mount-float-preview');
  if(!el||el.style.display==='none')return;
  const w=334,h=258,vw=window.innerWidth,vh=window.innerHeight;
  let x=e.clientX+20,y=e.clientY-20;
  if(x+w>vw-8)x=e.clientX-w-20;
  if(y+h>vh-8)y=vh-h-8;
  if(y<8)y=8;
  el.style.left=x+'px';el.style.top=y+'px';
}
function showCoreVid(e,name){
  const url=CORE_VIDS[name];if(!url)return;
  const fp=document.getElementById('core-vid-float');
  const v=fp.querySelector('video');
  if(v.src!==url){v.src=url;}
  v.play();
  fp.style.display='block';
  const r=e.target.getBoundingClientRect();
  let left=r.right+10,top=r.top-40;
  if(left+290>window.innerWidth)left=r.left-290;
  if(top+170>window.innerHeight)top=window.innerHeight-175;
  fp.style.left=left+'px';fp.style.top=Math.max(8,top)+'px';
}
function hideCoreVid(){const fp=document.getElementById('core-vid-float');fp.style.display='none';fp.querySelector('video').pause();}
function hideMountIG(){document.getElementById('mount-float-preview').style.display='none';}
// Quellen-Label im geteilten Modal (Mounts / Ruinen / Boss-Alternativbild).
function _mimSrcLbl(t){const el=document.querySelector('#mount-ingame-modal .mim-src-lbl');if(el)el.textContent=t;}
function openMountIG(name){
  const url=MOUNT_INGAME_IMGS[name];if(!url)return;
  document.getElementById('mim-img').src=url;
  document.getElementById('mim-img').alt=name;
  document.getElementById('mim-name').textContent=name;
  _mimSrcLbl('In-Game Screenshot');
  document.getElementById('mount-ingame-modal').classList.add('show');
  modalFocusOpen('mount-ingame-modal');
  hideMountIG();
}
// ===== BOSS-ALTERNATIVBILD =====
// Zeigt zu einem Boss ein zweites Artwork, ohne das Kartenbild zu ersetzen:
// Hover = Float-Preview, Klick = grosses Modal (beide von den Mounts geteilt).
function showBossAlt(e,name){
  const a=BOSS_ALT_IMGS[name];if(!a)return;
  const im=document.getElementById('mfp-img');
  im.src=a.url;im.style.objectFit='contain';
  document.getElementById('mfp-label').textContent=a.label;
  document.getElementById('mount-float-preview').style.display='block';
  _moveMFP(e);
}
function openBossAlt(name){
  const a=BOSS_ALT_IMGS[name];if(!a)return;
  document.getElementById('mim-img').src=a.url;
  document.getElementById('mim-name').textContent=a.label;
  _mimSrcLbl(a.src||'Artwork');
  document.getElementById('mount-ingame-modal').classList.add('show');
  modalFocusOpen('mount-ingame-modal');
  hideMountIG();
}
// A11y: Fokus beim Oeffnen eines Modals auf das erste bedienbare Element,
// beim Schliessen zurueck zum vorherigen Element (Vorbild: Sync-Modal).
let _modalPrevFocus=null;
function modalFocusOpen(sel){
  _modalPrevFocus=document.activeElement;
  const m=typeof sel==='string'?document.getElementById(sel):sel;
  if(!m)return;
  const t=m.querySelector('button,[href],input,select,textarea');
  if(t)t.focus();
}
function modalFocusClose(){
  const p=_modalPrevFocus;_modalPrevFocus=null;
  if(p&&document.contains(p)&&typeof p.focus==='function')p.focus();
}
function closeMountModal(){document.getElementById('mount-ingame-modal').classList.remove('show');modalFocusClose();}

/* ===== R2-B10 (Redesign 2): Graumähnen-Camp + Entwaffnen =====
   Vorher statisches Markup (Tabellen, Fließtext). Inhalte wortgetreu übernommen, nur gegliedert:
   Seitenkopf mit Szene, Stufenpfad (Lager-Slots je Stufe), Faltkarten (Fundament cdFold, Detail lazy),
   Kosten als farbige Ressourcen-Marken (Farbe = Ressource), Checkliste, Zeitstrahl. CSS: Anker R2-B10. */
function _r2b10Plain(h){return String(h==null?'':h).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/\s+/g,' ').trim();}
function _r2b10S(){return [].slice.call(arguments).map(_r2b10Plain).join(' ').toLowerCase();}
function _r2b10Tag(t,c){return cdChip({t:t,c:c});}
/* Ressourcen: Farbe trägt die Bedeutung (Legende = Ressourcen-Karten) */
const R2B10_RES={arm:['Armaments','var(--cd-fx-atk)'],stone:['Stone','var(--cd-fx-def)'],wood:['Timber','var(--cd-fx-stam)'],food:['Food','var(--cd-fx-bolt)'],funds:['Camp Funds','var(--gold)'],crew:['Kameraden','var(--violet)'],time:['Laufzeit','var(--dim)']};
/* list: [[art, wert, text?]] -> Marken mit Farbpunkt */
function _r2b10Cost(list){
  return '<span class="r2b10-costs">'+list.map(_r2b10Res).join('')+'</span>';
}
function _r2b10Res(x,cls){
  var r=R2B10_RES[x[0]]||['',''];
  return '<span class="r2b10-res'+(typeof cls==='string'?' '+cls:'')+'" style="--c:'+r[1]+'"><b>'+cdEsc(deT(x[1]))+'</b> '+cdEsc(deT(x[2]!=null?x[2]:r[0]))+'</span>';
}
/* Matrix-Zeile: feste Spalte je Ressource (arm, stone, wood, food, funds), fehlende bleiben leer */
function _r2b10Mx(list){
  return ['arm','stone','wood','food','funds'].map(function(k){var x=list.filter(function(y){return y[0]===k;})[0];return x?_r2b10Res(x,'r2b10-pj-c'):'<span class="r2b10-pj-c"></span>';}).join('');
}
function _r2b10Npc(list){
  return '<ul class="r2b10-npcs">'+list.map(function(n){return '<li><b>'+cdEsc(deT(n[0]))+'</b><span>'+n[1]+'</span></li>';}).join('')+'</ul>';
}
function _r2b10Sub(id,t){return '<h3 class="sub-t" id="'+id+'" style="scroll-margin-top:72px">'+t+'</h3>';}
function _r2b10Lead(h){return '<p class="r2b10-lead">'+h+'</p>';}
function _r2b10Blk(t,h){return '<div class="r2b10-blk"><div class="r2b10-blk-t">'+t+'</div>'+h+'</div>';}

const R2B10_STAGES=[
  {id:'0',n:'Start',name:'Camp-Gründung',q:'A Fresh Start',slots:240,reg:'Hernand',st:['kein Ausbau',''],ico:'⛫',
   lead:'Hauptquests First Step to Rebuilding und A Fresh Start, nach dem Sieg über Kailok the Hornsplitter.',
   chips:[{v:'240',t:'Lager-Slots',c:'gold'},{t:'Kapitel 3',i:'pin'}],
   body:()=>cdFacts([['Auslöser',{h:'Hauptquests <b>Ein erster Schritt zum Wiederaufbau</b> → <b>Ein Neuanfang</b><br><span class="r2b10-dim">Kapitel 3, Unterkapitel „Homestead"</span>'}],['Bedingung','Sieg über Kailok the Hornsplitter'],['Lager','240 Slots']])
     +_r2b10Blk('Schaltet frei',_r2b10Npc([['Carl','Versorger: Spenden, Vorratstruhe, Item-Recovery, später Contribution-Shop'],['Ross','Entsende-Koordinator']])
     +'<p class="r2b10-p">Privatlager 240 Slots (im schwarzen Zelt beim Bett, nutzbar ab Ende Kapitel 3). Erste Kameraden: Luke &amp; Ronald.</p>'),
   s:'startzustand starter camp kapitel 3 a fresh start first step to rebuilding carl ross 240 slots luke ronald start freischaltung carl camp provisioner ross dispatch coordinator marius yann duane andrew naira luke ronald privates lager 240 Start kein Ausbau Camp-Gründung Hauptquests First Step to Rebuilding A Fresh Start Kapitel 3 Unterkapitel Homestead Sieg über Kailok the Hornsplitter Versorger Spenden Vorratstruhe Item-Recovery später Contribution-Shop Entsende-Koordinator Privatlager 240 Slots im schwarzen Zelt beim Bett nutzbar ab Ende Kapitel 3 Erste Kameraden Luke Ronald'},
  {id:'1',n:'1. Ausbau',name:'Bustling Hill',q:'Bustling Hill',slots:340,reg:'Hernand',st:['Kosten beziffert','ok'],ico:'1',
   lead:'Hauptquest Bustling Hill (Kap. 3, Pioneering), Mission Howling Hill Camp Expansion.',
   chips:[{v:'2',t:'Kameraden',c:'violet'},{v:'340',t:'Lager-Slots',c:'gold'},{v:'17–18 h',t:'Laufzeit',i:'miss'}],
   body:()=>cdFacts([['Auslöser',{h:'Hauptquest <b>Bustling Hill</b> (Kap. 3, <em>Pioneering</em>)'}],['Mission',{h:'<b>Camp am Heulenden Hügel - Erweiterung</b>'}],['Laufzeit','17–18 Ingame-Stunden (Quellen uneins)'],['Lager','340 Slots']])
     +_r2b10Blk('Kosten',_r2b10Cost([['crew','2','Kameraden (Luke + Ronald)'],['food','100×'],['funds','250×']]))
     +cdNote({h:'Questbelohnung laut questlog: Cat Plate Helm (PowerPyx: keine).'},{kind:'info'}),
   s:'1 erster ausbau bustling hill pioneering hauptquest howling hill camp expansion 2 rekruten 100 food 250 camp funds 340 slots 17 18 stunden 1. Ausbau Hauptquest Bustling Hill Kap. 3 Pioneering Mission Howling Hill Camp Expansion 2 Kameraden Luke Ronald 100× Food 250× Camp Funds Laufzeit 17–18 Ingame-Stunden Quellen uneins Questbelohnung laut questlog Cat Plate Helm PowerPyx keine 340'},
  {id:'2',n:'2. Ausbau',name:'Embers of Return',q:'Embers of Return',slots:440,reg:'Hernand',st:['Kosten beziffert','ok'],ico:'2',
   lead:'Fraktionsquest Expanding the Camp, Ende der Reihe Embers of Return (7 Quests).',
   chips:[{v:'4',t:'Greymanes',c:'violet'},{v:'440',t:'Lager-Slots',c:'gold'},{v:'1 Tag 6 h',t:'Laufzeit',i:'miss'}],
   body:()=>cdFacts([['Auslöser',{h:'Fraktionsquest <b>Camperweiterung</b>, Ende der Reihe <b>Rückkehr der Kameraden</b> (7 Quests)'}],['Mission',{h:'<b>Camp am Heulenden Hügel – Second Expansion</b>'}],['Laufzeit','1 Tag 6 Stunden'],['Lager','440 Slots']])
     +_r2b10Blk('Kosten',_r2b10Cost([['crew','4','Greymanes'],['stone','60×'],['wood','60×'],['food','400×','Provisions'],['funds','1.600','Copper (= 16 Silver)']]))
     +cdNote({h:'Davor das Objective <em>Sammle Ressourcen</em>: Logging @ Timberham Sawmill + Quarry @ Karin Quarry.'},{kind:'info',title:'Vorher'})
     +_r2b10Blk('Schaltet frei',_r2b10Npc([['Ronnie','Koch/Food Shop: vereint die Funktionen von Grocer, Butcher und Taverne in einem Stand; die Händler draußen in der Welt bleiben bestehen'],['Brice','Wagonmaster'],['Tranan','Quartiermeister '+_r2b10Tag('Rolle strittig')]])
     +'<p class="r2b10-p">Ronnie und Brice kommen beide über <em>Ein Gerücht auf dem Glenbright-Bauernhof</em>. Haus-Layout <em>Compact House</em>; 4 weitere Kameraden (Otto, Silvan, Aldric, Fritz) → 6 gesamt.</p>'),
   s:'2 zweiter ausbau embers of return expanding the camp second expansion 4 greymanes 60 stone 60 timber 400 provisions 1600 copper 16 silver 440 slots lukes request secure resources timberham sawmill karin quarry embers of return ronnie cook food shop brice wagonmaster tranan quartermaster compact house otto silvan aldric fritz 2. Ausbau Fraktionsquest Expanding the Camp Ende der Reihe Embers of Return 7 Quests Mission Howling Hill Camp – Second Expansion 4 Greymanes 60× Stone 60× Timber 400× Provisions 1.600 Copper Laufzeit 1 Tag 6 Stunden Objective Secure Resources Logging @ Timberham Sawmill Quarry @ Karin Quarry Ronnie Koch Food Shop vereint die Funktionen von Grocer Butcher und Taverne in einem Stand die Händler draußen in der Welt bleiben bestehen Brice Wagonmaster A Rumor at Glenbright Farm Tranan Quartiermeister Rolle strittig Haus-Layout Compact House 4 weitere Kameraden 6 gesamt'},
  {id:'3',n:'3. Ausbau',name:'Gathered Will',q:'Gathered Will',slots:540,reg:'Hernand',st:['Kosten unbekannt','red'],ico:'3',
   lead:'Fraktionsquest Expanding the Camp, Ende der Reihe Gathered Will (10 Quests).',
   chips:[{v:'540',t:'Lager-Slots',c:'gold'},{t:'Kosten unbekannt',c:'red'},{v:'6',t:'neue Händler',c:'ok'}],
   body:()=>cdFacts([['Auslöser',{h:'Fraktionsquest <b>Camperweiterung</b>, Ende der Reihe <b>Vereinter Wille</b> (10 Quests)'}],['Lager','540 Slots']])
     +cdNote({h:'Weder Kopfzahl noch Materialmengen noch Dauer sind irgendwo beziffert, mehrfach gegengeprüft.'},{kind:'warn',title:'Kosten unbekannt'})
     +cdNote({h:'Davor <em>Sammle Ressourcen</em>: Collect Weapons @ Warspike Spearmaker.'},{kind:'info',title:'Vorher'})
     +_r2b10Blk('Schaltet frei',_r2b10Npc([['Wynstan','Händler'],['Conrad','Möbel: hier gibt es den Cauldron'],['Alec','Schmied, dazu Amboss &amp; Schleifstein'],['Kamu','Farm'],['Ed','Stall'],['Ben','Ranch']])
     +'<p class="r2b10-p">Haus-Layout <em>Standard House</em>; <b>Farm und Ranch</b> nutzbar (Bau je über eine eigene Quest und einen Kameraden mit Builder-Skill); Skillstufe <em>Novice</em> (+10 % Erträge) '+_r2b10Tag('nur VULKK')+'; 2 weitere Kameraden → 8 gesamt.</p>'),
   s:'3 dritter ausbau gathered will expanding the camp warspike spearmaker secure resources kosten unbekannt 540 slots farm ranch gathered will wynstan provisioner conrad furniture maker alec smithy anvil grindstone kamu cultivator farm ed stablemaster ben rancher standard house novice balder ryan 3. Ausbau Fraktionsquest Ende der Reihe Gathered Will 10 Quests Kosten unbekannt Weder Kopfzahl noch Materialmengen noch Dauer sind irgendwo beziffert mehrfach gegengeprüft Collect Weapons @ Warspike Spearmaker Wynstan Händler Conrad Möbel hier gibt es den Cauldron Alec Schmied dazu Amboss Schleifstein Kamu Farm Ed Stall Ben Ranch Haus-Layout Standard House Farm und Ranch nutzbar Bau je über eine eigene Quest und einen Kameraden mit Builder-Skill Skillstufe Novice +10 % Erträge nur VULKK 2 weitere Kameraden 8 gesamt'},
  {id:'4',n:'4. Ausbau',name:'Solid Foundation',q:'Solid Foundation',slots:640,reg:'Hernand',st:['einquellig','gold'],ico:'4',
   lead:'Fraktionsquest Expanding the Camp, Ende der Reihe Solid Foundation (6 Quests). Letzter Ausbau am Howling Hill.',
   chips:[{v:'10',t:'Rekruten',c:'violet'},{v:'640',t:'Lager-Slots',c:'gold'},{t:'einquellig',c:'gold'}],
   body:()=>cdFacts([['Auslöser',{h:'Fraktionsquest <b>Camperweiterung</b>, Ende der Reihe <b>Solides Fundament</b> (6 Quests)<br><span class="r2b10-dim">Öffnet sich erst nach dem 3. Ausbau.</span>'}],['Lager','640 Slots']])
     +_r2b10Blk('Kosten '+_r2b10Tag('einquellig','gold'),_r2b10Cost([['crew','10','Rekruten'],['arm','1.500×'],['stone','2.500×'],['wood','2.500×'],['food','4.000×'],['funds','100.000×','Geld']]))
     +cdNote({h:'Alle Angaben gehen auf KeenGamer zurück; ob 100.000 <em>Silber</em> oder <em>Kupfer</em> gemeint sind, ist strittig (Faktor 100). Nachrecherche 23.08.2026: <b>keine zulässige Quelle nennt Betrag oder Einheit</b>. game8, VULKK, Fextralife und gaming.tools führen zu dieser Stufe keine einzige Ressourcenzahl. Gegen <em>Silber</em> spricht der Vergleich mit den belegten Stufen: 100.000 Copper wären 1.000 Silver und damit das Zehnfache der 5. Stufe, 100.000 Silver dagegen deren Tausendfaches. Armaments sind der Flaschenhals.'},{kind:'warn',title:'Einquellig, Einheit strittig'})
     +cdNote({h:'Davor <em>Sammle Ressourcen</em> @ Azerian Manor (Wachmission, sichert Camp Funds).'},{kind:'info',title:'Vorher'})
     +_r2b10Blk('Schaltet frei',_r2b10Npc([['Oliver','Färber'],['Eric','Friseur'],['Connor','Edelsteinschleifer']])
     +'<p class="r2b10-p">Alle drei über <em>A Rumor at the Inksworth Bindery</em>. Haus-Layout <em>Spacious House</em>; Skillstufe <em>Skilled</em> (+30 %) '+_r2b10Tag('nur VULKK')+'; öffnet die Rekrutierungsreihe <em>Triff Kameraden wieder</em>.</p>'
     +'<p class="r2b10-p r2b10-dim">Fextralifes Seite <em>Graumähnen-Camp</em> vertauscht die Rollen (Morrow als Barbier, Eric als Dyehouse-Betreiber), ein Fehler dieser einen Seite: Fextralifes eigene <em>Characters</em>-Seite, die Spieldaten (questlog: Eric „The Greymane barber", Oliver „The Greymane dyer", Morrow „A Greymane scout"), game8 und VULKK sind sich einig.</p>'),
   s:'4 vierter ausbau solid foundation expanding the camp inksworth bindery azerian manor 10 rekruten 1500 armaments 2500 stone 2500 timber 4000 food 100000 640 slots letzter howling hill solid foundation oliver dyer eric barber connor lapidarist juwelier spacious house skilled 30 prozent inksworth bindery morrow fextralife quellen 4. Ausbau letzter am Howling Hill Öffnet sich erst nach dem 3. Ausbau einquellig 10 Rekruten 1.500× Armaments 2.500× Stone 2.500× Timber 4.000× Food 100.000× Geld Alle Angaben gehen auf KeenGamer zurück ob 100.000 Silver oder Copper gemeint sind ist strittig Faktor 100 Nachrecherche 23.08.2026 keine zulässige Quelle nennt Betrag oder Einheit game8 VULKK Fextralife gaming.tools Armaments sind der Flaschenhals Secure Resources @ Azerian Manor Wachmission sichert Camp Funds Oliver Färber Eric Friseur Connor Edelsteinschleifer A Rumor at the Inksworth Bindery Spacious House Skilled +30 % nur VULKK Reuniting with Comrades Morrow Barbier Dyehouse-Betreiber Characters questlog The Greymane barber The Greymane dyer A Greymane scout'},
  {id:'r',n:'Reihe',name:'Reuniting with Comrades',q:'',slots:0,reg:'Hernand',st:['keine Ausbaustufe',''],ico:'+',extra:true,
   lead:'Reine Rekrutierungsreihe bis zu 37 Kameraden, keine Ausbaustufe.',
   chips:[{v:'37',t:'Kameraden max.',c:'violet'},{t:'keine Ausbaustufe'}],
   body:()=>_r2b10Blk('Schaltet frei',_r2b10Npc([['Diederik','Schneider']])
     +'<p class="r2b10-p">Reine Rekrutierungsreihe (7 „A Rumor in …"-Quests plus „A Familiar Voice at the Redfox Trading Post") bis zu <b>37 Kameraden</b>; Skillstufe <em>Expert</em> (+60 %) '+_r2b10Tag('nur VULKK')+'.</p>'),
   s:'reuniting with comrades diederik tailor schneider expert 60 prozent 37 greymanes rekrutierung keine ausbaustufe Reine Rekrutierungsreihe 7 A Rumor in Quests plus A Familiar Voice at the Redfox Trading Post bis zu 37 Kameraden Skillstufe Expert +60 % nur VULKK'},
  {id:'5',n:'5. Ausbau',name:'Umzug nach Pailune',q:'Pailune',slots:1000,reg:'Pailune',st:['Kosten beziffert','ok'],ico:'5',
   lead:'Reconstructing Pailune, dann die Umzugsquest The Return Home, gestartet bei Serkis in Hernand.',
   chips:[{v:'10',t:'Rekruten',c:'violet'},{v:'1.000',t:'Lager-Slots',c:'gold'},{v:'2 Tage 6 h',t:'Vorbereitung',i:'miss'}],
   body:()=>cdFacts([['Auslöser',{h:'<b>Wiederaufbau von Pailune</b> (Reihe <em>Hoffnung aus der Asche</em>) → Umzugsquest <b>Die Rückkehr nach Hause</b> (Reihe <em>Homeward</em>), gestartet bei <b>Serkis</b> in Hernand'}],['Bedingung','Howling Hill voll ausgebaut, Pailune befreit (Kap. 7) und komplett wiederaufgebaut, Hauptstory inkl. Epilog'],['Lager','1.000 Slots']])
     +_r2b10Blk('Vorbereitungsmission',_r2b10Cost([['stone','1.000×'],['wood','1.000×'],['food','1.000×'],['funds','10.000','Copper (100 Silver)'],['crew','10','Rekruten'],['time','2 Tage 6 h','Laufzeit']]))
     +_r2b10Blk('Schaltet frei','<p class="r2b10-p">Privatlager als platzierbares Hausmöbel; spezielle Kochwerkzeuge (ersetzen Ronnies Kochtopf). <b>Keine neuen Händler.</b> Privatlager 1.000 Slots; Haus-Layout <em>Spacious Pailunese House</em>; Farm 32 Saatgut, Ranch 35 Tiere; Abyss-Nexus in Pailune; Trophäe <em>Proud Returnee</em>.</p>')
     +'<p class="r2b10-p">Bauprojekte, Risiken und Vorbereitung: '+cdGoLink('camp','r2b10-c-pailune','Umzug nach Pailune planen')+'</p>',
   s:'5 finale stufe umzug pailune the return home homeward reconstructing pailune hope from ashes serkis 1000 slots epilog kapitel 12 abyss proud returnee pailune umzug spacious pailunese house 1000 slots farm 32 saatgut ranch 35 tiere special cooking tools abyss nexus proud returnee 5. Ausbau Umzug nach Pailune Reihe Hope from Ashes Umzugsquest The Return Home Reihe Homeward gestartet bei Serkis in Hernand Howling Hill voll ausgebaut Pailune befreit Kap. 7 und komplett wiederaufgebaut Hauptstory inkl. Epilog Vorbereitungsmission 1.000× Stone 1.000× Timber 1.000× Food 10.000 Copper 100 Silver 10 Rekruten 2 Tage 6 Stunden Privatlager als platzierbares Hausmöbel spezielle Kochwerkzeuge ersetzen Ronnies Kochtopf Keine neuen Händler Privatlager 1.000 Slots Haus-Layout Spacious Pailunese House Farm 32 Saatgut Ranch 35 Tiere Abyss-Nexus in Pailune Trophäe Proud Returnee'}
];

function _r2b10Path(){
  var hh=cdTone({region:'Hernand'})||'var(--red)',pl=cdTone({region:'Pailune'})||'var(--cd-fx-spirit)';
  var st=R2B10_STAGES.filter(function(x){return !x.extra;});
  return '<div class="r2b10-path cd-spot" style="--hh:'+hh+';--pl:'+pl+'">'
    +'<div class="r2b10-path-hd"><span class="r2b10-path-t">Privatlager je Stufe</span>'
    +'<span class="r2b10-legend"><span style="--c:var(--hh)"><i></i>Heulender Hügel (Hernand)</span><span style="--c:var(--pl)"><i></i>Pailune</span></span></div>'
    +'<ol class="r2b10-steps">'+st.map(function(x,i){
      var c=x.reg==='Pailune'?'var(--pl)':'var(--hh)';
      return '<li class="r2b10-st'+(x.reg==='Pailune'?' is-pl':'')+'" style="--p:'+(x.slots/10)+'%;--pn:'+(x.slots/1000)+';--i:'+i+';--c:'+c+'">'
        +'<a href="'+cdGoHref('camp','r2b10-st-'+x.id)+'" data-go="camp" data-goq="r2b10-st-'+x.id+'" aria-label="'+cdEsc(deT(x.n+': '+deN(x.name)+', '+x.slots+' Lager-Slots, '+x.st[0]))+'">'
        +'<span class="r2b10-st-v"><b>'+x.slots.toLocaleString('de-DE')+'</b><span>Slots</span></span>'
        +'<span class="r2b10-bar" aria-hidden="true"><i></i></span>'
        +'<span class="r2b10-st-n">'+cdEsc(deT(x.n))+'</span>'
        +'<span class="r2b10-st-q">'+cdEsc(deN(x.name))+'</span>'
        +'<span class="r2b10-st-s'+(x.st[1]?' is-'+x.st[1]:'')+'">'+cdEsc(deT(x.st[0]))+'</span>'
        +'</a></li>';
    }).join('')+'</ol></div>';
}

function renderCamp(){
  var root=document.getElementById('r2b10-camp');if(!root)return;
  var h='';
  h+=cdHero({kicker:'Kliffs Basis',title:'Graumähnen-Camp',sub:'Am Howling Hill (Hernand, südlich der Hauptstadt). Kein Baumenü, kein XP-Balken: Jede Ausbaustufe ist eine Quest, die eine Ausbau-Mission freischaltet, auf die du Kameraden schickst.',
    scene:{keys:['camp','cl-greymane','reg-hernand']},glyph:'⛫',region:'Hernand',stats:[[5,'Ausbaustufen'],['1.000','Lager-Slots am Ende'],[3,'Bedingungen je Stufe']]});

  /* 1 Stufenpfad */
  h+=_r2b10Sub('r2b10-c-path','Ausbau Stufe für Stufe');
  h+=_r2b10Lead('Vier Ausbaustufen am Howling Hill plus als offiziell mitgezählte fünfte, finale Stufe der Umzug nach Pailune. Mit jeder Stufe wächst das Privatlager.');
  h+=_r2b10Path();
  /* Feinschliff: Zählweise als Faltkarte statt Textblock direkt unter dem Blickfang (Volltext in data-s und im Körper) */
  var zwLead='Die Lager-Staffelung (240, dann 4× +100, zuletzt +360 = 1.000) steht so in den offiziellen Patch-Notes 1.02.00 und ist unstrittig.';
  var zwBody='Die Zuordnung <em>Stufe ↔ Questreihe</em> folgt hier den Spieldaten (interne IDs '+cdKey('graymane_expandcamp_lv1')+'–'+cdKey('lv4')+') und game8. <b>VULKK zählt um eine Stufe versetzt</b>: Dort beginnt der Ausbau erst mit <em>Rückkehr der Kameraden</em> und <em>Triff Kameraden wieder</em> gilt als vierte Stufe; in den Spieldaten enthält diese Reihe jedoch <b>keine</b> „Expanding the Camp"-Quest. Eine numerische „Camp Level"-Anzeige ist im Spiel nicht belegt, die Stufennummern hier sind redaktionell.';
  h+='<div class="cd-folds r2b10-infos">'+cdFold({id:'r2b10-zaehl',title:'Zur Zählweise',lead:zwLead,icon:'i',tone:'violet',cls:'r2b10-info',
    chips:[{v:'1.02.00',t:'Patch-Notes',c:'gold'},{t:'VULKK zählt um eine Stufe versetzt',c:'warn'}],
    body:'<p class="r2b10-p">'+zwBody+'</p>',s:_r2b10S('Zur Zählweise',zwLead,zwBody)})+'</div>';

  /* 2 Drei Bedingungen */
  h+=_r2b10Sub('r2b10-c-cond','Die drei Bedingungen jeder Stufe');
  h+=_r2b10Lead('Jede Stufe hat <b>drei Bedingungen gleichzeitig</b>: die passende Questreihe, genug verfügbare Kameraden und genug Camp-Ressourcen im Lager. Fehlt eines davon, taucht die Ausbau-Mission gar nicht erst in der Liste auf.');
  var conds=[
    {g:'❢',t:'Questreihe',c:'var(--gold)',what:'Die vorangehende Greymane-Questreihe muss <b>komplett</b> abgeschlossen sein. Die Ausbau-Quest ist immer der <b>letzte Eintrag</b> der Reihe.',miss:'Häufigster Spielerfehler. Das Spiel erklärt dieses Tor nirgends, die Mission erscheint einfach nicht.',s:'bedingung questreihe fraktionsquest expanding the camp grounds of the sunrise gate abgeschlossen'},
    {g:'☗',t:'Kameraden',c:'var(--violet)',what:'Eine Mindestzahl <b>verfügbarer</b> (= nicht anderweitig entsandter) Graumähnen, davon mindestens <b>einer mit Builder-/Construction-Skill</b>. '+_r2b10Tag('Builder-Pflicht: 2 Quellen','gold'),miss:'Mission erscheint nicht. Abhilfe: bei Ross laufende Missionen per <b>„Cancel Mission"</b> abbrechen. Kameraden <em>und</em> eingesetzte Ressourcen kommen zurück.',s:'bedingung kameraden greymanes verfuegbar verfügbar nicht entsandt builder construction skill kopfzahl'},
    {g:'⬢',t:'Camp-Ressourcen',c:'var(--cd-fx-bolt)',what:'Ein Mindestbestand der fünf Camp-Ressourcen <b>im Camp-Lager</b>, nicht in deinem Inventar.',miss:'Auffüllbar durch Spenden bei Carl oder durch Ressourcen-Dispatches.',s:'bedingung ressourcen camp lager armaments stone timber food funds carl spenden'}
  ];
  h+='<div class="r2b10-conds">'+conds.map(function(x,i){
    return '<article class="r2b10-cond cd-spot" style="--c:'+x.c+'" data-s="'+cdEsc(_r2b10S(x.s,x.t,x.what,x.miss))+'">'
      +'<div class="r2b10-cond-hd"><span class="r2b10-cond-n" aria-hidden="true">'+(i+1)+'</span><i class="cd-g" aria-hidden="true">'+x.g+'</i><h4>'+x.t+'</h4></div>'
      +'<p class="r2b10-p">'+x.what+'</p><p class="r2b10-miss">'+cdIcon('warn')+'<span><b>Wenn sie fehlt:</b> '+x.miss+'</span></p></article>';
  }).join('')+'</div>';

  /* 3 Stufen im Detail */
  h+=_r2b10Sub('r2b10-c-stages','Die Stufen im Detail');
  h+='<div class="cd-folds r2b10-stages">'+R2B10_STAGES.map(function(x){
    var reg=x.reg;
    return cdFold({id:'r2b10-st-'+x.id,title:(x.extra?'':x.n+': ')+x.name,lead:x.lead,icon:x.ico,chips:x.chips,region:reg,
      cls:'r2b10-stf'+(x.extra?' is-extra':''),
      scene:{keys:[],region:reg,w:46}, /* einheitlich ohne Bild: für die Stufen 1-4 gibt es keine scharfen Szenenbilder */
      body:x.body,s:_r2b10S(x.s,x.n,x.name,x.lead)});
  }).join('')+'</div>';
  var uaBody='Nicht jede Einrichtung hängt am Ausbau: <b>Brunnen</b> (Patch 1.04.00), <b>Teich</b> (1.08.00, eigene Bau-Mission), <b>Werkbank</b> (1.12.00) und der <b>Handelswagen</b> (Commission „Brice\'s Request", Bau am Timberturner Wainwright) kommen unabhängig davon. Die <b>Trainingspuppe</b> hinter der Ranch ist in keiner Quelle sicher zugeordnet. <b>Seit Patch 1.16.00</b> ist das Camp außerdem nicht mehr der einzige Ort zum Verpacken und Beladen: <b>7 regionale Wagenwerkstätten</b> (Hernand, Demeniss, Delesyia, Pailune, Tommaso, Urd\'avah, Varnia) übernehmen beides unterwegs.';
  h+='<div class="cd-folds r2b10-infos">'+cdFold({id:'r2b10-indep',title:'Unabhängig vom Ausbau',lead:'Nicht jede Einrichtung hängt am Ausbau.',icon:'i',tone:'violet',cls:'r2b10-info',
    chips:['Brunnen (1.04.00)','Teich (1.08.00)','Workstation (1.12.00)','Handelswagen',{v:'7',t:'regionale Wagenwerkstätten',c:'gold'}],
    body:'<p class="r2b10-p">'+uaBody+'</p>',s:_r2b10S('Unabhängig vom Ausbau',uaBody)})+'</div>';

  /* 4 Freischalten und starten */
  h+=_r2b10Sub('r2b10-c-start','Freischalten und Mission starten');
  var gate=[
    {t:'Das Camp entsteht: Kapitel 3, Unterkapitel „Homestead"',d:{h:'Nach dem Sieg über <strong>Kailok, der Hornspalter</strong> (Mission „Resounding Victory", bei thegameswiki „Cheers Echoing From the Edge") überlässt Marquis <strong>Alan Serkis</strong> den Graumähnen das Land am Heulenden Hügel. Gegründet wird das Lager mit den Hauptquests <strong>„First Step to Rebuilding"</strong> und <strong>„A Fresh Start"</strong>. Mit der Heimstatt-Mission <strong>„Comrade\'s Return"</strong> (Treffen mit Marius) kommen <strong>Carl</strong> (Versorger/Spenden) und <strong>Ross</strong> (Entsende-Koordinator) ins Camp. Trophäe: <em>Master Camper</em>.'}},
    {t:'Das Ausbau-System öffnet: 13 Hauptmissionen später',d:{h:'Erst nach der Hauptquest <strong>„A Gentle Touch"</strong> (Kapitel 3, Unterkapitel <em>Pioneering</em>) lässt sich das Camp auf der Karte inspizieren und eine Ausbaumission entsenden. So steht es im spielinternen Hilfe-Eintrag <em>804 „Camp Expansion"</em>.'}},
    {t:'Erster Ausbau = Hauptquest „Bustling Hill"',d:{h:'Die Hauptmission direkt danach ist zugleich die erste Ausbaustufe. Du entsendest Luke und Ronald auf die Mission <strong>„Howling Hill Camp Expansion"</strong>.<span class="r2b10-dim r2b10-small">In den aktuellen Spieldaten (questlog) heißt diese Pioneering-Mission „Commotion at Howling Hill“ (gleichlautende Questbeschreibung, ebenfalls fünfte von sechs Pioneering-Missionen); Questbelohnung laut questlog: Cat Plate Helm, PowerPyx nennt keine Belohnung.</span>'}},
    {t:'Alle weiteren Stufen laufen über „Grounds of the Sunrise"',d:{h:'Journal → Fraktionsquests → Greymanes. Questgeber ist <strong>Marius</strong>. Die Ausbau-Quest heißt dort jedes Mal <strong>„Expanding the Camp"</strong> und steht am Ende einer Questreihe.'}}
  ];
  var gateNote=cdNote({h:'Camp- und Greymane-Quests lassen sich nur als <strong>Kliff</strong> vorantreiben, nicht als Damiane oder Oongka. Pearl Abyss führt das als bekannten Fehler (Known Issues, Stand 21.09.2026: „Greymane faction quests cannot be progressed while playing as Damiane or Oongka.“); eine Behebung melden die Notes bis 2.04.00 nicht.'},{kind:'warn',title:'Nur als Kliff'});
  var go=[
    {t:'Camp auf der Karte inspizieren',d:{h:'Karte öffnen → Filter <em>Fraktionen</em> → Camp-Symbol (drei Zelte) anvisieren → '+cdKey('△ / Y')+', am PC '+cdKey('Doppelklick')+' → Reiter <strong>Missionen</strong>. Ausbaumissionen tragen ein Gebäude-/Backstein-Symbol. Alternativ direkt bei <strong>Ross</strong> im Freesword-Büro.'}},
    {t:'Kameraden zuweisen',d:{h:'Alle Missionsplätze füllen: volle Besetzung gibt <strong>+40 % Ertrag</strong>. Ein Spezialist mit passendem Gold-/Skilled-Skill als Missionsleiter gibt nochmals <strong>+40 %</strong>.'}},
    {t:'Zeit vergehen lassen',d:{h:'Missionen laufen in Ingame-Stunden (1. Ausbau ~17–18 h, 2. Ausbau 1 Tag 6 h). Im Zeltbett schlafen (12 h) oder am Lagerfeuer rasten beschleunigt das. Erträge landen automatisch im Camp-Lager.'}},
    {t:'Fortschritt prüfen',d:{h:'Ressourcenbestand: oben rechts im Camp-Interface. Ausbau-Fortschritt: Journal → Fraktionsquests → Greymanes → <em>Gründe des Sonnenaufgangs</em>.'}}
  ];
  h+='<div class="cd-folds">'
    +cdFold({id:'r2b10-gate',title:'Zwei getrennte Tore: erst das Camp, dann das Ausbau-System',lead:'Das Camp entsteht in Kapitel 3, ausbauen lässt es sich erst nach der Hauptquest „A Gentle Touch“.',icon:'⚑',tone:'gold',
      chips:[{t:'Kapitel 3',i:'pin'},{t:'nach Kailok'},{v:'13',t:'Hauptmissionen bis zum Ausbau-System',c:'gold'}],
      body:function(){return cdStepper(gate)+gateNote;},
      s:_r2b10S('voraussetzung freischaltung camp kapitel 3 howling hill homestead cheers echoing from the edge kailok hornsplitter serkis first step to rebuilding a fresh start ein neuanfang a gentle touch pioneering bustling hill marius grounds of the sunrise kliff damiane oongka known issues',gate.map(function(x){return x.t+' '+x.d.h;}).join(' '),gateNote)})
    +cdFold({id:'r2b10-go',title:'So startest du eine Ausbaumission',lead:'Camp auf der Karte inspizieren oder direkt zu Ross, Kameraden zuweisen, Zeit vergehen lassen.',icon:'➤',tone:'red',
      chips:[{v:'+40 %',t:'volle Besetzung',c:'ok'},{v:'+40 %',t:'Spezialist',c:'ok'},{v:'1',t:'Bau-Mission gleichzeitig',c:'red'}],
      body:function(){return cdStepper(go)+cdNote({h:'Es kann immer nur <strong>eine</strong> Bau-/Construction-Mission gleichzeitig laufen.'},{kind:'warn'});},
      s:_r2b10S('ausbaumission starten karte fraktionen howling hill inspect missionen ross dispatch freeswords schlafen lagerfeuer',go.map(function(x){return x.t+' '+x.d.h;}).join(' '),'Es kann immer nur eine Bau-/Construction-Mission gleichzeitig laufen.')})
    +'</div>';

  /* 5 Checkliste */
  h+=_r2b10Sub('r2b10-c-check','Die Ausbaumission erscheint nicht? Checkliste');
  var ck=[
    ['Ist die Questreihe wirklich fertig?','Journal → Fraktionsquests → <em>Gründe des Sonnenaufgangs</em>. Die Ausbau-Quest ist immer der letzte Eintrag der Reihe, das ist mit Abstand die häufigste Ursache.'],
    ['Genug freie Kameraden?','Entsandte zählen nicht. Bei Ross laufende Missionen per <b>„Cancel Mission"</b> abbrechen. Kameraden und Ressourcen kommen zurück.'],
    ['Ist ein Kamerad mit Builder-/Construction-Skill dabei?','Ohne ihn erscheint keine Bau-Mission.'],
    ['Läuft schon eine Construction-Mission?','Es kann immer nur eine gleichzeitig laufen.'],
    ['Ist jemand verletzt?','„Severely injured" blockiert bis zum Ende des Erholungs-Timers.'],
    ['Spielst du Kliff?','Als Damiane oder Oongka lassen sich Greymane-Quests nicht vorantreiben (offiziell bekannter Fehler, Stand 21.09.2026 offen).']
  ];
  h+=_r2b10Lead('Zum Durchgehen abhaken (wird nicht gespeichert).');
  h+='<div class="cd-checks r2b10-checks">'+ck.map(function(x,i){return cdCheck({key:'',id:'r2b10-ck'+i,title:x[0],sub:{h:x[1]},s:_r2b10S('troubleshooting ausbaumission fehlt erscheint nicht checkliste cancel mission ross builder skill questreihe',x[0],x[1])});}).join('')+'</div>';

  /* 6 Erträge */
  h+=_r2b10Sub('r2b10-c-boost','Erträge vervielfachen');
  h+=_r2b10Lead('So verkürzt du Stufe 4 und 5. Die vier Boni wirken unabhängig voneinander und sind stapelbar.');
  var bo=[
    ['×2','Golden Beer','Verdoppelt <b>dauerhaft</b> alle Dispatch-Erträge, solange es im Inventar liegt (nicht nutz- oder ablegbar). Drop von <b>Dark Justiciar Mazzul</b> in Burnhand Quarry (Demeniss); Voraussetzung: Kapitel 8 plus die übrigen Demeniss-Fraktionsquests und die House-Byron-Reihe. Der stärkste Beschleuniger überhaupt.','gold'],
    ['+40 %','Spezialist','Ein Spezialist mit passendem Gold-/Skilled-Skill als Missionsleiter.','ok'],
    ['+40 %','Volle Besetzung','Alle Missionsplätze besetzt.','ok'],
    ['bis +200 %','Kirchen-Spenden','Religious Conversion: +2 % pro Blessings-Level in der jeweiligen Region.','spirit']
  ];
  var boS='ertrag multiplikator bonus stapelbar gold spezialist volle plaetze plätze church conversion blessings golden beer mazzul burnhand quarry mecha worker grey-0';
  h+='<div class="r2b10-boosts">'+bo.map(function(x){
    var c=x[3]==='ok'?'var(--cd-ok)':x[3]==='spirit'?'var(--cd-fx-spirit)':'var(--gold)';
    return '<article class="r2b10-boost cd-spot'+(x[3]==='gold'?' is-top':'')+'" style="--c:'+c+'" data-s="'+cdEsc(_r2b10S(boS,x[0],x[1],x[2]))+'"><b class="r2b10-boost-v">'+cdEsc(deT(x[0]))+'</b><div class="r2b10-boost-tx"><h4>'+cdEsc(deT(x[1]))+'</h4><p class="r2b10-p">'+x[2]+'</p></div></article>';
  }).join('')+'</div>';
  h+=cdNote({h:'<b>Stapelbar:</b> Die vier Boni wirken unabhängig voneinander. <b>Kein Ruf-Gate:</b> Die Kirchen-Boni sind der einzige ruf-artige Modifikator. Ein Reputationssystem als <b>Bedingung</b> für den Ausbau existiert nicht.'},{kind:'info',title:'',cls:'r2b10-note cd-spot'});

  /* 7 Ressourcen */
  h+=_r2b10Sub('r2b10-c-res','Woher die Camp-Ressourcen kommen');
  var rs=[
    ['arm','Waffen, Rüstung, Kleidung','Der Flaschenhals der späten Stufen: kommt praktisch nur aus Crafting und Beute. Früh horten.','armaments waffen ruestung rüstung kleidung camp ressource flaschenhals crafting beute spenden carl'],
    ['stone','Stein, Erz, Mineralien','Mining-Dispatches; als Top-Ziel gilt <b>Steinbruch Perwin</b>.','stone stein erz mineralien mining dispatch perwin quarry karin quarry'],
    ['wood','Holz','Logging-Dispatches, z.&nbsp;B. Timberham Sawmill.','timber holz lumber logging dispatch timberham sawmill'],
    ['food','Gerichte und Zutaten','Harvesting-/Farming-Dispatches: <b>Svenholt Ranch</b> (Fleisch), <b>Calpheon Farmhouse</b> (Getreide). Günstigste Kategorie.','food nahrung provisions gerichte zutaten harvesting farming svenholt ranch calpheon farmhouse'],
    ['funds','Camp-Geld, <b>nicht</b> dein persönliches Silber (eigene Anzeige oben rechts)','Defence-Dispatches (Top-Ziel <b>Arkosa</b>, ~11K Basisertrag); Kopfgeldjagd; Zinsen auf Goldbarren bei der Bank of Hernand; Wagenhandel. Einzahlen bei Carl über <em>Manage Provisions → Camp Provisions → Donate Funds</em>; Goldbarren sind laut älteren Guides (vor 2.01.00) die schnellste Spendenform.','camp funds geld silver copper nicht persoenliches persönliches silber arkosa bank of hernand kopfgeld wagenhandel donate funds']
  ];
  var fundsMore='<span class="r2b10-ver">Seit 2.01.00</span> (04.09.2026) bringt das <b>Spenden von Silber</b> die <b>zehnfache Menge Camp-Mittel</b>; den früheren Kurs nennen die Notes nicht. Ob Goldbarren danach noch die schnellste Spendenform sind, ist offen; die Beschreibung der Camp-Mittel in questlog nennt nur Silberspenden und Entsendungen als Quellen (im Spiel prüfen).<br><span class="r2b10-ver">Seit 1.16.00</span> ist der <b>Wagenhandel</b> deutlich stärker gewichtet: Königliche Handelsposten zahlen das Vierfache, der Gesamtgewinn wurde angehoben. Zugleich ist der Bankzins auf <b>±40 Goldbarren</b> je Ausschüttung gedeckelt.';
  h+='<div class="r2b10-res-grid">'+rs.map(function(x){
    var r=R2B10_RES[x[0]],more=x[0]==='funds';
    return '<article class="r2b10-rc cd-spot'+(more?' is-wide':'')+'" style="--c:'+r[1]+'" data-s="'+cdEsc(_r2b10S(x[3],r[0],x[1],x[2],more?fundsMore:''))+'">'
      +'<div class="r2b10-rc-main"><h4><i aria-hidden="true"></i>'+deT(r[0])+'</h4><p class="r2b10-rc-what">'+x[1]+'</p><p class="r2b10-p">'+x[2]+'</p></div>'
      +(more?'<p class="r2b10-p r2b10-rc-more">'+fundsMore+'</p>':'')+'</article>';
  }).join('')+'</div>';
  var mt=[
    ['Resource','Food/Stone/Timber'],['Ruins','Spezialmaterialien, die es beim normalen Sammeln nicht gibt'],['Defence','Camp Funds'],['Engineering','Spezialteile (u.&nbsp;a. Wagen)'],
    ['Construction','liefert <b>keine</b> Materialien'],['Investment','Goldbarren'],['Location Recapture','senkt die Gegnerdichte']
  ];
  var invNote='<em>Goldbarren-Investitionsmission</em>, neu seit 2.01.00, 04.09.2026; laut questlog in den Stufen konservativ, kühn und aggressiv mit je zwei Varianten und einem Ertrag von 3–5, 3–7 bzw. 2–9 Goldbarren; Einsatz und Laufzeit nennen weder die Notes noch questlog.';
  var waysS='ressourcen quellen spenden carl dispatch missionen strongholds ruins defence engineering construction location recapture';
  h+='<article class="r2b10-mis cd-spot" data-s="'+cdEsc(_r2b10S(waysS,mt.map(function(x){return x.join(' ');}).join(' '),invNote,'Direktspende an die Vorratstruhe bei Carl Dispatch-Missionen Säubern feindlicher Strongholds die Beute landet automatisch im Camp-Lager Gespendete Items sind unwiederbringlich weg Nichts spenden was du noch für Crafting brauchst'))+'">'
    +'<h4>3 Wege ins Camp-Lager</h4>'
    +'<ol class="r2b10-ways"><li>Direktspende an die Vorratstruhe bei Carl</li><li>Dispatch-Missionen</li><li>Säubern feindlicher Strongholds: die Beute landet automatisch im Camp-Lager.</li></ol>'
    +'<h4>Missionstypen und was sie liefern</h4>'
    +'<dl class="r2b10-mt">'+mt.map(function(x){return '<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>';}).join('')+'</dl>'
    +'<p class="r2b10-p r2b10-dim r2b10-small">Investment: '+invNote+'</p>'
    +cdNote({h:'Gespendete Items sind <b>unwiederbringlich</b> weg. Nichts spenden, was du noch für Crafting brauchst.'},{kind:'miss',title:'Achtung'})
    +'</article>';

  /* 8 Kameraden */
  h+=_r2b10Sub('r2b10-c-crew','Kameraden: die harte Kopfzahl');
  var crewS='kameraden greymanes 37 rekrutieren a rumor in pflicht skills craftsman jeweler engineer cook explorer painter weaver contribution worker seal of devotion tristan flame knight mecha worker grey-0 chaya research';
  var must=['Craftsman','Jeweler','Engineer','Cook','Explorer','Painter','Weaver'],opt=['Escort','Farmer','Rancher','Fisherman','Smith','Logger','Miner'];
  var crewRows=[
    ['Obergrenze',{h:'<b>37 benannte Graumähnen</b> sind rekrutierbar '+_r2b10Tag('nur VULKK')+'. Fextralifes Artikel zum Greymane Camp nennt keine Gesamtzahl, und questlog führt keine Zählung der Kameraden. Späte Großmissionen binden 8–10 Personen gleichzeitig.'}],
    ['Rekrutieren',{h:'Über die <b>„A Rumor in/at …"-Quests</b> der Greymane-Reihen. Einige erscheinen im Journal als gewöhnliche Nebenquest und sind nicht als Greymane-Quest markiert.'}],
    ['Skillstufen',{h:'Hängen am Camp-Fortschritt: jeder Ausbau schaltet bessere Skills frei. Entsenden allein gibt <b>keine</b> Erfahrung.'}],
    ['Zusatzarbeiter',{h:'<b>Contribution Workers</b> über das Schlüsselitem <em>Siegel der Hingabe</em> (Tristan the Flame Knight, Flame Knights\' Castle / West-Demeniss; ab Kapitel 8): 4 Contribution Tokens pro Arbeiter, die nach Missionsende zurückkommen.'}],
    ['Unbegrenzt',{h:'<b>Grey-0 Mecha Workers</b> (ab Kapitel 10/11 über Marni\'s Steel Armory + <em>Chaya-Forschung</em> in Dewhaven Keep) lassen sich ohne bekanntes Limit bauen, je '+_r2b10Cost([['arm','5.000'],['wood','1.000'],['food','2.000'],['funds','10.000'],['crew','2','gebundene Kameraden']])+' Sie haben immer Miner-Skill. Damit löst sich der Kameraden-Engpass endgültig.'}],
    ['Ausfälle',{h:'Kameraden können „severely injured" werden und stehen bis zum Ablauf des Erholungs-Timers nicht für die Mindest-Kopfzahl zur Verfügung.'}]
  ];
  h+='<article class="r2b10-crew cd-spot" data-s="'+cdEsc(_r2b10S(crewS,'Pflicht-Skills Ohne sie startet die jeweilige Mission gar nicht',must.join(' '),'Rein ertragssteigernd (optional) sind',opt.join(' '),crewRows.map(function(r){return r[0]+' '+r[1].h;}).join(' ')))+'">'
    +'<div class="r2b10-crew-top"><div class="r2b10-crew-big"><b>37</b><span>benannte Greymanes rekrutierbar '+_r2b10Tag('nur VULKK')+'</span></div><div class="r2b10-crew-big"><b>8–10</b><span>Personen binden späte Großmissionen gleichzeitig</span></div></div>'
    +'<div class="r2b10-skills"><div><span class="r2b10-skills-l">Pflicht-Fähigkeiten <span class="r2b10-dim">(ohne sie startet die jeweilige Mission gar nicht)</span></span>'+cdChips(must.map(function(x){return {t:x,c:'red'};}))+'</div>'
    +'<div><span class="r2b10-skills-l">Rein ertragssteigernd <span class="r2b10-dim">(optional)</span></span>'+cdChips(opt)+'</div></div>'
    +cdFacts(crewRows.slice(1).filter(function(r){return r[0]!=='Unbegrenzt';}),{cls:'r2b10-crew-facts'})
    /* Feinschliff: Mecha Workers als eigenes Band, Kosten rechts statt mitten im Satz in einer schmalen Zelle */
    +'<div class="r2b10-mecha"><div class="r2b10-mecha-tx"><span class="r2b10-blk-t">Unbegrenzt</span><p class="r2b10-p"><b>Grey-0 Mecha Workers</b> (ab Kapitel 10/11 über Marni\'s Steel Armory + <em>Chaya-Forschung</em> in Festung Tauhafen) lassen sich ohne bekanntes Limit bauen. Sie haben immer Miner-Skill. Damit löst sich der Kameraden-Engpass endgültig.</p></div>'
    +'<div class="r2b10-mecha-cost"><span class="r2b10-blk-t">Kosten je Mecha Worker</span>'+_r2b10Cost([['arm','5.000'],['wood','1.000'],['food','2.000'],['funds','10.000'],['crew','2','gebundene Kameraden']])+'</div></div>'
    +'<p class="r2b10-p r2b10-dim r2b10-small">Fextralifes Artikel zum Graumähnen-Camp nennt keine Gesamtzahl, und questlog führt keine Zählung der Kameraden.</p>'
    +'</article>';

  /* 9 Wagenhandel */
  h+=_r2b10Sub('r2b10-c-trade','Wagenhandel: Stand Patch 2.07.03');
  h+=_r2b10Lead('Patch <b>1.16.00</b> (01.08.2026) hat den Handel vom Nebenschauplatz zur eigenen Wirtschaftsschleife ausgebaut. Alles hier Genannte stammt aus den offiziellen Patch-Notes oder aus namentlich genannten Guides; kursierende Gewinnzahlen aus Foren sind bewusst nicht aufgeführt, weil sie sich nicht überprüfen ließen.');
  var tr=[
    {t:'Freischalten',ico:'⚑',tone:'gold',lead:'Am Ende von Kapitel 2 nach dem Sieg über Kailok the Hornsplitter (game8).',chips:[{t:'Kapitel 2',i:'pin'},{t:'Brice + Arnold'}],
     b:'Für den Wagenbau per Dispatch braucht es <b>Brice</b> (Wagonmaster) und <b>Arnold</b> (Engineer) im Camp; gebaut wird an der <b>Wagner Drechselgut</b>. <span class="r2b10-dim">Die kursierenden Questnamen dazu sind unbestätigt, und die Guides sind sich über die Lage der Wagenwerkstatt uneins (Osten, Westen bzw. Nordosten).</span>'},
    {t:'Wagentypen',ico:'⛟',tone:'slate',lead:'Drei Stufen: Old Wagon, Freight Wagon, Trading Wagon (Steam-Guide).',chips:[{v:'3',t:'Stufen',c:'gold'},{t:'vierrädrige Zweigespanne'}],
     b:'Alle drei sind vierrädrige Zweigespanne. <span class="r2b10-dim">Die Spieldatenbank führt den ersten als <em>Abgenutzer Wagen</em>: derselbe Wagen, anderer Name. Angaben zu Bauzeit, Wendigkeit oder erhöhter Banditen-Anziehung kursieren, stehen aber in keiner belastbaren Quelle.</span>'},
    {t:'Kreislauf',ico:'↻',tone:'ok',lead:'Ware verpacken → auf den Wagen laden → zu einem Handelsposten fahren → verkaufen → vor Ort billig einkaufen und die Rückfahrt nutzen.',chips:[{v:'100',t:'Copper je Stück',c:'gold'},{v:'1.000 : 1',t:'aus Camp-Ressourcen'},{t:'unumkehrbar',c:'red'}],
     b:'Verpackt wird bei <b>Carl</b> für <b>100 Kupfer je Stück</b>, aus Camp-Ressourcen im Verhältnis <b>1.000 zu 1</b> (PC Gamer). Verpacken ist <b>unumkehrbar</b>.'},
    {t:'Neu mit 1.16: Posten, Preise, Mengen, Karte',ico:'✦',tone:'gold',lead:'133 neue Handelsposten, 7 regionale Wagenwerkstätten, Königliche Handelsposten zahlen das Vierfache.',chips:[{v:'133',t:'neue Posten',c:'gold'},{v:'×4',t:'Königliche Posten',c:'ok'},{v:'7',t:'Wagenwerkstätten'}],
     b:'<ul class="r2b10-ul"><li><b>133 neue Handelsposten</b>, die aber erst nach Abschluss der zugehörigen Händlergilden-Quests oder nach Beseitigung der Bedrohung in der Umgebung erscheinen. <b>7 regionale Wagenwerkstätten</b> (Hernand, Demeniss, Delesyia, Pailune, Tommaso, Urd\'avah, Varnia) verpacken und beladen jetzt auch unterwegs.</li>'
      +'<li><b>Königliche Handelsposten zahlen das Vierfache von vorher</b>, und der Wagen verschwindet dort nach der Lieferung nicht mehr. Seit Patch 2.07.02 (17.12.2026) öffnen sie alle 3 statt 7 Tage, dann alle freigeschalteten Höfe zugleich. Schwer erreichbare Posten werfen mehr ab. Dafür sinkt der Preis, wenn du an einem Ort zu viel derselben Ware ablädst: Eine einzige Dauerroute trägt nicht mehr.</li>'
      +'<li>Die <b>Mindestmenge von 25</b> ist weg, es lässt sich einzeln verkaufen. Verpackte Waren stapeln je nach Preis bis <b>10 oder 100</b> (vorher überall 50), unverpackte bis 5 oder 50. Waren lassen sich zwischen Pferd und Wagen umladen. <b>Mehr Verlust</b> beim Zurückholen des Pferdes und beim Zerstören des Wagens.</li>'
      +'<li>Ein eigener <b>Handels-Tab auf der Karte</b> zeigt Posten, Königliche Posten, Werkstätten und Wagenwege, filtert nach Ware, nennt Marktpreise und den <b>durchschnittlichen Kaufpreis</b>. Erst damit lässt sich Gewinn überhaupt sauber rechnen.</li></ul>'},
    {t:'Kartenfix 1.17',ico:'⌖',tone:'ice',lead:'Patch 1.17.00 (07.08.2026) behebt eine fehlerhafte Darstellung der Handelsrouten auf der Karte.',chips:[{t:'1.17.00'},{t:'Wagenwege neu prüfen',c:'warn'}],
     b:'<span class="r2b10-dim">Worin der Fehler bestand, sagen die offiziellen Notes nicht. Wer sich bislang auf angezeigte Wagenwege verlassen hat, sollte sie nach dem Patch neu prüfen.</span>'},
    {t:'Bank und Anleihen',ico:'⛁',tone:'gold',lead:'Goldbarren bringen Zinsen, seit 1.16 auf ±40 Barren je Ausschüttung gedeckelt.',chips:[{v:'±40',t:'Barren Deckel',c:'gold'},{v:'10',t:'Anleihen für den Tresorraum'}],
     b:'Neu sind der <b>Tresorraum der Anleihebank</b> (Investition ab 10 eingezahlten Anleihen) und der <b>Anleihen-Laden</b> für seltene Gegenstände. <span class="r2b10-dim">Ob Anleihen für 10 Goldbarren gekauft oder gegen 10 eingetauscht werden, ist aus dem offiziellen Wortlaut nicht eindeutig, im Spiel prüfen.</span> Getrennt davon gibt es seit 2.01.00 (04.09.2026) die <b>Entsendungsmission „Goldbarren-Investitionsmission“</b>: Sie läuft über die Entsendung und liefert Goldbarren als Belohnung, nicht über die Bank.'},
    {t:'Trophäe The Golden Merchant',ico:'♛',tone:'gold',lead:'Hängt an den fünf Handels-Herausforderungen, durch 1.16 spürbar leichter.',chips:[{v:'5',t:'Herausforderungen'},{v:'300.000',t:'Camp Funds durch Handel',c:'gold'}],
     b:'Die fünf heißen <em>Reisender mit Eichenfässern</em>, <em>Regenbogenmähne</em>, <em>Geheimnisvoller Schmuckladen</em>, <em>Im Auftrag der goldenen Krone</em> (je eine Lieferung an die Königshöfe von Hernand, Demeniss, Varnia und Delesyia) und <em>Magnat der Goldenen Wüste</em>. Patch 1.16.00 hat sie nicht angefasst, macht sie aber spürbar leichter, vor allem <em>Magnat der Goldenen Wüste</em> (300.000 Camp Funds durch Handel) profitiert von den vervierfachten Preisen.'},
    {t:'Bekannter Fehler: Bank-Investment',ico:'⚠',tone:'red',lead:'Der Timer beim Bank-Investment bleibt gelegentlich auf „REFRESHING" stehen.',chips:[{t:'seit April 2026',c:'red'},{t:'nur Community-Meldungen'}],
     b:'Das ist <b>nicht</b> neu und stammt nicht aus 1.16: Meldungen dazu gibt es seit April 2026, und der Fehler besteht nach dem Patch fort. <span class="r2b10-dim">Offiziell war dieselbe Anzeige schon in Patch 1.02.00 (Nachtrag vom 04.04.2026, 05:00 UTC) als behoben gemeldet („bank investment refresh time would remain stuck in the Refreshing state“); ob der Fehler danach wieder auftrat oder nur ein Teilfall behoben wurde, ist ungeklärt. Stand 29.10.2026: Der Punkt steht weder in der offiziellen Known-Issues-Liste (Stand 21.09.2026, 10 Punkte) noch in den Notes von 1.16.02 bis 2.04.00, weder als offener noch als behobener Punkt. Patch 2.04.00 behebt nur einen anderen Bankfehler (beim ersten Öffnen eines Banktresors fehlte die Oberfläche zum Ändern der Investitionsstrategie). Belegt ist der Fehler nur durch Community-Meldungen; eine namentlich genannte Quelle führt dieses Wiki nicht.</span>'}
  ];
  var trS='wagenhandel handel trading wagon handelsposten trading post koeniglicher königlicher royal wagenwerkstatt wagon workshop brice arnold carl verpacken handelswaren kailok hornsplitter goldleaf guildhouse anleihen bonds bank handels-tab karte handelsrouten trade routes kartenfix 1.17';
  h+='<div class="cd-folds">'+tr.map(function(x,i){
    return cdFold({id:'r2b10-tr'+i,title:x.t,lead:x.lead,icon:x.ico,tone:x.tone,chips:x.chips,body:'<p class="r2b10-p">'+x.b+'</p>',s:_r2b10S(trS,x.t,x.lead,x.b)});
  }).join('')+_thKarten('handel')+'</div>';

  /* 10 Umzug nach Pailune */
  h+=_r2b10Sub('r2b10-c-pailune','Finale Stufe: Umzug nach Pailune');
  h+=_r2b10Lead('Nach Kapitel 7 „Homecoming" (Pailune von Ludvig befreit) öffnet die Mission <b>Wiederaufbau von Pailune</b> (in questlog Teil der Quest „Hoffnung aus der Asche“). Sechs Schritte: die Vorbereitung (<em>Mach dich bereit, Pailune wieder aufzubauen</em>) und fünf Bauprojekte; PowerPyx zählt sie als sechs Expeditionen, die bei Ross mit dem Ziel Pailune gestartet werden.');
  var pj=[
    ['Vorbereitung',[['stone','1K'],['wood','1K','Wood'],['food','1K'],['funds','10K','Money']]],
    ['Pailune Council',[['arm','1,3K','Armor'],['stone','3,5K'],['wood','3,5K','Wood'],['food','2,8K'],['funds','132K','Money']]],
    ['Institute of Pailune',[['stone','3K'],['wood','3K','Wood'],['food','35K'],['funds','75K','Money']]],
    ['Infirmary',[['arm','1,2K','Armor'],['stone','13K'],['wood','18K','Wood'],['food','3,5K'],['funds','65K','Money']]],
    ['Barracks',[['arm','20K','Armor'],['stone','1,5K'],['wood','2K','Wood'],['food','2,5K'],['funds','65K','Money']]],
    ['Trading Post',[['arm','2,4K','Armor'],['stone','1,5K'],['wood','2,5K','Wood'],['food','2,5K'],['funds','170K','Money']]]
  ];
  var pjSum=[['arm','24,9K','Armor'],['stone','23,5K'],['wood','30K','Wood'],['food','47,3K'],['funds','517K','Money']];
  var pjNote='Kosten laut PowerPyx (Einzelquelle, Stand 26.07.2026, also vor Patch 1.18.00; „Armor“ und „Money“ sind die Begriffe der Quelle, im Trophäen-Eintrag <em>Proud Returnee</em> als Camp-Mittel geführt; die Summe der Einzelposten stimmt mit der Gesamtangabe überein).';
  var pjTxt=pj.map(function(p){return p[0]+' '+p[1].map(function(c){return c[1]+' '+(c[2]||R2B10_RES[c[0]][0]);}).join(', ');}).join(' · ');
  h+='<article class="r2b10-pj cd-spot cd-scened" style="--cd-acc:var(--pl,'+(cdTone({region:'Pailune'})||'var(--cd-fx-spirit)')+')" data-s="'+cdEsc(_r2b10S('umzug pailune relocation reconstructing pailune council institute infirmary barracks trading post powerpyx kosten armor money stone wood food',pjTxt,'zusammen',pjNote))+'">'
    +cdScene(['reg-pailune'],{region:'Pailune',glyph:'⛫',w:50})
    +'<h4>Bauprojekte und Kosten '+_r2b10Tag('einquellig','gold')+'</h4>'
    +'<ol class="r2b10-pj-list">'+pj.map(function(p,i){return '<li><span class="r2b10-pj-n"><span aria-hidden="true">'+i+'</span>'+cdEsc(deT(p[0]))+'</span>'+_r2b10Mx(p[1])+'</li>';}).join('')
    +'<li class="is-sum"><span class="r2b10-pj-n"><span aria-hidden="true">Σ</span>Zusammen</span>'+_r2b10Mx(pjSum)+'</li></ol>'
    +'<p class="r2b10-p r2b10-dim r2b10-small">'+pjNote+'</p></article>';
  var pl=[
    {t:'Umzug: The Return Home',ico:'⛫',tone:'ice',lead:'Mission The Return Home (in questlog Teil der Quest „Homeward“), gestartet bei Serkis in Hernand.',chips:[{t:'Serkis, Hernand',i:'pin'},{t:'Epilog nötig'}],
     b:'Voraussetzung: Howling Hill voll ausgebaut, Pailune komplett wiederaufgebaut, Hauptstory inklusive Epilog durch.'},
    {t:'Gewinn',ico:'✦',tone:'ok',lead:'Privatlager 640 → 1.000 Slots (nur so erreichbar).',chips:[{v:'1.000',t:'Slots',c:'gold'},{v:'32',t:'Saatgut'},{v:'35',t:'Tiere'}],
     b:'<em>Spacious Pailunese House</em>, Farm 32 Saatgut, Ranch 35 Tiere, spezielle Kochwerkzeuge, Abyss-Nexus in Pailune, Trophäe <em>Proud Returnee</em>. Questbelohnung von <em>Die Rückkehr nach Hause</em> laut questlog: Sentinel of Tenacity Helm, Slave\'s Cloth Boots, Private Storage.'},
    {t:'Preis',ico:'⚖',tone:'warn',lead:'Optional, aber praktisch irreversibel (nur per Save-Rollback).',chips:[{t:'irreversibel',c:'red'},{t:'seit 1.16 entschärft',c:'ok'}],
     b:'In der Nähe fehlen Goldleaf Trading Center und Royal Trading Post; keine neuen Händler. Wer bleibt, deckelt sein Lager dauerhaft bei 640. <b>Seit Patch 1.16.00 entschärft:</b> Die Notes nennen ausdrücklich einen neuen <b>Händler am Pailuner Handelsposten</b>, und Pailune ist einer der 7 Standorte mit <b>Wagenwerkstatt</b> (Verpacken und Beladen vor Ort). Ein Königlicher Handelsposten in Pailune ist damit allerdings <em>nicht</em> belegt.'},
    {t:'Vorher erledigen',ico:'☑',tone:'red',lead:'Manuell speichern, Feldfrüchte ernten, Dispatches abbrechen.',chips:[{t:'manuell speichern',c:'red'},{t:'Feldfrüchte ernten',c:'warn'}],
     b:'<b>Manuell speichern.</b> Alle Feldfrüchte ernten (gehen sonst verloren, offizieller Ingame-Warnhinweis), Ranch-Tiere entfernen, <b>alle laufenden Dispatches abbrechen</b> (Kameraden müssen im Camp stehen), offene Händler-Requests abschließen. Es gibt Community-Berichte über einen Bug mit Schwarzbild und verschwundenem Camp.'},
    {t:'Bug-Historie: Pailune-NPCs',ico:'⚠',tone:'red',lead:'Harry’s, Lola’s und Gunter’s Request vor dem Umzug abschließen.',chips:[{t:'1.03.00'},{t:'1.04.00'},{t:'1.05.00'}],
     b:'Pearl Abyss meldet in den Patchnotes zu <b>1.03.00</b> (11.04.2026) wörtlich: „Fixed an issue where Gunter (Equipment vendor), Harry (Blacksmith), Bronton (Stablekeep), and Lola (Seamstress) in Pailune would be replaced by different NPCs after a certain quest.“ Nachgeschoben wurde in <b>1.04.00</b> (23.04.2026) „…a certain Pailune merchant NPC would not appear in some save files“ und in <b>1.05.00</b> (02.05.2026) „…certain NPCs would be placed in awkward spots in Pailune“. Trotzdem meldeten Spieler noch am 12./13.04.2026 fehlende oder ersetzte NPCs; eine bestätigte Entwarnung gibt es bis heute (Stand 22.08.2026) weder in den Notes bis 1.18.02 noch in der Community. Der Fix wirkt vermutlich nicht rückwirkend auf Spielstände, in denen der Bug schon ausgelöst war. <b>Deshalb weiterhin vorsichtshalber:</b> Harry’s, Lola’s und Gunter’s Request vor dem Umzug (Quest „The Return Home“) abschließen. Bronton hat keine eigene Request.'}
  ];
  var plS='umzug pailune relocation reconstructing pailune council institute infirmary barracks trading post the return home serkis 1000 slots irreversibel feldfruechte feldfrüchte ernten speichern';
  h+='<div class="cd-folds">'+pl.map(function(x,i){
    return cdFold({id:'r2b10-pl'+i,title:x.t,lead:x.lead,icon:x.ico,tone:x.tone,chips:x.chips,body:'<p class="r2b10-p">'+x.b+'</p>',s:_r2b10S(plS,x.t,x.lead,x.b)});
  }).join('')+'</div>';

  /* 11 Verwechslungen */
  h+=_r2b10Sub('r2b10-c-mix','Häufige Verwechslungen');
  var mx=[
    ['Privatlager','↔','Haus-Lagermöbel','Das <b>Privatlager</b> (Truhe im Zelt) wächst mit dem Camp-Ausbau: 240 → 1.000 Slots. Die <b>Haus-Lagermöbel</b> kamen mit Patch 1.04.00 und sind davon <b>unabhängig</b> (Kauf bzw. Quest): Sturdy Gatherables Chest 1.000 · Collectibles Chest 1.000 · Wardrobe je 100 (max. 1.000) · Kuku Cooler 40 / Enhanced 330.','privates lager private storage camp truhe zelt 240 1000 slots haus housing kuku cooler wardrobe collectibles chest sturdy gatherables'],
    ['Camp-Ausbau','↔','Haus','Das Haus ist ein eigenes System (freigeschaltet über <em>Ein erster Schritt zum Wiederaufbau</em> + <em>Luke\'s Request</em>). Gekoppelt ist nur die <b>Layout-Auswahl</b>: „Select House" (Patch 1.04.00) gibt Compact → Standard → Spacious → Spacious Pailunese je nach Ausbaustand frei.','haus housing select house compact standard spacious pailunese layout lukes request getrennt'],
    ['Lager-Slots','↔','Inventar-Slots','Die 27 <b>Aufträge der Graumähnen</b> geben je einen Medium Bag (+3 <b>Inventar</b>-Plätze, max. +81). Das hat mit dem Camp-Lager nichts zu tun.','greymane commissions 27 medium bag 81 inventar slots nicht camp lager'],
    ['„For a Better Tomorrow"','≠','Ausbau','Eine separate <b>Spendenreihe</b> für Greymane-Contribution, keine Ausbaustufe. Die Stufenbeträge (bis 5.000 Silver / 50.000 Provisions / 25.000 Timber / 25.000 Stone / 12.500 Waffen) stehen laut Spieldatenbank (questlog) im Fraktionseintrag der Greymanes; Forenposts nennen teils abweichende Werte.','for a better tomorrow spendenreihe contribution keine ausbaustufe'],
    ['Contribution Tokens','≠','Ausbau-Währung','Sie zahlen im Contribution-Shop bei Carl und dienen als rückerstattbare Kaution (4 pro Contribution Worker).','greymane contribution tokens keine ausbau waehrung währung shop carl kaution'],
    ['Cloudcart','≠','Ausbau-Belohnung','Der Heißluftballon hängt <b>nicht</b> am Camp-Level, sondern an ≥5 Kameraden (einer mit Engineering-Skill) und dem Bauplan aus dem Rätsel in Glenbright Manor; gebaut wird er am Emberwind Workshop.','cloudcart heissluftballon kein camp ausbau unlock emberwind workshop glenbright manor engineering']
  ];
  h+='<div class="r2b10-mix">'+mx.map(function(x){
    return '<article class="r2b10-mx cd-spot" data-s="'+cdEsc(_r2b10S(x[4],x[0],x[2],x[3]))+'"><h4><span>'+x[0]+'</span><i class="r2b10-mx-op'+(x[1]==='≠'?' is-ne':'')+'" aria-label="'+(x[1]==='≠'?'ist nicht':'verglichen mit')+'">'+x[1]+'</i><span>'+x[2]+'</span></h4><p class="r2b10-p">'+x[3]+'</p></article>';
  }).join('')+'</div>';
  var alc='<b>Nein, es gibt keins.</b> Nachrecherche 22.08.2026: Im Datamine der Spielversion 1.18.01 existiert keine solche Station, und die In-Game-Beschreibung <em>jeder</em> Alchemie-Formel lautet „A formula to craft … using a cauldron“. Die offiziellen Patch Notes kennen als Camp-Station die <b>Werkbank</b> (seit 1.12.00), kein Labor. Behauptet wurde das Labor ursprünglich nur von <b>KeenGamer</b>; alle weiteren Fundstellen sind wortgleiche Übernahmen davon. Ein Spieler mit ausgebautem Camp widerspricht ausdrücklich. <b>Konsequenz:</b> Die beiden Rezepte, die im Wiki an dieser Station hingen („Angriffstempo Potion“, „Spirit Gauge Restore Potion“), sind am 22.08.2026 <b>entfernt</b> worden. Sie tauchen in keiner unabhängigen Rezeptliste auf. Belegt ist stattdessen der <b>Cauldron</b> als Möbelstück: 48 Silver bei Vincent (Furniture Shop, Timberham Sawmill), nach dem „Furniture Supply Contract“ auch bei Conrad im Camp; dazu zwei kostenlose Cauldrons in der Welt (Hernand, Pororin Village). Aufgestellt wird er im eigenen Haus.';
  h+='<div class="cd-folds r2b10-mix-fold">'+cdFold({id:'r2b10-alchemy',title:'Alchemy Lab im Camp?',lead:'Nein, es gibt keins. Belegt ist stattdessen der Cauldron als Möbelstück.',icon:'⚗',tone:'red',
    chips:[{t:'widerlegt',c:'red'},{v:'48',t:'Silver für den Cauldron',c:'gold'}],body:'<p class="r2b10-p">'+alc+'</p>',
    s:_r2b10S('alchemy lab alchemielabor camp cauldron vincent conrad kessel timberham widerlegt',alc)})+'</div>';

  /* 12 Patches */
  h+=_r2b10Sub('r2b10-c-patch','Was Patches am Camp geändert haben');
  var pt=[
    ['1.00.03','','Privatlager überhaupt erst eingeführt (Maximum damals 240 Slots).','patch 1.00.03 private storage eingefuehrt eingeführt 240 slots'],
    ['1.01.00','','Lagertruhe an ihren heutigen Standort im Zelt beim eigenen Bett verlegt.','patch 1.01.00 lagertruhe zelt standort'],
    ['1.02.00','04.04.2026','<b>Maßgeblich für alle Slot-Zahlen:</b> Lagerkapazität an den Ausbaustand gekoppelt (240 → max. 1.000 über 5 Stufen). Abyss-Nexus in Pailune ergänzt.','patch 1.02.00 private storage an camp ausbau gekoppelt 240 1000 abyss nexus pailune',1],
    ['1.03.00','11.04.2026','Bedienung des Greymane Camps verbessert; im Pailune-Camp bessere NPC-Erreichbarkeit und größere Farm-/Ranch-Flächen. <b>Fix</b> für den NPC-Austausch (Gunter, Harry, Bronton, Lola).','patch 1.03.00 pailune camp npcs erreichbar farm ranch flaechen flächen gunter harry bronton lola fix'],
    ['1.04.00 / 1.04.02','','Brunnen in Howling Hill; „Select House"-Option; Privatlager nach dem Umzug als platzierbares Möbelstück; Hausmöbel überstehen Ausbau und Umzug; <b>Greymane Contribution Shop bei Carl</b>.','patch 1.04.00 1.04.02 well brunnen howling hill select house private storage moebel möbel contribution shop carl'],
    ['1.05.00','','Minimap zeigt eigene Pets im Greymane Camp.','patch 1.05.00 minimap pets camp verletzung timer'],
    ['1.08.00','','Teich (Pond) in Howling Hill und im Pailune-Camp, über eine eigene Bau-Mission, außerhalb der fünf Ausbaustufen.','patch 1.08.00 pond teich howling hill pailune bau mission'],
    ['1.10.00','','Contribution Shop offiziell in „Contribution Office" umbenannt, Manager in „Contribution Assessor".','patch 1.10.00 contribution office assessor umbenannt'],
    ['1.12.00','19.06.2026','Workstation u.&nbsp;a. im Greymane Camp; Außendekoration ums Haus; Fix für falsch angezeigte Ressourcenmengen beim Spenden; Crash-Fix beim Camp-Ausbau mit Damiane/Oongka.','patch 1.12.00 workstation aussendekoration 58 hausgegenstaende hausgegenstände crash fix damiane oongka camp funds ressourcenmengen'],
    ['1.11.00 / 1.13.00','','Keine Änderungen am Ausbausystem. 1.11 betrifft Pets (max. 50 gleichzeitig im Camp), 1.13 nur einen Housing-Bugfix.','patch 1.11.00 1.13.00 keine aenderungen änderungen camp ausbau pets 50 housing fix'],
    ['1.18.00','15.08.2026','Forschung wird nicht mehr mit Silber, sondern mit <b>Camp-Mitteln</b> bezahlt. Kosten und Umrechnungskurs nennen die offiziellen Notes nicht.','patch 1.18.00 forschung camp mittel camp funds silber umgestellt'],
    ['2.00.00','25.08.2026','Die <b>Demeniss-Kettensäge</b> (Demenissian Chainsaw) kann im Camp gespendet werden. Die englischen Notes sagen genauer: „can now be donated as camp weapons“, vermutlich also als Camp-Ressource Armaments (Lesart des Wikis, nicht ausdrücklich belegt); eine Gegenleistung nennen die Notes nicht. Die Spenden-Mission „Reliable Arms“ der Reihe „For a Better Tomorrow“ verlangt laut questlog „spare equipment“, ob die Kettensäge dafür zählt, nennen die Notes nicht. In 2.01.00 steht dazu nichts.','patch 2.00.00 demeniss kettensaege kettensäge chainsaw camp spenden'],
    ['2.01.00','04.09.2026','Silberspenden bringen die <b>zehnfache Menge Camp-Mittel</b>. Neue Entsendungsmission <b>„Goldbarren-Investitionsmission“</b>. Der Wert zum Abschluss der Camp-Spendenmission war niedriger angesetzt als angegeben (behoben, Richtung der Korrektur unklar). Im Graumähnen-Camp wurde das Haus nicht geladen (behoben).','patch 2.01.00 silber spenden zehnfach camp mittel goldbarren investitionsmission entsendung spendenmission',1],
    ['2.02.00','11.09.2026','Die Wohnfunktion wurde nicht freigeschaltet, wenn das Banner im Howling-Hill-Camp bei vollem Inventar aufgestellt wurde (behoben).','patch 2.02.00 wohnfunktion banner howling hill camp inventar'],
    ['2.03.00','18.09.2026','Kampf-Entsendungen wurden abgebrochen, wenn nach dem Entsenden gespeichert und neu geladen wurde (behoben).','patch 2.03.00 kampf entsendung speichern laden abbruch']
  ];
  h+='<div class="cd-folds">'+cdFold({id:'r2b10-patches',title:'Patch-Verlauf des Camps',lead:'Von der Einführung des Privatlagers (1.00.03) bis zu den Entsendungs-Fixes in 2.03.00.',icon:'⟲',tone:'violet',
    chips:[{v:String(pt.length),t:'Einträge',c:'violet'},{t:'1.00.03 bis 2.03.00'},{t:'1.02.00 maßgeblich für Slots',c:'gold'}],
    s:_r2b10S('patch verlauf camp',pt.map(function(x){return x.join(' ');}).join(' ')),
    body:function(){return '<ol class="r2b10-tl">'+pt.map(function(x){return '<li class="'+(x[4]?'is-key':'')+'" data-s="'+cdEsc(_r2b10S(x[3],x[0],x[1],x[2]))+'"><span class="r2b10-tl-v"><b>'+x[0]+'</b>'+(x[1]?'<span>'+x[1]+'</span>':'')+'</span><p class="r2b10-p">'+x[2]+'</p></li>';}).join('')+'</ol>';}})+'</div>';

  /* 13 Quellen */
  h+='<p class="r2b10-src">Recherche gegen 116 Quellen, jede Angabe adversarial gegengeprüft: offizielle Pearl-Abyss-Patch-Notes (1.00.03–2.03.00), spielinterner Guide-Eintrag 804 „Camp Expansion", Datamine-IDs '+cdKey('graymane_expandcamp_lv1–lv4')+', game8, Fextralife, PowerPyx, VULKK, method.gg, PC Gamer, VGC, GameRant, KeenGamer sowie Steam-Diskussionen. <b>Bewusst offen gelassen:</b> Kosten und Dauer der 3. Ausbaustufe (in keiner Quelle beziffert), die Kosten der 4. Stufe (einquellig, Währungseinheit strittig), die Kosten der fünf Pailune-Bauprojekte, die exakte Zuordnung der Slot-Zahlen zu den einzelnen Questreihen sowie die deutschen In-Game-Namen der Questreihen. Markierungen: '+_r2b10Tag('unbelegt','red')+' = keine belastbare Quelle, '+_r2b10Tag('einquellig','gold')+' = nur eine Quelle, '+_r2b10Tag('strittig')+' = Quellen widersprechen sich.</p>';
  root.innerHTML=h;
}

/* ---- Entwaffnen ---- */
function renderDisarm(){
  var root=document.getElementById('r2b10-disarm'),hero=document.getElementById('r2b10-disarm-hero');if(!root)return;
  var h='';
  if(hero)hero.innerHTML=cdHero({kicker:'Kampfmechanik',title:'Entwaffnen',sub:'Ein Shield Bash Counter, kein separater Skill-Tree-Eintrag nötig. Entwaffnete Gegner kämpfen auf Fäusten weiter und verlieren jede Block-Option.',
    scene:{keys:['disarm']},glyph:'⛨',tone:'red',stats:[[4,'Schritte'],[3,'Farm-Spots'],[3,'Core-Stufen']]});

  /* Setup */
  h+='<h3 id="da-setup" class="sub-t" style="scroll-margin-top:72px">Setup &amp; Voraussetzungen</h3>';
  h+=_r2b10Lead('Einzige Voraussetzung: <strong>Einhandwaffe + kleiner Rundschild</strong>. Turmschilder funktionieren nicht.');
  var su=[
    ['⚔','Waffe','Einhandwaffe (Schwert, Axt, etc.)','ok','Pflicht'],
    ['⛨','Schild','Kleiner Rundschild. Turmschilder können keinen Shield Bash ausführen','ok','Pflicht'],
    ['✦','Skill nötig?','Nein: Basismechanik ohne Skill-Invest','slate','Nein'],
    ['☗','Gegnertyp','Menschgroße Humanoids mit Schild + Einhandwaffe, kein aktiver Super Armor','gold','Ziel'],
    ['☠','Bosse?','Nein: kein Boss kann entwaffnet werden','red','Nein']
  ];
  h+='<div class="r2b10-setup">'+su.map(function(x){
    var c=x[3]==='ok'?'var(--cd-ok)':x[3]==='red'?'var(--red)':x[3]==='gold'?'var(--gold)':'var(--slate)';
    return '<article class="r2b10-su cd-spot" style="--c:'+c+'" data-s="'+cdEsc(_r2b10S('setup voraussetzung anforderung entwaffnen disarm',x[1],x[2]))+'"><i class="cd-g r2b10-su-g" aria-hidden="true">'+x[0]+'</i><span class="r2b10-su-k">'+cdEsc(deT(x[4]))+'</span><h4>'+cdEsc(deT(x[1]))+'</h4><p>'+cdEsc(deT(x[2]))+'</p></article>';
  }).join('')+'</div>';

  /* Schritte */
  h+='<h3 id="da-steps" class="sub-t" style="scroll-margin-top:72px">Schritt-für-Schritt</h3>';
  var steps=[
    {t:'Schild hochhalten',k:[['Controller','L1 / LB','gedrückt halten'],['PC','Ctrl','gedrückt halten']],d:'',hold:1},
    {t:'Schlag auf Schild abwarten',k:[],d:'Warten bis ein feindlicher Nahkampfangriff am Schild landet: man hört ein metallisches Klang-Geräusch. Fernkampfattacken triggern es nicht.',hold:1},
    {t:'Heavy Attack drücken (Schild noch halten!)',k:[['Controller','R2 / RT'],['PC','RMB']],d:'Wichtig: <strong>L1/Ctrl weiter gedrückt halten</strong>, loslassen bricht den Bash ab.',hold:1},
    {t:'Waffe aufheben',k:[],d:'Waffe fällt auf den Boden: normaler Loot-Pickup per Interaktionstaste. Waffe landet dauerhaft im Inventar.'}
  ];
  h+='<div class="r2b10-combo cd-spot" data-s="'+cdEsc(_r2b10S('schritt anleitung schild hochhalten l1 lb ctrl heavy attack r2 rt rmb waffe aufheben shield bash',steps.map(function(s){return s.t+' '+s.k.map(function(k){return k.join(' ');}).join(' ')+' '+s.d;}).join(' ')))+'">'
    +'<ol class="r2b10-combo-l">'+steps.map(function(s,i){
      return '<li class="r2b10-cs'+(s.hold?' is-hold':'')+'"><span class="r2b10-cs-n" aria-hidden="true">'+(i+1)+'</span><h4>'+s.t+'</h4>'
        +(s.k.length?(function(){
          /* Feinschliff: gleicher Zusatz an allen Tasten ("gedrückt halten") einmal als Halte-Marke statt je Zeile */
          var same=s.k[0][2]&&s.k.every(function(k){return k[2]===s.k[0][2];});
          return '<div class="r2b10-keys">'+s.k.map(function(k){return '<span><small>'+k[0]+'</small>'+cdKey(k[1])+(k[2]&&!same?'<em>'+k[2]+'</em>':'')+'</span>';}).join('')+'</div>'
            +(same?'<span class="r2b10-hold-tag"><i aria-hidden="true"></i>'+s.k[0][2]+'</span>':'');
        })():'')
        +(s.d?'<p class="r2b10-p">'+s.d+'</p>':'')+'</li>';
    }).join('')+'</ol>'
    +'<div class="r2b10-hold" aria-hidden="true"><span>Schild durchgehend halten '+cdKey('L1 / LB')+' '+cdKey('Ctrl')+'</span></div></div>';

  /* Nutzen */
  h+='<h3 id="da-use" class="sub-t" style="scroll-margin-top:72px">Was mit entwaffneten Waffen machen?</h3>';
  var us=[
    ['⛁','Verkaufen','~6–7 Silber','pro Waffe beim Händler','var(--gold)',''],
    ['◈','Abyss Core extrahieren','kostenlos','Bei einer Hexe kostenlos extrahieren, dann leere Waffe verkaufen: beste Nicht-Boss-Quelle für Cores','var(--violet)','Beste Nicht-Boss-Quelle'],
    ['⚒','Refinement-Material','1 von 2','Zwei gleiche Nicht-Unique-Waffen beim Schmied: eine wird als Craft-Material verbraucht (ersetzt Erz/Holz)','var(--cd-fx-ice)','']
  ];
  h+='<div class="r2b10-use">'+us.map(function(x){
    return '<article class="r2b10-us cd-spot'+(x[5]?' is-top':'')+'" style="--c:'+x[4]+'" data-s="'+cdEsc(_r2b10S('nutzung entwaffnete waffen',x[1],x[2],x[3]))+'">'
      +'<div class="r2b10-us-hd"><i class="cd-g" aria-hidden="true">'+x[0]+'</i><h4>'+cdEsc(deT(x[1]))+'</h4>'+(x[5]?cdChip({t:x[5],c:'violet'}):'')+'</div>'
      +'<b class="r2b10-us-v">'+cdEsc(deT(x[2]))+'</b><p class="r2b10-p">'+cdEsc(deT(x[3]))+'</p></article>';
  }).join('')+'</div>';

  /* Farm-Spots */
  h+='<h3 id="da-farm" class="sub-t" style="scroll-margin-top:72px">Beste Farm-Spots</h3>';
  var fs=[
    {n:'Spire of Frost',reg:'Demeniss',regT:'Demeniss (SO)',drop:'Streitkolben mit Abyss Cores',note:'Bester früher Farm-Loop. Schild+Schwert-Soldaten. Alle 5 s ein Bash möglich.',ph:['Früh','ok'],keys:['reg-demeniss']},
    {n:'Icewatch Altar',reg:'Pailune',regT:'SW Forebearer\'s Barrens (Pailune/Crimson Desert-Grenze)',drop:'Abyss Cores höherer Stufe',note:'Mid-Late Game. Höhere Core-Rate als Hernand/Pailune.',ph:['Mid-Late','violet'],keys:['reg-pailune','reg-crimson-desert']},
    {n:'Südlichstes Lager: Spire of Frost',reg:'Demeniss',regT:'Demeniss',drop:'Bogen- und Schild-Gegner',note:'Kein Freeze-Angriff: sicherer Einstieg in den Farm-Loop.',ph:['Einstieg','ice'],keys:['reg-demeniss']}
  ];
  h+='<div class="r2b10-farm">'+fs.map(function(x,i){
    return '<article class="r2b10-fs cd-spot cd-scened" style="--cd-acc:'+(cdTone({region:x.reg})||'var(--red)')+'" data-s="'+cdEsc(_r2b10S('farm spot fundort region drop hinweis',x.n,x.regT,x.drop,x.note))+'">'
      +cdScene(x.keys,{region:x.reg,glyph:'⛨',w:58})
      +'<span class="r2b10-fs-rank" aria-hidden="true">'+(i+1)+'</span>'
      +'<h4>'+cdEsc(deT(x.n))+'</h4>'
      /* Feinschliff: Ort als ruhige Zeile mit Pin (lange Ortsangaben brachen als zweizeilige Pille), Phase als Chip */
      +'<div class="r2b10-fs-meta">'+cdChip({t:x.ph[0],c:x.ph[1]})+'<span class="r2b10-fs-loc">'+cdIcon('pin')+'<span>'+cdEsc(deT(x.regT))+'</span></span></div>'
      +'<div class="r2b10-fs-drop"><span>Drop</span><b>'+cdEsc(deT(x.drop))+'</b></div>'
      +'<p class="r2b10-p">'+cdEsc(deT(x.note))+'</p></article>';
  }).join('')+'</div>';

  /* Cores */
  h+='<h3 id="da-cores" class="sub-t" style="scroll-margin-top:72px">Entwaffnen Abyss Cores (Passive)</h3>';
  var co=[['Disarm I','Passiver Gear-Bonus: verbessert Entwaffnungs-Verhalten (Slot in Waffe/Rüstung)'],['Disarm II','Höhere Stufe desselben Core-Typs'],['Disarm III','Maximale Stufe: Fextralife Wiki für genaue Werte']];
  h+='<article class="r2b10-cores cd-spot" data-s="'+cdEsc(_r2b10S('disarm abyss cores passive core gear bonus fextralife',co.map(function(c){return c.join(' ');}).join(' '),'Quelle Fextralife crimsondesertgame.wiki.fextralife.com/Disarm_I'))+'">'
    +'<ol class="r2b10-tiers">'+co.map(function(c,i){return '<li style="--t:'+(i+1)+'"><span class="r2b10-pips" aria-hidden="true">'+'<i></i>'.repeat(i+1)+'<i class="off"></i>'.repeat(2-i)+'</span><h4>'+deT(c[0])+'</h4><p class="r2b10-p">'+cdEsc(deT(c[1]))+'</p></li>';}).join('')+'</ol>'
    +cdSrc([{t:'Fextralife: crimsondesertgame.wiki.fextralife.com/Disarm_I',url:'https://crimsondesertgame.wiki.fextralife.com/Disarm_I'}],'Quelle')
    +'</article>';
  root.innerHTML=h;
}

// ===== STATIC SECTION TOCs =====
function initStaticTocs(){
  const fill=(id,items)=>{const el=document.getElementById(id);if(el)el.innerHTML=makeToc(items);};
  /* R2 Abnahme: Sprungleiste der Entwaffnen-Seite in der R2-Kartensprache (Linien-Icons statt Emojis, Tap-Ziele 40 px) */
  const da=document.getElementById('da-toc');
  if(da){
    da.innerHTML='<nav class="r2b10-jump" aria-label="Springe zu"><span class="r2b10-jump-l">Springe zu</span>'
      +[['da-setup','key','Setup'],['da-steps','go','Schritt für Schritt'],['da-use','atk','Waffen nutzen'],['da-farm','pin','Farm-Spots'],['da-cores','neutral','Disarm Cores']]
        .map(x=>'<button type="button" class="r2b10-jb" data-da-go="'+x[0]+'">'+cdIcon(x[1])+'<span>'+x[2]+'</span></button>').join('')+'</nav>';
    if(!da.dataset.w){da.dataset.w='1';da.addEventListener('click',e=>{const b=e.target.closest('[data-da-go]'),t=b&&document.getElementById(b.dataset.daGo);if(!t)return;
      if(window.cdMotion)cdMotion.scrollTo(t);else t.scrollIntoView({behavior:'smooth',block:'start'});});}
  }
  fill('lo-toc',[
    {id:'lo-locs',label:'📍 Orte'},
    {id:'lo-bells',label:'🔔 Glocken'}
  ]);
}

// ===== EXPORT / IMPORT =====
function exportProgress(){
  // Format v2: ALLE cd_*-Keys generisch sichern (Missables, Kapitel, Kommentare,
  // Notizen, Favoriten, eigene Builds usw.) — v1 sicherte nur 5 Datenarten.
  // Bewusst mitgesichert werden auch die Registratur-Ansichtsschluessel
  // cd_console_collapsed und cd_lastleaf_<ressort>: reiner, harmloser View-/Navigations-
  // Zustand in derselben Klasse wie das bestehende cd_sec / cd_intro_seen (beim Import +
  // Reload liest initRegistratur sie; auf Mobile ist cd_console_collapsed ohnehin wirkungslos,
  // ein evtl. eingeklappter Zustand am Desktop ist ueber den Wieder-Ausklapp-Griff reversibel).
  const all={};
  for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i);
    // cd_sync_code ist der Schlüssel zum Sync-Stand und darf nicht in einer Datei landen,
    // die jemand weitergibt.
    if(k&&k.startsWith('cd_')&&k!=='cd_sync_code')all[k]=localStorage.getItem(k);
  }
  const data={
    version:2,
    exported:new Date().toISOString(),
    // v1-Felder bleiben fuer Abwaertskompatibilitaet alter Importer enthalten
    bosses:loadBossDone(),
    trueEnding:loadTE(),
    greymane:loadGM(),
    weapons:loadWepDone(),
    attempts:loadBossAttempts(),
    storage:all
  };
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='crimson-desert-progress.json';
  a.click();
  URL.revokeObjectURL(a.href);
}
function importProgress(input){
  const file=input.files[0];
  if(!file)return;
  const reader=new FileReader();
  reader.onload=e=>{
    try{
      const data=JSON.parse(e.target.result);
      if(data.version!==1&&data.version!==2)throw new Error('Unbekanntes Format');
      if(data.version===2&&data.storage&&typeof data.storage==='object'){
        // v2: alle cd_*-Keys wiederherstellen
        Object.keys(data.storage).forEach(k=>{
          if(k.startsWith('cd_')&&k!=='cd_sync_code'&&typeof data.storage[k]==='string')lsSet(k,data.storage[k]);
        });
      }else{
        // v1-Fallback: nur die 5 klassischen Datenarten
        if(Array.isArray(data.bosses))saveBossDone(data.bosses);
        if(Array.isArray(data.trueEnding)){lsSet('cd_te',JSON.stringify(data.trueEnding));}
        if(Array.isArray(data.greymane))saveGM(data.greymane);
        if(Array.isArray(data.weapons))saveWepDone(data.weapons);
        if(data.attempts&&typeof data.attempts==='object')lsSet('cd_boss_attempts',JSON.stringify(data.attempts));
      }
      const t=document.getElementById('toast');
      t.textContent='Fortschritt importiert! Seite wird neu geladen …';
      t.classList.add('show');
      // Neu laden, damit ALLE Sektionen (auch Kommentare/Favoriten/Builds) den Import anzeigen
      setTimeout(()=>location.reload(),900);
    }catch(err){alert('Fehler beim Importieren: '+err.message);input.value='';}
  };
  reader.readAsText(file);
}

// ===== COMMENTS =====

// ===== MAP LOCATION HELPERS =====
let _mapLocSearch='',_mapLocAktuell='';
function extractMapSearch(src){
  const pm=src.match(/\(([^)]+)\)/);
  if(pm){const t=pm[1].split(/[,\/]/)[0].trim();if(t.length>3)return deE(t);}
  return deE(src.split(/[,\/\(]/)[0].trim().replace(/\s+(Blueprint|Blaupause|Bauplan|Rezept|Herstellung|Drop|Händler|Crafting|Quest[\s-]Belohnung|Fraktion|Region|Exklusiv|Craft|Ruinen|Workshop|Territory|Gebiet)\b.*/i,'').trim());
}
// ── Fundort-Karten (2026-08-14) ────────────────────────────────────────────
// Zu Items, die man in der Spielwelt FINDET (Truhe, Hoehle, hinter einem
// Wasserfall), liegt hier ein Kartenausschnitt mit Marker plus eine kurze
// Wegbeschreibung in einfacher Sprache. Bossdrops, Questbelohnungen,
// Zufallsdrops und Haendlerware stehen bewusst NICHT drin: dort gibt es keine
// Stelle auf der Karte, zu der man hingehen kann.
// Seit 06.11.2026 Rückfallstufe: Das Fenster zeigt BESCHAFFUNG aus data/d14-beschaffung.js (auch Händler, Bosse,
// Quests); FUNDORTE greift nur noch, solange oder falls diese Datei nicht geladen werden kann.
// Bilder liegen unter cd_assets/maps/<id>.jpg, Quelle steht je Eintrag in q/qUrl.
// Gepflegt ueber G:\Claude\Crimson-Desert-Fundorte\ (gen-fundorte.mjs).
// FUNDORTE-START (nicht von Hand editieren, wird generiert)
// FUNDORTE-ENDE

// Button-Beschriftung: zeigt schon in der Karten-Uebersicht, wo eine Fundort-
// Karte hinterlegt ist, damit niemand 500 Waffen durchklickt, um 47 zu finden.
// Knopf: Zu jedem Teil der Ausrüstungstabellen gibt es einen Eintrag in BESCHAFFUNG. Die Datei selbst wird erst beim
// Öffnen des Fensters nachgeladen, darum entscheidet hier die Zugehörigkeit zur Tabelle.
let _beNamen=null;
function _beIstTeil(name){
  if(!_beNamen){_beNamen=new Set();for(const T of [WEAPONS,ARMOR,ACCESSORIES,typeof DLC_GEAR_EXTRA!=='undefined'?DLC_GEAR_EXTRA:[]])for(const e of T)_beNamen.add(e.name);}
  return _beNamen.has(name);
}
function foBtn(name){ return (FUNDORTE[name]||_beIstTeil(name))?'⌖ Fundort ansehen':'📍 Auf Karte'; }

// ── Beschaffungskarte (06.11.2026): ORTE und BESCHAFFUNG aus data/d14-beschaffung.js, nur auf Anforderung geladen. ──
let _beLaden=null;
function beschLaden(){
  if(typeof BESCHAFFUNG!=='undefined')return Promise.resolve(true);
  if(_beLaden)return _beLaden;
  _beLaden=new Promise(res=>{
    const s=document.createElement('script');s.src='data/d14-beschaffung.js?v=60596672f3';
    s.onload=()=>res(typeof BESCHAFFUNG!=='undefined');
    s.onerror=()=>{_beLaden=null;s.remove();res(false);};
    document.head.appendChild(s);
  });
  return _beLaden;
}
// ── Inseln (11.11.2026): INSELN aus data/d15-inseln.js und inselnRender() aus data/d15-inseln-app.js, beide erst beim Öffnen
// der Seite geladen (Größengrenze verify-seo). INSEL_LINKS [slug, de, en] für Links von außen; verify-seo prüft sie gegen INSELN.
const INSEL_LINKS=[['crowtalon','Krähenklaueninsel','Crowtalon Isle'],['red-hangs','Insel der roten Hänge','Red Hangs Island'],['satyros','Insel Satyros','Satyros Island'],['iliya','Insel Iliya','Iliya Island'],['bergel','Insel Bergel','Bergel Island'],['samora','Insel Samora','Samora Island'],['estra','Insel Estra','Estra Island'],['ocula','Insel Ocula','Ocula Island'],['nirakan','Insel Nirakan','Nirakan Island'],['cloven-hoof','Insel Spalthuf','Cloven Hoof Isle'],['saeon','Insel Saeon','Saeon Island'],['navrah','Insel Navrah','Navrah Island'],['phragma','Insel Phragma','Phragma Island'],['carcano','Insel Carcano','Carcano Island'],['auronui','Insel Auronui','Auronui Island'],['razanui','Insel Razanui','Razanui Island'],['xamaca','Insel Xamaca','Xamaca Island'],['spagnola','Insel Spagnola','Spagnola Island'],['drangar','Insel Drangar','Drangar Island']];
let _inLaden=null,_inSoll='',_inRe=null;
function _inSkript(setze){return new Promise(res=>{const s=document.createElement('script');setze(s);s.onload=()=>res(true);s.onerror=()=>{s.remove();res(false);};document.head.appendChild(s);});}
function inselnLaden(){
  if(typeof INSELN!=='undefined'&&typeof inselnRender==='function')return Promise.resolve(true);
  if(!_inLaden)_inLaden=(typeof INSELN!=='undefined'?Promise.resolve(true):_inSkript(s=>{s.src='data/d15-inseln.js?v=2489066237';}))
    .then(ok=>ok&&(typeof inselnRender==='function'||_inSkript(s=>{s.src='data/d15-inseln-app.js?v=800936f0e7';})))
    .then(ok=>{ok=!!ok&&typeof INSELN!=='undefined'&&typeof inselnRender==='function';if(!ok)_inLaden=null;return ok;});
  return _inLaden;
}
// slug '' = Übersicht; ohne Argument (SEC_RENDERERS) bleibt die gewünschte Ansicht.
function renderInseln(slug){
  if(typeof slug==='string')_inSoll=slug;
  const root=document.getElementById('inseln-root');if(!root)return;
  // Platz freihalten, bis die Daten da sind: sonst steht der Block darunter kurz oben und springt dann weit nach unten (CLS 0,40)
  if(!root.firstChild){root.innerHTML=cdNote('Die Inseldaten werden geladen.');root.style.minHeight='100vh';}
  inselnLaden().then(ok=>{root.style.minHeight='';root.style.display='none';void root.offsetHeight;root.style.display='';if(ok)inselnRender(root,_inSoll);else root.innerHTML=cdNote('Die Inseldaten konnten nicht geladen werden. Bitte lade die Seite neu.',{kind:'warn'});});
}
// Link aus dem Fundort-Fenster: Fenster schließen, Insel öffnen
function inselGo(slug){
  const m=document.getElementById('loc-modal');if(m&&m.style.display!=='none'){m.style.display='none';if(typeof modalFocusClose==='function')modalFocusClose();}
  const h='#sec=inseln'+(slug?'&insel='+slug:'');
  if(location.hash===h)_applyUrlState();else location.hash=h;
  return false;
}
// ── Weltkarte (14.11.2026): Leaflet (vendor/, selbst gehostet) + data/d17-weltkarte.js + d17-weltkarte-app.js, alles erst beim
// Öffnen der Seite "Karte" geladen. renderWeltkarte({ort,suche}) aus showSec; ort = Slug aus #sec=map&ort=…, suche = Fundort-Begriff.
let _wkLaden=null,_wkSoll={};
function weltkarteLaden(){
  if(typeof L!=='undefined'&&typeof WELT_ORTE!=='undefined'&&typeof weltkarteRender==='function')return Promise.resolve(true);
  if(!_wkLaden){
    if(!document.getElementById('wk-css')){const c=document.createElement('link');c.id='wk-css';c.rel='stylesheet';c.href='vendor/leaflet-1.9.4.css';document.head.appendChild(c);}
    _wkLaden=(typeof L!=='undefined'?Promise.resolve(true):_inSkript(s=>{s.src='vendor/leaflet-1.9.4.min.js';}))
      .then(ok=>ok&&(typeof WELT_ORTE!=='undefined'||_inSkript(s=>{s.src='data/d17-weltkarte.js?v=9e4a742ffb';})))
      .then(ok=>ok&&(typeof weltkarteRender==='function'||_inSkript(s=>{s.src='data/d17-weltkarte-app.js?v=0764dc55b9';})))
      .then(ok=>{ok=!!ok&&typeof L!=='undefined'&&typeof WELT_ORTE!=='undefined'&&typeof weltkarteRender==='function';if(!ok)_wkLaden=null;return ok;});
  }
  return _wkLaden;
}
function renderWeltkarte(o){
  if(o&&typeof o==='object')_wkSoll=o;
  const root=document.getElementById('weltkarte-root');if(!root)return;
  if(!root.firstChild)root.innerHTML=cdNote('Die Weltkarte wird geladen.');
  weltkarteLaden().then(ok=>{
    if(ok){if(root.querySelector('.cd-note')&&!root.querySelector('.wk'))root.innerHTML='';weltkarteRender(root,_wkSoll);_wkSoll={};}
    else root.innerHTML=cdNote('Die Weltkarte konnte nicht geladen werden. Bitte lade die Seite neu.',{kind:'warn'});
  });
}
// Inselnamen (DE und EN) in bereits escaptem Text zu Links machen
function inselVerlinken(h){
  if(!_inRe){const n={};INSEL_LINKS.forEach(x=>{n[x[1]]=x[0];n[x[2]]=x[0];});_inRe={n,re:new RegExp(Object.keys(n).sort((a,b)=>b.length-a.length).join('|'),'g')};}
  return String(h).replace(_inRe.re,m=>'<a class="ins-link" href="#sec=inseln&amp;insel='+_inRe.n[m]+'" onclick="return inselGo(\''+_inRe.n[m]+'\')">'+m+'</a>');
}
const _BE_ART={welt:'Fund in der Welt',haendler:'Händler',boss:'Bossbeute',quest:'Questbelohnung',rezept:'Herstellung',dlc:'DLC-Inhalt',sonst:'Weiterer Weg'};
function _beQuelle(q){
  q=String(q);const m=q.match(/^(https?:\/\/\S+)(.*)$/);
  if(!m)return escHtml(q);
  const host=m[1].replace(/^https?:\/\/(www\.)?/,'').split('/')[0];
  return `<a href="${escHtml(m[1])}" target="_blank" rel="noopener noreferrer">${escHtml(host)}</a>${escHtml(m[2])}`;
}
function _beBild(o,name,spaet){
  if(!o||!o.img)return '';
  const hin=o.marker==='region'?'ungefähre Region, kein genauer Punkt':o.marker==='ort'?'Marker am benannten Ort, die genaue Stelle ist nicht erfasst':'';
  const q=o.q?(o.qUrl?`<a href="${escHtml(o.qUrl)}" target="_blank" rel="noopener noreferrer">${escHtml(deN(o.q))}</a>`:escHtml(deN(o.q))):'';
  return `<figure class="lm-fo-fig"><img class="lm-fo-img" src="cd_assets/maps/${escHtml(o.img)}"${spaet?' loading="lazy"':''} decoding="async" alt="Karte: ${escHtml(deT(o.name))}${hin?' ('+hin+')':''}" onerror="this.closest('.lm-fo-fig').style.display='none'">
    <figcaption class="lm-fo-cred">${q?'Kartenausschnitt: '+q+' · ':''}Spielgrafik © Pearl Abyss${hin?'<span class="lm-be-hin">'+hin+'</span>':''}</figcaption></figure>`;
}
function _beWeg(w,name,i,gezeigt){
  const o=w.ort&&ORTE[w.ort];
  const ort=o?deT(o.name)+(o.reg&&o.reg!==o.name?', '+deT(o.reg):''):'';
  const kopf=`<span class="lm-be-art">${_BE_ART[w.art]||_BE_ART.sonst}</span>${ort?`<span class="lm-be-ort">${inselVerlinken(escHtml(ort))}</span>`:''}`;
  // Dieselbe Karte nur einmal im Fenster.
  const neu=o&&o.img&&!gezeigt.has(o.img);if(neu)gezeigt.add(o.img);
  const inhalt=`${neu?_beBild(o,name,i>0):''}${w.txt?`<div class="lm-fo-txt">${inselVerlinken(escHtml(deT(w.txt)))}</div>`:''}${w.kosten?`<div class="lm-be-kosten">Kosten: ${escHtml(deT(w.kosten))}</div>`:''}`;
  return i===0?`<section class="lm-be-weg"><div class="lm-be-kopf">${kopf}</div>${inhalt}</section>`
    :`<details class="lm-be-weg lm-be-mehr"><summary class="lm-be-kopf">${kopf}</summary>${inhalt}</details>`;
}
function _beKurz(d){
  if(!d.wege.length)return 'Nicht erfasst: Für dieses Teil ist noch kein Beschaffungsweg belegt.';
  const t=[];for(const w of d.wege){const o=w.ort&&ORTE[w.ort];const s=_BE_ART[w.art]||_BE_ART.sonst;const v=s+(o?': '+deT(o.name):'');if(!t.includes(v))t.push(v);}
  return (d.wege.length>1?d.wege.length+' Wege. ':'')+t.slice(0,4).join(' · ')+(t.length>4?' · …':'');
}
// Suchbegriff für die interaktive Karte: Ort des ersten Wegs, englisch. Ohne Ort der englische Name des Teils.
function _beSuche(d,name){
  for(const w of d.wege){const o=w.ort&&ORTE[w.ort];if(o)return o.en||deE(String(o.name).split(',')[0].trim());}
  return name;
}
// Liefert true, wenn ein Eintrag angezeigt wurde.
function beRender(name){
  const d=typeof BESCHAFFUNG!=='undefined'&&BESCHAFFUNG[name];
  if(!d)return false;
  const el=document.getElementById('lm-fundort');
  const box=document.querySelector('#loc-modal .loc-modal-box');
  document.getElementById('lm-src').textContent=_beKurz(d);
  const ab=d.ab&&(d.ab.txt||d.ab.kapitel!=null)?`<div class="lm-be-box lm-be-ab"><b>Ab wann</b>${d.ab.kapitel!=null?`<span class="lm-be-kap">Kapitel ${escHtml(String(d.ab.kapitel))}</span> `:''}${inselVerlinken(escHtml(deT(d.ab.txt||'')))}</div>`:'';
  const vor=d.vor?`<div class="lm-be-box lm-be-vor"><b>Voraussetzungen</b>${inselVerlinken(escHtml(deT(d.vor)))}</div>`:'';
  const warn=d.warn?`<div class="lm-be-box lm-be-warn"><b>Achtung</b>${inselVerlinken(escHtml(deT(d.warn)))}</div>`:'';
  const qu=d.quellen&&d.quellen.length?`<details class="lm-be-quellen"><summary>Belege (${d.quellen.length})</summary><ul>${d.quellen.map(q=>`<li>${_beQuelle(q)}</li>`).join('')}</ul></details>`:'';
  const gezeigt=new Set();
  el.innerHTML=`<div class="lm-fo-hd">⌖ So bekommst du es</div>${d.wege.map((w,i)=>_beWeg(w,name,i,gezeigt)).join('')}${ab}${vor}${warn}${qu}`;
  el.style.display='block';
  box.classList.add('has-fundort');
  _mapLocSearch=_beSuche(d,name);
  document.getElementById('lm-term').textContent=_mapLocSearch;
  return true;
}


function foRender(name){
  const el=document.getElementById('lm-fundort');
  const box=document.querySelector('#loc-modal .loc-modal-box');
  const d=FUNDORTE[name];
  if(!d){ el.style.display='none'; el.innerHTML=''; box.classList.remove('has-fundort'); return; }
  const bild=d.img?`<figure class="lm-fo-fig">
      <!-- bewusst OHNE loading="lazy": das Markup entsteht erst beim Oeffnen des
           Modals, und ein Lazy-Bild in einem noch unsichtbaren Container lädt
           in Chrome nicht nach. -->
      <img class="lm-fo-img" src="cd_assets/maps/${escHtml(d.img)}" decoding="async"
           alt="Karte mit markiertem Fundort von ${escHtml(deT(name))}"
           onerror="this.closest('.lm-fo-fig').style.display='none'">
      ${d.q?`<figcaption class="lm-fo-cred">Kartenausschnitt: ${d.qUrl?`<a href="${escHtml(d.qUrl)}" target="_blank" rel="noopener noreferrer">${escHtml(deN(d.q))}</a>`:escHtml(deN(d.q))} · Spielgrafik © Pearl Abyss</figcaption>`:''}
    </figure>`:'';
  el.innerHTML=`<div class="lm-fo-hd">⌖ Wo liegt das${d.reg?' — '+escHtml(deT(d.reg)):''}</div>
    ${bild}
    <div class="lm-fo-txt">${escHtml(deT(d.txt))}</div>
    ${d.vor?`<div class="lm-fo-req">🔑 ${escHtml(deT(d.vor))}</div>`:''}
    ${d.warn?`<div class="lm-fo-warn">⚠ ${escHtml(deT(d.warn))}</div>`:''}`;
  el.style.display='block';
  box.classList.add('has-fundort');
}

function showMapLoc(name,src,type){
  // Großansicht (z-index 9000) würde das Fundort-Fenster verdecken, daher vorher schließen
  if(typeof closeCardFocus==='function')closeCardFocus();
  _mapLocSearch=extractMapSearch(src);
  document.getElementById('lm-type').textContent=deT(type)||'Fundort';
  document.getElementById('lm-name').textContent=deN(name);
  document.getElementById('lm-src').textContent=deT(src);
  document.getElementById('lm-term').textContent=_mapLocSearch;
  _mapLocAktuell=name;
  foRender(name);
  document.getElementById('loc-modal').style.display='flex';
  modalFocusOpen('loc-modal');
  // Schlägt das Nachladen fehl, bleibt die Quellenangabe (und ein vorhandener FUNDORTE-Eintrag) stehen.
  beschLaden().then(ok=>{if(ok&&_mapLocAktuell===name)beRender(name);});
}
function goToMap(){
  document.getElementById('loc-modal').style.display='none';
  // Eigene Weltkarte sucht den Ort selbst (findet sie ihn, springt sie hin); der Banner bleibt für MapGenie
  showSec('map',{suche:_mapLocSearch});
  document.getElementById('mlb-term').textContent=_mapLocSearch;
  const b=document.getElementById('map-loc-banner');
  b.style.display='flex';
  if(window.cdMotion)cdMotion.scrollTo(0,{immediate:true});else window.scrollTo({top:0});
}
function copyLocSearch(fromBanner){
  navigator.clipboard.writeText(_mapLocSearch).catch(()=>{
    const ta=document.createElement('textarea');ta.value=_mapLocSearch;ta.style.cssText='position:fixed;opacity:0';
    document.body.appendChild(ta);ta.select();document.execCommand('copy');document.body.removeChild(ta);
  });
  const btn=document.getElementById(fromBanner?'mlb-copy-btn':'lm-copy-btn');
  if(btn){const o=btn.textContent;btn.textContent='✓ Kopiert';setTimeout(()=>btn.textContent=o,1400);}
}

// ===== CRAFT/ACC ICON HELPERS =====
function craftCatIcon(cat){
  if(cat==='Elixir')return`<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M9 3h4M9.5 3v3.5L6.5 13a4.5 4.5 0 009 0L12.5 6.5V3" stroke="#b554cc" stroke-width="1.4" stroke-linecap="round" fill="rgba(180,84,204,.1)"/><circle cx="9.5" cy="14" r="1" fill="#b554cc" opacity=".6"/><circle cx="12" cy="12.5" r=".7" fill="#b554cc" opacity=".4"/></svg>`;
  if(cat==='Food')return`<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M4 10c0-3 2.5-6 7-6s7 3 7 6H4z" stroke="#5ab87a" stroke-width="1.4" fill="rgba(90,184,122,.1)"/><rect x="3.5" y="10" width="15" height="2" rx="1" stroke="#5ab87a" stroke-width="1.4" fill="rgba(90,184,122,.1)"/><path d="M11 12v5" stroke="#5ab87a" stroke-width="1.4" stroke-linecap="round"/><path d="M8 17h6" stroke="#5ab87a" stroke-width="1.4" stroke-linecap="round"/></svg>`;
  if(cat==='Kuku-Gadget')return'<span style="font-size:18px;line-height:1">🔧</span>';
  return`<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M11 3L4 7.5V11H18V7.5L11 3z" stroke="#c9a227" stroke-width="1.3" fill="rgba(201,162,39,.08)"/><rect x="6" y="11" width="10" height="7" rx="1" stroke="#c9a227" stroke-width="1.3" fill="rgba(201,162,39,.06)"/><path d="M9 11v7M13 11v7" stroke="#c9a227" stroke-width="1" opacity=".4"/></svg>`;
}
function craftCatGrad(cat){
  if(cat==='Elixir')return'linear-gradient(90deg,rgba(180,84,204,.09) 0%,transparent 70%)';
  if(cat==='Food')return'linear-gradient(90deg,rgba(90,184,122,.08) 0%,transparent 70%)';
  if(cat==='Kuku-Gadget')return'linear-gradient(90deg,rgba(90,155,184,.11) 0%,transparent 70%)';
  return'linear-gradient(90deg,rgba(201,162,39,.07) 0%,transparent 70%)';
}
function craftCatColor(cat){
  if(cat==='Elixir')return'#b554cc';
  if(cat==='Food')return'#5ab87a';
  if(cat==='Kuku-Gadget')return'#5a9bb8';
  return'var(--gdim)';
}
function stationIcon(station){
  // Emoji im Span, damit es per CSS (--craft-ico-scale) mitskaliert werden kann; nackter Text ist nicht transformierbar.
  const ico=e=>`<span class="st-ico">${e}</span> `;
  if(/Cauldron|Kessel|Alchemie/i.test(station))return ico('🧪');
  if(/Labor|Lab\b/i.test(station))return ico('⚗️');
  if(/Bratpfanne|Frying|Grill|Bonfire/i.test(station))return ico('🍳');
  if(/Wild Pot|Kochtopf|\bPot\b|Hearth|Spezial/i.test(station))return ico('🍲');
  if(/Workshop|Kuku/i.test(station))return ico('⚒️');
  if(/Inn/i.test(station))return ico('🏠');
  return ico('🔧');
}
function accTypeIcon(type){
  if(type==='Ring')return`<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="12" r="6.5" stroke="#e04535" stroke-width="1.4" fill="rgba(180,45,32,.07)"/><circle cx="11" cy="12" r="3.5" stroke="#e04535" stroke-width="1" opacity=".35"/><path d="M11 5.5C12.5 3.5 16 4 17 6" stroke="#c9a227" stroke-width="1.4" stroke-linecap="round"/></svg>`;
  if(type==='Necklace')return`<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M5 4Q4 13 11 17Q18 13 17 4" stroke="#9a50d0" stroke-width="1.4" fill="none"/><polygon points="11,14 13,18.5 9,18.5" fill="#9a50d0" opacity=".75"/></svg>`;
  if(type==='Earring')return`<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="5.5" r="2" stroke="#20a0b0" stroke-width="1.4" fill="rgba(32,160,176,.1)"/><path d="M11 7.5v3.5" stroke="#20a0b0" stroke-width="1.4" stroke-linecap="round"/><ellipse cx="11" cy="14.5" rx="2.5" ry="3" stroke="#20a0b0" stroke-width="1.4" fill="rgba(32,160,176,.08)"/></svg>`;
  return`<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M6 4Q2 8 2 12Q2 18 11 18.5Q20 18 20 12Q20 8 16 4" stroke="#c9a227" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="14.5" cy="5" r="1.8" fill="#c9a227" opacity=".75"/></svg>`;
}
function accTypeGrad(type){
  if(type==='Ring')return'linear-gradient(90deg,rgba(180,45,32,.08) 0%,transparent 70%)';
  if(type==='Necklace')return'linear-gradient(90deg,rgba(154,80,208,.09) 0%,transparent 70%)';
  if(type==='Earring')return'linear-gradient(90deg,rgba(32,160,176,.08) 0%,transparent 70%)';
  return'linear-gradient(90deg,rgba(201,162,39,.07) 0%,transparent 70%)';
}
function accTypeColor(type){
  if(type==='Ring')return'#e04535';
  if(type==='Necklace')return'#9a50d0';
  if(type==='Earring')return'#20a0b0';
  return'var(--gdim)';
}
function witchSvcIcon(svc){
  if(/Workshop|Socket|Embed|einsetzen/i.test(svc))return'<span class="witch-svc-ico">🔧</span>';
  if(/Synthese|Fusion/i.test(svc))return'<span class="witch-svc-ico">⚗️</span>';
  if(/Extrak|extrah|Extract/i.test(svc))return'<span class="witch-svc-ico">💎</span>';
  if(/Mount/i.test(svc))return'<span class="witch-svc-ico">🐎</span>';
  if(/Tränke|Potion/i.test(svc))return'<span class="witch-svc-ico">🧪</span>';
  if(/Brauerei|Brew/i.test(svc))return'<span class="witch-svc-ico">🫕</span>';
  if(/Blueprint|Rezept|Umbau|Umwandlung/i.test(svc))return'<span class="witch-svc-ico">📜</span>';
  if(/Infusion|Element|Shadow/i.test(svc))return'<span class="witch-svc-ico">✨</span>';
  if(/Legendary|Endgame/i.test(svc))return'<span class="witch-svc-ico">⭐</span>';
  return'<span class="witch-svc-ico">◆</span>';
}

function renderComments(sec){
  const wrap=document.getElementById('sc-'+sec);
  if(!wrap) return;
  const arr=lsJson('cd_cmt_'+sec,[]);
  const listHtml=arr.length
    ? arr.map(c=>`<div class="cmt-item"><div><span class="cmt-usr">${escHtml(deT(c.u))}</span><span class="cmt-time">${escHtml(deT(c.t))}</span></div><p class="cmt-txt">${escHtml(deT(c.m))}</p></div>`).join('')
    : '<div class="cmt-empty">Noch keine Kommentare. Schreib den ersten!</div>';
  wrap.innerHTML=`<h3 class="sub-t" style="margin-top:28px">💬 Feedback &amp; Kommentare</h3>
    <div class="cmt-list" id="cl-${sec}">${listHtml}</div>
    <div class="cmt-form">
      <textarea id="ci-${sec}" class="cmt-inp" placeholder="Tipp, Korrektur oder Feedback..."></textarea>
      <button class="cmt-btn" onclick="postComment('${sec}')">Absenden</button>
    </div>`;
}

function postComment(sec){
  const inp=document.getElementById('ci-'+sec);
  const m=inp.value.trim(); if(!m) return;
  const u='Anonym'; // Seit 09/2026 gibt es kein Konto mehr (Sync-Code); Feld u bleibt für ältere Kommentare
  const t=new Date().toLocaleString('de-DE',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
  const arr=lsJson('cd_cmt_'+sec,[]);
  arr.push({u,m,t});
  lsSet('cd_cmt_'+sec,JSON.stringify(arr));
  inp.value='';
  renderComments(sec);
  document.getElementById('cl-'+sec)?.scrollTo({top:9999,behavior:'smooth'});
}

// ===== VISITOR COUNTER (self-hosted via /api/visits) =====
// Ersetzt den toten countapi.xyz. Backend: kleiner Python-Dienst mit SQLite auf dem
// eigenen Server (Pi, hinter nginx unter /api/visits); seit 09/2026, davor Netlify Function + Neon.
// Robustheits-Vertrag: Die drei Sidebar-Felder (#sv-online/#sv-today/#sv-total)
// werden SOFORT aus localStorage gefuellt und duerfen NIE "—" zeigen. Server-
// Werte ueberschreiben den Fallback nur, wenn /api/visits mit ok:true antwortet.
// Speichert KEINE personenbezogenen Daten.

function _vsFmt(n){ return Number(n).toLocaleString("de"); }
function _vsSet(id,v){ const e=document.getElementById(id); if(e) e.textContent=v; }
function _vsInt(v){ const n=parseInt(v,10); return Number.isFinite(n)?n:0; }

// Ephemere, anonyme Session-ID (nur sessionStorage) fuer die "Online"-Praesenz.
// Kein dauerhafter Personen-Tracker: verschwindet beim Schliessen des Tabs.
function _vsSid(){
  let s=sessionStorage.getItem("cd_sid");
  if(!s){
    s=(crypto?.randomUUID?.()||(Date.now().toString(36)+Math.random().toString(36).slice(2)))
        .replace(/[^A-Za-z0-9_-]/g,"").slice(0,64);
    sessionStorage.setItem("cd_sid",s);
  }
  return s;
}

// Berlin-Tagesschluessel fuer den lokalen Fallback (konsistent zum Server).
function _vsBerlinDay(){
  try{
    // en-CA liefert YYYY-MM-DD; Zeitzone erzwingt den Berliner Kalendertag.
    return new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Berlin",
      year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
  }catch{ return new Date().toISOString().slice(0,10); }
}

let _vsPing=null;

// Anzeige nur fuer den Admin (seit 02.11.2026): #visitor-bar ist per hidden-Attribut aus, gezaehlt wird
// weiter fuer alle. Freischalten einmal pro Browser mit /#zaehler=<code>, ausblenden mit /#zaehler=aus.
// Im Code steht nur sha256(code); der Code liegt ausserhalb des Repos (pi-hosting/ZAEHLER-ADMIN.md).
const _VS_ADMIN_KEY="cd_vs_admin";
const _VS_ADMIN_H="5a18e502bd3a61dddbff0d56b9701b595dbbe58e399440e92cccc3776d06879b";
async function _vsAdminCheck(){
  const m=location.hash.match(/^#zaehler=([A-Za-z0-9]{1,64})$/);
  if(m){
    history.replaceState(null,"",location.pathname+location.search);
    if(m[1]==="aus"){ lsSet(_VS_ADMIN_KEY,"0"); try{ localStorage.removeItem("cd_vs_code"); }catch{} }
    else{
      try{
        const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(m[1]));
        const hex=[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
        if(hex===_VS_ADMIN_H){ lsSet(_VS_ADMIN_KEY,"1"); lsSet("cd_vs_code",m[1]); }   // Code fürs Besuchs-Archiv
      }catch{ /* ohne crypto.subtle (kein https) keine Freischaltung */ }
    }
  }
  const bar=document.getElementById("visitor-bar");
  if(bar) bar.hidden=localStorage.getItem(_VS_ADMIN_KEY)!=="1";
}

async function initVisitorCount(){
  _vsAdminCheck();
  addEventListener("hashchange",()=>{ if(location.hash.startsWith("#zaehler=")) _vsAdminCheck(); });
  const sid=_vsSid();
  // cd_vs: "0" = Besuch vom Server noch nicht bestätigt, "1" = bestätigt. Bis dahin trägt jede Anfrage hit=1, auch der
  // Minuten-Ping (seit 30.12.2026). Vorher ging der Besuch verloren, wenn die erste Anfrage scheiterte oder die Seite
  // vor der Antwort neu geladen wurde. Doppelt wird nichts: Der Server zählt eine Kennung nur beim ersten Mal.
  const newSess=!sessionStorage.getItem("cd_vs");
  if(newSess) sessionStorage.setItem("cd_vs","0");

  // --- 1) SOFORTIGER localStorage-Baseline (funktioniert immer, nie "—") ---
  const day=_vsBerlinDay();
  const tKey="cd_vt", dKey="cd_vd_"+day;
  if(newSess){
    lsSet(tKey, _vsInt(localStorage.getItem(tKey))+1);
    lsSet(dKey, _vsInt(localStorage.getItem(dKey))+1);
  }
  _vsSet("sv-total",  _vsFmt(Math.max(1,_vsInt(localStorage.getItem(tKey)))));
  _vsSet("sv-today",  _vsFmt(Math.max(1,_vsInt(localStorage.getItem(dKey)))));
  _vsSet("sv-online", "1"); // mindestens man selbst

  // --- 2) Server-Werte holen und ueberschreiben (nur bei ok:true) ---
  const fetchVisits=async()=>{
    const qs=new URLSearchParams({sid});
    if(sessionStorage.getItem("cd_vs")!=="1") qs.set("hit","1");
    const r=await fetch("/api/visits?"+qs.toString(),{
      method:"GET",
      headers:{ Accept:"application/json" },
      cache:"no-store",
    });
    if(!r.ok) throw new Error("HTTP "+r.status);
    const d=await r.json();
    if(!d||d.ok!==true) throw new Error("bad payload");
    sessionStorage.setItem("cd_vs","1");
    return d;
  };

  const apply=(d)=>{
    // Server-Wahrheit anzeigen UND in localStorage spiegeln (besserer Fallback
    // beim naechsten Mal). Online wird bei min. 1 gehalten.
    if(Number.isFinite(d.total)) { _vsSet("sv-total", _vsFmt(d.total)); lsSet(tKey,d.total); }
    if(Number.isFinite(d.today)) { _vsSet("sv-today", _vsFmt(d.today)); lsSet(dKey,d.today); }
    if(Number.isFinite(d.online)){ _vsSet("sv-online", _vsFmt(Math.max(1,d.online))); }
  };

  try{ apply(await fetchVisits()); }
  catch{ /* Fehler -> localStorage-Fallback bleibt stehen, Felder sind gefuellt */ }

  // --- 3) Praesenz-Ping alle 60 s haelt "Online" aktuell und holt einen unbestaetigten Besuch nach ---
  // Nur solange der Tab sichtbar ist: versteckt = Pause (spart Anfragen und zaehlt
  // Hintergrund-Tabs nicht als "online"), wieder sichtbar = sofort einmal abfragen, dann
  // wieder im 60-s-Takt.
  const tick=async()=>{
    try{ apply(await fetchVisits()); }
    catch{ /* Ping-Fehler ignorieren, alte Werte stehen lassen */ }
  };
  const startPing=()=>{ if(!_vsPing) _vsPing=setInterval(tick,60000); };
  const stopPing=()=>{ if(_vsPing){ clearInterval(_vsPing); _vsPing=null; } };
  document.addEventListener("visibilitychange",()=>{
    stopPing();
    if(document.visibilityState==="hidden") return;
    tick();
    startPing();
  });
  if(document.visibilityState!=="hidden") startPing();
  _stInit();
}

// ===== BESUCHS-ARCHIV (seit 03.11.2026, POST /api/visits/ev) =====
// Anonyme Tagessummen auf dem eigenen Server: Seitenaufrufe und aktive Verweildauer je Seite (nur sichtbarer Tab), beim
// Sitzungsstart Einstiegsseite, Herkunft (nur Domain bzw. Suchmaschine), Gerätetyp und Sprache; das Land setzt der Server aus
// CF-IPCountry. Keine Cookies, keine IP, keine Einzelbesuche. Der Browser des Admins zählt nicht mit (saubere Zahlen).
// Auswertung: Knopf "Archiv" in der Admin-Leiste (#visitor-bar), Abruf mit dem Admin-Code im Header X-Admin-Code.
const _st={sec:null,seit:0,v:{},ms:{},an:false};
function _stSecJetzt(){const s=document.querySelector(".sec.active");return s?s.id.replace(/^sec-/,""):null;}
function _stSend(d){
  try{
    const b=JSON.stringify(d);
    if(b.length>900) return;   // nginx nimmt hier höchstens 1 KiB an
    if(navigator.sendBeacon&&navigator.sendBeacon("/api/visits/ev",new Blob([b],{type:"text/plain"}))) return;
    fetch("/api/visits/ev",{method:"POST",body:b,headers:{"Content-Type":"text/plain"},keepalive:true}).catch(()=>{});
  }catch{ /* Statistik darf nie stören */ }
}
function _stTick(){
  if(_st.sec&&_st.seit){ const d=Date.now()-_st.seit; if(d>0&&d<36e5) _st.ms[_st.sec]=(_st.ms[_st.sec]||0)+d; }
  _st.seit=document.visibilityState!=="hidden"?Date.now():0;
}
function _stFlush(){
  if(!_st.an) return;
  _stTick();
  const v={},ms={};
  for(const k of [...new Set([...Object.keys(_st.v),...Object.keys(_st.ms)])].slice(0,12)){
    if(_st.v[k]) v[k]=_st.v[k];
    if(_st.ms[k]>=1000) ms[k]=Math.round(_st.ms[k]);
  }
  _st.v={}; _st.ms={};
  if(Object.keys(v).length||Object.keys(ms).length){
    _stAktiv();
    // k = Merkmale dieser Sitzung (Herkunft, Gerät, Sprache) für die Verknüpfungen Seite x Merkmal; das Land setzt der Server
    let k=null; try{ k=JSON.parse(localStorage.getItem("cd_st_k")||"null"); }catch{}
    _stSend(k?{t:"zeit",v,ms,k}:{t:"zeit",v,ms});
  }
}
function _stAktiv(){ try{ localStorage.setItem("cd_st_ts",String(Date.now())); }catch{} }
function _stSeite(id){
  if(!_st.an||!id) return;
  _stAktiv();
  _stTick();
  if(id!==_st.sec){ _st.sec=id; _st.v[id]=(_st.v[id]||0)+1; }
  if(Object.keys(_st.v).length>=6) _stFlush();
}
function _stQuelle(){
  try{
    if(!document.referrer) return "direkt";
    const h=new URL(document.referrer).hostname.toLowerCase().replace(/^www\./,"");
    if(h===location.hostname.replace(/^www\./,"")) return null;
    const m=h.match(/(?:^|\.)(google|bing|duckduckgo|yahoo|yandex|ecosia|baidu|reddit|youtube|twitch|discord|facebook|instagram|tiktok|steamcommunity|fextralife|chatgpt|perplexity)\./);
    if(m) return m[1];
    if(h==="t.co"||h.endsWith("x.com")||h.endsWith("twitter.com")) return "x";
    return h.replace(/[^a-z0-9.-]/g,"").slice(0,40)||null;
  }catch{ return null; }
}
function _stInit(){
  if(_st.an) return;
  try{ if(localStorage.getItem(_VS_ADMIN_KEY)==="1") return; }catch{}
  _st.an=true;
  // Sitzung = Besuch über alle Tabs; neue Sitzung erst nach 30 min ohne Aktivität (vorher zählte jeder neue Tab).
  // Hier gleich zu Beginn prüfen, bevor ein Seitenwechsel den Zeitstempel erneuert.
  let letzte=0; try{ letzte=+localStorage.getItem("cd_st_ts")||0; }catch{}
  const neuSitzung=Date.now()-letzte>30*60*1000;
  _stAktiv();
  // showSec umhüllen: jede Navigation (Klick, Suche, Hash, Zurück) läuft dort durch
  const orig=window.showSec;
  if(typeof orig==="function"&&!orig._st){
    const neu=function(){ const r=orig.apply(this,arguments); _stSeite(_stSecJetzt()); return r; };
    neu._st=true; window.showSec=neu;
  }
  const start=()=>{
    const seite=_stSecJetzt();
    _stSeite(seite);
    if(neuSitzung){
      const fein=matchMedia("(pointer:fine)").matches, breit=Math.min(screen.width,screen.height)>=768;
      const k={quelle:_stQuelle(),geraet:fein?"desktop":(breit?"tablet":"mobil"),sprache:(navigator.language||"").slice(0,2).toLowerCase()};
      try{ localStorage.setItem("cd_st_k",JSON.stringify(k)); }catch{}
      _stSend({t:"start",seite,...k});
    }
  };
  if(document.readyState==="complete") setTimeout(start,800); else addEventListener("load",()=>setTimeout(start,800),{once:true});
  document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="hidden") _stFlush(); else _stTick(); });
  addEventListener("pagehide",_stFlush);
  setInterval(()=>{ if(document.visibilityState!=="hidden") _stFlush(); },60*1000);   // jede Minute (Admin-Wunsch 03.11.)
}

// ---- Auswertung (nur Admin)
const _ST_CODE_KEY="cd_vs_code";
function _stEsc(s){ return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
function _stDauer(ms){ const s=Math.round(ms/1000); if(s<60) return s+" s"; const m=Math.floor(s/60); if(m<60) return m+" min "+String(s%60).padStart(2,"0")+" s"; return Math.floor(m/60)+" h "+String(m%60).padStart(2,"0")+" min"; }
function _stName(id){
  if(id==="start") return "Übersicht";
  const h=document.querySelector("#sec-"+CSS.escape(id)+" h1, #sec-"+CSS.escape(id)+" h2");
  if(!h) return id;
  // nur die eigenen Textknoten der Überschrift (ohne englischen Untertitel und Zierzeichen davor)
  const t=([...h.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(" ").trim()||h.textContent.trim())
    .replace(/^[^\p{L}\d]+/u,"").trim();
  return t&&t.length<48?t:id;
}
const _ST_LAND=(()=>{ try{ return new Intl.DisplayNames(["de"],{type:"region"}); }catch{ return null; } })();
async function openStatArchiv(){
  let dlg=document.getElementById("st-dlg");
  if(!dlg){
    const css=document.createElement("style");
    css.textContent=`#st-dlg{width:min(980px,96vw);max-height:92vh;margin:auto;overflow:auto;padding:0;border:1.5px solid var(--iron-gall);border-radius:14px;background:var(--vellum-hi,#1b1b20);color:inherit}
#st-dlg::backdrop{background:rgba(0,0,0,.6)}
#st-dlg .st-hd{position:sticky;top:0;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px 16px;background:inherit;border-bottom:1px solid var(--iron-gall);z-index:1}
#st-dlg .st-hd h2{margin:0 auto 0 0;font-size:1.1rem}
#st-dlg button,#st-dlg select,#st-dlg input{font:inherit;font-size:.85rem;padding:5px 9px;border-radius:8px;border:1px solid var(--iron-gall);background:transparent;color:inherit;cursor:pointer}
#st-body{padding:14px 16px 18px;overflow:auto}
.st-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px}
.st-kpi{border:1px solid var(--iron-gall);border-radius:10px;padding:10px}.st-kpi b{display:block;font-size:1.35rem}.st-kpi span{font-size:.75rem;opacity:.75}
.st-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(290px,100%),1fr));gap:14px}
.st-box{min-width:0}
.st-box{border:1px solid var(--iron-gall);border-radius:10px;padding:10px 12px}.st-box h3{margin:0 0 8px;font-size:.9rem}
.st-box table{width:100%;border-collapse:collapse;font-size:.8rem}.st-box td,.st-box th{padding:3px 4px;border-top:1px solid rgba(127,127,127,.18)}
.st-box td:first-child{overflow-wrap:anywhere}.st-box th{font-weight:600;font-size:.72rem;opacity:.85;text-align:right;border-top:0;background:none;color:inherit;text-transform:none;letter-spacing:normal;font-family:inherit}.st-box th:first-child{text-align:left}
.st-box td.n,.st-box th.n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums;width:1%}   /* Zahlenspalten so breit wie ihr Inhalt, der Name bricht um */
.st-box tr.st-r{cursor:pointer}.st-box tr.st-r:hover td,.st-box tr.st-r:focus-visible td{background:rgba(127,127,127,.12)}.st-box tr.st-r.st-on td{background:rgba(201,162,39,.2)}
.st-vk{border:1.5px solid var(--gold,#c9a227);border-radius:10px;padding:10px 12px;margin:0 0 14px}.st-vk h3{margin:0 0 6px;font-size:.95rem;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.st-vk .st-grid{grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr));gap:10px}
.st-bar{height:6px;border-radius:3px;background:var(--iron-gall);opacity:.7}
.st-chart{width:100%;height:150px;display:block}.st-note{font-size:.75rem;opacity:.7;margin-top:12px}
.st-sub{margin:4px 0 8px;font-size:.8rem;opacity:.8}
.st-tc{position:relative;padding-left:40px}
.st-tg{position:absolute;left:40px;right:0;border-top:1px dashed rgba(127,127,127,.3);pointer-events:none}
.st-tg span{position:absolute;right:calc(100% + 6px);top:-.6em;font-size:.7rem;opacity:.75;font-variant-numeric:tabular-nums;white-space:nowrap}
.st-tcols{display:flex;gap:2px;overflow-x:auto;position:relative}
#st-dlg button.st-col{flex:1 0 12px;min-width:12px;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-end;padding:0;border:0;border-radius:0;background:none;height:100%;cursor:pointer;color:inherit}
.st-col .st-v{font-size:.62rem;text-align:center;font-variant-numeric:tabular-nums;line-height:1.3;min-height:1.3em;white-space:nowrap}
.st-col .st-b{background:currentColor;opacity:.55;border-radius:3px 3px 0 0;min-height:1px}
.st-col:hover .st-b,.st-col:focus-visible .st-b{opacity:.85}
.st-col.st-sel .st-b{opacity:1;background:var(--gold,#c9a227)}
.st-col.st-heute .st-b{background-image:repeating-linear-gradient(45deg,transparent 0 4px,rgba(0,0,0,.25) 4px 8px)}
.st-col .st-x{height:18px;font-size:.62rem;text-align:center;opacity:.75;white-space:nowrap;overflow:visible}
.st-info{margin-top:8px;padding:8px 10px;border-radius:8px;background:rgba(127,127,127,.12);font-size:.85rem}`;
    document.head.appendChild(css);
    dlg=document.createElement("dialog"); dlg.id="st-dlg";
    dlg.innerHTML=`<div class="st-hd"><h2>📊 Besuchs-Archiv</h2>
<select id="st-zr" aria-label="Zeitraum"><option value="7">7 Tage</option><option value="30" selected>30 Tage</option><option value="90">90 Tage</option><option value="365">1 Jahr</option><option value="0">Alles</option></select>
<button type="button" id="st-csv">CSV</button><button type="button" id="st-zu" aria-label="Schließen">✕</button></div><div id="st-body"></div>`;
    document.body.appendChild(dlg);
    dlg.querySelector("#st-zu").onclick=()=>dlg.close();
    dlg.querySelector("#st-zr").onchange=()=>_stLaden();
    dlg.querySelector("#st-csv").onclick=_stCsv;
  }
  dlg.showModal();
  _stLaden();
}
let _stDaten=null;
async function _stLaden(){
  const body=document.getElementById("st-body");
  const code=localStorage.getItem(_ST_CODE_KEY);
  if(!code){
    body.innerHTML=`<p>Für die Auswertung einmal den Admin-Code eingeben (bleibt nur in diesem Browser):</p><input id="st-code" type="password" autocomplete="off" aria-label="Admin-Code"> <button type="button" id="st-ok">OK</button>`;
    body.querySelector("#st-ok").onclick=()=>{ const c=body.querySelector("#st-code").value.trim(); if(/^[A-Za-z0-9]{1,64}$/.test(c)){ lsSet(_ST_CODE_KEY,c); _stLaden(); } };
    return;
  }
  body.innerHTML="<p>Lade …</p>";
  const tage=+document.getElementById("st-zr").value;
  const qs=new URLSearchParams();
  if(tage){ const d=new Date(Date.now()-(tage-1)*864e5); qs.set("von",new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Berlin"}).format(d)); }
  try{
    const r=await fetch("/api/visits/archiv?"+qs,{headers:{"X-Admin-Code":code,Accept:"application/json"},cache:"no-store"});
    if(r.status===403){ localStorage.removeItem(_ST_CODE_KEY); body.innerHTML="<p>Code falsch.</p>"; setTimeout(_stLaden,1200); return; }
    const d=await r.json();
    if(!d.ok) throw new Error(d.error||"Fehler");
    // Gesamt- und Tageszahl wie in der Sidebar (ohne sid: zählt nichts, liest nur)
    try{ const z=await (await fetch("/api/visits",{headers:{Accept:"application/json"},cache:"no-store"})).json(); if(z&&z.ok) d.zaehler=z; }catch{}
    d.zeitraum=tage;
    _stDaten=d; _stZeichnen(d);
  }catch(e){ body.innerHTML="<p>Archiv nicht erreichbar ("+_stEsc(e.message)+"). Lokal ohne Pi-Dienst ist das normal.</p>"; }
}
const _stKpi=(wert,txt)=>`<div class="st-kpi"><b>${wert}</b><span>${txt}</span></div>`;
function _stZeichnen(d){
  const T=_stTageFuellen(d);
  const besuche=T.reduce((s,t)=>s+t.besuche,0);
  const z=d.zaehler||{}, kpi=_stKpi;
  const chart=_stTagChart(T);
  const fmt=n=>Number.isFinite(n)?n.toLocaleString("de"):"–";
  // Bei "Alles" fehlen in der Tagessumme die Besuche aus der Netlify-Zeit (nur als Gesamtwert übernommen, ohne Tage)
  const alt=!d.zeitraum&&Number.isFinite(z.total)?z.total-besuche:0;
  const zr=d.zeitraum?`letzte ${d.zeitraum} Tage`:(T.length?`seit ${_stTagText(T[0].tag)}${T[0].tag.slice(0,4)}`:"alle Tage")+(alt>0?`; dazu ${fmt(alt)} ältere Besuche ohne Tageswert = ${fmt(z.total)} gesamt`:"");
  document.getElementById("st-body").innerHTML=`<h3 class="st-sub">Besucherzähler (wie in der Sidebar)</h3>
<div class="st-kpis">${kpi(fmt(z.total),"Besuche gesamt (seit Start)")}${kpi(fmt(z.today),"Besuche heute")}${kpi(fmt(besuche),"Besuche im Zeitraum ("+zr+")")}${kpi(T.length?fmt(Math.round(besuche/T.length)):"–","Ø Besuche pro Tag im Zeitraum")}</div>
<div class="st-grid"><div class="st-box" style="grid-column:1/-1"><h3>Besuche je Tag</h3>${chart}</div></div>
<div id="st-det">${_stDetails(d,null)}</div>
<p class="st-note">Anonyme Tagessummen ohne Cookies und ohne IP-Adressen. Verweildauer = Zeit mit sichtbarem Tab. Die Tagesbesuche stammen aus dem Besucherzähler und gibt es erst seit dem Umzug auf den eigenen Server (30.09.2026); die rund 200 Besuche davor stecken nur in „gesamt“. Dein eigener Browser wird im Archiv nicht mitgezählt.</p>`;
  _stTagWire(T,d);
}
// Detail-Kästen für den ganzen Zeitraum (tag=null) oder nur einen Tag (Klick auf einen Balken)
function _stDetails(d,tag){
  const sum={};   // merkmal -> wert -> [anzahl, ms]
  for(const [t,m,w,n,ms] of d.zeilen){ if(tag&&t!==tag) continue; const a=((sum[m]=sum[m]||{})[w]=sum[m][w]||[0,0]); a[0]+=n; a[1]+=ms; }
  const g=(m,w)=>(sum[m]&&sum[m][w])||[0,0];
  const [sitz,sitzMs]=g("sitzung","alle");
  const aufrufe=Object.values(sum.seite||{}).reduce((s,a)=>s+a[0],0);
  const kpi=_stKpi, fmt=n=>n.toLocaleString("de");
  _stSum=sum;
  const liste=(m,titel,_n,mitZeit)=>_stListe(m,titel,sum[m],mitZeit?"Aufrufe":"Sitzungen",mitZeit);
  const stunden=Array.from({length:24},(_,h)=>g("stunde",String(h).padStart(2,"0"))[0]), smx=Math.max(1,...stunden);
  const uhr=`<svg class="st-chart" viewBox="0 0 960 150" role="img" aria-label="Sitzungen je Uhrzeit">${stunden.map((n,h)=>`<rect x="${h*40+5}" y="${130-n/smx*110}" width="30" height="${n/smx*110}" fill="currentColor" opacity=".75"><title>${h} Uhr: ${n}</title></rect>${n?`<text x="${h*40+20}" y="${126-n/smx*110}" font-size="12" text-anchor="middle" fill="currentColor">${n}</text>`:""}<text x="${h*40+20}" y="146" font-size="12" text-anchor="middle" fill="currentColor">${h}</text>`).join("")}</svg>`;
  const titel=tag?`Details für ${_stEsc(_stTagText(tag,true))}`:"Details für den ganzen Zeitraum";
  const knopf=tag?` <button type="button" id="st-alle" style="margin-left:8px">Alle Tage zeigen</button>`:"";
  const vorArchiv=tag&&tag<"2026-11-03";
  return `<h3 class="st-sub" style="margin-top:16px">${titel}${knopf}</h3>
<p class="st-note" style="margin:-4px 0 10px">${tag?"":"Balken oben anklicken = nur dieser Tag. "}Jede Zeile (Seite, Herkunft, Land, Gerät, Sprache …) ist anklickbar und zeigt ihre Verknüpfungen. Das Besuchs-Archiv erfasst Details seit 03.11.2026, ca. 15:10 Uhr, Verknüpfungen seit 03.11.2026 abends.</p>
${vorArchiv?`<p class="st-info">Für diesen Tag gibt es keine Details: das Archiv lief da noch nicht. Es gibt nur die Besuchszahl aus dem Zähler.</p>`:`<div id="st-vk"></div><div class="st-kpis">${kpi(fmt(sitz),"Sitzungen mit Details")}${kpi(fmt(aufrufe),"Seitenaufrufe")}${kpi(sitz?_stDauer(sitzMs/sitz):"–","Ø aktive Zeit je Sitzung")}${kpi(sitz?(aufrufe/sitz).toFixed(1).replace(".",","):"–","Seiten je Sitzung")}</div>
<p class="st-note" style="margin:-6px 0 12px">Seitenaufrufe und Verweildauer kommen zeitversetzt an: wenn der Besucher den Tab wechselt oder schließt, spätestens jede Minute. Die letzte Minute laufender Besuche fehlt also noch.</p>
<div class="st-grid">
${liste("seite","Seiten: Aufrufe und Ø Verweildauer",_stName,true)}${liste("einstieg","Einstiegsseiten",_stName)}${liste("quelle","Herkunft")}
${liste("land","Länder",w=>_ST_LAND?(_ST_LAND.of(w.toUpperCase())||w):w)}${liste("geraet","Geräte")}${liste("sprache","Browsersprache")}
<div class="st-box" style="grid-column:1/-1"><h3>Sitzungsstart nach Uhrzeit (Berlin)</h3>${uhr}</div></div>`}`;
}
// ---- Verknüpfungen: Klick auf eine Zeile zeigt, wie sich dieser Wert auf die anderen Merkmale verteilt.
// Grundlage sind die Paar-Summen des Servers (x.A.B = "a|b"): beim Sitzungsstart alle Paare aus _ST_PAAR (zählt Sitzungen),
// bei den Seitenaufrufen Seite x Herkunft/Land/Gerät/Sprache (zählt Aufrufe und Verweildauer).
let _stSum=null, _stVkSel=null;
const _ST_PAAR=["einstieg","quelle","land","geraet","sprache"], _ST_SFELD=["quelle","land","geraet","sprache"];
const _ST_TITEL={seite:"Seiten",einstieg:"Einstiegsseiten",quelle:"Herkunft",land:"Länder",geraet:"Geräte",sprache:"Browsersprache"};
function _stNm(m,w){
  if(m==="seite"||m==="einstieg") return _stName(w);
  if(m==="land") return _ST_LAND?(_ST_LAND.of(w.toUpperCase())||w):w;
  return w;
}
// kurze Dauer für enge Tabellenspalten: 42 s, 1:36 min, 1:05 h
function _stKurz(ms){ const s=Math.round(ms/1000); if(s<60) return s+" s"; const m=Math.floor(s/60); if(m<60) return m+":"+String(s%60).padStart(2,"0")+" min"; return Math.floor(m/60)+":"+String(m%60).padStart(2,"0")+" h"; }
function _stListe(m,titel,obj,spalte,mitZeit,max=25,leer="Noch keine Daten."){
  const e=Object.entries(obj||{}).filter(x=>x[1][0]||x[1][1]).sort((a,b)=>b[1][0]-a[1][0]||b[1][1]-a[1][1]);
  if(!e.length) return `<div class="st-box"><h3>${titel}</h3><p class="st-note">${leer}</p></div>`;
  const ges=e.reduce((s,x)=>s+x[1][0],0), top=Math.max(...e.map(x=>x[1][0]))||1;
  const sel=_stVkSel&&_stVkSel[0]===m?_stVkSel[1]:null;
  const zeilen=e.slice(0,max).map(([w,[n,ms]])=>`<tr class="st-r${w===sel?" st-on":""}" tabindex="0" data-m="${m}" data-w="${_stEsc(w)}" title="Anklicken: Verknüpfungen zeigen"><td>${_stEsc(_stNm(m,w))}<div class="st-bar" style="width:${Math.max(2,n/top*100)}%"></div></td><td class="n">${n.toLocaleString("de")}</td>${mitZeit?`<td class="n z" title="Gesamtzeit ${_stDauer(ms)}">${n?_stKurz(ms/n):"–"}</td>`:""}</tr>`).join("");
  const mehr=e.length>max?`<p class="st-note" style="margin-top:4px">… und ${e.length-max} weitere</p>`:"";
  return `<div class="st-box"><h3>${titel}</h3><table><tr><th>${ges.toLocaleString("de")} gesamt</th><th class="n">${spalte}</th>${mitZeit?`<th class="n z">Ø Zeit</th>`:""}</tr>${zeilen}</table>${mehr}</div>`;
}
function _stVkHtml(m,w){
  const sum=_stSum||{}, boxen=[];
  // Paar-Merkmal auf eine Seite festlegen und die andere Seite aufsummieren
  const teil=(merk,links)=>{ const o={}; for(const [k,[n,ms]] of Object.entries(sum[merk]||{})){ const p=k.split("|"); if((links?p[0]:p[1])!==w) continue; const a=(o[links?p[1]:p[0]]=o[links?p[1]:p[0]]||[0,0]); a[0]+=n; a[1]+=ms; } return o; };
  const leer="Für diesen Wert noch keine Verknüpfung erfasst.";
  let kopf;
  if(m==="seite"){
    const [n,ms]=(sum.seite||{})[w]||[0,0];
    kopf=`${n.toLocaleString("de")} Aufrufe, Ø ${n?_stDauer(ms/n):"–"} je Aufruf`;
    for(const f of _ST_SFELD) boxen.push(_stListe(f,_ST_TITEL[f],teil("x.seite."+f,true),"Aufrufe",true,10,leer));
  }else{
    const n=((sum[m]||{})[w]||[0])[0], i=_ST_PAAR.indexOf(m);
    kopf=`${n.toLocaleString("de")} ${m==="einstieg"?"Sitzungen mit diesem Einstieg":"Sitzungen"}`;
    if(_ST_SFELD.includes(m)) boxen.push(_stListe("seite","Gelesene Seiten",teil("x.seite."+m,false),"Aufrufe",true,10,leer));
    for(const o of _ST_PAAR){ if(o===m) continue; const j=_ST_PAAR.indexOf(o); boxen.push(_stListe(o,_ST_TITEL[o],teil(i<j?`x.${m}.${o}`:`x.${o}.${m}`,i<j),"Sitzungen",false,10,leer)); }
  }
  return `<div class="st-vk"><h3>🔗 ${_ST_TITEL[m]||m}: ${_stEsc(_stNm(m,w))} <span style="font-weight:400;font-size:.8rem;opacity:.8">${kopf}</span><button type="button" id="st-vk-zu" style="margin-left:auto">✕ Schließen</button></h3>
<p class="st-note" style="margin:0 0 8px">Zeilen hier sind ebenfalls anklickbar. Verknüpfungen gibt es erst ab 03.11.2026 abends, ältere Sitzungen fehlen darin.</p><div class="st-grid">${boxen.join("")}</div></div>`;
}
function _stVkZeigen(scroll){
  const ziel=document.getElementById("st-vk"); if(!ziel) return;
  document.querySelectorAll("#st-det tr.st-r").forEach(r=>r.classList.toggle("st-on",!!_stVkSel&&r.dataset.m===_stVkSel[0]&&r.dataset.w===_stVkSel[1]));
  ziel.innerHTML=_stVkSel?_stVkHtml(_stVkSel[0],_stVkSel[1]):"";
  if(scroll&&_stVkSel) ziel.scrollIntoView({block:"nearest",behavior:"smooth"});
}
// Lückenlose Tagesliste (Tage ohne Besuch = 0) vom Zeitraumbeginn bzw. ersten Datentag bis heute
function _stTageFuellen(d){
  const m=new Map(d.tage.map(t=>[t.tag,t.besuche]));
  const heute=d.heute||new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Berlin"}).format(new Date());
  let start=d.tage.length?d.tage[0].tag:heute;
  if(d.zeitraum){ const s=new Date(Date.parse(heute+"T12:00:00Z")-(d.zeitraum-1)*864e5).toISOString().slice(0,10); if(s<start) start=s; }
  const out=[];
  for(let t=Date.parse(start+"T12:00:00Z"),e=Date.parse(heute+"T12:00:00Z");t<=e&&out.length<4000;t+=864e5){
    const tag=new Date(t).toISOString().slice(0,10); out.push({tag,besuche:m.get(tag)||0});
  }
  return out;
}
function _stTagText(tag,lang){
  const dt=new Date(tag+"T12:00:00Z");
  return lang?dt.toLocaleDateString("de-DE",{weekday:"long",day:"2-digit",month:"2-digit",year:"numeric",timeZone:"UTC"})
             :dt.toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit",timeZone:"UTC"});
}
// Balkendiagramm als HTML: Skala links, Wert über dem Balken (bei bis zu 45 Tagen), Datum darunter, Balken anklickbar
function _stTagChart(T){
  if(!T.length) return "<p class='st-note'>Keine Tageswerte.</p>";
  const mx=Math.max(1,...T.map(t=>t.besuche));
  const roh=mx/4, p=10**Math.floor(Math.log10(roh)), schritt=[1,2,2.5,5,10].map(f=>f*p).find(s=>s>=roh)||p*10;
  const oben=Math.max(schritt,Math.ceil(mx/schritt)*schritt);
  const H=160, X=18, V=14;   // Balkenhöhe, Datumszeile, Wertzeile (px)
  const lin=[];
  for(let w=0;w<=oben+1e-9;w+=schritt) lin.push(`<div class="st-tg" style="bottom:${X+w/oben*H}px"><span>${Math.round(w).toLocaleString("de")}</span></div>`);
  const jedes=T.length<=16?1:T.length<=45?Math.ceil(T.length/15):Math.ceil(T.length/12);
  const werte=T.length<=45;
  const heute=T.length-1;
  const cols=T.map((t,i)=>`<button type="button" class="st-col${i===heute?" st-heute":""}" data-i="${i}" title="${_stTagText(t.tag,true)}: ${t.besuche.toLocaleString("de")} Besuche" aria-label="${_stTagText(t.tag,true)}: ${t.besuche} Besuche"><span class="st-v">${werte&&t.besuche?t.besuche.toLocaleString("de"):""}</span><div class="st-b" style="height:${t.besuche/oben*H}px"></div><span class="st-x">${(heute-i)%jedes===0?_stTagText(t.tag):""}</span></button>`).join("");
  return `<div class="st-tc" style="height:${H+X+V}px">${lin.join("")}<div class="st-tcols" style="height:100%">${cols}</div></div>
<div class="st-info" id="st-tinfo" aria-live="polite"></div>
<p class="st-note">Balken antippen oder anklicken: zeigt den Tag und filtert alle Details unten auf diesen Tag. Der schraffierte Balken ist heute (läuft noch). Spitze: ${mx.toLocaleString("de")} Besuche.</p>`;
}
function _stTagWire(T,d){
  const box=document.querySelector("#st-body .st-tcols"), info=document.getElementById("st-tinfo"), det=document.getElementById("st-det");
  if(!box||!info||!det) return;
  const avg=T.length?T.reduce((s,t)=>s+t.besuche,0)/T.length:0;
  const alle=()=>{
    box.querySelectorAll(".st-sel").forEach(b=>b.classList.remove("st-sel"));
    info.innerHTML=`Kein Tag gewählt: unten stehen die Details für den ganzen Zeitraum. Ø ${Math.round(avg).toLocaleString("de")} Besuche pro Tag.`;
    det.innerHTML=_stDetails(d,null); _stVkZeigen();
  };
  const zeigen=i=>{
    const t=T[i]; if(!t) return;
    box.querySelectorAll(".st-sel").forEach(b=>b.classList.remove("st-sel"));
    const b=box.querySelector(`[data-i="${i}"]`); if(b) b.classList.add("st-sel");
    const v=i>0?T[i-1].besuche:null, diff=v===null?"":` · Vortag ${v.toLocaleString("de")} (${t.besuche-v>=0?"+":""}${(t.besuche-v).toLocaleString("de")})`;
    info.innerHTML=`<b>${_stEsc(_stTagText(t.tag,true))}${i===T.length-1?" (heute, läuft noch)":""}:</b> ${t.besuche.toLocaleString("de")} Besuche${diff} · Ø im Zeitraum ${Math.round(avg).toLocaleString("de")} · Details unten gelten jetzt nur für diesen Tag`;
    det.innerHTML=_stDetails(d,t.tag); _stVkZeigen();
  };
  box.addEventListener("click",e=>{ const b=e.target.closest(".st-col"); if(b) zeigen(+b.dataset.i); });
  const zeile=r=>{ const neu=[r.dataset.m,r.dataset.w]; _stVkSel=_stVkSel&&_stVkSel[0]===neu[0]&&_stVkSel[1]===neu[1]?null:neu; _stVkZeigen(true); };
  det.addEventListener("click",e=>{
    if(e.target.closest("#st-alle")) return alle();
    if(e.target.closest("#st-vk-zu")){ _stVkSel=null; return _stVkZeigen(); }
    const r=e.target.closest("tr.st-r"); if(r) zeile(r);
  });
  det.addEventListener("keydown",e=>{ const r=e.target.closest&&e.target.closest("tr.st-r"); if(r&&(e.key==="Enter"||e.key===" ")){ e.preventDefault(); zeile(r); } });
  _stVkSel=null;
  alle();
  box.scrollLeft=box.scrollWidth;   // bei vielen Tagen rechts (heute) beginnen
}
function _stCsv(){
  if(!_stDaten) return;
  const z=[["tag","merkmal","wert","anzahl","summe_ms"],..._stDaten.tage.map(t=>[t.tag,"besuche","alle",t.besuche,0]),..._stDaten.zeilen];
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob(["﻿"+z.map(r=>r.map(x=>/[;"\n]/.test(String(x))?'"'+String(x).replace(/"/g,'""')+'"':x).join(";")).join("\n")],{type:"text/csv;charset=utf-8"}));
  a.download="besuchs-archiv-"+(_stDaten.heute||"stand")+".csv";
  a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}

// ===== ACCESSORIES =====

// ===== DR-A2 Accessoires (design-rest 01.11.2026) =====
// Kopf (drHead, Szene reg-delesyia), Legende als cdNote, Typ-Pillen mit Anzahl (drSelPillsMount auf #accf-type, das Select bleibt
// Quelle der Wahrheit), Karten kompakt (Effekt sichtbar, Quelle + Notiz im Aufklapper). Neu (G5): „Gefunden“-Knopf je Karte,
// Speicher cd_r2_acc_have = Liste von Accessoire-Namen, Pillen „Alle / Offen / Gefunden“, Kachel „Gefunden x/48“ im Kopf.
const _DRA2_ACC_KEY='cd_r2_acc_have';
let _drA2AccMode='all';
function _drA2AccHave(){const a=lsJson(_DRA2_ACC_KEY,[]);return new Set(Array.isArray(a)?a.filter(x=>typeof x==='string'):[]);}
/* Aktive Suche nach eigenem Neu-Rendern/Filtern erneut anwenden und Aufklapper öffnen, wenn der Treffer nur dort steht. */
function _drA2Reapply(root){
  const si=document.getElementById('si'),q=((si&&si.value)||'').trim();
  if(!q||!root)return;
  _reapplyActiveSearch(root);
  const qF=_fold(q);
  root.querySelectorAll('[data-s]:not(.hide)').forEach(el=>_openItemDetailsForSearch(el,qF));
}
function _drA2AccCard(a,show,have){
  const s=[a.name,a.type,a.effect,a.source,a.notes].join(' ').toLowerCase();
  const badge=a.type==='Ring'?'tw':a.type==='Necklace'?'tr':a.type==='Earring'?'tg':'tx';
  const vis=[a.name,a.type,a.effect].join(' ');
  const hid=[a.source,a.notes].filter(Boolean).join(' ');
  const body=`<div class="crow"><span class="cl">Quelle</span><span class="cv">${escHtml(deT(a.source))}</span></div>`
    +(a.notes?`<div class="crow"><span class="cl">Notiz</span><span class="cv" style="color:var(--dim)">${escHtml(deT(a.notes))}</span></div>`:'');
  return `<div class="card cd-spot dra2-acc${show?'':' hide'}${have?' dra2-have':''}" data-t="${escHtml(a.type)}" data-filtered="${show?'0':'1'}" data-s="${escHtml(s)}" data-item-id="${escHtml(a.name)}" data-item-visible="${escHtml(vis)}" data-item-hidden="${escHtml(hid)}">
      <div class="acc-icon-hd">${a.icon?`<img class="acc-item-ico" src="${SYNTH_CDN}${a.icon}" width="112" height="112" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:accTypeIcon(a.type)}</div>
      <div class="ct">${escHtml(deT(a.name))}</div>
      <div class="cm"><span class="tag ${badge}">${escHtml(deT(a.type))}</span>${a.dlc?' <span class="tag tdlc">DLC</span>':''}${/unbestätigt|ungeprüft/i.test(hid)?' <span class="tag tw" title="Vermerk unter Quelle / Notiz">Details unbestätigt</span>':''}</div>
      <div class="crows">
        <div class="itk-face"><div class="crow"><span class="cl">Effekt</span><span class="cv" style="color:var(--gold)">${escHtml(deT(a.effect))}</span></div></div><div class="itk-fx">${_itkFromEffect(a.effect,['atk','def','hp'],null,'')}</div>
        <details class="item-more dra2-more"><summary onclick="this.parentElement.removeAttribute('data-srch-open')">Quelle / Notiz</summary><div class="item-more-body">${body}</div></details>
      </div>
      <div class="dra2-acts">
        <button type="button" class="defeat-btn dra2-have-btn${have?' on':''}" aria-pressed="${have?'true':'false'}" onclick="_drA2AccToggle('${escJsStr(a.name)}',this)">${have?'✓ Gefunden':'+ Gefunden'}</button>
        <button class="map-pin-btn" onclick="showMapLoc('${escJsStr(a.name)}','${escJsStr(a.source)}','Accessoire — ${escJsStr(a.type)}')">${foBtn(a.name)}</button>
      </div>
    </div>`;
}
/* Kachel „Gefunden“ im Kopf und Status-Pillen in place nachziehen (kein Neu-Mounten des Kopfs, damit Szene und Zähler ruhig bleiben). */
function _drA2AccStatus(){
  const have=_drA2AccHave(),n=ACCESSORIES.filter(a=>have.has(a.name)).length,t=ACCESSORIES.length;
  const dd=document.querySelectorAll('#dr-head-accessories .cd-hero-stat dd');
  if(dd[3]&&dd[3].textContent!==n+'/'+t)dd[3].textContent=n+'/'+t;
  const row=document.getElementById('dra2-acc-have-row');
  if(row&&row.dataset.n!==String(n)){
    row.dataset.n=String(n);
    row.innerHTML='<span class="dr-pl" aria-hidden="true">Status</span>'+cdPills([{v:'all',t:'Alle',n:t},{v:'open',t:'Offen',n:t-n},{v:'have',t:'Gefunden',n:n}]
      .map(x=>Object.assign(x,{on:x.v===_drA2AccMode})),{name:'dra2-acc-have',label:'Accessoires nach Fundstatus filtern'});
  }
}
function _drA2AccToggle(name,btn){
  const raw=lsJson(_DRA2_ACC_KEY,[]);let arr=Array.isArray(raw)?raw.slice():[];
  const was=arr.includes(name);
  arr=was?arr.filter(x=>x!==name):arr.concat(name);
  lsSet(_DRA2_ACC_KEY,JSON.stringify(arr));
  const now=!was,card=btn&&btn.closest('.card');
  if(btn){btn.classList.toggle('on',now);btn.setAttribute('aria-pressed',now?'true':'false');btn.textContent=now?'✓ Gefunden':'+ Gefunden';}
  if(card){
    card.classList.toggle('dra2-have',now);
    if(_drA2AccMode!=='all'&&(_drA2AccMode==='have')!==now){card.classList.add('hide');card.dataset.filtered='1';}
  }
  _drA2AccStatus();
}
function renderAccessories(){
  const sel=document.getElementById('accf-type');
  // Typen aus den Daten: jeder type-Wert ausserhalb von Ring/Necklace/Earring (z. B. kuenftige Spezial-Accessoires) bekommt automatisch
  // eine Filteroption; Badge, Icon und Verlauf fallen fuer unbekannte Typen auf die neutrale Variante zurueck.
  const known=[...sel.options].map(o=>o.value);
  [...new Set(ACCESSORIES.map(a=>a.type))].forEach(t=>{if(t&&!known.includes(t)){const o=document.createElement('option');o.value=t;o.textContent=t;sel.appendChild(o);}});
  const f=sel.value,have=_drA2AccHave(),mode=_drA2AccMode,grid=document.getElementById('acc-grid');
  grid.innerHTML=ACCESSORIES.map(a=>{
    const h=have.has(a.name);
    const show=(!f||a.type===f)&&(mode==='all'||(mode==='have')===h);
    return _drA2AccCard(a,show,h);
  }).join('');
  if(!document.getElementById('dr-head-accessories')){
    const cnt=t=>ACCESSORIES.filter(a=>a.type===t).length;
    drMount('accessories',drHead({kicker:'Ausrüstung',title:'Accessoires',sub:'Ringe, Ohrringe und Halsketten mit Werten.',scene:['reg-delesyia'],glyph:'❖',tone:'violet',
      stats:[[ACCESSORIES.length,'Accessoires'],[cnt('Ring'),'Ringe'],[cnt('Necklace'),'Halsketten'],[ACCESSORIES.filter(a=>have.has(a.name)).length+'/'+ACCESSORIES.length,'Gefunden']],
      links:[['weapons','Waffen'],['armor','Rüstungen'],['cores','Abyss-Ausrüstung'],['dlc-ausruestung','DLC · Ausrüstung']]}));
  }
  const note=document.getElementById('dra2-acc-note');
  if(note&&!note.firstChild)note.innerHTML=cdNote('„(+10)“ hinter einem Wert bedeutet: Wert bei voller Verfeinerung (Refinement +10), nicht der Grundwert.',{kind:'info',title:'Legende'});
  if(!document.querySelector('.dr-pillrow[data-dr-for="accf-type"]'))
    drSelPillsMount('accf-type',{title:'Typ',count:v=>v===''?ACCESSORIES.length:ACCESSORIES.filter(a=>a.type===v).length,text:{'':'Alle'}});
  _drA2AccStatus();
  _drA2Reapply(grid);
}
document.addEventListener('cd-pills',function(e){if(e.detail&&e.detail.name==='dra2-acc-have'){_drA2AccMode=e.detail.value||'all';renderAccessories();}});

// ===== WITCHES =====
/* DR-B2 (design-rest): Kopf (drHead), Intro wortgleich in drInfo, Satz "Nicht verwechseln" als cdNote, kompakte Karten.
   Sichtbar: Porträt, Name, Kapitel-Gate, Ort, kurze Dienste und Sanctums als Chips, "Auf Karte". Im Aufklapper (details.item-more):
   Händlerware, Questlinie, Tipp (und der volle Ort, wenn er oben gekürzt ist). Suche: data-s = Volltext, data-item-visible/-hidden. */
const _DRB2_WITCH_INTRO=`Die Hexen sind die zentralen Abyss-Core-Dienstleisterinnen: Sockel erstellen, Cores einsetzen (Embed) und extrahieren — und ab Elowen zusätzlich Cores craften sowie per <strong>Synthese</strong> kombinieren (2× gleicher Core derselben Stufe → 1× nächsthöhere Stufe; <strong>kein</strong> Stufen-System pro Hexe). Die Novizin <strong>Sylvia</strong> bietet laut Guides nur die Workshop-Basis (keine Synthese/kein Crafting; questlog ordnet ihr allerdings dieselbe Werkstatt-Rezeptliste zu wie den übrigen Hexen). Die vier regionalen Sanctum-Hexen haben je eine eigene Questlinie; Wohnort und Sanctums liegen dabei nicht immer in derselben Region (Lyselia wohnt in Demeniss, ihre Sanctums liegen in Delesyia; Areciel wohnt nahe Urdavah in der Crimson Desert, ihre Sanctums liegen in Demeniss und am Red River). Die versteckte <strong>Weiße Krähe</strong> ist erst nach 4 Witch's Tokens erreichbar. Seit Patch 2.05.00 (13.11.2026) gehört auch <strong>Abyss-Ausrüstung</strong> zu den Vertrauens-Belohnungen der Hexen (offizielle Patch-Notizen, boardNo 157). Nicht verwechseln: <strong>Hexe Marie</strong> („Black Witch“, Kap. 9) ist keine Dienstleisterin, sondern eine feindliche Hexe und Boss (eigene questlog-Fraktion, Demeniss).`;
/* Fehlt das Porträt oder lädt es nicht, bleibt das vorhandene Symbol (WITCH_ICON_SVG) im Rahmen. */
function _drB2Fb(img){const a=img.parentElement;if(!a)return;a.classList.add('drb2-fb');a.innerHTML=WITCH_ICON_SVG[a.dataset.n]||'<i class="cd-g" aria-hidden="true">☾</i>';}
function _drB2WitchHead(){
  const nSanc=WITCHES.reduce((n,w)=>n+(w.sanctums||[]).length,0),
    nSyn=WITCHES.filter(w=>(w.services||[]).some(x=>/^Core-Synthese/.test(x))).length;
  return drHead({kicker:'Ausrüstung',title:'Hexen & Fusion',glyph:'☾',tone:'violet',scene:['te-witches'],
    sub:'Die Hexen sind die zentralen Abyss-Core-Dienstleisterinnen: Sockel erstellen, Cores einsetzen (Embed) und extrahieren.',
    stats:[[WITCHES.length,'Hexen'],[nSanc,'Sanctums erfasst'],[nSyn,'mit Core-Synthese']],
    links:[['synthesis','Abyss-Synthese'],['cores','Abyss-Ausrüstung'],['checklists','Checklisten'],['secrets','Geheimnisse & Lore']],
    after:cdNote({h:'Nicht verwechseln: <strong>Hexe Marie</strong> („Black Witch“, Kap. 9) ist keine Dienstleisterin, sondern eine feindliche Hexe und Boss (eigene questlog-Fraktion, Demeniss).'},{kind:'info'})
      +drInfo({title:'Hexen im Überblick',lead:'Die vier regionalen Sanctum-Hexen haben je eine eigene Questlinie; Wohnort und Sanctums liegen dabei nicht immer in derselben Region …',
        icon:'☾',tone:'violet',h:_DRB2_WITCH_INTRO})});
}
function _drB2WitchCard(w){
  const e=cdEsc,LONG=64,sv=w.services||[],qs=w.quests||[],sa=w.sanctums||[];
  const shop=sv.filter(x=>/^Händlerware/.test(x)),svc=sv.filter(x=>!/^Händlerware/.test(x));
  const chipS=svc.filter(x=>x.length<=LONG),lineS=svc.filter(x=>x.length>LONG),chipA=sa.filter(x=>x.length<=LONG),lineA=sa.filter(x=>x.length>LONG);
  const longLoc=String(w.location||'').length>110;
  const parts=[qs.length&&'Questlinie',w.tip&&'Tipp',shop.length&&'Händlerware'].filter(Boolean);
  const lbl=parts.length>1?parts.slice(0,-1).join(', ')+' und '+parts[parts.length-1]:(parts[0]||'');
  const sFull=[w.name,w.chapter,w.location,sv.join(' '),qs.join(' '),sa.join(' '),w.tip].join(' ').toLowerCase();
  const sVis=[w.name,w.chapter,w.location,svc.join(' '),sa.join(' ')].join(' ').toLowerCase();
  const sHid=[shop.join(' '),qs.join(' '),w.tip].join(' ').toLowerCase();
  const body=(longLoc?`<div class="drb2-blk"><div class="drb2-k">Ort</div><p>${e(deT(w.location))}</p></div>`:'')
    +(shop.length?`<div class="drb2-blk"><div class="drb2-k">Händlerware</div>${shop.map(x=>`<p>${e(x)}</p>`).join('')}</div>`:'')
    +(qs.length?`<div class="drb2-blk"><div class="drb2-k">Questlinie &amp; Sanctums</div><ul class="drb2-q">${qs.map(q=>`<li><span class="drb2-dia" aria-hidden="true">◆</span><span>${e(q)}</span></li>`).join('')}</ul></div>`:'')
    +(w.tip?cdNote(w.tip,{kind:'info',title:'Tipp'}):'');
  return `<article class="witch-card cd-spot" style="--cd-acc:${e(w.color)}" data-go-id="${e(w.name)}" data-s="${e(sFull)}" data-item-id="${e(w.name)}" data-item-visible="${e(sVis)}" data-item-hidden="${e(sHid)}">
    <header class="drb2-hd">
      <span class="drb2-av${w.img?'':' drb2-fb'}" data-n="${e(w.name)}" aria-hidden="true">${w.img?`<img src="${e(w.img)}" width="88" height="88" loading="lazy" decoding="async" alt="" onerror="_drB2Fb(this)">`:(WITCH_ICON_SVG[w.name]||'')}</span>
      <div class="drb2-id"><h3 class="drb2-n">${e(w.name)}</h3><p class="drb2-ch">${e(w.chapter)}</p>${/ungeprüft|unbestätigt/i.test(w.tip||'')?'<span class="tag tw" title="Vermerk im Tipp">Tipp ingame ungeprüft</span>':''}</div>
    </header>
    <p class="drb2-loc">${cdIcon('pin')}${e(w.location)}</p>
    ${chipS.length||lineS.length?`<div class="drb2-grp"><div class="drb2-lbl">Dienste</div>${chipS.length?`<div class="drb2-chips">${chipS.map(x=>`<span class="cd-chip drb2-svc">${witchSvcIcon(x)}<span>${e(deT(x))}</span></span>`).join('')}</div>`:''}${lineS.map(x=>`<p class="drb2-long">${e(deT(x))}</p>`).join('')}</div>`:''}
    ${chipA.length||lineA.length?`<div class="drb2-grp"><div class="drb2-lbl">Sanktums</div>${chipA.length?`<div class="drb2-chips drb2-sanc">${chipA.map(x=>`<span class="cd-chip"><i class="cd-g" aria-hidden="true">◆</i><span>${e(deT(x))}</span></span>`).join('')}</div>`:''}${lineA.map(x=>`<p class="drb2-long">${e(deT(x))}</p>`).join('')}</div>`:''}
    <div class="drb2-act"><button type="button" class="map-pin-btn" onclick="showMapLoc('${escJsStr(w.name)}','${escJsStr(w.location)}','Hexe')">${foBtn(w.name)}</button></div>
    ${body?`<details class="item-more drb2-more"><summary>${e(lbl)}</summary><div class="item-more-body">${body}</div></details>`:''}
  </article>`;
}
function renderWitches(){
  const grid=document.getElementById('witch-grid');if(!grid)return;
  if(!document.getElementById('dr-head-witches'))drMount('witches',_drB2WitchHead());
  grid.innerHTML=WITCHES.map(_drB2WitchCard).join('');
}

// ===== WEAPON UPGRADES =====

// Redesign 10/2026: statt einer 5-Spalten-Tabelle ein Stufenpfad (1-4, 5-9, 10) plus eigene Karte
// fuer die Abyss-Gear-Slots. Grundlage sind die wortgetreuen Strukturfelder in WEAPON_UPGRADES
// (stufe/gruppen/bsp/fakten/...); mat und note bleiben vollstaendig in data-s und, wo sie nicht
// komplett in Strukturfelder aufgeteilt sind (noteGeteilt), im aufklappbaren Teil.
function _upgIco(ref){
  if(!ref)return '';
  const e=[].concat(typeof GATHERABLES!=='undefined'?GATHERABLES:[],typeof ITEMS!=='undefined'?ITEMS:[]).find(x=>x.name===ref);
  const p=e&&e.icon;if(!p)return '';
  const src=p.startsWith('/assets/')?SYNTH_CDN+p:p.startsWith('cd_assets/')?p:'';
  return src?`<img class="upg-ico" src="${escHtml(src)}" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.remove('upg-chip-i');this.remove()">`:'';
}
function _upgMat(u){
  return (u.gruppen||[]).map(g=>`<div class="upg-grp"><span class="upg-k">${escHtml(deT(g.t))}</span>${g.alt.map((a,i)=>`${i?'<span class="upg-oder">oder</span>':''}<div class="upg-chips">${a.m.map(m=>`<span class="upg-chip${m.ref&&_upgIco(m.ref)?' upg-chip-i':''}">${_upgIco(m.ref)}<span class="upg-cn">${escHtml(deT(m.n))}</span>${m.ab?`<span class="upg-ab">${escHtml(deT(m.ab))}</span>`:''}</span>`).join('')}${a.zb?`<span class="upg-zb">${escHtml(deT(a.zb))}</span>`:''}</div>`).join('')}</div>`).join('');
}
function _upgBsp(b){
  if(!b)return '';
  return `<div class="upg-bsp"><span class="upg-k">Beispiel ${escHtml(b.n)}</span><dl class="upg-bsp-l">${b.z.map(z=>`<div class="upg-bsp-r"><dt>Stufe ${escHtml(z[0])}</dt><dd>${escHtml(deT(z[1]))}</dd></div>`).join('')}</dl>${b.hw?`<p class="upg-hw">${escHtml(deT(b.hw))}</p>`:''}</div>`;
}
function _upgSuch(u){return [u.level,u.mat,u.effect,u.unlock,u.note].join(' ').toLowerCase();}
function renderWeaponUpgrade(){
  const pathEl=document.getElementById('wupgrade-path'),gearEl=document.getElementById('wupgrade-gear');
  if(!pathEl||!gearEl)return;
  const ortB=u=>`<p class="upg-ort upg-ort-${u.ort==='hexe'?'hexe':'schmied'}"><span aria-hidden="true">${u.ort==='hexe'?'✦':'⚒'}</span> ${escHtml(u.unlock)}</p>`;
  const fakten=u=>u.fakten&&u.fakten.length?`<div class="upg-fakten">${u.fakten.map(f=>`<span class="upg-fakt">${escHtml(deT(f))}</span>`).join('')}</div>`:'';
  const mehr=u=>{
    const body=_upgBsp(u.bsp)+(u.noteGeteilt?'':`<div class="upg-note"><span class="upg-k">Notiz</span><p class="upg-rest">${escHtml(deT(u.note))}</p></div>`);
    return body?`<details class="item-more upg-more"><summary>${u.bsp?(u.noteGeteilt?'Beispiel zeigen':'Beispiel und Notiz'):'Notiz lesen'}</summary><div class="item-more-body">${body}</div></details>`:'';
  };
  const hidden=u=>[u.mat,u.note].join(' ');
  const vis=u=>[u.level,u.effect,u.unlock,u.hinweis,u.alt,(u.fakten||[]).join(' '),(u.gruppen||[]).map(g=>g.t+' '+g.alt.map(a=>a.m.map(m=>m.n+' '+(m.ab||'')).join(' ')+' '+(a.zb||'')).join(' ')).join(' '),(u.kosten||[]).map(k=>k.join(' ')).join(' ')].filter(Boolean).join(' ');
  const stufen=WEAPON_UPGRADES.filter(u=>u.system!=='gear');
  pathEl.innerHTML=stufen.map((u,i)=>`<li class="upg-step${u.max?' upg-max':''}" data-s="${escHtml(_upgSuch(u))}" data-item-id="${escHtml(u.level)}" data-item-visible="${escHtml(vis(u))}" data-item-hidden="${escHtml(hidden(u))}">
    <span class="upg-node" aria-hidden="true">${escHtml(deT(u.stufe||String(i+1)))}</span>
    <div class="card upg-card">
      <h4 class="upg-t">${escHtml(deT(u.level))}</h4>
      ${ortB(u)}
      <p class="upg-eff"><span class="upg-k">Effekt</span><span class="upg-ev">${escHtml(deT(u.effect))}</span></p>
      <div class="upg-mat">${_upgMat(u)}${u.alt?`<p class="upg-alt">${escHtml(deT(u.alt))}</p>`:''}</div>
      ${u.hinweis?`<p class="upg-hinweis"><span class="upg-k">Hinweis</span>${escHtml(deT(u.hinweis))}</p>`:''}
      ${fakten(u)}
      ${mehr(u)}
    </div>
  </li>`).join('');
  gearEl.innerHTML=WEAPON_UPGRADES.filter(u=>u.system==='gear').map(u=>`<article class="card upg-gear" data-s="${escHtml(_upgSuch(u))}" data-item-id="${escHtml(u.level)}" data-item-visible="${escHtml(vis(u))}" data-item-hidden="${escHtml(hidden(u))}">
    <div class="upg-gear-hd">
      <span class="upg-tile">${_upgIco('Abyss Gear')||'<span class="upg-tile-g" aria-hidden="true">✦</span>'}</span>
      <div class="upg-gear-tt"><h4 class="upg-t">${escHtml(deT(u.level))}</h4>${fakten(u)}</div>
    </div>
    <div class="upg-gear-bd">
      <div class="upg-gear-a">
        ${ortB(u)}
        <p class="upg-eff"><span class="upg-k">Effekt</span><span class="upg-ev">${escHtml(deT(u.effect))}</span></p>
        <div class="upg-mat">${_upgMat(u)}</div>
      </div>
      ${u.kosten?`<div class="upg-gear-b"><span class="upg-k">${escHtml(deT(u.kostenT||'Kosten'))}</span><dl class="upg-kost">${u.kosten.map(k=>`<div class="upg-kost-r"><dt>${escHtml(deT(k[0]))}</dt><dd><b>${escHtml(deT(k[1]))}</b>${k[2]?`<span class="upg-kost-x">${escHtml(deT(k[2]))}</span>`:''}</dd></div>`).join('')}</dl>${u.kostenQ?`<p class="upg-hw">${escHtml(deT(u.kostenQ))}</p>`:''}</div>`:''}
    </div>
    ${mehr(u)}
  </article>`).join('');
}

// ===== ITEMDEX: Bereichsleiste =====
// 165 Eintraege am Stueck waren zu viel fuer eine Liste. Die Feinkategorien sind zu sechs
// Oberbereichen gebuendelt; die Kategorie-Auswahl darunter zeigt nur noch die Kategorien des
// aktiven Bereichs, damit keine leeren Kombinationen waehlbar sind. Kategorien, die in keinem
// Bereich stehen, sammelt "Sonstiges" ein — eine spaeter ergaenzte Kategorie kann so nicht
// unbemerkt aus dem Filter fallen, was der alten festen option-Liste genau passiert war.
let ITEMDEX_BEREICH='',ITEMDEX_INIT=false;
function itemBereichVon(cat){const b=ITEM_BEREICHE.find(x=>x.cats.indexOf(cat)>-1);return b?b.key:'sonstiges';}
function fillItemdexCats(){
  const sel=document.getElementById('itemdex-cat');if(!sel)return;
  const rang=c=>{const i=ITEM_BEREICHE.findIndex(b=>b.key===itemBereichVon(c));return i<0?99:i;};
  const cats=[...new Set(ITEMS.filter(i=>!ITEMDEX_BEREICH||itemBereichVon(i.cat)===ITEMDEX_BEREICH).map(i=>i.cat))]
    .sort((a,b)=>rang(a)-rang(b)||a.localeCompare(b,'de'));
  sel.innerHTML='<option value="">Alle Kategorien</option>'+cats.map(c=>`<option value="${escHtml(c)}">${escHtml(deT(c))}</option>`).join('');
  sel.value='';
}
function setItemBereich(key){ITEMDEX_BEREICH=key;fillItemdexCats();renderItemdex();}
function renderItemBar(){
  const el=document.getElementById('itemdex-bar');if(!el)return;
  const z={};ITEMS.forEach(i=>{const k=itemBereichVon(i.cat);z[k]=(z[k]||0)+1;});
  const chips=[{key:'',label:'Alle',icon:'❒',n:ITEMS.length}]
    .concat(ITEM_BEREICHE.filter(b=>z[b.key]).map(b=>({key:b.key,label:b.label,icon:b.icon,n:z[b.key]})));
  if(z.sonstiges)chips.push({key:'sonstiges',label:'Sonstiges',icon:'❓',n:z.sonstiges});
  el.innerHTML='<span class="ibar-l">Bereich:</span>'+chips.map(c=>
    `<button class="ichip${ITEMDEX_BEREICH===c.key?' on':''}" onclick="setItemBereich('${c.key}')" aria-pressed="${ITEMDEX_BEREICH===c.key}">${c.icon} ${escHtml(c.label)}<span class="n">${deT(c.n)}</span></button>`).join('');
}
function renderItemdex(){
  if(!ITEMDEX_INIT){ITEMDEX_INIT=true;fillItemdexCats();}
  renderItemBar();
  renderCompendium('itemdex',ITEMS,'itemdex-cat',null,x=>!ITEMDEX_BEREICH||itemBereichVon(x.cat)===ITEMDEX_BEREICH);
}

// ===== SANCTUM GUIDE =====
// R2-B6: Die frühere Sanctum-Info (SANCTUM_GUIDE: Voraussetzung, Belohnung, Boss, Tipp) steht jetzt im Aufklapper
// "Belohnung & Tipp" jeder Sanctum-Zeile der Checkliste (_r2b6SancRow). Name bleibt für SEC_RENDERERS.
function renderSanctumGuide(){_r2b6Render();}

// ===== CHAPTER GUIDE =====
// R2 B3 (21.10.2026): schlanke Faltkarten (cdFold) mit Szene je Kapitel, Boss-Kette, Schritten (Hauptquests) und
// Filter-Pillen; Story-Reise oben in renderQuestTimeline. Hilfen mit Präfix r2b3, CSS im Anker R2-B3.
/* Eingeklappte Karte: handverlesene, WORTGETREUE Teilstrings aus CHAPTERS[i].items bzw. .boss (Schlüssel = num).
   Steht ein Eintrag nach einer Datenänderung nicht mehr im Text, fällt er weg (r2b3Pick). */
const R2B3_ITEMS={1:['Axiom Bracelet','Blinding Flash','Force Palm'],2:['Sword of the Lord','Wind Slash Core'],3:['Hollow Visage'],
  4:['Abyss-Artefakte','Refine-Materialien'],5:['Tauria Curved Sword',"Crow's Pursuit Core",'Blackwing Leather Armor'],6:['Elowens vier Sanctums'],
  7:['Melted Ambition','Hungering Fang Leather Cloak'],8:['Golden Vanguard','Official Knight Set','Spire of Clockwork Key'],
  9:['Crow Whisperer Staff','Earring of Dark Magic','Sanctum of Mortification'],10:['Leofric Musket'],11:['3 Fortress Keys','Golden Fire','Blackstar-Drachen-Reittier'],
  12:['Twisted Verdict','True Ending'],Epilog:['Expert Storyteller','Dark Executioner Leather Armor','Axe of the Apocalypse']};
const R2B3_BOSS={1:['Myurdin'],2:['Matthias','Kailok the Hornsplitter'],3:['Reed Devil'],4:['Tenebrum'],5:['Kearush the Slayer','Draven the Crowcaller'],
  6:['Cassius Morten'],7:['Ludvig','Myurdin'],8:['Gregor the Halberd of Carnage','Lucian Bastier'],9:['Hexe Marie','Master Du'],10:["Marni's Clockwork Mantis"],
  11:['Golden Star','Flying Fortress Orbian'],12:['Corrupted Caliburn','Umbra'],Epilog:[]};
let _r2b3F='all';
function r2b3Pick(list,txt){txt=String(txt||'');return (list||[]).filter(x=>txt.indexOf(x)>-1||txt.indexOf(deN(x))>-1);}
function r2b3Dash(t){return /^\s*[—–-]/.test(String(t||''));}
/* MAIN_QUESTS-Abschnitte eines Kapitels (Kapitel 1 umfasst laut Titel den Prolog) */
function r2b3MQ(c){
  if(typeof MAIN_QUESTS==='undefined')return [];
  return (c.num===1?['Prolog','1']:[String(c.num)]).map(k=>MAIN_QUESTS.find(m=>m.ch===k)).filter(Boolean);
}
/* Region wie chapAccent(): conf low / null entfällt */
function r2b3Reg(k){const m=typeof CH_REGION!=='undefined'&&CH_REGION[String(k)];return m&&m.region&&m.conf!=='low'?m:null;}
function r2b3Title(c,mq){const m=/^(.*?)\s*\(([^()]*)\)\s*$/.exec(c.title||'');return m?{de:m[1],en:m[2]}:{de:c.title||'',en:mq.map(x=>x.name).join(' / ')};}
/* Boss-Kette aus MAIN_QUESTS.boss: oberste Ebene an → (danach) und + (und) teilen, Klammerzusätze bleiben wortgetreu */
function r2b3Chain(s){
  const out=[];let d=0,cur='';s=String(s||'');
  for(let i=0;i<s.length;i++){const ch=s[i];if(ch==='(')d++;else if(ch===')')d--;
    if(!d&&(ch==='→'||(ch==='+'&&s[i-1]===' '))){if(cur.trim())out.push({t:cur.trim(),sep:ch});cur='';continue;}cur+=ch;}
  if(cur.trim())out.push({t:cur.trim(),sep:''});
  return out.map(x=>{const m=/^(.*?)\s*(\(.*\))\s*$/.exec(x.t);return {name:m?m[1]:x.t,note:m?m[2]:'',sep:x.sep};});
}
function r2b3Boss(name){
  if(typeof BOSSES==='undefined')return null;
  return BOSSES.find(b=>b.name===name)||BOSSES.find(b=>b.name.indexOf(name+' (')===0)||null;
}
function r2b3BossImg(b){return b&&typeof BOSS_IMGS!=='undefined'&&BOSS_IMGS[b.name]||null;}
function r2b3ChainHtml(chain){
  return '<ol class="r2b3-chain">'+chain.map(x=>{
    const b=r2b3Boss(x.name),img=r2b3BossImg(b);
    const inner='<span class="r2b3-bp" aria-hidden="true"><i>'+cdEsc(x.name.charAt(0))+'</i>'
      +(img?'<img src="'+cdEsc(img)+'" alt="" loading="lazy" decoding="async" width="44" height="44" onerror="this.remove()">':'')+'</span>'
      +'<span class="r2b3-bn"><b>'+cdEsc(deT(x.name))+'</b>'+(x.note?'<small>'+cdEsc(deT(x.note))+'</small>':'')+'</span>';
    const node=b?'<a class="r2b3-bc" href="'+cdGoHref('bosses',b.name)+'" data-go="bosses" data-goq="'+cdEsc(b.name)+'" title="Zum Boss-Eintrag">'+inner+'</a>'
      :'<span class="r2b3-bc">'+inner+'</span>';
    return '<li>'+node+(x.sep?'<span class="r2b3-sep" role="img" aria-label="'+(x.sep==='→'?'danach':'und')+'">'+(x.sep==='→'?cdIcon('go'):'+')+'</span>':'')+'</li>';
  }).join('')+'</ol>';
}
function r2b3Steps(mq){
  return mq.map(m=>(mq.length>1?'<p class="r2b3-sgh">'+cdEsc(deT(m.ch==='Prolog'?'Prolog':'Kapitel '+m.ch))+' · '+cdEsc(m.name)+'</p>':'')
    +'<ol class="r2b3-steps">'+m.quests.map(q=>{
      const t=typeof q==='object'?q.q:String(q),mm=/^(.*?)\s+(\(.*\))$/.exec(t);
      return '<li><a class="r2b3-step" href="'+cdGoHref('quests',t)+'" data-go="quests" data-goq="'+cdEsc(t)+'" data-tab="mq">'
        +'<span class="r2b3-st">'+cdEsc(deT(mm?mm[1]:t))+(mm?'<small>'+cdEsc(deT(mm[2]))+'</small>':'')+'</span>'
        +(q&&q.miss?'<span class="r2b3-sm">'+cdIcon('miss')+'Verpassbar</span>':'')+cdIcon('go','r2b3-sgo')+'</a></li>';
    }).join('')+'</ol>').join('');
}
function r2b3State(){
  const done=lsJson('cd_ch_done',[]),nx=CHAPTERS.find(c=>!done.includes(c.num));
  return {done,sp:(typeof loadSpoilerChapter==='function')?loadSpoilerChapter():0,next:nx?nx.num:null};
}
function r2b3Aside(c,st,nQ){
  const d=st.done.includes(c.num);
  return (d?'<span class="r2b3-doneb">'+cdIcon('check')+'Erledigt</span>':st.next===c.num?'<span class="r2b3-nextb">Als Nächstes</span>':'')
    +'<span class="r2b3-qn"><b>'+nQ+'</b> Quests</span>';
}
function r2b3Body(c,o){
  const noBoss=r2b3Dash(c.boss),bossTxt=noBoss?'Kein Boss '+String(c.boss).replace(/^\s*[—–-]\s*/,''):c.boss;
  const unl=o.mq.filter(m=>m.unlock).map(m=>m.unlock);
  /* Feinschliff: langer Tipp eingekürzt mit "Ganzen Tipp lesen" (voller Text bleibt im DOM und in data-s), direkt beim Bosskampf, zu dem er gehört */
  const tipLong=String(c.tip||'').length>240;
  const tip=c.tip?'<div class="r2b3-tipw'+(tipLong?' is-clamp':'')+'">'+cdNote(c.tip,{kind:'info',title:'Tipp',cls:'r2b3-tip'})
    +(tipLong?'<button type="button" class="r2b3-tipbtn" data-r2b3-tip aria-expanded="false">'+cdIcon('chev')+'<span>Ganzen Tipp lesen</span></button>':'')+'</div>':'';
  return '<div class="r2b3-sec"><h4 class="r2b3-h">'+cdIcon('atk')+'Bosskämpfe</h4>'
      +(o.chain.length?r2b3ChainHtml(o.chain):'')+'<p class="r2b3-bt">'+cdEsc(deT(bossTxt))+'</p>'+tip+'</div>'
    +'<div class="r2b3-grid">'
      +'<div class="r2b3-box r2b3-box--loot"><h4 class="r2b3-h">'+cdIcon('key')+'Schlüssel-Items</h4><p>'+cdEsc(deT(c.items))+'</p>'
      +(unl.length?'<p class="r2b3-unl"><b>Neu freigeschaltet:</b> '+cdEsc(unl.join(' · '))+'</p>':'')+'</div>'
      +(o.miss?cdNote(c.missable,{kind:'miss',cls:'r2b3-miss'}):c.missable?cdNote(c.missable,{kind:'info',title:'Verpassbar? Nein',cls:'r2b3-miss'}):'')+'</div>'
    +'<div class="r2b3-sec"><h4 class="r2b3-h">'+cdIcon('pin')+'Schritte · '+o.nQ+' Hauptquests</h4>'+r2b3Steps(o.mq)+'</div>'
    +'<div class="r2b3-foot"><button type="button" class="r2b3-donebtn" data-r2b3-done="'+cdEsc(c.num)+'" aria-pressed="'+o.done+'">'+cdIcon('check')
      +'<span>'+(o.done?'Abgeschlossen':'Als abgeschlossen markieren')+'</span></button>'
      +'<a class="cd-go" href="'+cdGoHref('quests')+'" data-go="quests" data-tab="mq">Ganzer Walkthrough auf der Seite Quests'+cdIcon('go')+'</a></div>';
}
function r2b3Card(c,st){
  const mq=r2b3MQ(c),ep=typeof c.num!=='number',key=String(c.num),reg=r2b3Reg(c.num),T=r2b3Title(c,mq);
  const done=st.done.includes(c.num),locked=st.sp>0&&chOrd(c.num)>st.sp;
  const nQ=mq.reduce((a,m)=>a+m.quests.length,0);
  const chain=[].concat(...mq.filter(m=>m.boss).map(m=>r2b3Chain(m.boss)));
  const bosses=r2b3Pick(R2B3_BOSS[key],c.boss),items=r2b3Pick(R2B3_ITEMS[key],c.items);
  const miss=!!(c.missable&&String(c.missable).trim()&&!r2b3Dash(c.missable));
  const bImg=chain.map(x=>r2b3BossImg(r2b3Boss(x.name))).filter(Boolean).pop();
  const col=reg?cdTone({region:reg.region}):null;
  const chips=[];
  if(reg)chips.push({h:'<span class="cd-chip r2b3-rc'+(reg.conf!=='high'?' is-unsure':'')+'" style="--c:'+col+'"'+(reg.conf!=='high'?' title="Zuordnung weniger sicher"':'')+'>'
    +cdIcon('pin')+'<span>'+cdEsc(deT(reg.region))+'</span>'+(reg.conf!=='high'?'<small aria-hidden="true">≈</small>':'')+'</span>'});
  bosses.forEach((b,i)=>chips.push({h:'<span class="cd-chip cd-chip--red'+(i?' r2b3-b2':'')+'">'+cdIcon('atk')+'<span>'+cdEsc(deT(b))+'</span></span>'}));
  if(chain.length>bosses.length&&bosses.length)chips.push({h:'<span class="cd-chip r2b3-more" title="'+cdEsc(deT(chain.map(x=>x.name).join(', ')))+'">+'+(chain.length-bosses.length)+' weitere</span>'});
  if(r2b3Dash(c.boss))chips.push({t:'Kein Bosskampf'});
  if(miss)chips.push({t:'Verpassbar',i:'miss',c:'warn'});
  const s=[T.de,T.en,c.title,c.boss,c.items,c.missable,c.tip,reg&&reg.region]
    .concat(...mq.map(m=>[m.name,m.boss,m.unlock].concat(m.quests.map(q=>typeof q==='object'?q.q:q)))).filter(Boolean).join(' ');
  return cdFold({
    id:'ch-'+key, s,
    cls:'r2b3-ch'+(ep?' is-ep':'')+(done?' is-done':'')+(st.next===c.num?' is-next':'')+(locked?' is-locked':''),
    attrs:{'data-ch':key,'data-miss':miss?'1':null},
    region:reg?reg.region:null, tone:reg?null:'var(--dim)',
    icon:ep?'E':String(c.num).padStart(2,'0'),
    title:{h:'<span class="r2b3-tt" data-toc><span class="r2b3-sr">'+(ep?'':'Kapitel '+c.num+': ')+'</span>'+cdEsc(deT(T.de))+'</span>'+(T.en?'<small class="r2b3-en" lang="en">'+cdEsc(deT(T.en))+'</small>':'')},
    lead:items.length?{h:'<span class="r2b3-loot">'+cdIcon('key')+'<span class="r2b3-sr">Schlüssel-Items: </span>'+items.map(i=>'<span class="r2b3-li">'+cdEsc(deN(i))+'</span>').join(' ')+'</span>'}:'',
    chips,
    scene:{keys:['ch-'+cdSlug(key)].concat(ep?['ch-13','q-main']:[]).concat(reg?['reg-'+cdSlug(reg.region)]:[]).concat(bImg?[{src:bImg}]:[]),
      region:reg?reg.region:null,tone:reg?null:'var(--dim)',glyph:ep?'∞':'§'},
    aside:r2b3Aside(c,st,nQ)+(locked?'<span class="r2b3-spoil"><span>🔒 '+(ep?'Epilog':'Kapitel '+c.num)+' · Spoiler</span><button type="button" class="spoiler-reveal-btn">Trotzdem anzeigen</button></span>':''),
    body:()=>r2b3Body(c,{mq,chain,miss,nQ,done:lsJson('cd_ch_done',[]).includes(c.num)})
  });
}
function r2b3Pills(st){
  const n=CHAPTERS.length,d=CHAPTERS.filter(c=>st.done.includes(c.num)).length,
    m=CHAPTERS.filter(c=>c.missable&&String(c.missable).trim()&&!r2b3Dash(c.missable)).length;
  return cdPills([{v:'all',t:'Alle',n},{v:'open',t:'Offen',n:n-d},{v:'done',t:'Erledigt',n:d},{v:'miss',t:'Mit Verpassbarem',n:m}]
    .map(x=>Object.assign(x,{on:x.v===_r2b3F})),{name:'r2b3-f',label:'Kapitel filtern'});
}
function r2b3Filter(){
  const list=document.getElementById('ch-timeline');if(!list)return;
  let vis=0;
  list.querySelectorAll(':scope>.r2b3-ch').forEach(el=>{
    const v=_r2b3F,ok=v==='all'||(v==='open'&&!el.classList.contains('is-done'))||(v==='done'&&el.classList.contains('is-done'))||(v==='miss'&&el.dataset.miss==='1');
    if(ok){if(el.dataset.filtered==='1'){delete el.dataset.filtered;el.classList.remove('hide');}vis++;}
    else{el.dataset.filtered='1';el.classList.add('hide');}
  });
  let e=list.querySelector(':scope>.r2b3-empty');
  if(!vis){if(!e)list.insertAdjacentHTML('beforeend','<p class="r2b3-empty">Keine Kapitel in dieser Auswahl.</p>');}else if(e)e.remove();
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(list);
}
/* Fortschritt ändern, ohne offene Karten zu schließen */
function r2b3Sync(){
  const st=r2b3State(),list=document.getElementById('ch-timeline');if(!list)return;
  CHAPTERS.forEach(c=>{
    const el=document.getElementById('ch-'+c.num);if(!el)return;
    const d=st.done.includes(c.num);
    el.classList.toggle('is-done',d);el.classList.toggle('is-next',st.next===c.num);
    const a=el.querySelector(':scope>summary>.cd-fold-aside'),sp=a&&a.querySelector('.r2b3-spoil');
    if(a){a.innerHTML=r2b3Aside(c,st,r2b3MQ(c).reduce((x,m)=>x+m.quests.length,0));if(sp)a.appendChild(sp);}
    const b=el.querySelector('[data-r2b3-done]');
    if(b){b.setAttribute('aria-pressed',d);b.lastElementChild.textContent=d?'Abgeschlossen':'Als abgeschlossen markieren';}
  });
  const f=document.getElementById('ch-filter');if(f)f.innerHTML=r2b3Pills(st);
  r2b3Filter();
}
function renderChapters(){
  const list=document.getElementById('ch-timeline');if(!list)return;
  const st=r2b3State();
  list.innerHTML=CHAPTERS.map(c=>r2b3Card(c,st)).join('');
  const f=document.getElementById('ch-filter');if(f)f.innerHTML=r2b3Pills(st);
  const sec=document.getElementById('sec-chapters');
  if(sec&&!sec._r2b3){
    sec._r2b3=1;
    sec.addEventListener('cd-pills',e=>{if(e.detail.name!=='r2b3-f')return;_r2b3F=e.detail.value;r2b3Filter();});
    sec.addEventListener('click',e=>{
      const sp=e.target.closest('.r2b3-spoil');
      if(sp){e.preventDefault();if(e.target.closest('button')){const card=sp.closest('.r2b3-ch');sp.remove();if(card)card.classList.remove('is-locked');}return;}
      const tb=e.target.closest('[data-r2b3-tip]');
      if(tb){const w=tb.parentElement,op=w.classList.toggle('is-open');tb.setAttribute('aria-expanded',op);tb.lastElementChild.textContent=op?'Tipp einklappen':'Ganzen Tipp lesen';return;}
      const b=e.target.closest('[data-r2b3-done]');
      if(b){const v=b.dataset.r2b3Done;toggleChDone(/^\d+$/.test(v)?parseInt(v,10):v);}
    });
  }
  r2b3Filter();
}
function toggleChDone(num){
  let d=lsJson('cd_ch_done',[]);
  d=d.includes(num)?d.filter(n=>n!==num):[...d,num];
  lsSet('cd_ch_done',JSON.stringify(d));
  if(document.getElementById('ch-'+num))r2b3Sync();else renderChapters();
  if(typeof renderQuestTimeline==='function')renderQuestTimeline();
  if(typeof renderQuestHero==='function'&&document.getElementById('quest-hero'))renderQuestHero();
  if(typeof updateStats==='function')updateStats();
  if(typeof checkAchievements==='function')checkAchievements();
  if(typeof renderAchievements==='function')renderAchievements();
}

// ===== PATCH NOTES =====
// Freie Side-Quests (Requests/Commissions ausserhalb Hauptstory & Fraktionen), Audit 2026-07-23.
// Grundbestand aus game8; Pailune-Haendlerreihe gegen gaming.tools-Datamine und Camzillasmom abgeglichen.
// Delesyia-Ausbau 2026-07-23: 17 von 18 "Delesyia Requests" einzeln ergaenzt; "The Great Marni"
// ist bereits als A-Favor-for-Delesyia-Eintrag im Fraktionsbereich vorhanden und wird nicht dupliziert.
// Die 27 "[NPC]'s Request" im Greymane Camp sind NICHT hier, sondern in GREYMANE_COMMISSIONS (eigene
// Sektion). 'Sweet Deal' ist Greymanes-Fraktionsquest (Scattered Embers / Favorable Trade), nicht
// missable belegt -- nur Softlock-Bug bekannt.

// ===== MINISPIELE (recherchiert 11.06.2026: offizielle Patch-Notes, Fextralife,
// PowerPyx, game8, Gamerant; conf=medium -> Details teils nur eine Quelle) =====
/* R2-B7: Gruppen per Stichwort aus dem Namen (Reihenfolge = Prüfreihenfolge, erster Treffer gewinnt) */
var R2B7_MG_GRP=[
  {k:'auto',t:'Spielautomaten',p:'Automaten',tone:'violet',ico:'auto',re:/pinball|token|orb roll|claw/i},
  {k:'luck',t:'Karten & Glück',tone:'gold',ico:'luck',re:/duo|five-card|schere|dice/i},
  {k:'kraft',t:'Kraftproben',tone:'amber',ico:'kraft',re:/armdr|handdr|ringkampf/i},
  {k:'duel',t:'Duelle',tone:'red',ico:'duel',re:/duel/i},
  {k:'shot',t:'Schießwettbewerbe',p:'Schießen',tone:'ice',ico:'shot',re:/shot contest/i},
  {k:'out',t:'Rennen & Angeln',tone:'ok',ico:'out',re:/pferderennen|angeln/i}
];
function _r2b7MgGrp(m){return R2B7_MG_GRP.find(function(g){return g.re.test(m.name);})||{k:'misc',t:'Weitere',tone:'slate',ico:'auto'};}
function _r2b7MgCost(m){
  var s=String(m.start||''),x=/(\d+(?:[.,]\d+)?)\s*(Silber|Kupfer)/.exec(s);
  if(/^Kostenlos/.test(s))return {t:'Kostenlos',c:'ok',i:'check'};
  return x?{v:x[1],t:x[2],c:'gold',title:'Einsatz bzw. Startgebühr laut Starttext'}:null;
}
function _r2b7MgChal(m){
  var x=/(?:Challenges?|Herausforderungen?):?\s*(?:wie dem\s+)?'((?:[^']|'s\b)+)'/.exec(String(m.ablauf||'')+' '+String(m.belohnung||''));
  return x?x[1]:'';
}
/* Spezial-Kacheln: Angel-Phasen, Prime Pair, Orb-Roll-Stufen */
function _r2b7MgPlay(m,first){
  var a=/^Vier Phasen\s*\u2014\s*([^:]+):\s*(.+?)\.?$/.exec(first);
  if(a){var ph=a[1].split(/,\s*/),cl=a[2].split(/,\s*/);
    if(ph.length===cl.length)return '<ol class="r2b7-phases" aria-label="Vier Phasen">'+ph.map(function(p,i){return '<li><b>'+cdEsc(deT(p))+'</b><span>'+_r2b7Rich(cl[i])+'</span></li>';}).join('')+'</ol>';}
  return '';
}
function _r2b7Cards(t){
  var x=/'Prime Pair'\s*\(rote (\d+) \+ rote (\d+)\)/.exec(t);if(!x)return '';
  return '<div class="r2b7-pair" role="img" aria-label="Prime Pair: rote '+x[1]+' und rote '+x[2]+'"><span class="r2b7-pc">'+x[1]+'</span><span class="r2b7-pc">'+x[2]+'</span></div>';
}
function _r2b7Ladder(b){
  var parts=String(b||'').split(/\s*·\s*/),rows=[];
  for(var i=0;i<parts.length;i++){var x=/^Level (\d+):\s*(.+)$/.exec(parts[i]);if(!x)return '';rows.push(x);}
  if(rows.length<2)return '';
  var last=rows[rows.length-1],tail=/^(.*?)\s*(\([^)]*\))$/.exec(last[2]);
  return '<ol class="r2b7-ladder">'+rows.map(function(r,i){var t=r[2],note='';
      if(i===rows.length-1&&tail){t=tail[1];note='<small>'+cdEsc(deT(tail[2]))+'</small>';}
      return '<li><span class="r2b7-lv-n"><small>Level</small><b>'+r[1]+'</b></span>'+cdChips(t.split(/,\s*/).map(function(x){return {t:x,c:/Abyss|Golden Apple|Goldene[rn]? Äpfel|Goldener Apfel|Blueprint|Bauplan|Blaupause|Chest|Truhe|Kiste/i.test(x)?'gold':''};}))+note+'</li>';
    }).join('')+'</ol>';
}
function _r2b7MgBody(m,g){
  var sent=_r2b7Sent(m.ablauf),play=[],chal=[],tips=[];
  sent.forEach(function(s,i){
    if(i&&/Challenge|Herausforderung/.test(s))chal.push(s);
    else if(i&&/^(Guide-Tipp|Mit dem |Bezug laut|Namen der)/.test(s))tips.push(s);
    else play.push(s);
  });
  var vis=_r2b7MgPlay(m,play[0]||''),pair=_r2b7Cards(m.ablauf);
  var playH=(vis?'<span class="cd-step-d">'+cdEsc(deT(play[0].split(/\s*—/)[0]))+':</span>'+vis:'<span class="cd-step-d r2b7-play1">'+_r2b7Rich(play[0]||'')+'</span>')
    +play.slice(1).map(function(s){return '<span class="cd-step-d r2b7-more">'+_r2b7Rich(s)+'</span>';}).join('')+pair;
  var lad=_r2b7Ladder(m.belohnung);
  var steps=[{t:'Starten',d:{h:_r2b7Rich(m.start)}},{t:'Spielen',d:{h:playH}}];
  /* Feinschliff: Challenge-Name hervorheben, "Aufgabe:" als eigene Zeile (lange Challenge-Sätze lasen sich als Block) */
  var cn=_r2b7MgChal(m),cnE=cn?cdEsc(cn):'';
  if(chal.length)steps.push({t:'Challenge',d:{h:chal.map(function(s){var h=_r2b7Rich(s);
    if(cnE&&h.indexOf(cnE)>-1)h=h.replace(cnE,'<b class="r2b7-chal">'+cnE+'</b>');
    if(/\sAufgabe:\s/.test(h))h=h.replace(/\s(Aufgabe:)\s/,'<span class="r2b7-task"><b>$1</b> ')+'</span>';
    return '<span class="cd-step-d">'+h+'</span>';}).join('')}});
  var side=(m.belohnung?'<div class="r2b7-lootbox"><div class="r2b7-loot"><span class="r2b7-loot-l">Belohnung</span>'+(lad||'<p class="r2b7-loot-v">'+_r2b7Rich(m.belohnung)+'</p>')+'</div></div>':'')
    +cdFacts([['Ort',{h:_r2b7Rich(m.ort)}],['Verfügbar',m.patch==='Release'?'seit Release':'seit Patch '+m.patch]],{wide:true,cls:'r2b7-facts'})
    +tips.map(function(s){return cdNote({h:_r2b7Rich(s)},{kind:/^Guide-Tipp|^Mit dem /.test(s)?'info':'warn',title:''});}).join('')
    +(m.conf!=='high'?cdNote('Quellenlage dünn: Details teils nur eine Quelle.',{kind:'warn',title:'Details unbestätigt'}):'');
  return '<div class="r2b7-split"><div class="r2b7-main">'+cdStepper(steps,'r2b7-steps r2b7-flow')+'</div><aside class="r2b7-side">'+side+'</aside></div>';
}
function _r2b7MgCard(m,g){
  var reg=_r2b7RegOf(m.ort),slug=cdSlug(m.name),cost=_r2b7MgCost(m),chal=_r2b7MgChal(m);
  var chips=[_r2b7RegChip(reg),cost,
    m.patch==='Release'?{h:'<span class="cd-chip r2b7-rel">seit Release</span>'}:{t:'Neu seit '+m.patch,c:'violet',g:'✦'},
    chal?{g:'✦',t:chal,c:'gold',title:'Challenge'}:null,
    m.conf!=='high'?{t:'Details unbestätigt',c:'warn',i:'warn',title:'Quellenlage dünn: Details teils nur eine Quelle'}:null].filter(Boolean);
  return _r2b7Fold({title:_r2b7Dash(m.name),lead:{h:cdIcon('pin')+' '+cdEsc(_r2b7Dash(m.ort))},chips:chips,id:'mg-'+slug,h:4,tone:g.tone,cls:'r2b7-card r2b7-mgc',
    attrs:{'data-go-id':slug,'data-grp':g.k},
    scene:{keys:['mg-'+slug].concat(reg?['reg-'+cdSlug(reg)]:[]),tone:g.tone,glyph:m.icon,cls:'r2b7-scene'},
    s:[m.name,m.ort,m.start,m.ablauf,m.belohnung||'',m.patch,'minispiel minigame'].join(' '),
    body:function(){return _r2b7MgBody(m,g);}},_r2b7Svg(g.ico)); /* R2 Abnahme: Linien-Icon der Gruppe wie bei den Rätseln; das Emoji bleibt Szenen-Glyphe */
}
function renderMinigames(){
  var el=document.getElementById('minigame-list');if(!el)return;
  var hero=document.getElementById('mg-hero'),by={},order=[];
  MINIGAMES.forEach(function(m){var g=_r2b7MgGrp(m);if(!by[g.k]){by[g.k]={g:g,list:[]};order.push(g.k);}by[g.k].list.push(m);});
  var grps=R2B7_MG_GRP.map(function(g){return g.k;}).concat(['misc']).filter(function(k){return by[k];});
  if(hero&&!hero.firstChild){
    var neu=MINIGAMES.filter(function(m){return m.patch!=='Release';}).length,ch=MINIGAMES.filter(function(m){return _r2b7MgChal(m);}).length;
    hero.innerHTML=cdHero({kicker:'Minispiele',title:'Wetten, kämpfen, Flipper spielen',
      sub:'Alle spielbaren Minigames in Pywel: von den Launch-Klassikern (Armdrücken, Duo, Duelle) bis zu den 1.10-Neuzugängen Pinball und Orb Roll. Viele hängen an den Mind-Games-/Racing-Challenges.',
      scene:{keys:['mg-claw-machine-greifautomat','mg-pinball','reg-demeniss']},tone:'violet',
      stats:[[MINIGAMES.length,'Minispiele'],[neu,'neu per Patch'],[ch,'mit Challenge']],cls:'r2b7-hero'});
    var pills=document.getElementById('mg-pills');
    if(pills)pills.innerHTML=cdPills([{v:'all',t:'Alle',n:MINIGAMES.length,on:true}].concat(grps.map(function(k){return {v:k,t:by[k].g.p||by[k].g.t,n:by[k].list.length};})),{name:'r2b7-mg',label:'Minispiele nach Art filtern'});
  }
  el.innerHTML=grps.map(function(k){var b=by[k];return _r2b7Grp(b.g,b.list.length,b.list.map(function(m){return _r2b7MgCard(m,b.g);}).join(''),b.g.tone);}).join('');
  var pv=document.querySelector('#mg-pills .cd-pill[aria-pressed="true"]');
  _r2b7Filter(el,pv?pv.dataset.v:'all');
  reapplySearch(el,document.getElementById('mg-cnt'),MINIGAMES.length);
}
// ===== BESTIARIUM =====
// Recherchiert 2026-06-12 via questlog database.getFactions/getFaction/getNpcs/getNpc (Beschreibungen,
// Drop-Tabellen, Icons) + game8/Fextralife (Taktik, Orte). Drops kuratiert: Quest-Items/Knowledge-Eintraege
// aus den rohen Drop-Tabellen entfernt. Rohdaten: /mnt/nvme/claude/cd-audit-pi/research/enemies_questlog.json
// Themen-Platzhalter im Stil der Boss-Karten (genutzt bei fehlendem/kaputtem Bild)
function bestPH(name,key){
  const [bg,bdr,text]=BEST_PH_PAL[key]||['#141414','rgba(255,255,255,.08)','rgba(255,255,255,.4)'];
  const letter=escHtml((name||'?').charAt(0).toUpperCase());
  return `<div class="boss-img-ph" style="background:linear-gradient(135deg,${bg} 0%,#080808 100%);border:1px solid ${bdr}"><div class="boss-ph-inner"><div class="boss-ph-letter" style="color:${text}">${letter}</div><div class="boss-ph-cap" style="color:${text}">Kein Bild</div></div></div>`;
}
// Drop-Chancen je Gegner (24.10.2026): ENEMY_DROPS aus data/d10-enemy-drops.js (questlog.gg-Spieldaten,
// NPC-Varianten zusammengefasst). Hier nur die wichtigsten acht Drops ab 1 %, die volle Tabelle steht auf /bestiarium.
function bestDropChancen(name){
  const D=typeof ENEMY_DROPS==='object'&&ENEMY_DROPS[name];
  if(!D||!D.drops||!D.drops.length)return '';
  const z=v=>String(v).replace('.',',');
  const ch=c=>Array.isArray(c)?z(c[0])+' bis '+z(c[1])+' %':z(c)+' %';
  const top=D.drops.filter(d=>(Array.isArray(d.chance)?d.chance[1]:d.chance)>=1).slice(0,8);
  if(!top.length)return '';
  return `<div class="crow"><span class="cl">Chancen</span><span class="cv">${top.map(d=>escHtml(deN(d.item))+' '+ch(d.chance)).join(' · ')} <a href="/bestiarium#enemy-${escHtml(String(name).normalize('NFC').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,''))}" style="color:var(--dim)">Tabelle ↗</a></span></div>`;
}
// ===== DR-A2 Gegner (design-rest 01.11.2026) =====
// Kopf (drHead, Szene reg-hernand, Kacheln aus ENEMIES), Intro wortgleich in drInfo, Gruppen-Pillen mit Anzahl (cdPills
// "dra2-best", blendet ganze Gruppenblöcke per Klasse aus, kein Neu-Rendern), Karten kompakt: Bild, Name, Region, Drops;
// Taktik, Chancen und Notiz im Aufklapper (data-item-visible/-hidden, die Suche klappt ihn auf). Die Geschwisterfolge
// h3.sub-t + p.best-sub + .grid in #bestiary-root bleibt (Such-Gruppenlogik, Kartenfokus).
let _drA2BestF='all';
const _DRA2_BEST_G={wild:'❥',kreaturen:'✦',meer:'⚓',fraktionen:'⚔'};
const _DRA2_BEST_INTRO='Normale Gegner und Wildtiere in Pywel — Wildtiere fürs Skinning, Monster &amp; Kreaturen mit ihren Material-Drops und die feindlichen Fraktionen aller fünf Regionen. Drop-Listen aus der questlog-Datenbank (Auswahl der häufigsten bzw. interessantesten Drops, ohne Quest-Items). Bosse stehen auf der Seite Bosse.';
function _drA2Split(title){const m=/^(\S+)\s+(.*)$/.exec(title);return m?{g:m[1],t:m[2]}:{g:'',t:title};}
function _drA2Join(a){return a.length>1?a.slice(0,-1).join(', ')+' & '+a[a.length-1]:a.join('');}
function _drA2BestCard(e,key,title){
  const s=[e.name,e.de||'',e.region,e.fundort||'',e.drops||'',e.tipp||'',e.note,'bestiarium gegner enemy',title].join(' ').toLowerCase();
  const img=ENEMY_IMGS[e.name];
  const titel=e.de&&e.de!==e.name?`${escHtml(e.de)} <span class="ct-sub">(${escHtml(e.name)})</span>`:escHtml(deN(e.name));
  const head=img
    ?`<div class="boss-img-wrap"><img class="boss-img" src="${img}" width="300" height="168" loading="lazy" decoding="async" alt="${escHtml(deT(e.de||e.name))}" style="object-position:center center;background:linear-gradient(135deg,#15110d,#0c0c0c)" onerror="this.closest('.boss-img-wrap').outerHTML=bestPH('${escJsStr(e.name)}','${key}')"></div>`
    :bestPH(e.name,key);
  const unb=e.conf==='medium'?'Details unbestätigt':'';
  const ch=bestDropChancen(e.name);
  const parts=[e.tipp?'Taktik':'',ch?'Chancen':'',e.note?'Notiz':''].filter(Boolean);
  const body=(e.tipp?`<div class="crow"><span class="cl">Taktik</span><span class="cv" style="color:var(--gold)">${escHtml(deT(e.tipp))}</span></div>`:'')+ch
    +(e.note?`<div class="best-note">${escHtml(deT(e.note))}</div>`:'');
  const more=parts.length?`<details class="item-more dra2-more"><summary onclick="this.parentElement.removeAttribute('data-srch-open')">${escHtml(deT(_drA2Join(parts)))}</summary><div class="item-more-body">${body}</div></details>`:'';
  const vis=[e.name,e.de||'',e.region,e.fundort||'',unb,e.drops&&e.drops!=='—'?e.drops:''].filter(Boolean).join(' ');
  const hid=[e.tipp||'',e.note||''].filter(Boolean).join(' ');
  return `<div class="card cd-spot dra2-card" data-filtered="0" data-s="${escHtml(s)}" data-item-id="${escHtml(e.name)}" data-item-visible="${escHtml(vis)}" data-item-hidden="${escHtml(hid)}">
    ${head}
    <div class="ct">${titel}</div>
    <div class="cm">${e.region?`<span class="tag tx">${escHtml(deT(e.region))}</span>`:''}${unb?'<span class="tag tw" title="Quellenlage dünn — Details teils nur eine Quelle">Details unbestätigt</span>':''}</div>
    <div class="crows">
      ${e.fundort?`<div class="crow"><span class="cl">Fundort</span><span class="cv">${escHtml(e.fundort)}</span></div>`:''}
      ${e.drops&&e.drops!=='—'?`<div class="crow"><span class="cl">Drops</span><span class="cv">${escHtml(deT(e.drops))}</span></div>`:''}
      ${more}
    </div>
  </div>`;
}
/* Gruppen-Filter: blendet h3 + p + .grid einer Gruppe per Klasse dra2-off aus und setzt data-filtered der Karten, damit die Suche
   ausgeblendete Gruppen nicht mitzählt (die Such-Gruppenlogik schaltet nur .hide, die beiden Wege stören sich nicht). */
function _drA2BestFilter(v){
  _drA2BestF=v||'all';
  const el=document.getElementById('bestiary-root');if(!el)return;
  const si=document.getElementById('si'),q=((si&&si.value)||'').trim();
  /* ohne aktive Suche: von einer früheren Suche übrig gebliebenes .hide der jetzt gezeigten Gruppe entfernen */
  el.querySelectorAll('[data-dra2-g]').forEach(n=>{
    const off=_drA2BestF!=='all'&&n.dataset.dra2G!==_drA2BestF;
    n.classList.toggle('dra2-off',off);
    if(n.classList.contains('grid'))n.querySelectorAll('.card').forEach(c=>{c.dataset.filtered=off?'1':'0';if(!off&&!q)c.classList.remove('hide');});
  });
  _drA2Reapply(el);
}
function renderBestiary(){
  const el=document.getElementById('bestiary-root');if(!el)return;
  const GROUPS=[
   ['wild','🦌 Wildtiere','Jagd- und Nutztiere — Skinning-Quellen für Knochen, Häute, Fleisch, Hörner und Fleece.'],
   ['kreaturen','🕷️ Monster & Kreaturen','Nicht-humanoide Gegner mit besonderen Material-Drops (Abyss Cells, Webs, Federn).'],
   ['meer','🌊 Meer & Tiefsee (DLC)','Meeresbewohner aus „Charting the Unknown“ nach den Lexikontexten der Spieldaten. Drops und genaue Fundorte stehen nur, wo sie belegt sind; zähmbare Meerestiere stehen bei den Reittieren.'],
   ['fraktionen','⚔️ Feindliche Fraktionen','Humanoide Gegner-Gruppen nach Region — Lore aus der questlog-Datenbank, Drops von den Fraktions-Einheiten.']
  ];
  el.innerHTML=GROUPS.map(([key,title,sub])=>{
    const cards=ENEMIES[key].map(e=>_drA2BestCard(e,key,title)).join('');
    return `<h3 class="sub-t" data-dra2-g="${key}">${title} <span class="best-count">(${ENEMIES[key].length})</span></h3>
      <p class="best-sub" data-dra2-g="${key}">${sub}</p>
      <div class="grid" data-dra2-g="${key}">${cards}</div>`;
  }).join('');
  const n={};let total=0;GROUPS.forEach(([k])=>{n[k]=ENEMIES[k].length;total+=n[k];});
  drMount('bestiary',drHead({kicker:'Kampf',title:'Gegner',sub:'Normale Gegner und Wildtiere in Pywel.',scene:['reg-hernand'],glyph:'⛤',tone:'ok',
    stats:[[total,'Gegner'],[n.wild,'Wildtiere'],[n.kreaturen,'Monster & Kreaturen'],[n.meer,'Meer & Tiefsee'],[n.fraktionen,'Feindliche Fraktionen']],
    links:[['bosses','Bosse'],['npcs','Charaktere & NPCs'],['gatherables','Sammelobjekte'],['disarm','Entwaffnen']],
    after:drInfo({title:'So liest du die Seite',lead:'Drop-Listen aus der questlog-Datenbank (Auswahl der häufigsten bzw. interessantesten Drops, ohne Quest-Items).',icon:{h:cdIcon('info')},h:'<p>'+_DRA2_BEST_INTRO+'</p>'})}));
  const bar=document.getElementById('dra2-best-bar');
  if(bar)bar.innerHTML=cdPills([{v:'all',t:'Alle',n:total}].concat(GROUPS.map(([k,title])=>{const g=_drA2Split(title);return {v:k,t:g.t,n:n[k],g:_DRA2_BEST_G[k]};}))
    .map(x=>Object.assign(x,{on:x.v===_drA2BestF})),{name:'dra2-best',label:'Gegner nach Gruppe filtern'});
  if(_drA2BestF!=='all')_drA2BestFilter(_drA2BestF);
}
document.addEventListener('cd-pills',function(e){if(e.detail&&e.detail.name==='dra2-best')_drA2BestFilter(e.detail.value);});

// NPC-Portraits im Boss-Karten-Stil: lokale Bilder (cd_assets/npcs/ bzw. cd_assets/bosses/ fuer
// Antagonisten, die bereits Bosse sind) als primary, questlog-/fextralife-CDN als onerror-Fallback.
// Alle URLs 2026-06-13 HTTP-200-verifiziert und per Bild-QA visuell geprueft; nicht-triviale
// questlog-Slugs (demian/charles_selester/ziane/greyfur_russo/aldun/greyfur_tranan) via
// questlog database.getNpc/searchEntities-API ermittelt.
// Platzhalter im Boss-Karten-Stil (Fraktionsfarbe je Gruppe), wenn ein Bild fehlt/kaputt ist.
function npcPH(name,key){
  const [bg,bdr,col]=NPC_PAL[key]||['linear-gradient(135deg,#1a1010,#0e0d0d)','rgba(255,255,255,.06)','rgba(201,162,39,.5)'];
  const letter=escHtml((name||'?').charAt(0).toUpperCase());
  return `<div class="boss-img-ph" style="background:${bg};border:1px solid ${bdr}"><div class="boss-ph-inner"><div class="boss-ph-letter" style="color:${col}">${letter}</div><div class="boss-ph-cap" style="color:${col}">Kein Bild</div></div></div>`;
}
// ===== R2 B2 (21.10.2026): Charaktere & NPCs als Porträt-Faltkarten =====
// Kopf: Porträt läuft rechts weich in die Karte aus (cdScene-Kette: lokales Bild, questlog-CDN, Regionsszene, sonst Initiale),
// Name, Rolle (wortgetreu), erster Satz der Bio, Chips (Fundort, Fraktion aus der Rolle, Funktion nur per Stichwort aus Rolle/Bio,
// Boss nur bei echtem Eintrag in BOSSES). Aufgeklappt (lazy): Fakten, restliche Bio in Absätzen, Sprung zum Bosskampf, Quellenlage.
// data-s trägt weiter den vollen Text. Gruppen = eigene Bänder (h3.sub-t + p.best-sub + .grid, damit die Such-Gruppenlogik greift).
const R2B2_GRP={
  companions:{tone:'gold',g:'♞',t:'Begleiter'},
  allies:{tone:'ok',g:'✦',t:'Verbündete'},
  antagonists:{tone:'red',g:'⚔',t:'Antagonisten'},
  merchants:{tone:'ice',g:'⚖',t:'Händler'}
};
// Fraktionen, die wörtlich in der Rolle stehen (Reihenfolge = Vorrang); "Greymane-…" zählt als Greymanes
const R2B2_FAC=['Greymane','Black Bear Forces','Goldleaf Merchant Guild','Lonely Jackals','Righteous Inquisitors','Crow Brothers','Bleed Bandits','Faceless','Helms','Ironflame Orcs','Scholastone Institute','Ironwheel of Dewhaven','House Serkis','House Celeste','House Lanford','House Wells','House Caliburn','House Roberts','House Azerian'];
const R2B2_ABBR=/(?:^|[\s(])(?:z|B|u|a|d|h|dt|bzw|ca|ehem|Nr|Vol|St|vgl|inkl|evtl|ggf|Kap|s|o)\.$/;
let R2B2_F='all';
const _r2b2Dash=s=>String(s||'').replace(/\s+—\s+/g,', ');
// Satzweise teilen, ohne an Abkürzungen (z. B., u. a., dt. …) zu brechen
function _r2b2Sent(t){
  t=String(t||'');const out=[];let last=0,m;const re=/[.!?]\s+(?=[A-ZÄÖÜ'"(])/g;
  while((m=re.exec(t))){const head=t.slice(last,m.index+1);if(R2B2_ABBR.test(head))continue;out.push(head.trim());last=m.index+m[0].length;}
  const rest=t.slice(last).trim();if(rest)out.push(rest);
  return out;
}
function _r2b2Paras(t){
  const out=[];let cur='';
  _r2b2Sent(t).forEach(x=>{if(cur&&cur.length+x.length>300){out.push(cur);cur=x;}else cur=cur?cur+' '+x:x;});
  if(cur)out.push(cur);return out;
}
// Text escapen; 'Quest- und Missionsnamen' in einfachen Anführungszeichen hervorheben
function _r2b2Txt(s){s=deT(s);
  s=_r2b2Dash(s);const parts=[];let last=0,m;const re=/(^|[\s(])'([^'\n]{2,80}?)'(?=[\s.,;:)!?]|$)/g;
  while((m=re.exec(s))){parts.push(cdEsc(s.slice(last,m.index+m[1].length)));parts.push('<span class="r2b2-q">&#39;'+cdEsc(m[2])+'&#39;</span>');last=m.index+m[0].length;}
  parts.push(cdEsc(s.slice(last)));return parts.join('');
}
function _r2b2Boss(name){
  if(typeof BOSSES==='undefined')return null;
  const b=BOSSES.find(x=>x.name===name)||BOSSES.find(x=>x.name.indexOf(name+' (')===0);
  return b?b.name:null;
}
function _r2b2Fac(n){
  const r=n.role||'';
  for(const f of R2B2_FAC)if(r.indexOf(f)>-1)return f==='Greymane'?'Greymanes':f;
  const m=/in der Fraktion ([A-ZÄÖÜ][A-Za-zÄÖÜäöüß' -]+?)(?:\.|\s\()/.exec(n.bio||'');
  return m?m[1]:'';
}
// Funktions-Chips nur per Stichwort; verneinte Angaben ("Kein Händler", "keine eigene Commission") zählen nicht
function _r2b2Fn(n,boss){
  const role=n.role||'',txt=(role+' '+(n.bio||'')).replace(/\bkeine?n?\s+(?:eigenen?\s+)?[\wäöüÄÖÜß-]+/gi,' '),f=[];
  if(boss)f.push({t:'Boss',c:'red',g:'⚔'});
  if(/spielbar/i.test(role))f.push({t:'Spielbar',c:'gold',g:'✦'});
  if(/händler(?![a-zäöüß])|verkauft|sortiment/i.test(txt))f.push({t:'Händler',c:'ice',g:'⚖'});
  if(/questgeber|vergibt|auftraggeber|beauftragt/i.test(txt))f.push({t:'Questgeber',c:'violet',g:'❖'});
  if(/commission/i.test(txt))f.push({t:'Commission',c:'ok',g:'✎'});
  return f;
}
function _r2b2Card(n,key,grpTitle){
  const G=R2B2_GRP[key]||{tone:'gold',t:''},hero=key==='companions';
  const img=NPC_IMGS[n.name],cdn=NPC_IMGS_CDN[n.name],reg=n.region&&typeof normReg==='function'?normReg(n.region):null;
  const boss=_r2b2Boss(n.name),fac=_r2b2Fac(n),fn=_r2b2Fn(n,boss);
  // Begleiter-Karten halten den Kurzsatz auch geöffnet kurz (Porträt bleibt frei), darum dort die ganze Bio im Körper
  const ss=_r2b2Sent(n.bio),lead=ss[0]||'',rest=hero?String(n.bio||''):ss.slice(1).join(' ');
  const pos=hero?'50% 14%':'50% 22%';
  const keys=[img&&{src:img,pos},cdn&&{src:cdn,pos},hero&&('char-'+cdSlug(n.name)),reg&&('reg-'+cdSlug(reg))].filter(Boolean);
  const col=reg?cdTone({region:reg}):null;
  const loc=n.region?`<span class="cd-chip r2b2-loc"${col?` style="--c:${cdEsc(col)}"`:''} title="${cdEsc(deT('Fundort: '+n.region))}"><i class="cd-g" aria-hidden="true">⌖</i><span>${cdEsc(deT(n.region))}</span></span>`:'';
  const chips=[loc&&{h:loc},fac&&{t:fac,g:'⚑'},...fn.slice(0,2),
    n.conf==='medium'&&{t:'teils belegt',c:'warn',g:'◐',title:'Quellenlage dünn: teils nur eine Quelle'},
    n.conf==='low'&&{t:'unsicher',c:'warn',g:'◐',title:'unsichere Quelle'}].filter(Boolean);
  const grpLbl=String(grpTitle).replace(/^\S+\s+/,'');
  const roleH=_r2b2Dash(deT(n.role)).split(/\s+·\s+/).map(x=>cdEsc(x)).join(' <span class="r2b2-dot">·</span> ');
  const leadH=`<span class="r2b2-role">${roleH}</span>${lead?`<span class="r2b2-sum">${cdEsc(deT(_r2b2Dash(lead)))}</span>`:''}`
    +`<span class="r2b2-sr" aria-hidden="true">${cdEsc(deT(G.t+' '+grpLbl+' charakter npc figur'))}</span>`;
  const s=[n.name,n.role,n.region||'',n.bio,'charakter npc figur',grpTitle,fac,fn.map(x=>x.t).join(' ')].join(' ');
  const body=()=>{
    const paras=_r2b2Paras(rest);
    return cdFacts([['Rolle',{h:roleH}],['Fundort',n.region],['Fraktion',fac],['Gruppe',grpLbl]])
      +(paras.length?`<div class="r2b2-bio">${paras.map(p=>`<p>${_r2b2Txt(p)}</p>`).join('')}</div>`:'')
      +(boss?`<p class="r2b2-go">${cdGoLink('bosses',boss,'Zum Bosskampf: '+boss)}</p>`:'')
      +(n.conf==='medium'?cdNote('Quellenlage dünn, Details teils nur durch eine Quelle belegt.',{kind:'warn',title:'Teils belegt'}):'')
      +(n.conf==='low'?cdNote('Unsichere Quelle.',{kind:'warn',title:'Unsicher'}):'');
  };
  return cdFold({title:n.name,lead:{h:leadH},chips,scene:{keys,tone:G.tone,glyph:(n.name||'?').charAt(0).toUpperCase(),cls:'r2b2-por'},
    body,s,id:'npc-'+cdSlug(n.name),cls:'r2b2-npc'+(hero?' r2b2-npc--hero':''),tone:G.tone,h:4,
    attrs:{'data-r2b2-grp':key,'data-go-id':n.name,'data-filtered':'0'}})
    // Porträts sind quadratisch (NPC_IMGS 512x512, Marius 250x250): Seitenverhältnis vorab bekannt, kein Nachlayout beim Laden
    .replace('<img class="cd-scene-img"','<img class="cd-scene-img" width="512" height="512"');
}
function _r2b2Trust(){
  const up='Grüßen +5 (max. 5 NPCs/Tag) · Geschenke +5 bis +25 · erledigte Request-Nebenquest +50. Diebstahl vor ihren Augen oder Anrempeln senkt den Trust.';
  const mxH='Handelsabkommen (Supply Contract, z. B. Food Supply Contract - Hernand bei Dahlia oder Equipment Supply Contract - Hernand bei Rhett; laut questlog-Wissenseintrag ist der Händler Lieferant und die Greymanes sind Kunde, der Item-Text nennt den Kauf der regionalen Waren) + versteckte Waren.';
  const mxA='einmalige Belohnung je nach Typ (Handwerksmaterial, Schatzkarte, Endgame-Ressourcen).';
  const mxT='werden permanente Begleiter und sammeln nach Kämpfen automatisch Loot.';
  const tip='Die Bunny-Mask-Maske gibt +2 Trust pro Gruß/Geschenk (mit Abyss-Gear-Sockel +5).';
  const warn='Manche NPCs verschwinden bei Trust 100 dauerhaft aus der Spielwelt, bei questrelevanten NPCs vor dem Maxen vorsichtig sein. Ein eigenes Trust-/Loyalitätssystem speziell für Greymane-Comrades ist mit verlässlichen Quellen nicht eindeutig belegt.';
  const lead='Jeder interagierbare NPC hat einen Vertrauenswert von 0 bis 100. Höherer Trust schaltet Belohnungen frei.';
  const tiles=[['+5','Grüßen','max. 5 NPCs/Tag'],['+5 bis +25','Geschenke',''],['+50','Request-Nebenquest','erledigt']];
  const body=()=>`<div class="r2b2-tr-up" role="list">${tiles.map(t=>`<div role="listitem"><b>${cdEsc(deT(t[0]))}</b><span>${cdEsc(deT(t[1]))}</span>${t[2]?`<small>${cdEsc(deT(t[2]))}</small>`:''}</div>`).join('')}</div>`
    +cdNote('Diebstahl vor ihren Augen oder Anrempeln senkt den Trust.',{kind:'warn',title:'Senkt den Trust'})
    +`<p class="r2b2-tr-h">Bei Trust 100</p>`
    +cdFacts([['Händler',mxH],['Andere NPCs',mxA],['Tiere',mxT]],{wide:true})
    +cdNote(tip,{kind:'info',title:'Tipp'})
    +cdNote(warn,{kind:'warn',title:'Gemeldet'});
  const s=['trust system vertrauen affinity npc beziehung geschenk request belohnung grüssen',lead,up,'Bei Trust 100 Händler:',mxH,'Andere NPCs:',mxA,'Tiere:',mxT,'Tipp',tip,'Gemeldet:',warn].join(' ');
  return cdFold({title:'Trust-System (Vertrauen)',lead,icon:'♥',tone:'gold',h:3,cls:'r2b2-trust',id:'npc-trust',
    chips:[{v:'0 bis 100',t:'Vertrauen',c:'gold'},{v:'+5',t:'Grüßen',c:'gold'},{v:'+50',t:'Request-Nebenquest',c:'gold'}],
    scene:{keys:[],tone:'gold',glyph:'♥'},body,s});
}
function _r2b2Filter(el){
  const v=R2B2_F||'all';el.dataset.r2b2F=v;
  el.querySelectorAll('.r2b2-npc').forEach(c=>{const off=v!=='all'&&c.dataset.r2b2Grp!==v;c.dataset.filtered=off?'1':'0';c.classList.toggle('hide',off);});
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(el);
}
function renderNpcs(){
  const el=document.getElementById('npcs-root');if(!el)return;
  const GROUPS=[
   ['companions','🛡️ Begleiter & spielbare Charaktere','Der Protagonist und die im Story-Verlauf spielbaren Gefährten.'],
   ['allies','🤝 Verbündete & Quest-Geber','Wichtige freundliche NPCs, die Kliff unterstützen oder Aufträge vergeben.'],
   ['antagonists','⚔️ Antagonisten','Gegenspieler und Fraktionsanführer — viele davon sind Bosse (Kampf-Details auf der Seite Bosse).'],
   ['merchants','💰 Händler','Benannte Verkäufer in Hernand, im Greymane-Lager und in weiteren Regionen; außerhalb Hernands ist der genaue Standort teils nur auf Regionsebene belegt.']
  ];
  const all=GROUPS.flatMap(([k])=>NPCS[k]||[]);
  const nBoss=all.filter(n=>_r2b2Boss(n.name)).length;
  const nReg=new Set(all.map(n=>n.region&&typeof normReg==='function'?normReg(n.region):null).filter(Boolean)).size;
  const hero=cdHero({kicker:'Figuren von Pywel',title:'Wer ist wer',
    sub:'Begleiter, Verbündete, Antagonisten und Händler: Rolle, Fundort und Geschichte jeder Figur, aufklappbar.',
    scene:{keys:['char-kliff','reg-hernand']},glyph:'♟',tone:'gold',h:3,cls:'r2b2-hero',
    stats:[[all.length,'Figuren'],[nBoss,'auch als Boss'],[(NPCS.merchants||[]).length,'Händler'],[nReg,'Regionen']]});
  const pills=cdPills([{v:'all',t:'Alle',n:all.length,on:R2B2_F==='all'}].concat(GROUPS.map(([k])=>({v:k,t:R2B2_GRP[k].t,n:(NPCS[k]||[]).length,g:R2B2_GRP[k].g,on:R2B2_F===k}))),
    {name:'r2b2-grp',label:'Gruppe',cls:'r2b2-pills'});
  const bands=GROUPS.map(([key,title,sub])=>{
    const G=R2B2_GRP[key],list=NPCS[key]||[];
    return `<h3 class="sub-t r2b2-band" data-r2b2-grp="${key}" style="--cd-acc:${cdTone({tone:G.tone})}"><span class="r2b2-band-g cd-g" data-g="${G.g}" aria-hidden="true"></span><span class="r2b2-band-t">${cdEsc(deT(title.replace(/^\S+\s+/,'')))}</span><span class="r2b2-band-n" data-n="${list.length}" aria-hidden="true"></span></h3>
      <p class="best-sub r2b2-band-sub" data-r2b2-grp="${key}">${cdEsc(deT(_r2b2Dash(sub)))}</p>
      <div class="grid r2b2-grid${key==='companions'?' r2b2-grid--hero':''}" data-r2b2-grp="${key}">${list.map(n=>_r2b2Card(n,key,title)).join('')}</div>${key==='merchants'&&_thListe('haendler').length?'<div data-r2b2-grp="merchants">'+_thFolds('haendler')+'</div>':''}`;
  }).join('');
  el.innerHTML=hero+_r2b2Trust()+pills+bands
    +`<div class="r2b2-foot">${cdSrc(['questlog-Spieldaten','Fextralife','game8','PowerPyx'],'Quellen')}<p class="r2b2-foot-n">Unsichere Angaben tragen den Chip „teils belegt“.</p></div>`;
  _r2b2Filter(el);
  if(!el.dataset.r2b2On){
    el.dataset.r2b2On='1';
    el.addEventListener('cd-pills',e=>{if(e.detail.name!=='r2b2-grp')return;R2B2_F=e.detail.value||'all';_r2b2Filter(el);});
  }
}

/* ===== R2 B12 · Patch-Notes (Redesign 2, 21.10.2026) =====
   Kopf mit Szene, Brennpunkte (DLC, bekannte Probleme, Dev-Update, Prüfstand) als Faltkarten im Markup,
   Patch-Rhythmus (Monatsraster, Punkt je Version) und Zeitachse nach Monaten. Je Patch eine Faltkarte:
   Kalender-Kachel, Version, Art (Hotfix/Update/Patch, aus Versionsnummer und Text), Anzahl Einzelpunkte,
   Zusammensetzung nach Art der Änderung. Inhalt lazy, data-s trägt den Volltext. Neuester Patch offen. */
const _R2B12_MON=['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
const _R2B12_MONL=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
/* Beide Sprachen benutzen dieselben Gruppen. Überschriften bleiben im jeweiligen Wortlaut erhalten. */
const _R2B12_KINDS=[
  ['issue',/known issues|bekannte probleme/i,'Bekannte Probleme','warn'],
  ['src',/^quelle|plattformen und quelle|^source|platforms and source/i,'Quelle & Plattformen','go'],
  ['note',/einordnung|nachtrag|nachträge|was enhanced|^context|^addend|^revision notes|what enhanced/i,'Einordnung','info'],
  ['fix',/fix|patch[ -]details|stabilisierung|stability|fehlerbeheb/i,'Fixes & Details','check'],
  ['fight',/kampf|combat|skill|charaktere|characters|fähigkeit/i,'Kampf & Fähigkeiten','atk'],
  ['gfx',/grafik|graphics|performance|accessibility/i,'Grafik & Technik','spirit'],
  ['ctrl',/steuerung|controls|technik|technical|\bui\b|quests & ui/i,'Steuerung & UI','key'],
  ['new',/neu|new|content|inhalt|feature|kernänderung|core changes|mounts|crafting|bosse|minigames|forts|damiane|handel|trading|improvements|verbesserungen/i,'Neu & Inhalt','neutral'],
  ['qol',/quality of life|komfort/i,'Komfort','stam'],
  ['misc',/./,'Sonstiges','pin']
];
const _R2B12_KORD=['new','fight','ctrl','gfx','qol','fix','misc','issue','note','src'];
const _R2B12_ART={update:{t:'Update',tone:'gold',c:'gold',i:'neutral'},hotfix:{t:'Hotfix',tone:'ice',c:'ice',i:'bolt'},patch:{t:'Patch',tone:'slate',c:'',i:'check'}};
function _r2b12Strip(h){return String(h==null?'':h).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();}
/* Sichtbarer Text ohne Gedankenstriche (LEITPLANKEN 2.9); data-s behält den Originaltext.
   „— behoben“ wird zur grünen Status-Marke (txt=true: reiner Text für escapte Felder), „— x —“ zur Klammer, sonst Doppelpunkt. */
function _r2b12Dash(h,txt){
  return String(h==null?'':h)
    .replace(/ [—–] (behoben|gefixt)\b/g,txt?': $1':' <span class="r2b12-fxd">$1</span>')
    .replace(/ [—–] ([^—–.<>]{1,90}?) [—–] /g,' ($1) ')
    .replace(/ [—–] /g,': ').replace(/—/g,'-');
}
/* Feinschliff: redaktionelle Einordnungen (150 Stellen, in den Daten als <span style='color:var(--gdim)'>) wurden als
   lange orange Fließtexte gelesen. Anzeige jetzt als ruhige Randnotiz unter dem Punkt; ein vorhandenes Stichwort
   („Einordnung:“, „Nachtrag:“ …) wird zum kleinen Etikett. Nur Darstellung, Text wortgetreu, data-s unverändert.
   Steht die Notiz mitten im Satz, bleibt sie im Fluss (nur gedämpft). */
function _r2b12Ann(h){
  return String(h==null?'':h).replace(/<span style=['"]color:var\(--gdim\)['"]>(?:([A-ZÄÖÜ][A-Za-zÄÖÜäöüß-]{2,20}):\s)?/g,(m,lab,off,str)=>{
    const before=str.slice(Math.max(0,off-40),off).replace(/<[^>]*>/g,'').replace(/^[^<]*>/,'').trimEnd();
    const blk=!before||/[.!?“")\]]$/.test(before);
    return `<span class="r2b12-ann${blk?'':' r2b12-ann--in'}">`+(lab?(blk?`<b class="r2b12-ann-k">${lab}</b>`:lab+': '):'');
  });
}
function _r2b12Kind(cat){for(const k of _R2B12_KINDS)if(k[1].test(cat))return k[0];return 'misc';}
function _r2b12KMeta(k){return _R2B12_KINDS.find(x=>x[0]===k)||_R2B12_KINDS[_R2B12_KINDS.length-1];}
/* Art aus Versionsnummer (x.yy.00 = Update) und dem Wort „Hotfix“ im Beschreibungstext */
function _r2b12Art(p){if(p.hotfix===false)return 'patch';const last=String(p.ver).split('.').pop();if(last==='00')return 'update';return /hotfix/i.test(_r2b12Strip(p.size))?'hotfix':'patch';}
/* Kurzfassung, sonst erster aussagekräftiger Satz der Beschreibung oder erster Punkt */
function _r2b12Lead(p){
  if(p.kurz)return p.kurz;
  const t=_r2b12Strip(p.size),bor=/^(veröffentlicht am|release \d|konsolen-build|steam \(|die seite führt|nachtrag|stand der seite|der titel trägt|laut update|\d+ mb|hotfix \(all|hotfix, alle|hotfix \(|alle sechs plattformen|sieben plattformen|im mac app store|die englische seite)/i;
  const s=t.split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ„])/).find(x=>x.length>24&&!bor.test(x));
  if(s)return _r2b12Dash(s,true);
  const f=p.features.find(f=>!/^(src|note|issue)$/.test(_r2b12Kind(f.cat)));
  return _r2b12Dash(f&&f.items[0]?_r2b12Strip(f.items[0]):t,true);
}
function _r2b12Date(d){const m=/^(\d{2})\.(\d{2})\.(\d{4})$/.exec(d||'');return m?{d:+m[1],m:+m[2]-1,y:+m[3]}:null;}
function _r2b12Info(p){
  const art=_r2b12Art(p),dt=_r2b12Date(p.date),cnt={};let n=0;
  p.features.forEach(f=>{const k=_r2b12Kind(f.cat);cnt[k]=(cnt[k]||0)+f.items.length;if(!/^(src|note|issue)$/.test(k))n+=f.items.length;});
  return {p,art,dt,cnt,n,id:'r2b12-p-'+cdSlug(p.ver),enh:/crimson desert enhanced/i.test(_r2b12Strip(p.size))&&art==='update'};
}
function _r2b12Mix(x){
  const ks=_R2B12_KORD.filter(k=>x.cnt[k]&&!/^(src|note)$/.test(k)),tot=ks.reduce((a,k)=>a+x.cnt[k],0)||1;
  const lbl=ks.map(k=>_r2b12KMeta(k)[2]+' '+x.cnt[k]).join(', ');
  return `<span class="r2b12-mix" role="img" aria-label="${cdEsc(deT('Zusammensetzung: '+lbl))}" title="${cdEsc(deT(lbl))}">${ks.map(k=>`<i class="r2b12-k-${k}" style="--w:${(x.cnt[k]/tot*100).toFixed(1)}%"></i>`).join('')}</span>`;
}
/* Die Tipps gehören zum jeweiligen Patch, nicht zu den gezählten Änderungen.
   Titel aus den lokalisierten Themenkarten übernehmen, Sprungziele bleiben sprachneutral. */
const _R2B12_GUIDES={
  '2.07.03':[['dlc','winterfest']],
  '2.07.02':[['camp','koeniglicher-handel'],['npcs','hinterhoflaeden'],['dlc','ehrengraumaehnen']],
  '2.06.00':[['dlc','einrichtungen']],
  '2.05.01':[['dlc','schatzkarten']]
};
function _r2b12Tipp(p){
  if(!p.tipp)return '';
  const links=(_R2B12_GUIDES[p.ver]||[]).map(([sec,id])=>{
    const ziel=_dlcA(()=>WIKI_THEMEN).find(e=>e.id===id);
    return ziel?cdGoLink(sec,'th-'+id,ziel.t):'';
  }).join('');
  const wege=links?'<div class="r2b12-wege">'+links+'</div>':'';
  return cdNote({h:cdEsc(p.tipp)+wege},{title:'Was heißt das für dich?',cls:'r2b12-tipp'});
}
function _r2b12Body(x){
  const p=x.p,feats=p.features.map((f,i)=>({f,i,k:_r2b12Kind(f.cat)}));
  feats.sort((a,b)=>_R2B12_KORD.indexOf(a.k)-_R2B12_KORD.indexOf(b.k)||a.i-b.i);
  const main=feats.filter(o=>o.k!=='src'),src=feats.filter(o=>o.k==='src');
  /* Überblick nach Art (nur bei mehreren Arten): farbige Zähler, gleiche Farben wie die Abschnitte */
  const ks=_R2B12_KORD.filter(k=>x.cnt[k]&&!/^(src|note)$/.test(k));
  const ov=ks.length>1?`<div class="r2b12-ov" aria-label="Änderungen nach Art">${ks.map(k=>{const m=_r2b12KMeta(k);return `<span class="r2b12-ov-i r2b12-k-${k}">${cdIcon(m[3])}<b>${x.cnt[k]}</b><span>${m[2]}</span></span>`;}).join('')}</div>`:'';
  const D=(h,txt)=>txt?_r2b12Dash(h,true):_r2b12Ann(_r2b12Dash(h));
  /* Feinschliff: lange Einleitungen (bis 11 Zeilen) auf 4 Zeilen kürzen, Knopf zeigt den ganzen Text; bei Such-Öffnung ungekürzt */
  const intro=p.size?(_r2b12Strip(p.size).length>360
    ?`<div class="r2b12-intro-w"><p class="r2b12-pt-intro r2b12-intro-long" id="${x.id}-intro"><span class="r2b12-intro-txt">${D(p.size)}</span></p><button type="button" class="r2b12-more" aria-expanded="false" aria-controls="${x.id}-intro">${cdIcon('chev')}<span>Ganzen Text zeigen</span></button></div>`
    :`<p class="r2b12-pt-intro">${D(p.size)}</p>`):'';
  return _r2b12Tipp(p)+ov+intro
    +main.map(o=>{const m=_r2b12KMeta(o.k);return `<section class="r2b12-cat r2b12-k-${o.k}"><h4 class="r2b12-cat-h">${cdIcon(m[3])}<span>${cdEsc(deT(D(o.f.cat,true)))}</span><b>${o.f.items.length}</b></h4><ul class="r2b12-items">${o.f.items.map(it=>`<li>${D(it)}</li>`).join('')}</ul></section>`;}).join('')
    +src.map(o=>`<div class="r2b12-srcbox"><span class="cd-src-l">${cdEsc(deT(D(o.f.cat,true)))}</span><ul>${o.f.items.map(it=>`<li>${D(it)}</li>`).join('')}</ul></div>`).join('');
}
function _r2b12Fold(x,open){
  const p=x.p,a=_R2B12_ART[x.art],chips=[{t:a.t,c:a.c,i:a.i},{v:x.n,t:x.n===1?'Punkt':'Punkte',title:x.n+(x.n===1?' Einzelpunkt':' Einzelpunkte')+' in den Patch-Notes'}];
  if(x.enh)chips.unshift({t:'Enhanced',c:'red',g:'★'});
  if(x.cnt.issue)chips.push({h:`<span class="cd-chip r2b12-chip-k r2b12-k-issue">${cdIcon('warn')}<span><span class="r2b12-dt">Bekannte </span>Probleme</span></span>`});
  const s=[p.ver,'patch '+p.ver,p.date,a.t,p.kurz||'',p.tipp||'',_r2b12Strip(p.size),...p.features.flatMap(f=>[f.cat,...f.items.map(_r2b12Strip)])].join(' ');
  let h=cdFold({title:'Patch '+p.ver,lead:_r2b12Lead(p),chips,icon:'§R2B12§',aside:_r2b12Mix(x),body:()=>_r2b12Body(x),s,open,id:x.id,
    cls:'r2b12-pt r2b12-art-'+x.art,tone:x.enh?'red':a.tone,attrs:{'data-go-id':p.ver,'data-art':x.art}});
  const cal=x.dt?`<span class="cd-fold-ico r2b12-cal" title="${cdEsc(deT(p.date))}"><b>${x.dt.d}</b><small>${_R2B12_MON[x.dt.m]}</small><span class="r2b12-sr">${cdEsc(deT(p.date))}</span></span>`:'<span class="cd-fold-ico r2b12-cal"><b>?</b></span>';
  return h.replace('<span class="cd-fold-ico" aria-hidden="true"><i class="cd-g">§R2B12§</i></span>',cal);
}
/* Performance: Faltkarten in Blöcken zu 4 einblenden (data-cd-reveal am Block). Die Einblendung je Karte setzte bei
   47 kompakten Karten je eine vererbte Variable (--cdx-d) und berechnete jedes Mal den ganzen Kartenbaum neu;
   als Block bleibt der Teil außerhalb des Bildes per content-visibility übersprungen (Stil-Elemente beim Scrollen 390: 5960 -> ~3600). */
function _r2b12Blocks(cards){
  const out=[];for(let i=0;i<cards.length;i+=4)out.push(`<div class="r2b12-blk" data-cd-reveal>${cards.slice(i,i+4).join('')}</div>`);
  return out.join('');
}
function _r2b12Rhythm(groups){
  const asc=groups.slice().reverse();
  return `<div class="r2b12-rh cd-spot" aria-label="Patch-Rhythmus seit Release">
    <div class="r2b12-rh-hd"><h3 class="r2b12-rh-t">Patch-Rhythmus</h3><p>Jeder Punkt ist eine Version, die Größe zeigt die Zahl der Einzelpunkte. Klick springt zum Patch.</p>
      <span class="r2b12-rh-leg"><i class="r2b12-art-update"></i>Update<i class="r2b12-art-hotfix"></i>Hotfix<i class="r2b12-art-patch"></i>Patch</span></div>
    <div class="r2b12-rh-grid" style="--cols:${asc.length}">${asc.map(g=>{
      const it=g.items.slice().reverse();
      return `<div class="r2b12-rh-col"><div class="r2b12-rh-dots">${it.map(x=>{const sz=x.n>20?'l':x.n>5?'m':'s';
        return `<a class="r2b12-dot r2b12-art-${x.art} r2b12-sz-${sz}" href="${cdGoHref('patches',x.id)}" data-r2b12-go="${x.id}" data-art="${x.art}" title="${cdEsc(deT('Patch '+x.p.ver+' · '+x.p.date+' · '+_R2B12_ART[x.art].t+' · '+x.n+' Einzelpunkte'))}" aria-label="${cdEsc(deT('Patch '+x.p.ver+', '+x.p.date+', '+_R2B12_ART[x.art].t))}"><i></i></a>`;}).join('')}</div>
        <div class="r2b12-rh-lbl"><b>${_R2B12_MON[g.m]}</b><span>${g.items.length}</span></div></div>`;
    }).join('')}</div></div>`;
}
function _r2b12Filter(sec,v){
  const list=sec.querySelector('#patch-list');if(!list)return;
  list.querySelectorAll('.r2b12-pt').forEach(d=>{
    const off=v!=='all'&&d.dataset.art!==v;
    d.classList.toggle('r2b12-off',off);
    if(off)d.dataset.filtered='1';else if(d.dataset.filtered==='1'){delete d.dataset.filtered;d.classList.remove('hide');}
  });
  sec.querySelectorAll('.r2b12-dot').forEach(a=>a.classList.toggle('is-dim',v!=='all'&&a.dataset.art!==v));
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(list);
}
function _r2b12Countdown(){
  const el=document.getElementById('r2b12-dlc-cd');if(!el)return;
  const diff=Date.UTC(2026,9,29,22,0,0)-Date.now();
  /* Seit dem Start (29.10.2026, 22:00 UTC) kein Countdown mehr, sondern der Status „erschienen“ */
  if(diff<=0){el.innerHTML='<b>✓</b><span>erschienen</span>';el.title='Erschienen am 29.10.2026, 23:00 MEZ';return;}
  const d=Math.ceil(diff/864e5);
  el.innerHTML=d<=1?'<b>&lt;1</b><span>Tag bis Start</span>':`<span>noch</span><b>${d}</b><span>Tage</span>`;
}
function renderPatches(){
  const el=document.getElementById('patch-list');
  if(!el)return;
  const sec=document.getElementById('sec-patches');
  const all=PATCHES.slice().sort((a,b)=>b.ver.localeCompare(a.ver,undefined,{numeric:true})).map(_r2b12Info);
  const nArt=k=>all.filter(x=>x.art===k).length,sum=all.reduce((a,x)=>a+x.n,0);
  /* Monatsgruppen in Listenreihenfolge (neueste zuerst) */
  const groups=[];all.forEach(x=>{const key=x.dt?x.dt.y*12+x.dt.m:-1,g=groups[groups.length-1];if(g&&g.key===key)g.items.push(x);else groups.push({key,m:x.dt?x.dt.m:0,y:x.dt?x.dt.y:'',items:[x]});});
  const hero=document.getElementById('r2b12-pt-hero');
  if(hero){
    const nw=all[0];
    hero.innerHTML=cdHero({kicker:'Patch-Historie seit Release (19.03.2026)',title:'Jede Version, neueste zuerst',
      sub:nw?`Neuester Patch: ${nw.p.ver} vom ${nw.p.date}. Patch aufklappen für alle Änderungen, nach Art gegliedert.`:'',
      scene:{keys:['patches'],pos:'60% 45%'},glyph:'✎',tone:'gold',h:3,
      stats:[[all.length,'Versionen'],[nArt('update'),'Updates'],[nArt('hotfix'),'Hotfixes'],[sum,'Einzelpunkte']]});
  }
  /* Szene + Suchtext für die statischen Brennpunkt-Faltkarten (einmalig) */
  if(sec){
    const dlcSum=sec.querySelector('.r2b12-dlc>summary');
    if(dlcSum&&!dlcSum.querySelector('.cd-scene'))dlcSum.insertAdjacentHTML('afterbegin',cdScene(['roadmap'],{tone:'ice',glyph:'⚓',w:58}));
    sec.querySelectorAll('.r2b12-sf').forEach(d=>{if(!d.dataset.s)d.dataset.s=d.textContent.replace(/\s+/g,' ').trim().toLowerCase();});
    _r2b12Countdown();
  }
  const pills=[{v:'all',t:'Alle',n:all.length,on:true},{v:'update',t:'Updates',n:nArt('update')},{v:'hotfix',t:'Hotfixes',n:nArt('hotfix')}];
  if(nArt('patch'))pills.push({v:'patch',t:'Weitere Patches',n:nArt('patch')});
  el.innerHTML=_r2b12Rhythm(groups)
    +`<div class="r2b12-bar"><h3 class="r2b12-bar-t">Alle Versionen</h3>${cdPills(pills,{name:'r2b12-art',label:'Patch-Art'})}</div>`
    +(()=>{const used=_R2B12_KORD.filter(k=>!/^(src|note)$/.test(k)&&all.some(x=>x.cnt[k]));
      return `<p class="r2b12-leg"><span>Farbbalken je Patch = Änderungen nach Art:</span>${used.map(k=>`<span class="r2b12-leg-i r2b12-k-${k}"><i aria-hidden="true"></i>${cdEsc(deT(_r2b12KMeta(k)[2]))}</span>`).join('')}</p>`;})()
    +`<div class="r2b12-tl">${groups.map((g,gi)=>`<div class="r2b12-month">
        <div class="r2b12-month-hd"><span class="r2b12-month-dot" aria-hidden="true"></span><h3 class="r2b12-month-t">${g.m!=null?_R2B12_MONL[g.m]:''} <span>${g.y}</span></h3><span class="r2b12-month-n">${g.items.length} ${g.items.length===1?'Version':'Versionen'}</span></div>
        <div class="cd-folds r2b12-list">${_r2b12Blocks(g.items.map(x=>_r2b12Fold(x,false)))}</div></div>`).join('')}</div>`; /* R2 Abnahme: auch der neueste Patch startet eingeklappt (Kurzsatz + Chips als Vorschau) */
  if(sec&&!sec.dataset.r2b12){
    sec.dataset.r2b12='1';
    sec.addEventListener('cd-pills',e=>{if(e.detail.name==='r2b12-art')_r2b12Filter(sec,e.detail.value);});
    sec.addEventListener('click',e=>{
      const mb=e.target.closest('.r2b12-more');
      if(mb){const o=mb.getAttribute('aria-expanded')!=='true';mb.setAttribute('aria-expanded',o?'true':'false');
        mb.parentElement.classList.toggle('is-open',o);mb.lastElementChild.textContent=o?'Weniger zeigen':'Ganzen Text zeigen';return;}
      const a=e.target.closest('a[data-r2b12-go]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.button!==0)return;
      e.preventDefault();
      const t=document.getElementById(a.dataset.r2b12Go);
      if(t&&t.classList.contains('r2b12-off')){const allP=sec.querySelector('[data-cd-pills="r2b12-art"] .cd-pill[data-v="all"]');if(allP)allP.click();}
      cdGo('patches',a.dataset.r2b12Go,{noShow:true});
    });
  }
  if(typeof _reapplyActiveSearch==='function')_reapplyActiveSearch(el);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded',()=>{
  // Lazy-Rendering: beim Start nur globale Schritte — Sektionsinhalte rendert
  // ensureSecRendered() beim ersten Oeffnen (Startsektion via showSec weiter unten).
  // refreshSectionStats/updateStats lesen nur JS-Daten + localStorage, keinen Sektions-DOM.
  // Jeder Schritt isoliert: ein Fehler darf die uebrigen nicht blockieren.
  [initStaticTocs,
   ()=>document.addEventListener('mousemove',_moveMFP),
   refreshSectionStats,_initTooltips,updateStats
  ].forEach(f=>{try{f();}catch(e){console.error('Init-Schritt fehlgeschlagen:',f.name||'(anonym)',e);}});

  // Kommentar-Sektionen in alle Seiten einfügen
  ['bosses','weapons','crafting','quests','locations','mounts','skills','disarm','checklists','builds','accessories','witches','chapters'].forEach(sec=>{
    const s=document.getElementById('sec-'+sec);
    if(!s) return;
    const d=document.createElement('div');
    d.className='sec-comments'; d.id='sc-'+sec;
    s.appendChild(d);
    renderComments(sec);
  });

  // Besucher-Counter
  initVisitorCount();

  // Registratur-Chrome aufbauen (Rail + Konsole) VOR dem Start-showSec,
  // damit der showSec-Hook Rail/Konsole/Blattbar bereits vorfindet.
  try{ initRegistratur(); }catch(e){ console.error('initRegistratur fehlgeschlagen:',e); }

  // Einmalige, idempotente Autofill-Hygiene: falls Chrome frueher die Login-Mail ins Suchfeld
  // geschrieben hat, kann sie in cd_recent oder im URL-Hash (q=) gelandet sein. Beides bereinigen,
  // damit weder die Recent-Liste noch eine gebookmarkte URL die Fehlmeldung reproduziert.
  try{
    const _mailRe=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const _rec=JSON.parse(localStorage.getItem('cd_recent')||'[]');
    if(Array.isArray(_rec)){
      const _clean=_rec.filter(x=>!_mailRe.test((x&&x.name)||''));
      if(_clean.length!==_rec.length)lsSet('cd_recent',JSON.stringify(_clean));
    }
    const _uq=_readUrlState().q;
    if(_uq&&_mailRe.test(_uq))history.replaceState(null,'',location.pathname+location.search);
    // Auch das Suchfeld selbst pruefen: event-loses Autofill kann die Mail direkt im Feld hinterlassen
    const _sf=document.getElementById('si');
    if(_sf&&_mailRe.test((_sf.value||'').trim())&&document.activeElement!==_sf)_sf.value='';
  }catch(e){}

  // Spaet eintreffendes, event-loses Autofill (#si) per CSS-@keyframes (cdAutofill) abfangen:
  // feuert der animationstart und der unfokussierte Wert sieht wie eine Mail aus, verwerfen.
  try{
    const _sfa=document.getElementById('si');
    if(_sfa)_sfa.addEventListener('animationstart',e=>{
      if(e.animationName==='cdAutofill'&&document.activeElement!==_sfa&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((_sfa.value||'').trim())){
        _sfa.value='';
        if(typeof _writeUrlState==='function')_writeUrlState();
      }
    });
  }catch(e){}

  // URL-State hat Vorrang vor letzter Section
  const urlState=_readUrlState();
  if(urlState.sec){
    _applyUrlState();
  } else if(!_seoAnker(true)) {
    // Erstbesuch (kein Hash, kein cd_sec): Übersichtsseite statt Bosse (Navigations-Umbau 10/2026)
    const lastSec=localStorage.getItem('cd_sec')||'start';
    showSec(lastSec);
  }

  // Theme aus localStorage anwenden
  applyStoredTheme();

  // Feldatlas-Hero: Boss-Kennzahl aus echten Daten (bleibt korrekt wenn BOSSES waechst)
  try{
    const _fvb=document.getElementById('fa-val-boss');
    if(_fvb&&typeof BOSSES!=='undefined'&&Array.isArray(BOSSES))_fvb.textContent=BOSSES.length;
  }catch(e){}

  // Waffen-Datenlage: die Luecken ehrlich beziffern, statt sie wie eine 0 wirken zu lassen.
  // Bewusst aus den Daten gerechnet, damit die Zahlen beim Nachtragen nicht veralten.
  try{
    if(typeof WEAPONS!=='undefined'&&Array.isArray(WEAPONS)){
      const _ws=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
      _ws('wep-total',WEAPONS.length);
      _ws('wep-nocrit',WEAPONS.filter(w=>w.crit==null&&!w.crit_none).length);
      _ws('wep-critnone',WEAPONS.filter(w=>w.crit==null&&w.crit_none).length);
      _ws('wep-noslots',WEAPONS.filter(w=>w.slots==null).length);
      _ws('wep-noatk',WEAPONS.filter(w=>w.def==null&&w.atk==null&&w.type!=='A.T.A.G. Weapon').length);
    }
  }catch(e){}

  // Ruestungs-Quellenlage: dieselbe Logik wie oben — aus den Daten gerechnet,
  // damit die Zahlen im Erklaerkasten beim Nachtragen nicht veralten.
  try{
    if(typeof ARMOR!=='undefined'&&Array.isArray(ARMOR)){
      const _as=(id,v)=>{const el=document.getElementById(id);if(el)el.textContent=v;};
      const _ap=p=>ARMOR.filter(a=>a.prov===p).length;
      _as('armor-total',ARMOR.length);
      _as('armor-import',_ap('import'));
      _as('armor-guide',_ap('guide'));
      _as('armor-alt',_ap('altbestand'));
      _as('armor-ohne',_ap('ohnewert'));
    }
  }catch(e){}

  // ── Keyboard-Shortcuts ────────────────────────────────────────────
  // g-prefix für Section-Jumps: gb=bosses, gw=weapons, gs=skills, gm=map, gp=patches etc.
  const SHORTCUT_SECTIONS={
    b:'bosses', i:'items', w:'weapons', a:'armor', c:'cores',
    f:'crafting', q:'quests', m:'map', l:'locations', o:'mounts',
    s:'skills', d:'disarm', x:'checklists', u:'builds',
    j:'accessories', h:'witches', e:'chapters', t:'pets', p:'patches',
    y:'secrets', z:'achievements', n:'roadmap', v:'favorites'
  };
  let _gPrefix=false; let _gTimer=null;
  document.addEventListener('keydown',e=>{
    const si=document.getElementById('si');
    const inInput=['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName);

    // Ctrl+K / Cmd+K: Suchfeld (Konsolen-Finder) fokussieren.
    // Finder lebt jetzt in der Konsole -> auf Mobile erst das Sheet oeffnen.
    if((e.ctrlKey||e.metaKey)&&e.key==='k'){
      e.preventDefault();
      if(typeof _isMobile==='function'&&_isMobile()&&typeof openSheet==='function')openSheet();
      else if(typeof expandConsole==='function')expandConsole(false);
      si.focus(); si.select();
      return;
    }
    // ESC: Suchfeld leeren / Modals schliessen / Sidebar schliessen
    if(e.key==='Escape'){
      /* R2 Abnahme: wie im Hinweis "Esc: Suche leeren" zugesagt. Erstes Esc leert eine volle Suche, zweites verlässt das Feld */
      if(document.activeElement===si){if(si.value){e.preventDefault();si.value='';_doSearchImpl('');}else si.blur();return;}
      const helpO=document.getElementById('help-overlay');
      if(helpO&&helpO.classList.contains('show')){helpO.classList.remove('show');return;}
      const rbM=document.getElementById('rb-modal');
      if(rbM&&rbM.classList.contains('show')){rbM.classList.remove('show');modalFocusClose();return;}
      const cmpM=document.getElementById('cmp-modal');
      if(cmpM&&cmpM.classList.contains('show')){closeCompare();return;}
      const icM=document.getElementById('ic-modal');
      if(icM&&icM.style.display!=='none'&&icM.style.display!==''){closeItemCompare();return;}
      const mim=document.getElementById('mount-ingame-modal');
      if(mim&&mim.classList.contains('show')){closeMountModal();return;}
      const lm=document.getElementById('loc-modal');
      if(lm&&lm.style.display!=='none'&&lm.style.display!==''){lm.style.display='none';if(typeof modalFocusClose==='function')modalFocusClose();return;}
      const so=document.getElementById('sync-overlay');
      if(so&&so.classList.contains('show')){closeSyncModal(null);return;}
      const eeO=document.getElementById('ee-overlay');
      if(eeO&&eeO.style.display!=='none'&&eeO.style.display!==''){closeEE();return;}
      const csO=document.getElementById('cheatsheet-modal');
      if(csO&&csO.classList.contains('show')){closeCheatSheet();return;}
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('mob-overlay').classList.remove('show');
      return;
    }
    if(inInput)return;
    // g-Praefix zuerst auswerten (Navigations-Umbau 10/2026): vorher fingen die Einzeltasten r/t
    // die zweite Taste ab, „g t“ (Haustiere) wechselte stattdessen das Farbschema.
    // „g g“ oeffnet die Uebersicht.
    if(_gPrefix){
      _gPrefix=false;
      clearTimeout(_gTimer);
      const k=e.key.toLowerCase();
      const sec=k==='g'?'start':SHORTCUT_SECTIONS[k];
      if(sec){e.preventDefault();showSec(sec);}
      return;
    }
    // / = Search-Focus (vim-style); Finder in der Konsole -> Mobile-Sheet oeffnen
    if(e.key==='/'){
      e.preventDefault();
      if(typeof _isMobile==='function'&&_isMobile()&&typeof openSheet==='function')openSheet();
      else if(typeof expandConsole==='function')expandConsole(false);
      si.focus(); si.select();
      return;
    }
    // ? = Help-Modal
    if(e.key==='?'){
      e.preventDefault();
      openHelp();
      return;
    }
    // Einzeltasten nur ohne Strg/Cmd/Alt (vorher blockierte Strg+R das Neuladen und würfelte stattdessen einen Boss)
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    // r = Random Boss
    if(e.key==='r'){
      e.preventDefault();
      randomBoss();
      return;
    }
    // t = Theme zyklisch
    if(e.key==='t'){
      e.preventDefault();
      cycleTheme();
      return;
    }
    // g-prefix: warte auf zweite Taste für den Seitensprung (Auswertung oben)
    if(e.key==='g'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
      _gPrefix=true;
      clearTimeout(_gTimer);
      _gTimer=setTimeout(()=>{_gPrefix=false;},800);
      return;
    }
  });

// (Helper-Funktionen siehe ausserhalb des DOMContentLoaded-Blocks)

  // ── Nav-Accessibility: Tastatur-Bedienung der Sidebar ───────────────
  document.querySelectorAll('#sidebar .ni').forEach(ni=>{
    ni.setAttribute('role','button');
    ni.setAttribute('tabindex','0');
  });
  // A11y: Checklisten per Enter/Space toggeln (Klick bubbelt zur Zeile; aria-checked kommt aus dem Re-Render)
  document.addEventListener('keydown',e=>{
    if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('chk')){
      e.preventDefault();e.target.click();
    }
    if((e.key==='Enter'||e.key===' ')&&e.target.classList&&(e.target.classList.contains('bd-star')||e.target.classList.contains('bd-clear'))){
      e.preventDefault();e.target.click();
    }
    if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('boss-lore')){
      e.preventDefault();e.target.click();
    }
    if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('chap-hd')){
      e.preventDefault();e.target.click();
    }
  });
  document.getElementById('sidebar').addEventListener('keydown',e=>{
    if(e.key==='Enter'||e.key===' '){
      // .leaf sind native <button> (Enter/Space feuern selbst) — .recent-item bleibt Delegation
      const item=e.target.closest('.recent-item,.ni');
      if(item){e.preventDefault();item.click();}
    }
  });

  // Back-to-Top anzeigen ab 300px Scroll
  const btt=document.getElementById('btt');
  window.addEventListener('scroll',()=>btt.classList.toggle('show',window.scrollY>300),{passive:true});
  btt.onclick=()=>{ if(window.cdMotion)cdMotion.scrollTo(0); else window.scrollTo({top:0,behavior:'smooth'}); };

  // ── Service Worker (PWA) ──────────────────────────────────────────
  if('serviceWorker' in navigator && location.protocol!=='file:'){
    window.addEventListener('load',()=>{
      navigator.serviceWorker.register('./sw.js').catch(err=>console.warn('SW reg failed:',err));
    });
  }

  // ── Speicher-Übernahme von der alten Adresse (Domainwechsel 09/2026), Teil 1 von 2 ──
  // localStorage ist an die Origin gebunden: Fortschritt, Favoriten, Builds usw., die
  // Besucher unter crimson-desert-wiki.netlify.app gespeichert haben, sind hier unsichtbar.
  // Ein iframe der alten Adresse sieht wegen Storage-Partitionierung (Chrome 115+, Firefox,
  // Safari) nur einen leeren Speicher, deshalb ein Top-Level-Handoff mit einem Klick:
  // Hinweisleiste -> alte Adresse (migrate-storage.html liest dort first-party) -> zurueck
  // mit #cdmig=... -> Import im fruehen Skript vor #main. Keine automatische Weiterleitung,
  // damit Crawler auf der kanonischen Seite nie einen JS-Redirect sehen. Ablauf 2027-03-31.
  (function(){
    try{
      const erg=sessionStorage.getItem('cd_migrate_ergebnis');
      if(erg!==null){
        sessionStorage.removeItem('cd_migrate_ergebnis');
        const t=document.getElementById('toast');
        if(t){t.textContent=Number(erg)>0?'Gespeicherter Fortschritt von der alten Adresse übernommen ('+erg+' Einträge).':'Auf der alten Adresse war nichts gespeichert.';t.classList.add('show');setTimeout(()=>t.classList.remove('show'),5000);}
      }
      // Die Hinweisleiste selbst entsteht seit 10/2026 als Inline-Skript direkt hinter #credit-top (Schnellstart, CLS).
    }catch(e){console.warn('Speicher-Übernahme (Hinweis) übersprungen:',e);}
  })();

  // ── PWA Install Prompt ────────────────────────────────────────────
  let _deferredInstall=null;
  window.addEventListener('beforeinstallprompt',e=>{
    e.preventDefault();
    _deferredInstall=e;
    const btn=document.getElementById('pwa-install');
    if(btn)btn.style.display='flex';
  });
  window._pwaInstall=()=>{
    if(!_deferredInstall)return;
    _deferredInstall.prompt();
    _deferredInstall.userChoice.finally(()=>{
      _deferredInstall=null;
      const btn=document.getElementById('pwa-install');
      if(btn)btn.style.display='none';
    });
  };
  // iOS Safari kennt kein beforeinstallprompt -> Install-Hinweis statt Prompt.
  const _isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent);
  const _standalone=navigator.standalone===true||(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches);
  if(_isIOS&&!_standalone){
    const btn=document.getElementById('pwa-install');
    if(btn){
      btn.style.display='flex';
      btn.onclick=()=>alert('Als App auf iOS installieren:\n\n1. Teilen-Symbol (Quadrat mit Pfeil) in Safari tippen\n2. "Zum Home-Bildschirm" wählen');
    }
  }

  // Onboarding-Panel fuer Erstbesucher: seit 10/2026 als Inline-Skript direkt hinter #blattbar (Schnellstart, CLS).
});
