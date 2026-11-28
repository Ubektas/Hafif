# Uygulama oturumuna prompt: İlk hafta ve yeni Özet (Aşama 2)

Hazırlandığı tarih: 29 Kas 2026 (reklam oturumu). Aşama 1 = 2.0.15 (bildirimler, değerlendirme).

- Bu sürüm, 2.0.15 Play'de yayına girdikten **en erken 7 gün sonra** yayınlansın; etkileri ayrı görelim.
- Önce Android, sonra iOS.
- Uygulanmadan önce soruların varsa sor.

## Amaç
- Yükleyenin ilk gün uygulamada değer görmesi.
- İlk hafta her gün geri gelmesi.
- Ölçüm (Play Console):
  - İlk açılış/edinme (~%30)
  - DAU/MAU (%15)
  - Kaldırma/edinme (%34)
  - Abone

## 1. Yeni Özet ekranı
Kullanıcının paylaştığı tasarım (28 Kas, ekran görüntüsü kullanıcıda; yukarıdan aşağıya):
1. **Hero kart:**
   - "İLK İĞNEDEN BU YANA · N GÜN", büyük "−17,0 kg", "95,9 → 78,9 kg".
   - Sağ üstte "%85 · hedef 76,0 kg · ~16 Aralık".
   - Altta ince kilo eğrisi.
   - Alt satırda "Haftada −1,7 kg · hedefe 2,9 kg" ve paylaş butonu.
2. **"Bugün" kartı:**
   - Solda günlük halka.
   - Sağda 4 çubuk: Protein, Su, Adım, Takviye (değer / hedef; tamamlanınca ✓).
3. **Hızlı eylemler:** Kilo · Öğün · Su · İğne.
4. **İki kutulu kart:** "Sıradaki iğne · 2 Ara, Salı · 3 gün · son: 25 Kasım" | "Sıradaki rozet · 7 gün adım · 1 gün · son: …".

Kurallar:
- **İğne kullanmayan:**
  - Hero başlığı "BAŞLANGIÇTAN BU YANA".
  - "Sıradaki iğne" yerine "Sıradaki tartı" (haftalık tartı günü).
  - Hızlı eylemlerde İğne yerine Takviye.
- **Adım:**
  - Health Connect bağlı değilse satır "Bağla" göstersin.
  - iPhone'da (HealthKit yoksa) satır gizlensin; halka 3 hedef üzerinden hesaplansın.
- **Takviye:** Programı yoksa satır gizlensin.
- **Halka:** Yalnızca bir sayı göstersin. Ya ortalama %, ya da "1/4 hedef tamam". İkisi birden olmasın; öneri: halkada %, başlıkta "4 hedefin 1'i tamam" kalksın.
- **Koç ve hatırlatıcı kartı:** "Bugün" kartı ile hızlı eylemler arasında en fazla 1 kart. Öncelik sırası: güvenlik (hızlı kayıp) > hatırlatıcıları aç > koç kartları.
- **Alttaki "+" (FAB):** Hızlı eylemlerle aynı işi yapıyorsa Özet'te gizlensin; diğer sekmelerde kalsın.
- **Mevcut özellikler:** Kaybolmasın. İğne döngüsü, kalem uyarısı ve diğerleri Kilo/İğneler sekmelerinde zaten var; Özet yalnızca "bugün"ü anlatır.

## 2. İlk gün görünümü (0–1 tartı)
- **Hero:**
  - "BUGÜN BAŞLIYORSUN".
  - Büyük kilo "95,9 kg".
  - Sağda "hedef 76,0 kg · ~Mart–Nisan" (`obEta`).
  - Eğri yerine kesikli hedef çizgisi.
- **"Bugün" kartı:** Normal gösterilsin; halka %0'dan başlar.
- **Hiç tartı yoksa:** Hero'da "Bugünkü kilonu gir" butonu. Bugünkü boş "Takibe başla" ekranının yerine bu gelsin.

## 3. "İlk hafta" görev kartı
- Özet'te, hero'nun hemen altında.
- Yalnızca kurulumun 0–7. günlerinde ve tamamlanmamışsa görünsün.
- Başlık "İlk haftan · 2/5". Altında ilerleme çubuğu ve 5 madde:
  1. İlk tartı
  2. Hatırlatıcıları aç (açıksa ✓)
  3. İlk su kaydı
  4. İlk iğne kaydı — iğne kullanmayanda "İlk protein kaydı"
  5. Ana ekrana widget ekle — Android'de; iOS'ta widget yoksa "Hedef kilonu kontrol et"
- Her madde dokununca ilgili ekranı açsın.
- 5/5 olunca:
  - Kutlama ve erken rozet ("İlk hafta").
  - Ardından `askReview()` uygun anı.
  - Kart kaybolsun.
- × ile gizlenebilsin.

## 4. Onboarding sadeleştirme
- 4. adımda yalnızca **şu anki kilo** ve **hedef kilo** zorunlu. Boy, yaş ve cinsiyet "İsteğe bağlı" başlığı altında açılır bölümde kalsın.
- Protein ve su hedefleri onboarding'den çıksın:
  - Varsayılan: protein kilo×1,35 (5'e yuvarlı), su 2.500 ml.
  - Özet'te "Bugün" kartında hedefe dokununca değiştirilebilsin.
- "Şimdilik atla" kalksın. Kilo girilmeden "Devam" pasif olsun; hedef boşsa "Hedefi sonra belirleyebilirsin" notu çıksın.
- Boy girilmemişse Kilo sekmesinde BMI yerine tek seferlik "Boyunu gir, BMI'ni görelim" satırı.

## 5. Erken rozetler (mevcut rozet sistemine ek)
| Rozet | Koşul |
|---|---|
| İlk adım | İlk tartı |
| İlk hafta | Görev kartı 5/5 |
| 3 gün su | 3 gün üst üste su hedefi |
| İlk iğne | İlk iğne kaydı (iğne kullananlar) |
| 7 gün kayıt | 7 farklı günde en az 1 kayıt |

- Kutlama ekranı mevcut `showCelebration` ile.
- Değerlendirme penceresi buradan tetiklenmeye devam etsin (60 gün / 365 günde 3 kuralı aynı).

## 6. Widget önerisi (Android)
- Kurulumun 2. günü, Özet'te tek seferlik kart: "Su ve iğne gününü ana ekranında gör".
- Butona basınca Android 8+ `requestPinAppWidget` ile widget eklensin; desteklenmiyorsa kısa talimat göstersin.
- Görev kartındaki 5. madde de aynı akışı kullansın.

## 7. "Bugün" kartında gün seçici (geçmişi görme ve geçmişe kayıt)
Kullanıcı isteği (29 Kas). Veri zaten gün bazında (`dayRec(d)`). Bugün "Bugün" kartı ve Günlük sekmesi sabit `today()` kullanıyor; yalnızca bazı sheet'lerde `sheetDays` (Bugün/Dün/2 gün önce) var.

### Görünüm
- "Bugün" kartının üstünde **7 günlük şerit**: Pzt…Paz.
  - Her günün altında küçük halka (o günün tamamlanma oranı).
  - Bugün vurgulu.
- Şeritte sola kaydırınca önceki hafta gelsin.
- Kartın kendisinde de sola/sağa kaydırma (swipe) ve başlıkta "‹ ›" okları olsun.
- Seçili gün bugün değilse:
  - Başlık "Salı, 25 Kasım".
  - Sağda "Bugüne dön" çipi.
  - Kart hafif farklı tonda olsun (geçmişte olduğu belli olsun).
- Gelecek günler pasif.
- Geriye sınır: kurulum günü (`P.since`) ya da en fazla 60 gün.

### Kayıt
- Seçili günde Protein / Su / Takviye çubuğuna veya hızlı eyleme dokununca kayıt **o güne** yazılsın. Kilo ve İğne sheet'leri seçili tarihle açılsın; tarih alanları zaten var.
- Adım salt okunur (Health Connect'ten gelir).
- Geçmiş güne kayıt sonrası toast: "25 Kasım'a eklendi · Geri al".
- Günlük sekmesi de aynı seçili günü kullansın: `selDay` ortak durum. Sekme değişince korunsun; uygulama yeniden açılınca bugüne dönsün.

### Etkileşimler
- İlk hafta bildirimleri: "o gün kayıt varsa kurma" kuralı seçili güne değil kaydın tarihine baksın (mevcut davranış).
- Rozetler ve koç kartları geçmişe eklenen kayıtları da saysın; sonradan doldurmak serbest. Ama "Kaldığın yerden devam" koç kartının "aradaki günleri doldurmaya çalışma" metni kalsın.
- `remQueue()` geçmiş kayıttan sonra da çağrılsın (bugünün bildirimleri doğru kalsın).

## Test
- **Tarayıcı (sahte eklentiler), durumlar:**
  - Yeni kurulum (0 tartı)
  - 1 tartı
  - Uzun kullanıcı
  - İğnesiz
  - Adımsız
  - Takviyesiz
  - Plus / Plus değil
  - Karanlık tema
  - 360 px dar ekran
- **Gün seçici:** dün/7 gün önce seç, su+protein+takviye ekle, Özet ve Günlük aynı günü göstersin, gelecek pasif, "Bugüne dön", geri al.
- **Görev kartı:** 0. günden 8. güne tarih ileri alınarak; 5/5'te rozet, değerlendirme ve kartın kaybolması.
- **Onboarding:** Kilo zorunluluğu; protein/su varsayılanları.
- **Mevcut testler:** ilk-gun, BF, emülatör, yayın derlemesi geçmeli.
- **Ekran görüntüleri:** Android emülatör + iOS simülatörden Özet ekranı (ilk gün ve uzun kullanıcı). Mağaza ekran görüntüleri için de lazım olacak.

## Sonraki adım (bu sürümde değil)
- Yeni Özet ekranından Play/App Store ekran görüntülerini yenilemek. Play mağaza girişi A/B testi ~1 Ara.

## Uygulama oturumunun soruları ve kararlar (29 Kas)
1. FAB kalsın (3×3 menü hızlı eylemlerden fazlası).
2. Özet kartları:
   - Koç, hatırlatıcı ve güvenlik kartları tek yuvada, prompt'taki öncelik sırasıyla.
   - Haftalık özet ve duraklama da koç kartı olarak bu yuvaya girer.
   - Kalem uyarısı İğneler'e taşınır. İstisna: kalem bitmişse (0 doz) ve iğneye ≤2 gün kalmışsa tek yuvaya güvenlikten hemen sonra gelen öncelikle girer.
   - Adım ve rozet kartları → "Bugün" kartı ve "Sıradaki rozet" kutusu.
   - Takviye ekle kartı kalkar: takviye yoksa "Bugün" kartında satır gizli, ekleme "+" menüsünden.
   - Hero stil seçimi (3 nokta) kalkar.
   - Koruma döneminde hero "KORUMA DÖNEMİ · N. GÜN" ve aralık çubuğunu gösterir.
3. Güncelleme anında zaten hak edilmiş erken rozetler sessizce verilir; kutlama yalnızca sonradan kazanılanlarda.
4. Widget: iğne kullanana "Bugün", kullanmayana "Su" widget'ı (metin "Su ve tartı gününü ana ekranında gör"); pin için native ekleme tamam.
5. iPhone: görev kartının 5. maddesi "Ana ekrana widget ekle" + 3 adımlık talimat + "Ekledim" işareti; 2. gün kartı da talimatla.
6. Halka: görünen hedeflerin ortalaması, her biri en fazla %100; halkada yalnızca %.
7. Sürüm 2.0.16 (kod 35), yayına alınmayacak; yalnızca test ve ekran görüntüsü.
- Ek (kullanıcı isteği): Kilo/İğne grafiklerinde 1 ay / 3 ay / Tümü seçici (varsayılan son 8 çubuk); vücut kompozisyonu "Şimdi" etiketi kesilme düzeltmesi.
