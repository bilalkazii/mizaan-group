import { BusinessCard } from "@/components/ui/BusinessCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { businesses } from "@/lib/businesses";

export function BusinessesShowcase() {
  return (
    <Section aria-labelledby="home-businesses-title" id="businesses" tone="soft">
      <div className="container-lux">
        <Reveal>
          <SectionHeading
            action={
              <Button href="/businesses" variant="outline" withArrow>
                View all businesses
              </Button>
            }
            description="Eight specialist companies, each built to lead in its field — and stronger together as one group."
            eyebrow="Our Businesses"
            id="home-businesses-title"
            title={
              <>
                A diversified ecosystem of{" "}
                <span className="gold-text italic">enterprise</span>.
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {businesses.map((business, index) => (
            <Reveal
              className="h-full"
              delay={(index % 4) * 70}
              key={business.slug}
            >
              <BusinessCard business={business} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
