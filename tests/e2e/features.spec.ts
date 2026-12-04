import { expect, test } from "@playwright/test";

import type { FeatureFlags } from "@/config/types";
import { features } from "@/lib/features";

const moduleRoutes: { flag: keyof FeatureFlags; route: string }[] = [
  { flag: "events", route: "/pesan-paket" },
  { flag: "b2b", route: "/instansi" },
  { flag: "priceList", route: "/daftar-harga" },
  { flag: "gallery", route: "/galeri-acara" },
  { flag: "faq", route: "/faq" },
];

for (const { flag, route } of moduleRoutes) {
  test(`${route} mengikuti flag ${flag}`, async ({ page }) => {
    test.skip(!features[flag], `Modul ${flag} tidak aktif pada config ini.`);

    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
}
