import type { Prisma } from "@/generated/prisma/client";
import { getDb } from "@/lib/db";

export async function logAudit(input: {
  userId?: number;
  entity: string;
  entityId: string;
  action: string;
  diff?: Prisma.InputJsonValue;
}) {
  await getDb().auditLog.create({
    data: {
      userId: input.userId,
      entity: input.entity,
      entityId: input.entityId,
      action: input.action,
      diff: input.diff,
    },
  });
}
