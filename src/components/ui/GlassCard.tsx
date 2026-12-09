import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function GlassCard({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "aside" | "li";
}) {
  return (
    <Tag className={cn("glass rounded-2xl", className)}>{children}</Tag>
  );
}
