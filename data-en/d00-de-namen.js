// Crimson-Desert-Wiki: Anzeigenamen deutsch. Erzeugt am 2026-11-06 aus den Sprachdateien des Spiels (Glossar, Nachtlauf eindeutschen).
// Laedt VOR allen anderen Datendateien. Die Datenfelder name/q/... bleiben englisch, weil sie Schluessel sind (Abhak-Staende, Bild-Maps, Rezept-Verweise).
// Anzeige: deN(name) fuer genau einen Namen, deT(text) fuer zusammengesetzte Felder ("1x Iron Ore + 2x Water"), deQ(q) fuer die Suche (Nadeln deutsch und englisch).
const DE_NAMES={};
const _DE_TOK=/[\p{L}\p{N}]+(?:['\u2019][\p{L}]+)*/gu;
const _DE_MAX=12;
const _deHat=k=>Object.prototype.hasOwnProperty.call(DE_NAMES,k);
const _deCache=new Map();
// Neutrale, großgeschriebene Nachbarn, die keinen englischen Namen anzeigen (Spielbegriffe, die bleiben, und Abkürzungen).
const _DE_NEUTRAL=new Set(['Lv','Kap','Set','Boss','Bosse','Quest','Quests','Drop','Story','Abyss','Def','Atk','Mount','Mounts','Core','Cores','Kapitel','Stufe','Patch','DLC','NPC','Crit','Kliff','Damiane','Oongka']);
let _deVok=null,_deF1=null;
// Was eine fremde Quelle woertlich fuehrt oder nennt, bleibt wie dort geschrieben.
const _DE_QUELLE=/(?:game8|fextralife|powerpyx|vulkk|gamerant|thegamer|keengamer|gamerpillar|questlog)\b[^.;]{0,70}?(?:führt|führen|nennt|nennen|heißt|heißen|schreibt|schreiben|gibt|geführt)\b[^.;'"„“‚]{0,50}['"„“‚]([^'"„“”‘’]{2,90})['"“”‘’]|\benglisch\s+([^,;)]{2,60})/gi;
// Einwort-Schlüssel, die im deutschen Satzbau als gewöhnliches Wort stehen ("Nun sieht er…", "Fang die Raketen"): vor einem kleingeschriebenen Wort nicht ersetzen.
const _DE_SATZ=new Set(['Nun','Fang']);
const _DE_STOP=new Set(['the','of','and','with','from','is','are','to','by','for','at','on','or','this','that','you','your']);
function _deIstDeutsch(w){
  if(!_deVok){_deVok=new Set();for(const k of Object.keys(DE_NAMES)){const d=DE_NAMES[k];if(d===k)continue;const m=d.match(_DE_TOK);if(m)for(const x of m)_deVok.add(x);}}
  return _deVok.has(w)||_DE_NEUTRAL.has(w)||/[äöüßÄÖÜ]/.test(w);
}
// Laufschutz: Ein Treffer, der über Leerzeichen oder Bindestrich an ein unübersetztes, großgeschriebenes englisches Wort stößt, bleibt englisch ("Blue Scout Set" wird nicht zu "Blau Scout Set").
function deT(s){
  if(s==null)return s;s=String(s);if(!s)return s;
  const c=_deCache.get(s);if(c!==undefined)return c;
  const t=[];let m;_DE_TOK.lastIndex=0;while((m=_DE_TOK.exec(s)))t.push([m.index,m.index+m[0].length]);
  const tr=[];const an=new Int32Array(t.length).fill(-1);
  if(!_deF1){_deF1=new Map();for(const k of Object.keys(DE_NAMES)){const m=k.match(_DE_TOK);if(!m)continue;let l=_deF1.get(m[0]);if(!l)_deF1.set(m[0],l=[]);if(!l.includes(m.length))l.push(m.length);}for(const l of _deF1.values())l.sort((a,b)=>b-a);}
  for(let i=0;i<t.length;i++){
    const l=_deF1.get(s.slice(t[i][0],t[i][1]).replace(/’/g,"'"));if(!l)continue;
    for(const n of l){
      if(i+n>t.length)continue;
      const k=s.slice(t[i][0],t[i+n-1][1]).replace(/’/g,"'");
      if(_deHat(k)){if(n===1&&_DE_SATZ.has(k)&&i+1<t.length&&/^\s+$/.test(s.slice(t[i][1],t[i+1][0]))&&/^[a-zäöüß]/.test(s.slice(t[i+1][0],t[i+1][1])))continue;const id=tr.length;tr.push({i,j:i+n-1,k,aus:false});for(let x=i;x<i+n;x++)an[x]=id;i+=n-1;break;}
    }
  }
  if(tr.length){
    const frei=(a,b)=>{if(a<0||b>=t.length)return true;const z=s.slice(t[a][1],t[b][0]);return !(z===' '||z==='-');};
    const eng=x=>{if(an[x]>=0)return tr[an[x]].aus;const w=s.slice(t[x][0],t[x][1]);return _DE_STOP.has(w)||(/^[A-Z][A-Za-z'’]+$/.test(w)&&!_deIstDeutsch(w));};
    const kl=(a,b)=>b<t.length&&s.slice(t[a][1],t[b][0])==='-'&&/^[a-z]/.test(s.slice(t[b][0],t[b][1]));
    if(/['"„‚‘]|englisch/.test(s)){_DE_QUELLE.lastIndex=0;let q;while((q=_DE_QUELLE.exec(s))){const g=q[1]||q[2];const a=q.index+q[0].lastIndexOf(g),e=a+g.length;for(const r of tr)if(t[r.i][0]<e&&t[r.j][1]>a)r.aus=true;}}
    let wd=true;while(wd){wd=false;for(const r of tr){if(r.aus)continue;if((!frei(r.i-1,r.i)&&eng(r.i-1))||(!frei(r.j,r.j+1)&&eng(r.j+1))||kl(r.j,r.j+1)){r.aus=true;wd=true;}}}
  }
  let o='',p=0;
  for(const r of tr){if(r.aus)continue;o+=s.slice(p,t[r.i][0])+DE_NAMES[r.k];p=t[r.j][1];}
  o+=s.slice(p);_deCache.set(s,o);return o;
}
function deN(n){if(n==null)return n;n=String(n);return _deHat(n)?DE_NAMES[n]:deT(n);}
// Faltung wie _fold in index.html: klein, ß→ss, ohne Akzente und Apostrophe.
const _deF=s=>String(s==null?'':s).toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['\u2019\u2018`\u00b4]/g,'').replace(/[,;]/g,' ').replace(/\s+/g,' ').trim();
let _deQm=null;
// Suchnadeln zu einer ganzen Anfrage: die Anfrage selbst (gefaltet) und alle Gegenstücke. Unter 4 Zeichen kein Gegenstück ("egg" darf nicht zu "ei" werden).
function deQ(q){
  q=_deF(q);if(!q)return [];
  if(!_deQm){_deQm=new Map();const add=(a,b)=>{let l=_deQm.get(a);if(!l)_deQm.set(a,l=[]);if(!l.includes(b))l.push(b);};for(const k of Object.keys(DE_NAMES)){const d=DE_NAMES[k];if(d===k)continue;const a=_deF(k),b=_deF(d);if(a===b)continue;add(a,b);add(b,a);}}
  const l=_deQm.get(q);return l?[q].concat(l.filter(x=>x.length>=4)):[q];
}
let _deSi=null;
const _deSadd=(q,z)=>{const l=q.toLowerCase().replace(/\u2019/g,"'"),m=l.match(_DE_TOK);if(!m)return;let e=_deSi.get(m[0]);if(!e)_deSi.set(m[0],e={l:[],v:new Map()});if(!e.l.includes(m.length))e.l.push(m.length);if(!e.v.has(l))e.v.set(l,z);};
let _deEm=null;
// Umkehrung fuer fremde englische Dienste (Kartensuche): deutscher Anzeigename zurueck auf den englischen Spielnamen.
// Auch Namen mitten im Text werden zurückübersetzt (längster zuerst). Kurzformen wie Demeniss zu Kingdom of Demeniss bleiben kurz, die Karte findet sie so besser.
let _deEr=null;
function deE(s){s=String(s==null?'':s).trim();if(!_deEm){_deEm=new Map();for(const k of Object.keys(DE_NAMES)){const d=DE_NAMES[k];if(d!==k&&!k.includes(d)&&!_deEm.has(d))_deEm.set(d,k);}}
  if(_deEm.has(s))return _deEm.get(s);
  if(!_deEr){const frei=new Set(['Waffe','Waffen','Zelt','Silber','Rätsel','Ruinen','Materialien','Gift','Ausrüstung','Taverne','Banditen','Stab','Schild','Stamm','Pelz','Lager','Quest','Boss','Händler','Rezept','Kapitel','Insel','Stadt','Dorf','Burg','Höhle','Tempel','Turm','Brücke','Hafen','Mine','Feuer','Wasser','Eis','Blitz','Wind','Holz','Stein','Erz','Eisen','Gold','Kupfer','Fleisch','Fisch','Beute','Truhe','Geist','Ausdauer','Leben']);const l=[..._deEm.keys()].filter(d=>d.length>=4&&!frei.has(d)).sort((a,b)=>b.length-a.length).map(d=>d.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));_deEr=new RegExp('(?<![\\p{L}\\p{N}])(?:'+l.join('|')+')(?![\\p{L}\\p{N}])','gu');}
  return s.replace(_deEr,m=>_deEm.get(m)||m);}
// Suchtext anreichern: hängt an einen data-s-Text die deutschen Namen aller darin erkannten englischen Namen an (Groß-/Kleinschreibung egal).
function _deS(s){
  s=String(s==null?'':s);if(!s)return s;
  if(!_deSi){_deSi=new Map();for(const k of Object.keys(DE_NAMES)){const d=DE_NAMES[k];if(d===k)continue;_deSadd(k,d);_deSadd(d,k);}for(const e of _deSi.values())e.l.sort((a,b)=>b-a);}
  const low=s.toLowerCase().replace(/\u2019/g,"'"),t=[];let m;_DE_TOK.lastIndex=0;while((m=_DE_TOK.exec(low)))t.push(m);
  let z='';
  for(let i=0;i<t.length;i++){const e=_deSi.get(t[i][0]);if(!e)continue;for(const n of e.l){if(i+n>t.length)continue;const u=t[i+n-1],d=e.v.get(low.slice(t[i].index,u.index+u[0].length));if(d){z+=' '+d;i+=n-1;break;}}}
  return z?s+z:s;
}
