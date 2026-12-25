import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import logo from "@/app/public/logo-mark.png";
import { Button } from "@/components/ui/button";
import { getContent, getDictionary, getLocale } from "@/lib/dictionary";
import { href } from "@/lib/i18n";

export async function HeroSection() {
  const lang = await getLocale();
  const t = (await getDictionary()).hero;
  const { heroLayers, heroTags } = await getContent();

  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* Background: soft brand wash, blueprint grid and two blurred glows */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-linear-to-b from-wash via-white to-paper" />
        <div className="bg-grid mask-fade-y absolute inset-0" />
        <div className="absolute -left-40 -top-40 h-128 w-lg rounded-full bg-cobalt/20 blur-3xl" />
        <div className="absolute -right-32 top-24 h-112 w-md rounded-full bg-magenta/20 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-24 lg:pt-24">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-white/80 px-3.5 py-1.5 text-xs font-medium shadow-sm backdrop-blur sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-magenta" />
            Boutique Consulting • Technology • Academy
          </p>

          <h2 className="mt-7 text-5xl font-bold leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Strategy.
            <br />
            Architecture.
            <br />
            <span className="text-gradient-brand">Execution.</span>
          </h2>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            {t.lead}
          </p>

          <div className="mt-9 flex flex-wrap gap-3 sm:gap-4">
            <Button asChild size="lg">
              <Link href={href(lang, "services")}>
                {t.explore} <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="backdrop-blur">
              <Link href={href(lang, "contact")}>{t.contact}</Link>
            </Button>
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:150ms]">
          <div aria-hidden className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-brand opacity-20 blur-2xl" />
          <div className="rounded-4xl border border-white/80 bg-white/80 p-6 shadow-2xl shadow-cobalt/10 backdrop-blur-xl sm:p-8">
            <div className="relative flex items-center justify-center overflow-hidden rounded-3xl bg-linear-to-br from-[#eef0ff] via-[#f3efff] to-[#f8eefd] py-12 sm:py-16">
              <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
              <div aria-hidden className="absolute h-56 w-56 rounded-full bg-violet/25 blur-3xl" />
              <Image
                src={logo}
                alt="LITADA"
                priority
                className="relative h-40 w-40 animate-float drop-shadow-[0_20px_30px_rgb(51_70_240/0.35)] sm:h-52 sm:w-52"
              />
            </div>

            <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {heroLayers.map((item, index) => (
                <li
                  key={item.title}
                  className="rounded-2xl border border-rule/70 bg-white p-4 transition-colors hover:border-cobalt/40"
                >
                  <p className="text-xs font-bold text-cobalt">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-1 font-bold">{item.title}</p>
                  <p className="mt-0.5 text-sm text-muted">{item.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      <div className="border-y border-rule/70 bg-white/70 backdrop-blur">
        <div className="mask-fade-x mx-auto max-w-6xl overflow-hidden py-5">
          <ul className="flex w-max animate-marquee gap-3 pr-3 hover:[animation-play-state:paused]">
            {[...heroTags, ...heroTags].map((tag, i) => (
              <li
                key={`${tag}-${i}`}
                aria-hidden={i >= heroTags.length}
                className="rounded-full border border-rule bg-white px-4 py-2 text-sm font-medium"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
