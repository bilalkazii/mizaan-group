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
import { Statistics } from "@/components/ui/Statistics";
import { images } from "@/lib/images";
import {
  groupStats,
  leadership,
  milestones,
  values,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "About the Group",
  description:
    "Learn about Mizaan Group — a diversified business group rooted in Latur, Maharashtra, building enduring value across eight specialist businesses.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "About" }]}
        description="A diversified business group rooted in Latur, Maharashtra — building companies that create lasting value for customers, people and communities."
        eyebrow="About Mizaan Group"
        image="about"
        imageAlt="Mizaan Group corporate interior"
        title={
          <>
            A group built to create{" "}
            <span className="gold-text italic">enduring value</span>.
          </>
        }
      >
        <Button href="/leadership" size="lg" withArrow>
          Meet the leadership
        </Button>
        <Button href="/impact" size="lg" variant="outline">
          Our impact
        </Button>
      </PageHero>

      <Section aria-labelledby="about-overview-title" tone="ink">
        <div className="container-lux grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl border border-gold/20">
                <Image
                  alt="The group's commercial district in Latur"
                  className="object-cover"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  src={images.overview}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-line">
                <Image
                  alt="Mizaan English School students"
                  className="object-cover"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 22vw, 50vw"
                  src={images.school}
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-line">
                <Image
                  alt="Engineering work in the group"
                  className="object-cover"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 22vw, 50vw"
                  src={images.engineering}
                />
              </div>
            </div>
            <div className="glass absolute -bottom-5 left-5 right-5 flex items-center justify-between gap-4 rounded-xl px-5 py-4 sm:left-8 sm:right-8">
              <div>
                <p className="font-serif text-3xl text-gold-light">2010</p>
                <p className="mt-0.5 text-[0.55rem] uppercase tracking-[0.2em] text-muted">
                  Group established
                </p>
              </div>
              <div className="h-8 w-px bg-line" />
              <div>
                <p className="font-serif text-3xl text-gold-light">8</p>
                <p className="mt-0.5 text-[0.55rem] uppercase tracking-[0.2em] text-muted">
                  Businesses today
                </p>
              </div>
              <div className="h-8 w-px bg-line" />
              <div>
                <p className="font-serif text-3xl text-gold-light">1</p>
                <p className="mt-0.5 text-[0.55rem] uppercase tracking-[0.2em] text-muted">
                  Shared vision
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="order-1 lg:order-2" delay={100}>
            <SectionHeading
              description="What began as a family enterprise in Latur has grown into a diversified group with a presence across infrastructure, engineering, education, technology, retail and commercial real estate."
              eyebrow="Our story"
              id="about-overview-title"
              title={
                <>
                  Rooted in one city.
                  <br />
                  <span className="gold-text italic">
                    Building for generations.
                  </span>
                </>
              }
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
              <p>
                Mizaan Group was formed on a simple belief: that strong
                institutions can transform a region. We bring together
                businesses that share a commitment to quality, integrity and
                long-term thinking — and give each one the freedom to lead in
                its field.
              </p>
              <p>
                Today, more than 500 professionals and 1,200 students are part
                of the Mizaan ecosystem. Our companies serve customers across
                Maharashtra and beyond, while remaining accountable to the
                community we call home.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/businesses" withArrow>
                Explore the portfolio
              </Button>
              <Button href="/careers" variant="ghost" withArrow>
                Join the group
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section aria-labelledby="about-stats-title" tone="soft">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              align="center"
              eyebrow="The group today"
              id="about-stats-title"
              title={
                <>
                  Scale with a <span className="gold-text italic">purpose</span>.
                </>
              }
            />
          </Reveal>
          <Reveal className="mt-10" delay={80}>
            <Statistics items={groupStats} variant="grid" />
          </Reveal>
        </div>
      </Section>

      <Section aria-labelledby="about-values-title" tone="ink">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              description="Four values guide how we invest, operate and treat people."
              eyebrow="What guides us"
              id="about-values-title"
              title={
                <>
                  Our <span className="gold-text italic">values</span>.
                </>
              }
            />
          </Reveal>
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Reveal delay={(index % 4) * 70} key={value.title}>
                <div className="card-lux h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.06] text-gold">
                    <Icon name={value.icon} size={20} />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl text-ivory">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section aria-labelledby="about-milestones-title" tone="soft">
        <div className="container-lux grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              description="Two decades of patient, purposeful growth — from a single landmark to a diversified group."
              eyebrow="Our journey"
              id="about-milestones-title"
              title={
                <>
                  A story told in{" "}
                  <span className="gold-text italic">milestones</span>.
                </>
              }
            />
          </Reveal>
          <Reveal delay={100}>
            <ol className="relative border-l border-gold/20 pl-7">
              {milestones.map((milestone) => (
                <li className="relative pb-8 last:pb-0" key={milestone.year}>
                  <span className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full border border-gold bg-ink shadow-[0_0_0_4px_rgba(16,16,16,1)]" />
                  <p className="text-[0.62rem] uppercase tracking-[0.22em] text-gold">
                    {milestone.year}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl text-ivory">
                    {milestone.title}
                  </h3>
                  <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-muted">
                    {milestone.description}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      <Section aria-labelledby="about-leadership-title" tone="ink">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              action={
                <Button href="/leadership" variant="outline" withArrow>
                  Full leadership
                </Button>
              }
              description="Experienced operators, engineers, educators and entrepreneurs — united by a shared standard."
              eyebrow="Leadership"
              id="about-leadership-title"
              title={
                <>
                  The people behind the{" "}
                  <span className="gold-text italic">group</span>.
                </>
              }
            />
          </Reveal>
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      <CTASection
        description="Find out how the group can support your next project, investment or career move."
        eyebrow="Work with Mizaan"
        title={
          <>
            Let&apos;s create value{" "}
            <span className="gold-text">together</span>.
          </>
        }
      />
    </>
  );
}
