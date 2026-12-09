import Link from "next/link";

import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export type Crumb = {
  label: string;
  href?: string;
};

export function Breadcrumbs({
  items,
  className,
}: {
  items: Crumb[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("w-full", className)}>
      <ol className="flex flex-wrap items-center gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-muted">
        <li>
          <Link
            className="transition-colors hover:text-gold"
            href="/"
          >
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li className="flex items-center gap-2" key={`${item.label}-${index}`}>
              <Icon
                className="text-gold/50"
                name="chevronRight"
                size={12}
              />
              {item.href && !isLast ? (
                <Link
                  className="transition-colors hover:text-gold"
                  href={item.href}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className="text-ivory/80">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
