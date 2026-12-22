import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ServiceIllustration } from "@/components/service-illustrations";
import { Section } from "@/components/ui/section-heading";
import { capabilities, capabilitySlug } from "@/data/site-data";

/** Home page summary of the six services, each card linking to its detail on /dich-vu. */
export function ServicesOverview() {
  return (
    <Section
      layout="stack"
      title={
        <>
          Sáu mảng tư vấn chuyển đổi số. Một mục tiêu:{" "}
          <span className="text-gradient-brand">kết quả thật.</span>
        </>
      }
      description="Bắt đầu từ bài toán kinh doanh, xác định kiến trúc phù hợp và đồng hành đến triển khai. Tư vấn gắn với quản trị, công nghệ và năng lực đội ngũ."
    >
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((cap) => (
          <li key={cap.title}>
            <Link
              href={`/dich-vu#${capabilitySlug(cap.title)}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-rule/80 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-cobalt/30 hover:shadow-xl hover:shadow-cobalt/10 motion-reduce:hover:translate-y-0"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-brand transition-transform duration-500 group-hover:scale-x-100"
              />
              <ServiceIllustration service={cap.title} className="mb-6" />
              <h3 className="text-xl font-bold tracking-[-0.01em]">{cap.vi}</h3>
              <p className="mt-1 text-sm font-medium text-cobalt/80">{cap.title}</p>
              <p className="mt-2 leading-relaxed text-muted">{cap.description}</p>
              <ul className="mt-5 space-y-2 border-t border-rule/60 pt-5 text-[0.9375rem] text-muted">
                {cap.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-brand" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.9375rem] font-semibold text-cobalt">
                Xem chi tiết
                <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
