import { TriangleAlert } from "lucide-react";
import Link from "next/link";
import { startOfMonth, subDays } from "date-fns";
import { connection } from "next/server";

import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getCapacityRange } from "@/lib/capacity";
import { jakartaDateString, toDbDate } from "@/lib/date";
import { getDb } from "@/lib/db";
import { formatDateId } from "@/lib/format";
import { getInquirySummary } from "@/lib/queries/admin-inquiries";
import { cn } from "@/lib/utils";

export const instant = false;

export default async function AdminDashboardPage() {
  await connection();
  const db = getDb();
  const monthStart = startOfMonth(new Date());
  const today = jakartaDateString();
  const staleCutoff = subDays(new Date(), 3);

  const [productCount, capacity, closedDateCount, summary, staleCount] =
    await Promise.all([
      db.product.count({ where: { isAvailable: true } }),
      getCapacityRange(today, 14),
      db.productionCalendar.count({
        where: { isClosed: true, date: { gte: toDbDate(today) } },
      }),
      getInquirySummary(),
      db.inquiry.count({
        where: {
          status: { in: ["NEW", "CONTACTED"] },
          createdAt: { lt: staleCutoff },
        },
      }),
    ]);

  const rfqCount = await db.inquiry.count({
    where: { type: "RFQ", createdAt: { gte: monthStart } },
  });

  const stats = [
    { label: "Produk aktif", value: productCount, note: "Tampil di katalog" },
    {
      label: "Inquiry baru",
      value: summary.newCount,
      note: "Perlu ditindaklanjuti",
    },
    { label: "RFQ bulan ini", value: rfqCount, note: "Permintaan instansi" },
    {
      label: "Tanggal penuh",
      value: closedDateCount,
      note: "Kapasitas produksi",
    },
  ];

  const overbooked = [...capacity.values()].filter(
    (day) => day.maxBoxes !== null && day.usedBoxes > day.maxBoxes,
  );
  const unset = [...capacity.values()].filter((day) => day.source === "unset");
  const nearlyFull = [...capacity.values()].filter(
    (day) =>
      !day.isClosed &&
      day.remaining !== null &&
      day.remaining > 0 &&
      day.remaining <= 20,
  );

  return (
    <div>
      <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
        Ringkasan
      </p>
      <h1 className="text-cocoa mt-2 text-3xl font-semibold">Dashboard</h1>
      <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
        Pantau produk, permintaan masuk, dan kapasitas produksi. Inquiry baru
        dihitung sebagai pemakaian kapasitas hingga dibatalkan.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-5">
            <p className="text-muted-foreground text-sm font-medium">
              {stat.label}
            </p>
            <p className="text-cocoa font-display mt-2 text-3xl font-semibold">
              {stat.value}
            </p>
            <p className="text-muted-foreground mt-1 text-xs">{stat.note}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card className="p-6">
          <h2 className="text-cocoa text-xl font-semibold">Perlu tindakan</h2>
          {staleCount === 0 && overbooked.length === 0 ? (
            <p className="text-muted-foreground mt-2 text-sm">
              Tidak ada inquiry menua atau tanggal yang melebihi kuota.
            </p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {staleCount > 0 ? (
                <li className="bg-accent/20 text-gold-deep flex gap-2 rounded-md px-3 py-2">
                  <TriangleAlert
                    className="mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  {staleCount} inquiry baru/dihubungi sudah lebih dari 3 hari.
                </li>
              ) : null}
              {overbooked.slice(0, 3).map((day) => (
                <li
                  key={day.date}
                  className="bg-danger/10 text-danger flex gap-2 rounded-md px-3 py-2"
                >
                  <TriangleAlert
                    className="mt-0.5 size-4 shrink-0"
                    aria-hidden="true"
                  />
                  {formatDateId(day.date)}: {day.usedBoxes} dus terpakai dari
                  kuota {day.maxBoxes}.
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/admin/inbox?status=NEW"
              className={cn(buttonVariants({ size: "sm" }))}
            >
              Buka inbox
            </Link>
            <Link
              href="/admin/kalender"
              className={cn(
                buttonVariants({ variant: "secondary", size: "sm" }),
              )}
            >
              Buka kalender
            </Link>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-cocoa text-xl font-semibold">
            Kapasitas 14 hari
          </h2>
          <p className="text-muted-foreground mt-1 text-sm">
            {nearlyFull.length} tanggal hampir penuh
            {unset.length > 0 ? ` · ${unset.length} tanggal tanpa kuota` : ""}.
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {[...capacity.values()].slice(0, 7).map((day) => (
              <li
                key={day.date}
                className="border-border flex items-center justify-between gap-3 border-b pb-2 last:border-b-0"
              >
                <span className="text-cocoa">
                  {formatDateId(day.date)}
                  <span className="text-muted-foreground block text-xs">
                    {day.isClosed
                      ? "Ditutup"
                      : day.source === "unset"
                        ? "Kuota belum diatur"
                        : `Sisa ${day.remaining ?? 0} dus`}
                  </span>
                </span>
                <Link
                  href={`/admin/kalender/${day.date}`}
                  className="text-link text-xs font-semibold hover:underline"
                >
                  Atur
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground mt-3 text-xs">
            Menampilkan 7 hari pertama dari 14 hari ke depan.
          </p>
        </Card>
      </div>
    </div>
  );
}
