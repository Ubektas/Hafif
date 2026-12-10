import Foundation
import SwiftUI
import WidgetKit

/// Uygulama ile widget arasındaki ortak alan. Uygulama widget.json'u buraya kopyalar, widget buradan okur.
enum HafifOrtak {
    static let grup = "group.com.ugurbektas.hafif"
    static var klasor: URL? { FileManager.default.containerURL(forSecurityApplicationGroupIdentifier: grup) }
    static var dosya: URL? { klasor?.appendingPathComponent("widget.json") }
    static var ayar: UserDefaults? { UserDefaults(suiteName: grup) }
}

/// Uygulamanın widgetData() ile yazdığı JSON'un widget'ların kullandığı kısmı.
struct WVeri: Codable {
    struct Siradaki: Codable { var ts: Double; var dose: String?; var site: String? }
    struct Gun: Codable { var w: Double?; var wg: Double?; var p: Double?; var pg: Double?; var st: Double?; var sg: Double? }
    struct Kilo: Codable { var cur: Double; var change: Double; var goal: Double?; var left: Double?; var pct: Double?; var pts: [[Double]]?; var perWeek: Double? }
    var date: String?
    var shots: Bool?
    var next: Siradaki?
    var day: Gun?
    var w: Kilo?
    /// Pano için: saate göre öğün önerileri (k/o/a) ve 7 günlük takviye vakitleri
    struct Yemek: Codable { var id: String?; var s: String?; var g: Double? }
    struct Vakit: Codable { var n: String?; var t: String?; var done: Double?; var of: Double? }
    struct TGun: Codable { var d: String?; var s: [Vakit]? }
    var meals: [String: [Yemek]]? = nil
    var supp: [TGun]? = nil
    /// Plus (ya da deneme) bitiş anı, ms. Geçtiyse widget'lar kilitli (Android'deki gibi). Yoksa açık sayılır.
    var plusUntil: Double? = nil
    /// 2.0.20: dil ve birim (uygulama İngilizceyse)
    var dil: String? = nil
    var reg: String? = nil
    var lb: Bool? = nil
    var oz: Bool? = nil

    static func oku() -> WVeri? {
        guard let u = HafifOrtak.dosya, let d = try? Data(contentsOf: u) else { return nil }
        let v = try? JSONDecoder().decode(WVeri.self, from: d)
        Dil.ayarla(v)
        return v
    }

    /// Gün değiştiyse günlük değerler sıfırdan başlar.
    func gun(_ an: Date) -> Gun {
        guard let day = day, date == WVeri.gunAdi(an) else {
            return Gun(w: 0, wg: day?.wg ?? 2500, p: 0, pg: day?.pg ?? 100, st: nil, sg: day?.sg ?? 7500)
        }
        return day
    }

    static func gunAdi(_ d: Date) -> String {
        let f = DateFormatter(); f.calendar = Calendar(identifier: .gregorian); f.locale = Locale(identifier: "en_US_POSIX"); f.dateFormat = "yyyy-MM-dd"
        return f.string(from: d)
    }
}

struct HEntry: TimelineEntry {
    let date: Date
    let v: WVeri?
}

struct HSaglayici: TimelineProvider {
    func placeholder(in context: Context) -> HEntry { HEntry(date: Date(), v: Ornek.normal) }
    func getSnapshot(in context: Context, completion: @escaping (HEntry) -> Void) {
        completion(HEntry(date: Date(), v: context.isPreview ? (WVeri.oku() ?? Ornek.normal) : WVeri.oku()))
    }
    func getTimeline(in context: Context, completion: @escaping (Timeline<HEntry>) -> Void) {
        let now = Date(), v = WVeri.oku()
        let cal = Calendar.current
        let gece = cal.startOfDay(for: cal.date(byAdding: .day, value: 1, to: now)!)
        var e = [HEntry(date: now, v: v), HEntry(date: gece.addingTimeInterval(5), v: v)]
        // iğne günü geçince sayaç değişsin
        if let ts = v?.next?.ts { let t = Date(timeIntervalSince1970: ts / 1000); if t > now && t < gece { e.insert(HEntry(date: t.addingTimeInterval(60), v: v), at: 1) } }
        // deneme bugün bitiyorsa o anda kilitlensin
        if let pu = v?.plusUntil { let t = Date(timeIntervalSince1970: pu / 1000); if t > now && t < gece { e.append(HEntry(date: t.addingTimeInterval(5), v: v)); e.sort { $0.date < $1.date } } }
        completion(Timeline(entries: e, policy: .after(gece.addingTimeInterval(60))))
    }
}

/// Önizleme ve boyut kontrolü için örnek değerler (uygulamada veri yokken widget galerisinde de bunlar görünür).
enum Ornek {
    static func an(_ g: Int, _ s: Int, _ d: Int) -> Double {
        let cal = Calendar.current
        let t = cal.date(bySettingHour: s, minute: d, second: 0, of: cal.date(byAdding: .day, value: g, to: Date())!)!
        return t.timeIntervalSince1970 * 1000
    }
    static var normal: WVeri {
        WVeri(date: WVeri.gunAdi(Date()), shots: true, next: .init(ts: an(5, 9, 0), dose: "7,5", site: "karın (sol)"),
              day: .init(w: 1750, wg: 2500, p: 74, pg: 120, st: 6240, sg: 7500),
              w: .init(cur: 88.6, change: -3.8, goal: 82, left: 6.6, pct: 37, pts: [[0, 91.2], [4, 90.6], [8, 90.1], [12, 89.8], [16, 89.4], [20, 89.1], [24, 88.9], [29, 88.6]], perWeek: -0.6),
              meals: ["k": [.init(id: "menemen", s: "Menemen", g: 19)], "o": [.init(id: "tavuk", s: "Izgara tavuk", g: 35)], "a": [.init(id: "mercimek", s: "Mercimek çorbası", g: 12)]],
              supp: [.init(d: WVeri.gunAdi(Date()), s: [.init(n: "Sabah", t: "07:30", done: 1, of: 1), .init(n: "Akşam", t: "19:00", done: 0, of: 2)])])
    }
    /// iğne kullanmayan: sıradaki iğne yok, Pano'da iğne kartı yerine Ne yesem? önerisi
    /// Plus/deneme bitmiş: widget kilitli görünür
    static var kilitli: WVeri { var v = normal; v.plusUntil = (Date().timeIntervalSince1970 - 86400) * 1000; return v }
    static var ignesiz: WVeri { var v = normal; v.shots = false; v.next = nil; return v }
    static var uzun: WVeri {
        WVeri(date: WVeri.gunAdi(Date()), shots: true, next: .init(ts: an(12, 21, 45), dose: "12,5", site: "uyluk (sağ)"),
              day: .init(w: 3250, wg: 4000, p: 118, pg: 160, st: 14820, sg: 12000),
              w: .init(cur: 124.8, change: -18.6, goal: 95, left: 29.8, pct: 38, pts: [[0, 129.4], [6, 128.2], [12, 127.0], [18, 126.1], [24, 125.3], [29, 124.8]], perWeek: -0.9),
              meals: ["k": [.init(id: "yulaf", s: "Yoğurtlu yulaf ve ceviz", g: 25)], "o": [.init(id: "kofte", s: "Izgara köfte ve bulgur pilavı", g: 32)], "a": [.init(id: "somon", s: "Fırında somon ve salata", g: 34)]],
              supp: [.init(d: WVeri.gunAdi(Date()), s: [.init(n: "Gece", t: "22:30", done: 0, of: 12)])])
    }
}


/// Widget dili (2.0.20). Uygulama İngilizceyse widget.json'da dil = "en" gelir; çizilen her metin Dil.t'den geçer.
/// Kilo değerleri lb seçiliyse uygulama tarafından lb yazılır; burada yalnızca "kg" etiketi "lb", su fl oz olur.
enum Dil {
    static var en = false, lb = false, oz = false, us = false
    /// Uygulamanın dili: tr, en, de, fr, es
    static var dil = "tr"

    /// Almanca, Fransızca, İspanyolca (widget-dil.json'dan üretildi). {AD} = uygulama adı
    static let AD: [String: String] = ["de": "Leicht", "fr": "Léger", "es": "Ligero"]
    static let YENI: [String: String] = ["de": "Nächste Spritze: ", "fr": "Prochaine injection : ", "es": "Próxima inyección: "]
    static let MD: [String: [String: String]] = [
        "de": [
            "Hafif bir şey": "Etwas Leichtes", "Kahvaltı": "Frühstück", "Öğle": "Mittag", "Akşam": "Abend",
            "bugünkü hedef tamam": "Tagesziel erreicht", "bugünkü hedef": "Tagesziel", "bugünkü tartın": "heutiges Wiegen", "kg başından": "kg seit Start",
            "kg bu ay": "kg diesen Monat", "kg kaldı": "kg noch", "g kaldı": "g übrig", "adım kaldı": "Schritte übrig",
            "bardak": "Gläser", "takviye": "Supplemente", "daha": "mehr", "kaldı": "übrig",
            "bugün": "heute", "Bugün": "Heute", "yarın": "morgen", "Yarın": "Morgen",
            "gecikti": "überfällig", "Gecikti": "Überfällig", "gün": "Tage", "adım": "Schritte",
            "Hafif'i bir kez aç": "Öffne {AD} einmal", "widget verileri hazırlansın": "damit dein Widget bereit ist", "Ekle": "Hinzufügen", "+ Ekle": "+ Hinzufügen",
            "iğne günü": "Spritzentag", "Döngü": "Zyklus", "Henüz iğne yok": "Noch keine Spritze", "ilk iğneni Hafif'e ekle": "trag deine erste Spritze in {AD} ein",
            "İğne takibi kapalı": "Spritzen-Tracking aus", "Ayarlar'dan açabilirsin": "schalte es in den Einstellungen ein", "{n} gün": "{n} Tage", "1 gün": "1 Tag",
            "sıradaki iğne": "nächste Spritze", "Sıradaki iğne": "Nächste Spritze", "Protein": "Protein", "Su": "Wasser",
            "Adım": "Schritte", "tamam": "erledigt", "Tamam": "Erledigt", "{n} bardak": "{n} Gläser",
            "1 bardak": "1 Glas", "{n} g kaldı": "{n} g übrig", "{n} kaldı": "noch {n}", "Kilo": "Gewicht",
            "İlk tartını gir": "Trag dein erstes Gewicht ein", "dokun, kilonu ekle": "tippe und trag dein Gewicht ein", "{n} kg başından": "{n} kg seit Start", "İlk adımlar": "Erste Schritte",
            "Doğru yolda": "Auf Kurs", "Biraz yükseldi": "Etwas gestiegen", "Yerinde sayıyor": "Stabil", "hedefindesin": "du bist am Ziel",
            "{n} kg bu ay": "{n} kg diesen Monat", "Grafik için 2 tartı": "2× wiegen fürs Diagramm", "tartıların geldikçe çizilir": "wächst mit jedem Wiegen", "Son 30 gün": "Letzte 30 Tage",
            "Hedef kilonu belirle": "Leg dein Zielgewicht fest", "Ayarlar'dan ekleyebilirsin": "füge es in den Einstellungen hinzu", "Hedefindesin": "Am Ziel", "{n} kg kaldı": "noch {n} kg",
            "Hedef": "Ziel", "hedef": "Ziel", "hedefe": "zum Ziel", "+1 bardak": "+1 Glas",
            "+2 bardak": "+2 Gläser", "Adımlarını bağla": "Verbinde deine Schritte", "Health Connect ile": "mit Health Connect", "{n} adım kaldı": "noch {n} Schritte",
            "Bugün takviye yok": "Heute keine Supplemente", "programını Hafif'te kur": "richte deinen Plan in {AD} ein", "Takviye": "Supplemente", "Takviyeler": "Supplemente",
            "Hepsi alındı": "Alle genommen", "Hepsini aldım": "Alle eingenommen", "bugün {n}": "heute {n}", "Bugün {n}": "Heute {n}",
            "+{n} daha": "+{n} mehr", "Hafif'i açınca yenilenir": "lädt neu, wenn du {AD} öffnest", "öneriler hazırlansın": "damit Ideen bereitstehen", "Bugünkü protein tamam": "Protein für heute erreicht",
            "yarın yeni önerilerle": "morgen neue Ideen", "Öneri yok": "Noch keine Ideen", "Ne yesem?": "Was soll ich essen?", "kilo yolun burada görünecek": "dein Gewichtsverlauf erscheint hier",
            "bağla": "verbinden", "Kilo gir": "Gewicht eintragen", "Abone olunca açılır": "Mit Plus verfügbar", "Plus'a geç": "Hol dir Plus",
            "+ {n} ml su": "+ {n} ml Wasser", "+ Protein": "+ Protein", "Son doz · yeni kalem": "Letzte Dosis · neuer Pen", "Kalem bitti": "Pen leer",
            "İğne zamanı geçti. Yaptıysan Hafif'e eklemeyi unutma.": "Spritzenzeit ist vorbei. Wenn du sie gesetzt hast, trag sie in {AD} ein.", "{n} takviye": "{n} Supplemente", "1 takviye": "1 Supplement", "Diğer": "Sonstiges",
            "{n} gün sonra": "in {n} Tagen", "gün sonra": "Tage übrig", "Sıradaki iğne yok": "Keine Spritze geplant", "İğne": "Spritze",
            "Hafif": "{AD}", "+ 250 ml su": "+ 250 ml Wasser", "Hafif Plus'ta": "In {AD} Plus", "Hafif'te iğne ekleyince burada görünür": "Erscheint hier, sobald du in {AD} eine Spritze einträgst",
            "Hedef belirlenmedi": "Kein Ziel festgelegt", "Hedef tamam": "Ziel erreicht", "Hedefe ulaştın": "Du hast dein Ziel erreicht", "Widget'lar Plus'ta": "Widgets mit Plus",
            "tamam ✓": "erledigt ✓", "öneriler Günlük'te": "Ideen unter „Täglich“", "Hedefe ": "Zum Ziel ", " civarı": "",
            "{n} bardak kaldı": "noch {n} Gläser", "1 bardak kaldı": "noch 1 Glas", "bugün {n}/{n}": "heute {n}/{n}", "Hedefe {n} kg": "noch {n} kg zum Ziel",
            "Kilo · {n} kg": "Gewicht · {n} kg", "Hedef {n} kg · {n} kaldı": "Ziel {n} kg · noch {n}", "+{n} g protein": "+{n} g Protein", "Protein, su ve adım bir arada.": "Protein, Wasser und Schritte auf einen Blick.",
            "Kaç gün kaldı, doz ve bölge.": "Resttage, Dosis und Stelle.", "Güncel kilo, değişim ve hedefe kalan.": "Aktuelles Gewicht, Verlauf und Rest bis zum Ziel.", "Bardaklar ve tek dokunuşla su.": "Gläser und Wasser mit einem Tippen.", "Pano": "Übersicht",
            "Kilo yolun, bugünün ve sıradakiler tek yerde.": "Dein Gewichtsverlauf, heute und als Nächstes an einem Ort.", "Pano · Koyu": "Übersicht · Dunkel", "Kilo yolun, bugünün ve sıradakiler tek yerde; koyu renkte.": "Dein Gewichtsverlauf, heute und als Nächstes an einem Ort; dunkel.",
        ],
        "fr": [
            "Hafif bir şey": "Un plat léger", "Kahvaltı": "Petit-déj", "Öğle": "Déjeuner", "Akşam": "Dîner",
            "bugünkü hedef tamam": "objectif du jour atteint", "bugünkü hedef": "objectif du jour", "bugünkü tartın": "pesée du jour", "kg başından": "kg depuis le début",
            "kg bu ay": "kg ce mois-ci", "kg kaldı": "kg restants", "g kaldı": "g restants", "adım kaldı": "pas restants",
            "bardak": "verres", "takviye": "compléments", "daha": "de plus", "kaldı": "restants",
            "bugün": "aujourd'hui", "Bugün": "Aujourd'hui", "yarın": "demain", "Yarın": "Demain",
            "gecikti": "en retard", "Gecikti": "En retard", "gün": "jours", "adım": "pas",
            "Hafif'i bir kez aç": "Ouvre {AD} une fois", "widget verileri hazırlansın": "pour préparer ton widget", "Ekle": "Ajouter", "+ Ekle": "+ Ajouter",
            "iğne günü": "jour d'injection", "Döngü": "Cycle", "Henüz iğne yok": "Aucune injection", "ilk iğneni Hafif'e ekle": "ajoute ta 1re injection dans {AD}",
            "İğne takibi kapalı": "Injections désactivées", "Ayarlar'dan açabilirsin": "active-le dans Réglages", "{n} gün": "{n} jours", "1 gün": "1 jour",
            "sıradaki iğne": "prochaine injection", "Sıradaki iğne": "Prochaine injection", "Protein": "Protéines", "Su": "Eau",
            "Adım": "Pas", "tamam": "fait", "Tamam": "Fait", "{n} bardak": "{n} verres",
            "1 bardak": "1 verre", "{n} g kaldı": "{n} g restants", "{n} kaldı": "{n} restants", "Kilo": "Poids",
            "İlk tartını gir": "Saisis ta première pesée", "dokun, kilonu ekle": "touche pour ajouter ton poids", "{n} kg başından": "{n} kg depuis le début", "İlk adımlar": "Premiers pas",
            "Doğru yolda": "Sur la bonne voie", "Biraz yükseldi": "Un peu en hausse", "Yerinde sayıyor": "Stable", "hedefindesin": "objectif atteint",
            "{n} kg bu ay": "{n} kg ce mois-ci", "Grafik için 2 tartı": "2 pesées pour un graphique", "tartıların geldikçe çizilir": "se dessine au fil des pesées", "Son 30 gün": "30 derniers jours",
            "Hedef kilonu belirle": "Définis ton poids cible", "Ayarlar'dan ekleyebilirsin": "ajoute-le dans Réglages", "Hedefindesin": "Objectif atteint", "{n} kg kaldı": "encore {n} kg",
            "Hedef": "Objectif", "hedef": "objectif", "hedefe": "jusqu'à l'objectif", "+1 bardak": "+1 verre",
            "+2 bardak": "+2 verres", "Adımlarını bağla": "Connecte tes pas", "Health Connect ile": "avec Health Connect", "{n} adım kaldı": "encore {n} pas",
            "Bugün takviye yok": "Aucun complément aujourd'hui", "programını Hafif'te kur": "crée ton programme dans {AD}", "Takviye": "Compléments", "Takviyeler": "Compléments",
            "Hepsi alındı": "Tout est pris", "Hepsini aldım": "J'ai tout pris", "bugün {n}": "aujourd'hui {n}", "Bugün {n}": "Aujourd'hui {n}",
            "+{n} daha": "+{n} autres", "Hafif'i açınca yenilenir": "se met à jour à l'ouverture de {AD}", "öneriler hazırlansın": "pour préparer des idées", "Bugünkü protein tamam": "Protéines du jour atteintes",
            "yarın yeni önerilerle": "nouvelles idées demain", "Öneri yok": "Pas encore d'idées", "Ne yesem?": "Que manger ?", "kilo yolun burada görünecek": "ton parcours de poids s'affichera ici",
            "bağla": "connecter", "Kilo gir": "Saisir le poids", "Abone olunca açılır": "Débloqué avec Plus", "Plus'a geç": "Passe à Plus",
            "+ {n} ml su": "+ {n} ml d'eau", "+ Protein": "+ Protéines", "Son doz · yeni kalem": "Dernière dose · nouveau stylo", "Kalem bitti": "Stylo vide",
            "İğne zamanı geçti. Yaptıysan Hafif'e eklemeyi unutma.": "L'heure de l'injection est passée. Si tu l'as faite, ajoute-la dans {AD}.", "{n} takviye": "{n} compléments", "1 takviye": "1 complément", "Diğer": "Autre",
            "{n} gün sonra": "dans {n} jours", "gün sonra": "jours restants", "Sıradaki iğne yok": "Aucune injection prévue", "İğne": "Injection",
            "Hafif": "{AD}", "+ 250 ml su": "+ 250 ml d'eau", "Hafif Plus'ta": "Dans {AD} Plus", "Hafif'te iğne ekleyince burada görünür": "S'affiche ici quand tu ajoutes une injection dans {AD}",
            "Hedef belirlenmedi": "Aucun objectif défini", "Hedef tamam": "Objectif atteint", "Hedefe ulaştın": "Tu as atteint ton objectif", "Widget'lar Plus'ta": "Widgets avec Plus",
            "tamam ✓": "fait ✓", "öneriler Günlük'te": "idées dans « Quotidien »", "Hedefe ": "Objectif ", " civarı": "",
            "{n} bardak kaldı": "encore {n} verres", "1 bardak kaldı": "encore 1 verre", "bugün {n}/{n}": "aujourd'hui {n}/{n}", "Hedefe {n} kg": "{n} kg avant l'objectif",
            "Kilo · {n} kg": "Poids · {n} kg", "Hedef {n} kg · {n} kaldı": "Objectif {n} kg · encore {n}", "+{n} g protein": "+{n} g de protéines", "Protein, su ve adım bir arada.": "Protéines, eau et pas réunis.",
            "Kaç gün kaldı, doz ve bölge.": "Jours restants, dose et site.", "Güncel kilo, değişim ve hedefe kalan.": "Poids actuel, évolution et reste jusqu'à l'objectif.", "Bardaklar ve tek dokunuşla su.": "Verres et eau en une touche.", "Pano": "Tableau",
            "Kilo yolun, bugünün ve sıradakiler tek yerde.": "Ton parcours, ta journée et la suite au même endroit.", "Pano · Koyu": "Tableau · Sombre", "Kilo yolun, bugünün ve sıradakiler tek yerde; koyu renkte.": "Ton parcours, ta journée et la suite au même endroit ; en sombre.",
        ],
        "es": [
            "Hafif bir şey": "Algo ligero", "Kahvaltı": "Desayuno", "Öğle": "Almuerzo", "Akşam": "Cena",
            "bugünkü hedef tamam": "meta de hoy lograda", "bugünkü hedef": "meta de hoy", "bugünkü tartın": "pesaje de hoy", "kg başından": "kg desde el inicio",
            "kg bu ay": "kg este mes", "kg kaldı": "kg restantes", "g kaldı": "g restantes", "adım kaldı": "pasos restantes",
            "bardak": "vasos", "takviye": "suplementos", "daha": "más", "kaldı": "restantes",
            "bugün": "hoy", "Bugün": "Hoy", "yarın": "mañana", "Yarın": "Mañana",
            "gecikti": "con retraso", "Gecikti": "Con retraso", "gün": "días", "adım": "pasos",
            "Hafif'i bir kez aç": "Abre {AD} una vez", "widget verileri hazırlansın": "para preparar tu widget", "Ekle": "Añadir", "+ Ekle": "+ Añadir",
            "iğne günü": "día de inyección", "Döngü": "Ciclo", "Henüz iğne yok": "Sin inyecciones aún", "ilk iğneni Hafif'e ekle": "añade tu primera inyección en {AD}",
            "İğne takibi kapalı": "Inyecciones desactivadas", "Ayarlar'dan açabilirsin": "actívalo en Ajustes", "{n} gün": "{n} días", "1 gün": "1 día",
            "sıradaki iğne": "próxima inyección", "Sıradaki iğne": "Próxima inyección", "Protein": "Proteína", "Su": "Agua",
            "Adım": "Pasos", "tamam": "listo", "Tamam": "Listo", "{n} bardak": "{n} vasos",
            "1 bardak": "1 vaso", "{n} g kaldı": "{n} g restantes", "{n} kaldı": "quedan {n}", "Kilo": "Peso",
            "İlk tartını gir": "Registra tu primer pesaje", "dokun, kilonu ekle": "toca para añadir tu peso", "{n} kg başından": "{n} kg desde el inicio", "İlk adımlar": "Primeros pasos",
            "Doğru yolda": "Por buen camino", "Biraz yükseldi": "Subió un poco", "Yerinde sayıyor": "Estable", "hedefindesin": "estás en tu meta",
            "{n} kg bu ay": "{n} kg este mes", "Grafik için 2 tartı": "2 pesajes para un gráfico", "tartıların geldikçe çizilir": "se dibuja al pesarte", "Son 30 gün": "Últimos 30 días",
            "Hedef kilonu belirle": "Fija tu peso objetivo", "Ayarlar'dan ekleyebilirsin": "añádelo en Ajustes", "Hedefindesin": "En tu meta", "{n} kg kaldı": "faltan {n} kg",
            "Hedef": "Meta", "hedef": "meta", "hedefe": "hasta la meta", "+1 bardak": "+1 vaso",
            "+2 bardak": "+2 vasos", "Adımlarını bağla": "Conecta tus pasos", "Health Connect ile": "con Health Connect", "{n} adım kaldı": "faltan {n} pasos",
            "Bugün takviye yok": "Hoy sin suplementos", "programını Hafif'te kur": "configura tu plan en {AD}", "Takviye": "Suplementos", "Takviyeler": "Suplementos",
            "Hepsi alındı": "Todo tomado", "Hepsini aldım": "Los tomé todos", "bugün {n}": "hoy {n}", "Bugün {n}": "Hoy {n}",
            "+{n} daha": "+{n} más", "Hafif'i açınca yenilenir": "se actualiza al abrir {AD}", "öneriler hazırlansın": "para preparar ideas", "Bugünkü protein tamam": "Proteína de hoy lista",
            "yarın yeni önerilerle": "nuevas ideas mañana", "Öneri yok": "Aún sin ideas", "Ne yesem?": "¿Qué como?", "kilo yolun burada görünecek": "tu evolución de peso aparecerá aquí",
            "bağla": "conectar", "Kilo gir": "Anotar peso", "Abone olunca açılır": "Se desbloquea con Plus", "Plus'a geç": "Hazte Plus",
            "+ {n} ml su": "+ {n} ml de agua", "+ Protein": "+ Proteína", "Son doz · yeni kalem": "Última dosis · pluma nueva", "Kalem bitti": "Pluma vacía",
            "İğne zamanı geçti. Yaptıysan Hafif'e eklemeyi unutma.": "Ya pasó la hora de la inyección. Si te la pusiste, anótala en {AD}.", "{n} takviye": "{n} suplementos", "1 takviye": "1 suplemento", "Diğer": "Otro",
            "{n} gün sonra": "en {n} días", "gün sonra": "días restantes", "Sıradaki iğne yok": "Ninguna inyección prevista", "İğne": "Inyección",
            "Hafif": "{AD}", "+ 250 ml su": "+ 250 ml de agua", "Hafif Plus'ta": "En {AD} Plus", "Hafif'te iğne ekleyince burada görünür": "Aparece aquí al añadir una inyección en {AD}",
            "Hedef belirlenmedi": "Sin meta fijada", "Hedef tamam": "Meta lograda", "Hedefe ulaştın": "Alcanzaste tu meta", "Widget'lar Plus'ta": "Widgets con Plus",
            "tamam ✓": "listo ✓", "öneriler Günlük'te": "ideas en Diario", "Hedefe ": "Meta ", " civarı": "",
            "{n} bardak kaldı": "faltan {n} vasos", "1 bardak kaldı": "falta 1 vaso", "bugün {n}/{n}": "hoy {n}/{n}", "Hedefe {n} kg": "{n} kg para la meta",
            "Kilo · {n} kg": "Peso · {n} kg", "Hedef {n} kg · {n} kaldı": "Meta {n} kg · faltan {n}", "+{n} g protein": "+{n} g de proteína", "Protein, su ve adım bir arada.": "Proteína, agua y pasos juntos.",
            "Kaç gün kaldı, doz ve bölge.": "Días restantes, dosis y zona.", "Güncel kilo, değişim ve hedefe kalan.": "Peso actual, cambio y lo que falta para la meta.", "Bardaklar ve tek dokunuşla su.": "Vasos y agua con un toque.", "Pano": "Panel",
            "Kilo yolun, bugünün ve sıradakiler tek yerde.": "Tu evolución, tu día y lo próximo en un solo lugar.", "Pano · Koyu": "Panel · Oscuro", "Kilo yolun, bugünün ve sıradakiler tek yerde; koyu renkte.": "Tu evolución, tu día y lo próximo en un solo lugar; en oscuro.",
        ],
    ]

    static func ayarla(_ v: WVeri?) {
        let d = v?.dil ?? "tr"; dil = (d == "en" || MD[d] != nil) ? d : "tr"
        en = dil == "en"; lb = en && (v?.lb ?? false); oz = en && (v?.oz ?? false); us = (v?.reg ?? "") == "US"
    }

    static var yerel: Locale {
        switch dil {
        case "en": return Locale(identifier: us ? "en_US" : "en_GB")
        case "de": return Locale(identifier: "de_DE")
        case "fr": return Locale(identifier: "fr_FR")
        case "es": return Locale(identifier: "es_ES")
        default: return Locale(identifier: "tr_TR")
        }
    }

    /// Hafta harfleri (pazardan başlar)
    static var harfler: [String] {
        switch dil {
        case "en": return ["S", "M", "T", "W", "T", "F", "S"]
        case "de": return ["S", "M", "D", "M", "D", "F", "S"]
        case "fr": return ["D", "L", "M", "M", "J", "V", "S"]
        case "es": return ["D", "L", "M", "X", "J", "V", "S"]
        default: return ["P", "P", "S", "Ç", "P", "C", "C"]
        }
    }

    /// Galeri adları cihaz diline göre (uygulama ayarı galeride bilinmez)
    static var cihazEn: Bool { (Locale.preferredLanguages.first ?? "").hasPrefix("en") }
    static func galeri(_ tr: String, _ en: String) -> String {
        let c = String((Locale.preferredLanguages.first ?? "").prefix(2))
        if c == "en" { return en }
        if let x = MD[c]?[tr] { return x.replacingOccurrences(of: "{AD}", with: AD[c] ?? "Hafif") }
        return tr
    }

    private static let M: [String: String] = [
        "Bugün": "Today", "Yarın": "Tomorrow", "{n} gün sonra": "in {n} days", "gün sonra": "days left", "Sıradaki iğne": "Next shot", "Sıradaki iğne yok": "No upcoming shot",
        "İğne": "Shot", "Kilo": "Weight", "Su": "Water", "Protein": "Protein", "adım": "steps", "Hafif": "Hafif",
        "+ 250 ml su": "+ 250 ml water", "+ Protein": "+ Protein", "Abone olunca açılır": "Unlocks with Plus", "Hafif Plus'ta": "In Hafif Plus",
        "Hafif'te iğne ekleyince burada görünür": "Shows here once you add a shot in Hafif", "Hedef belirlenmedi": "No goal set", "Hedef tamam": "Goal reached",
        "Hedefe ulaştın": "You reached your goal", "Hepsi alındı": "All taken", "Kilo gir": "Log weight", "Ne yesem?": "What should I eat?", "Plus'a geç": "Get Plus",
        "Widget'lar Plus'ta": "Widgets are in Plus", "bugünkü tartın": "today's weigh-in", "kilo yolun burada görünecek": "your weight journey will show here",
        "tamam ✓": "done ✓", "öneriler Günlük'te": "ideas in Daily", "İlk tartını gir": "Log your first weigh-in", "Hedefe ": "To goal ", " civarı": "",
        "{n} kg başından": "{n} kg since start", "{n} kg kaldı": "{n} kg to go", "{n} g kaldı": "{n} g left", "{n} kaldı": "{n} left", "{n} bardak": "{n} glasses",
        "1 bardak": "1 glass", "{n} bardak kaldı": "{n} glasses left", "1 bardak kaldı": "1 glass left", "{n} takviye": "{n} supplements", "1 takviye": "1 supplement",
        "bugün {n}/{n}": "today {n}/{n}", "Hedefe {n} kg": "{n} kg to goal", "Kilo · {n} kg": "Weight · {n} kg", "Hedef {n} kg · {n} kaldı": "Goal {n} kg · {n} to go",
        "+{n} g protein": "+{n} g protein", "Takviye": "Supplements", "Takviyeler": "Supplements",
    ]
    private static let num = try! NSRegularExpression(pattern: "[−\\-+±]?\\d+(?:[.,:]\\d+)*")

    static func t(_ s: String) -> String {
        guard dil != "tr", !s.isEmpty else { return s }
        let MM = en ? M : (MD[dil] ?? [:])
        var v = MM[s]
        if v == nil {
            let r = NSRange(s.startIndex..., in: s)
            let ms = num.matches(in: s, range: r)
            if !ms.isEmpty {
                var k = s, n: [String] = []
                for m in ms.reversed() { if let rr = Range(m.range, in: k) { n.insert(String(k[rr]), at: 0); k.replaceSubrange(rr, with: "{n}") } }
                if let f = MM[k] {
                    var o = "", i = 0, rest = Substring(f)
                    while let p = rest.range(of: "{n}") { o += rest[..<p.lowerBound]; o += i < n.count ? n[i] : ""; i += 1; rest = rest[p.upperBound...] }
                    v = o + rest
                }
            }
        }
        var o = v ?? s
        if o.hasPrefix("Yeni iğne: ") { o = (en ? "Next shot: " : (YENI[dil] ?? "")) + o.dropFirst(11) }
        o = o.replacingOccurrences(of: "%(\\d+)", with: "$1%", options: .regularExpression)
        let ad = en ? "Light" : (AD[dil] ?? "Hafif")
        o = o.replacingOccurrences(of: "{AD}", with: ad).replacingOccurrences(of: "\\bHafif\\b", with: ad, options: .regularExpression) // uygulamanın adı dile göre
        if lb { o = o.replacingOccurrences(of: "\\bkg\\b", with: "lb", options: .regularExpression) }
        if oz {
            o = o.replacingOccurrences(of: " L", with: " fl oz")
            if let m = try? NSRegularExpression(pattern: "(\\d+) ml"), let x = m.firstMatch(in: o, range: NSRange(o.startIndex..., in: o)),
               let rr = Range(x.range, in: o), let r1 = Range(x.range(at: 1), in: o), let ml = Double(o[r1]) {
                o.replaceSubrange(rr, with: "\(Int((ml / 29.5735).rounded())) fl oz")
            }
        }
        return o
    }
}

/// Çevrilmiş metin (SwiftUI Text yerine)
func Tx(_ s: String) -> Text { Text(verbatim: Dil.t(s)) }
