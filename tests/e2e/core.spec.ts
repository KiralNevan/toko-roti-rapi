import { expect, test } from "@playwright/test";

const disabledRoutes = [
  "/pesan-paket",
  "/instansi",
  "/daftar-harga",
  "/galeri-acara",
  "/faq",
];

for (const route of disabledRoutes) {
  test(`${route} mengembalikan 404 saat modul mati`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(404);
  });
}

test("core tetap berjalan", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.goto("/katalog");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});
