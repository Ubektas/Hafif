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
    static Locale loc = new Locale("tr", "TR");

    static void ayarla(JSONObject o) {
        en = o != null && "en".equals(o.optString("dil"));
        lb = en && o.optBoolean("lb");
        oz = en && o.optBoolean("oz");
        loc = en ? ("US".equals(o.optString("reg")) ? Locale.US : Locale.UK) : new Locale("tr", "TR");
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
        if (!en) return s;
        String v = M.get(s);
        if (v == null) {
            Matcher m = NUM.matcher(s);
            StringBuffer sb = new StringBuffer();
            java.util.ArrayList<String> n = new java.util.ArrayList<>();
            while (m.find()) { n.add(m.group()); m.appendReplacement(sb, "{n}"); }
            m.appendTail(sb);
            String k = sb.toString();
            if (!n.isEmpty() && M.containsKey(k)) {
                String f = M.get(k);
                StringBuilder o = new StringBuilder();
                int i = 0, j = 0, p;
                while ((p = f.indexOf("{n}", j)) >= 0) { o.append(f, j, p).append(i < n.size() ? n.get(i++) : ""); j = p + 3; }
                v = o.append(f.substring(j)).toString();
            }
        }
        if (v == null) for (String[] k : K) { if (s.matches(k[0])) { v = s.replaceAll(k[0], k[1]); v = parca(v); break; } }
        if (v == null) v = parca(s);
        v = v.replaceAll("%(\\d+)", "$1%");
        v = v.replaceAll("(?U)\\bHafif\\b", "Light"); // İngilizcede uygulamanın adı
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
        for (String[] p : P) v = v.replaceAll("(?U)\\b" + Pattern.quote(p[0]) + "\\b", Matcher.quoteReplacement(p[1]));
        return v;
    }

    /** Su: L ya da fl oz (yalnızca sayı; etiket " L" çağıranda, İngilizce fl oz'da "fl oz" olur). */
    static String vol(double ml) {
        if (oz) return WidgetData.n0(ml / 29.5735);
        return WidgetData.n1(ml / 1000);
    }

    static String L() { return oz ? " fl oz" : " L"; }

    static String[] gunHarf() { return en ? new String[]{"S", "M", "T", "W", "T", "F", "S"} : new String[]{"P", "P", "S", "Ç", "P", "C", "C"}; }
}
