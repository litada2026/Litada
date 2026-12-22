import Link from "next/link";

import { Section } from "@/components/ui/section-heading";
import { capabilitySlug, customerProblems, serviceViName } from "@/data/site-data";

/**
 * Entry by problem rather than by service name: visitors recognise their own
 * situation first, then see which service addresses it.
 */
export function ProblemsSection() {
  return (
    <Section
      id="van-de"
      layout="stack"
      tone="wash"
      title="Doanh nghiệp bạn đang gặp chuyện gì?"
      description="Chọn tình huống giống doanh nghiệp bạn nhất để xem LITADA giúp được gì."
    >
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {customerProblems.map((item) => {
          const href = item.href ?? `/dich-vu#${capabilitySlug(item.service)}`;
          const label = item.linkLabel ?? serviceViName(item.service);
          return (
            <li key={item.problem}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-2xl border border-rule bg-white p-6 shadow-sm transition-shadow hover:shadow-lg hover:shadow-cobalt/10"
              >
                <p className="text-lg font-semibold leading-snug text-ink">{item.problem}</p>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{item.symptom}</p>
                <p className="mt-5 border-t border-rule pt-4 text-sm text-muted">
                  LITADA giúp qua:{" "}
                  <span className="font-semibold text-cobalt group-hover:underline">{label}</span>
                </p>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-lg font-semibold">Chưa chắc vấn đề nằm ở đâu?</p>
          <p className="mt-1 max-w-[60ch] text-[0.9375rem] leading-relaxed text-white/75">
            Bắt đầu bằng một đợt đánh giá 2 đến 4 tuần (Digital &amp; AI Readiness Sprint). Kết quả cho biết nên
            ưu tiên việc gì trước, tránh đầu tư nhầm chỗ.
          </p>
        </div>
        <Link
          href="/dich-vu#packages"
          className="shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-wash"
        >
          Xem gói đánh giá
        </Link>
      </div>
    </Section>
  );
}
