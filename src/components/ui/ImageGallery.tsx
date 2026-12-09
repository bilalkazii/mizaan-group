"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

import { Icon } from "@/components/ui/icons";
import type { GalleryItem } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ImageGallery({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setActive(null);
    lastFocused.current?.focus();
  }, []);

  const step = useCallback(
    (direction: number) => {
      setActive((current) => {
        if (current === null) {
          return current;
        }
        return (current + direction + items.length) % items.length;
      });
    },
    [items.length],
  );

  const open = (index: number, trigger: HTMLElement) => {
    lastFocused.current = trigger;
    setActive(index);
  };

  useEffect(() => {
    if (active === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      } else if (event.key === "ArrowRight") {
        step(1);
      } else if (event.key === "ArrowLeft") {
        step(-1);
      } else if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])',
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (!focusable.length) {
          return;
        }

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [active, close, step]);

  const current = active === null ? null : items[active];

  return (
    <>
      <div className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] md:grid-cols-4 md:gap-4">
        {items.map((item, index) => (
          <button
            aria-label={`View image: ${item.caption}`}
            className={cn(
              "group relative overflow-hidden rounded-xl border border-line/80 focus-visible:border-gold",
              index === 0 && "col-span-2 row-span-2",
              items.length === 3 && index > 0 && "col-span-2",
              index === items.length - 1 &&
                items.length > 4 &&
                "col-span-2 md:col-span-4",
            )}
            key={`${item.caption}-${index}`}
            onClick={(event) => open(index, event.currentTarget)}
            type="button"
          >
            <Image
              alt={item.alt}
              className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              fill
              placeholder="blur"
              sizes={
                index === 0 || index === items.length - 1
                  ? "(min-width: 768px) 50vw, 100vw"
                  : "(min-width: 768px) 25vw, 50vw"
              }
              src={item.src}
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-3 text-left sm:p-4">
              <span className="text-[0.62rem] uppercase tracking-[0.16em] text-ivory/85">
                {item.caption}
              </span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ink/50 text-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Icon name="sparkles" size={13} />
              </span>
            </span>
          </button>
        ))}
      </div>

      {current ? (
        <div
          aria-label="Image gallery viewer"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex flex-col bg-ink/95 p-4 backdrop-blur-xl sm:p-6 md:p-8"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              close();
            }
          }}
          ref={dialogRef}
          role="dialog"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="text-[0.66rem] uppercase tracking-[0.24em] text-muted">
              {String((active ?? 0) + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <button
              aria-label="Close gallery"
              className="glass flex h-10 w-10 items-center justify-center rounded-full text-gold transition-colors hover:text-gold-light"
              onClick={close}
              ref={closeRef}
              type="button"
            >
              <Icon name="x" size={18} />
            </button>
          </div>

          <div className="relative mt-4 min-h-0 flex-1">
            <Image
              alt={current.alt}
              className="object-contain"
              fill
              placeholder="blur"
              sizes="100vw"
              src={current.src}
            />
          </div>

          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="max-w-[60%] font-serif text-lg text-ivory sm:text-xl">
              {current.caption}
            </p>
            <div className="flex items-center gap-2">
              <button
                aria-label="Previous image"
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-gold transition-colors hover:text-gold-light"
                onClick={() => step(-1)}
                type="button"
              >
                <Icon name="chevronLeft" size={18} />
              </button>
              <button
                aria-label="Next image"
                className="glass flex h-10 w-10 items-center justify-center rounded-full text-gold transition-colors hover:text-gold-light"
                onClick={() => step(1)}
                type="button"
              >
                <Icon name="chevronRight" size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
