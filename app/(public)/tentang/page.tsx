import {
  ArrowUpRight,
  Clock,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  Wheat,
} from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";

import { PageIntro } from "@/components/layout/page-intro";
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
    title: "Dibuat segar",
    description:
      "Produk dibuat setiap pagi. Stok harian menyesuaikan kebutuhan produksi.",
  },
  {
    icon: Clock,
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
    <>
      <PageIntro
        eyebrow="Tentang kami"
        title="Tiga generasi, satu standar rasa."
        description="Toko Roti Rapi adalah toko roti dan jajan pasar di Kauman. Lebih dari enam dekade, resep keluarga dijaga sambil melayani pesanan harian, acara keluarga, dan kebutuhan instansi."
      >
        <div className="flex flex-wrap gap-2">
          <Link href="/katalog" className={buttonVariants()}>
            Lihat Katalog
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={settings.links.maps}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "secondary" })}
          >
            Google Maps
          </a>
        </div>
      </PageIntro>

      <div className="mx-auto max-w-[1440px] px-5 py-10 lg:px-10 lg:py-16">
        <section className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="label-sans text-red">Sejak 1958</p>
            <p className="text-cocoa font-display mt-5 max-w-3xl text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.02] tracking-[-0.035em]">
              Roti, jajan pasar, dan paket acara dari dapur Kauman yang sama.
            </p>
            <div className="border-border mt-8 grid gap-6 border-t pt-6 sm:grid-cols-2">
              <p className="text-muted-foreground font-serif text-sm leading-relaxed">
                Setiap pagi, dapur kami menyiapkan roti klasik dan jajan pasar
                untuk pelanggan yang datang langsung maupun memesan untuk acara.
                Resep, takaran, dan cara penyusunan tetap dijaga agar rasa yang
                dikenal tetap konsisten.
              </p>
              <p className="text-muted-foreground font-serif text-sm leading-relaxed">
                Selain produk harian, kami menerima snack box, nasi box,
                tampahan, hantaran, dan pesanan instansi. Detail isi, harga, dan
                ketersediaan dikonfirmasi admin sebelum pesanan diproses.
              </p>
            </div>
          </div>

          <aside className="bg-cocoa text-cream lg:col-span-5">
            <div className="flex h-full flex-col justify-between p-6 md:p-8">
              <div>
                <p className="label-sans text-cream/70">Hari ini</p>
                <p className="font-display mt-3 text-4xl leading-none">
                  {dayLabels[today]}
                </p>
                <div className="mt-4">
                  <OpeningStatus hours={settings.hours} onDark />
                </div>
              </div>

              <div className="border-cream/15 mt-10 space-y-4 border-t pt-5">
                <p className="text-cream/80 flex gap-3 font-serif text-sm leading-relaxed">
                  <MapPin
                    className="text-cream/70 mt-0.5 size-4 shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  {settings.legal.address}
                </p>
                <p className="text-cream/80 flex gap-3 font-serif text-sm">
                  <Phone
                    className="text-cream/70 mt-0.5 size-4 shrink-0"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  {settings.contact.phone}
                </p>
                {!settings.hoursConfirmed ? (
                  <p className="text-cream/65 font-serif text-xs">
                    Jam operasional belum dikonfirmasi pemilik. Konfirmasi via
                    WhatsApp.
                  </p>
                ) : null}
              </div>
            </div>
          </aside>
        </section>

        <section className="mt-14 lg:mt-20">
          <p className="label-sans text-red">Nilai kami</p>
          <h2 className="text-cocoa font-display mt-4 text-[clamp(2rem,3.4vw,3.2rem)] leading-[1.02] tracking-[-0.03em]">
            Rasa tradisional, disajikan rapi.
          </h2>
          <div className="border-border mt-8 grid border-t border-l md:grid-cols-3">
            {values.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="border-border border-r border-b p-6 lg:p-8"
              >
                <Icon
                  className="text-gold-deep size-5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="text-cocoa font-display mt-6 text-2xl leading-tight">
                  {title}
                </h3>
                <p className="text-muted-foreground mt-2 font-serif text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-3">
          <div className="border-border bg-surface border p-6">
            <div className="flex items-center gap-2">
              <Clock
                className="text-gold-deep size-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h2 className="text-cocoa font-display text-2xl">Jam buka</h2>
            </div>
            <div className="mt-4 divide-y">
              {DAY_KEYS.map((day) => {
                const value = settings.hours[day];
                return (
                  <div
                    key={day}
                    className={cn(
                      "flex items-center justify-between gap-3 py-2.5 font-serif text-sm",
                      day === today && "text-cocoa font-semibold",
                    )}
                  >
                    <span>{dayLabels[day]}</span>
                    <span className="text-muted-foreground">
                      {value.closed
                        ? "Tutup"
                        : `${value.open.replace(":", ".")}–${value.close.replace(":", ".")} WIB`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-border bg-surface border p-6">
            <div className="flex items-center gap-2">
              <MapPin
                className="text-gold-deep size-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h2 className="text-cocoa font-display text-2xl">Lokasi</h2>
            </div>
            <p className="text-muted-foreground mt-4 font-serif text-sm leading-relaxed">
              {settings.legal.address}
            </p>
            <a
              href={settings.links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link mt-4 inline-flex items-center gap-2 font-sans text-[10px] font-medium tracking-[0.14em] uppercase underline underline-offset-4"
            >
              Buka rute
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="border-border bg-surface border p-6">
            <div className="flex items-center gap-2">
              <MessageCircle
                className="text-gold-deep size-4"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h2 className="text-cocoa font-display text-2xl">Kontak</h2>
            </div>
            <div className="text-muted-foreground mt-4 space-y-2 font-serif text-sm">
              <a
                href={`https://wa.me/${settings.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cocoa flex items-center gap-2"
              >
                <MessageCircle className="size-3.5" aria-hidden="true" />
                {settings.contact.whatsapp}
              </a>
              <a
                href={`tel:${settings.contact.phone.replace(/\D/g, "")}`}
                className="hover:text-cocoa flex items-center gap-2"
              >
                <Phone className="size-3.5" aria-hidden="true" />
                {settings.contact.phone}
              </a>
            </div>
            <div className="mt-5">
              <p className="label-sans text-red">Pembayaran</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {payments.map((payment) => (
                  <Badge key={payment}>{payment}</Badge>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
