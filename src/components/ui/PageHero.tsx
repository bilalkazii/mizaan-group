import Image from "next/image";
import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";

import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { images } from "@/lib/images";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs: Crumb[];
  image?: StaticImageData | keyof typeof images | null;
  children?: ReactNode;
  className?: string;
  imageAlt?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image = null,
  children,
  className,
  imageAlt = "",
}: PageHeroProps) {
  const imageSource =
    typeof image === "string" ? images[image] : image;

  return (
    <section
      className={cn(
        "relative isolate overflow-hidden border-b border-line/60",
        className,
      )}
    >
      {imageSource ? (
        <>
          <Image
            alt={imageAlt}
            className="object-cover"
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            src={imageSource}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/60" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 bg-ink" />
          <div className="bg-grid absolute inset-0 opacity-40" />
          <div className="bg-glow-gold absolute inset-0" />
        </>
      )}

      <div className="container-lux relative pb-16 pt-28 sm:pt-32 md:pb-24 md:pt-40">
        <Breadcrumbs items={breadcrumbs} />

        <div className="mt-10 max-w-4xl md:mt-14">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 text-balance font-serif text-[clamp(2.6rem,6.4vw,5.4rem)] leading-[0.98] text-ivory text-shadow-lux">
            {title}
          </h1>
          {description ? (
            <p className="mt-6 max-w-2xl text-[0.95rem] leading-relaxed text-muted md:text-lg">
              {description}
            </p>
          ) : null}
          {children ? (
            <div className="mt-9 flex flex-wrap items-center gap-3">
              {children}
            </div>
          ) : null}
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute bottom-8 right-8 hidden h-24 w-24 border-b border-r border-gold/20 md:block"
      />
    </section>
  );
}
