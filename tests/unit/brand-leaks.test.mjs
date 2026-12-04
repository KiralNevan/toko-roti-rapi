import { describe, expect, it } from "vitest";

import {
  findBrandLeaks,
  isAllowedPath,
} from "../../scripts/check-brand-leaks.mjs";

const samples = [
  ["Toko Roti Rapi", "Toko Roti Rapi"],
  ["toko roti rapi", "toko roti rapi"],
  ["toko-roti-rapi", "toko-roti-rapi"],
  ["toko  roti  rapi", "toko  roti  rapi"],
  ["roti-rapi", "roti-rapi"],
  ["CV. Toko Rapi", "CV. Toko Rapi"],
  ["Kauman", "Kauman"],
  ["rotirapi", "rotirapi"],
  ["1958", "sejak 1958"],
  ["6285100604013", "https://wa.me/6285100604013"],
];

describe("brand leak patterns", () => {
  for (const [label, text] of samples) {
    it(`mendeteksi ${label}`, () => {
      expect(findBrandLeaks(text).length).toBeGreaterThan(0);
    });
  }

  it("meloloskan teks bersih", () => {
    expect(
      findBrandLeaks("UMKM Demo menjual produk lokal di Semarang."),
    ).toEqual([]);
  });
});

describe("allowlist path", () => {
  it("mengizinkan path contoh yang di-anchor dari root repo", () => {
    expect(isAllowedPath("config/examples/toko-roti-rapi.ts")).toBe(true);
    expect(isAllowedPath("docs/examples/toko-roti-rapi/TODO.md")).toBe(true);
    expect(isAllowedPath("./config/examples/toko-roti-rapi.ts")).toBe(true);
  });

  it("tidak mengizinkan path aplikasi yang hanya mengandung string serupa", () => {
    expect(isAllowedPath("app/config/examples/foo.ts")).toBe(false);
    expect(isAllowedPath("lib/config/examples/foo.ts")).toBe(false);
    expect(isAllowedPath("config/examples-other/foo.ts")).toBe(false);
  });
});
