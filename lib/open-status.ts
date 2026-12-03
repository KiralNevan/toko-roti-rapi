import type { DayKey, DayHours } from "@/lib/settings";

const weekdayMap: Record<string, DayKey> = {
  Monday: "monday",
  Tuesday: "tuesday",
  Wednesday: "wednesday",
  Thursday: "thursday",
  Friday: "friday",
  Saturday: "saturday",
  Sunday: "sunday",
};

export type OpenStatus = {
  isOpen: boolean;
  day: DayKey;
  label: string;
};

function parseTime(value: string): number {
  const [hour, minute] = value.split(":").map(Number);
  return hour * 60 + minute;
}

function formatTime(value: string): string {
  return value.replace(":", ".");
}

function jakartaParts(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const weekday =
    parts.find((part) => part.type === "weekday")?.value ?? "Monday";
  const hour =
    Number(parts.find((part) => part.type === "hour")?.value ?? "0") % 24;
  const minute = Number(
    parts.find((part) => part.type === "minute")?.value ?? "0",
  );

  return { weekday, minutes: hour * 60 + minute };
}

export function getJakartaDayKey(now = new Date()): DayKey {
  return weekdayMap[jakartaParts(now).weekday] ?? "monday";
}

export function getOpenStatus(
  hours: Record<DayKey, DayHours>,
  now = new Date(),
): OpenStatus {
  const { weekday, minutes } = jakartaParts(now);
  const day = weekdayMap[weekday] ?? "monday";
  const value = hours[day];

  if (value.closed) {
    return { isOpen: false, day, label: "Tutup hari ini" };
  }

  const open = parseTime(value.open);
  const close = parseTime(value.close);

  if (minutes >= open && minutes < close) {
    return {
      isOpen: true,
      day,
      label: `Buka sekarang · tutup ${formatTime(value.close)} WIB`,
    };
  }

  if (minutes < open) {
    return {
      isOpen: false,
      day,
      label: `Tutup · buka ${formatTime(value.open)} WIB`,
    };
  }

  return { isOpen: false, day, label: "Tutup · buka besok" };
}
