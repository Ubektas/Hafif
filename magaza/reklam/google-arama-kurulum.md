# Google Ads arama kampanyası: "Hafif - Arama - TR" (kurulum rehberi)

Hazırlandığı tarih: 4 Ara 2026. Bu kampanya mevcut uygulama kampanyasından (Hafif - Yükleme - TR) ayrı. Kurulumu kullanıcı yapacak ve Yayınla'ya kendisi basacak.

- **Nihai URL:** `https://ubektas.github.io/hafif-gizlilik/indir/?k=google-arama` (sonda `/indir/` eğik çizgisi kalsın)
- **Ön şart:** 41d2f14'teki `indir/` sayfası ve `google-arama` kaynağıyla Worker yayında olmalı.

Bu rehberdeki tüm metinlerin karakter sayısı betikle doğrulandı. Sınırlar: başlık ≤30, açıklama ≤90, site bağlantısı metni ≤25, site bağlantısı açıklaması ≤35, açıklama metni (callout) ve snippet değeri ≤25.

## 1. Kampanya ayarları
| Ayar | Değer | Neden |
|---|---|---|
| Hedef | **Web sitesi trafiği** | Sayfada dönüşüm etiketi yok; "Dönüşümler" hedefi ölçemeyeceği bir şeyi optimize etmeye çalışır |
| Kampanya türü | Arama | |
| Teklif | **Tıklamalar** (Tıklamaları en üst düzeye çıkar), **maks. TBM ₺4** | Dönüşüm verisi olmadan tek mantıklı seçenek; tavan, pahalı tıklamaları önler |
| Günlük bütçe | **₺150** (7 gün sonra sonuca göre ₺200–300) | Küçük başlangıç |
| Ağlar | Google Arama ✅ · **Arama Ağı iş ortakları ❌ · Görüntülü Reklam Ağı ❌** | Yalnızca arama niyeti |
| Konum | Türkiye · Seçenek: **"Varlık: hedeflenen konumda bulunan kişiler"** | |
| Dil | Türkçe | |
| Kitle segmentleri | Boş | |
| AI Max / Nihai URL genişletme / otomatik öğeler | **Kapalı** | Trafik başka sayfaya gitmesin, metinler kontrolümüzde kalsın |
| Cihazlar (yayından sonra) | **Bilgisayar −100%**, telefon ve tablet normal | Uygulama telefonda yüklenir |
| Otomatik etiketleme (gclid) | Açık kalabilir | Sayfa yalnızca `k` parametresini okuyor |

Arama kampanyasında "yalnızca iPhone" hedeflemesi yok. Android'den gelen de aynı sayfaya gelir, Play düğmesi üstte görünür.

## 2. Reklam grupları
| Grup | Durum | Risk |
|---|---|---|
| **A · GLP-1 / iğne takibi** | Açık | Orta-düşük. "GLP-1" ve "iğne" uygulama kampanyasında "Uygun (Sınırlı)" olarak onaylandı; aynı sonucu bekliyoruz |
| **B · Kilo ve protein takibi** | Açık | Düşük |
| **C · İlaç adları** | **Duraklatılmış başla** | **Yüksek.** Türkiye'de reçeteli ilaçların reklamı yasak; Google, ilaç markası içeren anahtar kelimeleri "Reçeteli ilaçlar" politikasıyla reddedebilir ya da sınırlayabilir. Reklam metninde marka olmasa da sorun anahtar kelimenin kendisinde. Ayrı grupta olması A ve B'yi korur. Hesapta tekrarlanan politika ihlalleri birikirse hesap düzeyinde inceleme riski var; reklamveren doğrulaması (son tarih 26 Ara) bitmeden açılmasın |

### A · GLP-1 / iğne takibi

**Anahtar kelimeler** (tırnak = ifade eşleme, köşeli parantez = tam eşleme):
```
"glp-1 takip"
"glp-1 uygulaması"
"glp1 takip"
"glp-1 iğne takibi"
"iğne takip uygulaması"
"iğne hatırlatma uygulaması"
"haftalık iğne hatırlatıcı"
"iğne günü hatırlatma"
"doz takip uygulaması"
"enjeksiyon takip uygulaması"
"yan etki takip uygulaması"
"iğne bölgesi takibi"
[glp-1 takip uygulaması]
[iğne takip uygulaması]
```

**Başlıklar** (15):
```
İğne günün hep aklında
Doz, bölge ve yan etkiler
GLP-1 Tedavini Kolay Takip Et
Haftalık İğne Hatırlatıcısı
İğne Bölgeni Sırayla Değiştir
Yan Etkilerini Kaydet
Doktoruna PDF Rapor Götür
Kilo, Doz ve Protein Tek Yerde
Kalemin Bitmeden Haber Al
Hafif: GLP-1 ve Kilo Takibi
Hesap Yok, Hemen Başla
Sağlık Verin Telefonunda
İlk 7 Gün Plus Ücretsiz
iPhone ve Android'de
İğne Haftanın Evresini Gör
```
Karakter sayıları: 22 · 25 · 29 · 27 · 29 · 21 · 25 · 30 · 25 · 27 · 22 · 24 · 23 · 20 · 26

**Sabitleme (isteğe bağlı):** "İğne günün hep aklında" 1. konuma sabitlenebilir. Sabitleme, Google'ın kombinasyon üretme serbestliğini azaltır; önerim sabitlememek.

**Açıklamalar** (4):
```
İğne günü, doz ve önerilen bölge tek ekranda. Hatırlatıcıyla haftalık iğneni unutma.
Bulantı, iştah ve yan etkileri kaydet; iğneden sonra hangi gün nasıl olduğunu gör.
Kilo eğrin, protein ve su hedeflerin de burada. Doktoruna PDF rapor olarak götür.
Hesap yok, sağlık verilerin telefonunda. İlk 7 gün tüm Plus özellikleri ücretsiz.
```
Karakter sayıları: 84 · 82 · 81 · 81

**Görünen yol:** `glp-1` / `iğne-takibi`

### B · Kilo ve protein takibi

**Anahtar kelimeler:**
```
"kilo takip uygulaması"
"kilo takibi"
"kilo verme uygulaması"
"zayıflama uygulaması"
"diyet takip uygulaması"
"tartı takip uygulaması"
"kilo grafiği"
"günlük protein takibi"
"protein takip uygulaması"
"su içme hatırlatıcı"
"su içme uygulaması"
"su takip uygulaması"
"vücut ölçüsü takibi"
[kilo takip uygulaması]
[su içme uygulaması]
```

**Grup negatifleri** (iğne aramaları A grubuna gitsin): `iğne`, `glp`, `glp-1`, `enjeksiyon`, `doz`

**Başlıklar** (15):
```
Kilo Takip Uygulaması
Kilo Eğrini Haftalık Gör
Protein ve Su Takibi
Su İçme Hatırlatıcısı
Günlük Protein Hedefin
Hedef Kilona Ne Kadar Kaldı
Akşam Ne Yesem? Hafif Söylesin
Tartı Gününü Unutma
Rozetlerle Motivasyon
Doktoruna PDF Rapor Götür
Hesap Yok, Hemen Başla
Sağlık Verin Telefonunda
İlk 7 Gün Plus Ücretsiz
iPhone ve Android'de
Hafif: Kilo ve Protein Takibi
```
Karakter sayıları: 21 · 24 · 20 · 21 · 22 · 27 · 30 · 19 · 21 · 25 · 22 · 24 · 23 · 20 · 29

**Açıklamalar:**
```
Kilo eğrin, hedefin ve tahmini varış tarihin tek bakışta. Her tartıda güncellenir.
Protein ve su hedefini takip et; Ne yesem? önerileriyle günü kolayca tamamla.
Su, protein ve tartı hatırlatıcıları, rozetler ve haftalık özet. Hesap açmadan başla.
Sağlık verilerin telefonunda kalır. İlk 7 gün tüm Plus özellikleri ücretsiz.
```
Karakter sayıları: 82 · 77 · 85 · 76

**Görünen yol:** `kilo-takibi` / `protein-su`

### C · İlaç adları (DURAKLATILMIŞ)

**Anahtar kelimeler** (hepsi ifade eşleme):
```
"ozempic takip"
"ozempic uygulaması"
"ozempic iğne günü"
"mounjaro takip"
"mounjaro doz takibi"
"wegovy takip"
"saxenda takip"
"zayıflama iğnesi takip"
"kilo verme iğnesi takip"
```
"Zayıflama iğnesi" ve "kilo verme iğnesi" marka değil, ama aynı politikaya takılma riski taşıdığı için bu gruba kondu.

**Reklam:** A grubunun başlık ve açıklamalarının aynısı. Reklam metninde marka yok.

**Açma şartı:**
- A ve B onaylanmış ve en az 3 gün sorunsuz çalışmış olmalı.
- Reklamveren doğrulaması tamamlanmış olmalı.
- Açtıktan sonra anahtar kelimeler "Uygun değil" görünürse grubu kapat; itiraz etme.

### Kampanya düzeyi negatif anahtar kelimeler
```
apk
mod
hile
fiyat
fiyatı
fiyatları
eczane
reçete
reçetesiz
satın al
sipariş
nereden alınır
yorumları
ekşi
şikayet
zararları
nedir
kilo alma
kilo almak
bebek
hamile
kedi
köpek
excel
şablon
```
Bunlar tek kelime; Google tek kelimelik negatifleri geniş eşleme olarak uygular, yani bu kelimeyi içeren her arama elenir. İlaç markalarını burada **negatif yapma**; C grubu ileride açılırsa engellenmiş olur.

## 3. Öğeler (kampanya düzeyi)

### Site bağlantıları
Hepsi aynı sayfaya gidiyor, yalnızca `&s=` parametresi farklı (sayfa yalnızca `k`'yi okur). Google bazen "site bağlantıları aynı sayfaya gidiyor" diye site bağlantısını az gösterir; reddedilmez, ama sonuç alamazsak kaldırırız.

| Metin | Açıklama 1 | Açıklama 2 | URL |
|---|---|---|---|
| İğne Günü ve Doz (16) | Sıradaki iğne ve önerilen bölge (31) | Haftalık iğne hatırlatıcısı (27) | `…/indir/?k=google-arama&s=igne` |
| Kilo Eğrisi ve Hedef (20) | Haftalık ortalama ve trend (26) | Hedefe tahmini varış tarihi (27) | `…/indir/?k=google-arama&s=kilo` |
| Protein ve Su (13) | Günlük hedefler ve hatırlatıcı (30) | Ne yesem? önerileri (19) | `…/indir/?k=google-arama&s=protein` |
| Doktora PDF Rapor (17) | Kilo, doz ve yan etkiler (24) | Tek dosyada, telefondan göster (30) | `…/indir/?k=google-arama&s=rapor` |

Tam URL'ler:
```
https://ubektas.github.io/hafif-gizlilik/indir/?k=google-arama&s=igne
https://ubektas.github.io/hafif-gizlilik/indir/?k=google-arama&s=kilo
https://ubektas.github.io/hafif-gizlilik/indir/?k=google-arama&s=protein
https://ubektas.github.io/hafif-gizlilik/indir/?k=google-arama&s=rapor
```

### Açıklama metinleri (callout)
```
Hesap Gerekmez
Sağlık Verileri Telefonda
İlk 7 Gün Plus Ücretsiz
Reklamsız
iPhone ve Android
Hatırlatıcılar
Doktora PDF Rapor
Türkçe
```
Karakter sayıları: 14 · 25 · 23 · 9 · 17 · 14 · 17 · 6

### Yapılandırılmış snippet
**Başlık:** "Olanaklar"; listede yoksa "Hizmetler".
```
Kilo eğrisi
Protein ve su
İğne günü ve doz
Yan etki kaydı
PDF rapor
Hatırlatıcılar
```

### Resim öğesi (`magaza/reklam/igne-*.png`)
**Bu haliyle önermiyorum.** Arama kampanyasındaki resim öğeleri için Google'ın kuralı: üzerine yazı, logo, düğme ya da grafik bindirilmiş görseller kabul edilmiyor. `igne-*.png` görsellerinde büyük başlık metni, logo ve telefon maketi var; büyük ihtimalle reddedilir. Bunlar uygulama kampanyası için uygun, orada kullanmaya devam.

Arama için resim istenirse: yazısız, sade bir görsel (ör. düz zeminde yalnızca uygulamanın ekran görüntüsü ya da bir yaşam tarzı fotoğrafı), 1:1 ve 1.91:1. Ayrıca yeni hesaplarda resim öğesi her zaman uygun olmayabiliyor. İlk hafta resimsiz başla.

## 4. Kurulum sırası (arayüzde)
1. ads.google.com → **+ Yeni kampanya** → Hedef: **Web sitesi trafiği** → Tür: **Arama** → Web sitesi: Nihai URL → Kampanya adı: `Hafif - Arama - TR`.
2. **Teklif:** Tıklamalar → "Maksimum TBM sınırı belirle" ✅ → ₺4.
3. **Kampanya ayarları:**
   - Ağlar: iki kutuyu kaldır.
   - Konum: Türkiye; seçenekte "Varlık".
   - Dil: Türkçe.
   - AI Max ve URL genişletme: kapalı.
4. **Öğeler:**
   - Site bağlantıları, açıklama metinleri ve yapılandırılmış snippet'i bu ekranda ekle.
   - Resim ekleme.
   - Logo ve işletme adı isterse: "Hafif" ve uygulama simgesi.
5. **Anahtar kelimeler ve reklamlar:**
   - **A grubu:** Anahtar kelimeleri yapıştır, Nihai URL'yi gir, 15 başlık, 4 açıklama, görünen yol.
   - **"Reklam grubu ekle" → B grubu:** Aynı adımlar.
   - **"Reklam grubu ekle" → C grubu:** Aynı adımlar. Yayından sonra hemen **duraklat**. Sihirbaz izin verirse C'yi hiç oluşturmayıp sonra ekle.
6. **Bütçe:** ₺150 → Gözden geçir → **Yayınla** (sen basacaksın).
7. **Yayından sonra:**
   - Kampanya → **Cihazlar** → Bilgisayar → teklif ayarı **−100%**.
   - **Negatif anahtar kelimeler:** Kampanya düzeyi listesi; B grubuna grup negatifleri.
   - **C grubu duraklatıldı mı,** kontrol et.

## 5. Ölçüm (sayfada analiz ya da çerez yok)
| Ne | Kaynak | Not |
|---|---|---|
| Gösterim, tıklama, TBM, arama terimleri | Google Ads | Anında |
| iPhone kurulumu | App Store Connect → Analytics → **Campaigns** → `google-arama` | 1–2 gün gecikmeli; yalnızca "uygulama analizini paylaş" iznini veren kullanıcılar (~%20–40) |
| Android kurulumu | Bizim sayaç `kurulum_bitti.kaynak` | **2.0.20'ye kadar `diger`** olarak görünür (2.0.19'un listesinde `google-arama` yok). Bu dönemde `diger` artışını arama kampanyasına say |
| Sayfadaki düğme tıklaması | **Ölçülmüyor** | Kabul ediyoruz |

**Nasıl yetineceğiz:** Kampanyanın değerini kurulum başı maliyetle ölçeceğiz:
- **iPhone:** Campaigns'teki `google-arama` kurulum sayısını izin oranına göre düzelt (×2,5–4), sonra harcamaya böl.
- **Android:** `diger` (2.0.20'den sonra `google-arama`) kurulumlarını kullan.
- Yalnızca kendi kanallarımızın kesin sayıları olacak, Google Ads'te dönüşüm sütunu boş kalacak. Bu bilinçli bir tercih.

**Karar eşiği (7. gün):**
- Tahmini kurulum başı maliyet **₺50'nin altındaysa** devam, bütçe ₺200–300.
- **₺50–100** ise anahtar kelime ve metin ayarı.
- **₺100'ün üstündeyse** kapat.

## 6. İlk hafta neye bakılacak
| Gün | Bakılacak | Eşik / eylem |
|---|---|---|
| 1 | Reklam ve anahtar kelime durumları | "Uygun (Sınırlı)" normal; "Uygun değil" olan anahtar kelimeyi sil, itiraz etme |
| 1–2 | Gösterim | Hiç gösterim yoksa: anahtar kelimelerin "Düşük arama hacmi" uyarısına bak; en çok aranan 3–4 ifadeyi geniş eşlemede, A/B grubunda dene |
| Her gün | **TO (tıklama oranı)** | Hedef **%5+**. %3'ün altındaki anahtar kelime/grup için başlıkları gözden geçir |
| Her gün | **Ort. TBM** | ₺4 tavanına sürekli dayanıyorsa rekabet yüksek; ₺5'e çıkarma, önce TO'yu artır |
| 2., 4., 7. gün | **Arama terimleri raporu** (Anahtar kelimeler → Arama terimleri) | Alakasız aramaları negatife ekle (ör. "kilo alma", "diyet listesi", "kalori hesaplama", ilaç fiyatı aramaları) |
| 3. gün sonrası | Anahtar kelime bazında | 30+ tıklama alıp App Store/Android'de kurulum etkisi görünmeyen, ya da TO'su %2'nin altında kalan kelimeyi **duraklat** |
| 7. gün | Kurulum başı maliyet (5. bölüm) | Devam / ayar / kapat kararı |

**Muhtemel ilk duraklatılacaklar:**
- "kilo takibi" ve "kilo grafiği" (bilgi arayan çok olabilir)
- "zayıflama uygulaması" (yüksek rekabet)
- "vücut ölçüsü takibi" (düşük hacim)
