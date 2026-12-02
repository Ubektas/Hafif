# 2.0.19 anonim sayım – mağaza gizlilik formları ve metin değişiklikleri

## App Store Connect → App Privacy (Uygulama Gizliliği)
App Store Connect → Hafif → **App Privacy** → **Data Types** → **Edit**:
1. **Usage Data** başlığı altında yalnızca **Product Interaction**'ı işaretle → Next.
   (Diğer hiçbir veri türü işaretlenmez: Health & Fitness, Identifiers, Location, Diagnostics vb. **yok**.)
2. Product Interaction için:
   - **How is this data used?** → yalnızca **Analytics**.
   - **Is this data linked to the user's identity?** → **No**.
   - **Is this data used for tracking?** → **No**.
3. **Publish**. Sonuçta "Data Not Linked to You → Usage Data" görünür; "Data Used to Track You" boş kalır.

## Play Console → Uygulama içeriği → Veri güvenliği
**Veri toplama ve güvenlik**:
- Uygulamanız gerekli kullanıcı veri türlerinden herhangi birini topluyor veya paylaşıyor mu? → **Evet**
- Toplanan tüm kullanıcı verileri aktarım sırasında şifreleniyor mu? → **Evet**
- Kullanıcıların verilerinin silinmesini isteyebileceği bir yol sağlıyor musunuz? → **Hayır** (toplanan veri kimseye bağlı değil; sayaçlar 13 ay sonra kendiliğinden silinir. Form bu soruyu zorunlu tutarsa "Evet" deyip uygulama içi kapatma anahtarını ve gizlilik politikasını gösterebilirsin.)

**Veri türleri** → yalnızca **Uygulama etkinliği** → **Uygulama etkileşimleri**:
- Toplanıyor: **Evet** · Paylaşılıyor: **Hayır**
- Geçici olarak mı işleniyor? → **Hayır** (günlük sayaçlar 13 ay tutulur)
- Toplama zorunlu mu, isteğe bağlı mı? → **Kullanıcılar bu verinin toplanıp toplanmayacağını seçebilir** (Ayarlar'dan kapatılabilir)
- Neden toplanıyor? → yalnızca **Analiz**

Diğer bütün türler (Konum, Kişisel bilgiler, Sağlık ve fitness, Uygulama bilgisi ve performansı, Cihaz kimlikleri vb.) **işaretlenmez**: sağlık verisi telefondan çıkmaz, kimlik ve çökme raporu yok.

## Mağaza açıklamalarında değişecek satırlar
| Dosya / yer | Şu an | Yeni |
|---|---|---|
| Play tam açıklama, App Store açıklaması (`magaza/aciklama.md` 76–77, `magaza/app-store.md` 84–85, `magaza/play-aciklama-yapistir.txt` 72–73) | • Hesap yok; tüm veriler yalnızca telefonunda saklanır<br>• Reklam yok, takip yok, veri toplama yok; internetsiz çalışır | • Hesap yok; sağlık verilerin yalnızca telefonunda saklanır<br>• Reklam yok, takip yok; internetsiz çalışır. Hangi özelliklerin kullanıldığını anonim olarak sayarız, Ayarlar'dan kapatılabilir |
| Play tam açıklama ve App Store açıklaması 1. paragraf | Hesap yok, veriler yalnızca telefonunda. | Hesap yok, sağlık verilerin yalnızca telefonunda. |
| Play kısa açıklama (`magaza/play-aciklama-yapistir.txt` 3; Play'de bu kullanılıyorsa) | GLP-1 iğne, kilo, protein ve su takibi. Hesap yok, veri telefonunda. | GLP-1 iğne, kilo, protein ve su takibi. Hesap yok, sağlık verin telefonunda. (76/80) |
| App Store tanıtım metni (`magaza/app-store.md` 18) | …Hesap yok; verilerin yalnızca telefonunda. | …Hesap yok; sağlık verilerin yalnızca telefonunda. |
| `magaza/kapali-test-rehberi.md` 46 (iç not) | Hafif hiçbir veriyi cihazdan dışarı göndermediği için … veri toplamaz | Güncel değil; Veri güvenliği formu yukarıdaki gibi |

## Gizlilik politikası
`magaza/gizlilik/index.html` güncellendi ("Anonim kullanım istatistikleri" bölümü, Kısaca, saklama, paylaşım, silme, izinler; tarih 1 Aralık 2026).
Yayını: `Ubektas/hafif-gizlilik` reposundaki `index.html` bu dosyayla değiştirilir (GitHub Pages birkaç dakikada yayınlar).
**Uygulama 2.0.19 mağazaya gönderilmeden önce yayında olmalı.**

## Kaynak ölçümü (EK)
- **Instagram biyografisine konacak bağlantı:** `https://hafif-sayac.<alt-ad>.workers.dev/git/instagram`. iPhone'dan tıklayan App Store'a, Android'den tıklayan Play'e, bilgisayardan tıklayan indirme sayfasına gider.
- Diğer kaynaklar için aynı bağlantının sonu değişir: `/git/bio`, `/git/tiktok`, `/git/uretici-1` … `/git/uretici-10`, `/git/web`, `/git/instagram-ios`, `/git/instagram-android`.
- **iPhone kurulum kaynağı:** App Store Connect → Analytics → Acquisition → Campaigns raporunda "instagram" kampanyası olarak görünür. Bunun için Apple "provider token" (`pt`) değeri `wrangler.toml` → `APPLE_PT`'ye yazılır.
- **Play Veri güvenliği formu:** değişiklik yok. Kurulum kaynağı yine "Uygulama etkileşimleri" kapsamında, anonim ve sınıflandırılmış.
- **App Store gizlilik etiketi:** değişiklik yok (iPhone'da kurulum kaynağı okunmuyor).
