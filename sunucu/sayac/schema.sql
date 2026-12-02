-- Hafif anonim sayım: yalnızca günlük sayaçlar. IP, kimlik, zaman damgası ya da ham istek yok.
CREATE TABLE IF NOT EXISTS sayac (
  gun   TEXT NOT NULL,   -- Türkiye günü (UTC+3), YYYY-MM-DD
  olay  TEXT NOT NULL,
  p     TEXT NOT NULL,   -- android | ios | test
  v     TEXT NOT NULL,   -- uygulama sürümü
  g     TEXT NOT NULL,   -- kurulumdan bu yana gün: 0–30, 31-60, 60+
  h     TEXT NOT NULL,   -- kurulum haftası (ISO), ör. 2026-W49
  ek    TEXT NOT NULL,   -- ek alanlar, sıralı anahtar=değer (& ile)
  adet  INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (gun, olay, p, v, g, h, ek)
);
