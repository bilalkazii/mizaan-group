import { cn } from "@/lib/utils";

export function AnimatedDivider({
  className,
  centered = false,
}: {
  className?: string;
  centered?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn("flex w-full items-center gap-3", className)}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/35 to-gold/20" />
      <span
        className={cn(
          "h-1.5 w-1.5 rotate-45 border border-gold/60 bg-gold/20",
          centered && "h-2 w-2",
        )}
      />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold/35 to-gold/20" />
    </div>
  );
}
