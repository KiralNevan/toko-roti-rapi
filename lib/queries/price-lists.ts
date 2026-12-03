import { isPriceListExpired } from "@/lib/price-list";
import { getDb } from "@/lib/db";

export async function getPriceLists() {
  return getDb().priceList.findMany({
    orderBy: [{ validFrom: "desc" }, { id: "desc" }],
  });
}

export async function getActivePriceList() {
  const row = await getDb().priceList.findFirst({
    where: { isActive: true },
    orderBy: [{ validFrom: "desc" }, { id: "desc" }],
  });
  if (!row) return null;
  return { ...row, expired: isPriceListExpired(row.validUntil) };
}
