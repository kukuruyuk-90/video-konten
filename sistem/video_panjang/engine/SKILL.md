---
name: jago-video
description: Membuat video YouTube 16:9, YouTube Shorts 9:16, dan thumbnail bergaya channel Jago Invest (ilustrasi 2D gambar tangan, latar kertas krem, subtitle karaoke kuning, kotak judul biru) hanya dari sebuah judul. Gunakan setiap kali pengguna memberi judul video, minta "buat video", "buat shorts", "buat thumbnail", atau konten YouTube Jago Invest.
---

# Jago Video — dari judul jadi video YouTube, Shorts & thumbnail

Skill ini berisi mesin render lengkap (Node.js + Chrome headless + FFmpeg). Kamu menulis naskah dan
rancangan adegan ke `script.json`, lalu `render.mjs` merender semuanya.

Dalam dokumen ini, `SKILL_DIR` = folder tempat SKILL.md ini berada (lihat "Base directory" saat skill dimuat).
Proyek video disimpan di **folder kerja pengguna**: `projects/<slug>/` (relatif ke direktori kerja saat ini).

## 0. Cek prasyarat (sekali per sesi)

```bash
node -v        # harus v22 atau lebih baru (butuh WebSocket bawaan)
ffmpeg -version
```
Chrome/Edge dicari otomatis (atau set env `CHROME_PATH`). Bila ada yang kurang, beri tahu pengguna cara
memasangnya (Windows: `winget install OpenJS.NodeJS Gyan.FFmpeg`; macOS: `brew install node ffmpeg`) dan berhenti.

## 1. Alur kerja saat diberi judul

1. **Slug** dari judul (huruf kecil, tanda hubung). Buat `projects/<slug>/script.json`.
2. **Tulis script.json** — referensi lengkap komponen & properti: `SKILL_DIR/references/KOMPONEN.md`.
   Contoh lengkap yang sudah teruji: `SKILL_DIR/references/contoh-script.json` (baca dulu sebelum menulis).
3. **Validasi visual cepat**:
   `node SKILL_DIR/render.mjs projects/<slug>/script.json --stills`
   lalu **lihat** gambar di `projects/<slug>/output/stills_long/`, `stills_short/`, `thumbnail.jpg`,
   `short_cover.jpg`. Perbaiki elemen yang tumpang tindih, terpotong, tertutup subtitle, atau terlalu kecil.
4. **Render final**: `node SKILL_DIR/render.mjs projects/<slug>/script.json`
5. Laporkan: `long.mp4`, `short.mp4`, `thumbnail.jpg`, `short_cover.jpg`, `long.srt`/`short.srt`,
   `youtube.txt` (judul, deskripsi, tag), durasi, dan suara yang dipakai.

Opsi: `--only long|short|thumb`, `--preview` (setengah resolusi, 15 fps), `--voice none|edge|elevenlabs`,
`--workers N`, `--fps N`.

## 2. Gaya naskah (ikuti channel)

- Bahasa Indonesia santai, menyapa penonton dengan **"kamu"**. Kalimat pendek, ritme bercerita.
- Format favorit: **POV / cerita tokoh** → konflik emosional yang relatable → sudut pandang baru →
  langkah praktis → penutup hangat.
- Angka di narasi ditulis sebagai **kata** ("tiga puluh lima", "lima juta") supaya dibaca benar oleh TTS;
  di visual pakai angka ("35", "Rp5.000.000", "Rp1,5 jt").
- Keuangan/investasi: tanpa janji imbal hasil pasti, tanpa merekomendasikan produk tertentu; pakai
  `"disclaimer": true` di adegan angka/grafik video panjang.
- **Shorts**: 40–58 detik, 8–11 adegan, ±110–140 kata. Adegan 1 = hook `title_box` (heading hitam + kotak biru)
  + tokoh. Adegan terakhir = `endcard` ("Follow untuk konten seperti ini" / "Versi lengkapnya ada di YouTube").
- **Video panjang**: 6–10 menit (±900–1500 kata), 40–75 adegan, tiap adegan 1–3 kalimat (±5–12 detik).
  Hook (≤20 detik) → cerita/konflik → konsep dengan visual data (bar_split, line_chart, rows, checklist, card)
  → contoh/hitungan → ringkasan poin (checklist) → penutup ("Sampai jumpa di cerita berikutnya").
- Satu adegan = satu ide visual.

## 3. Aturan desain visual

- Setiap adegan harus punya visual yang **menggambarkan isi kalimat**: tokoh (`person`) + properti
  (ponsel, kalender, kasur, jendela, rumah, gedung, koin, kartu, grafik).
- Sinkronkan dengan isyarat kata: `"at": "@rumah"` → muncul saat kata "rumah" diucapkan.
  `steps` untuk daftar/chat/segmen yang muncul satu per satu.
- Variasikan `bg`: `cream` (default), `mint` (gaji/uang), `night`/`navy` (malam, kejutan, angka besar),
  `sky` (luar ruang, harapan), `peach`/`sand` (rumah, kamar), `pink`/`lavender` (godaan belanja).
- Ekspresi tokoh mengikuti emosi: `worried`/`sad` saat masalah, `happy`/`grin` + `arms_up` saat solusi.
- Teks layar singkat (≤8 kata); narasi lengkap sudah tampil di subtitle.
- **Zona subtitle**: Shorts y≈1430–1620 (dari 1920), video panjang y≈880–1010 (dari 1080) — jangan taruh
  teks penting di sana. Maks ±8 elemen per adegan.

## 4. Thumbnail

Isi `thumbnail.long` (1920×1080 → disimpan 1280×720) dan `thumbnail.short` (1080×1920). Pola channel:
latar `cream`, `title_box` di kiri (long) / atas (short): heading hitam 2–4 kata + kotak biru 3–6 kata yang
memancing penasaran, ilustrasi tokoh + properti di kanan (long) / bawah (short).
Ukuran rujukan: long `x:50,y:250,w:1060,headingSize:150–170,boxSize:110–125,fit:true,inset:26`;
short `x:40,y:450,w:1000,headingSize:84,boxSize:104,inset:22`.

## 5. Suara (TTS)

Otomatis: ElevenLabs (bila `ELEVENLABS_API_KEY` + `ELEVENLABS_VOICE_ID` ada di `.env` folder kerja atau
environment) → edge-tts gratis (bila `pip install edge-tts`) → tanpa suara. Cache di `projects/<slug>/cache/tts/`.
Rekaman sendiri: isi `"audio": "file.mp3"` per adegan.

## 6. Kustomisasi brand

Warna, nama brand, ukuran/posisi subtitle, dan suara ada di `SKILL_DIR/brand.json`. Musik latar:
`"music": "path/ke/musik.mp3"` di script. Ilustrasi PNG sendiri: komponen `image` dengan `src` relatif ke
folder proyek. Jangan ubah `web/` atau `lib/` kecuali pengguna meminta fitur/gaya baru.
