import { Section } from "@/components/ui/section-heading";
import { workStepIcons } from "@/data/site-data";
import { getContent, getDictionary } from "@/lib/dictionary";

export async function HowWeWorkSection() {
  const t = (await getDictionary()).howWeWork;
  const { workSteps } = await getContent();
  const steps = workSteps.map((step, index) => ({ ...step, icon: workStepIcons[index] }));

  return (
    <Section
      id="process"
      layout="stack"
      tone="wash"
      title={
        <>
          {t.titleStart} <span className="text-gradient-brand">{t.titleAccent}</span>
        </>
      }
      description={t.description}
    >
      <div className="relative">
        {/* Connector: vertical on mobile, horizontal through the icon centres on desktop */}
        <span
          aria-hidden
          className="absolute bottom-8 left-8 top-8 w-0.5 -translate-x-1/2 bg-linear-to-b from-cobalt via-violet to-magenta lg:hidden"
        />
        <span
          aria-hidden
          className="absolute left-[8.33%] right-[8.33%] top-8 hidden h-0.5 -translate-y-1/2 bg-gradient-brand lg:block"
        />

        <ol className="relative grid gap-8 lg:grid-cols-6 lg:gap-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="group flex items-start gap-5 lg:flex-col lg:items-center lg:text-center"
            >
              <span className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-cobalt shadow-lg shadow-cobalt/10 ring-1 ring-cobalt/15 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-gradient-brand group-hover:text-white group-hover:ring-transparent motion-reduce:group-hover:translate-y-0">
                <step.icon aria-hidden className="h-7 w-7" />
              </span>
              <div className="pt-1.5 lg:pt-5">
                <p className="text-xs font-bold text-cobalt/70">{t.step} {index + 1}</p>
                <p className="mt-1 text-lg font-bold">{step.title}</p>
                <p className="mt-1 text-[0.9375rem] text-muted">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
