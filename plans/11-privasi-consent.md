# Plan 11 — Privasi & Consent

**FR:** FR-11
**Prioritas:** P0
**Status:** In progress — 3/9 selesai, 3 sebagian; menunggu form inquiry (M2)
**Depends on:** 00 Foundation

## 1. Tujuan

Memastikan data pelanggan dikumpulkan, disimpan, dan dihapus sesuai tujuan yang jelas serta UU No. 27/2022 tentang Pelindungan Data Pribadi. Consent bukan sekadar checkbox; harus tercatat dan dapat dipertanggungjawabkan.

## 2. Lingkup

**Termasuk**

- Halaman `/kebijakan-privasi` yang dapat dibaca publik.
- Checkbox consent di simulator dan form RFQ.
- Pencatatan `consentAt` di setiap inquiry.
- Penjelasan tujuan, retensi, dan hak pemilik data.
- Cron retensi data.
- Prosedur permintaan penghapusan.
- Pengaturan analytics yang tidak memerlukan cookie iklan.

**Tidak termasuk**

- Manajemen preferensi cookie lanjutan.
- Portal hak subjek data.
- Persetujuan pemasaran terpisah (bila nanti diperlukan).

## 3. Kriteria Penerimaan

- Tidak ada inquiry tersimpan tanpa `consentAt`.
- Checkbox tidak tercentang secara default dan memiliki label yang jelas.
- Tautan kebijakan privasi dapat dibuka di tab baru dari form.
- Kebijakan menjelaskan: data yang dikumpulkan, tujuan, dasar, retensi, pihak ketiga, dan kontak.
- Data lebih dari 12 bulan dihapus/anonymize oleh cron.
- Permintaan penghapusan diproses dan dicatat.
- Analytics tidak mengirim PII.
- Halaman dapat diakses dari footer dan form.

## 4. Aturan Bisnis

| Data | Tujuan | Retensi |
| :--- | :--- | :--- |
| Nama, telepon, email | Menindaklanjuti permintaan | 12 bulan |
| Instansi/jabatan | Menyiapkan penawaran | 12 bulan |
| Tanggal acara, jumlah | Perencanaan produksi | 12 bulan |
| Catatan admin | Riwayat tindak lanjut | 12 bulan |
| Audit log | Keamanan & akuntabilitas | 24 bulan |
| Log akses | Keamanan | 90 hari |

**Dasar pemrosesan:** persetujuan dan pelaksanaan permintaan (pra-kontrak).

**Pihak ketiga:** Vercel (hosting), Neon (database), Vercel Blob (file), Resend (email), Upstash (rate limit). Cantumkan di kebijakan.

**Hak pemilik data:** akses, koreksi, penghapusan, penarikan consent. Kontak: `privasi@rotirapi.com` (konfirmasi).

**Analytics:** gunakan Vercel Analytics yang cookieless; jangan pasang pixel iklan tanpa consent.

## 5. Data & API

- `Inquiry.consentAt` wajib.
- Tambahkan `consentVersion` (string) bila teks kebijakan berubah, agar dapat dibuktikan versi yang disetujui.
- Cron `/api/cron/retention`:
  - Hapus/anonymize inquiry `DONE`/`CANCELLED` >12 bulan.
  - Hapus audit log >24 bulan.
  - Hapus log akses >90 hari.
  - Jangan hapus data yang ditandai sengketa.
- Prosedur hapus manual: cari berdasarkan kode/telepon, verifikasi, hapus, catat audit.

```ts
type RetentionPolicy = {
  inquiryMonths: 12;
  auditMonths: 24;
  accessLogDays: 90;
};
```

## 6. UI

**Kebijakan privasi**

- Ringkasan di atas, detail di bawah.
- Daftar data yang dikumpulkan dalam tabel.
- Bahasa sederhana; hindari jargon hukum yang tidak perlu.
- Tanggal berlaku dan riwayat perubahan.
- Kontak privasi.

**Consent**

- Checkbox dengan label: "Saya setuju data ini digunakan untuk menindaklanjuti permintaan saya."
- Tautan "Baca kebijakan privasi" di samping label.
- Error jika belum dicentang.
- Jangan memakai checkbox yang sudah tercentang.

**Form**

- Jangan meminta data yang tidak diperlukan.
- Jelaskan mengapa nomor WhatsApp dibutuhkan.

## 7. Pekerjaan

- [ ] Susun kebijakan privasi bersama pemilik; verifikasi alamat email.
- [ ] Tambahkan `consentVersion` ke skema.
- [ ] Buat halaman kebijakan dan tautan footer.
- [ ] Tambahkan checkbox + validasi di simulator dan RFQ.
- [ ] Simpan `consentAt` dan versi.
- [ ] Buat cron retensi + proteksi secret.
- [ ] Buat prosedur penghapusan manual.
- [ ] Pastikan analytics tidak mengirim PII.
- [ ] Uji cron di staging.
- [ ] Tinjau ulang oleh pemilik sebelum launch.

## 8. Pengujian

- Unit: skema menolak consent `false`/kosong.
- Integrasi: inquiry tanpa consent tidak tersimpan.
- Cron: data 13 bulan terhapus; data 11 bulan tetap.
- Cron: data bertanda sengketa tidak terhapus.
- Manual: tautan kebijakan dapat dibuka dari form.
- Audit: penghapusan tercatat.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| Kebijakan terlalu generik | Sesuaikan dengan data dan pihak ketiga yang benar-benar dipakai |
| Cron salah hapus | Dry-run + log + backup |
| Email privasi tidak aktif | Konfirmasi alamat dan pemilik |
| Analytics melanggar | Gunakan cookieless; audit event |
| Consent tidak terbaca | Simpan versi teks |

**Pertanyaan:** siapa yang bertanggung jawab menjawab permintaan privasi? Berapa lama target respons? Apakah diperlukan DPO?

## 10. Definition of Done

- Kebijakan privasi disetujui dan dipublikasikan.
- Consent tercatat di semua form.
- Cron retensi berjalan dan diuji.
- Prosedur penghapusan terdokumentasi.
- Tidak ada PII di analytics.
