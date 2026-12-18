# Aturan thumbnail JAGO INVEST (disetujui pengguna, 12 Des 2026)

Claude memilih sendiri gaya thumbnail setiap episode, tanpa perlu diminta. Thumbnail selalu ikut dikirim bersama video.

## 6 gaya (contoh: referensi_thumbnail.jpg, kode: thumbnail_templates.py)
1. Judul + tokoh: title_box di kiri, tokoh dan properti di kanan. Untuk cerita tokoh dan topik umum.
2. Angka raksasa: satu angka besar di latar night/navy. Untuk hitungan, biaya, bunga, dan total.
3. Versus: layar dibelah dua warna, "A vs B". Untuk perbandingan dua pilihan.
4. Close-up ekspresi: wajah tokoh besar ditambah 2-4 kata tegas. Untuk fakta mengejutkan dan kesalahan umum.
5. Pilihan: beberapa objek, satu menyala, ditambah pertanyaan ke penonton. Untuk format daftar atau opsi.
6. Minimalis objek: satu benda besar ditambah 2-3 kata, tanpa tokoh. Untuk mitos, konsep, dan judul singkat.

## Aturan
- Gaya tidak boleh sama dua kali berturut-turut. Pilih gaya yang paling sesuai dengan isi video.
- Gaya 1 (kotak judul biru) dipakai kira-kira 1 dari 3 video.
- Elemen yang selalu ada: logo "● JAGO INVEST" di kiri atas, gaya gambar tangan, palet channel (paling banyak 2 aksen), dan font Inter Display.
- Latar hanya dari palet channel, tanpa foto atau gradasi mencolok.
- Video panjang: siapkan 1 thumbnail utama dan 2 alternatif untuk YouTube Test & Compare.
- Judul tidak selalu dibuka dengan angka gaji: paling banyak 1 dari 4 video panjang.

## Log pemakaian
| Tanggal | Video | Gaya |
|---|---|---|
| 27 Des | POV: Gaji 3 Juta, Tapi Punya 1M | 1 |
| 30 Des | Beli Rumah Tanpa KPR: Mustahil atau Cuma Soal Waktu? | utama 2 (Angka raksasa), alternatif 1 dan 3 |
| 31 Des | Shorts: Hitungan jujur: berapa tahun sampai bisa beli rumah cash? | 4 (Close-up ekspresi) |
| 16 Des (19.00) | Shorts: Passive income itu nggak gratis. Harga ketiganya paling sering diabaikan… | 6 (Minimalis objek) |
| 18 Des (19.00) | Shorts: Jajan 15 ribu sehari, setahun habis segini | 2 (Angka raksasa) |
| 20 Des (19.00) | Shorts: Bonus akhir tahun cair? Jangan habiskan sebelum ini | 5 (Pilihan) |
| 23 Des (19.00) | Shorts: Emas, Reksadana, Saham. Mana yang Cuannya Besar? | 1 (Judul + tokoh) |
| 25 Des (19.00) | Shorts: Nabung dulu atau investasi dulu? Urutannya begini | 4 (Close-up ekspresi) |
| 27 Des (19.00) | Shorts: 3 hal yang bikin target 1 miliar gagal di tengah jalan | 2 (Angka raksasa) |
| 30 Des (19.00) | Shorts: Ngontrak itu buang uang? Belum tentu | 3 (Versus: Sewa vs Bunga KPR) |
| 1 Jan | Sisihkan 500 Ribu Sebulan Mulai Sekarang, 20 Tahun Lagi Jadi Segini | utama 3 (Versus: Cuma disimpan vs Diinvestasikan), alternatif 1 (POV) dan 3 (Versus: Mulai sekarang vs Telat 5 tahun) |
| 3 Jan | Kenapa Resolusi Keuanganmu Selalu Gagal (dan Cara Bikin 2027 Berbeda), versi v2 Adit | utama 1 (Judul + tokoh, varian isometrik: dua bilik kantor sama, brankas bawah lantai beda isi; "Gaji Sama, Tapi Tabungan Berbeda?"), alternatif 3 (Versus belah diagonal, teks kapital bergaris tepi) dan 4 (Close-up: 5 TAHUN GAGAL NABUNG) |
| (belum dijadwalkan) | Kos-kosan Itu Passive Income? Ini Hitungan Jujurnya — "POV : Kamu Punya Kost Kosan" | utama 1 (varian gedung tampak depan, judul tengah atas), alternatif 3 (Diagonal) dan 4 (Close-up) |

## Catatan revisi
- Saat thumbnail lama direvisi, teks judul thumbnail TIDAK diubah (kata-kata sama persis). Yang diubah hanya visualnya: gaya, tata letak, warna, dan ilustrasi.
- Teks judul thumbnail paling banyak 2 warna (mis. hitam + kotak biru teks putih). Angka/label di ilustrasi tidak dihitung sebagai teks judul.
- Varian yang disukai pengguna: (a) isometrik potongan ruangan + "rahasia" di bawah lantai, dengan title_box kiri (gaya 1); (b) belah diagonal dengan teks kapital bergaris tepi hitam, baris kiri-kanan sejajar dan satu ukuran (gaya 3).
- Varian (c) yang disukai pengguna (18 Des 2026): judul 2 baris di tengah atas (baris 1 hitam, baris 2 merah + garis bawah merah, keduanya bergaris tepi putih), bangunan tampak depan (mis. gedung kos 2 lantai) memenuhi bawah. Latar putih, warna kalem: tembok abu muda, kendaraan satu warna, tanpa karakter. Kode: kos-kosan-pasif-income/thumbs/flat_kos.py.
- Thumbnail isometrik: setiap jenis ruangan punya tema sendiri, jangan pakai warna dinding dan lantai yang sama untuk ruangan berbeda. Kamar/kos: lantai kayu, dinding biru pastel, karpet, lemari, kasur, lampu hias. Kantor: lantai karpet/keramik abu, dinding putih keabuan, meja kerja, sekat bilik. Warung: lantai semen/keramik krem, dinding kuning hangat, etalase/rak barang, tirai/kanopi. Tema ada di thumbs/iso2.py (THEMES).
