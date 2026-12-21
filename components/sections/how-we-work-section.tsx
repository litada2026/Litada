import { Section } from "@/components/ui/section-heading";
import { workSteps } from "@/data/site-data";

export function HowWeWorkSection() {
  return (
    <Section
      id="process"
      layout="stack"
      tone="wash"
      title="Quy trình tư vấn của LITADA"
      description="Sáu bước nối tiếp nhau. Bạn có thể bắt đầu với LITADA ở bất kỳ bước nào, từ đánh giá hiện trạng đến đào tạo đội ngũ."
    >
      <ol className="relative grid gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
        {/* One continuous track behind the steps on wide screens */}
        <span aria-hidden className="absolute inset-x-0 top-0 hidden h-[3px] bg-rule lg:block" />
        {workSteps.map((step, index) => (
          <li key={step.title} className="relative border-t-[3px] border-cobalt pt-5 lg:border-t-0">
            <span aria-hidden className="absolute left-0 top-[-5px] hidden h-[13px] w-[13px] rounded-full border-[3px] border-cobalt bg-wash lg:block" />
            <span className="block text-5xl font-semibold leading-none tracking-[-0.03em] tabular-nums text-cobalt lg:mt-4">
              {index + 1}
            </span>
            <p className="mt-4 text-lg font-semibold">{step.title}</p>
            <p className="mt-1 text-[0.9375rem] text-muted">{step.desc}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
