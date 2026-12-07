// Deney: "Bugün" kartında gün değişince ekranda görülen ikinci başlık izi. Üç durum, her biri temiz açılışla:
// 0) olduğu gibi  1) alt menünün backdrop-filter'ı kapalı  2) #bkart kendi katmanında (contain:paint + translateZ)
const { _android: android } = require('playwright');
const fs = require('fs');
const PKG = 'com.ugurbektas.hafif', OUT = process.env.OUT || 'test-sonuclari';
fs.mkdirSync(OUT, { recursive: true });
const wait = ms => new Promise(r => setTimeout(r, ms));
const rapor = []; const yaz = () => fs.writeFileSync(`${OUT}/cift.json`, JSON.stringify(rapor, null, 2));
const gunEkle = (s, n) => { const x = new Date(s + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };
(async () => {
  const [device] = await android.devices(); const sh = async c => (await device.shell(c)).toString();
  await sh('settings put global auto_time 0'); await sh('su 0 date 113015002026.00');
  const T = '2026-11-30', since = gunEkle(T, -70);
  const S = { profile: { onboarded: true, since, disclaimer: since, startWeight: 95.9, goalWeight: 76, proteinGoal: 150, waterGoal: 2500, usesShots: true, noCelebrate: true, trialEndSeen: since, rem: { on: false }, ilkHafta: since, erkenMig: since, intervalDays: 7, celebrated: [] },
    weights: [95.9, 90, 85, 78.9].map((k, i) => ({ id: 'w' + i, date: gunEkle(T, -70 + i * 23), kg: k, t: i })), shots: [...Array(10)].map((_, i) => ({ id: 's' + i, date: gunEkle(T, -69 + i * 7), time: '09:00', dose: '5' })), daily: {}, steps: {} };
  [80, 150, 120, 90].forEach((p, i) => { S.daily[gunEkle(T, -i)] = { p, w: 1200 + i * 400, log: [] }; });
  const CSS = ['', 'nav.tabs{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:var(--surface)!important}', '#bkart{contain:paint;transform:translateZ(0)}'];
  for (let v = 0; v < CSS.length; v++) {
    await sh(`am force-stop ${PKG}`); await sh(`pm clear ${PKG}`);
    await sh(`am start -W -n ${PKG}/.MainActivity`);
    const page = await (await device.webView({ pkg: PKG }, { timeout: 60000 })).page();
    await page.waitForSelector('#view', { state: 'attached' }); if (await page.evaluate(() => localStorage.getItem('hf-lang') !== 'tr')) { await page.evaluate(() => { localStorage.setItem('hf-lang', 'tr'); location.reload(); }); await new Promise(r => setTimeout(r, 1500)); await page.waitForSelector('#view', { state: 'attached', timeout: 30000 }); } /* 2.0.20: emülatör İngilizce, test Türkçe akışı sınar */
    await page.evaluate(S => localStorage.setItem('doz-defteri', JSON.stringify(S)), S); await page.reload(); await page.waitForSelector('#view', { state: 'attached' }); await wait(3500);
    if (CSS[v]) await page.evaluate(c => { const s = document.createElement('style'); s.textContent = c; document.head.appendChild(s); }, CSS[v]);
    await wait(800);
    for (let i = 1; i <= 2; i++) {
      await page.evaluate(() => document.querySelector('[data-gun="-1"]').click()); await wait(1800);
      await device.screenshot({ path: `${OUT}/c${v}-geri${i}.png` });
      rapor.push({ v, i, css: CSS[v], bkhd: await page.evaluate(() => document.querySelectorAll('.bkhd').length) }); yaz();
    }
  }
  await sh('settings put global auto_time 1'); console.log('bitti'); process.exit(0);
})().catch(e => { rapor.push({ hata: e.message }); yaz(); process.exit(0); });
