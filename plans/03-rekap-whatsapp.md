# Plan 03 — Rekap Pesanan ke WhatsApp

**FR:** FR-03
**Prioritas:** P0
**Status:** In progress - happy path, idempotensi, dan fallback selesai; analytics dan uji WhatsApp device pending
**Depends on:** 02 Simulator Paket

## 1. Tujuan

Mengubah hasil simulator menjadi permintaan tersimpan dengan kode unik, lalu membuka WhatsApp admin dengan pesan yang sudah rapi dan lengkap. Admin tidak perlu menanyakan ulang data dasar.

## 2. Lingkup

**Termasuk**

- Server action `createInquiry` yang menyimpan data sebelum redirect.
- Kode inquiry unik `RR-YYYYMMDD-XXXX`.
- `clientToken` untuk mencegah duplikasi.
- Pembentuk pesan WhatsApp yang deterministik.
- Fallback "Salin pesan" dan tautan WhatsApp Web.
- Rate limit, honeypot, dan consent.
- Pencatatan estimasi total dari server.

**Tidak termasuk**

- Pengiriman pesan otomatis via WhatsApp API.
- Lampiran PDF/gambar.
- Balasan otomatis dari admin.

## 3. Kriteria Penerimaan

- Menekan tombol kirim dua kali tidak membuat dua inquiry.
- Inquiry tersimpan meskipun pengguna menutup tab sebelum WhatsApp terbuka.
- Pesan memuat kode, nama, paket, preferensi, jumlah, tanggal/jam, metode, alamat, estimasi, dan catatan.
- Pesan tidak melebihi batas praktis URL; informasi inti selalu ada.
- Nomor telepon dinormalisasi ke format `62…`.
- Pengguna tanpa consent tidak dapat mengirim.
- Pengguna melihat error yang jelas bila penyimpanan gagal.
- Tidak ada data sensitif di URL selain pesan yang memang ditujukan ke WhatsApp.

## 4. Aturan Bisnis

| Aturan | Perilaku |
| :--- | :--- |
| Idempotensi | `clientToken` unik; jika sudah ada, kembalikan inquiry yang sama |
| Kode | `RR-` + tanggal WIB + 4 karakter Crockford |
| Total | Dihitung ulang server; nilai klien diabaikan |
| Panjang pesan | Target <1.500 karakter; catatan dipotong lebih dulu |
| Nomor WA | Diambil dari settings; bukan hardcode |
| Consent | Wajib `true`; simpan `consentAt` |
| Rate limit | 5 permintaan / 10 menit / IP |
| Spam | Honeypot `website` harus kosong |

## 5. Data & API

**Input action**

```ts
type CreateInquiryInput = {
  clientToken: string;        // UUID dari klien
  packageId: number;
  preference: "manis" | "gurih" | "seimbang";
  withDrink: boolean;
  quantity: number;
  eventDate: string;          // YYYY-MM-DD
  eventTime: string;          // HH:mm
  method: "pickup" | "delivery";
  address?: string;
  customerName: string;
  phone: string;
  notes?: string;
  consent: true;
  website?: string;           // honeypot
};
```

**Output**

```ts
type CreateInquiryResult =
  | { ok: true; code: string; waUrl: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string[]> };
```

**Penyimpanan**

- `Inquiry.code`, `clientToken`, `customerName`, `phone`, `type=CUSTOM_BOX`, `eventDate`, `eventTime`, `method`, `address`, `quantity`, `estimatedTotal`, `details` (snapshot tier/preferensi/add-on), `consentAt`.
- `status=NEW`.

**Pembentuk pesan**

```ts
buildInquiryMessage({
  code, customerName, organization, packageName, tier,
  preference, quantity, eventDate, eventTime, method,
  address, estimatedTotal, notes,
});
```

- Format rupiah memakai `Intl.NumberFormat("id-ID")`.
- Tanggal memakai format Indonesia: "Sabtu, 20 Desember 2026".
- Jangan menyertakan ID database atau data internal.

## 6. UI

- Tombol "Kirim Pesanan ke WhatsApp" dengan state pending.
- Setelah sukses: buka WhatsApp; jika gagal, tampilkan panel dengan:
  - tombol "Buka WhatsApp",
  - tombol "Salin pesan",
  - kode inquiry.
- Tampilkan pesan "Pesanan Anda sudah kami catat dengan kode RR-…" agar pengguna yakin.
- Jangan menampilkan spinner tanpa batas; timeout 15 detik dengan pesan coba lagi.
- Simpan `clientToken` di state sampai sukses; regenerate setelah sukses.

## 7. Pekerjaan

- [ ] Finalisasi skema Zod inquiry.
- [ ] Implementasikan `normalizePhone`, `buildInquiryMessage`, `buildWaUrl` + unit test.
- [ ] Implementasikan `createInquiry` dengan transaksi dan idempotensi.
- [ ] Tambahkan rate limit dan honeypot.
- [ ] Integrasikan tombol dan fallback di UI.
- [ ] Tambahkan logging korelasi untuk kegagalan.
- [ ] Tambahkan event analytics `submit_inquiry` / `submit_inquiry_failed`.
- [ ] Uji dengan nomor WA uji.

## 8. Pengujian

**Unit**

- Normalisasi: `0812…`, `62812…`, `812…`, `+62 812…`.
- Pesan: snapshot untuk paket 100 dus; karakter khusus `&`, `#`, newline.
- Pemotongan catatan tanpa menghilangkan kode/harga.
- Kode inquiry: format, panjang, karakter terlarang.

**Integrasi**

- Submit ganda dengan `clientToken` sama → satu row.
- Total klien dimanipulasi → total server tetap benar.
- Tanpa consent → ditolak.
- Rate limit → 429 setelah batas.
- Transaksi gagal → tidak ada row setengah jadi.

**E2E**

- Simulator → kirim → URL WhatsApp berisi kode dan data benar.
- Blokir popup → fallback salin pesan tampil.

## 9. Risiko & Pertanyaan

| Risiko | Mitigasi |
| :--- | :--- |
| URL terlalu panjang | Ringkas; kode sebagai rujukan |
| WhatsApp tidak terbuka di desktop | Tautan `web.whatsapp.com` + salin pesan |
| Nomor salah format | Normalisasi + validasi regex |
| Admin tidak menemukan inquiry | Kode di pesan + inbox |
| Duplikasi karena retry jaringan | `clientToken` + unique index |

**Pertanyaan:** apakah pesan sebaiknya dikirim ke nomor retail atau nomor pesanan besar? Rekomendasi: satu nomor dulu; pisahkan setelah volume terbukti.

## 10. Definition of Done

- Kriteria penerimaan terpenuhi.
- Unit/integrasi/E2E lulus.
- Pesan diuji di WhatsApp Android, iOS, dan Web.
- Tidak ada inquiry tanpa consent.
- Plan 09 (inbox) dapat menampilkan inquiry yang dibuat.
