// 2.0.17 kontrol listesi (reklam oturumu, 29 Kasım): emülatörde cihaz saati değiştirilerek.
// A) Black Friday kapanışı  B) "Bugün" kartında çift başlık (ekran kaydıyla)  D) yedek dışa aktar → geri yükle
// C) gerçek bildirimler: yeni kurulum → hatırlatıcılar → 0., 1. ve 6. gün; 6. gün bildirimine dokununca ödeme ekranı
// Çalıştırma (iş akışında): OUT=test-sonuclari node tests/android-kontrol.js
const { _android: android } = require('playwright');
const fs = require('fs'), cp = require('child_process');
const PKG = 'com.ugurbektas.hafif';
const OUT = process.env.OUT || 'test-sonuclari';
fs.mkdirSync(OUT, { recursive: true });
const report = { adimlar: [], hatalar: [], konsol: [], not: [] };
const wait = ms => new Promise(r => setTimeout(r, ms));
const yaz = () => { try { fs.writeFileSync(`${OUT}/kontrol.json`, JSON.stringify(report, null, 2)); } catch (_) {} };
const step = (ad, sonuc, detay) => { report.adimlar.push({ ad, sonuc, detay }); console.log(sonuc ? '✓' : '✗', ad, detay ?? ''); yaz(); };
const not = s => { report.not.push(s); console.log('·', s); yaz(); };
setTimeout(() => { report.hatalar.push('TEST 45 dk içinde bitmedi; son adım: ' + (report.adimlar.at(-1)?.ad || '-')); yaz(); process.exit(0); }, 45 * 60e3).unref();

const ymd = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const gunEkle = (s, n) => { const x = new Date(s + 'T12:00:00'); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };

(async () => {
  const [device] = await android.devices();
  const sh = async c => (await device.shell(c)).toString();
  let n = 0;
  const shot = async name => { await device.screenshot({ path: `${OUT}/k${String(++n).padStart(2, '0')}-${name}.png` }); };
  // cihaz saati (yerel saat dilimiyle): MMDDhhmmYYYY.ss
  const saatAyarla = async (y, mo, d, h, mi, s = 0) => {
    const p = v => String(v).padStart(2, '0');
    await sh('settings put global auto_time 0');
    const r = await sh(`su 0 date ${p(mo)}${p(d)}${p(h)}${p(mi)}${y}.${p(s)}`);
    await wait(800);
    const simdi = (await sh('date "+%Y-%m-%d %H:%M:%S %Z"')).trim();
    not(`cihaz saati → ${simdi}` + (r.trim() ? ` (${r.trim()})` : ''));
    return simdi;
  };
  let page = null;
  const launch = async () => {
    await sh(`am start -W -n ${PKG}/.MainActivity`);
    const wv = await device.webView({ pkg: PKG }, { timeout: 60000 });
    const pg = await wv.page();
    pg.on('console', m => { if (m.type() === 'error') report.konsol.push('error: ' + m.text().slice(0, 200)); });
    pg.on('pageerror', e => report.hatalar.push(e.message));
    await pg.waitForSelector('#view', { state: 'attached', timeout: 30000 }); if (await pg.evaluate(() => localStorage.getItem('hf-lang') !== 'tr')) { await pg.evaluate(() => { localStorage.setItem('hf-lang', 'tr'); location.reload(); }); await new Promise(r => setTimeout(r, 1500)); await pg.waitForSelector('#view', { state: 'attached', timeout: 30000 }); } /* 2.0.20: emülatör İngilizce, test Türkçe akışı sınar */
    await wait(2000);
    return pg;
  };
  const tap = async (pg, sel) => { await pg.waitForSelector(sel, { state: 'attached', timeout: 20000 }); await pg.evaluate(s => document.querySelector(s).click(), sel); };
  const type = (pg, sel, v) => pg.evaluate(([s, v]) => { const e = document.querySelector(s); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, [sel, v]);
  const bekleyen = pg => pg.evaluate(async () => { try { const q = await Capacitor.Plugins.LocalNotifications.getPending(); return (q.notifications || []).map(x => +x.id).sort((a, b) => a - b); } catch (e) { return ['HATA ' + e.message]; } });
  const bildirimler = async () => { const t = await sh('dumpsys notification --noredact'); return [...t.matchAll(/android\.title=String \(([^)]*)\)/g)].map(m => m[1]); };
  const bildirimBekle = async (baslik, sn) => { for (let i = 0; i < sn / 5; i++) { const L = await bildirimler(); if (L.some(x => x.includes(baslik))) return { ok: true, sn: i * 5, L }; await wait(5000); } return { ok: false, L: await bildirimler() }; };
  const uzunKullanici = (bugun, o = {}) => {
    const since = gunEkle(bugun, -70), kg = [95.9, 94.6, 93.4, 92.4, 91.2, 90.6, 89.4, 88.6, 87.5, 86.9, 85.6, 84.8, 84.1, 83, 82.2, 81.5, 80.9, 80.1, 79.4, 78.9];
    const S = { profile: Object.assign({ onboarded: true, since, disclaimer: since, startWeight: 95.9, goalWeight: 76, heightCm: 176, proteinGoal: 150, waterGoal: 2500, stepGoal: 8000, usesShots: true, noCelebrate: true, trialEndSeen: since, rem: { on: false }, ilkHafta: since, erkenMig: since, intervalDays: 7, celebrated: [] }, o.profile || {}),
      weights: kg.map((k, i) => ({ id: 'w' + i, date: gunEkle(bugun, -70 + Math.round(i * 70 / 19)), kg: k, t: i })), shots: [...Array(10)].map((_, i) => ({ id: 's' + i, date: gunEkle(bugun, -69 + i * 7), time: '09:00', dose: '5', site: 'Karın sol' })),
      daily: {}, steps: {} };
    [80, 150, 120, 90, 160, 70, 130, 110].forEach((p, i) => { S.daily[gunEkle(bugun, -i)] = { p: o.tam ? 150 : p, w: o.tam ? 2500 : [1200, 2500, 2000, 1500, 2600, 900, 1800, 2200][i], log: [] }; });
    return S;
  };
  const veriKoy = async (pg, S) => { await pg.evaluate(S => { localStorage.setItem('doz-defteri', JSON.stringify(S)); localStorage.setItem('hf-cel', JSON.stringify(['erad', 'er7', 'erig', 'erih'])); }, S); await sh(`run-as ${PKG} rm -f files/hafif-veri.json`); await pg.reload(); await pg.waitForSelector('#view', { state: 'attached' }); await wait(3500); };

  try {
    await sh('settings put global hide_error_dialogs 1');
    await sh('settings put secure anr_show_background 0');
    not('saat dilimi: ' + (await sh('getprop persist.sys.timezone')).trim());

    // ---------- A) Black Friday kapanışı ----------
    try {
      await sh(`pm clear ${PKG}`); await sh(`pm grant ${PKG} android.permission.POST_NOTIFICATIONS`);
      await saatAyarla(2026, 11, 30, 12, 0);
      page = await launch();
      await veriKoy(page, uzunKullanici('2026-11-30'));
      const once = { bant: await page.evaluate(() => !!document.querySelector('.bfband')), bekleyen: await bekleyen(page) };
      await shot('bf-30kasim-bant');
      step('A0 · 30 Kas 12:00: bant görünüyor, 9951 (30 Kas 20:00) kurulu', once.bant && once.bekleyen.includes(9951), JSON.stringify(once));
      // 30 Kas 20:00 "Son gün" bildirimi gerçekten düşüyor mu (uygulama arka planda)
      await sh('input keyevent KEYCODE_HOME'); await wait(1000);
      await saatAyarla(2026, 11, 30, 19, 59, 20);
      const sg = await bildirimBekle('Son gün', 300);
      step('A1 · 30 Kas 20:00 "Son gün" bildirimi düştü', sg.ok, sg.ok ? `${sg.sn} sn içinde` : JSON.stringify(sg.L));
      await shot('bf-30kasim-2000-bildirim');
      // 1 Aralık 00:05: uygulama yeniden açılıyor
      await sh(`am force-stop ${PKG}`); await sh('cmd notification cancel_all ' + PKG + ' 2>/dev/null; service call notification 1 >/dev/null 2>&1; true');
      await saatAyarla(2026, 12, 1, 0, 5);
      page = await launch(); await wait(2500);
      const sonra = await page.evaluate(() => ({ bant: !!document.querySelector('.bfband'), bfMetin: /Black Friday/.test(document.body.innerText) }));
      const bk = await bekleyen(page);
      await shot('bf-1aralik-ozet');
      step('A2 · 1 Ara 00:05: Özet\'te bant ve "Black Friday" yazısı yok', !sonra.bant && !sonra.bfMetin, JSON.stringify(sonra));
      step('A3 · 1 Ara 00:05: 9950 (27 Kas) yok; 9951 yalnızca "çalmış" kaydı olarak kalabilir (eklenti çalmış bildirimi yeniden kurmaz)', !bk.includes(9950), JSON.stringify(bk));
      await page.evaluate(() => { const b = document.createElement('button'); b.setAttribute('data-plus', ''); document.body.appendChild(b); b.click(); b.remove(); }); await wait(1500);
      const pw = await page.evaluate(() => { const p = document.querySelector('#paywall'); return p ? { acik: true, etiket: !!p.querySelector('.bfetk'), cizili: !!p.querySelector('.bfold'), m299: p.innerText.includes('299,99'), m40: /%\s?40|40\s?%/.test(p.innerText), planlar: [...p.querySelectorAll('[data-pw]')].map(x => x.innerText.replace(/\s+/g, ' ').trim()) } : { acik: false }; });
      await shot('bf-1aralik-odeme');
      step('A4 · 1 Ara: ödeme ekranında %40 etiketi, üstü çizili fiyat ve 299,99 yok', pw.acik && !pw.etiket && !pw.cizili && !pw.m299 && !pw.m40, JSON.stringify(pw));
      not('Ödeme ekranındaki fiyatlar (emülatörde Play Store/hesap yok, mağazadan fiyat gelmez; gösterilen yedek fiyatlar): ' + JSON.stringify(pw.planlar || []));
      await page.evaluate(() => { const x = document.querySelector('#pwX'); if (x) x.click(); }); await wait(500);
    } catch (e) { step('A · Black Friday bölümü hata verdi', false, e.message); }

    // ---------- B) "Bugün" kartında çift başlık (ekran kaydı) ----------
    const kayit = (ad, sn) => cp.spawn('adb', ['shell', 'screenrecord', '--time-limit', String(sn), '--bit-rate', '6000000', `/sdcard/${ad}.mp4`]);
    const kayitAl = async (pr, ad) => { try { pr.kill('SIGINT'); } catch (_) {} await sh('pkill -INT screenrecord; true'); await wait(2500); try { cp.execSync(`adb pull /sdcard/${ad}.mp4 ${OUT}/${ad}.mp4`); } catch (e) { not('kayıt alınamadı: ' + e.message); } };
    const kartKontrol = async (ad) => {
      const d = await page.evaluate(() => { const c = document.querySelector('#bkart'); const r = c ? c.getBoundingClientRect() : null; const alt = r ? document.elementFromPoint(innerWidth / 2, Math.min(innerHeight - 1, r.bottom + 10)) : null;
        return { bkhd: document.querySelectorAll('.bkhd').length, bkart: document.querySelectorAll('#bkart,.bkart').length, baslik: (document.querySelector('.bkhd h2') || {}).textContent, alt: alt ? (alt.closest('.card,.hzle,section') || alt).className : null }; });
      await shot('cift-' + ad);
      try { await page.screenshot({ path: `${OUT}/k${String(n).padStart(2, '0')}-cift-${ad}-webview.png` }); } catch (_) {}
      return d;
    };
    const kartKonum = async () => { const r = await page.evaluate(() => { const c = document.querySelector('#bkart').getBoundingClientRect(); return { y: c.top + c.height * 0.35, x1: innerWidth * 0.2, x2: innerWidth * 0.8, dpr: devicePixelRatio, ih: innerHeight }; }); const ekran = (await sh('wm size')).match(/(\d+)x(\d+)/); const H = +ekran[2]; const ust = H - r.ih * r.dpr; return { y: Math.round(ust + r.y * r.dpr), x1: Math.round(r.x1 * r.dpr), x2: Math.round(r.x2 * r.dpr) }; };
    const senaryo = async (etiket) => {
      const sonuc = [];
      await page.evaluate(() => window.scrollTo(0, 0)); await wait(800);
      sonuc.push(['bugün', await kartKontrol(etiket + '-bugun')]);
      for (let i = 1; i <= 3; i++) { await tap(page, '[data-gun="-1"]'); await wait(1500); sonuc.push([`geri-${i}`, await kartKontrol(`${etiket}-geri${i}`)]); }
      const k = await kartKonum();
      await sh(`input swipe ${k.x2} ${k.y} ${k.x1} ${k.y} 250`); await wait(1500); sonuc.push(['kaydir-sola', await kartKontrol(etiket + '-kaydir-sola')]);
      await sh(`input swipe ${k.x1} ${k.y} ${k.x2} ${k.y} 250`); await wait(1500); sonuc.push(['kaydir-saga', await kartKontrol(etiket + '-kaydir-saga')]);
      await sh('input swipe 540 1700 540 900 400'); await wait(1200); sonuc.push(['sayfa-asagi', await kartKontrol(etiket + '-sayfa-asagi')]);
      await sh('input swipe 540 900 540 1700 400'); await wait(1200); sonuc.push(['sayfa-yukari', await kartKontrol(etiket + '-sayfa-yukari')]);
      const don = await page.$('.bkdon'); if (don) { await tap(page, '.bkdon'); await wait(1500); sonuc.push(['bugune-don', await kartKontrol(etiket + '-bugune-don')]); }
      return sonuc;
    };
    try {
      // B1: tek kart yuvası dolu (30 Kasım, Black Friday bandı)
      await sh(`am force-stop ${PKG}`); await saatAyarla(2026, 11, 30, 15, 0);
      page = await launch(); await veriKoy(page, uzunKullanici('2026-11-30'));
      let pr = kayit('cift-baslik-bf-dolu', 90); await wait(1500);
      const s1 = await senaryo('bfdolu');
      await kayitAl(pr, 'cift-baslik-bf-dolu');
      const yuva1 = await page.evaluate(() => { const s = document.querySelector('#bkart').nextElementSibling; return s ? s.className : null; });
      step('B1 · yuva dolu (' + yuva1 + '): her durumda tek "Bugün" kartı ve tek başlık', s1.every(([, d]) => d.bkhd === 1 && d.bkart === 1), JSON.stringify(s1));
      // B2: tek kart yuvası boş (1 Aralık, hedefler tamam, hatırlatıcılar açık)
      await sh(`am force-stop ${PKG}`); await saatAyarla(2026, 12, 1, 15, 0);
      page = await launch(); await veriKoy(page, uzunKullanici('2026-12-01', { tam: true, profile: { rem: { on: true }, remHide: 1 } }));
      pr = kayit('cift-baslik-yuva-bos', 90); await wait(1500);
      const s2 = await senaryo('yuvabos');
      await kayitAl(pr, 'cift-baslik-yuva-bos');
      const yuva2 = await page.evaluate(() => { const s = document.querySelector('#bkart').nextElementSibling; return s ? s.className : null; });
      step('B2 · yuva ' + (/hzle/.test(yuva2 || '') ? 'boş' : 'dolu: ' + yuva2) + ': her durumda tek "Bugün" kartı ve tek başlık', s2.every(([, d]) => d.bkhd === 1 && d.bkart === 1), JSON.stringify(s2));
    } catch (e) { step('B · çift başlık bölümü hata verdi', false, e.message); }

    // ---------- D) yedek: geçmiş güne eklenen kayıt dışa aktar → geri yükle ----------
    try {
      await page.evaluate(() => window.scrollTo(0, 0)); await wait(500);
      const dun = '2026-11-30';
      await tap(page, '[data-gun="-1"]'); await wait(1200);
      const once = await page.evaluate(d => JSON.parse(localStorage.getItem('doz-defteri')).daily[d], dun);
      await tap(page, '[data-bk="w"]'); await wait(900); await tap(page, '[data-wv="500"]'); await wait(300);
      await page.evaluate(() => document.querySelector('#fWa [type="submit"]').click()); await wait(1500);
      const sonra = await page.evaluate(d => JSON.parse(localStorage.getItem('doz-defteri')).daily[d], dun);
      const bugunW = await page.evaluate(() => JSON.parse(localStorage.getItem('doz-defteri')).daily['2026-12-01'].w);
      step('D1 · dün (30 Kas) seçiliyken +500 ml su o güne yazıldı, bugün değişmedi', sonra.w === once.w + 500 && bugunW === 2500, JSON.stringify({ once: once.w, sonra: sonra.w, bugunW }));
      await sh('rm -f /sdcard/Download/hafif-yedek-*');
      await tap(page, '#gearBtn'); await wait(900); await tap(page, '#exJson'); await wait(3500);
      const dosyaAd = (await sh('ls /sdcard/Download')).split(/\s+/).find(f => f.startsWith('hafif-yedek'));
      const icerik = dosyaAd ? await sh(`cat /sdcard/Download/${dosyaAd}`) : '';
      let j = null; try { j = JSON.parse(icerik); } catch (_) {}
      step('D2 · yedek dosyası İndirilenler\'de ve dünkü kaydı içeriyor', !!j && j.data.daily[dun].w === sonra.w && j.data.daily[dun].log.length === sonra.log.length, dosyaAd + ' · ' + (j ? JSON.stringify(j.data.daily[dun]) : icerik.slice(0, 100)));
      // telefonu sıfırla gibi: uygulama verisini sil, kurulum ekranından yedeği yükle
      await sh(`am force-stop ${PKG}`); await sh(`pm clear ${PKG}`); await sh(`pm grant ${PKG} android.permission.POST_NOTIFICATIONS`);
      page = await launch();
      const kur = await page.evaluate(() => !!document.querySelector('#onb'));
      await tap(page, '#obTos'); await wait(400);
      await page.setInputFiles('#obFile', { name: dosyaAd || 'yedek.json', mimeType: 'application/json', buffer: Buffer.from(icerik) }); await wait(3000);
      const geri = await page.evaluate(d => { const S = JSON.parse(localStorage.getItem('doz-defteri') || '{}'); return { onb: !!document.querySelector('#onb'), dun: (S.daily || {})[d], tarti: (S.weights || []).length, igne: (S.shots || []).length }; }, dun);
      await shot('yedek-geri-yuklendi');
      step('D3 · temiz kurulumda yedek geri yüklendi; dünkü su kaydı (log dahil) aynı', kur && !geri.onb && geri.dun && geri.dun.w === sonra.w && geri.dun.log.length === sonra.log.length && geri.tarti === 20 && geri.igne === 10, JSON.stringify(geri));
    } catch (e) { step('D · yedek bölümü hata verdi', false, e.message); }

    // ---------- C) gerçek bildirimler: yeni kurulum → hatırlatıcılar → 0., 1., 6. gün ----------
    try {
      await sh(`am force-stop ${PKG}`); await sh(`pm clear ${PKG}`); await sh(`pm grant ${PKG} android.permission.POST_NOTIFICATIONS`);
      await saatAyarla(2026, 12, 2, 10, 0);
      page = await launch();
      await tap(page, '#obTos'); await wait(300); await tap(page, '[data-ob="next"]'); await wait(500);
      await tap(page, '[data-ob-uses="1"]'); await tap(page, '[data-ob="next"]'); await wait(500);
      await tap(page, '[data-ob="next"]'); await wait(500);
      await type(page, '#obKg', '89'); await type(page, '#obGoal', '76'); await wait(300);
      await tap(page, '[data-ob="next"]'); await wait(600);
      const remAdim = await page.evaluate(() => (document.querySelector('#onb')?.textContent || '').includes('haber verelim'));
      if (remAdim) await tap(page, '[data-ob="remon"]');
      await wait(2500);
      await page.waitForSelector('[data-ob="finish"]', { timeout: 15000 }).catch(() => {});
      await tap(page, '[data-ob="finish"]'); await wait(9000);
      await page.evaluate(() => { const b = document.querySelector('#cOk'); if (b) b.click(); }); await wait(800);
      const L = await bekleyen(page);
      const S0 = await page.evaluate(() => JSON.parse(localStorage.getItem('doz-defteri')).profile);
      step('C0 · kurulum (2 Ara 10:00) + "Hatırlatıcıları aç": 8000, 8001, 8002, 8006, 8008, 8100, 8101 kurulu', remAdim && [8000, 8001, 8002, 8006, 8008, 8100, 8101].every(x => L.includes(x)), JSON.stringify({ remAdim, since: S0.since, rem: S0.rem && S0.rem.on, L }));
      await shot('bildirim-kurulum-sonu');
      await sh('input keyevent KEYCODE_HOME'); await wait(1000);
      const gunler = [
        ['C1 · 0. gün 20:00 su bildirimi düştü', [2026, 12, 2, 19, 59, 15], 'Bugün kaç bardak su içtin?', 'gun0-su'],
        ['C2 · 1. gün 08:00 tartı bildirimi düştü', [2026, 12, 3, 7, 59, 15], 'Günaydın, sabah tartısı', 'gun1-tarti'],
        ['C3 · 6. gün 19:00 "Plus denemen yarın bitiyor" bildirimi düştü', [2026, 12, 8, 18, 59, 15], 'Plus denemen yarın bitiyor', 'gun6-plus']];
      let son = null;
      for (const [ad, t, baslik, sad] of gunler) {
        await saatAyarla(...t);
        const r = await bildirimBekle(baslik, 300); son = r;
        step(ad, r.ok, r.ok ? `${r.sn} sn içinde · tüm bildirimler: ${JSON.stringify(r.L)}` : JSON.stringify(r.L));
        await sh('cmd statusbar expand-notifications'); await wait(1500); await shot('bildirim-' + sad);
        if (sad !== 'gun6-plus') { await sh('cmd statusbar collapse'); await wait(800); }
      }
      // 6. gün bildirimine gerçekten dokun: Android bildirimleri grupladıysa önce grubu aç, sonra tek bildirime dokun
      const dok = async () => { await sh('uiautomator dump /sdcard/ui.xml'); return sh('cat /sdcard/ui.xml'); };
      let ui = await dok();
      const ac = /resource-id="android:id\/expand_button"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/.exec(ui);
      if (ac) { await sh(`input tap ${(+ac[1] + +ac[3]) >> 1} ${(+ac[2] + +ac[4]) >> 1}`); await wait(1500); ui = await dok(); await shot('bildirim-grup-acildi'); }
      const tum = [...ui.matchAll(/text="Plus denemen yarın bitiyor"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/g)];
      const m = tum[tum.length - 1] || null;
      if (m) { await sh(`input tap ${(+m[1] + +m[3]) >> 1} ${(+m[2] + +m[4]) >> 1}`); await wait(4000); }
      const wv = await device.webView({ pkg: PKG }, { timeout: 30000 }); page = await wv.page(); await wait(1500);
      const pw = await page.evaluate(() => { const p = document.querySelector('#paywall'); return p ? p.innerText.replace(/\s+/g, ' ').slice(0, 160) : null; });
      await shot('bildirim-gun6-dokununca');
      const ust = await page.evaluate(() => { const h = document.querySelector('.hdr small, header small, #hdrDate, .top small'); return (h ? h.textContent : document.body.innerText.slice(0, 120)).replace(/\s+/g, ' '); });
      step('C5 · 6 gün arka planda kaldıktan sonra açılınca ekran yeni günü (8 Aralık) gösteriyor', /8 Aralık/.test(ust) && !/2 Aralık/.test(ust), ust);
      step('C4 · 6. gün bildirimine dokununca ödeme ekranı "yarın bitiyor" metniyle açıldı', !!m && !!pw && pw.includes('yarın bitiyor'), JSON.stringify({ bulundu: !!m, pw }));
    } catch (e) { step('C · bildirim bölümü hata verdi', false, e.message); }
  } catch (e) { report.hatalar.push('genel: ' + e.message); }
  finally {
    try { await sh('settings put global auto_time 1'); } catch (_) {}
    report.sonuc = report.adimlar.length && report.adimlar.every(x => x.sonuc) && !report.hatalar.length ? 'BAŞARILI' : 'SORUN VAR';
    yaz(); console.log(report.sonuc); process.exit(0);
  }
})();
