package com.ugurbektas.hafif.widget;

import java.util.HashMap;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import org.json.JSONObject;

/**
 * Widget dili (2.0.20). Uygulama İngilizceyse widget.json'da dil=en gelir; çizilen her metin buradan geçer.
 * Sırası: tam eşleşme → sayılar {n} yapılmış eşleşme → kalıplar → parça değişimi. Kilo değerleri lb seçiliyse uygulama tarafından lb yazılır;
 * burada yalnızca "kg" etiketi "lb", "ml" miktarı fl oz olur.
 */
final class WidgetDil {
    static boolean en, lb, oz;
    /** Uygulamanın dili: tr, en, de, fr, es */
    static String dil = "tr";
    static Locale loc = new Locale("tr", "TR");

    static void ayarla(JSONObject o) {
        String d = o != null ? o.optString("dil", "tr") : "tr";
        dil = ("en".equals(d) || MD.containsKey(d)) ? d : "tr";
        en = "en".equals(dil);
        lb = en && o.optBoolean("lb");
        oz = en && o.optBoolean("oz");
        String reg = o != null ? o.optString("reg", "") : "";
        if (en) loc = "US".equals(reg) ? Locale.US : Locale.UK;
        else if (MD.containsKey(dil)) loc = new Locale(dil, reg.isEmpty() ? dil.toUpperCase(Locale.ROOT) : reg);
        else loc = new Locale("tr", "TR");
    }

    private static final HashMap<String, String> M = new HashMap<>();
    private static final String[][] K = {
            {"^Hedefe ([−\\-+]?[\\d.,]+ kg)(.*)$", "$1 to goal$2"},
            {"^Hedefe (.+)$", "Goal ~$1"},
            {"^hedefe (\\S+) civarı$", "goal around $1"},
            {"^hedef (.+)$", "goal $1"},
            {"^Yeni iğne: (.+)$", "Next shot: $1"},
            {"^Sıradaki rozet: (.+)$", "Next badge: $1"},
            {"^Ne yesem\\? · (.+)$", "What should I eat? · $1"},
            {"^(.+) evresi$", "$1 phase"},
            {"^(.+) takviyelerini aldım$", "$1 supplements taken"},
            {"^iğneden sonra (\\d+)\\. gün$", "day $1 after shot"},
            {"^(.+) · ([\\d.,]+) g kaldı$", "$1 · $2 g left"},
    };
    private static final String[][] P = { // sözcük parçaları (uzundan kısaya)
            {"Hafif bir şey", "Something light"}, {"Kahvaltı", "Breakfast"}, {"Öğle", "Lunch"}, {"Akşam", "Dinner"},
            {"bugünkü hedef tamam", "today's goal reached"}, {"bugünkü hedef", "today's goal"}, {"bugünkü tartın", "today's weigh-in"},
            {"kg başından", "kg since start"}, {"kg bu ay", "kg this month"}, {"kg kaldı", "kg to go"}, {"g kaldı", "g left"}, {"adım kaldı", "steps left"},
            {"bardak", "glasses"}, {"takviye", "supplements"}, {"daha", "more"}, {"kaldı", "left"}, {"bugün", "today"}, {"Bugün", "Today"},
            {"yarın", "tomorrow"}, {"Yarın", "Tomorrow"}, {"gecikti", "overdue"}, {"Gecikti", "Overdue"}, {"gün", "days"}, {"adım", "steps"},
    };
    /* Almanca, Fransızca, İspanyolca (dil/widget-dil: widget-dil.json'dan üretildi). {AD} = uygulama adı */
    static final HashMap<String, HashMap<String, String>> MD = new HashMap<>();
    static final HashMap<String, String[]> KD = new HashMap<>(), PD = new HashMap<>();
    static final HashMap<String, String> AD = new HashMap<>();
    static {
        AD.put("de", "Leicht");
        { HashMap<String, String> m = new HashMap<>(); String[] a = {
                "Hafif bir şey", "Etwas Leichtes", "Kahvaltı", "Frühstück", "Öğle", "Mittag", "Akşam", "Abend",
                "bugünkü hedef tamam", "Tagesziel erreicht", "bugünkü hedef", "Tagesziel", "bugünkü tartın", "heutiges Wiegen", "kg başından", "kg seit Start",
                "kg bu ay", "kg diesen Monat", "kg kaldı", "kg noch", "g kaldı", "g übrig", "adım kaldı", "Schritte übrig",
                "bardak", "Gläser", "takviye", "Supplemente", "daha", "mehr", "kaldı", "übrig",
                "bugün", "heute", "Bugün", "Heute", "yarın", "morgen", "Yarın", "Morgen",
                "gecikti", "überfällig", "Gecikti", "Überfällig", "gün", "Tage", "adım", "Schritte",
                "Hafif'i bir kez aç", "Öffne {AD} einmal", "widget verileri hazırlansın", "damit dein Widget bereit ist", "Ekle", "Hinzufügen", "+ Ekle", "+ Hinzufügen",
                "iğne günü", "Spritzentag", "Döngü", "Zyklus", "Henüz iğne yok", "Noch keine Spritze", "ilk iğneni Hafif'e ekle", "trag deine erste Spritze in {AD} ein",
                "İğne takibi kapalı", "Spritzen-Tracking aus", "Ayarlar'dan açabilirsin", "schalte es in den Einstellungen ein", "{n} gün", "{n} Tage", "1 gün", "1 Tag",
                "sıradaki iğne", "nächste Spritze", "Sıradaki iğne", "Nächste Spritze", "Protein", "Protein", "Su", "Wasser",
                "Adım", "Schritte", "tamam", "erledigt", "Tamam", "Erledigt", "{n} bardak", "{n} Gläser",
                "1 bardak", "1 Glas", "{n} g kaldı", "{n} g übrig", "{n} kaldı", "noch {n}", "Kilo", "Gewicht",
                "İlk tartını gir", "Trag dein erstes Gewicht ein", "dokun, kilonu ekle", "tippe und trag dein Gewicht ein", "{n} kg başından", "{n} kg seit Start", "İlk adımlar", "Erste Schritte",
                "Doğru yolda", "Auf Kurs", "Biraz yükseldi", "Etwas gestiegen", "Yerinde sayıyor", "Stabil", "hedefindesin", "du bist am Ziel",
                "{n} kg bu ay", "{n} kg diesen Monat", "Grafik için 2 tartı", "2× wiegen fürs Diagramm", "tartıların geldikçe çizilir", "wächst mit jedem Wiegen", "Son 30 gün", "Letzte 30 Tage",
                "Hedef kilonu belirle", "Leg dein Zielgewicht fest", "Ayarlar'dan ekleyebilirsin", "füge es in den Einstellungen hinzu", "Hedefindesin", "Am Ziel", "{n} kg kaldı", "noch {n} kg",
                "Hedef", "Ziel", "hedef", "Ziel", "hedefe", "zum Ziel", "+1 bardak", "+1 Glas",
                "+2 bardak", "+2 Gläser", "Adımlarını bağla", "Verbinde deine Schritte", "Health Connect ile", "mit Health Connect", "{n} adım kaldı", "noch {n} Schritte",
                "Bugün takviye yok", "Heute keine Supplemente", "programını Hafif'te kur", "richte deinen Plan in {AD} ein", "Takviye", "Supplemente", "Takviyeler", "Supplemente",
                "Hepsi alındı", "Alle genommen", "Hepsini aldım", "Alle eingenommen", "bugün {n}", "heute {n}", "Bugün {n}", "Heute {n}",
                "+{n} daha", "+{n} mehr", "Hafif'i açınca yenilenir", "lädt neu, wenn du {AD} öffnest", "öneriler hazırlansın", "damit Ideen bereitstehen", "Bugünkü protein tamam", "Protein für heute erreicht",
                "yarın yeni önerilerle", "morgen neue Ideen", "Öneri yok", "Noch keine Ideen", "Ne yesem?", "Was soll ich essen?", "kilo yolun burada görünecek", "dein Gewichtsverlauf erscheint hier",
                "bağla", "verbinden", "Kilo gir", "Gewicht eintragen", "Abone olunca açılır", "Mit Plus verfügbar", "Plus'a geç", "Hol dir Plus",
                "+ {n} ml su", "+ {n} ml Wasser", "+ Protein", "+ Protein", "Son doz · yeni kalem", "Letzte Dosis · neuer Pen", "Kalem bitti", "Pen leer",
                "İğne zamanı geçti. Yaptıysan Hafif'e eklemeyi unutma.", "Spritzenzeit ist vorbei. Wenn du sie gesetzt hast, trag sie in {AD} ein.", "{n} takviye", "{n} Supplemente", "1 takviye", "1 Supplement", "Diğer", "Sonstiges",
                "{n} gün sonra", "in {n} Tagen", "gün sonra", "Tage übrig", "Sıradaki iğne yok", "Keine Spritze geplant", "İğne", "Spritze",
                "Hafif", "{AD}", "+ 250 ml su", "+ 250 ml Wasser", "Hafif Plus'ta", "In {AD} Plus", "Hafif'te iğne ekleyince burada görünür", "Erscheint hier, sobald du in {AD} eine Spritze einträgst",
                "Hedef belirlenmedi", "Kein Ziel festgelegt", "Hedef tamam", "Ziel erreicht", "Hedefe ulaştın", "Du hast dein Ziel erreicht", "Widget'lar Plus'ta", "Widgets mit Plus",
                "tamam ✓", "erledigt ✓", "öneriler Günlük'te", "Ideen unter „Täglich“", "Hedefe ", "Zum Ziel ", " civarı", "",
                "{n} bardak kaldı", "noch {n} Gläser", "1 bardak kaldı", "noch 1 Glas", "bugün {n}/{n}", "heute {n}/{n}", "Hedefe {n} kg", "noch {n} kg zum Ziel",
                "Kilo · {n} kg", "Gewicht · {n} kg", "Hedef {n} kg · {n} kaldı", "Ziel {n} kg · noch {n}", "+{n} g protein", "+{n} g Protein", "Protein, su ve adım bir arada.", "Protein, Wasser und Schritte auf einen Blick.",
                "Kaç gün kaldı, doz ve bölge.", "Resttage, Dosis und Stelle.", "Güncel kilo, değişim ve hedefe kalan.", "Aktuelles Gewicht, Verlauf und Rest bis zum Ziel.", "Bardaklar ve tek dokunuşla su.", "Gläser und Wasser mit einem Tippen.", "Pano", "Übersicht",
                "Kilo yolun, bugünün ve sıradakiler tek yerde.", "Dein Gewichtsverlauf, heute und als Nächstes an einem Ort.", "Pano · Koyu", "Übersicht · Dunkel", "Kilo yolun, bugünün ve sıradakiler tek yerde; koyu renkte.", "Dein Gewichtsverlauf, heute und als Nächstes an einem Ort; dunkel.",
            };
            for (int i = 0; i < a.length; i += 2) m.put(a[i], a[i + 1]); MD.put("de", m); }
        KD.put("de", new String[]{"$1 bis zum Ziel$2", "Ziel ~$1", "Ziel ca. $1", "Ziel $1", "Nächste Spritze: $1", "Nächstes Abzeichen: $1", "Was soll ich essen? · $1", "$1-Phase", "$1: Supplemente genommen", "Tag $1 nach Spritze", "$1 · $2 g übrig"});
        PD.put("de", new String[]{"Etwas Leichtes", "Frühstück", "Mittag", "Abend", "Tagesziel erreicht", "Tagesziel", "heutiges Wiegen", "kg seit Start", "kg diesen Monat", "kg noch", "g übrig", "Schritte übrig", "Gläser", "Supplemente", "mehr", "übrig", "heute", "Heute", "morgen", "Morgen", "überfällig", "Überfällig", "Tage", "Schritte"});
        AD.put("fr", "Léger");
        { HashMap<String, String> m = new HashMap<>(); String[] a = {
                "Hafif bir şey", "Un plat léger", "Kahvaltı", "Petit-déj", "Öğle", "Déjeuner", "Akşam", "Dîner",
                "bugünkü hedef tamam", "objectif du jour atteint", "bugünkü hedef", "objectif du jour", "bugünkü tartın", "pesée du jour", "kg başından", "kg depuis le début",
                "kg bu ay", "kg ce mois-ci", "kg kaldı", "kg restants", "g kaldı", "g restants", "adım kaldı", "pas restants",
                "bardak", "verres", "takviye", "compléments", "daha", "de plus", "kaldı", "restants",
                "bugün", "aujourd'hui", "Bugün", "Aujourd'hui", "yarın", "demain", "Yarın", "Demain",
                "gecikti", "en retard", "Gecikti", "En retard", "gün", "jours", "adım", "pas",
                "Hafif'i bir kez aç", "Ouvre {AD} une fois", "widget verileri hazırlansın", "pour préparer ton widget", "Ekle", "Ajouter", "+ Ekle", "+ Ajouter",
                "iğne günü", "jour d'injection", "Döngü", "Cycle", "Henüz iğne yok", "Aucune injection", "ilk iğneni Hafif'e ekle", "ajoute ta 1re injection dans {AD}",
                "İğne takibi kapalı", "Injections désactivées", "Ayarlar'dan açabilirsin", "active-le dans Réglages", "{n} gün", "{n} jours", "1 gün", "1 jour",
                "sıradaki iğne", "prochaine injection", "Sıradaki iğne", "Prochaine injection", "Protein", "Protéines", "Su", "Eau",
                "Adım", "Pas", "tamam", "fait", "Tamam", "Fait", "{n} bardak", "{n} verres",
                "1 bardak", "1 verre", "{n} g kaldı", "{n} g restants", "{n} kaldı", "{n} restants", "Kilo", "Poids",
                "İlk tartını gir", "Saisis ta première pesée", "dokun, kilonu ekle", "touche pour ajouter ton poids", "{n} kg başından", "{n} kg depuis le début", "İlk adımlar", "Premiers pas",
                "Doğru yolda", "Sur la bonne voie", "Biraz yükseldi", "Un peu en hausse", "Yerinde sayıyor", "Stable", "hedefindesin", "objectif atteint",
                "{n} kg bu ay", "{n} kg ce mois-ci", "Grafik için 2 tartı", "2 pesées pour un graphique", "tartıların geldikçe çizilir", "se dessine au fil des pesées", "Son 30 gün", "30 derniers jours",
                "Hedef kilonu belirle", "Définis ton poids cible", "Ayarlar'dan ekleyebilirsin", "ajoute-le dans Réglages", "Hedefindesin", "Objectif atteint", "{n} kg kaldı", "encore {n} kg",
                "Hedef", "Objectif", "hedef", "objectif", "hedefe", "jusqu'à l'objectif", "+1 bardak", "+1 verre",
                "+2 bardak", "+2 verres", "Adımlarını bağla", "Connecte tes pas", "Health Connect ile", "avec Health Connect", "{n} adım kaldı", "encore {n} pas",
                "Bugün takviye yok", "Aucun complément aujourd'hui", "programını Hafif'te kur", "crée ton programme dans {AD}", "Takviye", "Compléments", "Takviyeler", "Compléments",
                "Hepsi alındı", "Tout est pris", "Hepsini aldım", "J'ai tout pris", "bugün {n}", "aujourd'hui {n}", "Bugün {n}", "Aujourd'hui {n}",
                "+{n} daha", "+{n} autres", "Hafif'i açınca yenilenir", "se met à jour à l'ouverture de {AD}", "öneriler hazırlansın", "pour préparer des idées", "Bugünkü protein tamam", "Protéines du jour atteintes",
                "yarın yeni önerilerle", "nouvelles idées demain", "Öneri yok", "Pas encore d'idées", "Ne yesem?", "Que manger ?", "kilo yolun burada görünecek", "ton parcours de poids s'affichera ici",
                "bağla", "connecter", "Kilo gir", "Saisir le poids", "Abone olunca açılır", "Débloqué avec Plus", "Plus'a geç", "Passe à Plus",
                "+ {n} ml su", "+ {n} ml d'eau", "+ Protein", "+ Protéines", "Son doz · yeni kalem", "Dernière dose · nouveau stylo", "Kalem bitti", "Stylo vide",
                "İğne zamanı geçti. Yaptıysan Hafif'e eklemeyi unutma.", "L'heure de l'injection est passée. Si tu l'as faite, ajoute-la dans {AD}.", "{n} takviye", "{n} compléments", "1 takviye", "1 complément", "Diğer", "Autre",
                "{n} gün sonra", "dans {n} jours", "gün sonra", "jours restants", "Sıradaki iğne yok", "Aucune injection prévue", "İğne", "Injection",
                "Hafif", "{AD}", "+ 250 ml su", "+ 250 ml d'eau", "Hafif Plus'ta", "Dans {AD} Plus", "Hafif'te iğne ekleyince burada görünür", "S'affiche ici quand tu ajoutes une injection dans {AD}",
                "Hedef belirlenmedi", "Aucun objectif défini", "Hedef tamam", "Objectif atteint", "Hedefe ulaştın", "Tu as atteint ton objectif", "Widget'lar Plus'ta", "Widgets avec Plus",
                "tamam ✓", "fait ✓", "öneriler Günlük'te", "idées dans « Quotidien »", "Hedefe ", "Objectif ", " civarı", "",
                "{n} bardak kaldı", "encore {n} verres", "1 bardak kaldı", "encore 1 verre", "bugün {n}/{n}", "aujourd'hui {n}/{n}", "Hedefe {n} kg", "{n} kg avant l'objectif",
                "Kilo · {n} kg", "Poids · {n} kg", "Hedef {n} kg · {n} kaldı", "Objectif {n} kg · encore {n}", "+{n} g protein", "+{n} g de protéines", "Protein, su ve adım bir arada.", "Protéines, eau et pas réunis.",
                "Kaç gün kaldı, doz ve bölge.", "Jours restants, dose et site.", "Güncel kilo, değişim ve hedefe kalan.", "Poids actuel, évolution et reste jusqu'à l'objectif.", "Bardaklar ve tek dokunuşla su.", "Verres et eau en une touche.", "Pano", "Tableau",
                "Kilo yolun, bugünün ve sıradakiler tek yerde.", "Ton parcours, ta journée et la suite au même endroit.", "Pano · Koyu", "Tableau · Sombre", "Kilo yolun, bugünün ve sıradakiler tek yerde; koyu renkte.", "Ton parcours, ta journée et la suite au même endroit ; en sombre.",
            };
            for (int i = 0; i < a.length; i += 2) m.put(a[i], a[i + 1]); MD.put("fr", m); }
        KD.put("fr", new String[]{"$1 avant l'objectif$2", "Objectif ~$1", "objectif env. $1", "objectif $1", "Prochaine injection : $1", "Prochain badge : $1", "Que manger ? · $1", "Phase $1", "$1 : compléments pris", "Jour $1 après l'injection", "$1 · $2 g restants"});
        PD.put("fr", new String[]{"Un plat léger", "Petit-déj", "Déjeuner", "Dîner", "objectif du jour atteint", "objectif du jour", "pesée du jour", "kg depuis le début", "kg ce mois-ci", "kg restants", "g restants", "pas restants", "verres", "compléments", "de plus", "restants", "aujourd'hui", "Aujourd'hui", "demain", "Demain", "en retard", "En retard", "jours", "pas"});
        AD.put("es", "Ligero");
        { HashMap<String, String> m = new HashMap<>(); String[] a = {
                "Hafif bir şey", "Algo ligero", "Kahvaltı", "Desayuno", "Öğle", "Almuerzo", "Akşam", "Cena",
                "bugünkü hedef tamam", "meta de hoy lograda", "bugünkü hedef", "meta de hoy", "bugünkü tartın", "pesaje de hoy", "kg başından", "kg desde el inicio",
                "kg bu ay", "kg este mes", "kg kaldı", "kg restantes", "g kaldı", "g restantes", "adım kaldı", "pasos restantes",
                "bardak", "vasos", "takviye", "suplementos", "daha", "más", "kaldı", "restantes",
                "bugün", "hoy", "Bugün", "Hoy", "yarın", "mañana", "Yarın", "Mañana",
                "gecikti", "con retraso", "Gecikti", "Con retraso", "gün", "días", "adım", "pasos",
                "Hafif'i bir kez aç", "Abre {AD} una vez", "widget verileri hazırlansın", "para preparar tu widget", "Ekle", "Añadir", "+ Ekle", "+ Añadir",
                "iğne günü", "día de inyección", "Döngü", "Ciclo", "Henüz iğne yok", "Sin inyecciones aún", "ilk iğneni Hafif'e ekle", "añade tu primera inyección en {AD}",
                "İğne takibi kapalı", "Inyecciones desactivadas", "Ayarlar'dan açabilirsin", "actívalo en Ajustes", "{n} gün", "{n} días", "1 gün", "1 día",
                "sıradaki iğne", "próxima inyección", "Sıradaki iğne", "Próxima inyección", "Protein", "Proteína", "Su", "Agua",
                "Adım", "Pasos", "tamam", "listo", "Tamam", "Listo", "{n} bardak", "{n} vasos",
                "1 bardak", "1 vaso", "{n} g kaldı", "{n} g restantes", "{n} kaldı", "quedan {n}", "Kilo", "Peso",
                "İlk tartını gir", "Registra tu primer pesaje", "dokun, kilonu ekle", "toca para añadir tu peso", "{n} kg başından", "{n} kg desde el inicio", "İlk adımlar", "Primeros pasos",
                "Doğru yolda", "Por buen camino", "Biraz yükseldi", "Subió un poco", "Yerinde sayıyor", "Estable", "hedefindesin", "estás en tu meta",
                "{n} kg bu ay", "{n} kg este mes", "Grafik için 2 tartı", "2 pesajes para un gráfico", "tartıların geldikçe çizilir", "se dibuja al pesarte", "Son 30 gün", "Últimos 30 días",
                "Hedef kilonu belirle", "Fija tu peso objetivo", "Ayarlar'dan ekleyebilirsin", "añádelo en Ajustes", "Hedefindesin", "En tu meta", "{n} kg kaldı", "faltan {n} kg",
                "Hedef", "Meta", "hedef", "meta", "hedefe", "hasta la meta", "+1 bardak", "+1 vaso",
                "+2 bardak", "+2 vasos", "Adımlarını bağla", "Conecta tus pasos", "Health Connect ile", "con Health Connect", "{n} adım kaldı", "faltan {n} pasos",
                "Bugün takviye yok", "Hoy sin suplementos", "programını Hafif'te kur", "configura tu plan en {AD}", "Takviye", "Suplementos", "Takviyeler", "Suplementos",
                "Hepsi alındı", "Todo tomado", "Hepsini aldım", "Los tomé todos", "bugün {n}", "hoy {n}", "Bugün {n}", "Hoy {n}",
                "+{n} daha", "+{n} más", "Hafif'i açınca yenilenir", "se actualiza al abrir {AD}", "öneriler hazırlansın", "para preparar ideas", "Bugünkü protein tamam", "Proteína de hoy lista",
                "yarın yeni önerilerle", "nuevas ideas mañana", "Öneri yok", "Aún sin ideas", "Ne yesem?", "¿Qué como?", "kilo yolun burada görünecek", "tu evolución de peso aparecerá aquí",
                "bağla", "conectar", "Kilo gir", "Anotar peso", "Abone olunca açılır", "Se desbloquea con Plus", "Plus'a geç", "Hazte Plus",
                "+ {n} ml su", "+ {n} ml de agua", "+ Protein", "+ Proteína", "Son doz · yeni kalem", "Última dosis · pluma nueva", "Kalem bitti", "Pluma vacía",
                "İğne zamanı geçti. Yaptıysan Hafif'e eklemeyi unutma.", "Ya pasó la hora de la inyección. Si te la pusiste, anótala en {AD}.", "{n} takviye", "{n} suplementos", "1 takviye", "1 suplemento", "Diğer", "Otro",
                "{n} gün sonra", "en {n} días", "gün sonra", "días restantes", "Sıradaki iğne yok", "Ninguna inyección prevista", "İğne", "Inyección",
                "Hafif", "{AD}", "+ 250 ml su", "+ 250 ml de agua", "Hafif Plus'ta", "En {AD} Plus", "Hafif'te iğne ekleyince burada görünür", "Aparece aquí al añadir una inyección en {AD}",
                "Hedef belirlenmedi", "Sin meta fijada", "Hedef tamam", "Meta lograda", "Hedefe ulaştın", "Alcanzaste tu meta", "Widget'lar Plus'ta", "Widgets con Plus",
                "tamam ✓", "listo ✓", "öneriler Günlük'te", "ideas en Diario", "Hedefe ", "Meta ", " civarı", "",
                "{n} bardak kaldı", "faltan {n} vasos", "1 bardak kaldı", "falta 1 vaso", "bugün {n}/{n}", "hoy {n}/{n}", "Hedefe {n} kg", "{n} kg para la meta",
                "Kilo · {n} kg", "Peso · {n} kg", "Hedef {n} kg · {n} kaldı", "Meta {n} kg · faltan {n}", "+{n} g protein", "+{n} g de proteína", "Protein, su ve adım bir arada.", "Proteína, agua y pasos juntos.",
                "Kaç gün kaldı, doz ve bölge.", "Días restantes, dosis y zona.", "Güncel kilo, değişim ve hedefe kalan.", "Peso actual, cambio y lo que falta para la meta.", "Bardaklar ve tek dokunuşla su.", "Vasos y agua con un toque.", "Pano", "Panel",
                "Kilo yolun, bugünün ve sıradakiler tek yerde.", "Tu evolución, tu día y lo próximo en un solo lugar.", "Pano · Koyu", "Panel · Oscuro", "Kilo yolun, bugünün ve sıradakiler tek yerde; koyu renkte.", "Tu evolución, tu día y lo próximo en un solo lugar; en oscuro.",
            };
            for (int i = 0; i < a.length; i += 2) m.put(a[i], a[i + 1]); MD.put("es", m); }
        KD.put("es", new String[]{"$1 para la meta$2", "Meta ~$1", "meta aprox. $1", "meta $1", "Próxima inyección: $1", "Próxima insignia: $1", "¿Qué como? · $1", "Fase $1", "$1: suplementos tomados", "Día $1 tras la inyección", "$1 · $2 g restantes"});
        PD.put("es", new String[]{"Algo ligero", "Desayuno", "Almuerzo", "Cena", "meta de hoy lograda", "meta de hoy", "pesaje de hoy", "kg desde el inicio", "kg este mes", "kg restantes", "g restantes", "pasos restantes", "vasos", "suplementos", "más", "restantes", "hoy", "Hoy", "mañana", "Mañana", "con retraso", "Con retraso", "días", "pasos"});
    }

    private static final Pattern NUM = Pattern.compile("[−\\-+±]?\\d+(?:[.,:]\\d+)*");

    static {
        String[][] a = {
                {"Hafif'i bir kez aç", "Open Hafif once"}, {"widget verileri hazırlansın", "to get your widget ready"}, {"Ekle", "Add"}, {"+ Ekle", "+ Add"},
                {"iğne günü", "shot day"}, {"Döngü", "Cycle"}, {"Henüz iğne yok", "No shots yet"}, {"ilk iğneni Hafif'e ekle", "add your first shot in Hafif"},
                {"İğne takibi kapalı", "Shot tracking is off"}, {"Ayarlar'dan açabilirsin", "turn it on in Settings"}, {"Gecikti", "Overdue"},
                {"Bugün", "Today"}, {"Yarın", "Tomorrow"}, {"{n} gün", "{n} days"}, {"1 gün", "1 day"}, {"sıradaki iğne", "next shot"}, {"Sıradaki iğne", "Next shot"},
                {"Protein", "Protein"}, {"Su", "Water"}, {"Adım", "Steps"}, {"tamam", "done"}, {"Tamam", "Done"}, {"{n} bardak", "{n} glasses"}, {"1 bardak", "1 glass"},
                {"{n} g kaldı", "{n} g left"}, {"{n} kaldı", "{n} left"}, {"kaldı", "left"}, {"Kilo", "Weight"}, {"İlk tartını gir", "Log your first weigh-in"},
                {"dokun, kilonu ekle", "tap to add your weight"}, {"{n} kg başından", "{n} kg since start"}, {"İlk adımlar", "First steps"},
                {"Doğru yolda", "On track"}, {"Biraz yükseldi", "Up a little"}, {"Yerinde sayıyor", "Holding steady"}, {"hedefindesin", "you're at your goal"},
                {"{n} kg bu ay", "{n} kg this month"}, {"Grafik için 2 tartı", "2 weigh-ins for a chart"}, {"tartıların geldikçe çizilir", "draws as you weigh in"},
                {"Son 30 gün", "Last 30 days"}, {"Hedef kilonu belirle", "Set your goal weight"}, {"Ayarlar'dan ekleyebilirsin", "add it in Settings"},
                {"Hedefindesin", "At your goal"}, {"{n} kg kaldı", "{n} kg to go"}, {"Hedef", "Goal"}, {"hedef", "goal"}, {"hedefe", "to goal"},
                {"+1 bardak", "+1 glass"}, {"+2 bardak", "+2 glasses"}, {"Adımlarını bağla", "Connect your steps"}, {"Health Connect ile", "with Health Connect"},
                {"bugünkü hedef tamam", "today's goal reached"}, {"bugünkü hedef", "today's goal"}, {"{n} adım kaldı", "{n} steps left"},
                {"Bugün takviye yok", "No supplements today"}, {"programını Hafif'te kur", "set up your schedule in Hafif"}, {"Takviye", "Supplements"},
                {"Takviyeler", "Supplements"}, {"Hepsi alındı", "All taken"}, {"Hepsini aldım", "Took them all"}, {"bugün {n}", "today {n}"}, {"Bugün {n}", "Today {n}"},
                {"+{n} daha", "+{n} more"}, {"Hafif'i açınca yenilenir", "refreshes when you open Hafif"}, {"öneriler hazırlansın", "to get ideas ready"},
                {"Bugünkü protein tamam", "Today's protein is done"}, {"yarın yeni önerilerle", "new ideas tomorrow"}, {"Kahvaltı", "Breakfast"},
                {"Hafif bir şey", "Something light"}, {"Öğle", "Lunch"}, {"Akşam", "Dinner"}, {"Öneri yok", "No ideas yet"}, {"Ne yesem?", "What should I eat?"},
                {"kilo yolun burada görünecek", "your weight journey will show here"}, {"adım", "steps"}, {"bağla", "connect"}, {"Kilo gir", "Log weight"},
                {"bugünkü tartın", "today's weigh-in"}, {"Abone olunca açılır", "Unlocks with Plus"}, {"Plus'a geç", "Get Plus"},
                {"+ {n} ml su", "+ {n} ml water"}, {"+ Protein", "+ Protein"}, {"Son doz · yeni kalem", "Last dose · new pen"}, {"Kalem bitti", "Pen empty"},
                {"İğne zamanı geçti. Yaptıysan Hafif'e eklemeyi unutma.", "Shot time has passed. If you took it, remember to log it in Hafif."},
                {"{n} takviye", "{n} supplements"}, {"1 takviye", "1 supplement"}, {"Diğer", "Other"},
        };
        for (String[] x : a) M.put(x[0], x[1]);
    }

    static String t(String s) {
        if (s == null || s.isEmpty()) return s;
        if ("tr".equals(dil)) return s;
        HashMap<String, String> MM = en ? M : MD.get(dil);
        String v = MM.get(s);
        if (v == null) {
            Matcher m = NUM.matcher(s);
            StringBuffer sb = new StringBuffer();
            java.util.ArrayList<String> n = new java.util.ArrayList<>();
            while (m.find()) { n.add(m.group()); m.appendReplacement(sb, "{n}"); }
            m.appendTail(sb);
            String k = sb.toString();
            if (!n.isEmpty() && MM.containsKey(k)) {
                String f = MM.get(k);
                StringBuilder o = new StringBuilder();
                int i = 0, j = 0, p;
                while ((p = f.indexOf("{n}", j)) >= 0) { o.append(f, j, p).append(i < n.size() ? n.get(i++) : ""); j = p + 3; }
                v = o.append(f.substring(j)).toString();
            }
        }
        if (v == null) for (int ki = 0; ki < K.length; ki++) { String[] k = K[ki]; if (s.matches(k[0])) { v = s.replaceAll(k[0], en ? k[1] : KD.get(dil)[ki]); v = parca(v); break; } }
        if (v == null) v = parca(s);
        v = v.replaceAll("%(\\d+)", "$1%");
        String ad = en ? "Light" : AD.get(dil);
        v = v.replace("{AD}", ad).replaceAll("(?U)\\bHafif\\b", Matcher.quoteReplacement(ad)); // uygulamanın adı dile göre
        if (lb) v = v.replaceAll("(?U)\\bkg\\b", "lb");
        if (oz) {
            Matcher m = Pattern.compile("(\\d+) ml").matcher(v);
            StringBuffer sb = new StringBuffer();
            while (m.find()) m.appendReplacement(sb, Math.round(Integer.parseInt(m.group(1)) / 29.5735) + " fl oz");
            m.appendTail(sb);
            v = sb.toString();
        }
        return v;
    }

    private static String parca(String s) {
        String v = s;
        String[] pd = en ? null : PD.get(dil);
        for (int i = 0; i < P.length; i++) v = v.replaceAll("(?U)\\b" + Pattern.quote(P[i][0]) + "\\b", Matcher.quoteReplacement(pd == null ? P[i][1] : pd[i]));
        return v;
    }

    /** Su: L ya da fl oz (yalnızca sayı; etiket " L" çağıranda, İngilizce fl oz'da "fl oz" olur). */
    static String vol(double ml) {
        if (oz) return WidgetData.n0(ml / 29.5735);
        return WidgetData.n1(ml / 1000);
    }

    static String L() { return oz ? " fl oz" : " L"; }

    static String[] gunHarf() {
        switch (dil) {
            case "en": return new String[]{"S", "M", "T", "W", "T", "F", "S"};
            case "de": return new String[]{"S", "M", "D", "M", "D", "F", "S"};
            case "fr": return new String[]{"D", "L", "M", "M", "J", "V", "S"};
            case "es": return new String[]{"D", "L", "M", "X", "J", "V", "S"};
            default: return new String[]{"P", "P", "S", "Ç", "P", "C", "C"};
        }
    }
}
