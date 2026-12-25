import { PackageTimeline } from "@/components/illustrations";
import { Section } from "@/components/ui/section-heading";
import { getContent, getDictionary, getLocale } from "@/lib/dictionary";

export async function PackagesSection() {
  const lang = await getLocale();
  const t = (await getDictionary()).packages;
  const { packages } = await getContent();

  return (
    <Section
      id="packages"
      tone="wash"
      title={t.title}
      description={t.description}
      asideExtra={<PackageTimeline lang={lang} />}
    >
      <ul className="border-t border-ink">
        {packages.map((pkg) => (
          <li
            key={pkg.title}
            className="grid gap-x-10 gap-y-2 border-b border-rule py-8 sm:grid-cols-[9.5rem_minmax(0,1fr)]"
          >
            <p className="text-xl font-semibold text-cobalt">{pkg.duration}</p>
            <div>
              <h3 className="text-xl font-semibold tracking-[-0.01em]">{pkg.title}</h3>
              <p className="mt-1 text-muted">{pkg.description}</p>
              <p className="mt-4 max-w-[62ch] text-[0.9375rem] leading-relaxed">
                <span className="font-semibold">{t.youGet} </span>
                {pkg.deliverables.join(", ")}.
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
