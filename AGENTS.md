# AGENTS.md — Toko Roti Rapi

Panduan untuk agen AI dan developer yang bekerja di repositori ini. Aturan Git di `AGENTS.md` global tetap berlaku dan tidak diulang di sini.

## 1. Ringkasan Produk

Website resmi **Toko Roti Rapi** (CV. Toko Rapi, Semarang, sejak 1958): profil, katalog, galeri acara, simulator paket *snack box*/nasi box, dan halaman pengadaan B2B/B2G dengan RFQ.

MVP **tidak** memiliki checkout, keranjang, atau pembayaran online. Website mengumpulkan permintaan yang sudah terkualifikasi, lalu meneruskannya ke WhatsApp admin atau inbox internal.

## 2. Sumber Kebenaran

| Dokumen | Isi |
| :--- | :--- |
| `prd_website_toko_roti_rapi.md` | Kebutuhan produk, prioritas, aturan bisnis, open questions |
| `architecture.md` | Stack, topologi, caching, keamanan, deployment |
| `design.md` | Brand, token warna, tipografi, komponen, blueprint halaman |
| `design-references.md` | Riset referensi visual, pola yang diambil, anti-pattern |
| `frontend.md` | Struktur Next.js, pola data, form, performa, SEO |
| `backend.md` | Skema Prisma, server action, auth, inquiry, PDF, storage |
| `plans/` | Rencana implementasi per fitur |
| `TODO.md` | Tracker eksekusi: blocker, task ID, milestone, acceptance |
| `assets/README.md` | Aset visual, sumber, lisensi, dan status penggunaan |

Jika kode dan dokumen berbeda, **jangan diam-diam mengikuti kode**. Catat perbedaan di PR dan tanyakan mana yang benar.

## 3. Stack

| Lapisan | Teknologi |
| :--- | :--- |
| Framework | Next.js 16 (App Router), React 19, TypeScript strict |
| UI | Tailwind CSS 4, shadcn/ui, Lucide |
| Database | PostgreSQL 16 + Prisma |
| Auth | Auth.js v5 (credentials, JWT), Argon2id |
| Validasi | Zod |
| Form | React Hook Form (form kompleks), Server Actions + `useActionState` |
| Storage | Vercel Blob |
| Cache/rate limit | Upstash Redis |
| Email | Resend |
| PDF | `@react-pdf/renderer` |
| Analytics | Vercel Analytics + Speed Insights, Google Search Console |
| Hosting | Vercel |
| Testing | Vitest, Testing Library, Playwright |
| Package manager | pnpm |

## 4. Perintah

Perintah berikut tersedia setelah `plans/00-foundation.md` selesai:

```bash
pnpm install
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm typecheck
pnpm test
pnpm test:e2e
pnpm db:generate
pnpm db:migrate
pnpm db:seed
pnpm db:studio
```

## 5. Struktur Repositori

```text
app/
  (public)/            # halaman publik
  (admin)/admin/       # panel admin, layout terpisah
  api/                 # route handler: PDF, health, cron
components/
  ui/                  # primitif shadcn/ui
  layout/              # header, footer, nav
  marketing/           # section beranda/tentang
  catalog/             # kartu, filter, pencarian
  simulator/           # form paket
  gallery/             # grid, lightbox
  rfq/                 # form instansi
  admin/               # tabel, form, editor
lib/
  db.ts                # Prisma client singleton
  auth.ts              # konfigurasi Auth.js
  queries/             # query server + cache tag
  actions/             # server action
  validations/         # skema Zod
  pricing.ts           # logika estimasi (pure)
  whatsapp.ts          # pembentuk pesan (pure)
  settings.ts          # pembacaan site settings
  storage.ts           # upload/hapus Blob
  rate-limit.ts        # Upstash
  seo.ts               # metadata + JSON-LD
prisma/
  schema.prisma
  migrations/
  seed.ts
generated/
  prisma/              # Prisma Client (generated, tidak di-commit)
types/                 # augmentasi tipe Auth.js
plans/
tests/
  unit/
  e2e/
```

## 6. Konvensi Kode

- **TypeScript strict.** Tidak ada `any` tanpa alasan yang dikomentari.
- **Server Component sebagai default.** `"use client"` hanya untuk interaksi nyata (form, lightbox, timer status buka).
- **Server Action untuk mutasi.** Route handler hanya untuk PDF, health check, cron, dan auth.
- **Zod di setiap batas:** input form, query param, settings, upload.
- **Uang selalu integer rupiah.** Jangan pakai `float`; format di lapisan tampilan.
- **Tanggal:** simpan UTC; tanggal acara memakai tipe `date`; tampilan memakai `Asia/Jakarta`.
- **Tailwind token saja.** Jangan menulis hex arbitrer di komponen; tambahkan token di `globals.css`.
- **Bahasa Indonesia** untuk teks produk. Nada hangat untuk B2C, formal dan ringkas untuk `/instansi`.
- **Aksesibilitas:** label eksplisit, fokus terlihat, target sentuh ≥44 px, kontras ≥4.5:1.
- **Gambar:** WebP, `alt` deskriptif, tanpa teks penting di dalam gambar.
- **Jangan commit secret.** Gunakan `.env.local`; `.env.example` hanya berisi nama variabel.

## 7. Alur Kerja

1. Buat branch sebelum mengubah file: `feat/…`, `fix/…`, `docs/…`, `chore/…`.
2. Stage file yang relevan saja.
3. Jalankan `pnpm lint && pnpm typecheck && pnpm test` sebelum commit.
4. Commit dengan pesan singkat dan jelas.
5. Push branch, buka PR, sertakan ringkasan dan bukti pengujian.
6. Jangan push langsung ke `main`.

## 8. Definition of Done

Sebuah fitur dianggap selesai jika:

- Kriteria penerimaan di `plans/` terpenuhi.
- Lint, typecheck, unit test, dan E2E terkait lulus.
- Tampilan diuji pada 360 px, 768 px, dan 1280 px.
- Aksesibilitas dasar diperiksa (keyboard, label, kontras, fokus).
- Loading, error, dan empty state tersedia.
- Cache tag dan revalidasi diperbarui bila data berubah.
- Dokumentasi/plan diperbarui bila ada keputusan baru.
- Tidak ada data bisnis karangan (harga, MOQ, jam buka, klaim halal) yang belum dikonfirmasi.

## 9. Testing

- **Unit:** `pricing.ts`, `whatsapp.ts`, validasi Zod, format tanggal/uang, aturan kapasitas.
- **Integrasi:** server action dengan database uji (Neon branch atau Testcontainers).
- **E2E:** katalog → simulator → rekap WA; RFQ → inbox; admin mengubah harga → halaman publik berubah.
- **Visual/manual:** halaman utama di 4G tersimulasi; uji di HP fisik bila memungkinkan.

## 10. Jebakan Proyek

- **Pesan WhatsApp panjang.** URL `wa.me` punya batas praktis; gunakan kode inquiry dan ringkas pesan.
- **Kapasitas bersifat advisory.** Inquiry yang masuk belum tentu pesanan pasti; konfirmasi tetap manual.
- **Harga GrabFood berbeda.** Jangan menyiratkan harga website sama dengan GrabFood.
- **Rating/klaim.** Jangan menampilkan skor dari satu platform tanpa persetujuan dan verifikasi.
- **Prisma client di-generate.** Jangan mengedit file di `node_modules/.prisma`.
- **Serverless tidak untuk job panjang.** PDF dan retensi data harus selesai cepat atau dipindah ke cron.
- **Timezone.** Jangan memakai `new Date()` lokal server; selalu `Asia/Jakarta` untuk jam buka.
- **Kategori musiman.** Jangan hardcode "Lebaran"; ambil dari CMS agar bisa dipakai untuk Natal/Tahun Baru.
- **Consent.** Jangan menyimpan inquiry tanpa `consentAt`.

## 11. Batasan Keras

- Jangan menambahkan payment gateway, akun pelanggan, atau kurir otomatis tanpa persetujuan pemilik.
- Jangan mengubah logika harga, MOQ, atau kapasitas tanpa memperbarui PRD dan test.
- Jangan mempublikasikan produk tanpa foto.
- Jangan menampilkan nomor telepon, alamat, atau klaim legal yang berbeda dari data resmi.
- Jangan memakai data pelanggan untuk pemasaran tanpa dasar yang sah.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
