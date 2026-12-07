/* ---------- Dil (2.0.20) ----------
   Kaynak metin Türkçedir. İngilizce, ekrana basılan metnin çevirisiyle gelir: EN sözlüğü (Türkçe → İngilizce) ve kalıplar (EN_RE).
   - Metin düğümleri ve placeholder/title/aria-label/alt: MutationObserver çizimden hemen sonra, ekran boyanmadan çevirir.
   - Ekran dışı çıkışlar (bildirimler, canvas: PDF ve paylaşım görselleri, Excel, paylaşım metni) tx() ile çevrilir.
   - Sayılar anahtarda {n} olur: "5 gün sonra" → "{n} gün sonra" → "{n} days later".
   - Sözlükte olmayan metin I18.miss'e yazılır (testler bunun boş olduğunu denetler); ekranda Türkçe kalır.
   Veri hep Türkçe/metrik saklanır; dil yalnızca gösterimi değiştirir. */
const I18={lang:"tr",reg:"TR",us:false,miss:new Map()};
let LOC="tr-TR";
function dilTercih(){try{return (S&&S.profile&&S.profile.lang)||localStorage.getItem("hf-lang")||"auto"}catch(_){return "auto"}}
function dilSec(){const p=dilTercih(),nav=String((navigator.languages&&navigator.languages[0])||navigator.language||"tr-TR");
  const en=p==="en"||(p==="auto"&&/^en\b/i.test(nav)),m=/^[a-z]{2,3}[-_]([A-Za-z]{2})\b/.exec(nav);
  I18.lang=en?"en":"tr";I18.reg=m?m[1].toUpperCase():(en?"US":"TR");I18.us=en&&I18.reg==="US";
  LOC=en?(I18.us?"en-US":"en-GB"):"tr-TR";document.documentElement.lang=I18.lang;try{localStorage.setItem("hf-lang",p)}catch(_){}}
const EN_ON=()=>I18.lang==="en";
/* ondalık: Türkçede virgül */
const dc=v=>EN_ON()?String(v):String(v).replace(".",",");
const EN_NUM=/[−\-+]?\d+(?:[.,:]\d+)*/g;
const EN_HARF=/[A-Za-zÇĞİÖŞÜçğıöşüÂâÎî]/;
const EN_SADE=/^[\s\d.,:;%+−\-–—→←↑↓/·×()\[\]#★☆✓✔•|"'’!?…]*(kg|g|mg|ml|L|lb|lbs|oz|fl oz|cm|ft|in|kcal|BMI|PDF|Plus|Hafif|Health Connect|GLP-1|[A-Z])?[\s\d.,:%+−\-–→/·×()]*$/;
let EN_UP=null,EN_DEG=null;
function enTam(k){if(EN[k]!=null)return EN[k];
  if(EN_HARF.test(k)&&k===k.toLocaleUpperCase("tr-TR")&&k!==k.toLocaleLowerCase("tr-TR")){
    if(!EN_UP){EN_UP=new Map();for(const a in EN)EN_UP.set(a.toLocaleUpperCase("tr-TR"),EN[a])}
    const v=EN_UP.get(k);if(v!=null)return v.toUpperCase()}
  return null}
function enCevir(k){let v=enTam(k);if(v!=null)return v;
  const n=[];const t=k.replace(EN_NUM,m=>{n.push(m);return "{n}"});
  if(n.length){v=enTam(t);if(v!=null){let i=0;return v.replace(/\{n\}/g,()=>n[i++]!=null?n[i-1]:"")}}
  for(const [re,f] of EN_RE){const m=re.exec(k);if(m)return typeof f==="function"?f(m):k.replace(re,f)}
  if(k.includes(" · ")){const p=k.split(" · "),q=p.map(x=>enCevir(x));if(q.every(x=>x!=null))return q.join(" · ")}
  if(k.includes(": ")){const i=k.indexOf(": "),a=enCevir(k.slice(0,i)),b=enCevir(k.slice(i+2));if(a!=null&&b!=null)return a+": "+b}
  return null}
function enDeger(s){if(!EN_DEG){EN_DEG=new Set();for(const a in EN)EN_DEG.add(EN[a])}return EN_DEG.has(s)}
/* tx: tek bir metni çevir (Türkçede aynen döner) */
function tx(s){if(!EN_ON()||s==null)return s;s=String(s);if(!EN_HARF.test(s)&&!s.includes("%"))return s;
  const a=s.match(/^\s*/)[0],b=s.match(/\s*$/)[0],k=s.trim().replace(/\s+/g," ");if(!k)return s;
  let v=enCevir(k);
  if(v==null){if(EN_SADE.test(k)||enDeger(k))v=k;else{I18.miss.set(k,(I18.miss.get(k)||0)+1);v=k}}
  v=v.replace(/%\s?([−\-]?\d[\d.,]*)/g,"$1%");
  return a+v+(b&&!/\s$/.test(v)?b:"")}
/* ekrana basılan metni çevir */
const EN_ATTR=["placeholder","title","aria-label","alt"];
const enSon=new WeakMap();
function enMetin(n){const p=n.parentNode;if(!p||p.nodeType!==1||p.closest("[data-notr],script,style,textarea,[contenteditable]"))return;
  const v=n.nodeValue;if(enSon.get(n)===v)return;const t=tx(v);if(t!==v)n.nodeValue=t;enSon.set(n,n.nodeValue)}
function enOz(e){if(e.closest("[data-notr]"))return;for(const a of EN_ATTR){const v=e.getAttribute(a);if(v&&e.getAttribute("data-en-"+a)!==v){const t=tx(v);e.setAttribute("data-en-"+a,t);if(t!==v)e.setAttribute(a,t)}}}
function enAgac(r){if(!EN_ON()||!r)return;if(r.nodeType===3){enMetin(r);return}if(r.nodeType!==1&&r.nodeType!==9&&r.nodeType!==11)return;
  if(r.nodeType===1)enOz(r);const w=document.createTreeWalker(r,5);let n;while((n=w.nextNode())){if(n.nodeType===3)enMetin(n);else enOz(n)}}
const enGozcu=typeof MutationObserver!=="undefined"?new MutationObserver(L=>{if(!EN_ON())return;for(const m of L){
  if(m.type==="childList")m.addedNodes.forEach(enAgac);else if(m.type==="characterData")enMetin(m.target);else if(m.type==="attributes"&&m.target.nodeType===1)enOz(m.target)}}):null;
function dilUygula(){dilSec();if(EN_ON()){enAgac(document.documentElement);if(enGozcu&&!dilUygula.on){dilUygula.on=1;enGozcu.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:EN_ATTR})}document.title="Hafif"}}
/* canvas (PDF rapor, paylaşım görselleri, grafikler): çizilen ve ölçülen metin aynı çeviriden geçer */
(function(){const P=typeof CanvasRenderingContext2D!=="undefined"&&CanvasRenderingContext2D.prototype;if(!P)return;
  for(const f of ["fillText","strokeText","measureText"]){const o=P[f];P[f]=function(t,...a){return o.call(this,EN_ON()?tx(String(t)):t,...a)}}})();
