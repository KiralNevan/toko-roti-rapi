import { expect, test } from "@playwright/test";

import { brandTitle } from "@/lib/brand";

test("beranda memakai brand dari config", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("UMKM Demo").first()).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Katalog" }).first(),
  ).toBeVisible();
  await expect(
    page.getByRole("region", { name: /Produk pilihan/i }),
  ).toBeVisible();
});

test("header tidak menampilkan brand lama", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Toko Roti Rapi")).toHaveCount(0);
});

test("judul halaman tidak menggandakan nama brand", async ({ page }) => {
  await page.goto("/katalog");
  await expect(page).toHaveTitle(brandTitle("Katalog"));
});
