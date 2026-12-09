// İngilizce mağaza görselleri (Light). Türkçe tasarımlar (tanitim-2.js, kapak K) metin değiştirilerek kullanılır.
// Play: 1080×1920 → magaza/en/play · App Store 6,9": 1320×2868 → magaza/en/ios
// Widget ızgarası yerine uygulamanın İngilizce "Today" kartı (en-bugun.png; ingilizce-cikti'den kırpıldı).
// Çalıştırma: node magaza/kaynak/aso/tanitim-en.js [playwright modül yolu]
const { chromium } = require(process.argv[2] || 'playwright');
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../..');
const T = require('./tanitim-2.js'), { Kk } = require('./kapak-alternatifleri-2.js');
const R = [
  // ortak
  ['Hafif</div>', 'Light</div>'], ['Hafif</b>', 'Light</b>'],
  // 01
  ['Hafif seninle<br><em>neler yapar?</em>', 'What can Light<br><em>do for you?</em>'],
  ['<small>Tartı</small><b>Tartın yerinde sayınca nedenini anlatır.</b>', '<small>Scale</small><b>Explains why when the scale stalls.</b>'],
  ['<small>Ne yesem?</small><b>Akşam ne yiyeceğini Türk mutfağından önerir.</b>', '<small>Meal ideas</small><b>Suggests dinner based on the protein you still need.</b>'],
  ['<small>İğne</small><b>İğne gününü ve doz artışını unutturmaz.</b>', '<small>Shots</small><b>Keeps your shot day and dose steps in mind.</b>'],
  ['<small>Her gün</small><b>Suyunu, adımını, takviyeni tek yerde takip eder.</b>', '<small>Every day</small><b>Tracks water, steps and supplements in one place.</b>'],
  ['<small>İlerleme</small><b>Kaslarını ve ilerlemeni egzersiz ve fotoğrafla izlersin.</b>', '<small>Progress</small><b>Follow your progress with workouts and photos.</b>'],
  ['<small>Doktor</small><b>Doktoruna tek bir rapor götürürsün.</b>', '<small>Doctor</small><b>One report to bring to your doctor.</b>'],
  ['<span>Hesap yok</span><span>Reklam yok</span><span>Veri telefonunda</span>', '<span>No account</span><span>No ads</span><span>Data on your phone</span>'],
  // 02
  ['Akşam ne yesem?<br><em>Hafif söylesin.</em>', 'What\'s for dinner?<br><em>Ask Light.</em>'],
  ['Kalan proteinine ve iştahına göre, Türk mutfağından.', 'Based on the protein you still need and your appetite.'],
  ['<b>Tavuk şiş ve bulgur</b><small>Akşam için</small>', '<b>Chicken skewers and rice</b><small>For dinner</small>'],
  ['<span class="tag">Öneri</span>', '<span class="tag">Pick</span>'],
  ['<b>Mercimek çorbası ve yoğurt</b><small>İştahın azsa hafif bir seçenek</small>', '<b>Lentil soup and Greek yogurt</b><small>A light option if you\'re not hungry</small>'],
  ['<b>Menemen ve beyaz peynir</b><small>Kahvaltı için</small>', '<b>Eggs and cottage cheese</b><small>For breakfast</small>'],
  ['Dokun, proteinin tek seferde eklensin.', 'Tap once to log the protein.'],
  // 03
  ['İğne günü ve<br><em>doz artışı, hep aklında.</em>', 'Shot day and<br><em>dose steps, on track.</em>'],
  ['Sıradaki iğnen, önerilen bölge ve doktorunun planı.', 'Your next shot, a suggested site and your doctor\'s plan.'],
  ['<small>Sıradaki iğne</small><b>Pazar sabahı</b><span>Önerilen bölge: karın, sol</span>', '<small>Next shot</small><b>Sunday morning</b><span>Suggested site: abdomen, left</span>'],
  ['Doz planım 🗓️', 'My dose plan 🗓️'],
  ['<b>1. basamak</b><small>Tamamlandı</small>', '<b>Step 1</b><small>Done</small>'],
  ['<b>2. basamak</b><small>Tamamlandı</small>', '<b>Step 2</b><small>Done</small>'],
  ['<b>3. basamak</b><small>Şu an · 2. hafta</small>', '<b>Step 3</b><small>Now · week 2</small>'],
  ['<b>4. basamak</b><small>Sıradaki</small>', '<b>Step 4</b><small>Next</small>'],
  ['<b>Gelecek hafta doz artıyor</b><span>Yeni kalemini bu hafta al.</span>', '<b>Your dose steps up next week</b><span>Pick up your new pen this week.</span>'],
  // 04
  ['Seni tanıyan<br><em>bir koç.</em>', 'A coach that<br><em>knows you.</em>'],
  ['Kayıtlarına bakar, doğru anda tek bir öneri verir.', 'Looks at your logs and gives one tip at the right time.'],
  ['Tartı üç gündür yerinde ama belin incelmiş. Yağ kaybı sürüyor. 💪<small>Duraklama · bugün</small>', 'The scale hasn\'t moved for three days, but your waist is smaller. Keep going. 💪<small>Plateau · today</small>'],
  ['Bulantı yine başladı…', 'Feeling queasy again…'],
  ['Senin döngünde en çok iğneden sonraki 2. gün oluyor, yarın hafifler. Bugün küçük ve sık ye. 🍵<small>Son iğnelerine göre</small>', 'In your cycle it peaks on day 2 after the shot and eases tomorrow. Eat small and often today. 🍵<small>Based on your recent shots</small>'],
  ['Bu hafta proteinde bir gün daha yeter. 🥚', 'One more protein day this week is enough. 🥚'],
  ['Hepsi telefonunda hesaplanır. Koç teşhis koymaz, doktorunun yerine geçmez.', 'Everything is calculated on your phone. The coach doesn\'t diagnose and doesn\'t replace your doctor.'],
  // 05
  ['Yolun nereye<br><em>gidiyor, gör.</em>', 'See where<br><em>you\'re headed.</em>'],
  ['Kilo eğrin, hızın ve bu hızla hedefe varacağın zaman.', 'Your weight curve, your pace and when you\'ll reach your goal.'],
  ['>Başlangıç<', '>Start<'], ['>Hedef<', '>Goal<'],
  ['Bu hızla hedefe <b>Mart</b>', 'At this pace: <b>March</b>'],
  ['<small>Her pazartesi</small><h3>Haftan, tek bakışta</h3>', '<small>Every Monday</small><h3>Your week at a glance</h3>'],
  ['>Su<', '>Water<'], ['>Adım<', '>Steps<'],
  ['Bu haftanın tek hedefi: proteinde bir gün daha.', 'This week\'s one goal: one more protein day.'],
  // 06
  ['Küçük alışkanlıklar,<br><em>tek dokunuş.</em>', 'Small habits,<br><em>one tap.</em>'],
  ['Su, adım, takviye ve Ne yesem?; ana ekrandan tek dokunuş.', 'Water, steps, supplements and meal ideas, one tap each.'],
  ['<b>Su</b><span>Bardağını seç, tek dokunuşla ekle</span>', '<b>Water</b><span>Pick your glass, add it with one tap</span>'],
  ['<b>Adım</b><span>Health Connect\'ten kendiliğinden</span>', '<b>Steps</b><span>Automatically from Health Connect</span>'],
  ['<b>Adım</b><span>Apple Sağlık\'tan kendiliğinden</span>', '<b>Steps</b><span>Automatically from Apple Health</span>'],
  ['<b>Takviye</b><span>Sabah, akşam, gece programın</span>', '<b>Supplements</b><span>Your morning, evening and night plan</span>'],
  ['Bardağını seç, tek dokunuşla ekle', 'Pick your glass, add it with one tap'],
  ['Health Connect\'ten kendiliğinden', 'Automatically from Health Connect'],
  ['Ana ekran widget\'ları', 'Today, at a glance'],
  // 07
  ['Tartının göremediğini<br><em>sen gör.</em>', 'See what the<br><em>scale can\'t.</em>'],
  ['Haftalık fotoğraf, kas koruma ve vücut ölçüleri.', 'Weekly photos, muscle care and body measurements.'],
  ['<b>1. hafta</b>', '<b>Week 1</b>'], ['<b>8. hafta</b>', '<b>Week 8</b>'],
  ['Fotoğraflar galeride görünmez, telefondan çıkmaz', 'Photos stay out of your gallery and on your phone'],
  ['<h3>Kas koruma 🏋️</h3><p>Haftada birkaç gün direnç egzersizi, tek dokunuşla.</p>', '<h3>Muscle care 🏋️</h3><p>Strength training a few days a week, logged with one tap.</p>'],
  ['<span>Sal</span>', '<span>Tue</span>'], ['<span>Per</span>', '<span>Thu</span>'], ['<span>Cmt</span>', '<span>Sat</span>'], ['<span>Paz</span>', '<span>Sun</span>'],
  // 08
  ['Doktoruna hazır git.<br><em>Verilerin sende kalsın.</em>', 'Ready for your doctor.<br><em>Your data stays yours.</em>'],
  ['Kilo, doz, yan etki ve ölçülerin tek bir PDF raporda.', 'Weight, doses, side effects and measurements in one PDF report.'],
  ['📄 PDF rapor', '📄 PDF report'],
  ['<b>Hesap yok</b><small>Kayıt olmadan başla</small>', '<b>No account</b><small>Start without signing up</small>'],
  ['<b>Reklam yok</b><small>Takip de yok</small>', '<b>No ads</b><small>No tracking either</small>'],
  ['<b>İnternetsiz</b><small>Her şey telefonunda</small>', '<b>Works offline</b><small>Everything on your phone</small>'],
  ['<b>Yedekle, taşı</b><small>Yeni telefona geçer</small>', '<b>Back up, move</b><small>Comes with you to a new phone</small>'],
];
const BUGUN = `file://${ROOT}/magaza/kaynak/aso/en-bugun.png`;
function cevir(h) {
  for (const [a, b] of R) h = h.split(a).join(b);
  h = h.replace(/<div class="home">[\s\S]*?<\/div><\/div>/, `<div class="home"><img src="${BUGUN}" alt=""></div></div>`)
       .replace('</style>', '.home{display:flex!important;align-items:center;justify-content:center;padding:40px!important}.home img{width:100%!important;height:auto!important;border-radius:40px;filter:drop-shadow(0 18px 24px rgba(11,40,36,.35))}</style>');
  const kalan = h.replace(/<style>[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').match(/[^\s]*[çğışöüÇĞİŞÖÜ][^\s]*/g);
  if (kalan) console.log('Türkçe kalan:', [...new Set(kalan)].join(' | '));
  return h;
}
const PLAY = [['01-what-light-does', Kk], ['02-meal-ideas', T.s02], ['03-shots-doses', T.s03], ['04-coach', T.s04], ['05-weight-path', T.s05], ['06-every-day', T.s06], ['07-progress', T.s07], ['08-report-privacy', T.s08]].map(([a, h]) => [a, cevir(h)]);
// iPhone: ios-tanitim-2.js ile aynı yerleşim (1080'de tasarla, zoom ile 1320×2868)
const H = 2348, ek = (html, css) => html.replace('</style>', `html{zoom:${1320 / 1080}}.s{height:${H}px}${css}</style>`);
const IOSCSS = ['.top{margin-top:160px}.tl{margin-top:150px}', '.band{height:1060px}.t{top:180px}.plate{top:800px}.rows{top:1520px;gap:26px}', '.t{top:180px}.next{top:780px}.plan{top:1160px}.warn{top:1960px}',
  '.t{top:180px}.chat{top:820px;gap:80px}', '.t{top:180px}.cv{top:800px}.lbl{top:1250px!important}.eta{top:1250px}.wk{top:1480px}', '.band{height:900px}.t{top:180px}.tri{top:720px}.wh{top:1290px}.home{top:1350px!important;height:auto!important}',
  '.t{top:180px}.pol{top:800px}.p2{top:840px}.lock{top:1440px}.ex{top:1620px}', '.band{height:1160px}.t{top:180px}.doc{top:720px}.tag{top:760px}.tr{top:1680px}'];
const IOS = PLAY.map(([a, h], i) => [a, ek(i === 5 ? h.split('Automatically from Health Connect').join('Automatically from Apple Health') : h, IOSCSS[i])]);
if (require.main === module) (async () => {
  const b = await chromium.launch();
  for (const [dir, L, w, hh] of [['play', PLAY, 1080, 1920], ['ios', IOS, 1320, 2868]]) {
    const OUT = path.join(ROOT, 'magaza/en', dir); fs.mkdirSync(OUT, { recursive: true });
    const p = await b.newPage({ viewport: { width: w, height: hh } });
    for (const [ad, html] of L) { const f = path.join(OUT, `_${ad}.html`); fs.writeFileSync(f, html);
      await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
      await p.screenshot({ path: path.join(OUT, ad + '.png') }); fs.unlinkSync(f); }
    await p.close();
  }
  await b.close(); console.log('tamam');
})();
