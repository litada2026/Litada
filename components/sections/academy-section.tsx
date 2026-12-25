import { AcademyLoop } from "@/components/illustrations";
import { Section } from "@/components/ui/section-heading";
import { getContent, getDictionary, getLocale } from "@/lib/dictionary";

export async function AcademySection() {
  const lang = await getLocale();
  const t = (await getDictionary()).academy;
  const { academyPrograms } = await getContent();

  return (
    <Section
      id="academy"
      title={t.title}
      description={t.description}
      asideExtra={<AcademyLoop lang={lang} />}
    >
      <table className="w-full border-t border-ink text-left">
        <caption className="sr-only">{t.caption}</caption>
        <thead className="sr-only sm:not-sr-only">
          <tr className="border-b border-rule text-sm text-muted">
            <th scope="col" className="py-3 pr-6 font-medium">{t.program}</th>
            <th scope="col" className="hidden py-3 font-medium sm:table-cell">{t.audience}</th>
          </tr>
        </thead>
        <tbody>
          {academyPrograms.map((program) => (
            <tr key={program.title} className="border-b border-rule align-baseline">
              <td className="py-6 pr-6">
                <p className="text-lg font-semibold">{program.title}</p>
                <p className="mt-1 text-muted">{program.description}</p>
                <p className="mt-2 text-sm text-cobalt sm:hidden">{t.for} {program.audienceInline}</p>
              </td>
              <td className="hidden whitespace-nowrap py-6 text-[0.9375rem] sm:table-cell">
                {program.audience}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
