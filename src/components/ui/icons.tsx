import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cog,
  Compass,
  Cpu,
  Factory,
  Gem,
  Globe,
  GraduationCap,
  HardHat,
  Heart,
  HeartHandshake,
  Landmark,
  Layers,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  Quote,
  Rocket,
  Scale,
  Send,
  ShieldCheck,
  Shirt,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  Users,
  X,
  type LucideProps,
} from "lucide-react";

export const iconMap = {
  arrowRight: ArrowRight,
  arrowUp: ArrowUp,
  arrowUpRight: ArrowUpRight,
  award: Award,
  bookOpen: BookOpen,
  briefcase: BriefcaseBusiness,
  building2: Building2,
  calendar: CalendarDays,
  check: Check,
  chevronDown: ChevronDown,
  chevronLeft: ChevronLeft,
  chevronRight: ChevronRight,
  clock: Clock,
  cog: Cog,
  compass: Compass,
  cpu: Cpu,
  factory: Factory,
  gem: Gem,
  globe: Globe,
  graduationCap: GraduationCap,
  hardHat: HardHat,
  heart: Heart,
  heartHandshake: HeartHandshake,
  landmark: Landmark,
  layers: Layers,
  leaf: Leaf,
  lightbulb: Lightbulb,
  mail: Mail,
  mapPin: MapPin,
  menu: Menu,
  network: Network,
  phone: Phone,
  quote: Quote,
  rocket: Rocket,
  scale: Scale,
  send: Send,
  shieldCheck: ShieldCheck,
  shirt: Shirt,
  sparkles: Sparkles,
  store: Store,
  target: Target,
  trendingUp: TrendingUp,
  users: Users,
  x: X,
} as const;

export type IconName = keyof typeof iconMap;

type IconProps = LucideProps & {
  name: IconName;
};

export function Icon({ name, strokeWidth = 1.5, ...props }: IconProps) {
  const Component = iconMap[name];
  const labelled = Boolean(props["aria-label"] || props["aria-labelledby"]);

  return (
    <Component
      aria-hidden={labelled ? undefined : true}
      strokeWidth={strokeWidth}
      {...props}
    />
  );
}

type SocialName = "linkedin" | "instagram" | "facebook" | "x";

const socialPaths: Record<SocialName, string> = {
  linkedin:
    "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm1.78 13.02H3.55V9h3.57v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0Z",
  instagram:
    "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 3.68A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84Zm0 10.16A4 4 0 1 1 12 8a4 4 0 0 1 0 8Zm6.41-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z",
  facebook:
    "M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z",
  x: "M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.46l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z",
};

export function SocialIcon({
  name,
  className,
  size = 18,
}: {
  name: SocialName;
  className?: string;
  size?: number;
}) {
  return (
    <svg
      aria-hidden
      className={className}
      fill="currentColor"
      height={size}
      viewBox="0 0 24 24"
      width={size}
    >
      <path d={socialPaths[name]} />
    </svg>
  );
}

export type { SocialName };
