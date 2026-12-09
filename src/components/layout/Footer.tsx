import Link from "next/link";
import { cacheLife } from "next/cache";

import { Button } from "@/components/ui/Button";
import { Icon, SocialIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { businesses } from "@/lib/businesses";
import { siteConfig, socials } from "@/lib/site";

async function getCopyrightYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

const groupLinks = [
  { label: "About the group", href: "/about" },
  { label: "Leadership", href: "/leadership" },
  { label: "Our impact", href: "/impact" },
  { label: "News & updates", href: "/news" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export async function Footer() {
  const year = await getCopyrightYear();

  return (
    <footer className="relative overflow-hidden border-t border-line/70 bg-ink-soft">
      <div className="bg-glow-gold pointer-events-none absolute inset-x-0 top-0 h-60 opacity-60" />
      <div className="container-lux relative py-16 md:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.25fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              A diversified business group building opportunities across
              infrastructure, engineering, education, technology, retail and
              commercial real estate.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map((social) => (
                <a
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/50 hover:text-gold"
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

          <nav aria-label="Group">
            <h2 className="text-[0.62rem] uppercase tracking-[0.22em] text-gold">
              Group
            </h2>
            <ul className="mt-5 space-y-3">
              {groupLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    className="text-sm text-muted transition-colors hover:text-ivory"
                    href={link.href}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Businesses">
            <h2 className="text-[0.62rem] uppercase tracking-[0.22em] text-gold">
              Businesses
            </h2>
            <ul className="mt-5 space-y-3">
              {businesses.map((business) => (
                <li key={business.slug}>
                  <Link
                    className="text-sm text-muted transition-colors hover:text-ivory"
                    href={`/businesses/${business.slug}`}
                  >
                    {business.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="text-[0.62rem] uppercase tracking-[0.22em] text-gold">
              Corporate office
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-muted">
              <li>
                <a
                  className="flex items-start gap-3 transition-colors hover:text-ivory"
                  href={siteConfig.mapUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Icon
                    className="mt-0.5 shrink-0 text-gold"
                    name="mapPin"
                    size={16}
                  />
                  <span>
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                    <br />
                    {siteConfig.address.country}
                  </span>
                </a>
              </li>
              <li>
                <a
                  className="flex items-center gap-3 transition-colors hover:text-ivory"
                  href={siteConfig.phoneHref}
                >
                  <Icon className="shrink-0 text-gold" name="phone" size={16} />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  className="flex items-center gap-3 transition-colors hover:text-ivory"
                  href={`mailto:${siteConfig.email}`}
                >
                  <Icon className="shrink-0 text-gold" name="mail" size={16} />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <Button
              className="mt-6"
              href="/contact"
              size="sm"
              variant="outline"
              withArrow
            >
              Get in touch
            </Button>
          </div>
        </div>

        <div className="hairline mt-14" />

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-[0.68rem] tracking-wide text-muted/80 md:flex-row md:items-center">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link className="transition-colors hover:text-gold" href="/privacy">
              Privacy
            </Link>
            <Link className="transition-colors hover:text-gold" href="/terms">
              Terms
            </Link>
            <span className="hidden h-3 w-px bg-line md:block" />
            <span>Latur, Maharashtra · India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
