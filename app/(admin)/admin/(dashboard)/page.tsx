import { Card } from "@/components/ui/card";

const stats = [
  { label: "Produk aktif", value: "—", note: "Menunggu CMS" },
  { label: "Inquiry baru", value: "—", note: "Menunggu inbox" },
  { label: "RFQ bulan ini", value: "—", note: "Menunggu inbox" },
  { label: "Tanggal penuh", value: "—", note: "Menunggu kalender" },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
        Ringkasan
      </p>
      <h1 className="text-cocoa mt-2 text-3xl font-semibold">Dashboard</h1>
      <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
        Modul CMS, inbox, dan kalender akan aktif pada milestone berikutnya.
        Untuk sementara, panel ini memverifikasi autentikasi dan layout admin.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-5">
            <p className="text-muted-foreground text-sm font-medium">
              {stat.label}
            </p>
            <p className="font-display text-cocoa mt-2 text-3xl font-semibold">
              {stat.value}
            </p>
            <p className="text-muted-foreground mt-1 text-xs">{stat.note}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-6 p-6">
        <h2 className="text-cocoa text-xl font-semibold">Langkah berikutnya</h2>
        <ol className="text-muted-foreground mt-3 list-decimal space-y-2 pl-5 text-sm">
          <li>Menghubungkan database PostgreSQL dan menjalankan seed admin.</li>
          <li>Membangun CRUD produk dan upload foto (M3).</li>
          <li>Membangun simulator paket dan rekap WhatsApp (M2).</li>
        </ol>
      </Card>
    </div>
  );
}
