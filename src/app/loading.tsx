import { LogoMark } from "@/components/ui/Logo";

export default function Loading() {
  return (
    <div
      aria-live="polite"
      className="relative flex min-h-[82svh] flex-col items-center justify-center overflow-hidden bg-ink px-6 pb-20 pt-32"
      role="status"
    >
      <div className="bg-grid absolute inset-0 opacity-30" />
      <div className="bg-glow-gold absolute inset-0" />

      <div className="relative flex flex-col items-center">
        <div className="animate-soft-float text-gold">
          <LogoMark className="h-14 w-12" />
        </div>
        <p className="eyebrow mt-8">Mizaan Group</p>
        <div className="mt-6 h-px w-44 overflow-hidden bg-line">
          <div className="animate-shimmer h-full w-full bg-gold" />
        </div>
        <p className="mt-4 text-[0.66rem] uppercase tracking-[0.24em] text-muted">
          Preparing your experience
        </p>
        <span className="sr-only">Loading page</span>
      </div>
    </div>
  );
}
