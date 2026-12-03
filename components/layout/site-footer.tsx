import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

import { getSettings, hoursSummary } from "@/lib/settings";

const footerNav = [
  { href: "/katalog", label: "Katalog" },
  { href: "/pesan-paket", label: "Paket Acara" },
  { href: "/galeri-acara", label: "Galeri" },
  { href: "/instansi", label: "Layanan Instansi" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/faq", label: "FAQ" },
];

const CURRENT_YEAR = 2026;

export async function SiteFooter() {
  const settings = await getSettings();

  return (
    <footer className="border-border bg-cocoa text-cream border-t">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold">Toko Roti Rapi</p>
          <p className="text-cream/75 mt-2 max-w-xs text-sm leading-relaxed">
            Cita rasa tradisional sejak 1958. Roti, jajan pasar, dan paket acara
            dari Kauman, Semarang.
          </p>
          <p className="text-cream/50 mt-4 text-xs tracking-[0.2em] uppercase">
            CV. Toko Rapi
          </p>
        </div>

        <div>
          <p className="text-cream/60 text-sm font-semibold tracking-[0.16em] uppercase">
            Jelajahi
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-cream/80 hover:text-cream transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-cream/80 space-y-3 text-sm">
          <p className="text-cream/60 text-sm font-semibold tracking-[0.16em] uppercase">
            Kunjungi
          </p>
          <p className="flex gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{settings.legal.address}</span>
          </p>
          <p className="flex gap-2">
            <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{hoursSummary(settings.hours)}</span>
          </p>
          <a
            href={`https://wa.me/${settings.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cream flex gap-2"
          >
            <MessageCircle
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />
            <span>{settings.contact.whatsapp}</span>
          </a>
          <a
            href={`tel:${settings.contact.phone.replace(/\D/g, "")}`}
            className="hover:text-cream flex gap-2"
          >
            <Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{settings.contact.phone}</span>
          </a>
        </div>
      </div>

      <div className="border-cream/10 border-t">
        <div className="text-cream/50 mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {CURRENT_YEAR} Toko Roti Rapi. Semua hak dilindungi.</p>
          <div className="flex gap-4">
            <Link href="/kebijakan-privasi" className="hover:text-cream">
              Kebijakan Privasi
            </Link>
            <span>Dibuat untuk merapikan pesanan.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
