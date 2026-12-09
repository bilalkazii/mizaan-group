"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Icon, SocialIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { businesses } from "@/lib/businesses";
import { mainNav, siteConfig, socials } from "@/lib/site";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileNav({ open, onClose }: MobileNavProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  const [businessOpen, setBusinessOpen] = useState(true);

  useEffect(() => {
    if (!open) {
      return;
    }

    lastFocused.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) {
        return;
      }

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      lastFocused.current?.focus();
    };
  }, [open, onClose]);

  return (
    <div
      aria-hidden={!open}
      className={cn(
        "fixed inset-0 z-[90] lg:hidden",
        open ? "visible" : "invisible",
      )}
    >
      <div
        className={cn(
          "absolute inset-0 bg-ink/70 backdrop-blur-sm transition-opacity duration-500",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
      />
      <div
        aria-label="Mobile navigation"
        aria-modal="true"
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-gold/20 bg-ink-soft shadow-lux transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
        id="mobile-navigation"
        inert={!open}
        ref={panelRef}
        role="dialog"
      >
        <div className="flex items-center justify-between border-b border-line/70 px-6 py-5">
          <Logo compact href="/" />
          <button
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-gold/50 hover:text-gold"
            onClick={onClose}
            ref={closeRef}
            type="button"
          >
            <Icon name="x" size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pb-8 pt-6">
          <nav aria-label="Mobile primary" className="flex flex-col gap-1">
            {mainNav
              .filter((item) => item.label !== "Home")
              .map((item) => {
                if (item.mega) {
                  return (
                    <div key={item.href}>
                      <button
                        aria-controls="mobile-businesses"
                        aria-expanded={businessOpen}
                        className="flex w-full items-center justify-between border-b border-line/60 py-4 text-left font-serif text-2xl text-ivory"
                        onClick={() => setBusinessOpen((current) => !current)}
                        type="button"
                      >
                        Businesses
                        <Icon
                          className={cn(
                            "text-gold transition-transform duration-300",
                            businessOpen && "rotate-180",
                          )}
                          name="chevronDown"
                          size={18}
                        />
                      </button>
                      {businessOpen ? (
                        <ul
                          className="mb-3 mt-2 grid gap-1 border-b border-line/60 pb-4"
                          id="mobile-businesses"
                        >
                          <li>
                            <Link
                              className="flex items-center justify-between rounded-lg bg-gold/[0.06] px-3 py-2.5 text-[0.72rem] uppercase tracking-[0.14em] text-gold"
                              href="/businesses"
                              onClick={onClose}
                            >
                              All businesses
                              <Icon name="arrowRight" size={14} />
                            </Link>
                          </li>
                          {businesses.map((business) => (
                            <li key={business.slug}>
                              <Link
                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/[0.03]"
                                href={`/businesses/${business.slug}`}
                                onClick={onClose}
                              >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-gold/20 bg-gold/[0.05] text-gold">
                                  <Icon name={business.icon} size={15} />
                                </span>
                                <span className="min-w-0">
                                  <span className="block text-sm text-ivory">
                                    {business.name}
                                  </span>
                                  <span className="mt-0.5 block truncate text-[0.58rem] uppercase tracking-[0.12em] text-muted">
                                    {business.sector}
                                  </span>
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  );
                }

                return (
                  <Link
                    className="border-b border-line/60 py-4 font-serif text-2xl text-ivory transition-colors hover:text-gold"
                    href={item.href}
                    key={item.href}
                    onClick={onClose}
                  >
                    {item.label}
                  </Link>
                );
              })}
          </nav>

          <Link
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-light via-gold to-gold-deep px-5 py-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-ink"
            href="/businesses"
            onClick={onClose}
          >
            Group portfolio
            <Icon name="arrowUpRight" size={15} />
          </Link>

          <div className="mt-8 space-y-3 border-t border-line/60 pt-6 text-sm text-muted">
            <a
              className="flex items-center gap-3 transition-colors hover:text-gold"
              href={siteConfig.phoneHref}
            >
              <Icon className="text-gold" name="phone" size={16} />
              {siteConfig.phone}
            </a>
            <a
              className="flex items-center gap-3 transition-colors hover:text-gold"
              href={`mailto:${siteConfig.email}`}
            >
              <Icon className="text-gold" name="mail" size={16} />
              {siteConfig.email}
            </a>
            <p className="flex items-start gap-3">
              <Icon className="mt-0.5 shrink-0 text-gold" name="mapPin" size={16} />
              <span>
                {siteConfig.address.line1}
                <br />
                {siteConfig.address.line2}
              </span>
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2">
            {socials.map((social) => (
              <a
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-gold/50 hover:text-gold"
                href={social.href}
                key={social.label}
                rel="noopener noreferrer"
                target="_blank"
              >
                <SocialIcon name={social.icon} size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
