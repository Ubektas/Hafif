// Tablet ekran görüntüleri (Pixel Tablet emülatörü, 11"): Özet, Günlük, Kilo, İğneler, ödeme ekranı, kurulum — yatay ve dikey.
// Çalıştırma (iş akışında, betik=tablet): OUT=test-sonuclari node tests/android-tablet.js
const { _android: android } = require('playwright');
const fs = require('fs');
const PKG = 'com.ugurbektas.hafif', OUT = process.env.OUT || 'test-sonuclari';
fs.mkdirSync(OUT, { recursive: true });
const rapor = { olcum: [], hatalar: [], not: [] };
const yaz = () => fs.writeFileSync(`${OUT}/tablet.json`, JSON.stringify(rapor, null, 2));
const wait = ms => new Promise(r => setTimeout(r, ms));
const gunEkle = (s, n) => { const x = new Date(s + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
setTimeout(() => { rapor.hatalar.push('30 dk içinde bitmedi'); yaz(); process.exit(0); }, 30 * 60e3).unref();

const uzun = (bugun, o = {}) => {
  const since = gunEkle(bugun, -70), kg = [95.9, 94.6, 93.4, 92.4, 91.2, 90.6, 89.4, 88.6, 87.5, 86.9, 85.6, 84.8, 84.1, 83, 82.2, 81.5, 80.9, 80.1, 79.4, 78.9];
  const S = { profile: Object.assign({ sayimNotu: 1, onboarded: true, since, disclaimer: since, startWeight: 95.9, goalWeight: 76, heightCm: 176, proteinGoal: 150, waterGoal: 2500, stepGoal: 8000, usesShots: true, noCelebrate: true, trialEndSeen: since, rem: { on: false }, remHide: 1, ilkHafta: since, erkenMig: since, intervalDays: 7, celebrated: [] }, o.profile || {}),
    weights: kg.map((k, i) => ({ id: 'w' + i, date: gunEkle(bugun, -70 + Math.round(i * 70 / 19)), kg: k, t: i })), shots: [...Array(10)].map((_, i) => ({ id: 's' + i, date: gunEkle(bugun, -69 + i * 7), time: '09:00', dose: '5', site: 'Karın sol' })),
    daily: {}, steps: {}, supps: [{ id: 'a', name: 'D vitamini', slot: 'sabah', days: [0, 1, 2, 3, 4, 5, 6], from: since }], suppLog: {} };
  [80, 150, 120, 90, 160, 70, 130, 110].forEach((p, i) => { S.daily[gunEkle(bugun, -i)] = { p, w: [1200, 2500, 2000, 1500, 2600, 900, 1800, 2200][i], log: [] }; });
  return S;
};

(async () => {
  const [device] = await android.devices();
  const sh = async c => (await device.shell(c)).toString();
  const shot = async ad => { await device.screenshot({ path: `${OUT}/${ad}.png` }); };
  const launch = async () => {
    await sh(`am start -W -n ${PKG}/.MainActivity`);
    const wv = await device.webView({ pkg: PKG }, { timeout: 60000 });
    const pg = await wv.page(); pg.on('pageerror', e => rapor.hatalar.push(e.message));
    await pg.waitForSelector('#view', { state: 'attached', timeout: 30000 }); await wait(2500); if (await pg.evaluate(() => localStorage.getItem('hf-lang') !== 'tr')) { await pg.evaluate(() => { localStorage.setItem('hf-lang', 'tr'); location.reload(); }); await new Promise(r => setTimeout(r, 1500)); await pg.waitForSelector('#view', { state: 'attached', timeout: 30000 }); } /* 2.0.20: emülatör İngilizce, test Türkçe akışı sınar */ return pg;
  };
  const olc = async (pg, ad) => { const m = await pg.evaluate(() => { const r = e => e ? Math.round(e.getBoundingClientRect().width) : null, fs = e => e ? getComputedStyle(e).fontSize : null;
      return { css: innerWidth + '×' + innerHeight, dpr: devicePixelRatio, wrap: r(document.querySelector('.wrap')), sekmeler: r(document.querySelector('nav.tabs .in')), sheet: r(document.querySelector('.sheet')), paywall: r(document.querySelector('#paywall .pwin, #paywall > *')), kurulum: r(document.querySelector('.onbin')), govdeYazi: fs(document.body), baslik: fs(document.querySelector('h1,h2')) }; });
    rapor.olcum.push({ ad, ...m }); console.log(ad, JSON.stringify(m)); yaz(); };
  const dondur = async yon => { await sh('settings put system accelerometer_rotation 0'); await sh(`settings put system user_rotation ${yon === 'dikey' ? 1 : 0}`); await wait(2500); };
  try {
    await sh('settings put global hide_error_dialogs 1');
    rapor.not.push('ekran: ' + (await sh('wm size')).trim() + ' · ' + (await sh('wm density')).trim()); yaz();
    const bugun = (await sh('date +%Y-%m-%d')).trim();
    for (const yon of ['yatay', 'dikey']) {
      await sh(`pm clear ${PKG}`); await sh(`pm grant ${PKG} android.permission.POST_NOTIFICATIONS`);
      await dondur(yon);
      // kurulum (ilk açılış)
      let pg = await launch();
      await shot(`${yon}-6-kurulum`); await olc(pg, `${yon}-kurulum`);
      // uzun kullanıcı
      await pg.evaluate(S => { localStorage.setItem('doz-defteri', JSON.stringify(S)); localStorage.setItem('hf-cel', JSON.stringify(['erad', 'er7', 'erig', 'erih'])); }, uzun(bugun));
      await sh(`run-as ${PKG} rm -f files/hafif-veri.json`); await pg.reload(); await pg.waitForSelector('#view', { state: 'attached' }); await wait(3500);
      for (const [t, ad] of [['ozet', '1-ozet'], ['besin', '2-gunluk'], ['kilo', '3-kilo'], ['igne', '4-igneler']]) {
        await pg.evaluate(t => { document.querySelector(`.tab[data-tab="${t}"]`).click(); scrollTo(0, 0); }, t);
        // geçiş animasyonu: 1,5 sn'de ve bitince ne kadar görünür (emülatör yavaşsa soluk kalabilir)
        const op = () => pg.evaluate(() => { const c = [...document.querySelectorAll('#view section > *')]; return c.map(e => +(+getComputedStyle(e).opacity).toFixed(2)); });
        await wait(1500); const o15 = await op(); await shot(`${yon}-${ad}-1sn5`);
        let son = o15, sure = 1.5; for (let i = 0; i < 20 && son.some(x => x < 1); i++) { await wait(500); sure += .5; son = await op(); }
        rapor.olcum.push({ ad: `${yon}-${ad} saydamlık`, o15, son, sure }); yaz();
        await wait(500); await shot(`${yon}-${ad}`); await olc(pg, `${yon}-${ad}`);
      }
      // ücretsiz dönem bitti → ödeme ekranı
      await pg.evaluate(() => { const S = JSON.parse(localStorage.getItem('doz-defteri')); S.profile.since = '2020-01-01'; delete S.profile.trialEndSeen; localStorage.setItem('doz-defteri', JSON.stringify(S)); });
      await pg.reload(); await pg.waitForSelector('#view'); await wait(4000);
      await shot(`${yon}-5-odeme`); await olc(pg, `${yon}-odeme`);
    }
  } catch (e) { rapor.hatalar.push('HATA: ' + e.message); }
  yaz(); process.exit(0);
})();
