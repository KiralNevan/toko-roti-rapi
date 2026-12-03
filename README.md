# Toko Roti Rapi — Website

Website profil, katalog, simulator paket, dan layanan instansi untuk **Toko Roti Rapi** (CV. Toko Rapi, Kauman, Semarang).

Status: **M3 Admin + M1 Katalog** — CMS produk/paket/galeri/FAQ/pengaturan aktif; katalog publik sudah memakai data CMS. Simulator, inbox, dan pengadaan belum.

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

Variabel layanan lain (Blob, Upstash, Resend, cron) disiapkan untuk milestone berikutnya.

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
  (public)/          # halaman publik
  (admin)/admin/     # login + dashboard
  api/               # auth, health
components/
  layout/            # header, footer, page intro
  ui/                # primitif
lib/                 # db, env, format, utils
prisma/              # schema, seed, migrations
generated/prisma/    # Prisma Client (tidak di-commit)
tests/               # unit + e2e
```

## Catatan

- Harga, jam buka, dan kapasitas masih placeholder; lihat `TODO.md` blocker B-01–B-12.
- Upload lokal disimpan di `public/uploads/` untuk development. Di production, isi `BLOB_READ_WRITE_TOKEN` agar file tersimpan permanen di Vercel Blob.
- Jangan commit `.env.local`, `generated/`, `public/uploads/`, atau hasil build.
- Aset mentah ada di `assets/` dan belum masuk bundel produksi.
