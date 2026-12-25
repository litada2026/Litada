import { Section } from "@/components/ui/section-heading";
import { contact } from "@/data/site-data";
import { getContent, getDictionary } from "@/lib/dictionary";

export async function ContactPrepSection() {
  const t = (await getDictionary()).contactPrep;
  const { contactPrep } = await getContent();

  return (
    <Section
      title={t.title}
      description={t.description}
    >
      <dl className="border-t border-ink">
        {contactPrep.map((item) => (
          <div
            key={item.title}
            className="grid gap-x-10 gap-y-1 border-b border-rule py-5 sm:grid-cols-[14rem_minmax(0,1fr)]"
          >
            <dt className="font-semibold">{item.title}</dt>
            <dd className="leading-relaxed text-muted">{item.desc}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 max-w-[60ch] leading-relaxed">
        {t.attach}{" "}
        <a
          href={`mailto:${contact.email}`}
          className="font-semibold text-cobalt underline underline-offset-4 hover:text-cobalt-deep"
        >
          {contact.email}
        </a>
        .
      </p>
    </Section>
  );
}
