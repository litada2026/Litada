import { PageHeader } from "@/components/layout/page-header";
import { AcademySection } from "@/components/sections/academy-section";
import { CourseFormatsSection, ProgramDetailsSection } from "@/components/sections/academy-details";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
import { academyFaqs } from "@/data/site-data";
import { pageMetadata } from "@/data/seo";

const description =
  "LITADA Academy: đào tạo chuyển đổi số, AI, PMO và kiến trúc doanh nghiệp cho lãnh đạo, SME và sinh viên, kết hợp case thực tế và dự án thực hành.";

export const metadata = pageMetadata({
  path: "/academy",
  title: "LITADA Academy: đào tạo chuyển đổi số",
  description,
});

export default function AcademyPage() {
  return (
    <>
      <PageHeader
        crumb="Academy"
        path="/academy"
        title="LITADA Academy: đào tạo để làm được việc"
        intro="Chương trình cho doanh nghiệp, SME và trường đại học. Mỗi khóa đi từ kiến thức ngành đến case doanh nghiệp, dự án thực hành và buổi trình bày kết quả."
      />
      <AcademySection />
      <ProgramDetailsSection />
      <CourseFormatsSection />
      <FaqSection items={academyFaqs} tone="wash" description="Những điều học viên và doanh nghiệp thường hỏi về LITADA Academy." />
      <CtaBand />
    </>
  );
}
