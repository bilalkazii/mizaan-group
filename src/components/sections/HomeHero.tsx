import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Statistics } from "@/components/ui/Statistics";
import { images } from "@/lib/images";
import { groupStats } from "@/lib/site";

export function HomeHero() {
  return (
    <section className="relative flex min-h-[94svh] flex-col overflow-hidden">
      <div className="absolute inset-0">
        <Image
          alt="Contemporary architecture framing the Mizaan Group vision"
          className="animate-hero-zoom object-cover object-center"
          fill
          placeholder="blur"
          priority
          sizes="100vw"
          src={images.hero}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
        <div className="bg-grid absolute inset-0 opacity-[0.18] mix-blend-overlay" />
      </div>

      <div className="container-lux relative flex flex-1 items-center pb-14 pt-32 sm:pt-36 lg:pb-20">
        <div className="w-full">
          <Reveal>
            <p className="eyebrow">Mizaan Group · Latur, India</p>
            <h1 className="mt-6 max-w-4xl text-balance font-serif text-[clamp(2.9rem,7.2vw,6.1rem)] leading-[0.96] text-ivory text-shadow-lux">
              A Diversified Group{" "}
              <span className="gold-text italic">Shaping</span> Latur &amp;
              Beyond
            </h1>
            <p className="mt-7 max-w-xl text-[0.95rem] leading-relaxed text-muted sm:text-base">
              From infrastructure and engineering to education, technology,
              retail and real estate — we build businesses that create lasting
              value for our customers, people and communities.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/businesses" size="lg" withArrow>
                Explore our businesses
              </Button>
              <Button href="/about" size="lg" variant="outline">
                Group overview
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[0.62rem] uppercase tracking-[0.2em] text-muted/85">
              <span className="flex items-center gap-2">
                <Icon className="text-gold" name="award" size={14} />
                Established 2010
              </span>
              <span className="flex items-center gap-2">
                <Icon className="text-gold" name="building2" size={14} />
                Eight businesses
              </span>
              <span className="flex items-center gap-2">
                <Icon className="text-gold" name="globe" size={14} />
                Rooted in Maharashtra
              </span>
            </div>
          </Reveal>
        </div>

        <div className="glass animate-soft-float absolute right-8 top-1/2 hidden w-64 -translate-y-1/2 rounded-2xl p-6 xl:block">
          <p className="font-serif text-5xl leading-none text-gold-light">8</p>
          <p className="mt-2 text-[0.6rem] uppercase tracking-[0.22em] text-ivory/85">
            Businesses. One vision.
          </p>
          <div className="hairline my-4" />
          <p className="text-xs leading-relaxed text-muted">
            A growing ecosystem built on trust, excellence and long-term
            value.
          </p>
        </div>
      </div>

      <div className="container-lux relative pb-8">
        <Reveal delay={120}>
          <Statistics items={groupStats} />
        </Reveal>
      </div>
    </section>
  );
}
