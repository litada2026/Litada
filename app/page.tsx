import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroSection } from "@/components/sections/hero-section";
import { CoreCapabilitiesSection } from "@/components/sections/core-capabilities-section";
import { PackagesSection } from "@/components/sections/packages-section";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { AcademySection } from "@/components/sections/academy-section";
import { AudienceSection } from "@/components/sections/audience-section";
import { HowWeWorkSection } from "@/components/sections/how-we-work-section";
import { ExpertNetworkSection } from "@/components/sections/expert-network-section";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaSection } from "@/components/sections/cta-section";
import { site } from "@/data/seo";
import { capabilities, contact, faqs } from "@/data/site-data";

/** Structured data so search engines know who LITADA is and what it offers. */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon.png`,
      image: `${site.url}/opengraph-image`,
      description: site.description,
      email: contact.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "TP. Hồ Chí Minh",
        addressCountry: "VN",
      },
      areaServed: { "@type": "Country", name: "Việt Nam" },
      knowsAbout: capabilities.map((cap) => cap.title),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Dịch vụ tư vấn",
        itemListElement: capabilities.map((cap) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: cap.title, description: cap.description },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "vi",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so the JSON can never close the script tag early.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main>
        <HeroSection />
        <CoreCapabilitiesSection />
        <PackagesSection />
        <SolutionsSection />
        <AcademySection />
        <AudienceSection />
        <HowWeWorkSection />
        <ExpertNetworkSection />
        <FaqSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
