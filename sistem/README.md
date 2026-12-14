# Sistem produksi video JAGO INVEST

Cadangan seluruh "mesin" pembuat video. Aturan konten ada di `../aturan/`, dan jadwal ada di `../aturan/KALENDER_KONTEN.md`.

## Pemulihan di sesi baru
1. Pustaka visual bersama (dipakai Shorts):
   `mkdir -p /home/user/naskah-35tahun/video && cp sistem/lib_video/* /home/user/naskah-35tahun/video/`
   (`build_reel_html.js` dan `build_cover.js` membaca path ini.)
2. Proyek Shorts baru: `projects/<slug>/{audio,sfx,reel,words,output}`.
   - Salin `sistem/shorts_reel/*.js|py|sh` ke `reel/`.
   - Salin `fetch.py` dan `tighten.py` ke root proyek.
3. Video panjang memakai skill **jago-video** (plugin) plus file di `sistem/video_panjang/`. `engine/` adalah salinan mesin render yang dipakai.

## Alur Shorts (9:16)
1. **narasi.md** berisi hook 3 detik, isi, jeda 1,2 detik, dan CTA. Angka di narasi ditulis sebagai kata.
2. **VO**: ElevenLabs `creative_create_flow` → `creative_generate_speech` (suara Fikri, eleven_v4, 1 generasi, `[pause] [warmly]` sebelum CTA).
   - Timing kata didapat dari `words` di hasil status. Kalau tidak ada, pakai `creative_transcribe_audio` dengan connect_from node TTS.
   - Simpan sebagai `words/words_raw.json` dengan format `[[kata,start,end],…]`.
3. **tighten.py** merapatkan jeda (CAP 0.24, jeda hook ≤0.5), mempercepat tempo (1.14–1.18), dan membuat jeda CTA tepat 1,2 detik.
   - Atur `TEMPO`, kata pertama CTA (`CI`), jumlah kata hook (`is_hook`), dan nama file.
   - Cek hasilnya dengan `silencedetect`.
4. **SFX**: `creative_generate_in_flow` (node sfx, eleven_text_to_sound_v3, 1 generasi). Atau pakai ulang dari `sfx_library/`.
5. **Video**:
   - `build_timeline.py`: isi `CUTS` (indeks kata awal tiap adegan).
   - Tulis `_scenes.js` (lihat `contoh_scenes/`).
   - Rakit: `cat _helpers.js _lib16.js _scenes.js > scenes_reel.js && (echo "const COVER=true;"; cat scenes_reel.js) > scenes_cover.js && node build_reel_html.js && node build_cover.js`
   - Preview: `NODE_PATH=$(npm root -g) node render_reel.js preview 1.0,5.0 prev`
   - Cover: `node cover.js $PWD/cover.html ../output/cover.jpg`
   - Audio: `python3 music_reel.py` lalu `python3 mix.py`.
   - Render: `bash render_all.sh` (atur TOT dan nama file output).
6. **deskripsi_shorts.txt**: YouTube, TikTok, dan IG. Catat gaya cover di ATURAN_THUMBNAIL.md.

## Alur video panjang (16:9, ≥8 menit)
- Rakit `build_script.py` dari `_head.py` + `_helpers30.py` + `_scenes_*.py` + `_tail.py`, lalu jalankan.
- Still: `node engine/render.mjs script.json --stills --only long --voice none`
- Render final: `render_chunks.sh` (lalu `mix_audio.py`).
- Thumbnail utama dan 2 alternatif: `thumbs/make.py`.
