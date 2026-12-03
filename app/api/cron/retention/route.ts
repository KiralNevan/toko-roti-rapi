import { subMonths } from "date-fns";
import { NextResponse } from "next/server";

import { getDb } from "@/lib/db";
import { RETENTION } from "@/lib/privacy";

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const authorization = request.headers.get("authorization");

  if (!secret || authorization !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  const inquiryCutoff = subMonths(new Date(), RETENTION.inquiryMonths);
  const auditCutoff = subMonths(new Date(), RETENTION.auditMonths);

  const [inquiries, audits] = await Promise.all([
    db.inquiry.deleteMany({
      where: {
        status: { in: ["DONE", "CANCELLED"] },
        createdAt: { lt: inquiryCutoff },
      },
    }),
    db.auditLog.deleteMany({
      where: { createdAt: { lt: auditCutoff } },
    }),
  ]);

  return NextResponse.json({
    ok: true,
    deletedInquiries: inquiries.count,
    deletedAuditLogs: audits.count,
    ranAt: new Date().toISOString(),
  });
}
