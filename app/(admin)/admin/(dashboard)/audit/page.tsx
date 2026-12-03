import { Badge } from "@/components/ui/badge";
import { formatDateTimeId } from "@/lib/format";
import { getAdminAuditLogs } from "@/lib/queries/admin-audit";

export const metadata = { title: "Audit" };

export const instant = false;

const actionVariant: Record<
  string,
  "default" | "ready" | "po" | "soldout" | "seasonal"
> = {
  CREATE: "ready",
  UPDATE: "po",
  DELETE: "soldout",
  TOGGLE_ACTIVE: "default",
  TOGGLE_SEASONAL: "seasonal",
  TOGGLE_AVAILABILITY: "default",
};

export default async function AdminAuditPage() {
  const logs = await getAdminAuditLogs();

  return (
    <div>
      <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
        Keamanan
      </p>
      <h1 className="text-cocoa mt-2 text-3xl font-semibold">
        Riwayat Perubahan
      </h1>
      <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
        100 perubahan terakhir pada produk, paket, galeri, FAQ, kategori, dan
        pengaturan. Gunakan untuk menelusuri siapa mengubah apa.
      </p>

      <div className="border-border bg-surface mt-6 overflow-hidden rounded-lg border">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-surface-muted/70 text-muted-foreground text-xs tracking-wide uppercase">
              <tr>
                <th className="px-4 py-3 font-semibold">Waktu</th>
                <th className="px-4 py-3 font-semibold">Entitas</th>
                <th className="px-4 py-3 font-semibold">Aksi</th>
                <th className="px-4 py-3 font-semibold">ID</th>
                <th className="px-4 py-3 font-semibold">User</th>
                <th className="px-4 py-3 font-semibold">Ringkasan</th>
              </tr>
            </thead>
            <tbody className="divide-border divide-y">
              {logs.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="text-muted-foreground px-4 py-12 text-center"
                  >
                    Belum ada perubahan tercatat.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id}>
                    <td className="text-muted-foreground px-4 py-3 whitespace-nowrap">
                      {formatDateTimeId(log.createdAt)}
                    </td>
                    <td className="text-cocoa px-4 py-3 font-medium">
                      {log.entity}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={actionVariant[log.action] ?? "default"}>
                        {log.action}
                      </Badge>
                    </td>
                    <td className="text-muted-foreground px-4 py-3 font-mono text-xs">
                      {log.entityId}
                    </td>
                    <td className="text-muted-foreground px-4 py-3">
                      {log.userId ? `#${log.userId}` : "sistem"}
                    </td>
                    <td className="text-muted-foreground max-w-xs truncate px-4 py-3 font-mono text-xs">
                      {log.diff ? JSON.stringify(log.diff) : "—"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
