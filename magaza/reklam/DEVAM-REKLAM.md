# Hafif reklam çalışması: devir notu (güncel: 5 Aralık 2026, öğlen)

Bu dosya yeni oturumun başlangıç noktası.

- **Dal:** `claude/sweet-hamilton-qn0ov7`. Uygulama kodu ve iOS derlemeleri başka oturumda: `surum-2.0` ve `claude/gifted-keller-p80qcv` (DEVAM.md).
- **Ayrıntı dosyaları:**
  - `google-ads.md`: günlük kesin tablo, olaylar
  - `gun-ici.md`: kullanıcının gün içi ekranları
  - `saatlik/` + `analiz.js`: 17–23 Kas saatlik CSV
  - `google-arama-kurulum.md`: arama kampanyası metinleri
  - Prompt dosyaları: `ilk-gun-prompt.md`, `asama-2-prompt.md`, `anonim-sayim-prompt.md`, `black-friday-prompt.md`
  - `baglantilar.md`
- Eski ayrıntılar (24 Kas–4 Ara arası notlar) git geçmişinde: `git log -p -- magaza/reklam/DEVAM-REKLAM.md`.

## Çalışma şekli (kullanıcı tercihleri)
- **Üslup:** Kullanıcı Türkçe yazar, mobilden ekran görüntüsü atar ve saatini yazar. Kısa, net, tablolu yorum ister; adım adım, kopyalanabilir metin (satır satır) ve bağlantı ister.
- **Google Ads yükleme sayımı:** Tıklama, gösterim ve maliyet anlık. **Yüklemeler tıklama saatine geriye dönük eklenir;** öğlene kadarki rakamlar hep kötü görünür.
  - **Karar yalnızca kesin günlük rakamla** ("Dün" ekranı).
  - Tek kötü sabaha/güne göre ayar önerme. 4 Ara'da bunu yaptım; kullanıcı "bir günle karar veriyorsun" diye haklı olarak itiraz etti.
- **Karşılaştırma:** **Dün** ve **geçen haftanın aynı günü**, aynı saate kadar. Her gün içi ekranı `gun-ici.md`'ye ekle; kesin günü `google-ads.md`'ye işle; commit + push.
- **Sürekli güncelleme yok** (kullanıcı kararı, 4 Ara). Uygulama değişiklikleri tek pakette toplanır.
- **Gizlilik:** Kendi anonim sayacımız var (aşağıda). Tek tek kullanıcıyı tanımaya çalışma; panoda <5 sayılar "<5" gösterilir. Kullanıcı arkadaşını bulmak istedi (5 Ara); uyarıp arkadaşa doğrudan sormasını önerdim.
- **"Yeni kullanıcı" sayısı = mağaza (ASC Trends Units / Play yeni edinme), sayaç değil** (kullanıcı uyarısı, 9 Ara). Sayaçtaki `kurulum_bitti` yeniden kurulum, ikinci cihaz vb. de sayar; ona "kurulum" de, "yeni kişi" deme.
- **Uygulama oturumundan gelen raporları** istenirse bağımsız kontrol ediyorum: geçici worktree, Playwright, testler. **Yayın/push/deploy yok.**

## Durum özeti (5 Ara)
| Konu | Durum |
|---|---|
| Yayındaki sürüm | **2.0.19**, iki mağazada (Android kod 38, iOS derleme 26) |
| Android Google Ads | ₺400/gün, tCPI ₺10, 2 reklam grubu (Genel + GLP-1/İğne) |
| Google arama kampanyası (yeni) | ₺300/gün, 4 Ara akşamı yayında, "Uygun (Öğreniyor)" |
| Toplam Google bütçesi | **₺700/gün** |
| Play | 1.000+ indirme, **4,3★**, etkin cihaz **691** (3 Ara) |
| Gerçek abone | **0**. 4 arkadaş siparişi hariç: Play 30 Kas, 1 Ara · iOS 19 Kas, 30 Kas |
| En büyük sorun | **2. gün kopuşu** (1. gün ~%22 dönüyor, 2. gün ~%5) ve kaldırma oranının %42'ye çıkması |

## Android – Google Ads "Hafif - Yükleme - TR" (ana kanal)
- **Kampanya:** Uygulama kampanyası, Türkiye/Türkçe. **₺400/gün (1 Ara'dan; önce ₺300)**, Yükleme hacmi + **tCPI ₺10**. "Uygun (Sınırlı)" sağlık kısıtı kalıcı ve normal. "Bütçeyle sınırlı" uyarısı veriyor.
- **Reklam grupları** (5 Ara'dan):
  - **"Genel"** (eski Ad group 1): `her-sey-*`, `ne-yesem-*` görselleri.
  - **"GLP-1 / İğne"** (4 Ara eklendi): iğne başlıkları; görseller `magaza/reklam/igne-*.png` ve Instagram iğne görselleri.
  - Bütçe ortak. 5 Ara 12:15'te GLP-1/İğne harcamanın ~%20'sini almıştı (15 tıklama, TBM ₺1,47, 0 yükleme).
  - **Karar ~14 Ara:** yükleme başı ve sayaçta `igne=evet` görünüyor mu.
- **Kesin günler:**

| Gün | Harcama | Yükleme | Yükleme başı |
|---|---|---|---|
| 17 Kas Sal | ₺199,82 | 16 | ₺12,49 |
| 18–23 Kas | ₺202–344 | 29–50 | ₺5,6–10,6 |
| 24 Kas Sal | ₺365,70 | 62 | ₺5,90 |
| 25 Kas Çar | ₺336,80 | 67 | ₺5,03 |
| 26 Kas Per | ₺339,47 | 70 | ₺4,85 |
| 27 Kas Cum (BF) | ₺334,45 | 75 | ₺4,46 |
| 28 Kas Cmt | ₺322,93 | 86 | ₺3,76 |
| 29 Kas Paz | ₺314,20 | 84 | ₺3,74 |
| 30 Kas Pzt (Cyber Monday) | ₺293,45 | 56 | ₺5,24 |
| **1 Ara Sal (₺400)** | ₺394,15 | **95** | ₺4,15 |
| 2 Ara Çar | ₺392,67 | 89 | ₺4,41 |
| 3 Ara Per | ₺377,20 | 70 | ₺5,39 |
| 4 Ara Cum | ~₺462,50 | 50 | **₺9,25** |
| 5 Ara Cmt | ~₺422,10 | 35 | **₺12,06** (Genel ₺10,44 / GLP-1 ₺19,88) |
| 6 Ara Paz | ~₺409,90 | 42 | **₺9,76** (Genel ₺9,19 / GLP-1 ₺12,18) → **3 gün >₺7: 7 Ara'dan ₺300** (kullanıcı 7 Ara ~12:00 yaptı ✅) |

- **Toplamlar:**
  - 17 Kas–3 Ara: ₺5.500,30 / **1.030** yükleme / ₺5,34.
  - 1 Ara'dan beri tıklama → yükleme oranı ~%18–20 (önce ~%30). Bütçe artışı daha geniş kitle getiriyor; yükleme başı yine ₺4–5,5.
- **Kurallar:**
  - 3 gün üst üste yükleme başı >₺7 → ₺300'e dön.
  - Akşam 21:00'de ≤35 yükleme ve >₺10 birkaç gün sürerse tCPI ₺11–12.
  - Kaldırma oranı %45'in üstünde kalıcı olursa ₺350'ye inmeyi konuş.
  - Google'ın "bütçeyi 4 katına çıkar" önerisi uygulanmadı (abone 0).
- **Para:**
  - **Promosyon:** 8.000 TL harcanırsa 8.000 TL kredi (son tarih 15 Oca 2027). ~₺2.500 kalmıştı (3 Ara); ₺700/gün ile ~8 Ara'da dolar.
  - **Fatura:** ₺5.000 eşiğinde ya da ayın 1'inde. Kart Mastercard ••7634. Maaş 5 Ara.
- **⚠️ Reklamveren doğrulaması: 26 Ara 2026'ya kadar** (Google Ads → Faturalandırma → Reklamveren doğrulaması). **Yapıldığı teyit edilmedi.**
- **Gün içi seyir:** Sabah kısık ve pahalı, akşam 17–23 günün ~%40–45'i.

## Google ARAMA kampanyası "Hafif - Arama - TR" (4 Ara)
- **Ayarlar:**
  - ₺300/gün; Tıklamalar + **maks TBM ₺4**.
  - Yalnızca Google Arama Ağı (iş ortakları ve Görüntülü Reklam Ağı kapalı), Türkiye ("Varlık"), Türkçe.
  - **AI Max / metin özelleştirme / URL genişletme kapalı.** Bilgisayar −100%.
  - Google etiketi (gtag) **eklenmedi**.
- **Reklam grupları:**
  - **"Reklam grubu 1"** = GLP-1 / iğne takibi (14 kelime). Adını `GLP-1 / iğne takibi` yapması önerildi, yapıldığı teyit edilmedi.
  - **"Kilo ve protein takibi"** (15 kelime).
  - İkisi de "Uygun". Metinler: `google-arama-kurulum.md`.
- **Negatifler:**
  - Kampanya negatifleri (25) eklendi.
  - **B grubu negatifleri** (`iğne, glp, glp-1, enjeksiyon, doz`) eklenmesi istendi, **teyit edilmedi.**
  - C grubu "İlaç adları" (ozempic/mounjaro vb.) **eklenmedi**; reklamveren doğrulamasından sonra, duraklatılmış olarak.
- **Öğeler:** 4 site bağlantısı (`&s=igne/kilo/protein/rapor`), ~7–8 açıklama metni, ek açıklamalı snippet "Olanaklar" (6), **Uygulamalar öğesi iOS + Android.** Kullanıcı kararı: ölçüm ikinci planda, indirme öncelikli.
- **İniş sayfası:** `https://ubektas.github.io/hafif-gizlilik/indir/?k=google-arama`. Kaynak `magaza/indir/index.html`, 41d2f14 yayında.
  - Yönlendirme yok; iPhone'da App Store, Android'de Play düğmesi üstte.
  - App Store bağlantısı `pt=129732609&ct=…`.
  - Bağımsız kontrol: 2f4c733 + 41d2f14 geçti.
- **Ölçüm:**
  - **iPhone:** App Store Connect Units artışı (önce ~4–6/gün) + Campaigns `google-arama`.
  - **Android:** `google-arama` kaynağı ancak bir sonraki sürümde ayrı sayılır (2.0.19'da `diger`).
- **Takvim:**
  - 6 Ara: ilk arama terimleri raporu → negatif ekle.
  - **~11 Ara:** devam/kapat. Eşik: iPhone kurulumu başı ~₺50.
- **Google iOS uygulama kampanyası yapılamıyor:** SDK'sız yükleme dönüşümü yok; seçenekler Firebase, Google Play (yalnız Android) ya da MMP. Kurulmadı. Eski "Hafif - iOS - Talep Yaratma - TR" (19–22 Kas, ~₺460 / ~1.170 tık / birkaç indirme → duraklatıldı). **6 Ara ~18:00 kullanıcı yeniden açtı**; 1–2 saatte ₺157,58 / 265 tık, sayaçta yeni iOS kurulumu 0 → yeniden duraklatma önerildi. **Kullanıcı kararı (6 Ara gece): 7 Ara da açık kalacak.** **7 Ara akşamı durduruldu.** Değerlendirme 8 Ara sabahı: App Store Connect `google-ios` indirmeleri (6–7 Ara) + sayaçta iOS kurulum başladı; eşik iPhone indirme başı ~₺50 (arama ile aynı), altında kalmazsa duraklat.

## Anonim kullanım sayımı (2.0.19 ile, 2 Ara'dan)
- **Kurgu:**
  - Sunucu `hafif-sayac.ub-ugurbektas.workers.dev` (Cloudflare Worker + D1, ücretsiz plan).
  - Yalnızca günlük sayaçlar; sağlık değeri, kimlik, IP ve log yok; 13 ay saklama.
  - Ayarlar → Gizlilik'ten kapatılabilir.
- **Rapor:** Kullanıcı rapor JSON'unu kendi anahtarıyla alıp iletiyor (rapor_1…4).
- **Kaynak etiketi:** Android'de `kurulum_bitti.kaynak` (google_ads / organik / instagram / diger). `/git/<kaynak>` yönlendirme ve tıklama sayacı; Instagram bio'su `/git/instagram`.
- **Bulgular (2–5 Ara):**
  - **Kurulum:** başlayanların ~%74'ü bitiriyor. Hatırlatıcı adımında ~%60 açıyor.
  - **Dönüş:** 1. gün ~%21–24, **2. gün ~%4–7 (asıl kopuş).**
  - **6 Ara'ya kadar** Google'dan gelen yeni kullanıcıların hiçbiri iğne kullanmıyordu; **6 Ara'da ilk 2 Android igne=evet (google_ads)** geldi. Önceki not: (`igne=evet` 0; test 79/79 ile doğrulandı, hata değil). Kitle genel kilo verenler.
  - **5 Ara:** İlk `igne=evet` geldi (iOS) ve bir yan etki kaydı; arama kampanyasının ilk günü.
  - **Değerlendirme penceresi:** ~70 kez kurulum gününde açılıyor ("İlk adım" rozetinden). Çok erken.
  - **Ödeme ekranı ve satın alma:** 3 günde 2 kez açıldı, satın alma 0.
  - **En çok kullanılan:** su, protein, öğün kaydı; kilo kaydı az.
  - **Bağlı kullanıcılar:** iOS'ta 9. ve 12. gündeki kullanıcılar gün seçiciyle geçmiş günleri dolduruyor.
- **Rapor 5 (5 Ara, gün içi; 5 Ara yarım):**

| Android | 2 Ara | 3 Ara | 4 Ara | 5 Ara (yarım) |
|---|---|---|---|---|
| Kurulum başladı → bitti | 33 → 19 | 45 → 37 | 33 → 25 | 20 → 10 |
| Kaynak (Google / organik) | 19 / 0 | 32 / 5 | 22 / 3 | 8 / 2 |
| Hatırlatıcı açtı | 14/19 | 20/37 | 15/25 | 7/11 |
| Değerlendirme penceresi (g0) | 19 | 35 | 23 | 10 |

  - **Dönüş (g0 açılış → ertesi günler):** 2 Ara 28 → g1 6 (%21) → g2 1 (%4) → g3 0 (yarım). 3 Ara 41 → g1 10 (%24) → g2 3 (%7, yarım). 4 Ara 29 → g1 3 (yarım). Kopuş tablosu değişmedi: 1. gün ~%20–24, 2. gün ~%5.
  - **Değerlendirme penceresi kurulum bitirenlerin ~%90–100'üne kurulum gününde açılıyor** (3 Ara 35/37, 4 Ara 23/25). 2.0.20 madde 2 için güçlü gerekçe.
  - **igne=evet:** yalnız 1 (iOS, 5 Ara). Android Google'dan hâlâ 0; "GLP-1 / İğne" grubu (4 Ara'dan) henüz iğne kullanıcısı getirmedi.
  - **Deneme bitişi:** 4 Ara g11 ve 5 Ara g12'de birer Android kullanıcının denemesi bitti, ödeme ekranı (trialEnd) açıldı; satın alma 0.
  - **iOS bağlı kullanıcılar** (g9, g12) 5 Ara'da da gün seçiciyle geçmişi dolduruyor; 5 Ara'da g16 ve g31–60 iOS açılışları da var.
  - **Tıklama sayacı:** instagram yalnız 2 Ara (9); 3–5 Ara 0. google-arama 4 Ara iOS 2, 5 Ara 0 (şimdilik).
  - **Rapor 6 (5 Ara ~16:15):** Android kurulum başladı 23, bitti 12 (Google 9, organik 3); 4 Ara kohortu g1 4/29; 3 Ara kohortu g2 3/41 (%7). igne=evet hâlâ yalnız iOS 1. Aynı saatte Google Ads 16 yükleme / ~₺192 (Genel 13, GLP-1 3) gösteriyordu; sayaç ~20 Google kurulumu gösteriyor → Google rakamı gecikmeli.
  - **Rapor 7 (5 Ara 19:34):** Android kurulum başladı 33 (4 Ara'nın tüm günü kadar), bitti 21 (Google 18, organik 3); hatırlatıcı açtı 16/22. **3 Ara kohortu g2 5/41 (%12)**, 4 Ara kohortu g1 4/29 (%14). g2'de 2 kişi kurulumu yeni bitirdi. Deneme bitişi 3. kullanıcı (g9), bugün 2 trialEnd ödeme ekranı; satın alma 0. igne=evet hâlâ yalnız iOS 1. İlk fotoğraf kayıtları (2).
  - **Rapor 8 (5 Ara gece):** Android kurulum başladı 36, bitti 21 (+3 kişi g1/g2'de bitirdi). **3 Ara kohortu g2 6/41 (%15)**, 4 Ara kohortu g1 5/29 (%17). g2 kullanıcıları 36 su kaydı. İlk `ilk_hafta_2` bildirim dokunuşu. Satın alma 0, igne=evet yalnız iOS 1.
  - **Rapor 9 (5 Ara gece, ~gün sonu):** Android kurulum başladı 38, bitti 23 (Google 20, organik 3) + 3 geç bitiren. Dönüş: 4 Ara kohortu **g1 6/29 (%21)**, 3 Ara kohortu **g2 6/41 (%15)**, 2 Ara kohortu g3 1/28. Satın alma 0, igne=evet yalnız iOS 1.
  - **Rapor 10 (6 Ara gece yarısı sonrası; 5 Ara kapandı):** 5 Ara Android kesin sayaç: kurulum başladı 39, bitti 24 (Google 21, organik 3) + 3 geç bitiren; g0 açılış 38. Dönüş değişmedi: 4 Ara g1 6/29 (%21), 3 Ara g2 6/41 (%15). 5 Ara'da g0'da 1 ödeme ekranı (kilit). 6 Ara ilk satırlar: iOS 4 Ara kullanıcısı g2'de döndü (gün seçici).
  - **6 Ara 10:00 kesin rakamlar:** 4 Ara 50 / ₺9,25, 5 Ara 35 / ₺12,06. **₺300 kuralı için 2. gün >₺7; 6 Ara da >₺7 olursa 7 Ara sabahı ₺300'e dönülür.** Bozulma tıklamada değil (TO %2,2–2,6, TBM ~₺1): **tıklama→yükleme %30 → %19 → ~%8–10** düştü → Play mağaza sayfası dönüşümüne bakılmalı. GLP-1/İğne grubu Genel'in ~2 katı pahalı, Android'de igne=evet 0 → 6 Ara kesin rakamla birlikte durdurma kararı. Rapor 11: **6 Ara'da 2. iOS igne=evet** (iğne kullanıcıları iOS/arama tarafından geliyor).
  - **Rapor 12 (6 Ara 13:22):** Android kurulum başladı 8, bitti 8 (Google 6, organik 2) – pazar sabahı, düşük. Dönüş (yarım gün): 5 Ara kohortu g1 4/38, 4 Ara kohortu g2 2/29, 3 Ara g3 1/41. iOS igne=evet bugün 1 (toplam 2). Satın alma 0.
  - **Rapor 13 (6 Ara öğleden sonra):** Android kurulum başladı 18, bitti 11 (Google 9, organik 2). Dönüş (yarım): 5 Ara g1 5/38 (%13), **4 Ara g2 3/29 (%10)**, 3 Ara g3 1/41. Satın alma 0; igne=evet toplam 2 (iOS).
  - **Rapor 14 (6 Ara akşam): İLK ANDROID igne=evet – 2 kişi, kaynak google_ads**, ikisi de kurulum günü iğne kaydı girdi (`tur=igne` 2). Büyük olasılıkla GLP-1/İğne grubundan (grup ayrımı sayaçta yok). → **GLP-1 grubunu durdurma önerisi geri çekildi; plan ~14 Ara kararı.** Android kurulum başladı 20, bitti 14 (Google 12); hatırlatıcı 8/14. Dönüş: 5 Ara g1 5/38, 4 Ara g2 3/29 (%10), 3 Ara g3 2/41.
  - **Rapor 15 (6 Ara 19:00):** Android kurulum başladı 26, bitti 18 (Google 16) [5 Ara 19:34: 33/21]. igne=evet Android 2 (değişmedi). Kurulum günü 2 ödeme ekranı (`kaynak=diger`). Dönüş: **4 Ara g2 4/29 (%14)**, 5 Ara g1 5/38 (%13), 3 Ara g3 3/41 (%7). Satın alma 0.
  - **Rapor 18 (7 Ara sabah; 6 Ara kapandı):** 6 Ara Android kurulum başladı 33, bitti 20 (Google 18, igne=evet 2); iOS kurulum 1 (Talep Yaratma açıkken yeni iOS kurulumu 0). **Dönüş kesin:** 4 Ara kohortu g2 **6/29 (%21)**; 5 Ara g1 7/38 (%18); 3 Ara g3 3/41 (%7); 2 Ara g4 3/28. **Denemeler bitmeye başladı:** 6 Ara 2 (g8, g11), 7 Ara sabah 3 (g7 ×2, g19); 7 Ara sabah ödeme ekranı 5 (trialEnd 4). Sayaçta satın alma olayı yok → mağazalardan kontrol.
  - **Rapor 19 (7 Ara sabah, rapor 18'den kısa süre sonra):** 7 Ara Android kurulum başladı 6, bitti 2; **iOS kurulum başladı 1** (Talep Yaratma açıkken ilk; kaynak belirsiz). İlk `tarti` bildirim dokunuşları 3 (A g2, g7; iOS g6). Denemeler/ödeme ekranı rapor 18 ile aynı (3 bitti, 5 ekran). Satın alma olayı yok.
  - **7 Ara 12:11:** Play siparişi yok (satın alma 0; o güne kadar 5 deneme bitti). App Store Connect → Campaigns (7 Eyl–5 Ara): **"There isn't enough data to display campaigns"** → Apple gizlilik eşiği yüzünden `ct=` kampanyaları (google-ios, google-arama) görünmüyor. iOS ölçümü: Analytics günlük ilk indirme (önceki ~4–6/gün) + anonim sayaç iOS kurulum başladı.
  - **Rapor 20 (7 Ara öğleden sonra):** Android kurulum başladı 9, bitti 3 (Google 3) – 6'sı yarım; iOS başladı 1, bitti 0. **6 Ara kohortu g1 henüz 0/27** (öğlen; 5 Ara öğlende 4 Ara kohortu g1 3'tü). Deneme/ödeme rapor 18–19 ile aynı.
  - **Rapor 21 (7 Ara 21:00, ₺300'ün ilk günü):** Android kurulum başladı 14, bitti 7 (Google 6, organik 1 – **ilk organik igne=evet**); hatırlatıcı 7/7. [6 Ara 19:00: 26/18 · 5 Ara 19:34: 33/21] iOS başladı 2, bitti 0. **6 Ara kohortu g1 yalnız 1/27 (%4)** – şimdiye kadarki en düşük 1. gün; 5 Ara g2 4/38 (%11); 4 Ara g3 3/29. Deneme bitti 4, ödeme ekranı 7, satın alma 0. İlk `ilk_hafta_0` bildirim dokunuşu.
  - **Rapor 22 (8 Ara 07:45; 7 Ara kapandı):** 7 Ara Android kurulum başladı 23, bitti 10 (Google 9, organik 1 igne=evet); iOS başladı 3, bitti 0. **6 Ara kohortu g1 kesin 1/27 (%4)**; 5 Ara g2 5/38 (%13); 4 Ara g3 3/29. **Denemeler: 7 Ara 6 bitti, 9 ödeme ekranı (trialEnd 6); 8 Ara sabah 2 daha → toplam ~13 bitmiş deneme.** **8 Ara gece (03–07:45 TR) iOS 3 kurulum, 3 bitti, 2 igne=evet** (kaynak bilinmiyor: Talep Yaratma / arama / Apple Ads).
  - **Rapor 23 (8 Ara gün içi): iPhone sıçraması.** iOS kurulum başladı 5, **bitti 7 (dünün 3 yarımı dahil), 6'sı igne=evet**; kurulum günü 4 yan etki, 1 foto, 1 kilo kaydı; tema 8, Sağlık 3. Kaynak bilinmiyor (Talep Yaratma 6 Ara'dan açık / arama / Apple Ads / dış paylaşım?) → kullanıcıya soruldu. Android: kurulum başladı 8, bitti 2; 7 Ara kohortu g1 3/21 (%14). 8 Ara deneme bitti 5, ödeme ekranı 3.
  - **8 Ara (kullanıcı):** iOS Talep Yaratma 7 Ara akşamı durduruldu; **arama kampanyası hiç tıklama almıyor** → iPhone sıçraması bu ikisinden değil. Kalan adaylar: Apple Ads, organik App Store araması (ad "GLP-1"), dış paylaşım. Arama kampanyası anahtar kelime durumları incelenecek (reçeteli ilaç politikası / düşük hacim / maks TBM ₺4).
  - **Rapor 24 (8 Ara, öğleden sonra):** iOS kurulum başladı 6, **bitti 8, igne=evet 7**; kurulum günü protein 14, yan etki 4, kilo 2, foto 1; hatırlatıcı 4/8. Android başladı 13, bitti 5 (Google 5). 8 Ara deneme bitti 7, ödeme ekranı 6. Satın alma bilinmiyor (sayaçta yok).
  - **Rapor 25 (8 Ara):** rapor 24 ile neredeyse aynı (iOS 8 bitti / 7 igne). Android kurulum başladı 15, bitti 5. **Android kurulum tamamlama düşüyor:** 3 Ara %82 · 4 Ara %76 · 5 Ara %62 · 6 Ara %61 · 7 Ara %43 · 8 Ara (yarım) %33 → Google trafiği kalitesi / kurulum akışı; 8 Ara gün sonu kontrol.
  - **Rapor 26 (8 Ara gün sonu, UTC):** Android kurulum başladı 23 / bitti 6 → **%26** (düşüş sürüyor). 1. gün dönüşü: 6 Ara kohortu 1/27 (%4), 7 Ara kohortu 3/21 (%14). Android deneme bitti 6, ödeme ekranı (trialEnd) 4 — satın alma Play'den kontrol. **iOS 8 Ara: 9 kurulum bitti, 8'i igne=evet**; kayıt 105, ama **bunun yalnız 34'ü yeni gelenlerden (g0: protein 16, su 8, yan etki 4, kilo 2, takviye 2, foto 1, iştah 1)**; kalanı eski kullanıcılar (g4–g12). 9 Ara sabahı kayıtlar da eski kullanıcılardan (g12–13). **Yeni mi?** Hepsi g0, hafta W50, sürüm 2.0.19 (yeni sürüm yok → güncelleme değil), yedekten=hayir (yedekten geri yükleme değil). Ama sil-yeniden-kur ayırt edilemez → ASC Analytics'te First-Time Downloads / Redownloads bak.
  - **8 Ara (kullanıcı, 9 Ara'da):** **Apple Ads 8 Ara'da durduruldu; 8 Ara'da Apple Ads yükleme 0.** → iOS'ta ücretli kanal kalmadı (Talep Yaratma 7 Ara akşamı durdu, arama tıklama almıyor). **8 Ara'daki 9 iPhone kurulumu (8 igne=evet) organik:** App Store araması ya da dış paylaşım (GLP-1 topluluğu/WhatsApp?). Kontrol: App Store Connect → Analytics → Acquisition → Sources (App Store Search / Browse / Web Referrer / App Referrer), 1–8 Ara.
  - **Rapor 27 (9 Ara sabah):** 8 Ara rapor 26 ile aynı (kesin). 9 Ara erken: iOS g1 açılış 1 (8 Ara'nın 9 yenisinden ilk dönüş), iOS **tiklama kaynak=instagram 1** (Instagram bağlantısı); Android kurulum 2 başladı / 1 bitti. Yeni iOS kurulumu yok.
  - **Rapor 28 (9 Ara gün içi):** iOS 8 Ara yenilerinden g1 açılış 2 (henüz); bunlar 9 Ara'da protein 8, yan etki 1, iştah 1, kilo 1, foto 1 kaydı girdi (g0 etiketli kayıtlar: TR gece yarısı–03 arası kurulan, UTC'de 8 Ara). iOS yeni kurulum 1 başladı / 0 bitti. **iOS deneme bitti 2, ödeme ekranı trialEnd 2** → App Store satış kontrol. Android 5 başladı / 3 bitti; 8 Ara kohortu g1 1/20 (henüz). Instagram tıklama 1.
  - **ASC Trends 8 Ara (9 Ara 16:53 ekranı):** **Units 1** (7 Ara 4, −%75), Updates 0, IAP 0, satış $0. Units yalnız ilk kez indirmeyi sayar → **8 Ara'daki 9 iPhone kurulumunun çoğu yeni kişi değil, yeniden indirme** (aynı Apple ID ile silip kuran / ikinci cihaz / Aile Paylaşımı). Not: Trends günü Pasifik saatiyle olabilir; 7+8 Ara toplam 5 unit vs 9 (+3) kurulum → fark yine büyük. Teyit: Analytics → Redownloads. Kim olduğu araştırılmaz.
  - **ASC Analytics (9 Ara 16:56 ekranı, veri 8 Eyl–6 Ara; 2 gün gecikmeli, 8 Ara henüz yok):** İlk indirme kaynakları: App Store Search 62, Web Referrer 22 (çoğu 17–20 Kas lansman), App Referrer 9. **Yeniden indirme tüm dönemde yalnız ~5** (Browse 2, Web 2, App 1) → yeniden indirme normalde nadir; 'çoğu yeniden indirme' yorumu **kesin değil**, 8 Ara verisi (10–11 Ara) beklenecek. Gösterimler: **6 Ara'da App Referrer ~800 ve Browse ~300 sıçraması** = Talep Yaratma yeniden açılışı (6 Ara). Talep Yaratma 7 Ara akşamına kadar açıktı → **8 Ara sabahki iğne kurulumları 6–7 Ara Talep Yaratma tıklamalarından gecikmeli gelmiş olabilir** (GLP-1 hedefli). Trends Units günleri Pasifik saatiyle (7 Ara 4 + 8 Ara 1).
  - **Sonuç (kullanıcı haklı, 9 Ara):** Trends Units 7 Ara 4 + 8 Ara 1 = en fazla 5 yeni kişi; 9 (+3 yarım) kurulum → **en az 4'ü yeni değil** (sil-kur / yeni telefon / ikinci cihaz). iPhone patlaması yok; gerçek yeni iPhone ~1–4/gün. 7 Ara'nın 4'ü büyük olasılıkla Talep Yaratma.
  - **Rapor 29 (9 Ara akşamüstü):** **Android kurulum 11 başladı / 7 bitti → %64** (8 Ara %26'dan toparlanma; gün bitmedi). 8 Ara Android kohortu g1 1/20 (%5, zayıf). iOS: 1 kurulum (igne=evet), 8 Ara kohortu g1 2; iOS deneme bitti 2, ödeme ekranı trialEnd 2 + kilit 3. Instagram tıklama 2.
  - **Rapor 30 (9 Ara gün sonu, UTC):** **Android kurulum 23 başladı / 14 bitti → %61** (8 Ara %26'dan toparlandı; 6 Ara seviyesi). 8 Ara Android kohortu g1 kesin **1/20 (%5)** zayıf. 9 Ara Android yeni gelen kayıt: su 51, protein 19, öğün 11. iOS: 1 kurulum (igne), 8 Ara kohortu g1 2; iOS deneme bitti 2 → satış ASC Trends 9 Ara'dan kontrol. Android deneme bitti 2.
  - **Rapor 31 (10 Ara öğleden sonra):** Android kurulum 11 başladı / **2 bitti (%18)**; ikisi de igne=hayir. Google Ads 14:20'de 14 yükleme gösteriyordu (11'i GLP-1 grubu, TO %11,6). **Şüphe:** GLP-1 grubunun çok yüksek TO'su + düşük kurulum tamamlama + Android'de igne=evet neredeyse hiç yok → oyun/uygulama içi kazara tıklama olabilir. 9 Ara kohortu g1 1/20 (henüz). iOS 10 Ara: 1 kurulum (igne=hayir), kayıtlar eski kullanıcılardan.
  - **Rapor 32 (10 Ara gün sonu, UTC):** **Android kurulum 25 başladı / 9 bitti → %36** (9 Ara %61; dalgalı, eğilim düşük). Bitenler: Google 7, organik 2 (1 igne=evet). 9 Ara kohortu g1 **2/20 (%10)**; 8 Ara kohortu g2 1/20. **Android deneme bitti 8** (en yüksek gün), ödeme ekranı trialEnd 5, trialSoon 1, kilit 2 → Play siparişleri kontrol. iOS: 1 kurulum, kayıtlar eski kullanıcılardan.
  - **Rapor 33 (11 Ara gün içi):** Android **kurulum başladı 49** (rekor) ama g0 açılış 33, bitti 13 → başlayanlar g0 açılıştan fazla: **aynı kişi kurulumu birden çok kez baştan başlatıyor olabilir** (bir adımda takılma? 2.0.20 öncesi kurulum akışı kontrol). Daha sağlam oran bitti/g0 açılış: 7 Ara 10/21 · 8 Ara 6/20 · 9 Ara 14/20 · 10 Ara 9/23 · 11 Ara (yarım) 13/33. 10 Ara kohortu g1 **4/23 (%17)**. Android deneme bitti 4. iOS: kurulum 1 başladı / 0 bitti, deneme bitti 2, trialEnd 3.
  - **Rapor 34 (11 Ara kesin + 12 Ara sabah):** 11 Ara Android: başladı **53**, g0 açılış 36, bitti 14 → bitti/açılış %39; başlama/açılış **1,5**. 12 Ara (sabah): başladı 20, g0 açılış 9, bitti 3 → **başlama/açılış 2,2** → **kurulumu baştan başlatma döngüsü güçlü şüphe; 2.0.20 öncesi kurulum akışı (uygulamadan çıkıp dönünce baştan mı başlıyor) mutlaka test.** 10 Ara kohortu g1 4/23, g2 4/23 (iyi). Hepsi hâlâ 2.0.19. iOS: 11 Ara 0 kurulum bitti, deneme bitti 2, trialEnd 3.
  - Küçük tuhaflık: 5 Ara'da 1 Android satırı hafta `2026-W51` (cihaz saati ileri olabilir); önemsiz.
- **Play Veri güvenliği:**
  - 2.0.19 ile "Veri toplanabilir: Uygulama etkinliği · **Veriler silinemiyor**" oldu.
  - **5 Ara:** "Kullanıcılar silme isteyebilir: Evet" olarak düzeltildi; **6 Ara 10:03 mağazada yayında** ("Verilerin silinmesini talep edebilirsiniz"). Mağaza 6 Ara: **4,4★ (11 yorum)**, 1.000+.
  - Dönüşüm düşüşünün ana sebebi bu değil; düşüş 1 Ara'daki bütçe artışıyla başladı.

## İngilizce / yurt dışı kararı (7 Ara)
- **Durum (7 Ara 21:00, kullanıcı): henüz devreye alınmadı.** Türkiye kuralları geçerli: Android ₺300/gün, GLP-1 grubu ~14 Ara kararı, arama ~11 Ara kararı.
- Kullanıcı: İngilizce sürüm + Birleşik Krallık/ABD öncelik; Türkiye reklamı kısılacak (öneri ₺150/gün), 8.000 TL promosyon kredisi yurt dışında harcanacak (kredinin ülke/süre geçerliliği kontrol edilecek). İngilizce kullanıcıda **mağaza denemesi** (yıllık 7 gün ücretsiz, kartla) → ödeme niyeti ilk gün görülür; Türkçe akış değişmez.
- Prompt: **`ingilizce-prompt.md`** (2.0.20 = İngilizce + birimler + mağaza denemesi + aşağıdaki Türkiye düzeltmeleri). Fiyat önerisi yıllık $39.99/£34.99 (7 gün deneme), aylık $7.99/£6.99 — kullanıcı onaylayacak. Ad: "Hafif: GLP-1 & Weight Tracker". iOS güncellemesi ülkeye göre sınırlanamaz (sorun değil). Plan: ~15–18 Ara yayın, ~18 Ara İngiltere testi ($15–20/gün), Ocak ABD.

## Tek paket güncelleme (2.0.20) – karar ~11–12 Ara
**Önce bakılacaklar:** 8 ve 10 Ara'da ilk "Plus bitiyor" bildirimleri gidiyor; satın alma var mı?

**Adaylar:**
1. **2. gün çalışması:**
   - 2. gün bildirimi kişiye göre seçilsin (su içen suyu, tartılan tartıyı görsün).
   - "Dün şu kadar su içtin" özeti.
   - Hatırlatıcıyı açmayanlara kart tekrar gösterilsin.
2. **Değerlendirme penceresi:** Kurulumun 3. gününden önce açılmasın, erken rozetlerde açılmasın, tablette kapalı olsun.
3. **İğnesiz kullanıcıya göre ödeme ekranı ve Plus anlatımı:** Kilo grafikleri, fotoğraf, vücut kompozisyonu, rapor öne; "ilaç düzeyi" yalnızca iğne kullanana. 6./8. gün bildirim metinleri de buna göre.
4. **Tablet görünümü:** Düşük puanların ikisi tabletten. Önizlemeler `magaza/taslak/tablet/once/` (gifted-keller dalı); emülatör sonuçları bekleniyor.
5. Ayarlar'da **"Geri bildirim gönder"**.
6. Kaynak listesinde **`google-arama`** (www/index.html'de hazır, 2f4c733).
7. Gizlilik politikasına silme talebi cümlesi.
8. **Küçük:** Android çift başlık izi (yalnız emülatörde görüldü, gerçek telefonda kontrol edilmedi).

## iPhone
- **İndirmeler:** App Store günde ~4–6 indirme (16–29 Kas toplam 78). Çoğu Apple Ads'ten; organik ~1–2.
- **Apple Ads "Hafif - Arama - TR":** 100 $ promosyon kredisi. **8 Ara'da kullanıcı durdurdu.**
  - 20–27 Kas: 45,56 $, hepsi krediden. Kredi ~5–7 Ara'da bitebilir.
  - **Toplam bütçe 100 $ yapılması önerildi, teyit edilmedi.** Yapılmazsa kredi bitince karttan çekim başlar. Basic'in duraklatılması da önerildi.
  - CPA ~1,45 $ (~₺66). En iyi kelimeler: "kilo takibi", "kilo verme".
- **Small Business Program:** 22 Kas başvuruldu. 30 Kas satışında Apple payı ~%30 göründü; **durumu kontrol et.**
- **iPhone büyümesi için kalan fikirler:**
  - Meta'da yalnızca iOS hedefli, `/git/instagram-ios` ya da `ct=` bağlantılı test (₺150/gün, 5 gün)
  - Apple Ads Custom Product Page
  - Mikro içerik üreticisi + Offer Codes
  - Firebase **önerilmiyor** (gizlilik vaadi)

## Mağaza ve diğer
- **Ad:** "Hafif: GLP-1 ve Kilo Takibi". Play 1.000+ indirme, 4,3★ (tablet puanları ayrı: 4★ + 3★).
- **Instagram:**
  - "Her tartıda ilerlemeni gör" öne çıkarması ~3 Ara bitti; iPhone'a etkisi görülmedi.
  - Bio bağlantısı `/git/instagram` (değiştirildi mi, teyit edilmedi).
  - Ayarlar'da "Bizi Instagram'da takip et" satırı var.
- **Play vergi ve ödeme profili:** Türkiye (Bireysel) + İrlanda formu doldurulmalı. Mali müşavire GVK 20/B sorulsun. "Satıcı statüsü (DSA)" uyarısı duruyor.
- **Black Friday:** Bitti. Play yıllık fiyatı 499,99'a geri alındı (kullanıcı onayladı: "Ok").
- **Reklam yerleştirme (AdMob):** Önerilmedi (gelir çok düşük, gizlilik vaadi bozulur).
- **Teknik:** Nisan 2027'den önce iOS derlemeleri Xcode 27 / iOS 27 SDK ile yapılmalı.

## Sıradaki işler
1. **Her gün:** Android "Dün" ekranı → `google-ads.md`. Arama kampanyası ekranı da.
2. **6 Ara akşamı:** Anonim sayım raporu (2. gün dönüşü kesinleşir; yeni `igne=evet` var mı).
3. **6 Ara:** Arama terimleri raporu → negatif anahtar kelimeler.
4. **Teyit bekleyenler:**
   - Reklamveren doğrulaması (son 26 Ara)
   - Apple Ads toplam bütçe 100 $
   - B grubu negatifleri
   - A grubu adı
   - Instagram bio bağlantısı
   - Small Business Program
5. **8–10 Ara:** İlk "Plus bitiyor" bildirimleri → satın alma?
6. **~11 Ara:** Arama kampanyası kararı. **~14 Ara:** "GLP-1 / İğne" Android grubu kararı.
7. **~11–12 Ara:** 2.0.20 tek paket prompt'u (yukarıdaki adaylar).
