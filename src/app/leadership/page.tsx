import type { Metadata } from "next";
import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASection";
import { Icon } from "@/components/ui/icons";
import { LeaderCard } from "@/components/ui/LeaderCard";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";
import { leadership } from "@/lib/site";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Meet the leadership of Mizaan Group — the people guiding the group's strategy, operations and long-term growth.",
  alternates: {
    canonical: "/leadership",
  },
};

const principles = [
  {
    icon: "compass" as const,
    title: "Direction over noise",
    description:
      "We set a clear, long-term direction and give our operating teams the autonomy to execute.",
  },
  {
    icon: "scale" as const,
    title: "Governance with trust",
    description:
      "Transparent decision-making, disciplined capital allocation and accountability at every level.",
  },
  {
    icon: "users" as const,
    title: "Succession by design",
    description:
      "We develop leaders from within so every business is stronger than the person leading it today.",
  },
];

export default function LeadershipPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Leadership" }]}
        description="A team of operators, engineers, educators and entrepreneurs guiding eight businesses with one shared standard."
        eyebrow="Leadership"
        image="about"
        imageAlt="Mizaan Group leadership"
        title={
          <>
            Stewards of a{" "}
            <span className="gold-text italic">long-term vision</span>.
          </>
        }
      >
        <Button href="/contact" size="lg" withArrow>
          Contact the leadership
        </Button>
        <Button href="/about" size="lg" variant="outline">
          About the group
        </Button>
      </PageHero>

      <Section aria-labelledby="leadership-team-title" tone="ink">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              description="The group is led by people who have built businesses, delivered complex projects and earned the trust of the communities we serve."
              eyebrow="The team"
              id="leadership-team-title"
              title={
                <>
                  Experienced hands.{" "}
                  <span className="gold-text italic">Shared values.</span>
                </>
              }
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {leadership.map((leader, index) => (
              <Reveal
                className="h-full"
                delay={(index % 4) * 70}
                key={leader.name}
              >
                <LeaderCard leader={leader} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section aria-labelledby="leadership-philosophy-title" tone="soft">
        <div className="container-lux grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="gold-frame relative aspect-[4/5] max-h-[580px] overflow-hidden rounded-[2rem] border border-gold/20">
              <Image
                alt="The Chairman of Mizaan Group"
                className="object-cover object-top"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 45vw, 100vw"
                src={images.leader1}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
              <div className="glass absolute inset-x-5 bottom-5 rounded-xl p-5">
                <p className="font-serif text-xl text-ivory">
                  Dr. A. K. Patel
                </p>
                <p className="mt-1 text-[0.6rem] uppercase tracking-[0.2em] text-gold">
                  Chairman
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <SectionHeading
              eyebrow="Leadership philosophy"
              id="leadership-philosophy-title"
              title={
                <>
                  Build institutions,{" "}
                  <span className="gold-text italic">not just businesses</span>.
                </>
              }
            />
            <blockquote className="mt-7 border-l border-gold/40 pl-6">
              <p className="font-serif text-xl leading-relaxed text-ivory/90 md:text-2xl">
                “Our responsibility is not simply to grow the group. It is to
                leave behind institutions that are stronger, more trusted and
                more useful to the region than when we found them.”
              </p>
              <footer className="mt-4 text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                Dr. A. K. Patel · Chairman
              </footer>
            </blockquote>

            <div className="mt-9 grid gap-3">
              {principles.map((principle) => (
                <div
                  className="flex gap-4 rounded-xl border border-line/80 bg-card/50 p-4"
                  key={principle.title}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-gold/[0.06] text-gold">
                    <Icon name={principle.icon} size={17} />
                  </span>
                  <div>
                    <h3 className="text-sm font-medium tracking-wide text-ivory">
                      {principle.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {principle.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <CTASection
        description="For leadership enquiries, partnerships and media requests, please contact the group office."
        eyebrow="In conversation"
        title={
          <>
            Connect with the{" "}
            <span className="gold-text">Mizaan</span> leadership.
          </>
        }
      />
    </>
  );
}
