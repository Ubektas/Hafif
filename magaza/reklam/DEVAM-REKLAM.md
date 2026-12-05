# Hafif reklam çalışması: devir notu (güncel: 29 Kasım 2026)

Bu dosya yeni oturumun başlangıç noktası. Ayrıntılı geçmiş: `google-ads.md` (günlük tablo, olaylar), `baglantilar.md` (kanal bağlantıları, Google iOS testi), `saatlik/` (Google Ads saatlik CSV'leri), `analiz.js` (saatlik özet betiği; `--saat=N` ile her günün N:59'a kadarki toplamı). Dal: `claude/sweet-hamilton-qn0ov7`. Uygulama kodu ve iOS derlemeleri başka oturumda (`surum-2.0`, `claude/gifted-keller-p80qcv`, DEVAM.md).

## Çalışma şekli (kullanıcı tercihleri)
- Kullanıcı Türkçe yazar, mobilden ekran görüntüsü atar; saatini yazar. Kısa, net, tablolu yorum ister.
- Google Ads'te **tıklama/gösterim/maliyet neredeyse anlık**; **yüklemeler tıklama saatine geriye dönük eklenir** (günün kesin rakamı ertesi gün oturur, gün içi rakam biraz düşük görünür). "2–3 saat gecikme" deme.
- Karşılaştırma: **dün** ve **geçen haftanın aynı günü** ile, aynı saate kadar. Kaynak: `saatlik/` CSV (17–23 Kas) + `gun-ici.md` (kullanıcının gün içi ekranları; her yeni ekranı buraya ekle).
- Kesin günlük rakamları ertesi gün `google-ads.md`'ye işle, commit + push.
- Uygulamada analitik/SDK yok; "veri toplama yok" ilkesi. Sağlık reklam kuralları: Google onaylıyor ("iğne" başlıkları onaylı), Meta'da ilaç adı/önce-sonra yok.

## Android – Google Ads "Hafif - Yükleme - TR" (ana kanal)
- Uygulama kampanyası, Türkiye/Türkçe, **günlük ₺400 (1 Ara'dan; önce ₺300)**, teklif **Yükleme hacmi + Hedef EBM (tCPI) ₺10** (19 Kas'tan beri). "Uygun (Sınırlı)": kişiselleştirilmiş reklamlarda sağlık kısıtı (kalıcı, normal).
- Kesin günler:

| Gün | Harcama | Yükleme | Yükleme başı |
|---|---|---|---|
| 17 Kas Sal | ₺199,82 | 16 | ₺12,49 |
| 18 Kas Çar | ₺202,25 | 36 | ₺5,62 |
| 19 Kas Per | ₺307,29 | 29 | ₺10,60 |
| 20 Kas Cum | ₺315,75 | 45 | ₺7,02 |
| 21 Kas Cmt | ₺326,28 | 50 | ₺6,53 |
| 22 Kas Paz | ₺344,29 | 50 | ₺6,89 |
| 23 Kas Pzt | ₺333,60 | 50 | ₺6,67 |
| 24 Kas Sal | ₺365,70 | 62 | ₺5,90 |
| 25 Kas Çar | ₺336,80 | 67 | ₺5,03 |
| 26 Kas Per | ₺339,47 | 70 | ₺4,85 |
| 27 Kas Cum (Black Friday) | ₺334,45 (gün kapanışı) | **75** | **₺4,46** |
| 28 Kas Cmt | ₺322,93 | **86** | **₺3,76** |
| 29 Kas Paz | ₺314,20 | **84** | **₺3,74** |
| 30 Kas Pzt (Cyber Monday) | ₺293,45 | 56 | ₺5,24 |
| **1 Ara Sal (₺400 bütçe)** | ₺394,15 | **95** | **₺4,15** |
| 2 Ara Çar | ₺392,67 | 89 | ₺4,41 |
| 3 Ara Per | ₺377,20 | 70 | ₺5,39 |

Toplam 17 Kas–3 Ara: ₺5.500,30 / 1.030 yükleme / ₺5,34. 8.000 TL promosyonuna ~₺2.500 kaldı (~10 Ara). **Ders (4 Ara):** gün içi rakamlar (özellikle öğlene kadar) yüklemeler geriye dönük eklendiği için kötü görünüyor; karar yalnızca kesin günlük rakamla. Tıklama→yükleme %30'dan ~%18'e düştü ama tıklama hacmi arttı, TBM düştü; asıl ölçü yükleme başı (₺4,4–5,4, normal). Anonim sayımı geri alma kararı verilmedi; ~7 Ara Play mağaza dönüşümüne bakılacak.

- 17:00'ye kadar karşılaştırma (saatlik rapor): 17 Kas ₺188/14, 20 Kas ₺178/23, 21 Kas ₺170/24, 22 Kas ₺181/27, 23 Kas ₺170/23, **24 Kas ₺157/24**.
- Saat dilimi (17–23 Kas): gece ₺8,7 · sabah 06–11 ₺9,6 (en pahalı; 07–08 ₺16–27) · öğleden sonra ₺7,2 · **akşam 17–23 ₺5,9, yüklemelerin %42'si**. tCPI ile harcama akşama kaydı.
- Play Console "Kullanıcı sayısını artırın" hunisi (son 28 gün, 27 Kas): Play cihaz gösterimi **8.310** (25 Kas'a kadar), cihaz edinme **508** (25 Kas'a kadar), ilk açılış **78** (21 Kas'a kadar; aynı dönemde ~260 edinme → ~%30, örneklemli/gecikmeli olabilir ama düşük), aylık etkin cihaz **86** (21 Kas), 7 gün elde tutma 1 (7 Kas, anlamsız). İzlenecek: ilk açılış/edinme oranı; düşükse onboarding ve ilk açılış bildirimi.
- **Play Console 5 Ara TPG:** edinme 3 Ara 76 (tepe ~112, 1 Ara); kayıp 3 Ara 32 (%42, yükseliyor); **etkin cihaz 3 Ara 691**; toplam yükleme 1,14 B; DAU/MAU 28 Kas 55/283; **mağaza ziyaretçi 1 Ara 811 (30 Kas ~400), mağaza edinme 104, dönüşüm %12,8** → dönüşüm düşüşü 1 Ara bütçe artışıyla başladı (Veri güvenliği değişikliği 2 Ara), sayı olarak edinme arttı. Gelir yalnız arkadaş siparişleri. TPG listesi düzenlendi (Etkin cihazlar, Mağaza girişi edinme, Günlük ortalama puan eklendi).
- **Play Console 29 Kas 10:56 TPG:** edinme 27 Kas **93** (Google Ads 75 → ~18 reklam dışı: organik/Instagram/BF; 28 gün ort. 23,2); kayıp 27 Kas **32** (%34, sabit); toplam yükleme 27 Kas **642**; DAU 23 Kas **23**, MAU 23 Kas **127** (DAU/MAU %18); mağaza ziyaretçi/dönüşüm hâlâ 25 Kas (311 / %20,9); gelir yok.
- **Play Console 28 Kas 20:47 TPG:** edinme 26 Kas **71** (Google Ads 70 ile uyumlu; 28 gün ort. 20,2); kayıp 26 Kas **24** (edinmenin %34'ü, ~%45'ten düştü; net ~+47/gün); toplam yükleme 26 Kas **547**; DAU 22 Kas **17**, MAU 22 Kas **111** (DAU/MAU %15; örneklemli/gecikmeli); mağaza girişi ziyaretçisi 25 Kas **311**, dönüşüm 25 Kas **%20,9** (28 gün ort. %23,9; 23 Kas %16,4'ten toparlandı, ad değişikliği etkisi olabilir); gelir: veri yok (abone hâlâ 0).
- Play Console 26 Kas akşamı TPG: edinme 24 Kas **66**; kayıp 24 Kas 31; toplam yükleme 24 Kas 407; MAU 19 Kas 65; DAU 19 Kas 16; **mağaza girişi ziyaretçisi 23 Kas 330, dönüşüm %16,4** (28 gün ort. %22,7; 18–23 Kas ~%12–27, düşük taraf); kilitlenme ve gelir: veri yok. Öneri: Black Friday sonrası Play mağaza girişi denemesi (A/B: ekran görüntüleri / kısa açıklama).
- Play Console 26 Kas sabahı TPG: edinme 23 Kas **57**; kullanıcı kaybı (kaldırma) 24 Kas **31** (22 Kas ~39 tepe, 23 Kas ~18); toplam yükleme 23 Kas **346**; etkin cihaz 21 Kas **152**; aylık etkin kullanıcı 18 Kas 50 (gecikmeli). Günlük kayıp edinmenin ~%40–50'si → net ~+30/gün.
- Play Console: 22 Kas'a kadar **314 cihaz edinme**; 20 Kas'ta 58 edinme (43 ücretli/doğrudan, 13 ilişkilendirilmemiş, 2 Play keşfetme). İlk açılış/etkin cihaz metrikleri örneklem ve 1–2 hafta gecikmeli.
- **Kullanıcının bütçe planı (30 Kas):** Google faturası 1 Ara'da (~₺300) ya da ₺5.000 eşiğinde kesiliyor. 1 Ara faturası artırılmayacak; maaş 5 Ara. 8.000 TL'ye ulaşana kadar harcama promosyon kredisiyle geri döneceği için Aralık'ta deneme yapılabilir. **Karar: 1 Ara'da Google iOS Uygulama kampanyası (yükleme) testi, ₺300/gün, 2–3 gün sonra değerlendir**; kurulumda Firebase/SDK şartı çıkarsa dur. Android ₺300'de kalıyor (₺360 artışı ertelendi). Tahmin: toplam ₺600/gün ile 8.000 TL ~6–7 Ara'da dolar; ₺5.000 eşik çekimi ~8–10 Ara (maaştan sonra).
- **1 Ara: Android günlük bütçe ₺300 → ₺400** (tCPI ₺10 aynı). Koruma: 3 gün üst üste yükleme başı >₺7 ise ₺300'e dön. Play yıllık fiyatı 499,99'a geri alma talimatı verildi (teyit bekleniyor).
- **1 Ara 00:17: Google iOS Uygulama kampanyası denemesi DURDURULDU (kurulmadı).** Kurulumda "Bu uygulamayla ilişkili indirme dönüşümü işlemi yok"; Uygulamadaki dönüşümler → Ayarla seçenekleri yalnızca Google Analytics (Firebase, pasif), Google Play (yalnız Android), Üçüncü taraf uygulama analizi (MMP SDK). **iOS için SDK'sız yükleme ölçümü yok** → test yapılmadı; iPhone kanalı Apple Ads. Kullanıcıya önerilen: iOS için ayrılan ₺300'ün bir kısmı Android'e (₺300 → ₺400).
- **⚠️ Reklamveren doğrulaması (30 Kas bildirimi): 26 Ara 2026'ya kadar tamamlanmalı**, yoksa reklamlar duraklatılabilir/sınırlanabilir. Google Ads → Faturalandırma/Ayarlar → Reklamveren doğrulaması (kimlik belgesi; birkaç gün sürebilir).
- 30 Kas öneri: "Bütçe sınırlı, haftada +551 dönüşüm, +₺4,21, +₺6.960/hafta" (optimizasyon puanı %83,5). Uygulanmadı: abone verisi yokken bütçeyi 4 katına çıkarmak riskli; plan ₺360 → ₺430 → ₺500 kademeli.
- Ödeme: otomatik, eşik ₺500 (Google yükseltti). Kart Mastercard ••7634 (internet/yurt dışı açık kalmalı).
- **Promosyon:** 15 Ocak 2027'ye kadar 8.000 TL + KDV harcanırsa 8.000 TL kredi (₺300/gün ile Aralık ortası dolar; ₺135/gün altına inme).
- Kural: tek yavaş sabaha göre ayar değiştirme. Akşam 21:00'de ≤35 yükleme ve >₺10 birkaç gün sürerse tCPI ₺11–12.

## iPhone (zayıf taraf)
- App Store günlük indirme: 18 Kas ~15, 19 Kas ~15 (eş dost), 20 Kas 2, 21 Kas 8, 22 Kas 7, 23 Kas 2, 24 Kas 6, 25 Kas 7. 18–24 Kas toplam **55** (Trends). Güncelleme: 24 Kas ~33, 25 Kas 3 (2.0.13 dağıtımı). Gelir hâlâ yalnızca 19 Kas arkadaş satışı ($10 / net $5,56).
- **App Store Units 16–29 Kas (30 Kas 17:13): 78** (77 ücretsiz + 1 uygulama içi = 19 Kas arkadaş). Günlük ~: 18 Kas 15, 19 Kas 15, 20: 2, 21: 8, 22: 7, 23: 2, 24: 6, 25: 7, 26: 5, 27: 5, 28: 2, 29: 4. **Ad değişikliği ve Instagram (27 Kas+) sonrası artış yok**; Apple Ads ~3–4/gün → iPhone indirmelerinin çoğu Apple Ads, organik ~1–2/gün. Yeni iOS satın alma yok.
- **Google iOS Talep Yaratma: DURDURULDU** (22 Kas). ~₺460, ~1.170 tıklama, App Store'a ~1.000 sayfa ziyareti (App Referrer) ama ~%1 indirme. Kitle ilgisiz (Gmail/Discover/YouTube). Kampanya silinmedi.
- **Apple Ads Advanced "Hafif - Arama - TR" / grup "Kilo ve iğne":** Running, Search Results, Search Match açık, 100 $ promosyon kredisiyle (Basic ile ortak hesap kredisi, tek kredi). Son 7 gün: 17,45 $, ~12 yükleme, **CPA 1,45 $ (~₺66)**. En iyi kelimeler: **kilo takibi** (1,50 $; 13 dokunma/6 yükleme), **kilo verme** (1,50 $; 7/4), adımsayar (177 gösterim/3/2). Önerilen ama yapıldığı teyit edilmemiş: adımsayar 1,50→0,80 $, tartı 1,10→0,60 $; zayıflama 0 dokunma (ad değişikliği sonrası bak). Negatif: kilo alma. **Basic:** Max CPI 1,16 $, aylık 100 $ (0 harcama; duraklatılması önerildi). ⚠️ Aylık bütçe 1 Ara'da yenilenir, kredi bitince karttan öder → **30 Kas'ta devam/duraklat kararı**.
  - **25 Kas gece anahtar kelime tablosu** (tarih aralığı belirtilmedi): kilo verme 2,00 $ teklif, 88 gösterim/10 dokunma/6 yükleme, 5,15 $, CPA 0,86 $ · kilo takibi 2,00 $, 104/14/6, 9,20 $, CPA 1,53 $ · adımsayar 2,00 $, 223/6/2, 5,55 $, CPA 2,78 $ (TTR %2,7, en zayıf; 0,80 $'a indirilmesi önerildi) · aralıklı oruç 1,00 $, 27/2/1, 1,36 $ · zayıflama 0,60 $, 116/5/1, 2,32 $ · su içme hatırlatıcı 0,60 $, 14/2/1, 0,89 $. protein 0,60 $, 44/2/1, 0,72 $ · diyet 1,60 $, 7/1/1, 0,52 $ · Takviye 1,10 $, 1/0/0 · kalori hesaplama 0,01 $ (fiilen kapalı), 30/3/0, 1,77 $. **Toplam ~27,5 $, 45 dokunma, 19 yükleme, CPA ~1,45 $.** **Toplam harcama 25 Kas: 32 $ → kalan kredi ~68 $** (~4,5 $/gün; 1 Ara'da ~45 $ kalır, kredi ~15 Ara civarı biter). 30 Kas kararı aciliyetini kaybetti: kredi bitmeden karttan çekim yok; asıl karar kredi ~10 $'a inince. **26 Kas 19:28: reklam grubu "Kilo ve iğne" durumu "Ad group ended"** (bitiş tarihi geçmiş; kampanya "No running ad groups"). Kullanıcı 26 Kas akşamı düzeltti (yeni bitiş tarihi önerisi 14 Ara 2026; kredi bitmeden otomatik dursun, karttan çekim olmasın). Teklifler önceki nottan farklı (kilo verme, kilo takibi ve adımsayar 2,00 $'a çıkmış).
- **Apple Ads faturası S514771114 (27 Kas):** 20–27 Kas, "Hafif - Arama - TR", 80 dokunma (CPT), **45,56 $ harcama, tamamı krediden; karttan 0 $**. Ort. ~0,57 $/dokunma, ~5,7 $/gün (önceki tahmin 4,5 $/gün'den yüksek). 20 Kas öncesi harcama ayrı faturada olabilir → kalan kredi en fazla ~54 $ → **kredi ~5–7 Ara'da biter, 14 Ara bitiş tarihinden önce** → kampanyaya toplam bütçe (lifetime) ~100 $ koy ya da reklam grubu bitişini ~4 Ara'ya çek; yoksa karttan çekim başlar.
- Yorumlar: App Store'daki 2 değerlendirmeyi kullanıcı arkadaşlarına yazdırmış. Kendi cümleleri/gerçek kullanım değilse silinmeleri ya da yeniden yazılmaları önerildi (Apple 5.6.3). Doğru yol: uygulamaya SKStoreReviewController / Play In-App Review eklemek (diğer oturuma prompt verilecek).
- Geliştirici adı 24 Kas'ta **Ugur Bektas** olarak düzeldi (önce "ugut BEKTAS").

## Mağaza (ASO)
- **4 Ara 17:18: Play "1 B+ indirme" (1.000+), 4,3★ · 10 yorum.** Sayfa normal, yükle butonu var. Yıldız düşmüyor → 2–4 Ara tıklama→yükleme düşüşü (%13–17) için yıldız tek başına sebep değil; bakılacak: Veri güvenliği bölümü (2.0.19), Google Ads durum yazısı, son 7 gün.
- **2 Ara: Play telefon puanı 4,2** (5 puan: 4×5★ [2'si yazılı, arkadaş] + 1×1★ yorumsuz). Tablet ayrı: 4★ + 3★ (Tab S10 Lite, Tab S9 FE), yorumsuz. Tıklama→yükleme: 28 Kas %30, 29 Kas %29, 30 Kas %19, 1 Ara %26, 2 Ara 16:30 %15 → **görünen yıldızın düşmesiyle mağaza dönüşümü düşüyor olabilir** (hipotez; Play mağaza dönüşümü 2–3 gün gecikmeli). 2.0.20 adayları: tablet görünümü, tablette değerlendirme penceresi kapalı, "3. gün" tetikleyicisini kaldır, Ayarlar'da "Geri bildirim gönder".
- **30 Kas 17:43: Play'de yıldız çıktı: 4,6★ · 5 yorum** · 500+ indirme (2.0.17 erken değerlendirme penceresinden sonra). Düşük puan hipotezi elendi; 30 Kas tıklama→yükleme düşüşü Cyber Monday/pazartesi kaynaklı sayılıyor.
- **28 Kas 19:36: Play sayfasında "500+ indirme"** göründü (sonraki eşik 1.000+). Puan/yıldız henüz görünmüyor (yeterli değerlendirme yok → uygulama içi değerlendirme isteği önemli). Öne çıkan görselde "Fragman" düğmesi "kilo" kelimesinin üstüne biniyor → ~1 Ara görsel yenilenirken metni sola/üste al, ortayı boş bırak.
- Ad iki mağazada **"Hafif: GLP-1 ve Kilo Takibi"** (Play 22 Kas, App Store 2.0.13 derleme 21 ile 23–24 Kas yayında). App Store alt başlık "İğne günü, doz, protein ve su"; anahtar kelimeler `zayıflama,diyet,adım,enjeksiyon,ölçü,vücut,koç,tartı,takviye,yan etki,hatırlatıcı,glp1`. Metinler: `magaza/aciklama.md`, `magaza/app-store.md`.
- Etki ölçümü (1–2 hafta): Play Console "Google Play keşfetme" (önce ~2/gün), App Store Connect Sources "App Store Search" (önce 3–10/gün), Apple Ads TTR (önce %2,8).
- Apple öne çıkarma adaylığı gönderildi (yayın tarihi 1 Ocak 2027, Türkiye). Fikir: Ocak için "30 günlük protein ve su" In-App Event.
- YouTube/Play tanıtım videosu kapağı değişti (`magaza/video/hafif-youtube-kapak-1280x720.png`).
- **30 Kas: Play Ödeme profili "Vergi bilgilerinizi güncelleyin"** (ilk gerçek satıştan sonra): Türkiye vergi bilgileri (Vergi durumu Bireysel, KDV No isteğe bağlı) + İrlanda vergi bilgileri (stopaj). Doldurulmazsa ödeme sonraki döngüye geçmez. Öneri: mali müşavire GVK 20/B (mobil uygulama geliştiriciliği istisnası, ayrı banka hesabı, %15 stopaj) sorulsun.
- Play "Satıcı statünüzü beyan edin" (DSA) uyarısı duruyor → **Tacirim**, apphafif@gmail.com; yapılmadıysa yapılmalı.
- App Store Small Business Program başvurusu yapıldı (22 Kas); onay bekleniyor (%30→%15).
- App Store Connect "Age Ratings: Location Sharing and Dating" soruları: Hayır/Hayır (15 Oca 2027'ye kadar).

## Instagram (@hafifapp)
- Öne çıkarma: "Hafif seninle neler yapar?" Reels, hedef internet sitesi ziyareti (iki mağazaya giden ortak bağlantı), bütçe ₺760, ~26 Kas biter. 22 Kas akşamı 941 gösterim/20 ziyaret/₺132; 23 Kas 19:54 2.579/54/₺262,66 (son 24 saatte ziyaret başı ~₺3,8). İndirme ölçülemiyor (ortak bağlantı etiketsiz) → App Store "Web Referrer", Play "üçüncü taraf/ilişkilendirilmemiş" artışından tahmin.
- **Yeni öne çıkarma (28 Kas'ta görüldü):** "Her tartıda ilerlemeni gör" görseli (kilo takibi ekranı, −6,8 kg), hedef internet sitesi ziyareti, Advantage+ (Instagram+Facebook), **₺918 / 6 gün** (~₺153/gün), ~3 Ara biter. 28 Kas 21:15: ₺71,21, 547 görüntüleme, 97 3-sn oynatma, 14 bağlantı tıklaması, **11 ziyaret, ₺6,47/ziyaret** (önceki Reels ~₺3,8; Meta ölçümü değişti: artık yalnızca sayfası yüklenen tıklama), 15 profil ziyareti, 0 takip. Ziyaret→indirme ~%10–20 varsayımıyla ~₺30–65/indirme (Google Android ₺3,6–4,5). Karar ~30 Kas: ziyaret başı >₺5 sürer ve App Store Web Referrer artmazsa durdur, kalan parayı Google'a.
- Reklam güvenli videolar: `magaza/video/hafif-reklam-2-1080x1920.mp4` (26 sn, yeni tasarım, kapak `hafif-reklam-2-kapak.png`), `hafif-reklam-1080x1920.mp4` (32 sn, 2.0 ekranları). Kaynak: `magaza/kaynak/video/sahne-reklam*.html`, `video.js --dikey --sahne=… --ad=…`.

## Abonelik (en kritik veri)
- **30 Kas 11:38: Play'de ilk gerçek (Test olmayan) sipariş** GPA.3328-8581-3170-06825, Hafif Plus **aylık 99,99 ₺**, kullanıcının arkadaşı (canlı ödeme akışı testi). Siparişler'e 1 dakikadan kısa sürede yansıdı → **canlı Play ödeme akışı çalışıyor**; ödemede sorun yok, Plus ve widget hemen açıldı; BF yıllık 299,99 ₺ canlıda görünüyor. Gerçek abone sayılmaz. Karar: iade + abonelik iptali (Play Console → Siparişler) ya da arkadaşın kendisinin iptali.
- **1 Ara 09:24: ikinci arkadaş siparişi** GPA.3323-0757-3018-33734, aylık 99,99 ₺ — gerçek abone değil. Play'de arkadaş siparişleri: 30 Kas 11:38 ve 1 Ara 09:24 (ikisi aylık). Siparişler Play Console'dan silinemez; gelir raporlarında görünür → abone sayarken bu iki sipariş hariç.
- **30 Kas iOS: arkadaş satın alması** (In-App 1, Sales $1,97, Proceeds $1,09 → Apple payı ~%30 görünüyor; Small Business Program (%15) henüz onaylanmamış olabilir, kontrol et). Units 5, Updates 46 (2.0.18 dağıtımı). **iOS canlı satın alma akışı çalışıyor.** Arkadaş siparişleri toplam: Play 30 Kas + 1 Ara, iOS 19 Kas + 30 Kas → hepsi hariç.
- Yabancı ücretli abone **henüz 0** (19 Kas App Store satışı kullanıcının arkadaşı).
- 7 gün ücretsiz Plus uygulama içinde (mağaza denemesi değil) → mağazalar denemeyi saymaz.
- İlk reklam kullanıcılarının denemesi **24 Kas'tan** itibaren bitiyor. Takip: Play Console → Siparişler ("Test:" yazmayanlar), App Store Connect → Subscriptions/Paid Plans.
- Bu oran (hedef %3+) şunları belirleyecek: bütçe artışı, Apple Ads'e kendi parayla devam, SDK kararı.

## Oturum "Hafif Reklam 2" (24–27 Kas) özeti
- Android 24/25/26 Kas üç gün üst üste rekor: 62 / 67 / 70 yükleme, YBM ₺5,90 / ₺5,03 / ₺4,85 (17–26 Kas toplam ₺3.071,25 / 475 / ₺6,47). Gün içi seyir: sabah kısık ve pahalı, 15–17 durgun, 17–23 günün ~%45'i. Tek sabaha/öğleden sonraya bakıp ayar değiştirme.
- 27 Kas Black Friday: sabah TO %1,6, TBM ₺3,1, 10:30'da 5 yükleme/₺15; akşam toparladı (20:20'de 52/₺5,07; 23:00'te 72/₺4,50; kapanış 75/₺4,46, 8.090 gösterim, TO %2,56, TBM ₺1,62 → 4. rekor gün üst üste; 17–27 Kas toplam ₺3.405,70 / 550 / ₺6,19). tCPI ₺10 koruyucu çalıştı. BF'de bütçe artırma reddedildi; plan: 1–2 Ara ₺300→₺360, sonra ₺430 → ₺500 (YBM <₺6 ve en az 1 gerçek abone şartıyla).
- Google "15 başlık" e-postası: şimdi dokunma; ~1 Ara yeni öğeler (başlık adayları sohbette: "GLP-1 iğne günün hep aklında", "Doz, kilo ve protein tek yerde", "Haftalık iğneni unutma", "Bulantını ve iştahını kaydet", "Doktoruna PDF rapor götür", "Kası koru: protein ve su", "Hesap yok, veri telefonunda", "Kilo eğrini haftalık gör", "Kalem stoğun bitmeden haber"; ilaç markası yok) + yeni görseller/video.
- Black Friday: Plus yıllık %40 (499,99 → 299,99 ₺), 27–30 Kas; uygulama içi bant + 27 ve 30 Kas 20:00 yerel bildirim. Prompt: `black-friday-prompt.md` (uygulama oturumuna verildi; Android önce). Güncellemenin ve mağaza fiyatının yayında olduğu **teyit edilmedi**. 1 Ara fiyatı geri al (BF alanları eski fiyatta kalsın). Play "Tanıtım içeriği" önerildi, yapıldığı bilinmiyor.
- **Abonelik 0 — bulgu:** uygulamada deneme sonu ödeme ekranı yalnızca kullanıcı 8. günden sonra uygulamayı kendisi açarsa ve tek sefer çıkıyor (`trialEndCheck`, www/index.html); deneme sonu bildirimi yok. Öneri (uygulama oturumuna iş): 6. gün "Plus yarın bitiyor" + 8. gün bildirimi → ödeme ekranı. Ayrıca test hesabı olmayan gerçek Google hesabıyla bir satın alma yapıp iade ederek Play ödeme akışını canlıda doğrula.
- Play mağaza girişi dönüşümü %16,4 (düşük) → ~1 Ara Play mağaza girişi denemesi (önce ekran görüntüleri, sonra kısa açıklama). Play hunisi: ilk açılış/edinme ~%30 (örneklemli olabilir), kaldırma ~%45 → ~4 Ara tekrar bak.
- App Store yeni "Header and Search Results" özelliği → BF sonrası değerlendir.
- Apple Ads: reklam grubu bitiş tarihi geçmişti (26 Kas düzeltildi; öneri bitiş 14 Ara). adımsayar 2,00 → 0,80 $ önerisi yapıldı mı teyit edilmedi. Kredinin son kullanma tarihi e-postadan kontrol edilecek.

## Bekleyen kararlar / sıradaki işler
1. Her gün: Android kesin rakam → `google-ads.md`.
2. 24–30 Kas: ilk abonelikler (iki platform).
3. ~26 Kas: Instagram öne çıkarma sonucu; Web Referrer / ilişkilendirilmemiş artışı.
4. 25–30 Kas: yeni adın etkisi (Search, Play keşfetme, Apple Ads TTR).
5. **30 Kas:** Apple Ads devam/duraklat (1 Ara bütçe yenilenmesi öncesi). Basic duraklat.
6. Play Console ↔ Google Ads: Plus aboneliklerini dönüşüm olarak saymak (SDK'sız, ilk abonelikler gelince).
7. iPhone büyümesi için seçenekler: Instagram mikro içerik üreticisi testi (ct + UTM bağlantılı), Apple Ads Custom Product Page (GLP-1/iğne odaklı), SDK kararı (~5 Ara, abone oranına göre; önce SKAdNetwork yolu, olmazsa yalnızca kurulum+abonelik ölçen sınırlı Meta SDK).
8. **4 Ara: Google ARAMA kampanyası "Hafif - Arama - TR" yayınlandı (incelemede).** Bütçe ₺300/gün (kullanıcı kararı), Tıklamalar + maks TBM ₺4, yalnızca Arama Ağı, Türkiye, AI Max/metin özelleştirme/URL genişletme kapalı. A grubu "GLP-1 / iğne takibi" (arayüzde "Reklam grubu 1"; 14 kelime) + B grubu "Kilo ve protein takibi" (15 kelime), ikisi de "Uygun". Kampanya negatifleri (25) eklendi, Bilgisayar −100%, maks TBM ₺4 doğrulandı. Öğeler: 4 site bağlantısı (&s=igne/kilo/protein/rapor), 7–8 açıklama metni, snippet "Olanaklar" (6), **Uygulamalar öğesi iOS+Android** (kullanıcı: ölçüm ikinci planda, indirme öncelikli). Nihai URL `…/hafif-gizlilik/indir/?k=google-arama`. Google etiketi (gtag) EKLENMEDİ. Yapılacak: Bilgisayar −100%, maks TBM/dil kontrolü, kampanya + B grubu negatifleri, B grubu "Kilo ve protein takibi", C grubu "İlaç adları" duraklatılmış. Ölçüm: App Store Connect Units artışı (önce ~4–6/gün) + Campaigns google-arama; 7. gün (~11 Ara) karar, eşik ~₺50/iPhone kurulumu. Rehber: `google-arama-kurulum.md`.
8. **İlk anonim sayım raporu (2–4 Ara, Android 2.0.19, 4 Ara kısmi):**
   - Kurulum: başladı 95 → bitti 70 (%74).
   - Hatırlatıcı adımı: açtı 42 / şimdi değil 24 / reddetti 4 (%60 açtı).
   - 1. gün dönüş ~%21 (2 Ara kohortu 28→6; 3 Ara 41→9+).
   - **igne=evet: 0** (yeni kurulumların tamamı "iğne kullanmıyorum"; kayıt türlerinde iğne 0) → Google kitlesi GLP-1 değil, genel kilo (**doğrulandı**: tests/sayac.js 79/79, Evet → igne=evet gidiyor; hata değil).
   - Kaynak: google_ads 65, organik 7, instagram 0 (Instagram 9 tıklama).
   - **Değerlendirme penceresi 67 kez kurulum gününde (g=0), hepsi tetik=rozet** ("İlk adım" rozeti ilk tartıda) → çok erken.
   - Ödeme ekranı 1 kez (trialEnd), satın alma 0.
   - Bildirime dokunma: ilk_hafta_1 4.
   - iOS çok az (kurulum başladı 9).
   - **5 Ara: Play Veri güvenliği formu güncellendi ve incelemeye gönderildi:** "Kullanıcılar veri silme isteyebilir: Evet" (gizlilik politikası adresi). Onaylanınca mağazadaki "Veriler silinemiyor" satırı kalkacak. Gizlilik politikasına silme talebi cümlesi eklenmesi tek paket güncellemeyle yapılabilir.
   - **Rapor 3 (5 Ara sabahı):** 4 Ara Android kurulum başladı 35 → bitti 26; hatırlatıcı açtı 15/25. 1. gün dönüş %21–24 ama **2. gün ~%4–7** (2 Ara kohortu 28 → g2 1) → asıl kopuş 2. gün. İğne=evet hâlâ 0. iOS'ta 9. ve 12. gündeki iki kullanıcı gün seçiciyle geçmişe kayıt giriyor (bağlı kullanıcılar). Ödeme ekranı 2 (kilit 1, trialEnd 1), satın alma 0.
   - **Kullanıcı kararı (4 Ara): sürekli güncelleme yok.** Değişiklikler tek pakette toplanacak; ilk satın alma verisi (6./8. gün, 8–10 Ara) görüldükten sonra ~11–12 Ara. Bu arada güncellemesiz işler: Google Ads'e "GLP-1 / İğne" reklam grubu, Play mağaza girişi denemesi (kısa açıklama + ekran görüntüleri), App Store tanıtım metni.
   - 2.0.20 adayları: değerlendirme penceresi g≥3 ve erken rozetler hariç; iğnesiz kullanıcıya göre ödeme ekranı/Plus anlatımı; igne alanı doğrulama; tablet; geri bildirim.
8. **2.0.19 İNCELEMEDE (2 Ara): Android kod 38, iOS derleme 26.** İçerik:
   - Anonim sayım (varsayılan açık, Ayarlar → Gizlilik'ten kapatılabilir, eski kullanıcıya tek seferlik bilgi kartı)
   - Ayarlar'da "Bizi Instagram'da takip et" (@hafifapp)
   - Dürtme bildirimlerinde günde en fazla 2 (Plus > tartı > Haftan hazır)
   - Android kurulum kaynağı (instagram/google_ads/organik/diğer)
   - Sunucu `hafif-sayac.ub-ugurbektas.workers.dev`: yalnızca günlük sayaçlar, IP/log yok, 13 ay saklama. `/git/instagram` yönlendirme bağlantısı
   - Gizlilik politikası, App Store etiketi (Usage Data – Product Interaction, not linked) ve Play Veri güvenliği güncellendi; mağaza açıklamalarından "veri toplama yok" kaldırıldı
   - Sürüm notu: "Hata düzeltmeleri ve iyileştirmeler"
   - Yapılacak: Instagram bio bağlantısını `/git/instagram` yap; iOS yönlendirmesi doğrulandı (`pt=129732609&ct=instagram`; Campaigns raporu yalnızca indirip açan ve "Share with App Developers" izni veren kullanıcıları, 1–2 gün gecikmeli gösterir; kullanıcının kendi tıklaması raporda `tiklama,ios,…,kaynak=instagram` olarak göründü); ilk haftalık pano ~9–10 Ara (rapor kullanıcının anahtarıyla, CSV'yi kullanıcı iletecek; <5 sayılar "<5").
8. **Anonim kullanım sayımı (1 Ara):** `anonim-sayim-prompt.md` → uygulama oturumuna (2.0.19). Kendi Cloudflare Worker + D1 sunucusu, yalnızca olay sayıları (sağlık değeri ve kimlik yok), Ayarlar'dan kapatılabilir. App Store etiketi "Data Not Linked to You: Product Interaction/Analytics", Play "Uygulama etkileşimleri". Google iOS reklamını ÇÖZMEZ (o Firebase/MMP ister; ayrı karar, şimdilik hayır). **Ek (2 Ara): kaynak ölçümü** — Worker `/git/<kaynak>` yönlendirme + tıklama sayacı (iOS → App Store `ct=`, Android → Play `utm_source=`), Android'de Play Install Referrer ile `kurulum_bitti.kaynak` (instagram/google_ads/organik). Instagram reklam bağlantısı bundan sonra bu adres.
8. **2.0.18 YAYINDA (30 Kas akşamı, iki mağaza; iOS ölçüm başlangıcı = 30 Kas):** Android kod 37 Play'e %100 · iOS derleme 25 (2.0.16 incelemeden çekildi; iPhone 2.0.13 → 2.0.18, Aşama 1+2 tamamı). İçerik: Geri al düzeltmesi, gün değişiminde Özet yenilenmesi, akşam kurulumunda 0. gün bildirimi = max(20:00, kurulum+2 sa), 21:30 sınırı. Testler: duzeltme-218 11/11, ilk-gun 51/51, asama2 72/72, BF 48/48, emülatör 56/56 + kontrol 15/15, yayın 6/6, iOS simülatör geçti. Ölçüm başlangıcı Android 29 Kas 09:35 (değişmedi); iOS = 2.0.18 onay günü. Açık: Android çift başlık izi (yalnız emülatörde; kullanıcı gerçek telefonda bakacak). Sonraki sürüm fikri: ilk hafta günde en fazla 2 bildirim (6. gün Plus + Haftan hazır + Tartı günü çakışabiliyor). Kullanıcı kontrolleri: ertesi sabah Özet yeni gün mü; ‹ okuyla iz; 1 Ara ödeme ekranı 499,99.
8. **YAYINDA (29 Kas): Android 2.0.17 (kod 36), 29 Kas 09:35, %100** = Aşama 1 + Aşama 2 birlikte (2.0.15 hiç gönderilmedi; etkiler ayrı ölçülemez). iOS 2.0.16 (derleme 24) Apple incelemesinde (App Store'da 2.0.13). Rapor ve görseller: `claude/gifted-keller-p80qcv` dalı `magaza/reklam/asama-2-sonuc/` (RAPOR.md, hepsi-android.png, hepsi-ios.png …). **Ölçüm başlangıcı Android: 29 Kas 09:35**; iOS: Apple onay günü. BF yalnızca Android (bant 30 Kas 23:59'a kadar, 30 Kas 20:00 bildirim); iOS'ta kapalı. **1 Ara: Play yıllık fiyatı 499,99 ₺'ye elle geri al.** Mağaza ekran görüntüleri ve reklam görselleri eski Özet'i gösteriyor → yeni Özet ile yenile (Play mağaza girişi denemesi ~1 Ara).
8. **Yükleme planı (29 Kas):** kullanıcı **29 Kas sabahı** ("yarın sabah 10 civarı") yükleyecek. 2.0.16 (Aşama 1+2) testleri geçmiş ve ekran görüntüleri onaylanmışsa 2.0.16, değilse 2.0.15. Ölçüm başlangıcı = yayına girdiği gün (bildirim ve yeni Özet etkisi birlikte ölçülecek).
8. **Aşama 1 kodu bitti (28–29 Kas): 2.0.15** · Android kod 34 (GitHub Release v2.0.15, aab hazır; **Play'e yükleme kullanıcıda**) · iOS derleme 23 (App Store Connect'te, **incelemeye gönderilmedi**). Kod `surum-2.0`, not: `claude/gifted-keller-p80qcv` DEVAM.md "28 Kasım · 2.0.15". İçerik: onboarding izin adımı, ilk hafta bildirimleri 8000–8008 (P.since), "kaldığın yerden" 8100/8101, askReview erken tetikleyiciler (60 gün, 365 günde 3), Ayarlar "Hafif'i değerlendir ⭐" (App Store id 6830226671, paket com.ugurbektas.hafif); BF bildirimleri 9950/9951. Testler: ilk-gun 38/38, BF 45/45, emülatör 53/53, yayın 6/6, iOS simülatör geçti. Ölçüm başlangıcı = Play'de yayına girdiği gün; 2 hafta önce/sonra karşılaştır (ilk açılış/edinme ~%30, DAU/MAU %15, kaldırma %34, abone 0).
8. **İlk gün / geri dönüş (Aşama 1):** `ilk-gun-prompt.md` (28 Kas) uygulama oturumuna verilecek: onboarding'de hatırlatıcı izni, ilk hafta bildirim dizisi (6. ve 8. gün deneme sonu dahil), 3 gün yoksa bildirimi, değerlendirme penceresini erkene alma. Aşama 2: `asama-2-prompt.md` (29 Kas; yeni Özet ekranı + ilk gün görünümü, ilk hafta görev kartı, onboarding sadeleştirme, erken rozetler, widget önerisi; 2.0.15 yayından ≥7 gün sonra yayın). Ölçüm: Play ilk açılış/edinme, DAU/MAU, elde tutma.
8. Uygulama içi değerlendirme isteği (SKStoreReviewController / Play In-App Review) → diğer oturuma iş.
9. Nisan 2027'den önce iOS derlemeleri Xcode 27 / iOS 27 SDK ile yapılmalı (Apple ITMS-90725 uyarısı).
