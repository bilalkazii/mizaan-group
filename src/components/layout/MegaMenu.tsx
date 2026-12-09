"use client";

import Image from "next/image";
import Link from "next/link";

import { Icon } from "@/components/ui/icons";
import { businesses } from "@/lib/businesses";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";

type MegaMenuProps = {
  open: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onNavigate: () => void;
};

const footerStats = [
  { value: "8", label: "Businesses" },
  { value: "15+", label: "Years" },
  { value: "500+", label: "Professionals" },
];

export function MegaMenu({
  open,
  onMouseEnter,
  onMouseLeave,
  onNavigate,
}: MegaMenuProps) {
  return (
    <>
      <div
        aria-hidden
        className={cn(
          "fixed inset-0 top-20 z-30 hidden bg-ink/55 backdrop-blur-[2px] transition-opacity duration-300 lg:block",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
        onClick={onNavigate}
      />
      <div
        aria-hidden={!open}
        className={cn(
          "fixed inset-x-0 top-20 z-40 hidden origin-top border-y border-gold/15 bg-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] transition-all duration-300 lg:block",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-2 opacity-0",
        )}
        id="mega-menu"
        inert={!open}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
      <div className="container-lux py-8">
        <div className="grid gap-8 xl:grid-cols-[1.55fr_1fr]">
          <div>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">The Group Portfolio</p>
                <h2 className="mt-3 font-serif text-2xl text-ivory xl:text-[1.75rem]">
                  Eight businesses. One standard of excellence.
                </h2>
              </div>
              <Link
                className="group inline-flex shrink-0 items-center gap-2 text-[0.66rem] uppercase tracking-[0.18em] text-gold transition-colors hover:text-gold-light"
                href="/businesses"
                onClick={onNavigate}
              >
                View all
                <Icon
                  className="transition-transform group-hover:translate-x-1"
                  name="arrowRight"
                  size={15}
                />
              </Link>
            </div>

            <ul className="mt-6 grid gap-1.5 md:grid-cols-2">
              {businesses.map((business) => (
                <li key={business.slug}>
                  <Link
                    className="group flex items-center gap-3.5 rounded-xl border border-transparent px-3 py-3 transition-all duration-300 hover:border-gold/20 hover:bg-gold/[0.045]"
                    href={`/businesses/${business.slug}`}
                    onClick={onNavigate}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold/20 bg-gold/[0.06] text-gold transition-colors group-hover:border-gold/40">
                      <Icon name={business.icon} size={18} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.82rem] font-medium tracking-wide text-ivory">
                        {business.name}
                      </span>
                      <span className="mt-0.5 block truncate text-[0.62rem] uppercase tracking-[0.14em] text-muted">
                        {business.sector}
                      </span>
                    </span>
                    <Icon
                      className="shrink-0 text-muted/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-gold"
                      name="chevronRight"
                      size={15}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden min-h-[330px] overflow-hidden rounded-2xl border border-gold/25 xl:block">
            <Image
              alt="Latur city at dusk"
              className="object-cover"
              fill
              placeholder="blur"
              sizes="420px"
              src={images.overview}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/78 to-ink/20" />
            <div className="absolute inset-0 bg-gradient-to-br from-gold/[0.08] to-transparent" />
            <div className="relative flex h-full flex-col justify-between p-6">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/30 bg-ink/70 px-3 py-1 text-[0.55rem] uppercase tracking-[0.22em] text-gold-light backdrop-blur">
                <span className="h-1 w-1 rounded-full bg-gold" />
                Since 2010
              </span>
              <div>
                <p className="font-serif text-xl leading-snug text-ivory">
                  A growing ecosystem built on trust, excellence and long-term
                  value.
                </p>
                <div className="mt-5 grid grid-cols-3 gap-2 border-t border-gold/15 pt-4">
                  {footerStats.map((stat) => (
                    <div key={stat.label}>
                      <p className="font-serif text-xl text-gold-light">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[0.52rem] uppercase tracking-[0.16em] text-muted">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
                <Link
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-[0.62rem] font-medium uppercase tracking-[0.14em] text-ink transition-colors hover:bg-gold-light"
                  href="/businesses"
                  onClick={onNavigate}
                >
                  Group portfolio
                  <Icon name="arrowUpRight" size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

