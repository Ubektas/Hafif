# 2.0.18 emülatör kontrolü – ekran görüntüleri (29 Kasım)

Android emülatöründe, cihaz saati ileri alınarak (`tests/android-kontrol.js`, sonuçlar `kontrol-sonuclari` dalında, 15/15 geçti).

| Dosya | Ne gösteriyor |
|---|---|
| 01-bf-30kasim-bant.png | 30 Kas 12:00: Özet'te Black Friday bandı |
| 02-bf-1aralik-bant-yok.png | 1 Ara 00:05: bant yok; o yuvada "Hatırlatıcıları aç" kartı |
| 03-bf-1aralik-odeme-ekrani-499.png | 1 Ara: ödeme ekranı, %40 etiketi ve 299,99 yok (emülatörde Play hesabı olmadığından gösterilen yedek fiyat) |
| 04-yedekten-geri-yuklendi.png | Uygulama verisi silindikten sonra yedekten geri yüklenmiş hesap |
| 05-bildirim-0gun-su.png | 0. gün 20:00 "Bugün kaç bardak su içtin?" bildirimi |
| 06-bildirim-1gun-tarti.png | 1. gün 08:00 "Günaydın, sabah tartısı" bildirimi |
| 07-bildirim-6gun-plus.png | 6. gün 19:00 "Plus denemen yarın bitiyor" (bildirim grubu açılmış) |
| 08-6gun-bildirimine-dokununca-odeme.png | 6. gün bildirimine dokununca açılan ödeme ekranı ("yarın bitiyor" metni) |
| 09-cift-baslik-emulator-vs-webview.png | Çift başlık izi: solda emülatör ekran görüntüsü (iz var), sağda aynı anın WebView çizimi (temiz) |

30 Kas 20:00 "Son gün" bildiriminin düştüğü testte kayıtlı (45 sn içinde); o anın ekran görüntüsünde bildirim paneli açılmadığı için buraya konmadı.
