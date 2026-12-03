import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-start justify-center px-5 py-16">
      <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
        404
      </p>
      <h1 className="text-cocoa mt-3 text-4xl font-semibold">
        Halaman tidak ditemukan.
      </h1>
      <p className="text-muted-foreground mt-3 text-base">
        Mungkin tautannya berubah, atau halaman ini belum tersedia.
      </p>
      <Link href="/" className={`${buttonVariants()} mt-6`}>
        Kembali ke beranda
      </Link>
    </main>
  );
}
