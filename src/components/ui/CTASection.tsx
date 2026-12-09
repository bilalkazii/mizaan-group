import Image from "next/image";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";

type CTAction = {
  label: string;
  href: string;
};

type CTASectionProps = {
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  primary?: CTAction;
  secondary?: CTAction;
  className?: string;
};

export function CTASection({
  eyebrow = "Start a conversation",
  title = (
    <>
      Let&apos;s build what&apos;s <span className="gold-text">next</span>.
    </>
  ),
  description =
    "Whether you are planning a project, exploring a partnership or joining the group, our team would be glad to hear from you.",
  primary = { label: "Contact the group", href: "/contact" },
  secondary = { label: "Explore our businesses", href: "/businesses" },
  className,
}: CTASectionProps) {
  return (
    <Section className={cn("pb-20 pt-4 md:pb-28 md:pt-6", className)} tone="ink">
      <div className="container-lux">
        <Reveal>
          <div className="gold-frame relative overflow-hidden rounded-[2rem] border border-gold/20">
            <Image
              alt=""
              aria-hidden
              className="object-cover"
              fill
              placeholder="blur"
              sizes="(min-width: 1400px) 1280px, 100vw"
              src={images.cta}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/45" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/30" />
            <div className="bg-glow-gold absolute inset-0" />

            <div className="relative px-6 py-14 sm:px-10 md:px-14 md:py-20 lg:px-20">
              <div className="max-w-2xl">
                <p className="eyebrow">{eyebrow}</p>
                <h2 className="mt-5 text-balance font-serif text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] text-ivory">
                  {title}
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted md:text-base">
                  {description}
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Button href={primary.href} size="lg" withArrow>
                    {primary.label}
                  </Button>
                  <Button href={secondary.href} size="lg" variant="outline">
                    {secondary.label}
                  </Button>
                </div>
              </div>

              <div className="pointer-events-none absolute right-10 top-10 hidden h-20 w-20 border-r border-t border-gold/25 lg:block" />
              <div className="pointer-events-none absolute bottom-10 right-10 hidden h-20 w-20 border-b border-r border-gold/25 lg:block" />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
