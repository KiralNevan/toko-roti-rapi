import {
  addDaysISO,
  jakartaDateString,
  jakartaDateTimeInputValue,
} from "@/lib/date";
import { getDb } from "@/lib/db";
import { getCapacityRange } from "@/lib/capacity";
import type { CapacityInfo } from "@/lib/capacity";

export const MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export function monthKey(date = jakartaDateString()): string {
  return date.slice(0, 7);
}

export function monthLabel(month: string): string {
  const [year, monthNumber] = month.split("-").map(Number);
  return `${MONTH_NAMES[(monthNumber ?? 1) - 1]} ${year}`;
}

export function shiftMonth(month: string, delta: number): string {
  const [year, monthNumber] = month.split("-").map(Number);
  const value = new Date(Date.UTC(year, (monthNumber ?? 1) - 1 + delta, 1));
  return `${value.getUTCFullYear()}-${String(value.getUTCMonth() + 1).padStart(2, "0")}`;
}

export function monthDays(month: string): string[] {
  const [year, monthNumber] = month.split("-").map(Number);
  const count = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const first = `${month}-01`;
  return Array.from({ length: count }, (_, index) => addDaysISO(first, index));
}

export function monthStartWeekday(month: string): number {
  const [year, monthNumber] = month.split("-").map(Number);
  return new Date(Date.UTC(year, monthNumber - 1, 1)).getUTCDay();
}

export type CalendarDay = CapacityInfo & {
  notes: string | null;
  cutOffInput: string;
};

export async function getCalendarMonth(month: string): Promise<{
  days: CalendarDay[];
  summary: {
    totalQuota: number;
    totalUsed: number;
    closedDays: number;
    overbookedDays: number;
    unsetDays: number;
  };
}> {
  const days = monthDays(month);
  const range = await getCapacityRange(days[0], days.length);
  const rows = await getDb().productionCalendar.findMany({
    where: {
      date: {
        in: days.map((date) => new Date(`${date}T00:00:00.000Z`)),
      },
    },
    orderBy: { date: "asc" },
  });
  const rowByDate = new Map(
    rows.map((row) => [row.date.toISOString().slice(0, 10), row]),
  );

  const items = days.map((date) => {
    const capacity = range.get(date)!;
    const row = rowByDate.get(date);
    return {
      ...capacity,
      notes: row?.notes ?? null,
      cutOffInput: jakartaDateTimeInputValue(row?.cutOffAt ?? null),
    };
  });

  return {
    days: items,
    summary: {
      totalQuota: items.reduce(
        (sum, item) =>
          sum + (item.source === "unset" ? 0 : (item.maxBoxes ?? 0)),
        0,
      ),
      totalUsed: items.reduce((sum, item) => sum + item.usedBoxes, 0),
      closedDays: items.filter((item) => item.isClosed).length,
      overbookedDays: items.filter(
        (item) => item.maxBoxes !== null && item.usedBoxes > item.maxBoxes,
      ).length,
      unsetDays: items.filter((item) => item.source === "unset").length,
    },
  };
}
