import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BusinessCard } from "@/components/ui/BusinessCard";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASection";
import { Icon } from "@/components/ui/icons";
import { ImageGallery } from "@/components/ui/ImageGallery";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { businesses, getBusiness } from "@/lib/businesses";
import { siteConfig } from "@/lib/site";

type BusinessPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return businesses.map((business) => ({ slug: business.slug }));
}

export async function generateMetadata({
  params,
}: BusinessPageProps): Promise<Metadata> {
  const { slug } = await params;
  const business = getBusiness(slug);

  if (!business) {
    return { title: "Business not found" };
  }

  const description = `${business.description} Part of Mizaan Group, Latur.`;

  return {
    title: business.name,
    description,
    keywords: [
      business.name,
      business.sector,
      "Mizaan Group",
      "Latur",
      "Maharashtra",
    ],
    alternates: {
      canonical: `/businesses/${business.slug}`,
    },
    openGraph: {
      title: `${business.name} | Mizaan Group`,
      description,
      url: `${siteConfig.url}/businesses/${business.slug}`,
      images: [
        {
          url: business.image.src,
          width: business.image.width,
          height: business.image.height,
          alt: business.name,
        },
      ],
    },
  };
}

export default async function BusinessPage({ params }: BusinessPageProps) {
  const { slug } = await params;
  const business = getBusiness(slug);

  if (!business) {
    notFound();
  }

  const related = businesses
    .filter((entry) => entry.slug !== business.slug)
    .slice(0, 3);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Businesses",
        item: `${siteConfig.url}/businesses`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: business.name,
        item: `${siteConfig.url}/businesses/${business.slug}`,
      },
    ],
  };

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Businesses", href: "/businesses" },
          { label: business.name },
        ]}
        description={business.description}
        eyebrow={business.sector}
        image={business.image}
        imageAlt={`${business.name} — ${business.sector}`}
        title={business.name}
      >
        <Button href="/contact" size="lg" withArrow>
          Enquire about this business
        </Button>
        <Button href="/businesses" size="lg" variant="outline">
          All businesses
        </Button>
      </PageHero>

      <Section aria-labelledby="business-overview-title" tone="ink">
        <div className="container-lux grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <Reveal>
            <SectionHeading
              description={business.intro}
              eyebrow="Overview"
              id="business-overview-title"
              title={
                <>
                  Specialist capability,{" "}
                  <span className="gold-text italic">group strength</span>.
                </>
              }
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
              <p>
                {business.name} operates as part of Mizaan Group, combining deep
                sector expertise with the governance, talent and long-term
                perspective of a diversified group. Our teams work closely with
                clients to understand what success looks like — then deliver it
                with discipline.
              </p>
              <p>
                Every engagement is built on clear communication, accountable
                delivery and a commitment to the relationships that outlast any
                single project.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {business.services.slice(0, 4).map((service) => (
                <span
                  className="rounded-full border border-gold/20 bg-gold/[0.04] px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.14em] text-gold/90"
                  key={service.title}
                >
                  {service.title}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="glass rounded-2xl p-6 md:p-8">
              <p className="text-[0.6rem] uppercase tracking-[0.24em] text-gold">
                At a glance
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                {[
                  {
                    icon: "calendar" as const,
                    label: "Established",
                    value: business.established,
                  },
                  {
                    icon: "mapPin" as const,
                    label: "Headquarters",
                    value: business.location,
                  },
                  {
                    icon: "layers" as const,
                    label: "Sector",
                    value: business.sector,
                  },
                  {
                    icon: "building2" as const,
                    label: "Group",
                    value: "Mizaan Group · 8 businesses",
                  },
                ].map((row) => (
                  <div
                    className="flex items-start justify-between gap-5 border-b border-line/60 pb-4 last:border-0 last:pb-0"
                    key={row.label}
                  >
                    <dt className="flex items-center gap-2.5 text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                      <Icon className="text-gold" name={row.icon} size={15} />
                      {row.label}
                    </dt>
                    <dd className="text-right text-[0.82rem] text-ivory">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {business.stats.map((stat) => (
                  <div
                    className="rounded-xl border border-line/80 bg-ink/40 p-4"
                    key={stat.label}
                  >
                    <p className="font-serif text-2xl text-gold-light">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[0.56rem] uppercase leading-tight tracking-[0.14em] text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section aria-labelledby="business-services-title" tone="soft">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              description={`What ${business.name} delivers for its clients.`}
              eyebrow="Capabilities"
              id="business-services-title"
              title={
                <>
                  Services &amp; <span className="gold-text italic">expertise</span>
                  .
                </>
              }
            />
          </Reveal>

          <div className="mt-11 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {business.services.map((service, index) => (
              <Reveal delay={(index % 3) * 60} key={service.title}>
                <div className="group h-full rounded-2xl border border-line bg-card/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/30 hover:bg-card">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl text-gold/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon
                      className="text-muted/25 transition-colors group-hover:text-gold"
                      name="arrowUpRight"
                      size={16}
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-xl text-ivory">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section aria-labelledby="business-gallery-title" tone="ink">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              description="A glimpse of the work and places behind the business."
              eyebrow="In focus"
              id="business-gallery-title"
              title={
                <>
                  The work, <span className="gold-text italic">up close</span>.
                </>
              }
            />
          </Reveal>
          <Reveal className="mt-11" delay={80}>
            <ImageGallery
              items={business.gallery.map((item) => ({
                ...item,
                caption: item.alt,
              }))}
            />
          </Reveal>
        </div>
      </Section>

      <Section aria-labelledby="related-businesses-title" tone="soft">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              action={
                <Button href="/businesses" variant="outline" withArrow>
                  View all
                </Button>
              }
              description="Explore other companies within the Mizaan Group portfolio."
              eyebrow="Keep exploring"
              id="related-businesses-title"
              title={
                <>
                  More from the <span className="gold-text italic">group</span>.
                </>
              }
            />
          </Reveal>
          <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((entry, index) => (
              <Reveal
                className="h-full"
                delay={index * 70}
                key={entry.slug}
              >
                <BusinessCard business={entry} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CTASection
        description={`Speak with the ${business.name} team about a project, partnership or opportunity.`}
        eyebrow="Let's talk"
        primary={{ label: "Start a conversation", href: "/contact" }}
        secondary={{ label: "Back to portfolio", href: "/businesses" }}
        title={
          <>
            Build something lasting with{" "}
            <span className="gold-text">Mizaan</span>.
          </>
        }
      />

      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        type="application/ld+json"
      />
    </>
  );
}
