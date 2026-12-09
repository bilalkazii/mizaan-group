import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { verticals } from "@/lib/site";

export function VerticalsGrid() {
  return (
    <Section aria-labelledby="home-verticals-title" tone="soft">
      <div className="container-lux">
        <Reveal>
          <SectionHeading
            action={
              <Button href="/businesses" variant="outline" withArrow>
                Full portfolio
              </Button>
            }
            description="A deliberately diversified portfolio, giving the group resilience today and relevance tomorrow."
            eyebrow="Business Verticals"
            id="home-verticals-title"
            title={
              <>
                Built across the sectors that{" "}
                <span className="gold-text italic">shape a region</span>.
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {verticals.map((vertical, index) => (
            <Reveal delay={(index % 4) * 60} key={vertical.title}>
              <Link
                className="group relative flex h-full flex-col rounded-2xl border border-line bg-card/65 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-gold/35 hover:bg-card"
                href={vertical.href}
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.06] text-gold transition-colors duration-300 group-hover:border-gold/50">
                    <Icon name={vertical.icon} size={20} />
                  </span>
                  <Icon
                    className="text-muted/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-gold"
                    name="arrowUpRight"
                    size={16}
                  />
                </div>
                <h3 className="mt-6 font-serif text-xl leading-snug text-ivory">
                  {vertical.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {vertical.description}
                </p>
                <span className="mt-5 h-px w-full bg-gradient-to-r from-gold/30 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
