import { getDb } from "@/lib/db";

export async function getAdminAuditLogs(limit = 100) {
  return getDb().auditLog.findMany({
    orderBy: { createdAt: "desc" },
    take: limit,
  });
}
