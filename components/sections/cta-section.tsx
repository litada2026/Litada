import { ContactForm } from "@/components/sections/contact-form";
import { contact } from "@/data/site-data";
import { getContent, getDictionary, getLocale } from "@/lib/dictionary";

export async function CtaSection() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const t = dict.ctaSection;
  const { contactSteps, location, capabilities } = await getContent();

  return (
    <section id="contact" className="bg-gradient-brand text-white">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 className="text-[2.25rem] font-semibold leading-[1.1] tracking-[-0.03em] text-balance sm:text-[3rem]">
            {t.title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/85">
            {t.text}
          </p>

          <ol className="mt-8 space-y-5">
            {contactSteps.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-x-3">
                <span className="text-xl font-semibold tabular-nums text-white/60">{index + 1}</span>
                <div>
                  <p className="font-semibold">{step.title}</p>
                  <p className="mt-0.5 text-[0.9375rem] leading-relaxed text-white/75">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 space-y-1.5 border-t border-white/30 pt-5 text-[0.9375rem] text-white/80">
            <p>
              {t.orEmail}{" "}
              <a href={`mailto:${contact.email}`} className="font-semibold text-white underline underline-offset-4">
                {contact.email}
              </a>
            </p>
            {contact.phone && (
              <p>
                {t.phone}{" "}
                <a href={`tel:${contact.phone}`} className="font-semibold text-white underline underline-offset-4">
                  {contact.phone}
                </a>
              </p>
            )}
            {contact.zalo && lang === "vi" && (
              <p>
                {t.zalo}{" "}
                <a
                  href={`https://zalo.me/${contact.zalo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white underline underline-offset-4"
                >
                  {t.zaloText}
                </a>
              </p>
            )}
            <p>{location}</p>
          </div>
        </div>

        <ContactForm lang={lang} t={dict.contactForm} serviceNames={capabilities.map((cap) => cap.name)} />
      </div>
    </section>
  );
}
