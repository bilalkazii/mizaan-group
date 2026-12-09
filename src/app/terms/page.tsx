import type { Metadata } from "next";

import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "The terms governing use of the Mizaan Group website and the information published on it.",
  alternates: {
    canonical: "/terms",
  },
};

const sections = [
  {
    title: "Use of this website",
    body: "By accessing this website you agree to use it lawfully and in accordance with these terms. You must not use the site in a way that could damage, disable or impair its availability.",
  },
  {
    title: "Intellectual property",
    body: "The content, design, logos and imagery on this website are owned by or licensed to Mizaan Group and are protected by applicable intellectual property laws. You may not reproduce or redistribute them without written permission.",
  },
  {
    title: "No offer",
    body: "Information on this website is provided for general information only and does not constitute an offer, professional advice or a binding commitment. Specific engagements are governed by separate written agreements.",
  },
  {
    title: "Accuracy of information",
    body: "We take care to keep information accurate and current, but we make no warranties about completeness or accuracy. Details of businesses, services and opportunities may change without notice.",
  },
  {
    title: "Third-party links",
    body: "This website may link to third-party sites. We are not responsible for their content, availability or privacy practices, and links do not imply endorsement.",
  },
  {
    title: "Limitation of liability",
    body: "To the extent permitted by law, Mizaan Group is not liable for any indirect or consequential loss arising from use of this website or reliance on its content.",
  },
  {
    title: "Governing law",
    body: "These terms are governed by the laws of India. Any disputes are subject to the exclusive jurisdiction of the courts of Maharashtra.",
  },
  {
    title: "Contact",
    body: `For questions about these terms, write to ${siteConfig.email}.`,
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Terms" }]}
        description="The terms that apply when you use the Mizaan Group website."
        eyebrow="Legal"
        title={
          <>
            Terms of <span className="gold-text italic">use</span>.
          </>
        }
      />

      <Section tone="ink">
        <div className="container-lux">
          <div className="max-w-3xl">
            <p className="text-[0.62rem] uppercase tracking-[0.2em] text-muted">
              Last updated · December 2026
            </p>
            <div className="mt-8 space-y-9">
              {sections.map((section, index) => (
                <div key={section.title}>
                  <h2 className="font-serif text-2xl text-ivory">
                    {String(index + 1).padStart(2, "0")}. {section.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
