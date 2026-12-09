import type { Metadata } from "next";

import { BusinessesShowcase } from "@/components/sections/BusinessesShowcase";
import { GallerySection } from "@/components/sections/GallerySection";
import { GroupOverview } from "@/components/sections/GroupOverview";
import { HomeHero } from "@/components/sections/HomeHero";
import { ImpactBand } from "@/components/sections/ImpactBand";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { VerticalsGrid } from "@/components/sections/VerticalsGrid";
import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: {
    absolute:
      "Mizaan Group — A Diversified Group Shaping Latur & Beyond",
  },
  description:
    "Mizaan Group is a diversified business group building opportunities across infrastructure, engineering, education, technology, retail and commercial real estate in Latur, Maharashtra.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <BusinessesShowcase />
      <GroupOverview />
      <VerticalsGrid />
      <ImpactBand />
      <GallerySection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
