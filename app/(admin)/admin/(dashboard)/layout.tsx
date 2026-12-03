import { LayoutDashboard, LogOut } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import type { ReactNode } from "react";

import { auth } from "@/auth";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { logoutAction } from "./actions";

export const instant = false;

const comingSoon = [
  "Produk",
  "Paket",
  "Galeri",
  "Inbox",
  "Kalender",
  "Pengaturan",
];

export default async function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  await connection();
  const session = await auth();
  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <div className="bg-sand/40 min-h-dvh">
      <aside className="border-border bg-surface fixed inset-y-0 left-0 hidden w-64 border-r p-5 lg:flex lg:flex-col">
        <Link href="/admin" className="block">
          <p className="font-display text-cocoa text-xl font-semibold">
            Toko Roti Rapi
          </p>
          <p className="text-muted-foreground mt-1 text-xs tracking-[0.2em] uppercase">
            Panel Admin
          </p>
        </Link>

        <nav className="mt-8 space-y-1" aria-label="Navigasi admin">
          <Link
            href="/admin"
            className="bg-sand text-cocoa flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-semibold"
          >
            <LayoutDashboard className="size-4" aria-hidden="true" />
            Dashboard
          </Link>
          {comingSoon.map((item) => (
            <span
              key={item}
              className="text-muted-foreground flex items-center justify-between rounded-md px-3 py-2.5 text-sm"
            >
              {item}
              <Badge variant="default" className="text-[10px]">
                Segera
              </Badge>
            </span>
          ))}
        </nav>

        <div className="border-border mt-auto border-t pt-4">
          <p className="text-cocoa truncate text-sm font-medium">
            {session.user.name ?? "Admin"}
          </p>
          <p className="text-muted-foreground truncate text-xs">
            {session.user.email}
          </p>
          <form action={logoutAction} className="mt-3">
            <Button
              type="submit"
              variant="ghost"
              size="sm"
              className="w-full justify-start"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Keluar
            </Button>
          </form>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="border-border bg-surface flex h-16 items-center justify-between border-b px-5">
          <div>
            <p className="text-muted-foreground text-xs tracking-[0.2em] uppercase">
              Admin
            </p>
            <p className="text-cocoa text-sm font-semibold">Toko Roti Rapi</p>
          </div>
          <Link
            href="/"
            className="text-link text-sm font-semibold hover:underline"
          >
            Lihat website
          </Link>
          <form action={logoutAction} className="lg:hidden">
            <Button type="submit" variant="ghost" size="sm">
              Keluar
            </Button>
          </form>
        </header>
        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
