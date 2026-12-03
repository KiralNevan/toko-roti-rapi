# Aset Toko Roti Rapi

Kumpulan aset visual yang dikumpulkan dari kanal resmi dan publik Toko Roti Rapi pada **3 Desember 2026**.

- **156 file gambar**, total **±51,8 MB**
- **50 aset resmi** dari Google Sites (logo, foto produk, daftar harga, portofolio)
- **100 foto produk** dari listing Bela Pengadaan (900×900)
- **3 foto item GrabFood**, 1 foto liputan Kompas, 1 thumbnail YouTube, 1 avatar toko
- **7 duplikat** ditandai di manifest

Buka [`gallery.html`](gallery.html) untuk melihat semua aset dalam grid.

> **Catatan Git:** folder `raw/` dan `_meta/` berisi aset mentah berukuran besar dan diabaikan oleh Git (lihat `.gitignore`). Simpan di penyimpanan terpisah atau gunakan Git LFS bila ingin ikut versioning. Yang di-commit adalah manifest, galeri, dan dokumentasi ini.

## Struktur Folder

```text
assets/
  gallery.html                 # galeri visual semua aset
  manifest.csv                 # daftar lengkap (Excel/Sheets)
  manifest.json                # versi mesin
  README.md                    # dokumen ini
  raw/
    official/
      brand/
        logo-roti-rapi-899x898.png
      menu/
        home/                  # 14 foto (sebagian duplikat)
        roti/                  # 4 foto + daftar harga
        basahan/               # 4 foto + daftar harga
        kletikan/              # 5 foto + daftar harga
        frozen/                # 6 foto + daftar harga
        snack-box/             # 5 foto + daftar harga
        tampahan/              # 4 foto + daftar harga
        hantaran/              # 1 daftar harga
        parcel/                # 6 daftar harga
      portfolio/               # PDF Drive (gagal diunduh, lihat catatan)
    belapengadaan/
      store-avatar-1.jpg
      products/                # 100 foto produk 900×900
    grabfood/                  # 3 foto item
    press/                     # 1 foto Kompas
    social/                    # 1 thumbnail YouTube
    video/                     # catatan video (belum ada file)
  _meta/
    html/                      # salinan HTML sumber
    bela-products.json         # data listing Bela
    bela-products-full.json    # + deskripsi & URL gambar 900
    bela-images.json           # manifest unduhan Bela
    sites-images.json          # percobaan unduhan Google Sites
```

## Sumber & Status Penggunaan

| Sumber | Lisensi / Status | Boleh dipakai? |
| :--- | :--- | :--- |
| Google Sites resmi `sites.google.com/view/menurapi` | Aset milik Toko Roti Rapi | **Ya**, dengan izin pemilik; watermark logo di foto |
| Bela Pengadaan `bela.gratisongkir.id` | Foto yang diunggah toko | **Ya** untuk website toko, verifikasi ulang |
| Logo dari Google Sites | Aset milik toko | **Ya**; sebaiknya minta versi vektor (SVG/AI) |
| GrabFood | Hak platform + mitra | **Referensi saja** sampai ada izin |
| Kompas (foto Menaker, 2021) | Hak cipta Kompas | **Referensi internal saja** |
| Thumbnail YouTube | Hak uploader/platform | **Referensi internal saja** |
| Video IG/TikTok/YouTube/Facebook | Hak platform/uploader | **Belum diunduh**; minta file asli ke pemilik |

> Aset resmi diasumsikan boleh dipakai karena proyek ini untuk website resmi toko. Tetap minta persetujuan tertulis sebelum publikasi, terutama foto yang menampilkan orang atau nama pelanggan.

## Rekomendasi Pemakaian

**Logo**
- `raw/official/brand/logo-roti-rapi-899x898.png` untuk header/favicon sementara.
- Logo memuat teks alamat dan nomor telepon; untuk header sebaiknya versi tanpa teks atau vektor.
- Buat favicon 32×32/180×180 dari logo, bukan dari foto.

**Foto produk**
- Prioritas: `raw/official/menu/*` (resolusi 1280 px, watermark logo di sudut).
- Alternatif: `raw/belapengadaan/products/*` (900×900, bersih, 100 item).
- Pilih foto dengan pencahayaan hangat dan latar alami; hindari foto yang terlalu banyak watermark.
- Kompres ke WebP <200 KB untuk katalog.

**Daftar harga**
- File `price-list` **jangan** dipublikasikan sebagai gambar; PRD mewajibkan harga berupa teks.
- Gunakan isinya untuk mengisi CMS, lalu verifikasi ulang karena daftar bertanggal **23/01/2026**.
- Harga yang terlihat: snack box **Rp8.300–Rp19.400**, roti **Rp3.000–Rp6.000**, kletikan **Rp12.500–Rp170.000**, frozen **Rp11.000–Rp95.000**, tampahan **Rp125.000–Rp415.000**, hantaran paket lamaran **Rp1.000.000**, parcel **Rp100.000–Rp410.000**.

**Portofolio acara**
- Tampahan: `raw/official/menu/tampahan/*`
- Hantaran: `raw/official/menu/hantaran/*` + foto di `home/`
- Parsel: `raw/official/menu/parcel/*`
- Hati-hati: beberapa foto menampilkan nama pasangan (mis. "Bagus & Murda"). Jangan publikasikan tanpa izin.

**Referensi internal**
- Foto Kompas, GrabFood, thumbnail YouTube, dan avatar Bela hanya untuk moodboard/riset.

## Temuan Penting

1. **Harga di PRD sudah tertinggal.** Daftar harga resmi 23/01/2026 menunjukkan snack box Rp8.300–19.400, bukan Rp5.000–14.000. Perlu revisi PRD dan konfirmasi pemilik.
2. **Daftar harga berupa gambar** dengan tanggal, bukan teks. Ini memperkuat kebutuhan katalog terstruktur.
3. **Watermark logo** ada di hampir semua foto resmi. Untuk website, minta file asli tanpa watermark.
4. **Logo memuat alamat dan telepon**; perlu versi ringkas untuk header.
5. **Hantaran dan parcel memakai logo Halal Indonesia** di materi promosi. Tetap verifikasi nomor sertifikat sebelum menampilkan klaim halal.
6. **Tidak ada video yang bisa diunduh secara sah** dari Google Sites/Bela. Video hanya ada di platform sosial.

## Yang Masih Kurang

- File video asli (MP4) dari pemilik.
- Foto resolusi tinggi tanpa watermark.
- Foto storefront, interior, dan proses produksi.
- Sertifikat halal/PIRT dan dokumen legal (NIB/NPWP) untuk halaman instansi.
- Konfirmasi harga berlaku per Desember 2026.
- Izin tertulis untuk foto yang menampilkan orang/nama pelanggan.
- Foto produk untuk SKU yang belum tercakup (cek 100 item Bela vs katalog final).

## Cara Memperbarui

1. Minta file asli ke pemilik (Google Drive/WhatsApp) dan simpan di `raw/official/originals/`.
2. Ganti foto berwatermark dengan versi asli.
3. Perbarui `manifest.csv` (file, sumber, status).
4. Jalankan ulang `gallery.html` atau buka `manifest.csv` untuk audit.
5. Sebelum dipakai di website, optimalkan ke WebP dan simpan di `public/images/`.

## Skema Manifest

| Kolom | Arti |
| :--- | :--- |
| `file` | Path relatif dari root proyek |
| `type` | `logo`, `photo`, `price-list`, `product-catalog`, `grabfood-item`, `press`, `social-thumbnail`, `store-avatar` |
| `subject` | Deskripsi singkat |
| `width` / `height` | Dimensi piksel |
| `bytes` | Ukuran file |
| `source` | URL sumber |
| `usage` | `production-candidate`, `reference-only`, `duplicate` |
| `sha256` | Hash untuk deteksi duplikat |
| `duplicate_of` | File kanonik bila duplikat |
| `notes` | Catatan lisensi/kualitas |

## Catatan PDF Drive

Tautan portofolio di Linktree mengarah ke Google Drive, tetapi pemilik menonaktifkan unduhan ("Only the owner and editors can download this file"). PDF tidak berhasil diunduh. Sebagai gantinya, gambar portofolio diambil dari halaman Google Sites. Lihat [`raw/official/portfolio/README.md`](raw/official/portfolio/README.md) dan minta pemilik mengaktifkan unduhan atau mengirim PDF asli.
