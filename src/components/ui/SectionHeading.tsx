import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
  id?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  className,
  titleClassName,
  id,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
        centered && "md:flex-col md:items-center",
        className,
      )}
    >
      <div className={cn("max-w-2xl", centered && "mx-auto text-center")}>
        {eyebrow ? (
          <p className={cn("eyebrow", centered && "eyebrow-center")}>
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={cn(
            "mt-4 text-balance font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.05] text-ivory",
            titleClassName,
          )}
          id={id}
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-muted md:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <div className={cn("shrink-0", centered && "mt-2")}>{action}</div>
      ) : null}
    </div>
  );
}
