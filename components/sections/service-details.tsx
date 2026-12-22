import { ServiceIllustration } from "@/components/service-illustrations";
import { Section } from "@/components/ui/section-heading";
import {
  capabilities,
  capabilitySlug,
  engagementModels,
  serviceDetails,
  serviceViName,
} from "@/data/site-data";

function DetailList({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div className="border-t border-rule pt-4">
      <h4 className="font-semibold">{heading}</h4>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[0.9375rem] leading-relaxed text-muted marker:text-cobalt">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/** One block per service: when you need it, what LITADA does, what you get. */
export function ServiceDetailsSection() {
  return (
    <Section
      id="chi-tiet"
      title="Chi tiết từng dịch vụ"
      description="Dấu hiệu cho thấy doanh nghiệp cần dịch vụ, những việc LITADA làm và kết quả bàn giao."
      asideExtra={
        <nav aria-label="Các dịch vụ" className="mt-8 hidden lg:block">
          <ul className="space-y-2 border-l border-rule text-[0.9375rem]">
            {serviceDetails.map((detail) => (
              <li key={detail.title}>
                <a
                  href={`#${capabilitySlug(detail.title)}`}
                  className="-ml-px block border-l-2 border-transparent pl-4 text-muted hover:border-cobalt hover:text-cobalt"
                >
                  {serviceViName(detail.title)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      }
    >
      <div className="space-y-16">
        {serviceDetails.map((detail) => {
          const cap = capabilities.find((c) => c.title === detail.title);
          return (
            <article
              key={detail.title}
              id={capabilitySlug(detail.title)}
              className="scroll-mt-28 border-t border-ink pt-6"
            >
              <div className="grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_20rem] md:gap-8">
                <div>
                  <h3 className="text-2xl font-semibold tracking-[-0.015em]">{serviceViName(detail.title)}</h3>
                  <p className="mt-1 text-sm font-medium text-cobalt/80">{detail.title}</p>
                  {cap && <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">{cap.description}</p>}
                </div>
                <ServiceIllustration service={detail.title} className="max-w-[24rem]" />
              </div>
              <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-6">
                <DetailList heading="Khi nào bạn cần" items={detail.signs} />
                <DetailList heading="LITADA làm gì" items={detail.activities} />
                <DetailList heading="Bạn nhận được" items={detail.outputs} />
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

export function EngagementModelsSection() {
  return (
    <Section
      title="Hình thức hợp tác"
      description="Chọn cách làm việc phù hợp với giai đoạn và nguồn lực của doanh nghiệp. Có thể bắt đầu nhỏ rồi mở rộng."
    >
      <dl className="grid gap-x-10 sm:grid-cols-2">
        {engagementModels.map((model) => (
          <div key={model.title} className="border-t border-rule py-6">
            <dt className="text-lg font-semibold">{model.title}</dt>
            <dd className="mt-1.5 leading-relaxed text-muted">{model.desc}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
