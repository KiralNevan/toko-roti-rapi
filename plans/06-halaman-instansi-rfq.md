# Plan 06 — Halaman Instansi & Form RFQ

**FR:** FR-06
**Prioritas:** P0
**Status:** In progress - halaman, RFQ, email hook, dan PDF selesai; verifikasi dokumen legal pending
**Depends on:** 00 Foundation, 09 Inbox, 10 Pengaturan, 13 Daftar Harga PDF

## 1. Tujuan

Meyakinkan bagian pengadaan kantor, kampus, dan instansi bahwa CV. Toko Rapi adalah vendor yang sah, jelas pajaknya, dan mudah dihubungi. Halaman ini harus menjawab pertanyaan procurement sebelum mereka menghubungi admin.

## 2. Lingkup

**Termasuk**

- Halaman `/instansi` dengan blok legalitas, pajak, cakupan kirim, bukti, dan alur pengadaan.
- Unduh daftar harga PDF bertanggal.
- Form RFQ dengan validasi dan consent.
- Notifikasi email ke admin.
- Halaman sukses dengan estimasi respons.
- FAQ singkat khusus pengadaan.

**Tidak termasuk**

- E-katalog atau integrasi LKPP.
- Penawaran resmi PDF otomatis (P2).
- Akun instansi.
- Pembayaran/DP online.

## 3. Kriteria Penerimaan

- Pengunjung dapat memahami legalitas dan status pajak tanpa menghubungi admin.
- PDF harga dapat diunduh dan mencantumkan tanggal berlaku.
- Form RFQ mengirim data lengkap dan tersimpan di inbox.
- Form menolak nomor telepon/email tidak valid dan consent kosong.
- Setelah sukses, pengguna melihat nomor referensi dan estimasi respons.
- Admin menerima notifikasi email.
- Halaman tetap terbaca di ponsel dan dapat diakses keyboard.
- Tidak ada klaim legal/pajak yang belum diverifikasi.

## 4. Aturan Bisnis

| Aturan | Perilaku |
| :--- | :--- |
| Legalitas | Hanya tampilkan dokumen yang disetujui: CV, PKP, NIB/NPWP bila ada |
| Pajak | Tampilkan status per produk dari data; jangan generalisasi |
| Gratis ongkir | Tampilkan cakupan Kota Semarang, Kab. Semarang, Kab. Demak sesuai syarat resmi |
| PDF | Hanya versi aktif; tanggal berlaku terlihat |
| RFQ | Minimal 1 permintaan per instansi per 24 jam (rate limit) |
| Respons | Estimasi 1×24 jam kerja; jangan janjikan lebih cepat |
| Consent | Wajib; data hanya untuk menindaklanjuti permintaan |
| Bukti | Angka/testimoni hanya yang disetujui pemilik |

## 5. Data & API

**Server action `createRfq`**

```ts
type RfqInput = {
  organization: string;
  picName: string;
  position?: string;
  phone: string;
  email?: string;
  needType: "snack_box" | "nasi_box" | "tampahan" | "lainnya";
  quantity: number;
  eventDate: string;
  budget?: number;
  notes?: string;
  consent: true;
  website?: string; // honeypot
};
```

- Simpan `Inquiry` dengan `type=RFQ`, `organization`, `eventDate`, `quantity`, `details` (needType, budget, position), `consentAt`.
- Hasilkan kode `RR-YYYYMMDD-XXXX`.
- Kirim email ke admin (lihat `backend.md` §15).
- Revalidate tidak diperlukan (halaman statis).

**Konten halaman**

- `SiteSetting` key: `legal`, `tax`, `coverage`, `proof`, `procurementFaq`.
- Jangan hardcode NPWP/alamat di komponen; ambil dari settings agar konsisten.

## 6. UI

**Urutan blok**

1. Hero formal: "Layanan Konsumsi untuk Rapat, Seminar, dan Wisuda".
2. Ringkasan vendor: CV, sejak 1958, kapasitas, area layanan.
3. Legalitas & pajak: tabel ringkas.
4. Cakupan & gratis ongkir.
5. Unduh daftar harga.
6. Bukti: angka pengadaan, testimoni/logo yang diizinkan.
7. Form RFQ.
8. FAQ pengadaan.

**Form**

- Dua kolom di desktop, satu kolom di mobile.
- Field wajib ditandai; gunakan `autocomplete` yang tepat.
- Nomor telepon `inputMode="tel"`.
- Anggaran opsional dengan prefix "Rp".
- Ringkasan error di atas form.
- Tombol "Kirim Permintaan Penawaran".
- Setelah sukses: kode referensi, ringkasan, tautan WhatsApp opsional.

**Nada**

- Formal, ringkas, tanpa superlative.
- Contoh: "Kami menerima pesanan konsumsi untuk rapat, seminar, wisuda, dan acara instansi lainnya."

## 7. Pekerjaan

- [ ] Kumpulkan dan verifikasi dokumen legal/pajak.
- [ ] Finalisasi konten dan angka bukti.
- [ ] Buat skema Zod dan server action `createRfq`.
- [ ] Buat komponen halaman dan form.
- [ ] Integrasikan PDF harga (plan 13).
- [ ] Integrasikan email notifikasi.
- [ ] Tambahkan halaman sukses dan error.
- [ ] Tambahkan rate limit + honeypot + consent.
- [ ] Tambahkan FAQ pengadaan.
- [ ] Uji end-to-end sampai inbox.

## 8. Pengujian

**Unit**

- Validasi telepon/email/consent.
- Normalisasi input dan format rupiah.
- Pesan sukses memuat kode.

**Integrasi**

- RFQ tersimpan dengan tipe benar.
- Email terkirim (mock Resend).
- Rate limit bekerja.
- Tanpa consent → ditolak.

**E2E**

- Buka `/instansi` → unduh PDF → isi RFQ → sukses → cek inbox admin.
- Field invalid → error spesifik.

**Manual**

- 360 px, keyboard, pembaca layar.
- PDF terbuka di HP.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Klaim legal/pajak salah | Verifikasi dokumen; tampilkan sumber/tanggal |
| PDF basi | Versi + tanggal berlaku; nonaktifkan versi lama |
| Spam RFQ | Rate limit, honeypot, validasi |
| Data instansi sensitif | Akses admin saja, retensi terbatas |
| Janji respons tidak ditepati | Tampilkan jam kerja dan eskalasi WhatsApp |

**Pertanyaan untuk pemilik**

- Apakah NIB/NPWP boleh ditampilkan?
- Apakah status pajak per produk sudah final?
- Apakah angka 56.643 produk terjual boleh dipakai?
- Siapa PIC instansi dan berapa jam responsnya?
- Apakah gratis ongkir berlaku untuk pesanan langsung atau hanya Bela Pengadaan?

## 10. Definition of Done

- Konten legal disetujui pemilik.
- Form RFQ tersimpan dan masuk inbox.
- Email notifikasi teruji.
- PDF harga aktif dan bertanggal.
- Kriteria penerimaan dan pengujian terpenuhi.
- Tidak ada klaim yang belum diverifikasi.
