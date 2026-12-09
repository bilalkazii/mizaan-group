"use client";

import { useState } from "react";

import { Icon } from "@/components/ui/icons";
import type { Testimonial } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Testimonials({
  items,
  className,
}: {
  items: Testimonial[];
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const item = items[index];

  const move = (direction: number) => {
    setIndex((current) => (current + direction + items.length) % items.length);
  };

  return (
    <div className={cn("relative", className)}>
      <div className="glass relative overflow-hidden rounded-3xl p-7 sm:p-10 md:p-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold/[0.07] blur-3xl"
        />
        <Icon className="text-gold/60" name="quote" size={34} />

        <div aria-live="polite" className="relative mt-6">
          <blockquote
            className="font-serif text-[1.45rem] leading-[1.35] text-ivory sm:text-[1.75rem] md:text-[2rem]"
            key={index}
          >
            “{item.quote}”
          </blockquote>
          <div className="mt-8 flex items-center gap-3">
            <span className="h-px w-8 bg-gold/50" />
            <div>
              <p className="text-sm font-medium tracking-wide text-ivory">
                {item.name}
              </p>
              <p className="mt-0.5 text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                {item.role}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-9 flex items-center justify-between border-t border-line/70 pt-5">
          <div className="flex items-center gap-2">
            {items.map((entry, dotIndex) => (
              <button
                aria-label={`Show testimonial ${dotIndex + 1}`}
                aria-pressed={dotIndex === index}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  dotIndex === index
                    ? "w-7 bg-gold"
                    : "w-1.5 bg-ivory/25 hover:bg-ivory/50",
                )}
                key={entry.name}
                onClick={() => setIndex(dotIndex)}
                type="button"
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              aria-label="Previous testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-gold/50 hover:text-gold"
              onClick={() => move(-1)}
              type="button"
            >
              <Icon name="chevronLeft" size={16} />
            </button>
            <button
              aria-label="Next testimonial"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-gold/50 hover:text-gold"
              onClick={() => move(1)}
              type="button"
            >
              <Icon name="chevronRight" size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
