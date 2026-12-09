import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const tones = {
  ink: "bg-ink",
  soft: "bg-ink-soft",
  card: "bg-card",
  transparent: "",
} as const;

export function Section({
  children,
  className,
  tone = "ink",
  id,
  "aria-labelledby": labelledBy,
  "aria-label": label,
}: {
  children: ReactNode;
  className?: string;
  tone?: keyof typeof tones;
  id?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
}) {
  return (
    <section
      aria-label={label}
      aria-labelledby={labelledBy}
      className={cn(
        "relative scroll-mt-24 py-20 md:py-28 lg:py-32",
        tones[tone],
        className,
      )}
      id={id}
    >
      {children}
    </section>
  );
}
