import { Plus } from "lucide-react";

import { Section } from "@/components/ui/section-heading";
import { getContent, getDictionary } from "@/lib/dictionary";

type Faq = { q: string; a: string };

type FaqSectionProps = {
  items?: Faq[];
  title?: string;
  description?: string;
  tone?: "paper" | "wash";
};

/** Without items, shows the general FAQ of the current language. */
export async function FaqSection({ items, title, description, tone = "paper" }: FaqSectionProps) {
  const t = (await getDictionary()).faq;
  const list = items ?? (await getContent()).faqs;

  return (
    <Section id="faq" tone={tone} title={title ?? t.title} description={description ?? t.description}>
      <div className="border-t border-ink">
        {list.map((item) => (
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
