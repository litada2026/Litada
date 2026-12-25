import { SolutionsDiagram } from "@/components/illustrations";
import { Section } from "@/components/ui/section-heading";
import { getContent, getDictionary, getLocale } from "@/lib/dictionary";

export async function SolutionsSection() {
  const lang = await getLocale();
  const t = (await getDictionary()).solutions;
  const { solutionPillars } = await getContent();

  return (
    <Section
      id="solutions"
      layout="stack"
      tone="ink"
      title={t.title}
      description={t.description}
    >
      <SolutionsDiagram lang={lang} />

      {/* On small screens the diagram is too dense; the same split is stated in words. */}
      <div className="grid gap-px overflow-hidden rounded-[3px] bg-white/15 text-[0.9375rem] md:hidden">
        <div className="bg-ink p-5">
          <p className="font-semibold">{t.litadaTitle}</p>
          <p className="mt-1.5 leading-relaxed text-white/70">
            {t.litadaText}
          </p>
        </div>
        <div className="bg-ink p-5">
          <p className="font-semibold">{t.partnerTitle}</p>
          <p className="mt-1.5 leading-relaxed text-white/70">
            {t.partnerText}
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-x-[5%]">
        {solutionPillars.map((pillar) => (
          <div key={pillar.title} className="border-t border-white/20 pt-5">
            {/* The diagram already names each column on wide screens */}
            <h3 className="mb-2 text-xl font-semibold tracking-[-0.015em] md:sr-only">{pillar.title}</h3>
            <p className="max-w-[38ch] leading-relaxed text-white/70">{pillar.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
