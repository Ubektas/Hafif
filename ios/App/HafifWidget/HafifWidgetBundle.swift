import SwiftUI
import WidgetKit

@main
struct HafifWidgetBundle: WidgetBundle {
    var body: some Widget {
        BugunWidget()
        IgneWidget()
        KiloWidget()
        SuWidget()
        PanoWidget()
        PanoKoyuWidget()
    }
}

struct HafifGiris: View {
    let tur: Tur; let e: HEntry
    @Environment(\.widgetFamily) var aile
    @Environment(\.colorScheme) var tema
    var body: some View {
        HafifKart(tur: tur, e: e, boy: Boy(aile), koyu: tema == .dark)
            .widgetURL((e.v?.plusUntil).map { Date(timeIntervalSince1970: $0 / 1000) <= e.date } ?? false ? URL(string: "hafif://w/plus")! : tur.adres)
    }
}

struct BugunWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "HafifBugun", provider: HSaglayici()) { HafifGiris(tur: .bugun, e: $0) }
            .configurationDisplayName(Dil.galeri("Bugün", "Today"))
            .description(Dil.galeri("Protein, su ve adım bir arada.", "Protein, water and steps together."))
            .supportedFamilies([.systemSmall, .systemMedium, .accessoryRectangular])
    }
}

struct IgneWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "HafifIgne", provider: HSaglayici()) { HafifGiris(tur: .igne, e: $0) }
            .configurationDisplayName(Dil.galeri("Sıradaki iğne", "Next shot"))
            .description(Dil.galeri("Kaç gün kaldı, doz ve bölge.", "Days left, dose and site."))
            .supportedFamilies([.systemSmall, .systemMedium, .accessoryInline])
    }
}

struct KiloWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "HafifKilo", provider: HSaglayici()) { HafifGiris(tur: .kilo, e: $0) }
            .configurationDisplayName(Dil.galeri("Kilo", "Weight"))
            .description(Dil.galeri("Güncel kilo, değişim ve hedefe kalan.", "Current weight, change and what's left to goal."))
            .supportedFamilies([.systemSmall, .systemMedium, .accessoryRectangular])
    }
}

struct SuWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "HafifSu", provider: HSaglayici()) { HafifGiris(tur: .su, e: $0) }
            .configurationDisplayName(Dil.galeri("Su", "Water"))
            .description(Dil.galeri("Bardaklar ve tek dokunuşla su.", "Glasses and one-tap water."))
            .supportedFamilies([.systemSmall, .systemMedium, .accessoryCircular])
    }
}

/// Büyük boy: kilo + bugün + sıradakiler (Android'deki Pano). İki renk iki ayrı widget.
struct PanoWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "HafifPano", provider: HSaglayici()) { HafifGiris(tur: .pano, e: $0) }
            .configurationDisplayName(Dil.galeri("Pano", "Board"))
            .description(Dil.galeri("Kilo yolun, bugünün ve sıradakiler tek yerde.", "Your weight journey, today and what's next in one place."))
            .supportedFamilies([.systemLarge])
            .kenarsiz()
    }
}

struct PanoKoyuWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "HafifPanoKoyu", provider: HSaglayici()) { HafifGiris(tur: .panoKoyu, e: $0) }
            .configurationDisplayName(Dil.galeri("Pano · Koyu", "Board · Dark"))
            .description(Dil.galeri("Kilo yolun, bugünün ve sıradakiler tek yerde; koyu renkte.", "Your weight journey, today and what's next in one place; in dark."))
            .supportedFamilies([.systemLarge])
            .kenarsiz()
    }
}

extension WidgetConfiguration {
    /// Pano kenar boşluğunu kendisi bırakır; iOS 17+'da sistemin boşluğu kapatılır
    func kenarsiz() -> some WidgetConfiguration {
        if #available(iOSApplicationExtension 17.0, *) { return self.contentMarginsDisabled() } else { return self }
    }
}
