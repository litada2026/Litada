import { Plus } from "lucide-react";

import { Section } from "@/components/ui/section-heading";
import { faqs } from "@/data/site-data";

export function FaqSection() {
  return (
    <Section
      id="faq"
      title="Câu hỏi thường gặp"
      description="Những điều doanh nghiệp thường muốn biết trước buổi trao đổi đầu tiên."
    >
      <div className="border-t border-ink">
        {faqs.map((item) => (
          <details key={item.q} className="group border-b border-rule">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {item.q}
              <Plus
                aria-hidden
                className="mt-1 h-5 w-5 shrink-0 text-cobalt transition-transform duration-200 group-open:rotate-45"
              />
            </summary>
            <p className="max-w-[62ch] pb-6 leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
