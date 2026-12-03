"use client";

import { useEffect, useState } from "react";

import { getOpenStatus } from "@/lib/open-status";
import type { DayHours, DayKey } from "@/lib/settings";

export function OpeningStatus({ hours }: { hours: Record<DayKey, DayHours> }) {
  const [status, setStatus] = useState(() => getOpenStatus(hours));

  useEffect(() => {
    function update() {
      setStatus(getOpenStatus(hours));
    }
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [hours]);

  return (
    <span
      className={
        status.isOpen
          ? "text-success inline-flex items-center gap-2 text-sm font-semibold"
          : "text-danger inline-flex items-center gap-2 text-sm font-semibold"
      }
    >
      <span
        className={
          status.isOpen
            ? "bg-success size-2 rounded-full"
            : "bg-danger size-2 rounded-full"
        }
        aria-hidden="true"
      />
      {status.label}
    </span>
  );
}
