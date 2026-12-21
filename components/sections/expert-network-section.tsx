import { ExpertHub } from "@/components/illustrations";
import { Section } from "@/components/ui/section-heading";
import { expertNetwork } from "@/data/site-data";

export function ExpertNetworkSection() {
  return (
    <Section title="Một đầu mối, đúng chuyên gia cho từng phần việc">
      <p className="max-w-[60ch] text-xl leading-relaxed text-pretty">{expertNetwork.summary}</p>
      <ExpertHub domains={expertNetwork.domains} />
      <p className="mt-8 max-w-[60ch] leading-relaxed text-muted sm:sr-only">
        <span className="font-semibold text-ink">Lĩnh vực trong mạng lưới: </span>
        {expertNetwork.domains.join(", ")}.
      </p>
    </Section>
  );
}
