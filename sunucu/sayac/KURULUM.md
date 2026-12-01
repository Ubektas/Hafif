# Hafif anonim sayım sunucusu – kurulum (Cloudflare, ücretsiz plan)

Sunucu yalnızca günlük sayaç tutar: IP, kimlik, zaman damgası ya da ham istek saklanmaz. Kayıtlar (log) kapalıdır.
Kurulum bir kez yapılır, yaklaşık 15 dakika sürer. Komutlar bilgisayarında, bu klasörde (`sunucu/sayac`) çalıştırılır.

## 0. Gerekenler
- Bilgisayarda Node.js 20 ya da üstü (https://nodejs.org). Kontrol: `node --version`
- Repo bilgisayarında: `git clone https://github.com/Ubektas/Hafif.git`, sonra `cd Hafif/sunucu/sayac`

## 1. Cloudflare hesabı
1. https://dash.cloudflare.com/sign-up adresinden ücretsiz hesap aç (e-posta + şifre, e-postayı doğrula).
2. Sol menüde **Workers & Pages**'e bir kez gir. İlk girişte senden bir **workers.dev alt adı** seçmeni ister (ör. `hafifapp`).
   Bu ad, sunucu adresinin bir parçası olur: `https://hafif-sayac.<alt-ad>.workers.dev`.

## 2. Bilgisayardan Cloudflare'e giriş
```
npx wrangler@4 login
```
Tarayıcı açılır, **Allow**'a bas. Terminalde "Successfully logged in" görünmeli.

## 3. Veritabanını (D1) oluştur
```
npx wrangler@4 d1 create hafif-sayac
```
Çıktıda şuna benzer bir satır olur: `database_id = "1a2b3c4d-...."`.
Bu kimliği `wrangler.toml` dosyasındaki `database_id = "00000000-..."` satırına yapıştır ve kaydet. (Kimlik gizli değildir; repoya girebilir.)

Tabloyu kur:
```
npx wrangler@4 d1 execute hafif-sayac --remote --file=schema.sql
```

## 4. Okuma anahtarı (rapor için) – YALNIZCA SENDE KALIR
Rastgele, uzun bir anahtar üret:
```
node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"
```
Çıkan 48 karakterlik metni bir şifre yöneticisine kaydet. Sonra Cloudflare'e gizli değer olarak ekle:
```
npx wrangler@4 secret put OKUMA_ANAHTARI
```
Sorduğunda anahtarı yapıştır. **Bu anahtarı koda, repoya ya da sohbete yazma.**

## 5. Yayına al
```
npx wrangler@4 deploy
```
Çıktının sonunda adres yazar: `https://hafif-sayac.<alt-ad>.workers.dev`. Bu adresi uygulama oturumuna ilet; 2.0.19 mağaza derlemesi bu adresle üretilecek.

## 6. Kontrol
Yazma ucu (anahtarsız, boş gönderim):
```
curl -X POST https://hafif-sayac.<alt-ad>.workers.dev/v1/o -d '{"o":[]}'
```
Beklenen: `{"ok":0}`

Rapor (anahtarla, tarayıcıda da açılabilir):
```
https://hafif-sayac.<alt-ad>.workers.dev/v1/rapor?token=<OKUMA_ANAHTARI>
https://hafif-sayac.<alt-ad>.workers.dev/v1/rapor?token=<OKUMA_ANAHTARI>&bicim=csv
```
Anahtarsız açılınca `{"hata":"anahtar"}` dönmeli.

## 7. Kayıtların kapalı olduğunu doğrula
Cloudflare paneli → **Workers & Pages** → **hafif-sayac** → **Settings** → **Observability**:
**Workers Logs** ve **Traces** kapalı (Disabled) olmalı. (`wrangler.toml`'da kapalı; panelde de kapalı göründüğünü bir kez kontrol et.)

## 8. Saklama
Her gün 03:17'de (UTC) 13 aydan eski günlük sayılar silinir (`wrangler.toml` → `[triggers]`). Panelde **Settings → Triggers → Cron Triggers** altında görünür.

## Güncelleme ya da kapatma
- Kod değişirse: `npx wrangler@4 deploy`
- Sayımı tamamen durdurmak: panelde Worker'ı sil. Uygulama hata göstermez; gönderemediği olaylar en fazla 7 gün telefonda bekler, sonra silinir.
