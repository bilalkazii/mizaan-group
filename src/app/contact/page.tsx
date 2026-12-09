import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/ContactForm";
import { Button } from "@/components/ui/Button";
import { Icon, SocialIcon } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { siteConfig, socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mizaan Group. Contact our corporate office in Latur, Maharashtra for enquiries, partnerships, careers and media.",
  alternates: {
    canonical: "/contact",
  },
};

const contactCards = [
  {
    icon: "phone" as const,
    label: "Call us",
    value: siteConfig.phone,
    href: siteConfig.phoneHref,
    note: "Monday to Saturday, 9:00 to 18:00 IST",
  },
  {
    icon: "mail" as const,
    label: "Email us",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    note: "We aim to respond within one working day",
  },
  {
    icon: "mapPin" as const,
    label: "Visit us",
    value: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
    href: siteConfig.mapUrl,
    note: "Latur, Maharashtra, India",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Contact" }]}
        description="Whether you are planning a project, exploring a partnership or joining the group, our team would be glad to hear from you."
        eyebrow="Contact"
        image="contact"
        imageAlt="Mizaan Group corporate office"
        title={
          <>
            Let&apos;s start a{" "}
            <span className="gold-text italic">conversation</span>.
          </>
        }
      >
        <Button href={siteConfig.phoneHref} icon="phone" size="lg">
          Call the office
        </Button>
        <Button href={`mailto:${siteConfig.email}`} size="lg" variant="outline">
          Email us
        </Button>
      </PageHero>

      <Section aria-label="Contact form and details" tone="ink">
        <div className="container-lux grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div className="flex flex-col gap-4">
              {contactCards.map((card) => (
                <a
                  className="group card-lux flex items-start gap-4 p-5"
                  href={card.href}
                  key={card.label}
                  rel={
                    card.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.06] text-gold transition-colors group-hover:border-gold/45">
                    <Icon name={card.icon} size={19} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[0.6rem] uppercase tracking-[0.2em] text-gold">
                      {card.label}
                    </p>
                    <p className="mt-1.5 break-words text-sm leading-relaxed text-ivory">
                      {card.value}
                    </p>
                    <p className="mt-1 text-xs text-muted">{card.note}</p>
                  </div>
                  <Icon
                    className="ml-auto mt-1 shrink-0 text-muted/30 transition-all group-hover:translate-x-0.5 group-hover:text-gold"
                    name="arrowUpRight"
                    size={15}
                  />
                </a>
              ))}

              <div className="glass rounded-2xl p-5">
                <p className="text-[0.6rem] uppercase tracking-[0.2em] text-gold">
                  Follow the group
                </p>
                <div className="mt-3 flex items-center gap-2">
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
          </Reveal>

          <Reveal delay={100}>
            <div id="contact-form-title">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section aria-labelledby="contact-visit-title" className="pt-0" tone="ink">
        <div className="container-lux">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-card">
              <div className="bg-grid absolute inset-0 opacity-40" />
              <div className="bg-glow-gold absolute inset-0 opacity-60" />
              <div className="relative grid gap-8 p-7 md:grid-cols-2 md:items-center md:p-10">
                <div>
                  <p className="eyebrow">Visit the group office</p>
                  <h2
                    className="mt-4 font-serif text-3xl text-ivory md:text-4xl"
                    id="contact-visit-title"
                  >
                    At the heart of Latur.
                  </h2>
                  <address className="mt-4 not-italic text-sm leading-relaxed text-muted">
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                    <br />
                    {siteConfig.address.country}
                  </address>
                  <Button
                    className="mt-6"
                    href={siteConfig.mapUrl}
                    variant="outline"
                    withArrow
                  >
                    Open in Google Maps
                  </Button>
                </div>
                <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-xl border border-gold/20 bg-ink/60">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(217,182,111,0.18),transparent_55%)]" />
                  <div className="relative flex flex-col items-center text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/[0.08] text-gold">
                      <Icon name="mapPin" size={24} />
                    </span>
                    <p className="mt-4 font-serif text-xl text-ivory">
                      Latur, Maharashtra
                    </p>
                    <p className="mt-1 text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                      18.4088° N · 76.5604° E
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
