import { startOfMonth } from "date-fns";
import { connection } from "next/server";

import { Card } from "@/components/ui/card";
import { getDb } from "@/lib/db";

export const instant = false;

export default async function AdminDashboardPage() {
  await connection();
  const db = getDb();
  const monthStart = startOfMonth(new Date());

  const [productCount, newInquiryCount, rfqCount, closedDateCount] =
    await Promise.all([
      db.product.count({ where: { isAvailable: true } }),
      db.inquiry.count({ where: { status: "NEW" } }),
      db.inquiry.count({
        where: { type: "RFQ", createdAt: { gte: monthStart } },
      }),
      db.productionCalendar.count({ where: { isClosed: true } }),
    ]);

  const stats = [
    { label: "Produk aktif", value: productCount, note: "Tampil di katalog" },
    {
      label: "Inquiry baru",
      value: newInquiryCount,
      note: "Perlu ditindaklanjuti",
    },
    { label: "RFQ bulan ini", value: rfqCount, note: "Permintaan instansi" },
    {
      label: "Tanggal penuh",
      value: closedDateCount,
      note: "Kapasitas produksi",
    },
  ];

  return (
    <div>
      <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
        Ringkasan
      </p>
      <h1 className="text-cocoa mt-2 text-3xl font-semibold">Dashboard</h1>
      <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
        Pantau produk, permintaan masuk, dan kapasitas produksi. Modul inbox dan
        kalender akan aktif pada milestone berikutnya.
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

      <Card className="mt-6 p-6">
        <h2 className="text-cocoa text-xl font-semibold">Langkah berikutnya</h2>
        <ol className="text-muted-foreground mt-3 list-decimal space-y-2 pl-5 text-sm">
          <li>Lengkapi foto dan harga produk dari daftar harga resmi.</li>
          <li>Bangun simulator paket dan rekap WhatsApp (M2).</li>
          <li>Bangun inbox inquiry dan kalender kapasitas.</li>
        </ol>
      </Card>
    </div>
  );
}
