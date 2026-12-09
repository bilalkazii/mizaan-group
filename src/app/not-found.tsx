import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { LogoMark } from "@/components/ui/Logo";

const quickLinks = [
  { label: "About the group", href: "/about" },
  { label: "Our businesses", href: "/businesses" },
  { label: "Impact", href: "/impact" },
  { label: "Contact", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh items-center overflow-hidden bg-ink pb-20 pt-32">
      <div className="bg-grid absolute inset-0 opacity-30" />
      <div className="bg-glow-gold absolute inset-0" />
      <span
        aria-hidden
        className="pointer-events-none absolute right-[-2%] top-1/2 -translate-y-1/2 select-none font-serif text-[42vw] leading-none text-white/[0.025] md:text-[30vw]"
      >
        404
      </span>

      <div className="container-lux relative">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4">
            <LogoMark className="h-10 w-9 text-gold" />
            <span className="text-[0.62rem] uppercase tracking-[0.28em] text-gold">
              Page not found
            </span>
          </div>

          <h1 className="mt-7 text-balance font-serif text-[clamp(2.8rem,7vw,5.2rem)] leading-[0.98] text-ivory">
            This page has moved{" "}
            <span className="gold-text italic">beyond the map</span>.
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted md:text-base">
            The page you are looking for may have been moved, renamed or never
            existed. Let us help you find your way back to the group.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/" size="lg" withArrow>
              Return home
            </Button>
            <Button href="/businesses" size="lg" variant="outline">
              Explore businesses
            </Button>
          </div>

          <div className="mt-12 border-t border-line/70 pt-6">
            <p className="text-[0.6rem] uppercase tracking-[0.24em] text-muted">
              Popular destinations
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    className="group inline-flex items-center gap-1.5 text-sm text-ivory/80 transition-colors hover:text-gold"
                    href={link.href}
                  >
                    {link.label}
                    <Icon
                      className="transition-transform group-hover:translate-x-0.5"
                      name="arrowUpRight"
                      size={13}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
