import { describe, expect, it } from "vitest";

import { evaluateAvailability } from "@/lib/capacity-rules";

const base = {
  date: "2026-12-10",
  today: "2026-12-03",
  leadTimeDays: 2,
  quantity: 20,
  isClosed: false,
  maxBoxes: 100,
  usedBoxes: 0,
  cutOffAt: null,
  now: new Date("2026-12-03T08:00:00+07:00"),
};

describe("evaluateAvailability", () => {
  it("menolak tanggal sebelum H-", () => {
    const result = evaluateAvailability({ ...base, date: "2026-12-04" });
    expect(result.available).toBe(false);
    expect(result.reason).toBe("LEAD_TIME");
    expect(result.minDate).toBe("2026-12-05");
  });

  it("mengizinkan tepat di batas H-", () => {
    const result = evaluateAvailability({ ...base, date: "2026-12-05" });
    expect(result.available).toBe(true);
  });

  it("menolak tanggal tutup", () => {
    const result = evaluateAvailability({ ...base, isClosed: true });
    expect(result.available).toBe(false);
    expect(result.status).toBe("CLOSED");
  });

  it("menolak setelah cut-off", () => {
    const result = evaluateAvailability({
      ...base,
      cutOffAt: new Date("2026-12-03T07:00:00+07:00"),
    });
    expect(result.available).toBe(false);
    expect(result.reason).toBe("CUT_OFF");
  });

  it("mengizinkan cut-off yang belum lewat", () => {
    const result = evaluateAvailability({
      ...base,
      cutOffAt: new Date("2026-12-04T07:00:00+07:00"),
    });
    expect(result.available).toBe(true);
  });

  it("menolak jumlah melebihi sisa kapasitas", () => {
    const result = evaluateAvailability({
      ...base,
      maxBoxes: 100,
      usedBoxes: 90,
      quantity: 11,
    });
    expect(result.available).toBe(false);
    expect(result.reason).toBe("FULL");
    expect(result.remaining).toBe(10);
  });

  it("mengizinkan jumlah tepat sama dengan sisa", () => {
    const result = evaluateAvailability({
      ...base,
      maxBoxes: 100,
      usedBoxes: 90,
      quantity: 10,
    });
    expect(result.available).toBe(true);
    expect(result.remaining).toBe(10);
  });

  it("menandai hampir penuh saat sisa <= 20", () => {
    const result = evaluateAvailability({
      ...base,
      maxBoxes: 100,
      usedBoxes: 85,
      quantity: 5,
    });
    expect(result.status).toBe("LIMITED");
  });

  it("mengizinkan tanggal tanpa kuota dengan catatan UNSET", () => {
    const result = evaluateAvailability({
      ...base,
      maxBoxes: null,
      usedBoxes: 0,
    });
    expect(result.available).toBe(true);
    expect(result.reason).toBe("UNSET");
    expect(result.remaining).toBeNull();
  });
});
