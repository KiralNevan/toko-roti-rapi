# Plan 13 — Daftar Harga Instansi (PDF)

**FR:** FR-13
**Prioritas:** P1
**Status:** In progress - generator, versi, route, dan kartu publik selesai; uji perangkat dan persetujuan data pending
**Depends on:** 08 CMS Admin, 10 Pengaturan Situs

## 1. Tujuan

Menyediakan dokumen harga resmi yang dapat diunduh bagian pengadaan, dengan tanggal berlaku, status pajak, MOQ, H-, dan cakupan pengiriman. Dokumen harus terlihat profesional dan selalu dapat ditelusuri versinya.

## 2. Lingkup

**Termasuk**

- Generator PDF dari data CMS.
- Halaman admin untuk menerbitkan versi baru.
- Riwayat versi dan status aktif.
- Route unduhan publik.
- Kop CV, alamat, kontak, dan tanggal berlaku.
- Cache dan nama file yang konsisten.

**Tidak termasuk**

- Penawaran khusus per instansi.
- Tanda tangan digital.
- Integrasi e-katalog/LKPP.
- PDF otomatis per RFQ (P2).

## 3. Kriteria Penerimaan

- PDF memuat seluruh produk/paket aktif yang dipilih.
- Tanggal berlaku terlihat di halaman dan di PDF.
- Hanya satu versi aktif pada satu waktu.
- Versi lama tetap tersimpan untuk audit, tetapi tidak ditautkan sebagai aktif.
- Unduhan publik tidak memerlukan login.
- File diberi nama yang jelas dan tidak menimpa versi lama.
- Angka pajak dan MOQ berasal dari data, bukan hardcode.
- PDF dapat dibuka di HP dan dibaca pembaca PDF.

## 4. Aturan Bisnis

| Aturan | Perilaku |
| :--- | :--- |
| Versi | Format `YYYY.MM` atau `v1`, unik |
| Berlaku | `validFrom` wajib; `validUntil` opsional |
| Aktif | Hanya satu `isActive=true`; menaktifkan versi baru menonaktifkan yang lama |
| Harga | Mengikuti `priceMin`/`priceMax`; jangan membulatkan tanpa aturan |
| Pajak | Tampilkan status per item; jangan generalisasi |
| MOQ/H- | Dari `Product`/`PackageTemplate` |
| Cakupan | Dari settings |
| Kedaluwarsa | Tampilkan peringatan di admin bila `validUntil` lewat |
| Akses | Terbitkan hanya `OWNER`/`ADMIN` |

## 5. Data & API

**Model `PriceList`**

- `version`, `validFrom`, `validUntil`, `fileUrl`, `isActive`, `createdBy`.

**Fungsi**

```ts
// lib/price-list.ts
buildPriceListData(): Promise<PriceListData>;
renderPriceListPdf(data: PriceListData): Promise<Buffer>;
```

**Action**

```ts
publishPriceList({ version, validFrom, validUntil, productIds, packageIds })
deletePriceList({ id }) // nonaktifkan, bukan hapus file
```

**Route**

- `GET /api/price-list/[id]` menyajikan PDF dari Blob.
- Header: `Content-Type: application/pdf`, `Content-Disposition: inline; filename="..."`.
- Cache: `public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800`.

## 6. UI

**Admin**

- Daftar versi: versi, tanggal berlaku, status, pembuat, aksi.
- Form terbitkan: pilih produk/paket, tanggal, catatan.
- Preview PDF sebelum publikasi.
- Peringatan bila ada produk tanpa harga atau tanpa status pajak.
- Tombol "Jadikan aktif".

**Publik**

- Kartu di `/instansi`: "Daftar Harga Instansi — berlaku 1 Januari 2027".
- Tombol "Unduh PDF" dengan ikon dokumen.
- Tautan alternatif WhatsApp untuk meminta penawaran khusus.

**Desain PDF**

- Kop: nama CV, alamat, telepon, email, logo (bila ada).
- Judul: "Daftar Harga Layanan Konsumsi".
- Tanggal berlaku dan nomor versi.
- Tabel: produk, satuan, harga, pajak, MOQ, H-.
- Catatan: harga dapat berubah, konfirmasi ketersediaan, cakupan kirim.
- Footer: halaman dan kontak.

## 7. Pekerjaan

- [ ] Finalisasi data yang wajib ada di PDF.
- [ ] Buat fungsi penyusun data + validasi.
- [ ] Buat template PDF dan uji rendering.
- [ ] Buat action publish + versioning.
- [ ] Buat route unduhan.
- [ ] Buat halaman admin versi.
- [ ] Integrasikan kartu unduhan di `/instansi`.
- [ ] Tambahkan peringatan kedaluwarsa.
- [ ] Uji file di HP dan desktop.
- [ ] Dokumentasikan prosedur penerbitan.

## 8. Pengujian

**Unit**

- Penyusunan data: produk nonaktif tidak masuk; harga benar.
- Format tanggal Indonesia.
- Versi unik.

**Integrasi**

- Publikasi menonaktifkan versi lama.
- Route menolak ID draft/nonaktif.
- Hanya admin yang dapat menerbitkan.
- Audit log tercatat.

**Manual**

- PDF terbuka di Chrome, Safari, dan Adobe Reader.
- Tabel tidak terpotong; font terbaca.
- Nama file benar.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| PDF basi | Tanggal berlaku + peringatan admin |
| Data pajak salah | Validasi + persetujuan pemilik |
| Font tidak tersedia di server | Embed font di template |
| File besar | Kompresi gambar/logo; batas halaman |
| Versi lama tersebar | Nomor versi jelas; nonaktifkan tautan |

**Pertanyaan:** apakah PDF boleh memuat NPWP dan nama penanggung jawab? Apakah perlu tanda tangan basah/digital? Untuk MVP, tidak.

## 10. Definition of Done

- PDF dihasilkan dari data CMS.
- Versi dan tanggal berlaku benar.
- Unduhan publik berfungsi.
- Hanya satu versi aktif.
- Konten disetujui pemilik.
