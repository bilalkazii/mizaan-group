import type { Metadata } from "next";

import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Mizaan Group collects, uses and protects personal information shared through this website.",
  alternates: {
    canonical: "/privacy",
  },
};

const sections = [
  {
    title: "Information we collect",
    body: "We collect information you choose to share with us, such as your name, email address, phone number and the content of your enquiry. We may also collect basic technical information such as browser type and pages visited to help us improve the website.",
  },
  {
    title: "How we use information",
    body: "We use personal information to respond to enquiries, provide requested services, process applications and improve our website. We do not sell personal information.",
  },
  {
    title: "Sharing information",
    body: "Information may be shared within Mizaan Group companies where necessary to respond to your enquiry. We may use trusted service providers who process information on our behalf under appropriate safeguards.",
  },
  {
    title: "Cookies and analytics",
    body: "This website may use essential cookies and privacy-conscious analytics to understand how visitors use the site. You can control cookies through your browser settings.",
  },
  {
    title: "Data security",
    body: "We use reasonable technical and organisational measures to protect personal information. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
  },
  {
    title: "Your rights",
    body: "You may request access to, correction of, or deletion of personal information we hold about you, subject to applicable law. To make a request, please contact us.",
  },
  {
    title: "Contact",
    body: `For privacy questions, write to ${siteConfig.email} or contact our corporate office in Latur, Maharashtra.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Privacy" }]}
        description="This policy explains how Mizaan Group handles personal information shared through this website."
        eyebrow="Legal"
        title={
          <>
            Privacy <span className="gold-text italic">policy</span>.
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
