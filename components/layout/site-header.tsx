import { Menu, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { getSettings } from "@/lib/settings";
import { cn } from "@/lib/utils";

const navigation = [
  { href: "/katalog", label: "Katalog" },
  { href: "/pesan-paket", label: "Paket Acara" },
  { href: "/galeri-acara", label: "Galeri" },
  { href: "/instansi", label: "Instansi" },
  { href: "/tentang", label: "Tentang" },
  { href: "/faq", label: "FAQ" },
];

export async function SiteHeader() {
  const settings = await getSettings();

  return (
    <header className="border-border/70 bg-background/95 sticky top-0 z-50 border-b backdrop-blur">
      {settings.seasonal.active ? (
        <div className="bg-accent text-ink px-5 py-2 text-center text-xs font-medium">
          <span className="font-semibold">{settings.seasonal.label}</span>
          {settings.seasonal.note ? ` — ${settings.seasonal.note}` : null}{" "}
          <Link
            href="/katalog?kategori=parcel"
            className="underline underline-offset-2"
          >
            Lihat parcel
          </Link>
        </div>
      ) : null}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/images/logo-roti-rapi-256.webp"
            alt=""
            width={40}
            height={40}
            className="rounded-full"
            priority
          />
          <span className="font-display text-cocoa text-lg leading-none font-semibold">
            Toko Roti Rapi
            <span className="text-muted-foreground mt-1 block font-sans text-[10px] font-semibold tracking-[0.22em] uppercase">
              Sejak 1958
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Navigasi utama"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-cocoa hover:text-gold-deep text-sm font-medium transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/pesan-paket"
            className={cn(
              buttonVariants({ size: "sm" }),
              "hidden sm:inline-flex",
            )}
          >
            Pesan Paket
          </Link>
          <a
            href={`https://wa.me/${settings.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "wa", size: "icon" }))}
            aria-label="Hubungi via WhatsApp"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
          </a>

          <details className="group relative lg:hidden">
            <summary className="border-border text-cocoa flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-md border [&::-webkit-details-marker]:hidden">
              <Menu className="size-5" aria-hidden="true" />
              <span className="sr-only">Buka menu</span>
            </summary>
            <div className="border-border bg-surface absolute top-12 right-0 w-56 rounded-lg border p-2 shadow-md">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-cocoa hover:bg-sand block rounded-md px-3 py-2.5 text-sm font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
