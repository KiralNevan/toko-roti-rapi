import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
      <p className="text-gold-deep text-xs font-semibold tracking-[0.22em] uppercase">
        {eyebrow}
      </p>
      <h1 className="text-cocoa mt-3 max-w-3xl text-4xl leading-tight font-semibold md:text-5xl">
        {title}
      </h1>
      <p className="text-muted-foreground mt-4 max-w-2xl text-base leading-relaxed md:text-lg">
        {description}
      </p>
      {children ? <div className="mt-8">{children}</div> : null}
    </div>
  );
}
