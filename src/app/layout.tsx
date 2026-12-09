import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/ui/BackToTop";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { siteConfig, socials } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-inter",
  display: "swap",
});

const defaultTitle =
  "Mizaan Group — A Diversified Group Shaping Latur & Beyond";
const defaultDescription =
  "Mizaan Group is a diversified business group building opportunities across infrastructure, engineering, education, technology, retail and commercial real estate.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: "%s | Mizaan Group",
  },
  description: defaultDescription,
  applicationName: "Mizaan Group",
  keywords: [
    "Mizaan Group",
    "Mizaan Group Latur",
    "business group Latur",
    "infrastructure company Latur",
    "Zara Constructions",
    "Vertex Engineering",
    "Mizaan English School",
    "Mizaan Tech",
    "CARE IT",
    "IV Kazi Collection",
    "Dulhania Collection",
    "Latur Plaza",
    "Silver Tower",
  ],
  authors: [{ name: "Mizaan Group", url: siteConfig.url }],
  creator: "Mizaan Group",
  publisher: "Mizaan Group",
  category: "business",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: "Mizaan Group",
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#101010",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.legalName,
      url: siteConfig.url,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      description: defaultDescription,
      foundingDate: siteConfig.founded,
      logo: `${siteConfig.url}/icon.svg`,
      sameAs: socials.map((social) => social.href),
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.address.line1,
        addressLocality: "Latur",
        addressRegion: "Maharashtra",
        postalCode: "413512",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["en", "hi", "mr"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: defaultDescription,
      publisher: { "@id": `${siteConfig.url}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      className={`${cormorant.variable} ${inter.variable}`}
      lang="en"
    >
      <body className="flex min-h-svh flex-col bg-ink font-sans text-ivory antialiased">
        <a
          className="sr-only z-[120] rounded-full bg-gold px-5 py-3 text-sm font-medium text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          href="#main-content"
        >
          Skip to content
        </a>

        <ScrollProgress />
        <Header />

        <main className="flex-1" id="main-content">
          {children}
        </main>

        <Footer />
        <BackToTop />

        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
          type="application/ld+json"
        />

        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
