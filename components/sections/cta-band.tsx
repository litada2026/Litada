import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getContent, getDictionary, getLocale } from "@/lib/dictionary";
import { href } from "@/lib/i18n";

/** Closing call to action on every page except the contact page itself. */
export async function CtaBand() {
  const lang = await getLocale();
  const t = (await getDictionary()).ctaBand;
  const { contactSteps } = await getContent();

  return (
    <section className="bg-gradient-brand text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:px-8 sm:py-20 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[2.75rem]">
            {t.title}
          </h2>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-white/85">
            {t.text}
          </p>
          <ol className="mt-8 grid gap-5 sm:grid-cols-3 sm:gap-6">
            {contactSteps.map((step, index) => (
              <li key={step.title} className="border-t border-white/30 pt-3">
                <p className="text-sm font-semibold">
                  {index + 1}. {step.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-white/75">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
        <Button asChild size="lg" variant="white" className="shrink-0">
          <Link href={href(lang, "contact")}>{t.button}</Link>
        </Button>
      </div>
    </section>
  );
}
