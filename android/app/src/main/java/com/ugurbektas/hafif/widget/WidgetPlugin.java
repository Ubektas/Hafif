package com.ugurbektas.hafif.widget;

import android.appwidget.AppWidgetManager;
import android.content.ClipData;
import android.content.ComponentName;
import android.os.Build;
import android.content.Intent;
import android.net.Uri;
import androidx.core.content.FileProvider;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import android.view.Window;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;

/** Uygulama veri dosyasını (files/widget.json) yazdıktan sonra widget'ları yeniler. */
@CapacitorPlugin(name = "HafifWidget")
public class WidgetPlugin extends Plugin {
    /** Anonim sayım için: hata ayıklama (test) derlemesi mi? Mağaza derlemesinde false. Başka bilgi döndürmez. */
    /** Anonim sayım: Play kurulum kaynağı (referrer) metni. Uygulama bunu yalnızca bellekte sınıflandırır, saklamaz, göndermez. */
    @PluginMethod
    public void kaynak(PluginCall call) {
        final com.android.installreferrer.api.InstallReferrerClient c;
        try { c = com.android.installreferrer.api.InstallReferrerClient.newBuilder(getContext()).build(); }
        catch (Exception e) { call.reject("yok"); return; }
        try {
            c.startConnection(new com.android.installreferrer.api.InstallReferrerStateListener() {
                boolean bitti = false;
                @Override public void onInstallReferrerSetupFinished(int kod) {
                    if (bitti) return; bitti = true;
                    try {
                        if (kod == com.android.installreferrer.api.InstallReferrerClient.InstallReferrerResponse.OK) {
                            String r = c.getInstallReferrer().getInstallReferrer();
                            JSObject o = new JSObject(); o.put("referrer", r == null ? "" : r); call.resolve(o);
                        } else call.reject("kod " + kod);
                    } catch (Exception e) { call.reject("hata"); }
                    finally { try { c.endConnection(); } catch (Exception ignored) {} }
                }
                @Override public void onInstallReferrerServiceDisconnected() { if (!bitti) { bitti = true; call.reject("baglanti"); } }
            });
        } catch (Exception e) { call.reject("yok"); }
    }

    @PluginMethod
    public void ortam(PluginCall call) {
        JSObject r = new JSObject();
        r.put("debug", (getContext().getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0);
        call.resolve(r);
    }

    @PluginMethod
    public void refresh(PluginCall call) {
        try {
            HafifWidgets.updateAll(getContext());
            call.resolve();
        } catch (Exception e) {
            call.reject(e.getMessage());
        }
    }

    @PluginMethod
    public void preview(PluginCall call) {
        try {
            JSObject r = new JSObject();
            r.put("files", HafifWidgets.preview(getContext()));
            call.resolve(r);
        } catch (Exception e) {
            call.reject(e.getMessage());
        }
    }

    /** Ana ekrana widget ekleme isteği (Android 8+): kind "bugun" ya da "su". Başlatıcı desteklemiyorsa supported=false döner. */
    @PluginMethod
    public void pin(PluginCall call) {
        JSObject r = new JSObject();
        try {
            AppWidgetManager m = AppWidgetManager.getInstance(getContext());
            boolean ok = Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && m.isRequestPinAppWidgetSupported();
            if (ok) {
                Class<?> c = "su".equals(call.getString("kind", "bugun")) ? HafifWidgets.Su.class : HafifWidgets.Bugun.class;
                ok = m.requestPinAppWidget(new ComponentName(getContext(), c), null, null);
            }
            r.put("supported", ok);
            call.resolve(r);
        } catch (Exception e) {
            r.put("supported", false);
            call.resolve(r);
        }
    }

    /** Ana ekranda kaç Hafif widget'ı var (görev kartı "widget ekle" maddesi için). */
    @PluginMethod
    public void count(PluginCall call) {
        JSObject r = new JSObject();
        try {
            r.put("count", HafifWidgets.count(getContext()));
        } catch (Exception e) {
            r.put("count", -1);
        }
        call.resolve(r);
    }

    /** Uygulamanın kendi teması (Sistem/Açık/Koyu) ile durum ve gezinme çubuğu simgelerinin rengini eşler. */
    @PluginMethod
    public void bars(PluginCall call) {
        final boolean dark = Boolean.TRUE.equals(call.getBoolean("dark", false));
        getActivity().runOnUiThread(() -> {
            try {
                Window w = getActivity().getWindow();
                WindowInsetsControllerCompat c = WindowCompat.getInsetsController(w, w.getDecorView());
                c.setAppearanceLightStatusBars(!dark);
                c.setAppearanceLightNavigationBars(!dark);
                // çubukların arkasında görünen pencere zemini temayla aynı renk olsun (yoksa koyu temada beyaz şerit kalır)
                int bg = dark ? 0xFF08171A : 0xFFF1F5F3;
                w.setBackgroundDrawable(new android.graphics.drawable.ColorDrawable(bg));
                w.getDecorView().setBackgroundColor(bg);
                if (getBridge() != null && getBridge().getWebView() != null) getBridge().getWebView().setBackgroundColor(bg);
                call.resolve();
            } catch (Exception e) {
                call.reject(e.getMessage());
            }
        });
    }

    /**
     * "Hafif ekibine gönder": alıcısı, konusu, metni dolu ve görseli ekli e-posta.
     * Seçici-filtreli paylaşım (setSelector) bazı Samsung telefonlarda "Bu eylemi hiçbir uygulama gerçekleştiremez"
     * diyor; bu yüzden mailto açabilen uygulamalar tek tek bulunup her birine paketli ACTION_SEND hazırlanır.
     * Ek kabul eden uygulama yoksa görselsiz mailto taslağı açılır.
     */
    @PluginMethod
    public void email(PluginCall call) {
        try {
            android.content.pm.PackageManager pm = getContext().getPackageManager();
            String to = call.getString("to", ""), subject = call.getString("subject", ""), body = call.getString("body", "");
            File f = new File(getContext().getCacheDir(), call.getString("path", ""));
            Uri uri = f.exists() ? FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", f) : null;
            java.util.List<android.content.pm.ResolveInfo> mailApps = pm.queryIntentActivities(new Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:")), 0);
            java.util.ArrayList<Intent> targets = new java.util.ArrayList<>();
            java.util.HashSet<String> seen = new java.util.HashSet<>();
            for (android.content.pm.ResolveInfo ri : mailApps) {
                String pkg = ri.activityInfo.packageName;
                if (!seen.add(pkg)) continue;
                Intent send = new Intent(Intent.ACTION_SEND);
                send.setType(uri != null ? "image/png" : "text/plain");
                send.putExtra(Intent.EXTRA_EMAIL, new String[] { to });
                send.putExtra(Intent.EXTRA_SUBJECT, subject);
                send.putExtra(Intent.EXTRA_TEXT, body);
                if (uri != null) {
                    send.putExtra(Intent.EXTRA_STREAM, uri);
                    send.setClipData(ClipData.newRawUri("", uri));
                    send.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                }
                send.setPackage(pkg);
                if (send.resolveActivity(pm) != null) targets.add(send);
            }
            Intent open;
            if (targets.isEmpty()) {
                if (mailApps.isEmpty()) { call.reject("e-posta uygulaması yok"); return; }
                // ek kabul eden yok: görselsiz taslak
                open = new Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:" + Uri.encode(to) + "?subject=" + Uri.encode(subject) + "&body=" + Uri.encode(body)));
            } else if (targets.size() == 1) {
                open = targets.get(0);
            } else {
                open = Intent.createChooser(targets.remove(0), "E-posta uygulamanı seç");
                open.putExtra(Intent.EXTRA_INITIAL_INTENTS, targets.toArray(new android.os.Parcelable[0]));
            }
            open.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(open);
            call.resolve();
        } catch (Exception e) {
            call.reject(e.getMessage());
        }
    }
}
