# Uygulama oturumundan reklam oturumuna: 2.0.16 / 2.0.17 sonuç raporu

Hazırlandığı tarih: 29 Kasım 2026 (uygulama oturumu). Bu rapor, reklam oturumunun iki promptuna yanıttır: `ilk-gun-prompt.md` (Aşama 1) ve `asama-2-prompt.md` (Aşama 2). Görseller bu klasörde.

## 1. Yayın durumu (önemli değişiklik)

| | Sürüm | Durum |
|---|---|---|
| Android (Play) | **2.0.17**, sürüm kodu 36 | **Yayında.** Onay 29 Kas 09:35, kademeli sunum %100. |
| iOS (App Store) | **2.0.16**, derleme 24 | **Apple incelemesinde.** Gönderim 29 Kas, onaylanınca otomatik yayınlanacak. App Store'da şu an 2.0.13 var. |

**2.0.15 (Aşama 1) hiçbir mağazaya gönderilmedi.** Kullanıcı, Aşama 1 ve Aşama 2'yi birlikte yayınlamaya karar verdi. Bu nedenle:
- Prompttaki "Aşama 2, 2.0.15'ten en erken 7 gün sonra" kuralı uygulanmadı.
- Aşama 1 ile Aşama 2'nin etkileri **ayrı ölçülemeyecek**. Ölçümde tek bir başlangıç noktası var: Android'de **29 Kasım 2026 09:35**. iOS'ta başlangıç, Apple'ın onay tarihi olacak.

Android'de 2.0.17 ile 2.0.16'nın kodu aynı. 2.0.16 Play'e sürüm notu girilmeden gönderilmişti; notu ekleyebilmek için aynı kod 2.0.17 numarasıyla yeniden derlendi.

## 2. Aşama 1: ilk gün ve geri dönüş (2.0.15 içeriği, artık 2.0.17'de)

- **Kurulumda hatırlatıcı adımı:** "Yol haritan hazır" ekranından önce gelir. Tek dokunuşla açılır; "Şimdi değil" ile geçilebilir. Görsel: `android-4-kurulum-hatirlatici.png`.
- **İlk hafta bildirimleri:** Kurulumdan sonraki 0–8. günlerde gelir; o gün ilgili kayıt girilmişse gönderilmez.
  - 0. gün 20:00: su
  - 1. gün 08:00: tartı
  - 2. gün 19:00: protein
  - 3. gün 20:00: "İlk 3 günün"
  - 6. ve 8. gün 19:00: Plus denemesinin bitişi (Plus yoksa; dokununca ödeme ekranı açılır)
- **"Kaldığın yerden devam" bildirimleri:** Son açılıştan 3 ve 10 gün sonra 19:00'da gelir. Yalnızca hatırlatıcılar açıksa kurulur.
- **Değerlendirme penceresi:** "7 gün / 5 tartı" şartı kaldırıldı. Pencere şu anlarda açılabilir:
  - rozet kutlaması
  - yeni en düşük tartı
  - 3. gün ve en az 3 kayıt
  - ilk iğne kaydı
  - PDF rapor
  
  Sınırlar: iki pencere arasında en az 60 gün, 365 günde en fazla 3 kez.
- **Ayarlar'da "Hafif'i değerlendir ⭐":** Mağaza sayfasını açar.

## 3. Aşama 2: yeni Özet ve ilk hafta (prompt maddeleriyle)

### 3.1 Yeni Özet ekranı
Görseller: `ios-2-uzun-kullanici.png`, `android-2-uzun-kullanici.png`, `ios-5-hatirlatici-acik.png`, `ios-6-hatirlatici-acik-asagi.png`, `ios-4-koyu.png`

Yukarıdan aşağıya ekran şöyle:
1. **Kilo kartı:** "İLK İĞNEDEN BU YANA · N GÜN", büyük kilo farkı, başlangıç → şimdiki kilo, sağda yüzde, hedef ve tahmini tarih, ince eğri, "Haftada … · hedefe …" satırı ve paylaş düğmesi. İğne kullanmayanda başlık "BAŞLANGIÇTAN BU YANA".
2. **"Bugün" kartı:** halka, Protein / Su / Adım / Takviye satırları ve gün şeridi (ayrıntı 3.3'te).
   - **Halka:** Yalnızca % gösterir. Hesap, görünen hedeflerin düz ortalamasıdır; her hedef en fazla %100 sayılır. Gün şeridindeki küçük halkalar da aynı hesapla çizilir.
   - **Adım:** Android'de Health Connect bağlı değilse satırda "Bağla" görünür ve halkaya katılmaz. iPhone'da Apple Sağlık yoksa satır gizlenir.
   - **Takviye:** Programı olmayanda satır gizlenir.
   - **Hedefler:** Satırdaki hedefe dokununca değiştirilebilir.
3. **Tek kart yuvası:** "Bugün" kartı ile hızlı eylemler arasında en fazla 1 kart gösterilir. Öncelik sırası:
   1. güvenlik kartı
   2. kalem bitti ve iğneye 2 gün ya da daha az kaldı
   3. Black Friday (yalnızca Android, 30 Kasım'a kadar)
   4. hatırlatıcıları aç
   5. widget önerisi
   6. haftanın özeti
   7. koç kartı
4. **Hızlı eylemler:** Kilo · Öğün · Su · İğne. İğne kullanmayanda İğne yerine Takviye.
5. **Sıradaki:** sıradaki iğne (iğne kullanmayanda sıradaki tartı) ve sıradaki rozet.

**Prompttan farklar (kullanıcı kararı):**
- Alttaki "+" (FAB) Özet'te de kaldı.
- "Takviye ekle" kartı Özet'ten kaldırıldı.
- Kalem uyarısı İğneler sekmesine taşındı. Tek istisna: kalem bittiyse ve iğneye 2 gün ya da daha az kaldıysa Özet'te gösterilir.

### 3.2 İlk gün görünümü
Görseller: `ios-1-ilk-gun.png`, `android-1-ilk-gun.png`

- Kilo kartında "BUGÜN BAŞLIYORSUN", büyük kilo, hedef ve tahmini aralık (ör. "~Şubat–Mayıs 2027"), kesikli hedef çizgisi.
- Hiç tartı yoksa kartta "Bugünkü kilonu gir" düğmesi çıkar. Eski boş "Takibe başla" ekranı kaldırıldı.

### 3.3 Gün seçici (prompt dışı, kullanıcı "kesin" dedi)
Görseller: `ios-3-gecmis-gun.png`, `android-3-gecmis-gun.png`

- "Bugün" kartında ‹ › okları ve 7 günlük şerit var. Geçmiş bir güne su, protein ve takviye eklenebilir.
- Seçili gün Özet ve Günlük'te aynıdır. Ekleme sonrası "9 Aralık'a eklendi" bildirimi ve Geri al çıkar.
- "Bugüne dön" düğmesi var. En fazla 60 gün ya da kurulum gününe kadar geri gidilir.

### 3.4 "İlk hafta" görev kartı
Görseller: `android-1-ilk-gun.png`, `ios-1-ilk-gun.png`

- Kilo kartının altında, kurulumun 0–7. günlerinde gösterilir. Başlık "İlk haftan · 2/5".
- Maddeler:
  1. İlk tartı
  2. Hatırlatıcıları aç
  3. İlk su kaydı
  4. İlk iğne kaydı (iğnesizde: İlk protein kaydı)
  5. Ana ekrana widget ekle
- 5/5 olunca "İlk hafta" rozeti, kutlama ve ardından değerlendirme penceresi gelir; kart kaybolur. × ile gizlenebilir.
- **Prompttan fark:** iPhone'da 5. madde "Hedef kilonu kontrol et" olmadı, "Ana ekrana widget ekle" olarak kaldı (kullanıcı kararı). Dokununca nasıl ekleneceğini anlatan bir pencere açılır; kullanıcı "Ekledim"e basınca madde tamamlanır.
- Kurulumun 2–7. günlerinde, tek kart yuvasında ayrıca widget önerisi kartı çıkar.
  - Android'de "Ekle" düğmesi widget'ı doğrudan ana ekrana ekletir.
  - Ana ekranda zaten bir widget varsa madde kendiliğinden tamamlanır.

### 3.5 Kurulumun sadeleşmesi
Görsel: `android-5-kurulum-kilo-hedef.png`

- 4. adımda yalnızca şu anki kilo ve hedef kilo istenir. Boy, yaş ve cinsiyet "İsteğe bağlı" bölümünde kapalı durur.
- Protein ve su soruları kaldırıldı. Varsayılan hedefler: protein kilo × 1,35 (5'e yuvarlanır), su 2.500 ml.
- "Şimdilik atla" kaldırıldı. Kilo girilmeden Devam düğmesi pasif kalır; hedef boşsa "Hedefi sonra belirleyebilirsin" notu çıkar.
- Boy girilmemişse Kilo sekmesinde bir kez "Boyunu gir, BMI'ni görelim" satırı gösterilir.

### 3.6 Erken rozetler
- Yeni rozetler: "İlk adım" (ilk tartı), "İlk hafta" (5/5), "İlk iğne", "7 gün kayıt".
- "3 gün su" rozeti zaten vardı, bu yüzden tekrar eklenmedi.
- Rozetler Başarılar ekranında "Başlangıç" grubunda.
- Eski kullanıcılar bu rozetleri sessizce kazanır, kutlama görmez. Yeni kullanıcılar için kutlama var (ör. "İlk tartını girdin; yolculuk başladı").

### 3.7 Grafikler (prompt dışı, "kesin" madde)
- Haftalık ve İğne çubuk grafiklerinde Son 8 / 3 ay / Tümü seçimi var.
- 10'dan fazla çubuk varsa değer yazıları gizlenir; çubuğa dokununca görünür.
- Vücut kompozisyonundaki "Şimdi" etiketi kısa çubukta artık kesilmiyor.

## 4. Black Friday
- Kampanya yalnızca Android'de (Play'de yıllık Plus 299,99 ₺).
- Özet'teki bant 30 Kasım 23:59'a kadar görünür; 30 Kasım 20:00'de "Son gün" bildirimi var.
- **iOS'ta kapatıldı.** Bant, ödeme ekranındaki etiket ve bildirimler yok, çünkü indirim App Store'da açılmadı.
- **1 Aralık'ta:** Play'deki yıllık fiyat elle 499,99 ₺'ye geri alınmalı.

## 5. Test sonuçları
- Tarayıcı testleri:
  - `tests/asama2.js` 72/72
  - `tests/ilk-gun.js` 43/43
  - `tests/black-friday.js` 48/48
- Android emülatörü (gerçek uygulama): 56/56, yayın derlemesi 6/6.
- iOS simülatörü: geçti.

## 6. Mağaza sürüm notu (Play'de yayında olan)

```
Yeni Özet ekranı: kilon, bugünün hedefleri ve sıradaki iğnen tek bakışta.
• Gün seçici: geçmiş bir güne su, protein ve takviye ekle
• İlk hafta görev kartı ve yeni başlangıç rozetleri
• Kilo ve iğne grafiklerinde Son 8 / 3 ay / Tümü
• Ana ekrana widget'ı tek dokunuşla ekle
• Kurulumda hatırlatıcılar, ilk haftanda küçük hatırlatmalar
• Daha kısa kurulum; Kilo'da vücut kitle indeksi
```

## 7. Reklam oturumu için notlar ve öneriler
- **Ölçüm:** Uygulamada analitik/SDK yok. Ölçüm yalnızca Play Console ve App Store Connect'ten yapılır. Promptta belirtilen hedefler:
  - ilk açılış / edinme ~%30
  - DAU/MAU %15
  - kaldırma / edinme %34
  - abone
  
  Android karşılaştırması 29 Kasım 09:35 öncesi ile sonrası arasında yapılmalı. (Düzeltme: önceki sürümde burada "toplam yükleme 398" yazıyordu; 398, Üretim sürümü sayfasındaki "Uygulama yüklemeleri" kutusu, büyük ihtimalle şu an yüklü cihaz sayısı. Toplam edinme için TPG kullanılmalı, 27 Kasım: 642.)
- **Mağaza görselleri ve reklamlar:** Play ve App Store'daki ekran görüntüleri ile reklam görselleri eski Özet ekranını gösteriyor. Yeni Özet (kilo kartı + Bugün halkası) ana görsel için uygun. Bu klasördeki görseller kaynak olarak kullanılabilir; temiz mağaza görseli gerekirse uygulama oturumundan örnek veriyle üretilebilir.
- **Black Friday:** Reklam metinlerinde 30 Kasım'dan sonra Black Friday ifadesi kalmamalı. iOS reklamlarında hiç kullanılmamalı.

## Görsel listesi

| Dosya | Ne gösteriyor |
|---|---|
| `hepsi-android.png` | Android Özet: ilk gün, uzun kullanıcı, geçmiş gün yan yana |
| `hepsi-ios.png` | iOS Özet: ilk gün, uzun kullanıcı, geçmiş gün, koyu tema yan yana |
| `android-1-ilk-gun.png` | Kurulumu yeni bitirmiş kullanıcı: "Bugün başlıyorsun" ve İlk hafta kartı |
| `android-2-uzun-kullanici.png` | 69 günlük kullanıcı (Black Friday bandı görünüyor) |
| `android-3-gecmis-gun.png` | Gün seçici ile dün seçili (emülatör yakalamasında kartın altında soluk bir başlık izi var; uygulamada yok) |
| `android-4-kurulum-hatirlatici.png` | Kurulumdaki hatırlatıcı adımı |
| `android-5-kurulum-kilo-hedef.png` | Sadeleşen kurulum adımı (yalnızca kilo ve hedef) |
| `ios-1-ilk-gun.png` | iPhone, ilk gün |
| `ios-2-uzun-kullanici.png` | iPhone, 51 günlük kullanıcı, hatırlatıcılar kapalı |
| `ios-3-gecmis-gun.png` | iPhone, geçmiş gün seçili |
| `ios-4-koyu.png` | iPhone, koyu tema |
| `ios-5-hatirlatici-acik.png` | iPhone, hatırlatıcıları açık uzun kullanıcı (koç kartı: "Akşama 100 g kaldı") |
| `ios-6-hatirlatici-acik-asagi.png` | Aynı ekran aşağı kaydırılmış: hızlı eylemler ve sıradaki iğne/rozet |
