# Cam şişe koleksiyonu — render aracı ve devir notu

Şişe seçim ekranı için fotogerçekçi cam şişe görselleri. Görseller yapay zekâ
çizimi değil; Blender (Cycles, ışın izleme) ile gerçek 3B geometri ve fiziksel
cam malzemesinden (kırılma indisi 1,52) üretilir.

## Çalıştırma

```
python3 -m venv venv && ./venv/bin/pip install bpy      # Blender 5.3, Python 3.13
./venv/bin/python sise_render.py 01-silindir --onizleme --cikti /tmp/p.png   # ~15 sn, 540×960
./venv/bin/python sise_render.py 01-silindir --cikti ../../assets/siseler/01-silindir.png  # ~3,5 dk, 1080×1920
```

Çıktı saydam arka planlı PNG'dir (cam da alfa geçirir; koyu zemin üzerinde
kullanılmak üzere ışıklandırıldı). `--fon` ile koyu lacivert-mor fon ve yansımalı
zemin eklenir.

## Yeni şişe eklemek

`sise_render.py` içindeki `TASARIMLAR` sözlüğüne kayıt eklenir:

- `dis`: dış profil — taban merkezinden ağza `(yarıçap, yükseklik, köşe yuvarlama)` noktaları, metre.
- `ic`: iç boşluk — ağızdan iç taban merkezine. Duvar kalınlığı ve taban kalınlığı buradan çıkar.
- `kapak`: tip (`tirtikli`), alt/üst yükseklik, yarıçap.
- `kesit`: 2.0 yuvarlak; 4–8 arası yuvarlak köşeli kare gövde.

Işık, fon, kamera ve malzeme tüm tasarımlarda ortaktır; kamera şişe yüksekliğine
göre kendini ayarlar (şişe kadrajın ~%72'si). Koleksiyon tutarlılığı için
`studyo()` ve malzemelere dokunmayın.

## Koleksiyon kuralı

Her şişe siluetiyle ayırt edilmeli: gövde, omuz, boyun, taban ve kapak birlikte
değişir. Yalnızca renk ya da kapak değişikliği yeni tasarım sayılmaz.

| No | Ad | Gövde | Omuz | Boyun | Taban | Kapak | Durum |
|----|----|-------|------|-------|-------|-------|-------|
| 01 | silindir | düz silindir | yuvarlak | kısa, geniş, bilezikli | 12 mm, çukurlu | siyah tırtıklı vidalı | hazır |
| 02 | kare | kısa, yuvarlak köşeli kare (`kesit` 5) | düz, keskin | çok kısa | çok kalın blok | geniş düz disk | öneri |
| 03 | damla | aşağı doğru genişleyen damla | omuzsuz, sürekli eğri | uzun, ince | geniş, ağır | mantar tıpa | öneri |
| 04 | küre | küresel gövde | yok | orta, silindir | küçük halka ayak | küre cam tıpa | öneri |
| 05 | konik | yukarı daralan koni | keskin açılı | kısa | en geniş yer taban | kulplu kilitli kapak | öneri |
| 06 | fıçı | bombeli, kısa-geniş | yumuşak | geniş ağız | ince, düz | geniş metal kapak | öneri |

02–06 için gereken ekler: yeni kapak tipleri (`kapak_olustur` içinde `tip`e göre
dal), 05 için tel kilit geometrisi.

## Bilinenler

- Şişe boş. İçine su istenirse iç profilden ikinci bir hacim (IOR 1,33) eklenmeli.
- Açık renkli zeminde cam neredeyse görünmez; görseller koyu tema içindir.
