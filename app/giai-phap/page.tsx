import { PageHeader } from "@/components/layout/page-header";
import { ArchitectureBlueprints } from "@/components/sections/architecture-blueprints";
import { CtaBand } from "@/components/sections/cta-band";
import {
  ResponsibilitySection,
  SolutionDetailsSection,
  VendorSelectionSection,
} from "@/components/sections/solution-details";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { pageMetadata } from "@/data/seo";

const description =
  "Giải pháp Omnichannel & CX, Data & BI và AI cho doanh nghiệp: LITADA tư vấn, thiết kế kiến trúc và quản trị triển khai cùng đối tác công nghệ.";

export const metadata = pageMetadata({
  path: "/giai-phap",
  title: "Giải pháp cùng đối tác công nghệ",
  description,
});

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        crumb="Giải pháp"
        path="/giai-phap"
        title="Giải pháp cùng đối tác công nghệ"
        intro="LITADA làm rõ nhu cầu, thiết kế kiến trúc và quản trị triển khai. Đối tác công nghệ cung cấp nền tảng phù hợp với từng bài toán."
      />
      <SolutionsSection />
      <ArchitectureBlueprints tone="paper" />
      <SolutionDetailsSection />
      <ResponsibilitySection />
      <VendorSelectionSection />
      <CtaBand />
    </>
  );
}
