import type { Metadata } from "next";

import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASection";
import { Icon } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { jobs, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Build your career with Mizaan Group. Explore opportunities across infrastructure, engineering, education, technology, retail and commercial real estate.",
  alternates: {
    canonical: "/careers",
  },
};

const culture = [
  {
    icon: "target" as const,
    title: "Ownership",
    description:
      "We give people real responsibility early, with the support to grow into it.",
  },
  {
    icon: "award" as const,
    title: "Craft",
    description:
      "We care about doing things properly — and we celebrate the people who do.",
  },
  {
    icon: "trendingUp" as const,
    title: "Growth",
    description:
      "Learning is built into the work, with pathways across eight businesses.",
  },
  {
    icon: "heartHandshake" as const,
    title: "Belonging",
    description:
      "A culture where people are known, respected and given room to contribute.",
  },
];

const steps = [
  {
    title: "Apply",
    description:
      "Send your CV and a short note about the role that interests you.",
  },
  {
    title: "Conversation",
    description:
      "Meet the hiring team to explore the role, your experience and ambitions.",
  },
  {
    title: "Meet the business",
    description:
      "Spend time with the people you would work with and see the work up close.",
  },
  {
    title: "Offer & onboarding",
    description:
      "A clear offer and a structured start so you can contribute with confidence.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Careers" }]}
        description="Be part of a group that is building the infrastructure, institutions and businesses of a growing region."
        eyebrow="Careers"
        image="careers"
        imageAlt="Mizaan Group team collaborating"
        title={
          <>
            Do work that{" "}
            <span className="gold-text italic">builds something</span>.
          </>
        }
      >
        <Button href="#openings" size="lg" withArrow>
          View open roles
        </Button>
        <Button href="/about" size="lg" variant="outline">
          About the group
        </Button>
      </PageHero>

      <Section aria-labelledby="careers-culture-title" tone="ink">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              description="We are building a place where ambitious people can do the best work of their careers — across eight very different businesses."
              eyebrow="Life at Mizaan"
              id="careers-culture-title"
              title={
                <>
                  A culture built on{" "}
                  <span className="gold-text italic">standards</span>.
                </>
              }
            />
          </Reveal>
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {culture.map((item, index) => (
              <Reveal delay={(index % 4) * 70} key={item.title}>
                <div className="card-lux h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.06] text-gold">
                    <Icon name={item.icon} size={20} />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl text-ivory">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section aria-labelledby="careers-openings-title" id="openings" tone="soft">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              description="We are always looking for people who bring expertise, curiosity and a long-term mindset."
              eyebrow="Open roles"
              id="careers-openings-title"
              title={
                <>
                  Find your next{" "}
                  <span className="gold-text italic">chapter</span>.
                </>
              }
            />
          </Reveal>

          <div className="mt-11 overflow-hidden rounded-2xl border border-line bg-card/60">
            {jobs.map((job, index) => (
              <Reveal key={job.title}>
                <div
                  className={`flex flex-col gap-5 p-6 transition-colors duration-300 hover:bg-gold/[0.03] md:flex-row md:items-center md:justify-between md:p-7 ${
                    index === 0 ? "" : "border-t border-line/70"
                  }`}
                >
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-[0.58rem] uppercase tracking-[0.18em]">
                      <span className="text-gold">{job.department}</span>
                      <span className="h-2.5 w-px bg-line" />
                      <span className="text-muted">{job.type}</span>
                      <span className="h-2.5 w-px bg-line" />
                      <span className="text-muted">{job.location}</span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-xl text-ivory md:text-2xl">
                      {job.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {job.description}
                    </p>
                  </div>
                  <Button
                    className="shrink-0"
                    href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                      `Application — ${job.title}`,
                    )}`}
                    variant="outline"
                    withArrow
                  >
                    Apply
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-6" delay={80}>
            <div className="glass flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
              <p className="text-sm text-muted">
                Don&apos;t see the right role? Send your CV and tell us where
                you could add value.
              </p>
              <Button
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                  "Speculative application — Mizaan Group",
                )}`}
                icon="mail"
                variant="ghost"
                withArrow
              >
                Send your CV
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section aria-labelledby="careers-process-title" tone="ink">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              align="center"
              description="A clear, human process designed to help both of us make a good decision."
              eyebrow="How we hire"
              id="careers-process-title"
              title={
                <>
                  Four steps. No{" "}
                  <span className="gold-text italic">surprises</span>.
                </>
              }
            />
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal delay={index * 70} key={step.title}>
                <div className="relative h-full rounded-2xl border border-line bg-card/50 p-6">
                  <span className="font-serif text-3xl text-gold/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-serif text-xl text-ivory">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CTASection
        description="Have a question about a role, the process or life at Mizaan Group? Our people team would be glad to help."
        eyebrow="Join the group"
        primary={{ label: "Contact our team", href: "/contact" }}
        secondary={{ label: "Explore businesses", href: "/businesses" }}
        title={
          <>
            Build your future with{" "}
            <span className="gold-text">Mizaan</span>.
          </>
        }
      />
    </>
  );
}
