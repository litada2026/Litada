import { AcademyLoop } from "@/components/illustrations";
import { Section } from "@/components/ui/section-heading";
import { academyPrograms } from "@/data/site-data";

export function AcademySection() {
  return (
    <Section
      id="academy"
      title="Các chương trình đào tạo"
      description="Kết hợp kiến thức ngành, case doanh nghiệp, workshop, mentoring và dự án thực hành. Triển khai in-house, theo lớp SME hoặc hợp tác cùng trường."
      asideExtra={<AcademyLoop />}
    >
      <table className="w-full border-t border-ink text-left">
        <caption className="sr-only">Các chương trình của LITADA Academy</caption>
        <thead className="sr-only sm:not-sr-only">
          <tr className="border-b border-rule text-sm text-muted">
            <th scope="col" className="py-3 pr-6 font-medium">Chương trình</th>
            <th scope="col" className="hidden py-3 font-medium sm:table-cell">Dành cho</th>
          </tr>
        </thead>
        <tbody>
          {academyPrograms.map((program) => (
            <tr key={program.title} className="border-b border-rule align-baseline">
              <td className="py-6 pr-6">
                <p className="text-lg font-semibold">{program.title}</p>
                <p className="mt-1 text-muted">{program.description}</p>
                <p className="mt-2 text-sm text-cobalt sm:hidden">Dành cho {program.audience === "SME" ? "SME" : program.audience.toLowerCase()}</p>
              </td>
              <td className="hidden whitespace-nowrap py-6 text-[0.9375rem] sm:table-cell">
                {program.audience}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
