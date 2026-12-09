import { Button } from "@/components/ui/Button";
import { ImageGallery } from "@/components/ui/ImageGallery";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryItems } from "@/lib/site";

export function GallerySection() {
  return (
    <Section aria-labelledby="home-gallery-title" tone="soft">
      <div className="container-lux">
        <Reveal>
          <SectionHeading
            action={
              <Button href="/news" variant="outline" withArrow>
                News &amp; updates
              </Button>
            }
            description="A closer look at the places, people and projects that define the group."
            eyebrow="Life at Mizaan"
            id="home-gallery-title"
            title={
              <>
                A group in <span className="gold-text italic">motion</span>.
              </>
            }
          />
        </Reveal>

        <Reveal className="mt-12" delay={80}>
          <ImageGallery items={galleryItems} />
        </Reveal>
      </div>
    </Section>
  );
}
