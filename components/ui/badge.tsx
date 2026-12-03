import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-none border px-2 py-1 font-sans text-[9px] font-medium tracking-[0.14em] uppercase",
  {
    variants: {
      variant: {
        default: "border-border bg-surface text-cocoa",
        ready: "border-green/30 bg-cream text-green",
        po: "border-gold/40 bg-cream text-gold-deep",
        soldout: "border-danger/30 bg-cream text-danger",
        seasonal: "border-red/30 bg-red text-cream",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
