import { describe, expect, it } from "vitest";

import { formatDateId, formatRupiah } from "@/lib/format";

describe("formatRupiah", () => {
  it("memformat angka sebagai rupiah tanpa desimal", () => {
    const result = formatRupiah(5_000);
    expect(result).toContain("5.000");
    expect(result).toContain("Rp");
  });

  it("menangani nol", () => {
    expect(formatRupiah(0)).toContain("0");
  });
});

describe("formatDateId", () => {
  it("memformat tanggal dalam bahasa Indonesia", () => {
    expect(formatDateId("2026-12-03")).toBe("3 Desember 2026");
  });
});
