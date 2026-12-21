import { Section } from "@/components/ui/section-heading";
import { audiences } from "@/data/site-data";

export function AudienceSection() {
  return (
    <Section title="Chúng tôi làm việc với ai">
      <dl className="grid gap-x-10 sm:grid-cols-2">
        {audiences.map((item) => (
          <div key={item.title} className="border-t border-rule py-5">
            <dt className="text-lg font-semibold">{item.title}</dt>
            <dd className="mt-1 text-muted">{item.desc}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
