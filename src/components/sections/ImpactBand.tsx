import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Statistics } from "@/components/ui/Statistics";
import { images } from "@/lib/images";
import { groupStats } from "@/lib/site";

export function ImpactBand() {
  return (
    <Section className="pb-4" tone="ink">
      <div className="container-lux">
        <Reveal>
          <div className="gold-frame relative overflow-hidden rounded-[2rem] border border-gold/20">
            <Image
              alt="Students supported through the group's education initiatives"
              className="object-cover"
              fill
              placeholder="blur"
              sizes="(min-width: 1400px) 1280px, 100vw"
              src={images.impact}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/40" />

            <div className="relative grid items-center gap-10 px-6 py-14 sm:px-10 md:px-14 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="max-w-xl">
                <p className="eyebrow">Our Impact</p>
                <h2 className="mt-5 text-balance font-serif text-[clamp(2.1rem,4.6vw,3.6rem)] leading-[1.03] text-ivory">
                  Business as a force for{" "}
                  <span className="gold-text italic">good</span>.
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-muted md:text-base">
                  We measure success by more than the balance sheet. Through
                  education, local employment and responsible development, the
                  group invests in the people and places that make its work
                  possible.
                </p>
                <Button className="mt-8" href="/impact" withArrow>
                  Read our impact
                </Button>
              </div>

              <div className="glass rounded-2xl p-6 md:p-7">
                <p className="text-[0.58rem] uppercase tracking-[0.24em] text-gold">
                  The group in numbers
                </p>
                <Statistics
                  className="mt-6 grid-cols-2 gap-7"
                  items={groupStats}
                  variant="plain"
                />
                <div className="hairline mt-7" />
                <p className="mt-5 text-xs leading-relaxed text-muted">
                  A growing ecosystem built on trust, excellence and long-term
                  value.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
