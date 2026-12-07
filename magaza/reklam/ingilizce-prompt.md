# Uygulama oturumuna prompt: İngilizce sürüm + mağaza denemesi + Türkiye düzeltmeleri (2.0.20)

Hazırlandığı tarih: 7 Ara 2026 (reklam oturumu). Önce soruların varsa sor. Kullanıcının mağazalarda yapacağı işleri ayrı liste olarak ver. **Yayına alma**; test sonuçlarını ve ekran görüntülerini getir.

## Neden
- **Kitle uyumsuz:** Türkiye'de Google reklamı iğne kullanmayan, genel kilo veren kullanıcı getiriyor (sayaçta `igne=evet` ~0). Uygulamanın en güçlü kısmı (iğne, doz, ilaç düzeyi, yan etki) bu kitleye hitap etmiyor.
- **Hedef pazar:** Birleşik Krallık ve ABD'de GLP-1 kullanıcısı çok, abonelik ödeme isteği yüksek. Önce **Birleşik Krallık**'ta küçük reklam testi (~18 Ara), sonuca göre ABD (Ocak).
- **Daha hızlı karar:** Ödeme niyetini ilk gün görmek için İngilizce kullanıcılarda **mağazanın kendi 7 günlük ücretsiz denemesi** (kart bilgisiyle) kullanılacak.
- **Tek güncelleme:** Kullanıcı sık güncelleme istemiyor; Türkiye için bekleyen düzeltmeler de bu sürüme giriyor.

## A. İngilizce dil (en-US / en-GB)
1. **Dil seçimi:**
   - Telefon dili `en*` ise İngilizce, aksi halde Türkçe.
   - Ayarlar'da "Dil / Language" seçimi (Otomatik / Türkçe / English).
2. **Çeviri kapsamı:** Uygulamadaki **tüm** metinler:
   - Onboarding, Özet, Günlük, Kilo, İğneler, Ayarlar, ödeme ekranı
   - Bildirimler ve bildirim eylem düğmeleri, widget'lar
   - Rozetler, koç kartları
   - PDF doktor raporu, paylaşım görselleri
   - Hata/toast metinleri
3. **Metin dosyası:** Metinleri tek bir sözlüğe topla (ör. `www/i18n/tr.js`, `www/i18n/en.js`). İngilizce eksik anahtar varsa Türkçe göstermesin, test kalsın.
4. **Dil kalitesi:**
   - Doğal, sade, Amerikan/İngiliz okura uygun İngilizce. Birebir çeviri değil.
   - Ton: sakin, destekleyici, yargılamayan.
   - Tıbbi iddia yok, ilaç markası yok.
   - "Hafif" marka adı çevrilmez.
5. **Birimler:**
   - Kilo **kg / lb** (en-US varsayılan lb, en-GB varsayılan kg; **stone** gösterimi isteğe bağlı, gerekmez).
   - Boy **cm / ft-in**.
   - Su **ml / fl oz** (en-US varsayılan fl oz).
   - Protein gram kalır.
   - Ayarlar'da değiştirilebilir.
   - **Veri hep metrik saklanır**, yalnızca gösterim ve giriş dönüştürülür; yedek dosyası uyumlu kalır.
6. **Biçimler:**
   - Tarih/saat ve sayı biçimi dile göre: en-US 12 saat ve AA/GG, en-GB 24 saat ve GG/AA.
   - Ondalık nokta.
   - Haftanın ilk günü: en-US pazar, en-GB pazartesi.
7. **"Ne yesem?":** Türk mutfağı listesi İngilizce kullanıcıya uymaz. İngilizce için ayrı, yaygın yiyeceklerden oluşan protein listesi (gram ve porsiyonla); ör. Greek yogurt, chicken breast, eggs, cottage cheese, tuna, protein shake, lentils, salmon.
8. **İğne/doz:**
   - Doz seçenekleri mg olarak aynı kalır.
   - "Kalem" → "pen".
   - Bölge adları (abdomen, thigh, upper arm…).
   - Evre adları İngilizce.
   - İlaç adı alanı serbest metin olarak kalır.
9. **Health Connect / Apple Health** metinleri İngilizce.

## B. İngilizce kullanıcılar için mağaza denemesi ve ödeme akışı
- **Kimlere:** Yalnızca **yeni kurulum + İngilizce dil** kullanıcıları. Türkçe kullanıcıların mevcut uygulama içi 7 günlük denemesi **değişmeden** kalır. Mevcut kullanıcılar etkilenmez.
- **Plan ve fiyatlar:** Aşağıdaki fiyatlar öneri; kullanıcı onaylayacak.
  - **Yıllık:** 7 günlük ücretsiz deneme (tanıtım teklifi), sonra $39.99 / £34.99.
  - **Aylık:** Denemesiz, $7.99 / £6.99.
  - 3 aylık plan İngilizce ödeme ekranında gösterilmesin (sade iki seçenek).
- **Play:** `yillik` temel planına teklif `deneme7` (7 gün ücretsiz, yalnızca yeni aboneler; uygunluk Play tarafında). Uygulama teklifi `pricingPhases`'tan okur.
- **App Store:** Yıllık ürüne "Introductory Offer: Free, 1 week". Uygulama `introductoryPrice` / uygunluk bilgisini kullanır.
- **Akış:**
  - Onboarding'in sonunda ("Your plan is ready") **ödeme ekranı** çıkar: "Start your 7-day free trial", altında "Then $39.99/year. Cancel anytime." ve "Not now".
  - "Not now" seçilirse uygulama **ücretsiz sürümle** açılır; Plus özellikleri kilitli olur ve kilit ekranında aynı teklif gösterilir.
  - Deneme sırasında uygulama Plus'ı mağazanın abonelik durumundan bilir.
  - İngilizce kullanıcıda 6. ve 8. gün "Plus denemen bitiyor" bildirimleri **gönderilmez**; mağaza kendi hatırlatmasını yapar.
- **Ödeme ekranı içeriği** (C3 ile ortak): Kişiye göre özellik sırası.
- **Mağaza kuralları:**
  - Fiyat, deneme süresi ve otomatik yenileme açıkça yazılmalı.
  - "Restore purchases", Terms ve Privacy bağlantıları olmalı (Apple 3.1.2).
  - Kapatma düğmesi görünür olmalı.

## C. Türkiye için bekleyen düzeltmeler (aynı sürümde)
1. **2. gün kopuşu:** Sayaçta 1. gün dönüş ~%22, 2. gün ~%5.
   - 1. ve 2. gün bildirimi kişiye göre olsun: ilk gün en çok girdiği kayıt türüne göre (su / protein / tartı). Örnek: "Dün 1,6 L su içtin; bugün hedefin 2,5 L."
   - 2. gün açılışında Özet'te "Dünün özeti" kartı (bir kez).
   - Hatırlatıcıyı açmayanlara 2. gün Özet'te kart tekrar gösterilsin.
   - Dürtme bildirimi sınırı (günde en fazla 2) korunur.
2. **Değerlendirme penceresi:**
   - Kurulumun **3. gününden önce açılmasın.**
   - **Erken rozetler** ("İlk adım", "İlk hafta") tetiklemesin.
   - Tablette (en kısa kenar ≥ 600 dp) hiç açılmasın.
   - 60 gün ve 365 günde 3 kuralı kalır.
3. **İğne kullanmayana göre ödeme ekranı ve Plus anlatımı** (iki dilde):
   - **Önce:** Tüm kilo grafikleri ve trend, fotoğraf karşılaştırma, vücut kompozisyonu, doktor raporu, widget'lar.
   - "Vücuttaki ilaç düzeyi" ve "yan etki analizi" yalnızca iğne kullanana.
   - 6./8. gün bildirim metinleri (Türkçe) de buna göre.
4. **Gizlilik politikası:** "Silme talebi için apphafif@gmail.com; sunucuda kişiye bağlı veri tutulmaz; cihazdaki bekleyen sayımlar Ayarlar'dan istatistik kapatılarak silinir." Gizlilik politikası İngilizce de olsun (ayrı sayfa ya da aynı sayfada iki dil).
5. **Kaynak listesi:** `google-arama` kaynağı (2f4c733'te hazır) bu sürüme girsin.
6. **Ayarlar'da "Geri bildirim gönder":** E-posta. Konu satırında sürüm ve platform olsun, kişisel veri olmasın.
7. **Tablet görünümü:** Emülatör sonuçlarındaki düzeltmeler, varsa ve düşük riskliyse.

## D. Anonim sayım
- **Ortak alan:** `dil` (`tr` / `en`). Sunucunun izin listesine ekle.
- **Ödeme ekranı kaynakları:** `odeme_ekrani.kaynak`'a `onboarding` eklensin.
- **Satın alma:** `satin_alma`'ya `teklif`: `deneme` / `yok`.
- **Deneme başlangıcı:** Mağaza denemesi başlayınca `deneme_basladi` olayı (`plan=yillik`).
- **Kaynak listesi:** `KAYNAKLAR`'a `google-uk`, `google-us`, `apple-uk`, `apple-us`, `meta-uk` eklensin; ileride kullanılacak.
- **Kesin ilkeler aynı:** Sağlık değeri yok, kimlik yok. Testler bunu yine doğrulasın.

## E. Kullanıcının mağazada yapacakları (sen adım adım liste hazırla)
1. **Ülkeler:** Play → Ülkeler/Bölgeler: **Birleşik Krallık** ve **ABD** ekle. App Store → Pricing and Availability: aynı.
2. **Fiyatlar:** Abonelik planlarına GBP ve USD fiyatları.
3. **Teklif:** Play'de yıllık plana `deneme7` teklifi. App Store'da yıllık ürüne Introductory Offer.
4. **Mağaza sayfası:** English (United States) ve English (United Kingdom). Taslak metinler aşağıda; sen son hâlini ver.
5. **Gizlilik ve formlar:** İngilizce gizlilik politikası URL'si. Play Veri güvenliği ve App Store gizlilik etiketi değişmiyor (`dil` alanı da anonim).
6. **İngilizce ekran görüntüleri:** Örnek veriyle, lb birimiyle (en-US) ve kg ile (en-GB). Play 1080×1920; App Store 6.9" ve 6.5".

### Mağaza sayfası taslakları (kontrol et, karakter sınırlarına uydur)
- **Ad** (30): `Hafif: GLP-1 & Weight Tracker`
- **App Store alt başlık** (30): `Shot day, dose, protein, water`
- **App Store anahtar kelimeler** (100, virgülle, boşluksuz):
  `glp1,injection,shot,weight,loss,tracker,dose,reminder,protein,water,side,effects,log,journal,pen`
- **Play kısa açıklama** (80): `Track your GLP-1 shot day, dose, weight, protein and water. No account needed.`
- **Uzun açıklama:** Türkçe açıklamanın İngilizce uyarlaması. Şunlar olsun:
  - "No account. Your health data stays on your phone."
  - "Hafif does not give medical advice."
  - İlaç markası yok, kilo vaadi yok.

## Test
- Mevcut tüm testler geçmeli: `asama2`, `ilk-gun`, `sayac`, `black-friday`, `duzeltme-218`, Android emülatör, yayın derlemesi, iOS simülatör.
- **Yeni `tests/ingilizce.js`:**
  - İngilizce dilde tüm ekranlarda Türkçe karakter (ğ, ş, ı, İ, ç, ö, ü) ve eksik anahtar yok.
  - Birim dönüşümleri: lb ↔ kg, fl oz ↔ ml, ft-in ↔ cm, yuvarlama.
  - Veri metrik saklanıyor; dil ve birim değişince kayıtlar bozulmuyor.
  - en-US / en-GB tarih ve hafta başlangıcı.
  - Onboarding sonunda ödeme ekranı (en), "Not now" ile ücretsiz sürüm, kilit ekranından teklif.
  - Türkçe kullanıcıda akış **değişmemiş** (uygulama içi 7 gün deneme aynı).
  - Değerlendirme penceresi: 0–2. gün ve erken rozette açılmıyor; 3. günden sonra açılıyor; tablette hiç açılmıyor.
  - 2. gün kişiye göre bildirim seçimi.
- **Ekran görüntüleri** (iPhone + Android; en-US lb ve en-GB kg):
  - Onboarding
  - İngilizce ödeme ekranı (deneme teklifiyle)
  - Özet
  - İğneler
  - Ayarlar → Dil/Birim
- **Sürüm:** 2.0.20. Sürüm notu TR: "Hata düzeltmeleri ve iyileştirmeler." EN: "English language and units (lb, fl oz), free trial for Plus, improvements."
