import Link from "next/link";

import { Section } from "@/components/ui/section-heading";
import { capabilitySlug } from "@/data/site-data";
import { getContent, getDictionary, getLocale } from "@/lib/dictionary";
import { href } from "@/lib/i18n";

/**
 * Entry by problem rather than by service name: visitors recognise their own
 * situation first, then see which service addresses it.
 */
export async function ProblemsSection() {
  const lang = await getLocale();
  const t = (await getDictionary()).problems;
  const { customerProblems, capabilities } = await getContent();
  const serviceName = (id: string) => capabilities.find((cap) => cap.title === id)?.name ?? id;

  return (
    <Section
      id="van-de"
      layout="stack"
      tone="wash"
      title={t.title}
      description={t.description}
    >
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {customerProblems.map((item) => {
          const link = item.link
            ? href(lang, item.link.page)
            : href(lang, "services", capabilitySlug(item.service));
          const label = item.link?.label ?? serviceName(item.service);
          return (
            <li key={item.problem}>
              <Link
                href={link}
                className="group flex h-full flex-col rounded-2xl border border-rule bg-white p-6 shadow-sm transition-shadow hover:shadow-lg hover:shadow-cobalt/10"
              >
                <p className="text-lg font-semibold leading-snug text-ink">{item.problem}</p>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{item.symptom}</p>
                <p className="mt-5 border-t border-rule pt-4 text-sm text-muted">
                  {t.helpVia}{" "}
                  <span className="font-semibold text-cobalt group-hover:underline">{label}</span>
                </p>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-lg font-semibold">{t.unsureTitle}</p>
          <p className="mt-1 max-w-[60ch] text-[0.9375rem] leading-relaxed text-white/75">
            {t.unsureText}
          </p>
        </div>
        <Link
          href={href(lang, "services", "packages")}
          className="shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-wash"
        >
          {t.unsureCta}
        </Link>
      </div>
    </Section>
  );
}
