# Toko Roti Rapi — Website

Website profil, katalog, simulator paket, dan layanan instansi untuk **Toko Roti Rapi** (CV. Toko Rapi, Kauman, Semarang).

Status: **M2 Conversion + M3 Admin inti** — katalog, galeri, FAQ, simulator paket, rekap WhatsApp, inbox, kalender kapasitas, halaman instansi/RFQ, dan daftar harga PDF sudah aktif. Tampilan publik memakai arah **Rapi Editorial** (referensi Press Butter Sand) dengan palet Toko Roti Rapi. Sisa pekerjaan ada pada uji perangkat, konfirmasi data pemilik, dan deployment.

## Dokumen

| Dokumen | Isi |
| :--- | :--- |
| [`prd_website_toko_roti_rapi.md`](prd_website_toko_roti_rapi.md) | Kebutuhan produk & aturan bisnis |
| [`architecture.md`](architecture.md) | Arsitektur & keputusan teknis |
| [`design.md`](design.md) | Design system |
| [`design-references.md`](design-references.md) | Referensi visual |
| [`frontend.md`](frontend.md) / [`backend.md`](backend.md) | Panduan implementasi |
| [`plans/`](plans/) | Rencana per fitur |
| [`TODO.md`](TODO.md) | Tracker eksekusi |
| [`assets/README.md`](assets/README.md) | Aset visual & lisensi |
| [`PANDUAN-ADMIN.md`](PANDUAN-ADMIN.md) | Panduan staf mengelola konten |

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · shadcn-style components · Prisma 7 · PostgreSQL 16 · Auth.js v5 · Zod · Vitest · Playwright.

## Prasyarat

- Node.js 24+
- pnpm 12+
- PostgreSQL 16 (lokal atau Docker)

## Menjalankan

```bash
pnpm install
cp .env.example .env.local
docker compose up -d
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Buka `http://localhost:3000`. Panel admin: `http://localhost:3000/admin`.

> Docker Compose memetakan PostgreSQL ke **port 5433** karena port 5432 sering dipakai proyek lain. Sesuaikan `.env.local` bila memakai database lain.
> Di lingkungan ini Docker daemon sempat tidak berjalan; migrasi dan seed sudah dijalankan setelah database aktif.

## Environment

Salin `.env.example` menjadi `.env.local`. Variabel wajib untuk M0:

- `DATABASE_URL` — koneksi PostgreSQL untuk aplikasi.
- `DIRECT_URL` — koneksi langsung untuk Prisma CLI (bisa sama dengan `DATABASE_URL`).
- `AUTH_SECRET` — minimal 32 karakter acak.
- `AUTH_URL` / `NEXT_PUBLIC_SITE_URL`.

Variabel opsional untuk layanan produksi:

- `BLOB_READ_WRITE_TOKEN` — penyimpanan upload di Vercel Blob. Tanpa ini, upload disimpan di `public/uploads/` (development).
- `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` — rate limit terdistribusi. Tanpa ini, dipakai fallback memori per proses.
- `RESEND_API_KEY`, `EMAIL_FROM`, `ADMIN_NOTIFICATION_EMAIL` — notifikasi email inquiry/RFQ. Tanpa ini, notifikasi dilewati.
- `CRON_SECRET` — proteksi endpoint retensi `/api/cron/retention`.

## Scripts

| Perintah | Fungsi |
| :--- | :--- |
| `pnpm dev` | Development server |
| `pnpm build` | Build production (generate Prisma + Next) |
| `pnpm start` | Jalankan hasil build |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript |
| `pnpm test` | Unit test (Vitest) |
| `pnpm test:e2e` | E2E (Playwright) |
| `pnpm format` | Prettier |
| `pnpm db:generate` | Generate Prisma Client ke `generated/prisma` |
| `pnpm db:migrate` | Migrasi development |
| `pnpm db:deploy` | Migrasi production |
| `pnpm db:seed` | Seed kategori, settings, admin |
| `pnpm db:studio` | Prisma Studio |

## Admin Awal

Seed membuat admin dari `SEED_ADMIN_EMAIL` dan `SEED_ADMIN_PASSWORD`. Default development:

- Email: `admin@rotirapi.local`
- Password: `AdminRapi1958!`

Ganti password sebelum production.

## Struktur Singkat

```text
app/
  (public)/          # halaman publik, simulator, instansi/RFQ
  (admin)/admin/     # login, dashboard, inbox, kalender, harga
  api/               # auth, health, upload, CSV, PDF, cron
components/
  layout/            # header, footer, page intro
  simulator/         # form paket tiga langkah
  rfq/               # form penawaran instansi
  admin/             # form dan navigasi admin
  ui/                # primitif
lib/
  capacity.ts        # kuota dan ketersediaan
  pricing.ts         # estimasi paket (pure)
  whatsapp.ts        # pesan dan URL WhatsApp (pure)
  price-list*.ts     # snapshot data + generator PDF
  queries/           # query publik/admin
  validations/       # skema Zod
prisma/              # schema, seed, migrations
generated/prisma/    # Prisma Client (tidak di-commit)
tests/               # unit + e2e
```

## Catatan

- Harga, MOQ, H-, jam buka, status pajak, dan kapasitas masih menunggu konfirmasi pemilik; lihat `TODO.md` blocker.
- Simulator menyimpan permintaan, bukan reservasi. Kapasitas bersifat indikatif dan admin tetap mengonfirmasi.
- Daftar harga PDF memakai snapshot data saat diterbitkan; hanya satu versi aktif.
- Upload lokal disimpan di `public/uploads/` untuk development. Di production, isi `BLOB_READ_WRITE_TOKEN` agar file tersimpan permanen di Vercel Blob.
- Notifikasi email dan rate limit Upstash bersifat opsional; tanpa keduanya aplikasi tetap berjalan dengan fallback.
- Jangan commit `.env.local`, `generated/`, `public/uploads/`, atau hasil build.
- Aset mentah ada di `assets/` dan belum masuk bundel produksi.
