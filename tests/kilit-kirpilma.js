const { chromium } = require('playwright') /* Plus kilidi kırpılması: node tests/kilit-kirpilma.js <çıktı>; AZ=1 tek tartı; EKCSS=önerilen css */; const fs=require('fs'),path=require('path'),os=require('os');
const ROOT='/home/user/Hafif', KOPYA=path.join(os.tmpdir(),'hf-kilit.html');
let h=fs.readFileSync(ROOT+'/www/index.html','utf8');
if(process.env.EKCSS){const i=h.indexOf('</style>',1000);h=h.slice(0,i)+fs.readFileSync(process.env.EKCSS,'utf8')+h.slice(i);}
fs.writeFileSync(KOPYA,h);
const kaynak=fs.readFileSync(ROOT+'/tests/asama2.js','utf8');
const al=ad=>{const i=kaynak.indexOf('function '+ad+'(');let d=0,j=kaynak.indexOf(') {',i)+2;for(;j<kaynak.length;j++){if(kaynak[j]==='{')d++;else if(kaynak[j]==='}'&&--d===0)break;}return kaynak.slice(i,j+1)};
const sahte=eval('('+al('sahte')+')');
const T='2026-12-02';
const S={profile:{sayimNotu:1,onboarded:true,since:'2026-11-10',disclaimer:'2026-11-10',startWeight:62,goalWeight:56,heightCm:168,proteinGoal:110,waterGoal:2200,noCelebrate:true,trialEndSeen:'2026-11-17',usesShots:false,remHide:1,ilkHafta:'2026-11-10',erkenMig:'2026-11-10'},
 weights:(process.env.AZ?[{id:'c',date:'2026-12-01',kg:61.6,t:3}]:[{id:'a',date:'2026-11-10',kg:62,t:1},{id:'b',date:'2026-11-24',kg:61.4,t:2},{id:'c',date:'2026-12-01',kg:61.6,t:3}]),shots:[],daily:{},steps:{}};
(async()=>{const b=await chromium.launch();const out=process.argv[2];fs.mkdirSync(out,{recursive:true});
 const ctx=await b.newContext({ locale: 'tr-TR', viewport:{width:393,height:852},deviceScaleFactor:2,colorScheme:'dark'});const p=await ctx.newPage();
 await p.clock.setFixedTime(new Date(T+'T23:44:00'));
 await p.addInitScript(S=>{localStorage.setItem('doz-defteri',JSON.stringify(S))},S);await p.addInitScript(sahte,{ios:true});
 await p.goto('file://'+KOPYA);await p.waitForSelector('#view',{state:'attached'});await p.evaluate(()=>document.dispatchEvent(new Event('deviceready')));await p.waitForTimeout(800);
 await p.click('.tab[data-tab="kilo"]');await p.waitForTimeout(800);
 for(const m of ['hafta','trend','yag']){await p.click(`[data-chart="${m}"]`);await p.waitForTimeout(900);
  const r=await p.evaluate(()=>{const pl=document.querySelector('.plock'),ov=pl&&pl.querySelector('.pov');return pl?{kutu:Math.round(pl.getBoundingClientRect().height),icerik:Math.round(ov.scrollHeight)}:null});
  console.log(m,JSON.stringify(r));const el=await p.$('.plock');await el.evaluate(e=>e.closest('.card').scrollIntoView());await (await p.$('.plock')).evaluate(()=>0);
  await (await p.$('.plock')).screenshot({path:`${out}/${m}.png`});}
 await b.close()})();
