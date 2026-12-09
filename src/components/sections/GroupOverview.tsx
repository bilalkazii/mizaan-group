import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";
import { values } from "@/lib/site";

export function GroupOverview() {
  return (
    <Section aria-labelledby="home-overview-title" tone="ink">
      <div className="container-lux grid items-center gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-20">
        <Reveal className="relative">
          <div className="gold-frame relative aspect-[4/5] max-h-[610px] overflow-hidden rounded-[2rem] border border-gold/20">
            <Image
              alt="The city of Latur at dusk"
              className="object-cover"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              src={images.overview}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
              <p className="eyebrow">Latur, Maharashtra</p>
              <p className="mt-3 max-w-xs font-serif text-2xl leading-snug text-ivory md:text-3xl">
                Rooted here. Building beyond.
              </p>
            </div>
          </div>

          <div className="glass animate-soft-float absolute -bottom-6 right-4 hidden w-52 rounded-2xl p-5 sm:block lg:-right-6">
            <p className="font-serif text-4xl leading-none text-gold-light">
              1,200<span className="text-2xl">+</span>
            </p>
            <p className="mt-2 text-[0.56rem] uppercase tracking-[0.2em] text-muted">
              Students learning across the group
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <SectionHeading
            description="Mizaan Group brings together businesses that share one operating standard and one long-term horizon. We invest in people, build capability and grow companies that make a measurable difference."
            eyebrow="Group Overview"
            id="home-overview-title"
            title={
              <>
                A unified group.
                <br />
                <span className="gold-text italic">
                  Eight specialist businesses.
                </span>
              </>
            }
          />

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">
            Our portfolio spans the sectors that shape everyday life — the
            infrastructure people travel on, the schools their children attend,
            the technology they rely on and the places they gather. Each
            business is led by specialists and supported by the shared strength
            of the group.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {values.map((value) => (
              <div
                className="rounded-xl border border-line/80 bg-card/60 p-4 transition-colors duration-300 hover:border-gold/30"
                key={value.title}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="text-gold" name={value.icon} size={16} />
                  <p className="text-[0.66rem] uppercase tracking-[0.18em] text-ivory">
                    {value.title}
                  </p>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="/about" withArrow>
              Our story
            </Button>
            <Button href="/leadership" variant="ghost" withArrow>
              Meet the leadership
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
