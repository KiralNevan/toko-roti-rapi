"use client";

import { useEffect, useState } from "react";

import { getOpenStatus } from "@/lib/open-status";
import type { DayHours, DayKey } from "@/lib/settings";

export function OpeningStatus({
  hours,
  onDark = false,
}: {
  hours: Record<DayKey, DayHours>;
  onDark?: boolean;
}) {
  const [status, setStatus] = useState(() => getOpenStatus(hours));

  useEffect(() => {
    function update() {
      setStatus(getOpenStatus(hours));
    }
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [hours]);

  const color = onDark
    ? status.isOpen
      ? "text-linen"
      : "text-cream/70"
    : status.isOpen
      ? "text-success"
      : "text-danger";

  const dot = onDark
    ? status.isOpen
      ? "bg-gold"
      : "bg-cream/60"
    : status.isOpen
      ? "bg-success"
      : "bg-danger";

  return (
    <span
      className={`${color} inline-flex items-center gap-2 font-sans text-[10px] font-medium tracking-[0.14em] uppercase`}
    >
      <span className={`${dot} size-1.5`} aria-hidden="true" />
      {status.label}
    </span>
  );
}
