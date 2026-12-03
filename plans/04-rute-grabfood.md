# Plan 04 — Rute Pesan Eceran (GrabFood)

**FR:** FR-04
**Prioritas:** P0
**Status:** In progress - 3/5 selesai, 2 sebagian; lihat TODO.md bagian 4.2
**Depends on:** 00 Foundation, 10 Pengaturan Situs

## 1. Tujuan

Mengarahkan pembeli eceran ke GrabFood agar pesanan harian tidak membebani admin WhatsApp, sambil tetap menampilkan katalog sebagai etalase.

## 2. Lingkup

**Termasuk**

- Tombol "Pesan via GrabFood" pada kartu produk siap dan halaman terkait.
- URL GrabFood dari settings, bukan hardcode.
- Catatan bahwa harga GrabFood dapat berbeda.
- Event analytics klik.
- Fallback bila URL belum diatur.

**Tidak termasuk**

- Integrasi API GrabFood.
- Sinkronisasi stok/menu dengan Grab.
- Promo atau voucher.

## 3. Kriteria Penerimaan

- Tombol hanya muncul untuk produk `READY` dan `isAvailable`.
- Tombol membuka halaman GrabFood di tab baru dengan `rel="noopener noreferrer"`.
- URL dapat diubah dari admin tanpa deploy.
- Jika URL kosong, tombol disembunyikan dan tidak ada tautan rusak.
- Catatan harga berbeda tampil di dekat tombol.
- Klik tercatat sebagai event tanpa PII.

## 4. Aturan Bisnis

| Aturan | Perilaku |
| :--- | :--- |
| Produk PO/habis | Tidak menampilkan GrabFood; arahkan ke WhatsApp |
| URL | `site_settings.grabFoodUrl` |
| Harga | Jangan menyatakan sama dengan harga toko |
| Tab baru | `target="_blank"` + `rel="noopener noreferrer"` |
| Tracking | `click_grabfood` dengan `productId` dan `category` |

## 5. Data & API

- Settings key: `links.grabFood`.
- Tidak ada endpoint baru.
- Komponen menerima `grabFoodUrl` dari server; jangan membaca settings di client.

## 6. UI

- Tombol sekunder dengan ikon tas/orang berjalan (Lucide), bukan logo Grab tanpa izin.
- Teks: "Pesan via GrabFood".
- Catatan kecil: "Harga dan ketersediaan di GrabFood dapat berbeda."
- Di kartu produk, letakkan setelah harga; jangan bersaing dengan CTA utama halaman.
- Di halaman `/katalog`, sediakan satu banner kecil di bawah header yang menjelaskan pilihan: GrabFood untuk antar cepat, WhatsApp untuk pesanan besar.

## 7. Pekerjaan

- [ ] Tambahkan key settings dan validasi URL.
- [ ] Tambahkan tombol di `ProductCard` dan halaman terkait.
- [ ] Tambahkan catatan harga.
- [ ] Tambahkan event analytics.
- [ ] Uji URL kosong/invalid.
- [ ] Dokumentasikan cara mengganti URL di panduan admin.

## 8. Pengujian

- Unit: render tombol hanya untuk produk ready.
- E2E: klik membuka URL yang benar (mock/new tab).
- Manual: cek di Android/iOS.
- Aksesibilitas: tautan memiliki teks yang jelas, dapat difokus.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Harga Grab lebih tinggi | Catatan eksplisit; jangan janjikan paritas |
| URL berubah | Settings + audit log |
| Produk Grab berbeda dari website | Jelaskan "ketersediaan menyesuaikan outlet" |

**Pertanyaan:** apakah tautan Grab sebaiknya memakai deep link aplikasi atau web? Rekomendasi: gunakan URL web resmi yang sudah dipakai di Linktree; biarkan Grab melakukan redirect.

## 10. Definition of Done

- Tombol tampil/hilang sesuai aturan.
- URL dapat diubah tanpa deploy.
- Catatan harga tampil.
- E2E dan manual lulus.
