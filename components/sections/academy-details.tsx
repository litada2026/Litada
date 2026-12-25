import { Section } from "@/components/ui/section-heading";
import { getContent, getDictionary } from "@/lib/dictionary";

/** What each Academy program covers and what learners take away. */
export async function ProgramDetailsSection() {
  const dict = await getDictionary();
  const t = dict.programDetails;
  const { programDetails } = await getContent();

  return (
    <Section
      tone="wash"
      title={t.title}
      description={t.description}
    >
      <div className="space-y-14">
        {programDetails.map((program) => (
          <article key={program.title} className="border-t border-ink pt-6">
            <h3 className="text-2xl font-semibold tracking-[-0.015em]">{program.title}</h3>
            <p className="mt-1.5 text-cobalt">{dict.academy.for} {program.learners}</p>
            <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-10">
              <div>
                <h4 className="font-semibold">{t.modules}</h4>
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-cobalt">
                  {program.modules.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-rule pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                <h4 className="font-semibold">{t.outcome}</h4>
                <p className="mt-3 leading-relaxed">{program.outcome}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export async function CourseFormatsSection() {
  const t = (await getDictionary()).courseFormats;
  const { courseFormats } = await getContent();

  return (
    <Section
      title={t.title}
      description={t.description}
    >
      <dl className="border-t border-ink">
        {courseFormats.map((format) => (
          <div
            key={format.title}
            className="grid gap-x-10 gap-y-1 border-b border-rule py-6 sm:grid-cols-[14rem_minmax(0,1fr)]"
          >
            <dt className="text-lg font-semibold">{format.title}</dt>
            <dd className="leading-relaxed text-muted">{format.desc}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
