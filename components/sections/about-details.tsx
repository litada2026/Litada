import { Section } from "@/components/ui/section-heading";
import { principles, workStepDetails } from "@/data/site-data";

export function PrinciplesSection() {
  return (
    <Section
      title="Nguyên tắc làm việc"
      description="Năm điều LITADA giữ trong mọi dự án, dù là một sprint ngắn hay một chương trình chuyển đổi nhiều năm."
    >
      <dl className="border-t border-ink">
        {principles.map((item) => (
          <div
            key={item.title}
            className="grid gap-x-10 gap-y-1 border-b border-rule py-6 sm:grid-cols-[15rem_minmax(0,1fr)]"
          >
            <dt className="text-lg font-semibold">{item.title}</dt>
            <dd className="leading-relaxed text-muted">{item.desc}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

/** What happens in each process step and what it produces. */
export function ProcessDetailsSection() {
  return (
    <Section
      title="Điều gì diễn ra ở từng bước"
      description="Mỗi bước có việc cụ thể và một kết quả bàn giao, để doanh nghiệp luôn biết dự án đang ở đâu."
    >
      <ol className="border-t border-ink">
        {workStepDetails.map((step, index) => (
          <li
            key={step.title}
            className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-b border-rule py-6"
          >
            <span className="text-2xl font-semibold leading-none tabular-nums text-cobalt">
              {index + 1}
            </span>
            <div>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="mt-1.5 max-w-[60ch] leading-relaxed text-muted">{step.detail}</p>
              <p className="mt-3 text-[0.9375rem]">
                <span className="font-semibold">Đầu ra: </span>
                {step.output}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
