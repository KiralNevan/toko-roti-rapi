import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Clock,
  Leaf,
  MapPin,
  Wheat,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { OpeningStatus } from "@/components/opening-status";
import { ProductGrid } from "@/components/catalog/product-grid";
import { LocalBusinessJsonLd } from "@/components/seo/local-business-json-ld";
import { buttonVariants } from "@/components/ui/button";
import { getPublicGalleries } from "@/lib/queries/galleries";
import { getPublicProducts } from "@/lib/queries/products";
import { getSettings, hoursSummary } from "@/lib/settings";
import { cn } from "@/lib/utils";

export const metadata = { alternates: { canonical: "/" } };

const trustItems = [
  { icon: Wheat, label: "Sejak 1958" },
  { icon: Leaf, label: "Tanpa pengawet" },
  { icon: BadgeCheck, label: "Halal" },
  { icon: Building2, label: "CV. Toko Rapi" },
];

const categories = [
  {
    name: "Roti",
    description:
      "Roti sobek, sisir, pisang ballen, bluder, dan roti klasik lain.",
    href: "/katalog?kategori=roti",
  },
  {
    name: "Basahan",
    description: "Jajan pasar basah: getuk, serabi, coro bikang, wajik.",
    href: "/katalog?kategori=basahan",
  },
  {
    name: "Kletikan",
    description: "Camilan kering: abon, peyek, keripik, serundeng.",
    href: "/katalog?kategori=kletikan",
  },
  {
    name: "Frozen Food",
    description: "Lumpia, risoles, pastel, dan lauk beku siap goreng.",
    href: "/katalog?kategori=frozen",
  },
  {
    name: "Snack Box",
    description: "Paket konsumsi rapat, seminar, dan acara keluarga.",
    href: "/pesan-paket",
  },
  {
    name: "Tampahan",
    description: "Tampahan jajan pasar untuk syukuran dan lamaran.",
    href: "/galeri-acara",
  },
  {
    name: "Hantaran",
    description: "Hantaran lamaran dan pernikahan yang disusun rapi.",
    href: "/galeri-acara",
  },
  {
    name: "Parcel",
    description: "Parsel dan hampers musiman untuk keluarga dan relasi.",
    href: "/galeri-acara",
  },
];

export default async function HomePage() {
  const [settings, products, galleries] = await Promise.all([
    getSettings(),
    getPublicProducts({}),
    getPublicGalleries(),
  ]);
  const featured = products.slice(0, 4);
  const galleryItems = galleries.slice(0, 3);

  return (
    <>
      <LocalBusinessJsonLd />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pt-10 pb-14 md:grid-cols-[1.05fr_0.95fr] md:items-center md:pt-16 md:pb-20">
        <div>
          <p className="text-gold-deep text-xs font-semibold tracking-[0.24em] uppercase">
            Cita rasa tradisional · Kauman, Semarang
          </p>
          <h1 className="text-cocoa mt-4 text-4xl leading-[1.05] font-semibold sm:text-5xl lg:text-6xl">
            Roti dan jajan pasar yang rapi, sejak 1958.
          </h1>
          <p className="text-muted-foreground mt-5 max-w-xl text-base leading-relaxed md:text-lg">
            Dibuat segar setiap pagi tanpa pengawet. Dari roti klasik dan jajan
            pasar hingga snack box, tampahan, dan hantaran untuk acara Anda.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/pesan-paket"
              className={buttonVariants({ size: "lg" })}
            >
              Pesan Paket Acara
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/katalog"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
              )}
            >
              Lihat Katalog
            </Link>
          </div>
          <p className="text-muted-foreground mt-4 text-xs">
            Ketersediaan dan harga final dikonfirmasi admin melalui WhatsApp.
          </p>
        </div>

        <div className="relative">
          <div className="bg-sand/70 absolute -inset-3 -z-10 rounded-[2rem]" />
          <Image
            src="/images/hero-roti.webp"
            alt="Aneka roti dan pastry Toko Roti Rapi"
            width={1000}
            height={1000}
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="aspect-square w-full rounded-lg object-cover shadow-md"
          />
        </div>
      </section>

      <section className="border-border bg-surface border-y">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-5 py-6 sm:grid-cols-4">
          {trustItems.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <span className="bg-sand text-gold-deep flex size-9 items-center justify-center rounded-full">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="text-cocoa text-sm font-semibold">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
              Pilihan kami
            </p>
            <h2 className="text-cocoa mt-2 text-3xl font-semibold md:text-4xl">
              Delapan kategori, satu toko.
            </h2>
          </div>
          <Link
            href="/katalog"
            className="text-link text-sm font-semibold underline-offset-4 hover:underline"
          >
            Lihat semua katalog
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={category.href}
              className="group border-border bg-surface hover:border-gold/60 rounded-lg border p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="font-display text-cocoa text-xl font-semibold">
                {category.name}
              </p>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {category.description}
              </p>
              <span className="text-link mt-4 inline-flex items-center gap-1 text-sm font-semibold">
                Lihat
                <ArrowRight
                  className="size-3.5 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {featured.length > 0 ? (
        <section className="mx-auto max-w-6xl px-5 pb-16 md:pb-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
                Dari dapur kami
              </p>
              <h2 className="text-cocoa mt-2 text-3xl font-semibold md:text-4xl">
                Pilihan yang sering dicari.
              </h2>
            </div>
            <Link
              href="/katalog"
              className="text-link text-sm font-semibold underline-offset-4 hover:underline"
            >
              Lihat semua katalog
            </Link>
          </div>
          <div className="mt-6">
            <ProductGrid
              products={featured}
              grabFoodUrl={settings.links.grabFood}
              whatsapp={settings.contact.whatsapp}
            />
          </div>
        </section>
      ) : null}

      {galleryItems.length > 0 ? (
        <section className="mx-auto max-w-6xl px-5 pb-16 md:pb-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
                Contoh acara
              </p>
              <h2 className="text-cocoa mt-2 text-3xl font-semibold md:text-4xl">
                Tampahan dan hantaran.
              </h2>
            </div>
            <Link
              href="/galeri-acara"
              className="text-link text-sm font-semibold underline-offset-4 hover:underline"
            >
              Buka galeri
            </Link>
          </div>
          <div className="mt-6">
            <GalleryGrid
              items={galleryItems}
              whatsapp={settings.contact.whatsapp}
            />
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-6xl px-5 pb-16 md:pb-20">
        <div className="border-border bg-surface grid gap-6 rounded-lg border p-6 md:grid-cols-2 md:p-8">
          <div>
            <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
              Lokasi
            </p>
            <h2 className="text-cocoa mt-2 text-3xl font-semibold">
              Mampir ke Kauman.
            </h2>
            <p className="text-muted-foreground mt-3 flex gap-2 text-sm leading-relaxed">
              <MapPin
                className="text-gold-deep mt-0.5 size-4 shrink-0"
                aria-hidden="true"
              />
              {settings.legal.address}
            </p>
            <div className="mt-4">
              <OpeningStatus hours={settings.hours} />
            </div>
            <p className="text-muted-foreground mt-2 text-xs">
              Jam dapat berubah; konfirmasi via WhatsApp.
            </p>
            <a
              href={settings.links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "secondary" }), "mt-5")}
            >
              Buka rute di Google Maps
            </a>
          </div>

          <div className="bg-sand/70 rounded-lg p-5">
            <p className="text-cocoa flex items-center gap-2 text-sm font-semibold">
              <Clock className="text-gold-deep size-4" aria-hidden="true" />
              Jam operasional
            </p>
            <p className="text-muted-foreground mt-2 text-sm">
              {hoursSummary(settings.hours)}
            </p>
            <p className="text-muted-foreground mt-4 text-xs">
              Pembayaran:{" "}
              {settings.payments
                .map((payment) =>
                  payment === "CASH"
                    ? "Tunai"
                    : payment === "DEBIT"
                      ? "Debit"
                      : "QRIS",
                )
                .join(" · ")}
            </p>
            <p className="text-muted-foreground mt-4 text-xs">
              Untuk pesanan acara atau instansi, hubungi admin agar kebutuhan
              dan tanggal dicek terlebih dahulu.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16 md:pb-24">
        <div className="bg-cocoa text-cream grid gap-6 rounded-lg p-8 md:grid-cols-[1.4fr_1fr] md:items-center md:p-12">
          <div>
            <p className="text-cream/60 text-xs font-semibold tracking-[0.22em] uppercase">
              Untuk acara & instansi
            </p>
            <h2 className="mt-3 max-w-xl text-3xl leading-tight font-semibold md:text-4xl">
              Pesanan besar, tetap rapi dan tepat waktu.
            </h2>
            <p className="text-cream/75 mt-3 max-w-xl text-sm leading-relaxed md:text-base">
              Snack box, nasi box, tampahan, dan hantaran untuk rapat, seminar,
              syukuran, hingga pengadaan kantor. Tim kami membantu menyesuaikan
              paket dengan kebutuhan dan anggaran.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <Link
              href="/pesan-paket"
              className={cn(
                buttonVariants({ variant: "secondary", size: "lg" }),
                "border-cream/30 text-cream hover:bg-cream/10",
              )}
            >
              Simulasi Paket
            </Link>
            <Link
              href="/instansi"
              className={cn(buttonVariants({ variant: "wa", size: "lg" }))}
            >
              Layanan Instansi
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
