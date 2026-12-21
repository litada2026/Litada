import Link from "next/link";
import type { ReactNode } from "react";

import { site } from "@/data/seo";

type PageHeaderProps = {
  /** Breadcrumb label for this page, e.g. "Dịch vụ". */
  crumb: string;
  path: string;
  title: ReactNode;
  intro: ReactNode;
};

/** Top of every inner page: breadcrumb, the page's one h1 and a short intro. */
export function PageHeader({ crumb, path, title, intro }: PageHeaderProps) {
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Trang chủ", item: site.url },
      { "@type": "ListItem", position: 2, name: crumb, item: `${site.url}${path}` },
    ],
  };

  return (
    <header className="mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="text-[0.9375rem] text-muted">
        <Link href="/" className="hover:text-ink hover:underline">
          Trang chủ
        </Link>
        <span aria-hidden className="mx-2">/</span>
        <span aria-current="page" className="text-ink">
          {crumb}
        </span>
      </nav>
      <h1 className="mt-6 max-w-4xl text-[clamp(2.25rem,5.5vw,4rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-balance">
        {title}
      </h1>
      <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted text-pretty">{intro}</p>
    </header>
  );
}
