import Link from "next/link";
import type { ReactNode } from "react";

import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "ghost" | "light" | "dark";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  withArrow?: boolean;
  icon?: React.ComponentProps<typeof Icon>["name"];
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  target?: string;
  rel?: string;
  "aria-label"?: string;
};

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-sans font-medium tracking-[0.06em] transition-all duration-300 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-gold-light via-gold to-gold-deep text-ink shadow-[0_10px_30px_-12px_rgba(217,182,111,0.6)] hover:-translate-y-0.5 hover:shadow-[0_18px_44px_-14px_rgba(217,182,111,0.7)] hover:brightness-105",
  outline:
    "border border-gold/35 bg-transparent text-ivory hover:-translate-y-0.5 hover:border-gold/70 hover:bg-gold/[0.06]",
  ghost:
    "border border-transparent text-muted hover:border-line hover:bg-white/[0.03] hover:text-ivory",
  light: "bg-ivory text-ink hover:-translate-y-0.5 hover:bg-white",
  dark: "border border-line bg-ink-soft text-ivory hover:-translate-y-0.5 hover:border-gold/40 hover:bg-card",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[0.68rem] uppercase",
  md: "px-6 py-3 text-[0.72rem] uppercase",
  lg: "px-7 py-3.5 text-[0.76rem] uppercase",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  withArrow = false,
  icon,
  type = "button",
  disabled,
  onClick,
  target,
  rel,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  const content = (
    <>
      {icon ? <Icon name={icon} size={16} /> : null}
      <span>{children}</span>
      {withArrow ? (
        <Icon
          className="transition-transform duration-300 group-hover/btn:translate-x-1"
          name="arrowRight"
          size={16}
        />
      ) : null}
    </>
  );

  if (href) {
    const isHash = href.startsWith("#");
    const isExternal = /^https?:\/\//.test(href);
    const isProtocolLink = /^(mailto:|tel:)/.test(href);

    if (isExternal) {
      return (
        <a
          className={classes}
          href={href}
          rel={rel ?? "noopener noreferrer"}
          target={target ?? "_blank"}
          {...rest}
        >
          {content}
        </a>
      );
    }

    if (isProtocolLink || isHash) {
      return (
        <a className={classes} href={href} target={target} rel={rel} {...rest}>
          {content}
        </a>
      );
    }

    return (
      <Link className={classes} href={href} target={target} rel={rel} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      disabled={disabled}
      onClick={onClick}
      type={type}
      {...rest}
    >
      {content}
    </button>
  );
}
