// Hafif anonim sayım: izinli olaylar ve alan değerleri. Bu listede olmayan hiçbir şey kabul edilmez.
// Sağlık değeri (kilo, doz, ilaç, şiddet, ölçü, miktar, hedef), kimlik, zaman damgası ve serbest metin YOK.
// Uygulama (www/index.html) ve testler aynı listeyi kullanır; tests/sayac.js ikisinin uyuştuğunu denetler.

export const PLATFORM = ['android', 'ios', 'test'];
export const SURUM = /^\d{1,2}\.\d{1,2}\.\d{1,3}$/;            // ör. 2.0.19 (yalnızca sürüm biçimi)
export const HAFTA = /^20\d\d-W(0[1-9]|[1-4]\d|5[0-3])$/;      // ISO kurulum haftası, ör. 2026-W49
export const GUN_KOVA = ['31-60', '60+'];                       // 0–30 tam sayı, sonrası kova

const EH = ['evet', 'hayir'];
/* bağlantı kaynakları (/git/<kaynak> ve Android kurulum kaynağı): yalnızca bu adlar; başka her şey "diger" */
export const KAYNAKLAR = ['instagram', 'instagram-ios', 'instagram-android', 'bio', ...Array.from({ length: 10 }, (_, i) => 'uretici-' + (i + 1)), 'tiktok', 'web', 'google-arama', 'google-uk', 'google-us', 'apple-uk', 'apple-us', 'meta-uk'];
export const KURULUM_KAYNAK = [...KAYNAKLAR, 'google_ads', 'organik', 'diger'];
const ILK_HAFTA_GRUP = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => 'ilk_hafta_' + n);

// olay → { alan: [izinli değerler] }; "?" ile başlayan alan isteğe bağlı
export const OLAYLAR = {
  kurulum_basladi: {},
  kurulum_bitti: { igne: EH, hedef: ['var', 'yok'], yedekten: EH, '?kaynak': KURULUM_KAYNAK },   // kaynak yalnızca Android (Play kurulum kaynağı, sınıflandırılmış)
  hatirlatici_adimi: { sonuc: ['acildi', 'reddedildi', 'simdi_degil'] },
  acilis: {},
  kayit: { tur: ['kilo', 'su', 'protein', 'ogun', 'igne', 'takviye', 'olcu', 'yan_etki', 'istah', 'foto', 'not', 'egzersiz'], gecmis: EH },
  bildirim_dokunus: { grup: [...ILK_HAFTA_GRUP, 'donus', 'igne', 'takviye', 'su', 'protein', 'tarti', 'haftalik', 'kalem', 'yedek', 'bf'] },
  ozellik: { ad: ['pdf_rapor', 'paylas', 'gun_secici', 'grafik_araligi', 'widget_eklendi', 'health_connect', 'yedek_al', 'yedek_yukle', 'tema', 'instagram', 'dil', 'geri_bildirim'] },
  ilk_hafta: { madde: ['tarti', 'hatirlatici', 'su', 'igne_protein', 'widget', 'tamam', 'gizlendi'] },
  rozet: { tur: ['erken', 'kilo', 'seri', 'hedef'] },
  degerlendirme: { '?tetik': ['rozet', 'en_dusuk', 'gun3', 'ilk_igne', 'pdf'], yer: ['otomatik', 'ayarlar'] },
  odeme_ekrani: { kaynak: ['trialSoon', 'trialEnd', 'kilit', 'ayarlar', 'bant', 'onboarding', 'diger'] },
  satin_alma: { plan: ['aylik', 'uc_aylik', 'yillik'], sonuc: ['basarili', 'iptal', 'hata'], '?teklif': ['deneme', 'yok'] },
  deneme_basladi: { plan: ['yillik'] },
  deneme_bitti: {}
};

const ORTAK = ['e', 'p', 'v', 'g', 'h'];
export const DIL = ['tr', 'en'];   // ortak, isteğe bağlı (2.0.20+)

/** Tek olayı doğrular. Geçerliyse { olay, p, v, g, h, ek } döner; değilse hata metni (string). */
export function dogrula(o) {
  if (!o || typeof o !== 'object' || Array.isArray(o)) return 'olay nesne değil';
  const tanim = OLAYLAR[o.e];
  if (!tanim || !Object.prototype.hasOwnProperty.call(OLAYLAR, o.e)) return 'bilinmeyen olay';
  if (!PLATFORM.includes(o.p)) return 'platform';
  if (typeof o.v !== 'string' || !SURUM.test(o.v)) return 'sürüm';
  if (!(Number.isInteger(o.g) && o.g >= 0 && o.g <= 30) && !GUN_KOVA.includes(o.g)) return 'gün';
  if (typeof o.h !== 'string' || !HAFTA.test(o.h)) return 'hafta';
  const ek = [];
  if ('dil' in o) { if (!DIL.includes(o.dil)) return 'izinsiz değer: dil'; ek.push('dil=' + o.dil); }
  for (const [ham, izin] of Object.entries(tanim)) {
    const ad = ham.replace(/^\?/, ''), ist = ham.startsWith('?');
    if (!(ad in o)) { if (ist) continue; return 'eksik alan: ' + ad; }
    if (!izin.includes(o[ad])) return 'izinsiz değer: ' + ad;
    ek.push(ad + '=' + o[ad]);
  }
  const izinli = new Set([...ORTAK, 'dil', ...Object.keys(tanim).map(k => k.replace(/^\?/, ''))]);
  for (const k of Object.keys(o)) if (!izinli.has(k)) return 'izinsiz alan: ' + k;
  ek.sort();
  return { olay: o.e, p: o.p, v: o.v, g: String(o.g), h: o.h, ek: ek.join('&') };
}
