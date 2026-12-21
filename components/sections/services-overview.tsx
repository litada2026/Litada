import Link from "next/link";

import { Section } from "@/components/ui/section-heading";
import { capabilities, capabilitySlug } from "@/data/site-data";

/** Home page summary of the six services, each linking to its detail on /dich-vu. */
export function ServicesOverview() {
  return (
    <Section
      title="Sáu mảng tư vấn chuyển đổi số"
      description="Từ chiến lược đến kiến trúc, quản trị dự án và triển khai hệ thống."
    >
      <ul className="grid gap-x-10 sm:grid-cols-2">
        {capabilities.map((cap) => (
          <li key={cap.title} className="border-t border-rule">
            <Link
              href={`/dich-vu#${capabilitySlug(cap.title)}`}
              className="group block py-6"
            >
              <h3 className="text-lg font-semibold group-hover:text-cobalt group-hover:underline group-hover:underline-offset-4">
                {cap.title}
              </h3>
              <p className="mt-1.5 leading-relaxed text-muted">{cap.description}</p>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/dich-vu"
        className="mt-6 inline-block font-semibold text-cobalt underline underline-offset-4 hover:text-cobalt-deep"
      >
        Xem chi tiết dịch vụ và các gói
      </Link>
    </Section>
  );
}
