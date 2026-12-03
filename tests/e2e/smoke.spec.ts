import { expect, test } from "@playwright/test";

test("beranda menampilkan hero dan navigasi", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Roti dan jajan pasar",
  );
  await expect(
    page.getByRole("link", { name: "Pesan Paket Acara" }),
  ).toBeVisible();
});

test("halaman admin tanpa sesi diarahkan ke login", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login$/);
  await expect(page.getByRole("heading", { name: "Masuk" })).toBeVisible();
});
