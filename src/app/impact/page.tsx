import type { Metadata } from "next";
import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASection";
import { Icon } from "@/components/ui/icons";
import { ImageGallery } from "@/components/ui/ImageGallery";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Statistics } from "@/components/ui/Statistics";
import { images } from "@/lib/images";
import { galleryItems, groupStats } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Impact",
  description:
    "Discover how Mizaan Group creates positive impact through education, local opportunity, community development and responsible business.",
  alternates: {
    canonical: "/impact",
  },
};

const pillars = [
  {
    icon: "graduationCap" as const,
    title: "Education",
    description:
      "Investing in schools, educators and learning environments that give young people a stronger start.",
  },
  {
    icon: "briefcase" as const,
    title: "Opportunity",
    description:
      "Creating meaningful employment and developing local talent across every business in the group.",
  },
  {
    icon: "heartHandshake" as const,
    title: "Community",
    description:
      "Supporting the institutions, causes and everyday needs of the region we call home.",
  },
  {
    icon: "leaf" as const,
    title: "Environment",
    description:
      "Building responsibly — reducing waste, conserving resources and designing for longevity.",
  },
];

export default function ImpactPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Impact" }]}
        description="We believe business should leave a place better than it found it. Our impact work focuses on education, opportunity, community and responsible development."
        eyebrow="Our Impact"
        image="impact"
        imageAlt="Students supported through the group's education work"
        title={
          <>
            Creating positive impact,
            <br />
            <span className="gold-text italic">close to home.</span>
          </>
        }
      >
        <Button href="/contact" size="lg" withArrow>
          Partner with us
        </Button>
        <Button href="/about" size="lg" variant="outline">
          About the group
        </Button>
      </PageHero>

      <Section aria-labelledby="impact-numbers-title" tone="ink">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              align="center"
              description="The scale of the group creates the opportunity to make a meaningful difference."
              eyebrow="Impact in numbers"
              id="impact-numbers-title"
              title={
                <>
                  Measuring what{" "}
                  <span className="gold-text italic">matters</span>.
                </>
              }
            />
          </Reveal>
          <Reveal className="mt-10" delay={80}>
            <Statistics items={groupStats} variant="grid" />
          </Reveal>
        </div>
      </Section>

      <Section aria-labelledby="impact-pillars-title" tone="soft">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              description="Four pillars guide our community investment and operating choices."
              eyebrow="Our pillars"
              id="impact-pillars-title"
              title={
                <>
                  Impact that is{" "}
                  <span className="gold-text italic">built in</span>.
                </>
              }
            />
          </Reveal>
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, index) => (
              <Reveal delay={(index % 4) * 70} key={pillar.title}>
                <div className="card-lux h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.06] text-gold">
                    <Icon name={pillar.icon} size={20} />
                  </span>
                  <h3 className="mt-6 font-serif text-2xl text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section aria-labelledby="impact-education-title" tone="ink">
        <div className="container-lux grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading
              description="Education is the multiplier that turns opportunity into generational change. Mizaan English School is our most direct expression of that belief — 1,200 students, 60 educators and a curriculum built around curiosity, character and confidence."
              eyebrow="Education as a multiplier"
              id="impact-education-title"
              title={
                <>
                  A stronger start for the{" "}
                  <span className="gold-text italic">next generation</span>.
                </>
              }
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/businesses/mizaan-english-school" withArrow>
                Discover the school
              </Button>
              <Button href="/careers" variant="ghost" withArrow>
                Teach with us
              </Button>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-2xl border border-gold/20">
                <Image
                  alt="Mizaan English School campus"
                  className="object-cover"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  src={images.school}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/65 to-transparent" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-line">
                <Image
                  alt="Students learning together"
                  className="object-cover"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 22vw, 50vw"
                  src={images.education}
                />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-line">
                <Image
                  alt="Graduates celebrating"
                  className="object-cover"
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 22vw, 50vw"
                  src={images.news1}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section aria-labelledby="impact-gallery-title" tone="soft">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              description="The people and places behind our impact work."
              eyebrow="In the community"
              id="impact-gallery-title"
              title={
                <>
                  Moments that <span className="gold-text italic">matter</span>.
                </>
              }
            />
          </Reveal>
          <Reveal className="mt-11" delay={80}>
            <ImageGallery items={galleryItems} />
          </Reveal>
        </div>
      </Section>

      <CTASection
        description="If you share our belief in business as a force for good, we would like to hear from you."
        eyebrow="Create impact with us"
        primary={{ label: "Contact the group", href: "/contact" }}
        secondary={{ label: "Explore businesses", href: "/businesses" }}
        title={
          <>
            Build a better{" "}
            <span className="gold-text">tomorrow</span>, together.
          </>
        }
      />
    </>
  );
}
