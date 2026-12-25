"use client";

import { useEffect, useRef, useState } from "react";

import { Section } from "@/components/ui/section-heading";
import type { Capability } from "@/data/content/types";
import { architectureLayers, serviceLayers, type LayerId } from "@/data/site-data";
import type { Dictionary } from "@/dictionaries/vi";
import { fill, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type Props = {
  lang: Locale;
  t: Dictionary["capabilities"];
  capabilities: Capability[];
  layerNames: Record<LayerId, string>;
};

/**
 * The six-layer architecture stack. Layers the active service works on are
 * filled in cobalt, so the reader sees where each service sits in a business.
 */
function LayerStack({ active, lang, t, capabilities, layerNames }: Props & { active: number }) {
  const cap = capabilities[active];
  const layers = serviceLayers[cap.title];
  const list = layerList(layers, layerNames, lang);

  return (
    <figure className="mt-10 hidden lg:block">
      <div className="space-y-1.5">
        {architectureLayers.map((layer) => {
          const on = layers.includes(layer.id);
          return (
            <div
              key={layer.id}
              className={cn(
                "flex items-baseline justify-between rounded-[3px] border px-3.5 py-2.5 text-[0.9375rem] transition-colors duration-200",
                on
                  ? "border-cobalt bg-cobalt text-white"
                  : "border-rule bg-paper text-muted",
              )}
            >
              <span className="font-semibold">{layer.name}</span>
              {layerNames[layer.id] !== layer.name && (
                <span className={cn("text-sm", on ? "text-white/80" : "text-muted/80")}>
                  {layerNames[layer.id]}
                </span>
              )}
            </div>
          );
        })}
      </div>
      <figcaption aria-live="polite" className="mt-4 text-sm leading-relaxed text-muted">
        <span className="font-semibold text-ink">{cap.name}</span> {t.affects}{" "}
        {layers.length === architectureLayers.length ? t.allLayers : fill(t.someLayers, { layers: list })}
      </figcaption>
    </figure>
  );
}

/** Layer names read inside a sentence: lower case in Vietnamese, as written in English. */
function layerList(ids: LayerId[], layerNames: Record<LayerId, string>, lang: Locale) {
  return architectureLayers
    .filter((layer) => ids.includes(layer.id))
    .map((layer) => (lang === "vi" ? layerNames[layer.id].toLowerCase() : layerNames[layer.id]))
    .join(", ");
}

export function CoreCapabilitiesSection(props: Props) {
  const { t, capabilities, layerNames, lang } = props;
  const [active, setActive] = useState(0);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  // Follow the reader: the service crossing the middle of the screen drives the diagram.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <Section
      id="services"
      title={t.title}
      description={t.description}
      asideExtra={<LayerStack {...props} active={active} />}
    >
      <ul className="border-t border-ink">
        {capabilities.map((cap, index) => (
          <li
            key={cap.title}
            ref={(el) => {
              itemRefs.current[index] = el;
            }}
            data-index={index}
            onMouseEnter={() => setActive(index)}
            className={cn(
              "relative grid gap-x-10 gap-y-4 border-b border-rule py-8 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]",
              // Active marker: a cobalt bar in the gutter, desktop only (where the diagram is)
              "lg:before:absolute lg:before:-left-5 lg:before:top-8 lg:before:h-7 lg:before:w-[3px] lg:before:bg-cobalt lg:before:opacity-0 lg:before:transition-opacity lg:before:duration-200",
              active === index && "lg:before:opacity-100",
            )}
          >
            <div>
              <h3
                className={cn(
                  "text-xl font-semibold tracking-[-0.01em] transition-colors duration-200",
                  active === index && "lg:text-cobalt",
                )}
              >
                {cap.name}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{cap.description}</p>
              <p className="mt-3 text-sm text-cobalt lg:hidden">
                {t.layersLabel} {layerList(serviceLayers[cap.title], layerNames, lang)}
              </p>
            </div>
            <ul className="list-disc space-y-1 pl-5 text-[0.9375rem] marker:text-cobalt sm:pt-1">
              {cap.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
