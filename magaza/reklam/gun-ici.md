# Gün içi anlık rakamlar (Google Ads "Bugün" ekranı, kullanıcının ekran görüntülerinden)

Karşılaştırma kuralı (29 Kas, kullanıcı isteği): her gün içi rakamı **dün** ve **geçen haftanın aynı günü** ile karşılaştır. Saatlik CSV (`saatlik/`) varsa onu, yoksa bu dosyadaki anlık rakamları kullan (ara saatler doğrusal tahmin, "~" ile belirt).

| Gün | Saat | Harcama | Yükleme | Yükleme başı |
|---|---|---|---|---|
| 27 Kas Cum | 10:30 | ~₺75 | 5 | ~₺15 |
| 27 Kas Cum | 20:20 | ₺263,45 | 52 | ₺5,07 |
| 27 Kas Cum | 23:00 | ₺324,29 | 72 | ₺4,50 |
| 27 Kas Cum | kapanış | ₺334,45 | 75 | ₺4,46 |
| 28 Kas Cmt | 08:00 | ₺31,57 | 10 | ₺3,16 |
| 28 Kas Cmt | 10:00 | ₺66,91 | 17 | ₺3,94 |
| 28 Kas Cmt | 15:50 | ₺196,06 | 48 | ₺4,08 |
| 28 Kas Cmt | 18:06 | ₺228,90 | 59 | ₺3,88 |
| 28 Kas Cmt | 21:00 | ₺275,75 | 76 | ₺3,63 |
| 28 Kas Cmt | kapanış | ₺322,93 | 86 | ₺3,76 |
| 29 Kas Paz | 12:30 | ₺65,13 | 16 | ₺4,07 |
| 29 Kas Paz | 13:35 | ₺87,84 | 25 | ₺3,51 |
| 29 Kas Paz | 14:20 | ₺106,24 | 29 | ₺3,66 |
| 29 Kas Paz | 17:18 | ₺183,28 | 50 | ₺3,67 |
| 30 Kas Pzt (Cyber Monday) | 12:15 | ₺58,91 | 9 | ₺6,55 |
| 30 Kas Pzt (Cyber Monday) | 15:10 | ₺86,36 | 12 | ₺7,20 |
| 30 Kas Pzt (Cyber Monday) | ~17:45 | ₺133,85 | 20 | ₺6,69 |
| 30 Kas Pzt (Cyber Monday) | 18:30 | ₺165,53 | 28 | ₺5,91 |
| 30 Kas Pzt (Cyber Monday) | 19:00 | ~₺181,66 | 31 | ₺5,86 |
| 30 Kas Pzt (Cyber Monday) | 20:43 | ~₺234,52 | 44 | ₺5,33 |
| 1 Ara Sal (bütçe ₺400) | 17:53 | ₺252,60 | 51 | ₺4,95 |
| 1 Ara Sal (bütçe ₺400) | 18:50 | ~₺298,52 | 68 | ₺4,39 |
| 1 Ara Sal (bütçe ₺400) | 19:56 | ~₺326,80 | 76 | ₺4,30 |
| 1 Ara Sal (bütçe ₺400) | 21:45 | ~₺368,10 | 90 | ₺4,09 |
| 2 Ara Çar (bütçe ₺400) | 16:30 | ₺124,56 | 21 | ₺5,93 |
| 3 Ara Per (bütçe ₺400) | 11:45 | ₺35,37 | 5 | ₺7,07 |
| 3 Ara Per (bütçe ₺400) | 14:30 | ₺57,65 | 10 | ₺5,76 |
| 5 Ara Cmt (Genel 13 / GLP-1 3) | 16:17 | ~₺191,8 | 16 | ₺11,99 |
| 5 Ara Cmt (Genel 23 / GLP-1 5) | 21:05 | ~₺335 | 28 | ₺11,97 |
| 6 Ara Paz (Genel 2 / GLP-1 1) | 10:00 | ~₺74,6 | 3 | ₺24,86 |
| 6 Ara Paz (Genel 6 / GLP-1 3; 126 tık) | 13:24 | ₺147,98 | 9 | ₺16,44 |
| 6 Ara Paz (Genel 33 / GLP-1 8) | 23:30 | ~₺410 | 41 | ₺10,00 |
| 7 Ara Pzt (₺300; Genel 5 / GLP-1 0) | 14:05 | ~₺55 | 5 | ₺11,06 |
| 10 Ara Çar (₺300; Genel 3 / GLP-1 11; 103 tık, GLP-1 TO %11,6) | 14:20 | ₺120,66 | 14 | ₺8,62 |
