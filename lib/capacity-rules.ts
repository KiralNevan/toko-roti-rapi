import { addDaysISO } from "@/lib/date";

export type AvailabilityReason =
  "CLOSED" | "FULL" | "CUT_OFF" | "LEAD_TIME" | "UNSET";

export type AvailabilityStatus = "AVAILABLE" | "LIMITED" | "FULL" | "CLOSED";

export function evaluateAvailability(input: {
  date: string;
  today: string;
  leadTimeDays: number;
  quantity: number;
  isClosed: boolean;
  maxBoxes: number | null;
  usedBoxes: number;
  cutOffAt: Date | null;
  now?: Date;
}): {
  available: boolean;
  status: AvailabilityStatus;
  reason: AvailabilityReason | null;
  remaining: number | null;
  minDate: string;
} {
  const now = input.now ?? new Date();
  const minDate = addDaysISO(input.today, Math.max(0, input.leadTimeDays));
  const remaining =
    input.maxBoxes === null
      ? null
      : Math.max(0, input.maxBoxes - input.usedBoxes);

  if (input.date < minDate) {
    return {
      available: false,
      status: "FULL",
      reason: "LEAD_TIME",
      remaining,
      minDate,
    };
  }

  if (input.isClosed) {
    return {
      available: false,
      status: "CLOSED",
      reason: "CLOSED",
      remaining,
      minDate,
    };
  }

  if (input.cutOffAt && now >= input.cutOffAt) {
    return {
      available: false,
      status: "FULL",
      reason: "CUT_OFF",
      remaining,
      minDate,
    };
  }

  if (remaining !== null && input.quantity > remaining) {
    return {
      available: false,
      status: remaining === 0 ? "FULL" : "LIMITED",
      reason: "FULL",
      remaining,
      minDate,
    };
  }

  if (remaining === null) {
    return {
      available: true,
      status: "AVAILABLE",
      reason: "UNSET",
      remaining,
      minDate,
    };
  }

  return {
    available: true,
    status: remaining <= 20 ? "LIMITED" : "AVAILABLE",
    reason: null,
    remaining,
    minDate,
  };
}
