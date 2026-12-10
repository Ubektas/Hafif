# Barkod tarama (Plus) – mağaza ve gizlilik notları

## Ne değişti
- Android: `@capacitor-mlkit/barcode-scanning` 8.2.2, `scan()` = Google Play hizmetlerinin hazır tarayıcısı. **Kamera izni eklenmedi** (manifestte `CAMERA` açıkça kaldırıldı). Manifestte `com.google.mlkit.vision.DEPENDENCIES = barcode_ui`.
- iPhone: aynı eklenti, Google ML Kit (CocoaPods `GoogleMLKit/BarcodeScanning`). Kamera izni sorulur. **Hedef iOS 15.5'e çıktı** (Podfile ve proje). Mac'te `cd ios/App && pod install` gerekir.
- Ürün araması: `https://world.openfoodfacts.org/api/v2/product/<barkod>.json`. Giden tek bilgi barkod numarası. Sonuç telefonda `S.urun` içinde saklanır (yedeğe girer).
- Uygulamada "Ürün bilgisi: Open Food Facts (ODbL)" atfı var (lisans bunu istiyor).

## Gizlilik politikası
`magaza/gizlilik/index.html` ve `en/index.html` güncellendi ("Barkod tarama" bölümü, Kısaca, paylaşım, izinler; tarih 10 Aralık 2026). Barkodlu sürüm mağazaya gönderilmeden önce yayında olmalı (yayını sen yapıyorsun).

## Mağaza formları – göndermeden önce kontrol et
Google'ın resmi sayfaları bu oturumdan açılamadı. Formu doldurmadan önce oku:
- https://developers.google.com/ml-kit/ios-data-disclosure
- https://developers.google.com/ml-kit/android-data-disclosure

Beklenen (sayfalarla doğrula):
- **App Store → App Privacy:** ML Kit'in topladığı teknik veriler için büyük olasılıkla *Diagnostics → Performance Data / Other Diagnostic Data*, "Not linked to you", "Not used for tracking", amaç *App Functionality* / *Analytics*. Barkod numarası Open Food Facts'e gidiyor: kişisel veri değil, Apple tanımında "collected" sayılmaz (biz saklamıyoruz) – yine de *Usage Data* altında değerlendir.
- **Play → Veri güvenliği:** Google code scanner Play hizmetlerinde çalışır; Google'ın Android sayfasındaki "Uygulama bilgisi ve performansı → Tanılama" beyanını kontrol et. Barkod numarası kişisel/sağlık verisi değil.
- **Uygulama açıklaması:** "üçüncü tarafa veri gitmez" geçen satırlar varsa "sağlık verin üçüncü tarafa gitmez" diye daralt.

## Yayın öncesi telefonda dene
1. Android (Play hizmetli cihaz): ilk taramada modül iniyorsa "tarayıcı indiriliyor" uyarısı → birkaç saniye sonra tekrar.
2. iPhone: ilk taramada kamera izni metni (TR/EN InfoPlist.strings).
3. Gerçek bir Türk ürününde (ör. süzme yoğurt) ad ve 100 g protein geliyor mu; gelmeyen üründe elle giriş.
4. Uçak modunda: "İnternete bağlanılamadı" ve elle giriş.
