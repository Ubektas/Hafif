"""Cam şişe koleksiyonu — parametrik Blender (Cycles) render aracı.

Kullanım:
    python sise_render.py <tasarim-adi> [--onizleme] [--cikti dosya.png]

Her tasarım TASARIMLAR sözlüğünde bir kayıttır. Şişe, (yarıçap, yükseklik,
köşe-yuvarlama) noktalarından oluşan bir kesit profilinin eksen etrafında
döndürülmesiyle üretilir; "kesit" alanı ile gövde yuvarlak yerine köşeli
(süper-elips) yapılabilir. Ölçüler metre cinsindendir.
"""
import argparse
import math
import os
import sys

import bpy  # bmesh, bpy yüklendikten sonra gelir
import bmesh

# --------------------------------------------------------------------------
# Tasarımlar
# --------------------------------------------------------------------------
# dis : şişenin dış profili, tabanın merkezinden ağız kenarına (r, z, yuvarlama)
# ic  : iç boşluk profili, ağız kenarından iç tabanın merkezine
# kapak: tip, alt z, üst z, yarıçap
# kesit: 2.0 = yuvarlak; büyüdükçe kareye yaklaşır (süper-elips üssü)
TASARIMLAR = {
    # 01 — Uzun, zarif silindir; hafif bombeli omuz; dar boyun; tırtıklı kapak
    "01-silindir": {
        "dis": [
            (0.0000, 0.0030, 0),
            (0.0230, 0.0030, 0.004),   # taban çukuru (punt)
            (0.0275, 0.0000, 0.002),   # oturma halkası
            (0.0340, 0.0000, 0.006),   # topuk
            (0.0340, 0.1700, 0.030),   # bombeli omuz
            (0.0130, 0.1980, 0.009),   # boyun dibi
            (0.0130, 0.2200, 0.0008),
            (0.0152, 0.2215, 0.0010),  # boyun bileziği
            (0.0152, 0.2250, 0.0010),
            (0.0130, 0.2265, 0.0008),
            (0.0130, 0.2440, 0.0010),  # ağız
        ],
        "ic": [
            (0.0100, 0.2440, 0.0010),
            (0.0100, 0.2010, 0.009),
            (0.0308, 0.1720, 0.026),
            (0.0308, 0.0150, 0.009),   # kalın taban: 15 mm cam
            (0.0000, 0.0165, 0),
        ],
        "kapak": {"tip": "tirtikli", "alt": 0.2285, "ust": 0.2500, "r": 0.0158},
        "kesit": 2.0,
    },
}

SEGMENT = 192


# --------------------------------------------------------------------------
# Geometri
# --------------------------------------------------------------------------
def yuvarla(noktalar, adim=10):
    """Köşeleri verilen yarıçapla yuvarlatılmış yoğun (r, z) listesi döndürür."""
    cikti = []
    n = len(noktalar)
    for i, (r, z, f) in enumerate(noktalar):
        if f <= 0 or i == 0 or i == n - 1:
            cikti.append((r, z))
            continue
        pr, pz, _ = noktalar[i - 1]
        nr, nz, _ = noktalar[i + 1]
        d1 = math.hypot(r - pr, z - pz)
        d2 = math.hypot(nr - r, nz - z)
        a = min(f, d1 * 0.48)
        b = min(f, d2 * 0.48)
        ar, az = r + (pr - r) * a / d1, z + (pz - z) * a / d1
        br, bz = r + (nr - r) * b / d2, z + (nz - z) * b / d2
        for k in range(adim + 1):
            t = k / adim
            u = 1 - t
            cikti.append((u * u * ar + 2 * u * t * r + t * t * br,
                          u * u * az + 2 * u * t * z + t * t * bz))
    return cikti


def kesit_carpani(aci, us):
    """Süper-elips: us=2 daire, us büyüdükçe yuvarlak köşeli kare."""
    if us == 2.0:
        return 1.0
    c, s = abs(math.cos(aci)), abs(math.sin(aci))
    return (c ** us + s ** us) ** (-1.0 / us)


def dondur(ad, profil, us=2.0, r_fonk=None, segment=SEGMENT):
    """(r, z) profilini eksen etrafında döndürüp kapalı bir ağ üretir."""
    bm = bmesh.new()
    halkalar = []
    for r, z in profil:
        if r < 1e-7:
            halkalar.append([bm.verts.new((0, 0, z))])
            continue
        halka = []
        for s in range(segment):
            a = 2 * math.pi * s / segment
            rr = r * kesit_carpani(a, us)
            if r_fonk:
                rr = r_fonk(rr, z, a)
            halka.append(bm.verts.new((rr * math.cos(a), rr * math.sin(a), z)))
        halkalar.append(halka)
    for h1, h2 in zip(halkalar, halkalar[1:]):
        for s in range(segment):
            t = (s + 1) % segment
            if len(h1) == 1 and len(h2) == 1:
                continue
            if len(h1) == 1:
                bm.faces.new((h1[0], h2[s], h2[t]))
            elif len(h2) == 1:
                bm.faces.new((h1[s], h2[0], h1[t]))
            else:
                bm.faces.new((h1[s], h2[s], h2[t], h1[t]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    ag = bpy.data.meshes.new(ad)
    bm.to_mesh(ag)
    bm.free()
    for p in ag.polygons:
        p.use_smooth = True
    nesne = bpy.data.objects.new(ad, ag)
    bpy.context.collection.objects.link(nesne)
    return nesne


def sise_olustur(t):
    profil = yuvarla(t["dis"]) + yuvarla(t["ic"])
    nesne = dondur("Sise", profil, us=t.get("kesit", 2.0))
    nesne.data.materials.append(cam_malzeme())
    return nesne


def kapak_olustur(k):
    r, alt, ust = k["r"], k["alt"], k["ust"]
    h = ust - alt
    profil = yuvarla([
        (0.0, alt, 0),
        (r - 0.0010, alt, 0.0004),
        (r, alt + 0.0010, 0.0004),
        (r, alt + h * 0.14, 0),      # alt düz bant
        (r, ust - h * 0.14, 0),      # üst düz bant
        (r, ust, 0.0016),
        (r - 0.0045, ust, 0.0006),
        (r - 0.0052, ust - 0.0006, 0.0004),
        (0.0, ust - 0.0006, 0),
    ], adim=6)
    # tırtıl bölgesinde yoğun dikey örnekleme
    yogun = []
    for (r1, z1), (r2, z2) in zip(profil, profil[1:]):
        yogun.append((r1, z1))
        if abs(r1 - r) < 1e-9 and abs(r2 - r) < 1e-9 and z2 - z1 > h * 0.3:
            for i in range(1, 40):
                yogun.append((r, z1 + (z2 - z1) * i / 40))
    yogun.append(profil[-1])

    z0, z1 = alt + h * 0.14, ust - h * 0.14
    dis_sayisi = 64

    def tirtil(rr, z, a):
        if k["tip"] != "tirtikli" or rr < r - 1e-6 or z < z0 or z > z1:
            return rr
        kenar = min(1.0, (z - z0) / 0.0008, (z1 - z) / 0.0008)
        dalga = abs(((a * dis_sayisi / (2 * math.pi)) % 1.0) - 0.5) * 2  # 0..1
        return rr - 0.00055 * kenar * (1 - dalga)

    nesne = dondur("Kapak", yogun, r_fonk=tirtil, segment=dis_sayisi * 8)
    nesne.data.set_sharp_from_angle(angle=math.radians(35))
    nesne.data.materials.append(kapak_malzeme())
    return nesne


# --------------------------------------------------------------------------
# Malzemeler
# --------------------------------------------------------------------------
def cam_malzeme():
    m = bpy.data.materials.new("Cam")
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (1, 1, 1, 1)
    b.inputs["Roughness"].default_value = 0.0
    b.inputs["IOR"].default_value = 1.52
    b.inputs["Transmission Weight"].default_value = 1.0
    # kalın camda hafif soğuk ton
    v = nt.nodes.new("ShaderNodeVolumeAbsorption")
    v.inputs["Color"].default_value = (0.80, 0.93, 1.0, 1)
    v.inputs["Density"].default_value = 9.0
    nt.links.new(v.outputs[0], nt.nodes["Material Output"].inputs["Volume"])
    return m


def kapak_malzeme():
    m = bpy.data.materials.new("KapakSiyah")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.012, 0.012, 0.014, 1)
    b.inputs["Roughness"].default_value = 0.50
    b.inputs["Specular IOR Level"].default_value = 0.10
    return m


# --------------------------------------------------------------------------
# Stüdyo
# --------------------------------------------------------------------------
def isik(ad, konum, hedef, boyut, guc, renk, alici="Urun"):
    """Şerit softbox. Işıklar yalnızca ürünü aydınlatır; zemin karanlık kalır."""
    veri = bpy.data.lights.new(ad, "AREA")
    veri.shape = "RECTANGLE"
    veri.size, veri.size_y = boyut
    veri.energy = guc
    veri.color = renk
    n = bpy.data.objects.new(ad, veri)
    n.location = konum
    bpy.context.collection.objects.link(n)
    bak(n, hedef)
    n.light_linking.receiver_collection = bpy.data.collections[alici]
    return n


def bak(nesne, hedef):
    from mathutils import Vector
    yon = Vector(hedef) - nesne.location
    nesne.rotation_euler = yon.to_track_quat("-Z", "Y").to_euler()


def studyo(yukseklik):
    orta = yukseklik / 2
    # Arka fon: ortada lacivert-mor parıltı, kenarlara doğru siyah
    bpy.ops.mesh.primitive_plane_add(size=6, location=(0, 1.4, orta),
                                     rotation=(math.radians(90), 0, 0))
    fon = bpy.context.object
    m = bpy.data.materials.new("Fon")
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    co = nt.nodes.new("ShaderNodeTexCoord")
    mp = nt.nodes.new("ShaderNodeMapping")
    sx, sy = 15.0, 15.0   # büyüdükçe parıltı daralır
    mp.inputs["Location"].default_value = (-0.5 * sx, -0.515 * sy, 0)
    mp.inputs["Scale"].default_value = (sx, sy, 1)
    gr = nt.nodes.new("ShaderNodeTexGradient")
    gr.gradient_type = "QUADRATIC_SPHERE"
    rp = nt.nodes.new("ShaderNodeValToRGB")
    e = rp.color_ramp.elements
    e[0].position, e[0].color = 0.0, (0.0015, 0.0015, 0.004, 1)
    e[1].position, e[1].color = 1.0, (0.11, 0.05, 0.26, 1)
    orta_r = rp.color_ramp.elements.new(0.45)
    orta_r.color = (0.012, 0.016, 0.065, 1)
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Strength"].default_value = 1.0
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    nt.links.new(co.outputs["UV"], mp.inputs["Vector"])
    nt.links.new(mp.outputs[0], gr.inputs["Vector"])
    nt.links.new(gr.outputs["Fac"], rp.inputs["Fac"])
    nt.links.new(rp.outputs["Color"], em.inputs["Color"])
    nt.links.new(em.outputs[0], out.inputs["Surface"])
    fon.data.materials.append(m)

    # Zemin: koyu, yarı parlak — hafif yansıma
    bpy.ops.mesh.primitive_plane_add(size=6, location=(0, 0, 0))
    zemin = bpy.context.object
    zm = bpy.data.materials.new("Zemin")
    zm.use_nodes = True
    zb = zm.node_tree.nodes["Principled BSDF"]
    zb.inputs["Base Color"].default_value = (0.004, 0.004, 0.008, 1)
    zb.inputs["Roughness"].default_value = 0.30
    zemin.data.materials.append(zm)

    hedef = (0, 0, orta)
    mavi, beyaz = (0.55, 0.75, 1.0), (1.0, 1.0, 1.0)
    # Arka-yan şerit softbox'lar: cam kenarlarını çizen ışık
    isik("KenarSol", (-0.42, 0.38, orta + 0.02), hedef, (0.10, 0.75), 90, mavi, "Cam")
    isik("KenarSag", (0.42, 0.38, orta + 0.02), hedef, (0.10, 0.75), 80, beyaz, "Cam")
    # Ön-yan şeritler: gövdede uzun dikey yansımalar
    isik("OnSol", (-0.55, -0.60, orta + 0.05), hedef, (0.07, 1.30), 44, beyaz)
    isik("OnSag", (0.75, -0.45, orta + 0.05), hedef, (0.05, 1.30), 24, mavi)
    # Kapak için zayıf kenar ışıkları (siyah kalsın, yalnızca kenarı çizilsin)
    isik("KapakSol", (-0.42, 0.38, yukseklik), (0, 0, yukseklik), (0.06, 0.20), 5, mavi, "Kapak")
    isik("KapakSag", (0.42, 0.38, yukseklik), (0, 0, yukseklik), (0.06, 0.20), 4, beyaz, "Kapak")
    # Üst ışık: kapak ve omuz
    isik("Ust", (0.0, -0.10, yukseklik + 0.45), (0, 0, yukseklik), (0.35, 0.25), 12, beyaz)

    dunya = bpy.data.worlds.new("Dunya")
    dunya.use_nodes = True
    dunya.node_tree.nodes["Background"].inputs["Color"].default_value = (0, 0, 0, 1)
    bpy.context.scene.world = dunya


def kamera(yukseklik, doluluk=0.72):
    veri = bpy.data.cameras.new("Kamera")
    veri.lens = 100
    veri.sensor_fit = "VERTICAL"
    veri.sensor_height = 36
    n = bpy.data.objects.new("Kamera", veri)
    gorus = 2 * math.atan(18 / veri.lens)
    mesafe = (yukseklik / doluluk) / (2 * math.tan(gorus / 2))
    n.location = (0, -mesafe, yukseklik * 0.60)
    bpy.context.collection.objects.link(n)
    bak(n, (0, 0, yukseklik * 0.49))
    bpy.context.scene.camera = n


# --------------------------------------------------------------------------
def render(ad, cikti, onizleme=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    t = TASARIMLAR[ad]
    urun = bpy.data.collections.new("Urun")
    bpy.context.scene.collection.children.link(urun)
    for ad, n in (("Cam", sise_olustur(t)), ("Kapak", kapak_olustur(t["kapak"]))):
        k = bpy.data.collections.new(ad)
        urun.children.link(k)
        k.objects.link(n)
    yukseklik = t["kapak"]["ust"]
    studyo(yukseklik)
    kamera(yukseklik)

    s = bpy.context.scene
    s.render.engine = "CYCLES"
    s.cycles.device = "CPU"
    s.cycles.samples = 48 if onizleme else 320
    s.cycles.use_denoising = True
    s.cycles.max_bounces = 24
    s.cycles.transmission_bounces = 24
    s.cycles.glossy_bounces = 12
    s.cycles.sample_clamp_indirect = 8.0
    s.render.resolution_x = 1080
    s.render.resolution_y = 1920
    s.render.resolution_percentage = 50 if onizleme else 100
    s.view_settings.view_transform = "AgX"
    s.view_settings.look = "AgX - Medium High Contrast"
    s.render.image_settings.file_format = "PNG"
    s.render.filepath = os.path.abspath(cikti)
    bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("tasarim", choices=sorted(TASARIMLAR))
    p.add_argument("--onizleme", action="store_true")
    p.add_argument("--cikti")
    a = p.parse_args(sys.argv[1:])
    render(a.tasarim, a.cikti or f"{a.tasarim}.png", a.onizleme)
