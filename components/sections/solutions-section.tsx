import { SolutionsDiagram } from "@/components/illustrations";
import { Section } from "@/components/ui/section-heading";
import { solutionPillars } from "@/data/site-data";

export function SolutionsSection() {
  return (
    <Section
      id="solutions"
      layout="stack"
      tone="ink"
      title="Ba nhóm giải pháp, một mô hình quản trị"
      description="LITADA phụ trách tư vấn, kiến trúc và quản trị triển khai. Đối tác công nghệ đảm nhận nền tảng và năng lực chuyên sâu."
    >
      <SolutionsDiagram />

      {/* On small screens the diagram is too dense; the same split is stated in words. */}
      <div className="grid gap-px overflow-hidden rounded-[3px] bg-white/15 text-[0.9375rem] md:hidden">
        <div className="bg-ink p-5">
          <p className="font-semibold">LITADA đảm nhận</p>
          <p className="mt-1.5 leading-relaxed text-white/70">
            Làm rõ nhu cầu, thiết kế kiến trúc, chọn nhà cung cấp và quản trị triển khai đến khi vận hành.
          </p>
        </div>
        <div className="bg-ink p-5">
          <p className="font-semibold">Đối tác công nghệ đảm nhận</p>
          <p className="mt-1.5 leading-relaxed text-white/70">
            Nền tảng CRM, Contact Center, dữ liệu, AI, cloud và năng lực kỹ thuật chuyên sâu.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-x-[5%]">
        {solutionPillars.map((pillar) => (
          <div key={pillar.title} className="border-t border-white/20 pt-5">
            {/* The diagram already names each column on wide screens */}
            <h3 className="mb-2 text-xl font-semibold tracking-[-0.015em] md:sr-only">{pillar.title}</h3>
            <p className="max-w-[38ch] leading-relaxed text-white/70">{pillar.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
