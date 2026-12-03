import {
  ArrowRight,
  BadgeCheck,
  Clock,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  Wheat,
} from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";

import { OpeningStatus } from "@/components/opening-status";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getJakartaDayKey } from "@/lib/open-status";
import { DAY_KEYS, getSettings } from "@/lib/settings";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Tentang Kami",
  description:
    "Kisah Toko Roti Rapi, toko roti dan jajan pasar legendaris di Kauman, Semarang, sejak 1958.",
  alternates: { canonical: "/tentang" },
};

const dayLabels: Record<string, string> = {
  monday: "Senin",
  tuesday: "Selasa",
  wednesday: "Rabu",
  thursday: "Kamis",
  friday: "Jumat",
  saturday: "Sabtu",
  sunday: "Minggu",
};

const paymentLabels: Record<string, string> = {
  CASH: "Tunai",
  DEBIT: "Kartu debit",
  QRIS: "QRIS",
};

const values = [
  {
    icon: Wheat,
    title: "Resep yang dijaga",
    description:
      "Roti dan jajan pasar dibuat dengan resep keluarga yang diwariskan sejak 1958.",
  },
  {
    icon: Leaf,
    title: "Tanpa pengawet",
    description:
      "Produk dibuat segar setiap pagi. Stok harian menyesuaikan kebutuhan produksi.",
  },
  {
    icon: BadgeCheck,
    title: "Rapi untuk acara",
    description:
      "Snack box, tampahan, dan hantaran disusun rapi untuk acara keluarga maupun instansi.",
  },
];

export default async function TentangPage() {
  await connection();
  const settings = await getSettings();
  const today = getJakartaDayKey();
  const payments = settings.payments
    .map((payment) => paymentLabels[payment])
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
            Sejak 1958 · Kauman, Semarang
          </p>
          <h1 className="text-cocoa mt-3 text-4xl leading-[1.05] font-semibold md:text-5xl">
            Tiga generasi, satu standar rasa.
          </h1>
          <p className="text-muted-foreground mt-5 max-w-xl text-base leading-relaxed md:text-lg">
            Toko Roti Rapi adalah toko roti dan jajan pasar legendaris di
            Kauman. Lebih dari enam dekade, resep keluarga dijaga sambil
            melayani pesanan harian, acara keluarga, dan kebutuhan instansi.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/katalog" className={buttonVariants()}>
              Lihat Katalog
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <a
              href={settings.links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "secondary" })}
            >
              Buka di Google Maps
            </a>
          </div>
        </div>

        <div className="bg-cocoa text-cream relative overflow-hidden rounded-lg p-7 md:p-9">
          <div className="border-cream/15 absolute -top-8 -right-8 size-32 rounded-full border" />
          <div className="border-cream/15 absolute -bottom-10 -left-10 size-40 rounded-full border" />
          <p className="text-cream/60 text-xs font-semibold tracking-[0.2em] uppercase">
            Hari ini
          </p>
          <p className="font-display mt-2 text-3xl font-semibold">
            {dayLabels[today]}
          </p>
          <div className="mt-4">
            <OpeningStatus hours={settings.hours} />
          </div>
          <p className="text-cream/75 mt-5 text-sm leading-relaxed">
            Alamat: {settings.legal.address}
          </p>
          <p className="text-cream/75 mt-2 text-sm">
            Telepon {settings.contact.phone}
          </p>
          <p className="text-cream/50 mt-1 text-xs">
            Jam dapat berubah; konfirmasi via WhatsApp.
          </p>
        </div>
      </div>

      <section className="mt-16 md:mt-20">
        <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
          Nilai kami
        </p>
        <h2 className="text-cocoa mt-2 text-3xl font-semibold md:text-4xl">
          Rasa tradisional, disajikan rapi.
        </h2>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {values.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="border-border bg-surface rounded-lg border p-5"
            >
              <span className="bg-sand text-gold-deep flex size-10 items-center justify-center rounded-full">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="text-cocoa mt-4 text-lg font-semibold">{title}</h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 grid gap-8 md:mt-20 lg:grid-cols-2">
        <div className="border-border bg-surface rounded-lg border p-6">
          <div className="flex items-center gap-2">
            <Clock className="text-gold-deep size-5" aria-hidden="true" />
            <h2 className="text-cocoa text-2xl font-semibold">Jam buka</h2>
          </div>
          <div className="mt-4 divide-y">
            {DAY_KEYS.map((day) => {
              const value = settings.hours[day];
              return (
                <div
                  key={day}
                  className={cn(
                    "flex items-center justify-between gap-3 px-2 py-2.5 text-sm",
                    day === today && "bg-sand/60 rounded-md",
                  )}
                >
                  <span
                    className={cn(
                      "text-cocoa",
                      day === today && "font-semibold",
                    )}
                  >
                    {dayLabels[day]}
                  </span>
                  <span className="text-muted-foreground">
                    {value.closed
                      ? "Tutup"
                      : `${value.open.replace(":", ".")}–${value.close.replace(":", ".")} WIB`}
                  </span>
                </div>
              );
            })}
          </div>
          {!settings.hoursConfirmed ? (
            <p className="text-muted-foreground mt-3 text-xs">
              Jam operasional belum dikonfirmasi pemilik.
            </p>
          ) : null}
        </div>

        <div className="space-y-6">
          <div className="border-border bg-surface rounded-lg border p-6">
            <div className="flex items-center gap-2">
              <MapPin className="text-gold-deep size-5" aria-hidden="true" />
              <h2 className="text-cocoa text-2xl font-semibold">Lokasi</h2>
            </div>
            <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
              {settings.legal.address}
            </p>
            <a
              href={settings.links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-3 inline-flex items-center gap-1 text-sm font-semibold hover:underline"
            >
              Buka rute di Google Maps
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="border-border bg-surface rounded-lg border p-6">
            <h2 className="text-cocoa text-2xl font-semibold">Kontak</h2>
            <div className="text-muted-foreground mt-3 space-y-2 text-sm">
              <a
                href={`https://wa.me/${settings.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cocoa flex items-center gap-2"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {settings.contact.whatsapp}
              </a>
              <a
                href={`tel:${settings.contact.phone.replace(/\D/g, "")}`}
                className="hover:text-cocoa flex items-center gap-2"
              >
                <Phone className="size-4" aria-hidden="true" />
                {settings.contact.phone}
              </a>
            </div>
            <div className="mt-4">
              <p className="text-cocoa text-sm font-semibold">Pembayaran</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {payments.map((payment) => (
                  <Badge key={payment}>{payment}</Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
