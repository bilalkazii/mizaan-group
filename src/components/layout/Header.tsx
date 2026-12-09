"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { MegaMenu } from "@/components/layout/MegaMenu";
import { MobileNav } from "@/components/layout/MobileNav";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { mainNav } from "@/lib/site";
import { cn } from "@/lib/utils";

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  if (href === "/about") {
    return pathname.startsWith("/about") || pathname.startsWith("/leadership");
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setMegaOpen(false), 180);
  }, [clearCloseTimer]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  useEffect(() => {
    if (!megaOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaOpen(false);
        triggerRef.current?.focus();
      }
    };

    const onPointerDown = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMegaOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [megaOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled || megaOpen
            ? "border-b border-line/70 bg-ink/92 shadow-[0_20px_50px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-ink/90 via-ink/45 to-transparent",
        )}
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (target.closest("a")) {
            setMegaOpen(false);
          }
        }}
        ref={headerRef}
      >
        <div className="container-lux flex h-20 items-center justify-between gap-6">
          <Logo className="relative z-10" />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 xl:gap-9 lg:flex"
          >
            {mainNav.map((item) => {
              const active = isActiveRoute(pathname, item.href);

              if (item.mega) {
                return (
                  <div
                    className="flex items-center"
                    key={item.href}
                    onMouseEnter={() => {
                      clearCloseTimer();
                      setMegaOpen(true);
                    }}
                    onMouseLeave={scheduleClose}
                  >
                    <button
                      aria-controls="mega-menu"
                      aria-expanded={megaOpen}
                      className="nav-link gap-1.5"
                      data-active={active || megaOpen}
                      onClick={() => {
                        clearCloseTimer();
                        setMegaOpen(true);
                      }}
                      ref={triggerRef}
                      type="button"
                    >
                      {item.label}
                      <Icon
                        className={cn(
                          "transition-transform duration-300",
                          megaOpen && "rotate-180",
                        )}
                        name="chevronDown"
                        size={13}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  className="nav-link"
                  data-active={active}
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Button href="/businesses" size="sm" withArrow>
              Group Portfolio
            </Button>
          </div>

          <button
            aria-controls="mobile-navigation"
            aria-expanded={mobileOpen}
            aria-label="Open menu"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/25 bg-ink/40 text-gold backdrop-blur transition-colors hover:border-gold/60 hover:text-gold-light lg:hidden"
            onClick={() => setMobileOpen(true)}
            type="button"
          >
            <Icon name="menu" size={20} />
          </button>
        </div>

        <MegaMenu
          onMouseEnter={clearCloseTimer}
          onMouseLeave={scheduleClose}
          onNavigate={() => setMegaOpen(false)}
          open={megaOpen}
        />
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

