import type { Metadata } from "next";
import { Jost, Source_Serif_4 } from "next/font/google";

import "./globals.css";

const sans = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  weight: ["400", "500", "600"],
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Toko Roti Rapi Semarang — Cita Rasa Tradisional Sejak 1958",
    template: "%s — Toko Roti Rapi",
  },
  description:
    "Toko roti dan jajan pasar legendaris di Kauman, Semarang. Roti klasik, basahan, kletikan, frozen food, snack box, tampahan, hantaran, dan parcel sejak 1958.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Toko Roti Rapi",
    title: "Toko Roti Rapi Semarang — Sejak 1958",
    description:
      "Roti klasik, jajan pasar, dan paket acara dari Toko Roti Rapi, Kauman, Semarang.",
    images: [
      {
        url: "/images/og-default.webp",
        width: 1200,
        height: 630,
        alt: "Aneka roti dan pastry Toko Roti Rapi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Toko Roti Rapi Semarang — Sejak 1958",
    description:
      "Roti klasik, jajan pasar, dan paket acara dari Toko Roti Rapi, Kauman, Semarang.",
    images: ["/images/og-default.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-serif antialiased">{children}</body>
    </html>
  );
}
