import { PageHeader } from "@/components/layout/page-header";
import { PrinciplesSection, ProcessDetailsSection } from "@/components/sections/about-details";
import { AudienceSection } from "@/components/sections/audience-section";
import { CtaBand } from "@/components/sections/cta-band";
import { ExpertNetworkSection } from "@/components/sections/expert-network-section";
import { HowWeWorkSection } from "@/components/sections/how-we-work-section";
import { pageMetadata } from "@/data/seo";

const description =
  "LITADA Consulting là công ty tư vấn chuyển đổi số tại TP.HCM, làm việc trực tiếp với ban lãnh đạo và điều phối mạng lưới chuyên gia dưới một đầu mối.";

export const metadata = pageMetadata({
  path: "/ve-litada",
  title: "Về chúng tôi",
  description,
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="Về LITADA"
        path="/ve-litada"
        title="Tư vấn từ chiến lược đến triển khai"
        intro="LITADA là công ty tư vấn chuyển đổi số tại TP. Hồ Chí Minh. Chúng tôi đồng hành cùng doanh nghiệp từ lúc chọn bài toán, thiết kế kiến trúc đến khi hệ thống đưa vào vận hành."
      />
      <PrinciplesSection />
      <HowWeWorkSection />
      <ProcessDetailsSection />
      <ExpertNetworkSection />
      <AudienceSection />
      <CtaBand />
    </>
  );
}
