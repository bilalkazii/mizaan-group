import type { StaticImageData } from "next/image";

import type { IconName } from "@/components/ui/icons";
import { images } from "@/lib/images";

export type BusinessService = {
  title: string;
  description: string;
};

export type BusinessStat = {
  value: string;
  label: string;
};

export type Business = {
  slug: string;
  name: string;
  sector: string;
  tagline: string;
  description: string;
  intro: string;
  image: StaticImageData;
  icon: IconName;
  established: string;
  location: string;
  services: BusinessService[];
  stats: BusinessStat[];
  gallery: { src: StaticImageData; alt: string }[];
  featured?: boolean;
};

export const businesses: Business[] = [
  {
    slug: "zara-constructions",
    name: "Zara Constructions",
    sector: "Infrastructure & Construction",
    tagline: "Building the infrastructure of tomorrow.",
    description:
      "Specialising in complex and large-scale infrastructure construction, including tunnels and challenging engineering projects.",
    intro:
      "Zara Constructions delivers civil, structural and underground works for public and private clients across Maharashtra. From tunnel excavation to urban infrastructure, our teams pair engineering rigour with disciplined execution.",
    image: images.zara,
    icon: "hardHat",
    established: "2010",
    location: "Latur, Maharashtra",
    featured: true,
    services: [
      {
        title: "Civil Engineering",
        description:
          "End-to-end civil works engineered for durability, safety and long-term performance.",
      },
      {
        title: "Tunnelling & Underground Works",
        description:
          "Specialist excavation and support systems for challenging subterranean projects.",
      },
      {
        title: "Urban Infrastructure",
        description:
          "Roads, drainage, utilities and public realm works delivered with minimal disruption.",
      },
      {
        title: "Project Management",
        description:
          "Integrated planning, procurement and site control from mobilisation to handover.",
      },
      {
        title: "Structural Works",
        description:
          "Precision concrete and steel structures built to exacting quality standards.",
      },
      {
        title: "Survey & Geotechnical",
        description:
          "Data-led ground investigation that de-risks every stage of construction.",
      },
    ],
    stats: [
      { value: "120+", label: "Projects delivered" },
      { value: "450+", label: "Professionals" },
      { value: "15+", label: "Years of experience" },
      { value: "98%", label: "On-time delivery" },
    ],
    gallery: [
      { src: images.zara, alt: "Zara Constructions infrastructure project" },
      { src: images.infrastructure, alt: "Large-scale construction site" },
      { src: images.gallery4, alt: "Contemporary engineered architecture" },
    ],
  },
  {
    slug: "vertex-engineering",
    name: "Vertex Engineering",
    sector: "Engineering & Energy",
    tagline: "Engineering excellence for Oil, Gas and MEP.",
    description:
      "Engineering solutions for Oil & Gas, Petroleum and comprehensive MEP systems, from design through commissioning.",
    intro:
      "Vertex Engineering supports energy and built-environment clients with multidisciplinary engineering. Our oil, gas and petroleum specialists work alongside MEP designers to deliver safe, efficient and compliant systems.",
    image: images.vertex,
    icon: "cog",
    established: "2012",
    location: "Latur, Maharashtra",
    featured: true,
    services: [
      {
        title: "Oil & Gas Engineering",
        description:
          "Process, pipeline and facilities engineering for upstream and downstream operations.",
      },
      {
        title: "Petroleum Systems",
        description:
          "Storage, transfer and dispensing systems designed for safety and reliability.",
      },
      {
        title: "MEP Design",
        description:
          "Coordinated mechanical, electrical and plumbing design for complex buildings.",
      },
      {
        title: "Plant Commissioning",
        description:
          "Testing, commissioning and handover support that protects uptime from day one.",
      },
      {
        title: "Energy Audits",
        description:
          "Practical assessments that identify efficiency gains and reduce operating cost.",
      },
      {
        title: "Compliance & Safety",
        description:
          "Regulatory documentation, risk review and safety engineering across assets.",
      },
    ],
    stats: [
      { value: "85+", label: "Projects engineered" },
      { value: "300+", label: "Specialists" },
      { value: "6", label: "Sectors served" },
      { value: "20+", label: "Years combined expertise" },
    ],
    gallery: [
      { src: images.vertex, alt: "Vertex Engineering energy facility" },
      { src: images.engineering, alt: "Engineering specialists at work" },
      { src: images.gallery5, alt: "Industrial skyline at dusk" },
    ],
  },
  {
    slug: "care-it",
    name: "CARE IT",
    sector: "Technology & IT Distribution",
    tagline: "Technology, delivered at scale.",
    description:
      "IT products, computers, import and wholesale — dependable supply for businesses, institutions and resellers.",
    intro:
      "CARE IT connects organisations with the technology they depend on. Our distribution network supplies hardware, networking and accessories to enterprises, schools and channel partners with speed and consistency.",
    image: images.careIt,
    icon: "cpu",
    established: "2008",
    location: "Latur, Maharashtra",
    services: [
      {
        title: "Computer Hardware",
        description:
          "Desktops, laptops, workstations and peripherals from trusted manufacturers.",
      },
      {
        title: "Import & Wholesale",
        description:
          "Reliable sourcing and bulk supply with transparent pricing and lead times.",
      },
      {
        title: "Enterprise Procurement",
        description:
          "Structured procurement programmes tailored to organisational standards.",
      },
      {
        title: "Networking Products",
        description:
          "Connectivity hardware and accessories for offices, campuses and retail.",
      },
      {
        title: "Device Lifecycle",
        description:
          "Supply, refresh and end-of-life planning for large device fleets.",
      },
      {
        title: "Institutional Supply",
        description:
          "Dedicated support for schools, government bodies and corporate buyers.",
      },
    ],
    stats: [
      { value: "500+", label: "Clients served" },
      { value: "20K+", label: "Devices supplied" },
      { value: "40+", label: "Brands available" },
      { value: "12+", label: "Years in distribution" },
    ],
    gallery: [
      { src: images.careIt, alt: "CARE IT technology workspace" },
      { src: images.technology, alt: "Computer hardware and components" },
      { src: images.gallery2, alt: "Modern collaborative office" },
    ],
  },
  {
    slug: "mizaan-english-school",
    name: "Mizaan English School",
    sector: "Education",
    tagline: "Where curiosity becomes character.",
    description:
      "An English medium school offering holistic education rooted in values, inquiry and confidence.",
    intro:
      "Mizaan English School educates young people for a changing world. Our curriculum balances academic ambition with creativity, wellbeing and strong values — supported by educators who know every learner by name.",
    image: images.school,
    icon: "graduationCap",
    established: "2011",
    location: "Latur, Maharashtra",
    services: [
      {
        title: "Early Years",
        description:
          "Play-led foundations that build language, curiosity and social confidence.",
      },
      {
        title: "Primary School",
        description:
          "A broad curriculum that strengthens literacy, numeracy and critical thinking.",
      },
      {
        title: "Secondary School",
        description:
          "Academic depth with mentoring, career guidance and examination readiness.",
      },
      {
        title: "STEM & Innovation",
        description:
          "Hands-on science, technology and robotics experiences beyond the textbook.",
      },
      {
        title: "Arts & Sport",
        description:
          "Music, performance, visual arts and athletics for a genuinely rounded education.",
      },
      {
        title: "Values & Wellbeing",
        description:
          "Pastoral care and character education embedded in everyday school life.",
      },
    ],
    stats: [
      { value: "1,200+", label: "Students" },
      { value: "60+", label: "Educators" },
      { value: "15+", label: "Years of learning" },
      { value: "1:18", label: "Faculty ratio" },
    ],
    gallery: [
      { src: images.school, alt: "Mizaan English School campus" },
      { src: images.education, alt: "Students engaged in learning" },
      { src: images.gallery3, alt: "Collaborative study environment" },
    ],
  },
  {
    slug: "mizaan-tech",
    name: "Mizaan Tech",
    sector: "AI, Infrastructure & Cybersecurity",
    tagline: "Intelligent systems. Resilient infrastructure.",
    description:
      "IT and software solutions specialising in AI, infrastructure and cybersecurity for modern organisations.",
    intro:
      "Mizaan Tech designs and operates the digital systems that keep organisations moving. We combine applied AI, cloud infrastructure and security engineering to turn technology into durable business advantage.",
    image: images.mizaanTech,
    icon: "shieldCheck",
    established: "2019",
    location: "Latur, Maharashtra",
    featured: true,
    services: [
      {
        title: "AI Solutions",
        description:
          "Applied machine learning and automation shaped around real operational problems.",
      },
      {
        title: "Cloud Infrastructure",
        description:
          "Secure, scalable platforms designed for resilience and cost efficiency.",
      },
      {
        title: "Cybersecurity",
        description:
          "Threat assessment, monitoring and response that protects critical systems.",
      },
      {
        title: "Software Engineering",
        description:
          "Custom platforms and integrations built with maintainability at the core.",
      },
      {
        title: "Data Platforms",
        description:
          "Reliable pipelines and analytics that make trusted data readily available.",
      },
      {
        title: "Managed IT",
        description:
          "Proactive support that keeps teams productive and infrastructure healthy.",
      },
    ],
    stats: [
      { value: "60+", label: "Deployments" },
      { value: "99.9%", label: "Platform uptime" },
      { value: "24/7", label: "Support coverage" },
      { value: "10+", label: "Industries served" },
    ],
    gallery: [
      { src: images.mizaanTech, alt: "Mizaan Tech data centre" },
      { src: images.technology, alt: "Secure technology infrastructure" },
      { src: images.gallery2, alt: "Technology team workspace" },
    ],
  },
  {
    slug: "iv-kazi-collection",
    name: "IV Kazi Collection",
    sector: "Retail & Lifestyle",
    tagline: "Every style. One destination.",
    description:
      "A multi-brand clothing showroom curating contemporary fashion for every occasion.",
    intro:
      "IV Kazi Collection brings together leading fashion labels under one roof. Our showroom pairs a considered edit of contemporary clothing with personal service, making the right look effortless to find.",
    image: images.ivKazi,
    icon: "shirt",
    established: "2007",
    location: "Latur, Maharashtra",
    services: [
      {
        title: "Multi-Brand Fashion",
        description:
          "A curated portfolio of labels spanning everyday and occasion wear.",
      },
      {
        title: "Menswear",
        description:
          "Tailoring, casuals and formalwear selected for fit, fabric and finish.",
      },
      {
        title: "Womenswear",
        description:
          "Contemporary silhouettes and timeless pieces for every season.",
      },
      {
        title: "Occasion Wear",
        description:
          "Festive and event dressing with expert guidance on styling and fit.",
      },
      {
        title: "Accessories",
        description:
          "Finishing touches that complete a look with quiet confidence.",
      },
      {
        title: "Personal Styling",
        description:
          "One-to-one appointments for wardrobes, weddings and special events.",
      },
    ],
    stats: [
      { value: "40+", label: "Brands curated" },
      { value: "25K+", label: "Customers" },
      { value: "2", label: "Showrooms" },
      { value: "18+", label: "Years in retail" },
    ],
    gallery: [
      { src: images.ivKazi, alt: "IV Kazi Collection showroom" },
      { src: images.retail, alt: "Contemporary fashion retail" },
      { src: images.gallery1, alt: "Premium retail interior" },
    ],
  },
  {
    slug: "dulhania-collection",
    name: "Dulhania Collection",
    sector: "Fashion & Bridal",
    tagline: "Crafted for your once-in-a-lifetime.",
    description:
      "A premium destination for bridal wear and wedding collections, with personalised fittings and styling.",
    intro:
      "Dulhania Collection celebrates the craft of celebration. Our bridal and wedding edit brings together intricate textiles, modern silhouettes and personal styling in a calm, unhurried setting.",
    image: images.dulhania,
    icon: "gem",
    established: "2015",
    location: "Latur, Maharashtra",
    featured: true,
    services: [
      {
        title: "Bridal Couture",
        description:
          "Hand-finished bridal pieces designed around individual style and story.",
      },
      {
        title: "Wedding Collections",
        description:
          "Coordinated looks for engagements, ceremonies and receptions.",
      },
      {
        title: "Custom Fittings",
        description:
          "Precision alterations and fittings that ensure a flawless finish.",
      },
      {
        title: "Groomswear",
        description:
          "Refined wedding dressing for the groom and immediate family.",
      },
      {
        title: "Accessories",
        description:
          "Jewellery, dupattas and finishing details to complete every look.",
      },
      {
        title: "Private Appointments",
        description:
          "Dedicated consultations in a relaxed, personal showroom setting.",
      },
    ],
    stats: [
      { value: "5K+", label: "Brides styled" },
      { value: "100+", label: "Designers & labels" },
      { value: "4.9", label: "Customer rating" },
      { value: "30+", label: "Years combined expertise" },
    ],
    gallery: [
      { src: images.dulhania, alt: "Dulhania Collection bridal wear" },
      { src: images.retail, alt: "Premium bridal retail experience" },
      { src: images.ivKazi, alt: "Occasion wear showroom" },
    ],
  },
  {
    slug: "latur-plaza-silver-tower",
    name: "Latur Plaza & Silver Tower",
    sector: "Commercial Real Estate",
    tagline: "Addresses that mean business.",
    description:
      "Prime commercial shopping complexes at the heart of Latur, home to leading retail and office brands.",
    intro:
      "Latur Plaza and Silver Tower are established commercial addresses in the city centre. The group manages leasing, facilities and visitor experience across a retail and office ecosystem built for long-term tenant success.",
    image: images.laturPlaza,
    icon: "building2",
    established: "2004",
    location: "Latur, Maharashtra",
    services: [
      {
        title: "Retail Spaces",
        description:
          "High-footfall retail units configured for visibility and flexibility.",
      },
      {
        title: "Office Suites",
        description:
          "Professional workspaces in a well-connected commercial address.",
      },
      {
        title: "Leasing & Tenancy",
        description:
          "Transparent leasing with long-term partnership at the centre.",
      },
      {
        title: "Property Management",
        description:
          "Day-to-day operations that protect asset value and tenant experience.",
      },
      {
        title: "Event Spaces",
        description:
          "Flexible areas for launches, activations and seasonal campaigns.",
      },
      {
        title: "Facility Services",
        description:
          "Security, housekeeping and maintenance delivered to a consistent standard.",
      },
    ],
    stats: [
      { value: "150+", label: "Stores & offices" },
      { value: "2", label: "Landmark towers" },
      { value: "2M+", label: "Annual visitors" },
      { value: "25+", label: "Years at the heart of Latur" },
    ],
    gallery: [
      { src: images.laturPlaza, alt: "Latur Plaza commercial complex" },
      { src: images.realEstate, alt: "Modern commercial architecture" },
      { src: images.gallery5, alt: "City commercial district at dusk" },
    ],
  },
];

export const featuredBusinesses = businesses.filter(
  (business) => business.featured,
);

export function getBusiness(slug: string): Business | undefined {
  return businesses.find((business) => business.slug === slug);
}
