import { ExpertHub } from "@/components/illustrations";
import { Section } from "@/components/ui/section-heading";
import { getContent, getDictionary, getLocale } from "@/lib/dictionary";

export async function ExpertNetworkSection() {
  const lang = await getLocale();
  const t = (await getDictionary()).expertNetwork;
  const { expertNetwork } = await getContent();

  return (
    <Section title={t.title}>
      <p className="max-w-[60ch] text-xl leading-relaxed text-pretty">{expertNetwork.summary}</p>
      <ExpertHub domains={expertNetwork.domains} lang={lang} />
      <p className="mt-8 max-w-[60ch] leading-relaxed text-muted sm:sr-only">
        <span className="font-semibold text-ink">{t.domains} </span>
        {expertNetwork.domains.join(", ")}.
      </p>
    </Section>
  );
}
