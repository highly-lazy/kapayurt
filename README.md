# Bizayla Business Portfolio — README

## Fayl strukturasi

```
bizayla-site/
├── index.html         ← Asosiy fayl
├── style.css          ← Dizayn
├── script.js          ← Funksiyalar
└── media/
    ├── logos/         ← Logolar (PNG)
    │   ├── bizayla.png
    │   ├── kapayurt.png
    │   └── uzsalt.png
    ├── kapayurt/      ← Kapayurt rasmlari (1.jpg...13.jpg, vd.mp4)
    ├── uzsalt/        ← UzSalt rasmlari + tuz.jpg, novvot.jpg, ziravorlar.jpg
    ├── bizhup/        ← Bizhup rasmlari (1.jpg...6.jpg)
    ├── edumeer/       ← Edumeer rasmlari (1.jpg...5.jpg)
    └── novvot/        ← Novvot rasmlari (1.jpg...6.jpg)
```

## Media fayllarni qo'shish

### Logolar (media/logos/)
- `bizayla.png` — Preloader va header uchun (PNG, transparent background)
- `kapayurt.png` — Kapayurt logo
- `uzsalt.png` — UzSalt logo

### Kapayurt (media/kapayurt/)
- `1.jpg` ... `13.jpg` — Turizm rasmlari (✅ TAYYOR)
- `vd.mp4` — Video reel (✅ TAYYOR)
- `poster.jpg` — Video thumbnail (qo'shing)

### UzSalt (media/uzsalt/)
- `tuz.jpg` — Osh tuzi mahsuloti rasmi
- `novvot.jpg` — Novvot mahsuloti rasmi
- `ziravorlar.jpg` — Ziravorlar mahsuloti rasmi
- `1.jpg` ... `6.jpg` — Qo'shimcha galerya rasmlari

### Bizhup (media/bizhup/)
- `1.jpg` ... `6.jpg` — Bizhup rasmlari

### Edumeer (media/edumeer/)
- `1.jpg` ... `5.jpg` — Edumeer rasmlari

### Novvot (media/novvot/)
- `1.jpg` ... `6.jpg` — Novvot rasmlari

## GitHub → Vercel deploy

1. `bizayla-site/` papkasini GitHub repoga yuklang
2. Vercel.com da "New Project" → GitHub reponi tanlang
3. Root directory: `bizayla-site`
4. Deploy!

## Tillar
- UZ (O'zbek) — standart
- RU (Rus) 
- EN (Ingliz)

## Ranglar (o'zgartirish uchun style.css da)
- `--navy: #0d1b2e` — asosiy qovoq rang
- `--gold: #c9a84c` — oltin rang (aksent)
- `--off-white: #f5f2ec` — fon rangi

## Aloqa ma'lumotlarini yangilash
`index.html` da `#contact` section ni toping va telefon/email ma'lumotlarini qo'shing.
