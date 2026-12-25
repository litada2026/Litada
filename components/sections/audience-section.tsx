import { Section } from "@/components/ui/section-heading";
import { getContent, getDictionary } from "@/lib/dictionary";

export async function AudienceSection() {
  const t = (await getDictionary()).audience;
  const { audiences } = await getContent();

  return (
    <Section title={t.title}>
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
