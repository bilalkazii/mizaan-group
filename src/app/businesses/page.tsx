import type { Metadata } from "next";

import { BusinessCard } from "@/components/ui/BusinessCard";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASection";
import { Icon } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { businesses } from "@/lib/businesses";

export const metadata: Metadata = {
  title: "Our Businesses",
  description:
    "Explore the eight businesses of Mizaan Group across infrastructure, engineering, technology, education, retail, bridal fashion and commercial real estate.",
  alternates: {
    canonical: "/businesses",
  },
};

const principles = [
  {
    icon: "layers" as const,
    title: "Shared standards",
    description:
      "Every company operates to the same expectations for quality, safety, governance and customer care.",
  },
  {
    icon: "users" as const,
    title: "Specialist leadership",
    description:
      "Each business is led by people who know its sector deeply, supported by the group's shared services.",
  },
  {
    icon: "trendingUp" as const,
    title: "Long-term capital",
    description:
      "We invest with patience, backing businesses to build capability and compound value over decades.",
  },
];

export default function BusinessesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Businesses" }]}
        description="From the infrastructure people travel on to the schools their children attend, our companies serve the everyday life of a growing region — and each other."
        eyebrow="Group Portfolio"
        image="overview"
        imageAlt="Latur city skyline at dusk"
        title={
          <>
            Eight distinct businesses.
            <br />
            <span className="gold-text italic">One unified vision.</span>
          </>
        }
      >
        <Button href="/contact" size="lg" withArrow>
          Partner with the group
        </Button>
        <Button href="/about" size="lg" variant="outline">
          About Mizaan
        </Button>
      </PageHero>

      <Section aria-labelledby="businesses-grid-title" tone="ink">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              description="Explore the portfolio. Each business has its own story, leadership and capability — connected by one standard of excellence."
              eyebrow="The portfolio"
              id="businesses-grid-title"
              title={
                <>
                  Built to lead in <span className="gold-text italic">every</span>{" "}
                  field.
                </>
              }
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {businesses.map((business, index) => (
              <Reveal
                className="h-full"
                delay={(index % 4) * 60}
                key={business.slug}
              >
                <BusinessCard business={business} priority={index < 4} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="soft">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              description="Mizaan Group is more than a collection of companies. It is a shared platform that helps each business go further."
              eyebrow="The group advantage"
              title={
                <>
                  Stronger <span className="gold-text italic">together</span>.
                </>
              }
            />
          </Reveal>

          <div className="mt-11 grid gap-4 md:grid-cols-3">
            {principles.map((principle, index) => (
              <Reveal delay={index * 80} key={principle.title}>
                <div className="card-lux h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.06] text-gold">
                    <Icon name={principle.icon} size={21} />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl text-ivory">
                    {principle.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {principle.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CTASection
        description="Looking for a partner, supplier or employer within the group? Our team will connect you with the right business."
        eyebrow="One group, many doors"
        title={
          <>
            Find your place in the{" "}
            <span className="gold-text">Mizaan</span> ecosystem.
          </>
        }
      />
    </>
  );
}
