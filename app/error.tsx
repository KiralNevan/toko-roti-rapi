"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-start justify-center px-5 py-16">
      <p className="label-sans text-red">Terjadi kesalahan</p>
      <h1 className="text-cocoa font-display mt-4 text-4xl leading-tight">
        Halaman ini sedang bermasalah.
      </h1>
      <p className="text-muted-foreground mt-3 text-base">
        Silakan coba lagi. Jika masih gagal, hubungi admin melalui WhatsApp.
      </p>
      <div className="mt-6 flex gap-3">
        <Button onClick={reset}>Coba lagi</Button>
        <a
          href="https://wa.me/6285100604013"
          target="_blank"
          rel="noopener noreferrer"
          className="border-cocoa/40 text-cocoa hover:bg-cream inline-flex min-h-11 items-center justify-center border px-5 font-sans text-[11px] font-medium tracking-[0.14em] uppercase"
        >
          WhatsApp admin
        </a>
      </div>
    </main>
  );
}
