import { NextResponse } from "next/server";

import { getDb } from "@/lib/db";

export async function GET() {
  const configured = Boolean(process.env.DATABASE_URL);

  if (!configured) {
    return NextResponse.json({
      ok: true,
      database: "unconfigured",
      time: new Date().toISOString(),
    });
  }

  try {
    await getDb().$queryRaw`SELECT 1`;
    return NextResponse.json({
      ok: true,
      database: "ok",
      time: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        database: "error",
        time: new Date().toISOString(),
      },
      { status: 503 },
    );
  }
}
