# Uygulama oturumuna prompt: İlk gün ve geri dönüş (Aşama 1)

Hazırlandığı tarih: 28 Kas 2026 (reklam oturumu). Önce Android, sonra iOS.

## Neden
- Play Console: yükleyenlerin ~%30'u uygulamayı açıyor; DAU/MAU %15; ücretli abone 0.
- `www/index.html` incelemesi:
  - Hatırlatıcılar varsayılan kapalı (`remOn()`); yalnızca Özet'teki kart ile açılıyor.
  - Onboarding bildirim izni istemiyor.
  - "3 gündür kayıt yok" yalnızca uygulama içinde görünüyor.
  - Deneme sonu ödeme ekranı yalnızca 8. günden sonra uygulama açılırsa çıkıyor (`trialEndCheck`).
  - Değerlendirme penceresi (`askReview`) yalnızca rozet kutlamasında, ≥7 gün ve ≥5 tartıdan sonra açılıyor.

## Bu sürümde yapılacaklar

### 1. Onboarding'e "Hatırlatıcıları aç" adımı
- "Yol haritan hazır" / "Her şey hazır" ekranından önce tek ekran:
  - Başlık "Zamanında haber verelim". Alt metin iğne kullanana göre: "İğne günü, tartı ve su". Kullanmayana: "Tartı, su ve takviyeler".
  - Not: "Bildirimler telefonunda zamanlanır, internet gerekmez."
- Butonlar: "Hatırlatıcıları aç" (birincil), "Şimdi değil" (bağlantı).
- "Aç" → mevcut `remEnable()` akışı (izin iste, `rem.on=true`).
  - İzin verilmezse sessizce devam et.
  - Özet'teki kart (`remCta`) yine çıksın.
- Web/önizlemede (`LN()` yoksa) adım hiç gösterilmesin.

### 2. İlk hafta bildirim dizisi (yerel, `remBuild` içinde)
- Koşul: hatırlatıcılar açık. Kurulum tarihi `P.onbAt` (yoksa ilk kayıt tarihi).
- Yalnızca kurulumun 0–8. günlerinde çalışsın.
- O gün ilgili kayıt girildiyse o bildirim kurulmasın.
- Saatler 08:00–21:30 dışına düşmesin.

| Gün | Saat | Başlık / metin | Açılınca |
|---|---|---|---|
| 0 | 20:00 | "Bugün kaç bardak su içtin?" / "Tek dokunuşla ekle." (SU eylemleri) | besin |
| 1 | 08:00 | "Günaydın, sabah tartısı" / "Aç karnına, aynı saatte; eğrin ilk noktalarını alsın." (TARTI) | kilo |
| 2 | 19:00 | "Bugünkü proteinin ne durumda?" (PROT) | besin |
| 3 | 20:00 | "İlk 3 günün" / "Eğrin şekillenmeye başladı, bir bak." (yalnızca ≥2 tartı varsa) | ozet |
| 6 | 19:00 | "Plus denemen yarın bitiyor" / "İlaç düzeyi, grafikler ve doktor raporu yarına kadar açık." (Plus satın alınmadıysa) | paywall("trialSoon") |
| 8 | 19:00 | "Plus denemen bitti" / "Devam etmek istersen bir dokunuşla." (Plus yoksa) | paywall("trialEnd") |

- Bildirimden paywall açılabilmesi için `extra.paywall` alanı ekle ve `remAction` içinde işle.
- Mevcut `trialEndCheck` kalsın (tek sefer kuralı korunur).
- id aralığı: 8000–8099.

### 3. "Bir süredir yoksun" bildirimi
- Her uygulama açılışında (`remSchedule` çağrısında) tek bildirim kur:
  - Zaman: bugün + 3 gün, 19:00.
  - Metin: "Kaldığın yerden devam" / "Aradaki günleri doldurmaya çalışma; bugün tek bir tartı yeter." (TARTI eylemi)
- Her açılışta yeniden kurulduğu için yalnızca 3 gün açılmazsa gider. id 8100.
- 2. kez gitmesin: 7 gün sonra bir tane daha (id 8101). Sonra dur.

### 4. Değerlendirme penceresini erkene al (`askReview`)
- Şu koşullardan herhangi biri yeterli olsun:
  - Rozet kutlaması (7 gün / 5 tartı şartı olmadan),
  - Kurulumun 3. günü ve ≥3 kayıt (tartı, su, protein veya iğne),
  - İlk iğne kaydından hemen sonra,
  - PDF rapor paylaşımından sonra.
- 60 günde bir sınırı kalsın. Sistem kotası zaten sınırlıyor.
- iOS: aynı eklenti (`@capacitor-community/in-app-review`) iOS projesinde de kurulu ve senkron mu, doğrula.

## Test
- Android emülatör/cihaz:
  - Yeni kurulum → onboarding → izin ekranı → `getPending()` ile 8000–8008 ve 8100 kimliklerini doğrula.
  - Tarihi ileri alarak 1., 3., 6. ve 8. gün bildirimlerini doğrula.
- Su veya tartı girince o günün bildiriminin düştüğünü doğrula.
- Plus satın alınınca 6. ve 8. gün bildirimlerinin düştüğünü doğrula.
- Mevcut testler geçmeli.

## Sonraki aşama (bu sürümde değil)
- Onboarding 4. adımı sadeleştirme (yalnızca kilo + hedef zorunlu).
- Özet'te "İlk hafta" görev kartı.
- Erken rozetler.
- 2. gün widget önerisi.

## Ölçüm (SDK yok)
Sürümden önceki 2 hafta ile sonraki 2 haftayı karşılaştır (Play Console):
- İlk açılış / edinme
- DAU/MAU
- 1. ve 7. gün elde tutma
- Kaldırma / edinme
- Siparişler

## Uygulama oturumunun soruları ve kararlar (28 Kas)
1. Kurulum günü: yeni `P.onbAt` alanı açılmayacak, **`P.since`** kullanılacak. 6. ve 8. gün bildirimleri deneme bitişiyle örtüşür.
2. 8101: **bugün+10 gün 19:00** (ilkinden 7 gün sonra).
3. "Bir süredir yoksun" bildirimi **yalnızca hatırlatıcılar açıkken** kurulur ("Şimdi değil" / "Tümünü kapat" seçimine saygı; Android 12 ve altında izin varsayılan açık olduğu için bu kural önemli).
4. `askReview`:
   - "Yeni en düşük tartı" tetikleyicisi kalır.
   - 60 gün kuralı kalır.
   - "7 gün / 5 tartı" şartı kalkar.
   - "Toplam 3 kez" sınırı **"365 günde 3 kez"** olur (Apple'ın kuralıyla aynı).
- Sürüm: 2.0.15 (Android sürüm kodu 34).
