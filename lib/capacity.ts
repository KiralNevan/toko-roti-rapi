import { addDaysISO, jakartaDateString, toDbDate } from "@/lib/date";
import {
  evaluateAvailability,
  type AvailabilityStatus,
} from "@/lib/capacity-rules";
import { getDb } from "@/lib/db";
import { getSettings } from "@/lib/settings";

export const CAPACITY_STATUSES = [
  "NEW",
  "CONTACTED",
  "QUOTED",
  "CONFIRMED",
  "DONE",
] as const;

export type CapacityInfo = {
  date: string;
  maxBoxes: number | null;
  usedBoxes: number;
  remaining: number | null;
  isClosed: boolean;
  cutOffAt: Date | null;
  source: "calendar" | "default" | "unset";
};

export type AvailabilityInfo = {
  available: boolean;
  status: AvailabilityStatus;
  reason: string | null;
  date: string;
  minDate: string;
  remaining: number | null;
  alternatives: string[];
};

export async function getCapacityRange(
  startDate: string,
  days: number,
): Promise<Map<string, CapacityInfo>> {
  const db = getDb();
  const settings = await getSettings();
  const dates = Array.from({ length: Math.max(1, days) }, (_, index) =>
    addDaysISO(startDate, index),
  );
  const dbDates = dates.map(toDbDate);
  const defaultMax = settings.capacity.defaultMaxBoxes;

  const [calendarRows, usage] = await Promise.all([
    db.productionCalendar.findMany({ where: { date: { in: dbDates } } }),
    db.inquiry.groupBy({
      by: ["eventDate"],
      where: {
        eventDate: { in: dbDates },
        status: { in: [...CAPACITY_STATUSES] },
      },
      _sum: { quantity: true },
    }),
  ]);

  const calendarByDate = new Map(
    calendarRows.map((row) => [row.date.toISOString().slice(0, 10), row]),
  );
  const usageByDate = new Map(
    usage
      .filter((row) => row.eventDate)
      .map((row) => [
        row.eventDate!.toISOString().slice(0, 10),
        row._sum.quantity ?? 0,
      ]),
  );

  return new Map(
    dates.map((date) => {
      const calendar = calendarByDate.get(date);
      const maxBoxes = calendar?.maxBoxes ?? defaultMax;
      const usedBoxes = usageByDate.get(date) ?? 0;
      return [
        date,
        {
          date,
          maxBoxes,
          usedBoxes,
          remaining:
            maxBoxes === null ? null : Math.max(0, maxBoxes - usedBoxes),
          isClosed: calendar?.isClosed ?? false,
          cutOffAt: calendar?.cutOffAt ?? null,
          source: calendar
            ? "calendar"
            : defaultMax === null
              ? "unset"
              : "default",
        },
      ];
    }),
  );
}

export async function getCapacityForDate(date: string): Promise<CapacityInfo> {
  const range = await getCapacityRange(date, 1);
  return range.get(date)!;
}

export async function getAvailability(input: {
  date: string;
  quantity: number;
  leadTimeDays: number;
  includeAlternatives?: boolean;
}): Promise<AvailabilityInfo> {
  const today = jakartaDateString();
  const range = await getCapacityRange(
    today,
    input.includeAlternatives ? 60 : 1,
  );
  const capacity = range.get(input.date);
  const minDate = addDaysISO(today, Math.max(0, input.leadTimeDays));

  if (!capacity) {
    return {
      available: false,
      status: "FULL",
      reason: "LEAD_TIME",
      date: input.date,
      minDate,
      remaining: null,
      alternatives: [],
    };
  }

  const result = evaluateAvailability({
    date: input.date,
    today,
    leadTimeDays: input.leadTimeDays,
    quantity: input.quantity,
    isClosed: capacity.isClosed,
    maxBoxes: capacity.maxBoxes,
    usedBoxes: capacity.usedBoxes,
    cutOffAt: capacity.cutOffAt,
  });

  const alternatives =
    input.includeAlternatives && !result.available
      ? [...range.values()]
          .filter((day) => day.date >= minDate && day.date !== input.date)
          .filter((day) => {
            const check = evaluateAvailability({
              date: day.date,
              today,
              leadTimeDays: input.leadTimeDays,
              quantity: input.quantity,
              isClosed: day.isClosed,
              maxBoxes: day.maxBoxes,
              usedBoxes: day.usedBoxes,
              cutOffAt: day.cutOffAt,
            });
            return check.available;
          })
          .slice(0, 2)
          .map((day) => day.date)
      : [];

  return {
    available: result.available,
    status: result.status,
    reason: result.reason,
    date: input.date,
    minDate: result.minDate,
    remaining: result.remaining,
    alternatives,
  };
}
