# Referensi script.json & komponen

## Struktur file

```jsonc
{
  "title": "Judul asli dari pengguna",
  "slug": "judul-dalam-kebab-case",
  "music": "assets/music/nama.mp3",        // opsional, musik latar (volume 0.12)
  "voice": { "edge_voice": "id-ID-GadisNeural" }, // opsional, menimpa brand.json
  "youtube": {
    "title": "...", "description": "...", "tags": ["..."],
    "short_title": "... #shorts", "short_description": "..."
  },
  "thumbnail": { "long": { "bg": "cream", "elements": [...] }, "short": { "bg": "cream", "elements": [...] } },
  "long":  { "scenes": [ ... ] },   // 1920x1080
  "short": { "scenes": [ ... ] }    // 1080x1920
}
```

## Adegan (scene)

```jsonc
{
  "narration": "Teks yang dibacakan. Durasi adegan otomatis mengikuti panjang suara.",
  "bg": "cream",            // cream | mint | night | navy | pink | sky | peach | sand | lavender | white | #hex
  "transition": "fade",     // fade (default) | cut | slide
  "zoom": 1.06,             // opsional: kamera pelan mendekat sepanjang adegan
  "duration": 3,            // opsional: paksa durasi (detik), mis. adegan tanpa narasi
  "disclaimer": true,       // (long) tampilkan "Ilustrasi edukatif, bukan saran investasi"
  "audio": "rekaman/01.mp3",// opsional: pakai rekaman suara sendiri
  "elements": [ ... ]
}
```

## Properti umum elemen

| Properti | Arti |
|---|---|
| `type` | nama komponen (lihat di bawah) |
| `x`, `y` | posisi dalam piksel (atau `"50%"`). Titik jangkar: lihat kolom *anchor* |
| `scale` | skala (default 1) |
| `at` | kapan muncul: detik dari awal adegan, **atau isyarat kata** `"@rumah"` (saat kata "rumah" diucapkan), `"@dua puluh"` (frasa), `"@rumah#2"` (kemunculan ke-2), `"@rumah+0.3"`, `"@rumah/end"` (saat kata selesai), `"end-1"` |
| `in` | animasi masuk: `pop` (default) `fade` `up` `down` `left` `right` `zoom` `drop` `grow` `draw` `type` `none` |
| `inDur` | lama animasi masuk (detik) |
| `outAt`, `out` | hilang sebelum adegan selesai: `out`: `fade` `pop` `left` `right` `up` |
| `loop` | gerak terus: `bob` `float` `pulse` `sway` `spin` `shake` `fall` (jatuh berulang, `speed`) |
| `move` | `[{ "to": [x, y], "at": "@kata", "dur": 2, "ease": "inout" / "lin" }]` |
| `steps` | waktu kemunculan sub-bagian (pesan chat, baris daftar, segmen bar…) — isi isyarat kata per item |
| `stepEvery` | jeda antar sub-bagian bila `steps` tidak diisi (default 0.5 detik) |
| `pulseAt`, `shakeAt` | denyut / getar sekali pada waktu tertentu |
| `flip` | cermin horizontal |
| `rot` | rotasi (derajat) |
| `z` | urutan tumpuk (lebih besar = di depan) |
| `boil` | garis bergetar ala gambar tangan (default: aktif untuk ilustrasi, mati untuk teks) |

Teks di semua komponen mendukung `*kata*` (warna aksen), `~~kata~~` (dicoret), dan `\n` (baris baru).

## Komponen

| type | anchor | Props penting |
|---|---|---|
| `person` | bawah-tengah (kaki), tinggi ±430px | `mood`: happy, grin, neutral, sad, worried, shock · `pose`: stand, wave, arms_up, hold_phone, point, shrug, think, sit · `walk`: true · `shirt` `pants` `skin` `hair` · `hairStyle`: short, long, bun, bald, hijab · `hijab` (warna) · `glasses` |
| `title_box` | kiri-atas | `heading` (hitam), `box` (kotak biru, teks putih), `w`, `headingSize`, `boxSize`, `fit` (kotak selebar teks), `inset`. Sub-langkah: 0 = heading, 1 = kotak |
| `text` | tengah | `text` `size` `weight` (600-900) `color` `accent` `display` (font Inter Display) `align` `w`/`maxW` `glow` `typing` (+ `in:"type"`) · `count`: `[dari, ke, "prefix", "suffix", desimal]` |
| `calendar` | tengah | `header` `value` `color` `count:[dari,ke]` |
| `phone` | tengah, 330×620 | `title` `subtitle` `color` `messages:[{name,text,image,color,me}]` (`image`: nama komponen mis. `"house"`) — pakai `steps` |
| `bubble` | tengah | `kind`: thought / speech · `text` `w` `h` `size` `typing` |
| `pill` | tengah | `text` `color` `textColor` `size` |
| `card` | tengah | `title` `value` `caption` `icon:{type,...}` `w` `color` `bg` `count` |
| `bar_split` | tengah | `title` `w` `h` `segments:[{label,value,color,textColor}]` — pakai `steps` |
| `bars` | bawah | `items:[{label,value,color,valueLabel}]` `w` `h` — pakai `steps` (tumbuh) |
| `line_chart` | tengah | `series:[{points:[..],color,area,label}]` `xLabels` `title` `w` `h` `drawDelay` `drawDur` |
| `timeline` | tengah | `min` `max` `step` `fill` (nilai) `dashed:{value,label}` |
| `checklist` | tengah | `title` `items:[..]` `size` `check` — pakai `steps` |
| `rows` | tengah | `title` `items:[{label,value}]` (mis. mutasi rekening) — pakai `steps` |
| `stack` | bawah | `items:[..]` `colors` (tumpukan cicilan/beban) — pakai `steps` |
| `book` | tengah | `label` `number` `caption` `color` |
| `icon` | tengah | `name`: x, check, heart, sparkle, arrow_up, arrow_down, arrow_right, question, warning, lock, shield, chart_up, card, cart, car, bulb, piggy, phone, earphone, shoe, pot, gold, wallet, footprints · `size` `color` |
| `coin` / `coins` / `banknote` | tengah / bawah / tengah | `label` / `stacks`,`heights` / `w`,`color` |
| `house` `building` `tree` | bawah | `color` `roof` / `label` `floors` `cols` `w` `h` |
| `bed` `desk` `laptop` `monitor` `plant` | bawah | `w`, `screen` |
| `window` | tengah | `sky`: day, sunset, dusk, night · `city` · `curtains` · `w` `h` |
| `clock` `shelf` `cloud` `sun` | tengah | — |
| `floor` | seluruh lebar, mulai `y` | `style`: plain, wainscot (panel kayu), grass, road · `color` |
| `landscape` | layar penuh | gunung + jalan berliku (pakai `in:"draw"`, `drawDur`) |
| `skyline` | layar penuh | deretan gedung di bawah (`y` dasar, `min`, `var`) |
| `spotlight` | tengah | `r` (cahaya kuning lembut di belakang tokoh) |
| `circle` / `rect` | tengah | `r`,`color`,`inner` / `w`,`h`,`color`,`text` |
| `endcard` | tengah | `text` `sub` (penutup Shorts) |
| `image` | tengah | `src` (PNG milik sendiri, relatif ke folder proyek atau root) `w` `h` |
| `svg` | tengah | `markup` (SVG mentah), `w`, `h` — untuk ilustrasi khusus |
| `group` | tengah | `children:[{type,dx,dy,scale,...}]`, `w`, `h` |

## Tata letak yang terbukti rapi

**Shorts 1080×1920**: label brand di kiri atas (otomatis). Judul/teks utama di y≈300-480. Ilustrasi utama di y≈600-1400. **Subtitle ada di y≈1520 — jangan taruh elemen penting di y 1430-1620.** Bagian bawah (>1650) sering tertutup UI YouTube.

**Video panjang 1920×1080**: teks judul di y≈120-280. Ilustrasi di tengah. **Subtitle di y≈945 — kosongkan y 880-1010 dari teks penting.** Tokoh berdiri dengan kaki di y≈1000-1070 (sedikit tertutup subtitle itu wajar, seperti contoh).
