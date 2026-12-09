"use client";

import { useEffect, useState } from "react";

import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <button
      aria-label="Back to top"
      className={cn(
        "glass fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full text-gold transition-all duration-500 hover:border-gold/50 hover:text-gold-light sm:bottom-7 sm:right-7",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
      )}
      onClick={handleClick}
      tabIndex={visible ? 0 : -1}
      type="button"
    >
      <Icon name="arrowUp" size={18} />
    </button>
  );
}
