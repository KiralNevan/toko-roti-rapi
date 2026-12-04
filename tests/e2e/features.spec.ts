import { expect, test } from "@playwright/test";

test("daftar harga tersedia tanpa b2b", async ({ page }) => {
  const response = await page.goto("/daftar-harga");
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Harga produk dan layanan.",
    }),
  ).toBeVisible();
});
