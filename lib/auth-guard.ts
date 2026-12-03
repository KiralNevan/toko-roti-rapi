import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { getDb } from "@/lib/db";

export async function requireAdminSession() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/admin/login");
  }

  const userId = Number(session.user.id);
  if (!Number.isInteger(userId) || userId <= 0) {
    redirect("/admin/login");
  }

  const user = await getDb().user.findUnique({
    where: { id: userId },
    select: { id: true, role: true, isActive: true },
  });

  if (!user || !user.isActive) {
    redirect("/admin/login");
  }

  return {
    ...session,
    user: {
      ...session.user,
      id: String(user.id),
      role: user.role,
    },
  };
}
