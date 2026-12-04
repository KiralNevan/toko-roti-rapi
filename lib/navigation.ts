import type { FeatureFlags } from "@/config/types";
import { features } from "@/lib/features";

export type NavItem = { href: string; label: string };

export function publicNavigation(input: FeatureFlags = features): NavItem[] {
  return [
    { href: "/katalog", label: "Katalog" },
    ...(input.events ? [{ href: "/pesan-paket", label: "Paket Acara" }] : []),
    ...(input.gallery ? [{ href: "/galeri-acara", label: "Galeri" }] : []),
    ...(input.b2b ? [{ href: "/instansi", label: "Instansi" }] : []),
    ...(input.priceList
      ? [{ href: "/daftar-harga", label: "Daftar Harga" }]
      : []),
    { href: "/tentang", label: "Tentang" },
    ...(input.faq ? [{ href: "/faq", label: "FAQ" }] : []),
  ];
}

export function footerNavigation(input: FeatureFlags = features): NavItem[] {
  return [
    ...publicNavigation(input),
    { href: "/kebijakan-privasi", label: "Kebijakan Privasi" },
  ];
}
