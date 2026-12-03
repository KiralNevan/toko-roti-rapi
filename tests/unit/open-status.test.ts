import { describe, expect, it } from "vitest";

import { getOpenStatus } from "@/lib/open-status";
import type { DayHours, DayKey } from "@/lib/settings";

const day: DayHours = { open: "06:30", close: "14:30", closed: false };

const hours: Record<DayKey, DayHours> = {
  monday: day,
  tuesday: day,
  wednesday: day,
  thursday: day,
  friday: day,
  saturday: day,
  sunday: { open: "06:30", close: "10:00", closed: false },
};

describe("getOpenStatus", () => {
  it("menandai buka pada jam operasional", () => {
    const status = getOpenStatus(hours, new Date("2026-12-03T07:00:00+07:00"));
    expect(status.isOpen).toBe(true);
    expect(status.label).toContain("tutup 14.30");
  });

  it("menandai tutup setelah jam tutup", () => {
    const status = getOpenStatus(hours, new Date("2026-12-03T15:00:00+07:00"));
    expect(status.isOpen).toBe(false);
    expect(status.label).toContain("Tutup");
  });

  it("menghormati jam Minggu yang berbeda", () => {
    const open = getOpenStatus(hours, new Date("2026-12-06T09:00:00+07:00"));
    const closed = getOpenStatus(hours, new Date("2026-12-06T11:00:00+07:00"));
    expect(open.isOpen).toBe(true);
    expect(closed.isOpen).toBe(false);
  });

  it("menghormati hari tutup", () => {
    const status = getOpenStatus(
      { ...hours, monday: { ...day, closed: true } },
      new Date("2026-12-07T08:00:00+07:00"),
    );
    expect(status.isOpen).toBe(false);
    expect(status.label).toContain("Tutup hari ini");
  });
});
