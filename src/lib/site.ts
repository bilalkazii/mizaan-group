import type { StaticImageData } from "next/image";

import type { IconName, SocialName } from "@/components/ui/icons";
import { images } from "@/lib/images";

export const siteConfig = {
  name: "Mizaan Group",
  legalName: "Mizaan Group",
  tagline: "A diversified group shaping Latur and beyond.",
  description:
    "Mizaan Group is a diversified business group building opportunities across infrastructure, engineering, education, technology, retail and commercial real estate.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://mizaangroup.com",
  email: "info@mizaangroup.com",
  phone: "+91 2342 123456",
  phoneHref: "tel:+912342123456",
  address: {
    line1: "Mizaan Group Corporate Office",
    line2: "Latur, Maharashtra 413512",
    country: "India",
  },
  mapUrl: "https://maps.google.com/?q=Latur,Maharashtra,India",
  founded: "2010",
} as const;

export type NavItem = {
  label: string;
  href: string;
  mega?: boolean;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Businesses", href: "/businesses", mega: true },
  { label: "About", href: "/about" },
  { label: "Impact", href: "/impact" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const socials: {
  label: string;
  href: string;
  icon: SocialName;
}[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: "linkedin",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: "facebook",
  },
  {
    label: "X",
    href: "https://x.com/",
    icon: "x",
  },
];

export type Stat = {
  value: string;
  label: string;
  icon: IconName;
};

export const groupStats: Stat[] = [
  { value: "8", label: "Businesses", icon: "building2" },
  { value: "1,200+", label: "Students", icon: "graduationCap" },
  { value: "15+", label: "Years of operations", icon: "clock" },
  { value: "500+", label: "Professionals", icon: "users" },
];

export type Vertical = {
  title: string;
  description: string;
  icon: IconName;
  href: string;
};

export const verticals: Vertical[] = [
  {
    title: "Infrastructure & Construction",
    description:
      "Civil, structural and underground works delivered to exacting standards.",
    icon: "hardHat",
    href: "/businesses/zara-constructions",
  },
  {
    title: "Engineering & Energy",
    description:
      "Oil, gas, petroleum and MEP engineering from design to commissioning.",
    icon: "cog",
    href: "/businesses/vertex-engineering",
  },
  {
    title: "Technology & IT",
    description:
      "Hardware distribution and enterprise IT supply across the region.",
    icon: "cpu",
    href: "/businesses/care-it",
  },
  {
    title: "Education",
    description:
      "An English medium school built around curiosity, character and confidence.",
    icon: "graduationCap",
    href: "/businesses/mizaan-english-school",
  },
  {
    title: "AI & Cybersecurity",
    description:
      "Intelligent systems, cloud infrastructure and security engineering.",
    icon: "shieldCheck",
    href: "/businesses/mizaan-tech",
  },
  {
    title: "Retail & Lifestyle",
    description:
      "A multi-brand fashion destination for everyday and occasion wear.",
    icon: "shirt",
    href: "/businesses/iv-kazi-collection",
  },
  {
    title: "Fashion & Bridal",
    description:
      "Bridal couture and wedding collections with a personal, unhurried service.",
    icon: "gem",
    href: "/businesses/dulhania-collection",
  },
  {
    title: "Real Estate & Commercial",
    description:
      "Landmark retail and office addresses at the heart of Latur.",
    icon: "building2",
    href: "/businesses/latur-plaza-silver-tower",
  },
];

export type Value = {
  title: string;
  description: string;
  icon: IconName;
};

export const values: Value[] = [
  {
    title: "Integrity",
    description:
      "We do what is right, keep our word and hold ourselves to a standard that outlasts any single project.",
    icon: "shieldCheck",
  },
  {
    title: "Excellence",
    description:
      "We pursue quality in the detail — because the experience of our work is the reputation we keep.",
    icon: "award",
  },
  {
    title: "People First",
    description:
      "We invest in the people who build this group and in the communities where we operate.",
    icon: "heartHandshake",
  },
  {
    title: "Long-Term Value",
    description:
      "We think in decades, not quarters, building businesses designed to endure and compound.",
    icon: "trendingUp",
  },
];

export type Leader = {
  name: string;
  role: string;
  bio: string;
  image: StaticImageData;
};

export const leadership: Leader[] = [
  {
    name: "Dr. A. K. Patel",
    role: "Chairman",
    bio: "A physician turned entrepreneur, Dr. Patel founded the group around a simple conviction: strong institutions can transform a region. He guides long-term strategy, capital allocation and governance.",
    image: images.leader1,
  },
  {
    name: "S. Kazi",
    role: "Managing Director",
    bio: "S. Kazi leads the group's operating companies with a focus on disciplined growth, culture and customer trust. He has overseen the expansion of the portfolio into new sectors.",
    image: images.leader2,
  },
  {
    name: "A. H. Kazi",
    role: "Director, Operations",
    bio: "A. H. Kazi brings deep delivery expertise across construction and real assets, ensuring every business meets the group's standards for safety and execution.",
    image: images.leader3,
  },
  {
    name: "S. K. Patel",
    role: "Director, Strategy",
    bio: "S. K. Patel shapes the group's strategic agenda, partnerships and technology agenda, connecting traditional businesses with the opportunities of the next decade.",
    image: images.leader4,
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Mizaan Group brings something rare to this region: genuine ambition matched with quiet discipline. Every interaction feels considered, and every commitment is kept.",
    name: "Rohan Deshmukh",
    role: "Director, Deshmukh Realty",
  },
  {
    quote:
      "From the first site visit to handover, Zara Constructions communicated clearly and delivered exactly what they promised. That reliability is why we returned.",
    name: "Priya Kulkarni",
    role: "Principal, Vidya Foundation",
  },
  {
    quote:
      "Mizaan Tech understood our risk profile before proposing a single tool. The result is infrastructure we trust and a partnership we value.",
    name: "Imran Shaikh",
    role: "Founder, Nova Systems",
  },
];

export type GalleryItem = {
  src: StaticImageData;
  alt: string;
  caption: string;
};

export const galleryItems: GalleryItem[] = [
  {
    src: images.overview,
    alt: "Latur city skyline at dusk",
    caption: "The city we call home",
  },
  {
    src: images.zara,
    alt: "Infrastructure construction site",
    caption: "Infrastructure in motion",
  },
  {
    src: images.school,
    alt: "Students at Mizaan English School",
    caption: "Learning with purpose",
  },
  {
    src: images.gallery3,
    alt: "Professionals collaborating",
    caption: "One group, many disciplines",
  },
  {
    src: images.ivKazi,
    alt: "IV Kazi Collection showroom",
    caption: "Retail with a point of view",
  },
  {
    src: images.gallery5,
    alt: "Modern commercial architecture at night",
    caption: "Building for the long term",
  },
];

export type NewsItem = {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: StaticImageData;
  href: string;
};

export const news: NewsItem[] = [
  {
    title: "Mizaan English School opens a new STEM & innovation lab",
    excerpt:
      "The new facility gives students hands-on access to robotics, design thinking and applied science from the primary years upward.",
    date: "18 November 2026",
    category: "Education",
    image: images.news1,
    href: "/news",
  },
  {
    title: "Zara Constructions begins work on a city infrastructure programme",
    excerpt:
      "A milestone for the group's construction business, bringing new engineering capacity and local jobs to the region.",
    date: "2 October 2026",
    category: "Infrastructure",
    image: images.news2,
    href: "/news",
  },
  {
    title: "Mizaan Tech expands its cybersecurity practice",
    excerpt:
      "The team is helping regional enterprises strengthen resilience with managed detection, response and cloud security.",
    date: "16 August 2026",
    category: "Technology",
    image: images.technology,
    href: "/news",
  },
  {
    title: "IV Kazi Collection launches its festive edit",
    excerpt:
      "A curated seasonal collection bringing together contemporary silhouettes and occasion wear under one roof.",
    date: "28 July 2026",
    category: "Retail",
    image: images.ivKazi,
    href: "/news",
  },
];

export type Job = {
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
};

export const jobs: Job[] = [
  {
    title: "Senior Civil Engineer",
    department: "Zara Constructions",
    location: "Latur, Maharashtra",
    type: "Full-time",
    description:
      "Lead the delivery of complex infrastructure works, coordinating site teams, quality and client expectations.",
  },
  {
    title: "MEP Design Engineer",
    department: "Vertex Engineering",
    location: "Latur, Maharashtra",
    type: "Full-time",
    description:
      "Design coordinated mechanical, electrical and plumbing systems for commercial and industrial projects.",
  },
  {
    title: "Cybersecurity Analyst",
    department: "Mizaan Tech",
    location: "Latur, Maharashtra",
    type: "Full-time",
    description:
      "Monitor, assess and respond to security threats across client environments, supporting a culture of resilience.",
  },
  {
    title: "Admissions Counsellor",
    department: "Mizaan English School",
    location: "Latur, Maharashtra",
    type: "Full-time",
    description:
      "Guide prospective families through admissions, articulate the school's philosophy and represent it with care.",
  },
  {
    title: "Retail Experience Associate",
    department: "IV Kazi Collection",
    location: "Latur, Maharashtra",
    type: "Full-time",
    description:
      "Deliver a personal, knowledgeable showroom experience for customers across fashion and occasion wear.",
  },
];

export type Milestone = {
  year: string;
  title: string;
  description: string;
};

export const milestones: Milestone[] = [
  {
    year: "2004",
    title: "Latur Plaza opens",
    description:
      "The group's first commercial landmark establishes a lasting presence in the heart of Latur.",
  },
  {
    year: "2007",
    title: "IV Kazi Collection",
    description:
      "A multi-brand fashion showroom brings a new retail standard to the city.",
  },
  {
    year: "2008",
    title: "CARE IT",
    description:
      "The group enters technology distribution, supplying hardware across the region.",
  },
  {
    year: "2010",
    title: "Mizaan Group formed",
    description:
      "The family businesses come together under one shared purpose, standard and identity.",
  },
  {
    year: "2011",
    title: "Mizaan English School",
    description:
      "Education joins the portfolio with a school built around curiosity and character.",
  },
  {
    year: "2012",
    title: "Vertex Engineering",
    description:
      "Engineering and energy capabilities deepen the group's technical foundation.",
  },
  {
    year: "2015",
    title: "Dulhania Collection",
    description:
      "A premium bridal destination completes the group's fashion offering.",
  },
  {
    year: "2019",
    title: "Mizaan Tech",
    description:
      "The group steps into AI, cloud infrastructure and cybersecurity.",
  },
  {
    year: "2024",
    title: "Silver Tower expansion",
    description:
      "The commercial portfolio grows with new retail and office spaces in Latur.",
  },
];
