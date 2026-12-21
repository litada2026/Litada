import { PageHeader } from "@/components/layout/page-header";
import { ContactPrepSection } from "@/components/sections/contact-prep";
import { CtaSection } from "@/components/sections/cta-section";
import { FaqSection } from "@/components/sections/faq-section";
import { pageMetadata, site } from "@/data/seo";
import { faqs } from "@/data/site-data";

const description =
  "Liên hệ LITADA Consulting để trao đổi về bài toán chuyển đổi số, PMO, AI hoặc ERP của doanh nghiệp. Email it@litada.com, TP. Hồ Chí Minh.";

export const metadata = pageMetadata({
  path: "/lien-he",
  title: "Liên hệ tư vấn",
  description,
});

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${site.url}/lien-he#faq`,
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData).replace(/</g, "\\u003c") }}
      />
      <PageHeader
        crumb="Liên hệ"
        path="/lien-he"
        title="Liên hệ tư vấn"
        intro="Mô tả ngắn vấn đề doanh nghiệp đang gặp. LITADA sẽ liên hệ lại để hẹn buổi trao đổi và đề xuất cách tiếp cận phù hợp."
      />
      <CtaSection />
      <ContactPrepSection />
      <FaqSection />
    </>
  );
}
