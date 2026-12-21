import { PageHeader } from "@/components/layout/page-header";
import { CoreCapabilitiesSection } from "@/components/sections/core-capabilities-section";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { PackagesSection } from "@/components/sections/packages-section";
import { EngagementModelsSection, ServiceDetailsSection } from "@/components/sections/service-details";
import { serviceFaqs } from "@/data/site-data";
import { pageMetadata } from "@/data/seo";

const description =
  "Sáu mảng tư vấn chuyển đổi số của LITADA: chiến lược, kiến trúc doanh nghiệp, PMO, AI, omnichannel và ERP, cùng các gói tư vấn ngắn để bắt đầu.";

export const metadata = pageMetadata({
  path: "/dich-vu",
  title: "Dịch vụ tư vấn chuyển đổi số",
  description,
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumb="Dịch vụ"
        path="/dich-vu"
        title="Dịch vụ tư vấn chuyển đổi số"
        intro="Bắt đầu từ bài toán kinh doanh, xác định kiến trúc phù hợp và đồng hành đến khi hệ thống vận hành. Tư vấn gắn với quản trị, công nghệ và năng lực đội ngũ."
      />
      <CoreCapabilitiesSection />
      <ServiceDetailsSection />
      <PackagesSection />
      <EngagementModelsSection />
      <FaqSection items={serviceFaqs} description="Những câu hỏi doanh nghiệp thường đặt ra khi chọn dịch vụ tư vấn." />
      <CtaBand />
    </>
  );
}
