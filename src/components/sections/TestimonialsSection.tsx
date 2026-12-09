import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Testimonials } from "@/components/ui/Testimonials";
import { testimonials } from "@/lib/site";

export function TestimonialsSection() {
  return (
    <Section aria-labelledby="home-testimonials-title" tone="ink">
      <div className="container-lux grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <SectionHeading
            description="The measure of a group is the confidence it earns. These are the voices of the people we work with every day."
            eyebrow="In their words"
            id="home-testimonials-title"
            title={
              <>
                Trust, earned one{" "}
                <span className="gold-text italic">relationship</span> at a
                time.
              </>
            }
          />
          <Button className="mt-8" href="/contact" variant="outline" withArrow>
            Work with us
          </Button>
        </Reveal>

        <Reveal delay={100}>
          <Testimonials items={testimonials} />
        </Reveal>
      </div>
    </Section>
  );
}
