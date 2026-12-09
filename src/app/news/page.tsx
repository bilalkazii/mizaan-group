import type { Metadata } from "next";
import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASection";
import { Icon } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { news } from "@/lib/site";

export const metadata: Metadata = {
  title: "News & Updates",
  description:
    "The latest news, announcements and milestones from across Mizaan Group's eight businesses.",
  alternates: {
    canonical: "/news",
  },
};

export default function NewsPage() {
  const [featured, ...rest] = news;

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "News & Updates" }]}
        description="Announcements, milestones and stories from across the Mizaan Group portfolio."
        eyebrow="Newsroom"
        image="news1"
        imageAlt="Students at Mizaan English School"
        title={
          <>
            News &amp;{" "}
            <span className="gold-text italic">updates</span>.
          </>
        }
      >
        <Button href="/contact" size="lg" withArrow>
          Media enquiries
        </Button>
      </PageHero>

      <Section aria-labelledby="news-featured-title" tone="ink">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              eyebrow="Featured story"
              id="news-featured-title"
              title={
                <>
                  The latest from the{" "}
                  <span className="gold-text italic">group</span>.
                </>
              }
            />
          </Reveal>

          <Reveal className="mt-10" delay={80}>
            <article className="gold-frame group relative overflow-hidden rounded-[2rem] border border-gold/20 bg-card">
              <div className="grid lg:grid-cols-2">
                <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[430px]">
                  <Image
                    alt={featured.title}
                    className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    fill
                    placeholder="blur"
                    priority
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    src={featured.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/70 to-transparent lg:bg-gradient-to-r" />
                </div>
                <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
                  <div className="flex flex-wrap items-center gap-3 text-[0.6rem] uppercase tracking-[0.18em]">
                    <span className="rounded-full border border-gold/30 bg-gold/[0.06] px-3 py-1 text-gold">
                      {featured.category}
                    </span>
                    <span className="text-muted">{featured.date}</span>
                  </div>
                  <h2 className="mt-5 text-balance font-serif text-[clamp(1.8rem,3.2vw,2.8rem)] leading-[1.08] text-ivory">
                    {featured.title}
                  </h2>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
                    {featured.excerpt}
                  </p>
                  <div className="mt-7 flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.18em] text-gold">
                    <span className="h-px w-6 bg-gold/50" />
                    <span>Mizaan Group Newsroom</span>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </Section>

      <Section aria-labelledby="news-grid-title" tone="soft">
        <div className="container-lux">
          <Reveal>
            <SectionHeading
              description="Stories from our businesses, people and communities."
              eyebrow="More updates"
              id="news-grid-title"
              title={
                <>
                  Across the <span className="gold-text italic">portfolio</span>.
                </>
              }
            />
          </Reveal>

          <div className="mt-11 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((item, index) => (
              <Reveal
                className="h-full"
                delay={(index % 3) * 70}
                key={item.title}
              >
                <article className="group card-lux h-full overflow-hidden">
                  <div className="img-zoom relative aspect-[16/10] overflow-hidden">
                    <Image
                      alt={item.title}
                      className="object-cover"
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      src={item.image}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                    <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-[0.55rem] uppercase tracking-[0.16em] text-ivory/90">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                      {item.date}
                    </p>
                    <h3 className="mt-2.5 font-serif text-[1.35rem] leading-snug text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {item.excerpt}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12" delay={100}>
            <div className="glass flex flex-col items-start justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.06] text-gold">
                  <Icon name="mail" size={20} />
                </span>
                <div>
                  <h2 className="font-serif text-xl text-ivory">
                    Media &amp; press enquiries
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    For interviews, statements or brand assets, contact the
                    group office.
                  </p>
                </div>
              </div>
              <Button href="/contact" variant="outline" withArrow>
                Contact us
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <CTASection
        description="Subscribe to hear about new developments, openings and milestones from across the group."
        eyebrow="Stay connected"
        primary={{ label: "Get in touch", href: "/contact" }}
        secondary={{ label: "Explore the group", href: "/businesses" }}
        title={
          <>
            Follow the <span className="gold-text">next chapter</span>.
          </>
        }
      />
    </>
  );
}
