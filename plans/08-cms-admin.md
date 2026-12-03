# Plan 08 — CMS Admin

**FR:** FR-08
**Prioritas:** P0
**Status:** In progress — 10/12 CMS selesai, 2 sebagian; lihat `TODO.md` §6.1
**Depends on:** 00 Foundation

## 1. Tujuan

Memberi staf Toko Roti Rapi kemampuan mengelola produk, harga, foto, paket, galeri, dan FAQ dari browser — tanpa deploy dan tanpa menyentuh kode.

## 2. Lingkup

**Termasuk**

- Login/logout dan proteksi seluruh route `/admin`.
- Dashboard ringkas: jumlah produk, inquiry baru, tanggal penuh terdekat.
- CRUD produk: nama, kategori, deskripsi, harga, satuan, MOQ, H-, status, unggulan, foto.
- CRUD paket: tier, harga, add-on, MOQ, H-, catatan isian.
- CRUD galeri dan FAQ.
- Toggle kategori musiman.
- Upload gambar dengan kompresi otomatis.
- Audit log perubahan harga/status.
- Pencarian dan filter di daftar.

**Tidak termasuk**

- Manajemen user lanjutan (P1).
- Editor halaman bebas/HTML.
- Multi-bahasa.
- Riwayat versi konten lengkap.

## 3. Kriteria Penerimaan

- Pengguna tanpa session diarahkan ke login.
- Role `ADMIN` tidak dapat mengelola user atau mengubah role.
- Admin dapat membuat produk, mengunggah foto, dan melihatnya di katalog setelah revalidate.
- Harga tidak dapat disimpan negatif atau kosong.
- Produk tanpa foto dapat disimpan sebagai draft tetapi tidak tampil di publik.
- Upload menolak file >4 MB dan MIME yang tidak diizinkan.
- Gambar otomatis dikonversi ke WebP dan diperkecil.
- Setiap perubahan harga/status tercatat di audit log.
- Form menampilkan error per field dan tidak kehilangan input.
- Daftar dapat digunakan di HP.

## 4. Aturan Bisnis

| Aturan | Perilaku |
| :--- | :--- |
| Slug | Unik; dibuat dari nama, dapat diedit |
| Harga | `priceMin >= 0`; `priceMax >= priceMin` bila ada |
| Status | `isAvailable` dan `orderType` independen |
| Publikasi | Produk tampil jika `isAvailable` dan memiliki minimal satu gambar |
| Kategori musiman | Toggle `isActive`; jangan hapus data |
| Hapus | Konfirmasi; produk dengan inquiry terkait tidak dihapus fisik (soft delete bila perlu) |
| Audit | Catat `before/after` untuk harga, status, dan settings |
| Session | 8 jam; logout manual |
| Upload | JPG/PNG/WebP; maks 4 MB; kompresi klien + server |

## 5. Data & API

- Model: `Product`, `ProductImage`, `Category`, `PackageTemplate`, `Gallery`, `Faq`, `AuditLog`.
- Server action: lihat `backend.md` §7.
- Upload: `POST /api/admin/upload` (FormData) → `sharp` → Blob → kembalikan URL.
- Query admin tidak di-cache.
- Setiap action memanggil `requireAdmin()` dan `logAudit()`.

**Bentuk form produk**

```ts
type ProductForm = {
  name: string;
  categoryId: number;
  description?: string;
  priceMin: number;
  priceMax?: number;
  priceNote?: string;
  unit: string;
  minOrder: number;
  leadTimeDays: number;
  taxStatus: "BEBAS_PPN" | "PPN" | "PPH" | "PAJAK_DAERAH";
  orderType: "READY" | "PO";
  isAvailable: boolean;
  isFeatured: boolean;
  sortOrder: number;
  images: { url: string; alt: string }[];
};
```

## 6. UI

**Layout**

- Sidebar: Dashboard, Produk, Paket, Galeri, FAQ, Inbox, Kalender, Pengaturan.
- Header: judul halaman, tombol aksi utama, nama user.
- Mobile: sidebar menjadi menu drawer; tabel menjadi kartu.

**Daftar produk**

- Kolom: foto, nama, kategori, harga, status, unggulan, aksi.
- Pencarian dan filter kategori/status.
- Tombol "Tambah Produk".
- Aksi cepat: aktif/nonaktif, unggulan, edit, hapus.

**Form produk**

- Dua kolom di desktop; satu kolom di mobile.
- Upload foto dengan preview, crop opsional (P1), dan alt text wajib.
- Validasi inline; tombol simpan sticky.
- Peringatan bila produk akan disembunyikan dari publik.

**Dashboard**

- Kartu: total produk aktif, inquiry baru 7 hari, RFQ bulan ini, tanggal penuh 30 hari.
- Daftar 5 inquiry terbaru.
- Peringatan: produk tanpa foto, harga belum diisi, PDF harga kedaluwarsa.

## 7. Pekerjaan

- [ ] Finalisasi skema validasi produk/paket/galeri/FAQ.
- [ ] Buat layout admin + proteksi session.
- [ ] Buat dashboard ringkas.
- [ ] Buat daftar dan form produk.
- [ ] Buat route upload + pipeline `sharp` + Blob.
- [ ] Buat CRUD paket.
- [ ] Buat CRUD galeri dan FAQ.
- [ ] Buat toggle kategori musiman.
- [ ] Buat audit log helper dan tampilan riwayat (P1).
- [ ] Tambahkan revalidate tag setelah mutasi.
- [ ] Uji peran dan akses.
- [ ] Tulis panduan admin singkat (1 halaman).

## 8. Pengujian

**Integrasi**

- Action tanpa session → 401/redirect.
- `ADMIN` tidak bisa mengubah role.
- Simpan produk valid → tampil di katalog setelah revalidate.
- Simpan harga negatif → ditolak.
- Upload MIME palsu → ditolak.
- Upload 9 MB → ditolak.
- Ganti foto → URL baru, foto lama tidak dipakai.
- Audit log mencatat perubahan harga.

**E2E**

- Login → tambah produk + foto → publikasi → cek katalog.
- Nonaktifkan kategori musiman → produk hilang dari publik.
- Logout → akses `/admin` ditolak.

**Manual**

- Staf non-teknis menyelesaikan "ubah harga" dalam <2 menit tanpa bantuan.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Staf bingung | UI minimal, label bahasa Indonesia, panduan |
| Foto besar | Kompresi otomatis + batas |
| Salah hapus | Konfirmasi + soft delete |
| Harga salah | Validasi + audit + preview |
| Session bocor | HTTPS, HttpOnly, logout, rate limit |

**Pertanyaan:** siapa saja yang mendapat akses `ADMIN`? Apakah perlu dua level (owner/admin) sejak awal? Rekomendasi: ya, owner untuk pengaturan dan user.

## 10. Definition of Done

- Admin dapat mengelola seluruh konten MVP.
- Upload aman dan teroptimasi.
- Audit log berfungsi.
- Panduan admin tersedia.
- Uji akses dan validasi lulus.
