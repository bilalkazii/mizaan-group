import Image from "next/image";
import Link from "next/link";

import { Icon } from "@/components/ui/icons";
import type { Business } from "@/lib/businesses";
import { cn } from "@/lib/utils";

type BusinessCardProps = {
  business: Business;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function BusinessCard({
  business,
  className,
  priority = false,
  sizes = "(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw",
}: BusinessCardProps) {
  return (
    <article className={cn("group card-lux gold-frame h-full", className)}>
      <Link
        aria-label={`Explore ${business.name}`}
        className="flex h-full flex-col"
        href={`/businesses/${business.slug}`}
      >
        <div className="img-zoom relative aspect-[4/3] w-full overflow-hidden">
          <Image
            alt={`${business.name} — ${business.sector}`}
            className="object-cover"
            fill
            priority={priority}
            sizes={sizes}
            src={business.image}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/25 to-transparent opacity-95" />
          <div className="absolute inset-0 bg-gradient-to-br from-ink/10 via-transparent to-gold/[0.06]" />
          <span className="glass absolute left-3.5 top-3.5 max-w-[92%] truncate rounded-full px-3 py-1 text-[0.52rem] uppercase tracking-[0.12em] text-ivory/90">
            {business.sector}
          </span>
          <span className="absolute bottom-3.5 right-3.5 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full border border-gold/40 bg-ink/60 text-gold opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <Icon name="arrowUpRight" size={16} />
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-serif text-[1.3rem] leading-tight text-ivory">
            {business.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-[0.82rem] leading-relaxed text-muted">
            {business.description}
          </p>
          <div className="mt-5 flex items-center justify-between border-t border-line/70 pt-4">
            <span className="text-[0.6rem] uppercase tracking-[0.2em] text-gold">
              Explore business
            </span>
            <Icon
              className="text-gold/80 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gold"
              name="arrowRight"
              size={16}
            />
          </div>
        </div>
      </Link>
    </article>
  );
}
