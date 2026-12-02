# Uygulama oturumuna prompt: Anonim kullanım sayımı (2.0.19)

Hazırlandığı tarih: 1 Ara 2026 (reklam oturumu). Önce soruların varsa sor; kullanıcının yapması gereken hesap ve ayar işlerini ayrı liste olarak ver.

## Neden
Şu an uygulamanın nasıl kullanıldığını yalnızca Play Console ve App Store Connect'ten görüyoruz. Bu veriler 2–7 gün gecikmeli, örneklemli ve huni göstermiyor. Cevap aradığımız sorular:
- Kurulumu bitiren kaç kişi?
- Hatırlatıcıyı açan kaç kişi?
- 1., 3. ve 7. gün geri gelen kaç kişi?
- Hangi özellik ne kadar kullanılıyor?
- Ödeme ekranını kaç kişi görüyor, kaçı satın alıyor?
- Bildirimler ve yeni Özet işe yarıyor mu?

## Kesin ilkeler (pazarlıksız)
1. **Sağlık değeri asla gönderilmez:** kilo, doz, ilaç adı, yan etki şiddeti, ölçü, protein/su miktarı, hedef, BMI, rozetin kg/% değeri. Yalnızca "şu tür bir kayıt eklendi" bilgisi gönderilir.
2. **Hiçbir kimlik yok:**
   - Cihaz kimliği, reklam kimliği, kurulum kimliği, rastgele kullanıcı kimliği, e-posta, konum yok.
   - Aynı kişinin olaylarını birbirine bağlayan hiçbir alan yok.
3. **Serbest metin yok:** Tüm alanlar sabit listelerden seçilir; sunucu listede olmayan değeri reddeder.
4. **Sunucu ham olay tutmaz:** Gelen olay anında sayaçlara eklenir (gün + olay + alanlar → adet +1), ham istek saklanmaz.
   - IP adresi saklanmaz, loglanmaz.
   - Worker log'ları kapalı.
5. **Kullanıcı kapatabilir:** Ayarlar → "Anonim kullanım istatistiği" açık/kapalı.
   - Kapatınca bekleyen kuyruk silinir ve hiçbir şey gönderilmez.
   - Varsayılan: açık; kurulumdaki gizlilik notunda tek satırla belirtilir.
6. **Üçüncü taraf SDK yok.** Yalnızca uygulamanın kendi `fetch` çağrısı ve bizim sunucumuz.
7. **Web/önizleme ve test derlemeleri gönderiyorsa** platform alanı `test` olsun.

## Olaylar
Ortak alanlar (her olayda):
- `p`: `android` | `ios` | `test`
- `v`: uygulama sürümü (ör. `2.0.19`)
- `g`: kurulumdan bu yana gün; `P.since`'ten hesaplanır.
  - 0–30 arası değerler aynen gönderilir.
  - 31–60 arası `31-60`, sonrası `60+` olarak gönderilir.
- `h`: kurulum haftası, ISO hafta (ör. `2026-W49`). Kohort elde tutma hesabı için.

| Olay | Ek alanlar (yalnızca bu değerler) | Ne zaman |
|---|---|---|
| `kurulum_basladi` | — | Onboarding ilk ekran |
| `kurulum_bitti` | `igne`: evet/hayir · `hedef`: var/yok · `yedekten`: evet/hayir | "Hafif'i aç" |
| `hatirlatici_adimi` | `sonuc`: acildi / reddedildi / simdi_degil | Onboarding hatırlatıcı adımı |
| `acilis` | — | **Günde en fazla 1 kez**, uygulama ön plana gelince. 1/3/7. gün elde tutma bundan hesaplanır |
| `kayit` | `tur`: kilo / su / protein / ogun / igne / takviye / olcu / yan_etki / istah / foto / not / egzersiz · `gecmis`: evet/hayir | Kayıt kaydedilince (değer yok) |
| `bildirim_dokunus` | `grup`: ilk_hafta_0 … ilk_hafta_8 / donus / igne / takviye / su / protein / tarti / kalem / yedek / bf | Bildirime dokunup uygulama açılınca |
| `ozellik` | `ad`: pdf_rapor / paylas / gun_secici / grafik_araligi / widget_eklendi / health_connect / yedek_al / yedek_yukle / tema | İlgili eylem tamamlanınca |
| `ilk_hafta` | `madde`: tarti / hatirlatici / su / igne_protein / widget / tamam / gizlendi | Görev kartında madde tamamlanınca |
| `rozet` | `tur`: erken / kilo / seri / hedef | Kutlama ekranı açılınca (değer yok) |
| `degerlendirme` | `tetik`: rozet / en_dusuk / gun3 / ilk_igne / pdf · `yer`: otomatik / ayarlar | Pencere istenince |
| `odeme_ekrani` | `kaynak`: trialSoon / trialEnd / kilit / ayarlar / bant / diger | Paywall açılınca |
| `satin_alma` | `plan`: aylik / uc_aylik / yillik · `sonuc`: basarili / iptal / hata | Mağaza akışı bitince |
| `deneme_bitti` | — | Deneme süresi dolup ilk açılışta (tek sefer) |

## Gönderim
- Olaylar cihazda kuyruğa yazılır (en fazla 200; taşarsa en eski düşer).
- Uygulama açılışında ve arka plana geçerken tek istekle toplu gönderilir.
- Başarısızsa kuyrukta kalır; 7 günden eski olaylar silinir.
- Gönderim arayüzü asla bekletmesin, hata kullanıcıya hiç gösterilmesin.
- İstek gövdesi örneği:
  ```json
  {"o":[{"e":"kayit","p":"android","v":"2.0.19","g":3,"h":"2026-W49","tur":"su","gecmis":"hayir"}]}
  ```
- Zaman damgası gönderilmez; sunucu alış gününü (UTC+3 gün) kullanır.

## Sunucu (Cloudflare Worker + D1)
- **POST `/v1/o`:**
  - Şema doğrulaması (yalnızca izinli olay ve alan değerleri), istek başına en fazla 50 olay.
  - IP başına basit hız sınırı (bellekte, saklamadan).
  - `INSERT … ON CONFLICT DO UPDATE SET adet = adet + 1`.
  - Tablo: `sayac(gun TEXT, olay TEXT, p TEXT, v TEXT, g TEXT, h TEXT, ek TEXT, adet INTEGER, PRIMARY KEY(gun,olay,p,v,g,h,ek))`. `ek`, ek alanların sıralı `anahtar=değer` dizisi.
- **GET `/v1/rapor?token=…`:** Okuma anahtarıyla CSV ya da JSON döner. Yazma ucu anahtarsız; okuma ucu anahtarlı.
- Worker'da `console.log` yok; Observability/Logs kapalı.
- Kod repoda `sunucu/sayac/` altında, `wrangler.toml` ile.
- Kullanıcıya kurulum adımlarını yaz:
  - Cloudflare hesabı
  - `wrangler deploy`
  - D1 oluşturma
  - Okuma anahtarını secret olarak ekleme
  - Alan adı varsa `sayac.<alanadi>`; yoksa `*.workers.dev`
- **Okuma anahtarını koda ya da repoya yazma.**

## Ayarlar ve metinler
- **Ayarlar** → "Gizlilik" bölümü:
  - Anahtar: "Anonim kullanım istatistiği"
  - Alt metin: "Hangi özelliklerin kullanıldığını sayarız; kilo, doz gibi sağlık verilerin ve kimliğin asla gönderilmez."
  - Bir "Neleri sayıyoruz?" bağlantısı; kısa liste açılır.
- **Onboarding 1. ekran:** Gizlilik notu "Hesap yok · sağlık verilerin yalnızca bu cihazda" olsun. ("Verilerin yalnızca bu cihazda" artık tam doğru değil.)
- **Gizlilik politikası** (`magaza/gizlilik/`): "Anonim kullanım istatistikleri" paragrafı. İçeriği:
  - Ne gönderilir, ne gönderilmez.
  - Kimlik yok; nasıl kapatılır.
  - Sunucu konumu (Cloudflare).
  - Saklama: yalnızca günlük sayaçlar, 13 ay.
- **App Store gizlilik etiketi** (kullanıcı App Store Connect'te güncelleyecek, sen metni hazırla):
  - "Data Not Linked to You" → **Usage Data: Product Interaction**, amaç: **Analytics**.
  - Tracking yok.
- **Play Veri güvenliği formu** (kullanıcı güncelleyecek, sen cevapları hazırla):
  - Uygulama etkinliği → **Uygulama etkileşimleri**: Toplanıyor.
  - Paylaşılmıyor, isteğe bağlı (kullanıcı kapatabilir), amaç **Analiz**.
  - Aktarımda şifreli.
- Mağaza açıklamalarında "veri toplamaz" geçen yer varsa listele; "sağlık verilerin telefonunda kalır" diye düzeltilecek.

## Test
- **Tarayıcı testi (`tests/sayac.js`):**
  - Her olayın doğru alanlarla kuyruğa girdiği.
  - Hiçbir olayda sayı değeri (kg, ml, mg, g) ya da serbest metin olmadığı. Kuyruğu tara: izinli anahtar ve değer listesi dışında bir şey varsa test kalsın.
  - `acilis` olayının günde tek sefer gönderildiği.
  - Ayar kapalıyken hiçbir istek atılmadığı ve kuyruğun silindiği.
  - Ağ hatasında kuyruğun korunduğu, 7 günden eski olayların düştüğü.
- **Sunucu birim testi:**
  - İzinsiz alan ya da değer → 400.
  - Sayaç artışı.
  - IP'nin hiçbir yerde saklanmadığı.
- Mevcut testlerin hepsi geçmeli.
- Android emülatör ve iOS simülatörde uçtan uca: kurulum → olayların sunucuya ulaştığı (rapor ucundan).

## Sürüm
- 2.0.19, Android ve iOS birlikte.
- Önceki sürümdeki "ilk hafta günde en fazla 2 bildirim" fikrini de değerlendir ve bu sürüme ekle: 6. gün Plus + Haftan hazır + Tartı günü çakışmasın; öncelik Plus > tartı > haftalık özet.
- Yayına alma; önce kullanıcıya şu listeyi ver:
  - Cloudflare kurulumu
  - App Store gizlilik etiketi
  - Play Veri güvenliği formu
  - Gizlilik politikası yayını

## Sonra (bu sürümde değil)
Reklam oturumu, `/v1/rapor`'dan haftalık bir pano hazırlayacak:
- Huni: kurulum → hatırlatıcı → ilk kayıt → 1/3/7. gün → ödeme ekranı → satın alma
- Kohort elde tutma
- Özellik kullanımı
- Bildirim dokunuşları

## EK (2 Ara): Kaynak ölçümü (Instagram ve diğer bağlantılar)
Amaç: Instagram (ve ileride içerik üreticisi / TikTok) bağlantılarından kaç tıklama ve kaç kurulum geldiğini, yine kimlik toplamadan görmek.

### 1. Yönlendirme bağlantısı (Worker)
- `GET /git/<kaynak>`. `<kaynak>` izinli listeden olmalı: `instagram`, `instagram-ios`, `instagram-android`, `bio`, `uretici-1` … `uretici-10`, `tiktok`, `web`. Listede yoksa `diger` sayılır.
- Sayaç: `tiklama` olayı, alanlar `kaynak` ve `cihaz` (`ios` / `android` / `diger`; User-Agent'tan, **User-Agent saklanmaz**). IP saklanmaz.
- Yönlendirme (302):
  - **iPhone/iPad** → `https://apps.apple.com/app/id6830226671?pt=<provider token>&ct=<kaynak>`. `pt` kullanıcıdan alınacak: App Store Connect → Analytics → Campaigns.
  - **Android** → `https://play.google.com/store/apps/details?id=com.ugurbektas.hafif&referrer=utm_source%3D<kaynak>%26utm_medium%3Dlink`
  - **Diğer (masaüstü)** → `https://ubektas.github.io/...` mevcut ortak sayfa.
- Bağlantı örneği: `https://hafif-sayac.<hesap>.workers.dev/git/instagram`

### 2. Android kurulum kaynağı (Play Install Referrer)
- Google'ın küçük **Play Install Referrer** kütüphanesi (`com.android.installreferrer`) ile ilk açılışta yükleme kaynağı okunur. Analiz SDK'sı değil; yalnızca Play'in verdiği referrer metnini okur.
- `kurulum_bitti` olayına `kaynak` alanı eklenir. Değer sabit listeden:
  - `utm_source` izinli listedeyse o değer.
  - `gclid` veya `utm_source=google-play` + `utm_medium=organic` değilse ve Google Ads referrer'ı ise → `google_ads`.
  - Boş veya `organic` → `organik`.
  - Diğer her şey → `diger`.
- **Referrer metninin kendisi, gclid ve diğer parametreler gönderilmez, saklanmaz;** yalnızca sınıflandırılmış değer.
- iOS'ta karşılığı yok; iPhone kurulumları App Store Connect → Campaigns (`ct`) raporundan okunur.

### 3. Test
- `/git/instagram`: iPhone User-Agent'ı App Store'a (`ct=instagram`), Android'i Play'e (`utm_source=instagram`) yönlendiriyor mu? Sayaç artıyor mu?
- Referrer sınıflandırması birim testi: örnek referrer metinleri → beklenen `kaynak` değeri.
- Gönderilen olaylarda ham referrer veya gclid geçmediğini tarayan test.

### 4. Gizlilik metinlerine ek
- Gizlilik politikasına bir cümle: "Bağlantılarımıza tıklandığında hangi kaynaktan (ör. Instagram) gelindiği ve cihaz türü sayılır; kişisel bilgi saklanmaz."
- Play Veri güvenliği formunda değişiklik yok (uygulama etkileşimleri, anonim).

## EK 2 (2 Ara): Ayarlar'a "Instagram'da takip et" satırı
- Ayarlar'da "Hafif'i değerlendir ⭐" satırının hemen altına: **"Bizi Instagram'da takip et"**, alt metin "@hafifapp".
- Dokununca `https://www.instagram.com/hafifapp/` dış tarayıcıda/sistemde açılsın. Instagram yüklüyse uygulama açılır (iOS universal link, Android app link); yoksa web sayfası.
- Simge: sade çizgi Instagram benzeri (marka logosu kopyalanmadan) ya da mevcut "paylaş/bağlantı" simgesi.
- Anonim sayımda `ozellik` olayına `ad: instagram` değeri eklensin.
