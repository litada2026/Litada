import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Extra content under the heading in the left column, e.g. a diagram. */
  asideExtra?: ReactNode;
  /** "aside" puts the heading in a left column beside the content; "stack" puts it above. */
  layout?: "aside" | "stack";
  tone?: "paper" | "wash" | "ink";
  /** 1 only for the first section of a page, which then carries the page's h1. */
  headingLevel?: 1 | 2;
  /** "center" centres the heading block (stack layout only), e.g. above a full-width video. */
  align?: "left" | "center";
  /** Replaces the default heading size, e.g. for the home page's h1. */
  titleClassName?: string;
  children: ReactNode;
};

/**
 * Shared page section: a ruled top edge, a left-aligned heading and the content.
 * Every section uses the same 4/8 column split so the page reads like one document.
 */
export function Section({
  id,
  title,
  description,
  asideExtra,
  layout = "aside",
  tone = "paper",
  headingLevel = 2,
  align = "left",
  titleClassName,
  children,
}: SectionProps) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const aside = layout === "aside";
  const ink = tone === "ink";
  const centered = !aside && align === "center";

  return (
    <section
      id={id}
      className={cn(
        tone === "paper" && "border-t border-rule",
        tone === "wash" && "border-t border-rule bg-tint-brand",
        ink && "bg-ink text-white",
      )}
    >
      <div
        className={cn(
          "mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24",
          aside && "grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16",
        )}
      >
        <div
          className={cn(
            aside ? "lg:sticky lg:top-28 lg:self-start" : "mb-12 max-w-2xl",
            centered && "mx-auto max-w-4xl text-center",
          )}
        >
          <Heading
            className={cn(
              "font-semibold text-balance",
              titleClassName ?? "text-[1.75rem] leading-[1.2] tracking-[-0.02em] sm:text-[2.125rem]",
            )}
          >
            {title}
          </Heading>
          {description && (
            <p
              className={cn(
                "mt-4 max-w-[46ch] leading-relaxed text-pretty",
                centered && "mx-auto",
                ink ? "text-white/70" : "text-muted",
              )}
            >
              {description}
            </p>
          )}
          {asideExtra}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}
