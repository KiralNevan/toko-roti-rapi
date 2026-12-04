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
    <header className="border-border bg-cream/95 sticky top-0 z-50 border-b backdrop-blur">
      {settings.seasonal.active ? (
        <div className="bg-red text-cream px-5 py-2 text-center font-sans text-[10px] font-medium tracking-[0.18em] uppercase">
          <span className="font-semibold">{settings.seasonal.label}</span>
          {settings.seasonal.note ? ` — ${settings.seasonal.note}` : null}{" "}
          <Link
            href="/katalog?kategori=parcel"
            className="underline underline-offset-4"
          >
            Lihat parcel
          </Link>
        </div>
      ) : null}

      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-5 px-5 lg:px-10">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image
            src="/images/logo-roti-rapi-256.webp"
            alt=""
            width={36}
            height={36}
            className="size-9 shrink-0 rounded-full"
            priority
          />
          <span className="min-w-0">
            <span className="text-cocoa block truncate font-sans text-[13px] leading-none font-medium tracking-[0.18em] uppercase sm:text-[15px]">
              Toko Roti Rapi
            </span>
            <span className="text-muted-foreground mt-1.5 block font-sans text-[9px] leading-none tracking-[0.22em] uppercase">
              Sejak 1958 · Kauman
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Navigasi utama"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-cocoa hover:text-red font-sans text-[10px] font-medium tracking-[0.18em] uppercase transition-colors"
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
            className={cn(
              buttonVariants({ variant: "secondary", size: "icon" }),
            )}
            aria-label="Hubungi via WhatsApp"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
          </a>

          <details className="group relative lg:hidden">
            <summary className="border-control-border text-cocoa flex h-11 w-11 cursor-pointer list-none items-center justify-center border [&::-webkit-details-marker]:hidden">
              <Menu className="size-5" aria-hidden="true" />
              <span className="sr-only">Buka menu</span>
            </summary>
            <div className="border-border bg-cream absolute top-[calc(100%+14px)] right-0 w-[min(88vw,320px)] border p-5 shadow-none">
              <nav aria-label="Navigasi seluler">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="border-border text-cocoa hover:text-red font-display block border-b py-3 text-xl last:border-b-0"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <Link
                href="/pesan-paket"
                className={cn(buttonVariants(), "mt-4 w-full")}
              >
                Pesan Paket
              </Link>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
