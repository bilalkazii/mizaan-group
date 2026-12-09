import { Icon } from "@/components/ui/icons";
import type { Stat } from "@/lib/site";
import { cn } from "@/lib/utils";

type StatisticsProps = {
  items: Stat[];
  variant?: "strip" | "grid" | "plain";
  className?: string;
};

export function Statistics({
  items,
  variant = "strip",
  className,
}: StatisticsProps) {
  if (variant === "strip") {
    return (
      <dl
        className={cn(
          "glass grid grid-cols-2 gap-px overflow-hidden rounded-2xl border-gold/20 bg-gold/10 lg:grid-cols-4",
          className,
        )}
      >
        {items.map((item) => (
          <div
            className="flex items-center gap-3.5 bg-ink/85 px-4 py-5 sm:gap-4 sm:px-6 sm:py-6"
            key={item.label}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/[0.07] text-gold sm:h-10 sm:w-10">
              <Icon name={item.icon} size={17} />
            </span>
            <div className="flex min-w-0 flex-col">
              <dd className="font-serif text-xl leading-none text-ivory sm:text-2xl">
                {item.value}
              </dd>
              <dt className="mt-1.5 text-[0.56rem] uppercase leading-tight tracking-[0.16em] text-muted sm:text-[0.6rem]">
                {item.label}
              </dt>
            </div>
          </div>
        ))}
      </dl>
    );
  }

  if (variant === "grid") {
    return (
      <dl
        className={cn(
          "grid grid-cols-2 gap-4 lg:grid-cols-4",
          className,
        )}
      >
        {items.map((item) => (
          <div
            className="card-lux flex flex-col gap-6 p-5 sm:p-6"
            key={item.label}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-gold/[0.06] text-gold">
              <Icon name={item.icon} size={18} />
            </span>
            <div>
              <dd className="font-serif text-3xl text-ivory sm:text-4xl">
                {item.value}
              </dd>
              <dt className="mt-2 text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                {item.label}
              </dt>
            </div>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className={cn("grid grid-cols-2 gap-8", className)}>
      {items.map((item) => (
        <div key={item.label}>
          <dd className="font-serif text-4xl text-gold-light sm:text-5xl">
            {item.value}
          </dd>
          <dt className="mt-2 text-[0.62rem] uppercase tracking-[0.2em] text-muted">
            {item.label}
          </dt>
        </div>
      ))}
    </dl>
  );
}
