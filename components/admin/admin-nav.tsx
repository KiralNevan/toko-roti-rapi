"use client";

import {
  Calendar,
  HelpCircle,
  History,
  Image,
  FileText,
  Inbox,
  LayoutDashboard,
  Package,
  Settings,
  Tags,
  Boxes,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const items = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Produk", href: "/admin/produk", icon: Package },
  { label: "Paket", href: "/admin/paket", icon: Boxes },
  { label: "Galeri", href: "/admin/galeri", icon: Image },
  { label: "FAQ", href: "/admin/faq", icon: HelpCircle },
  { label: "Kategori", href: "/admin/kategori", icon: Tags },
  { label: "Inbox", href: "/admin/inbox", icon: Inbox },
  { label: "Kalender", href: "/admin/kalender", icon: Calendar },
  { label: "Harga", href: "/admin/harga", icon: FileText },
  { label: "Audit", href: "/admin/audit", icon: History },
  { label: "Pengaturan", href: "/admin/pengaturan", icon: Settings },
] as const;

export function AdminNav({
  orientation = "vertical",
}: {
  orientation?: "vertical" | "horizontal";
}) {
  const pathname = usePathname();
  const horizontal = orientation === "horizontal";

  return (
    <nav
      aria-label="Navigasi admin"
      className={cn(
        horizontal ? "flex gap-2 overflow-x-auto pb-1" : "mt-8 space-y-1",
      )}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const href = "href" in item ? item.href : undefined;
        const active =
          href &&
          (pathname === href ||
            (href !== "/admin" && pathname.startsWith(`${href}/`)));

        const className = cn(
          "flex items-center gap-2 rounded-md text-sm font-medium transition-colors",
          horizontal ? "shrink-0 px-3 py-2" : "px-3 py-2.5",
          active ? "bg-sand font-semibold text-cocoa" : "text-muted-foreground",
          href && !active ? "hover:bg-sand/70 hover:text-cocoa" : "",
        );

        if (!href) {
          return (
            <span key={item.label} className={className}>
              <Icon className="size-4" aria-hidden="true" />
              {item.label}
              {!horizontal ? (
                <Badge variant="default" className="ml-auto text-[10px]">
                  Segera
                </Badge>
              ) : null}
            </span>
          );
        }

        return (
          <Link key={item.label} href={href} className={className}>
            <Icon className="size-4" aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
