import Image from "next/image";

import type { Leader } from "@/lib/site";

export function LeaderCard({ leader }: { leader: Leader }) {
  return (
    <article className="group card-lux h-full overflow-hidden">
      <div className="img-zoom relative aspect-[4/5] overflow-hidden">
        <Image
          alt={`${leader.name}, ${leader.role}`}
          className="object-cover object-top grayscale-[35%] transition-all duration-700 group-hover:grayscale-0"
          fill
          placeholder="blur"
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          src={leader.image}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5">
          <p className="font-serif text-xl leading-tight text-ivory">
            {leader.name}
          </p>
          <p className="mt-1 text-[0.6rem] uppercase tracking-[0.18em] text-gold">
            {leader.role}
          </p>
        </div>
      </div>
      <div className="p-5">
        <p className="text-xs leading-relaxed text-muted">{leader.bio}</p>
      </div>
    </article>
  );
}
