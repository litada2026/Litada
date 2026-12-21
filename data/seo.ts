import type { Metadata } from "next";

/** Site-wide SEO values shared by metadata, sitemap, robots and structured data. */
export const site = {
  url: "https://litada.com",
  name: "LITADA Consulting",
  title: "LITADA Consulting | Tư vấn chuyển đổi số, kiến trúc doanh nghiệp, PMO và AI",
  description:
    "Công ty tư vấn chuyển đổi số tại TP.HCM: kiến trúc doanh nghiệp, PMO, AI, ERP và omnichannel cho doanh nghiệp và SME, kèm đào tạo thực chiến LITADA Academy.",
  locale: "vi_VN",
};

/** The generated share image (app/opengraph-image.tsx). */
const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "LITADA Consulting: Strategy. Architecture. Execution.",
};

/** Every route, for the sitemap. Keep in step with the pages under app/. */
export const routes = ["/", "/dich-vu", "/giai-phap", "/academy", "/ve-litada", "/lien-he"];

/**
 * Metadata for an inner page. Next.js replaces (does not merge) the parent's
 * openGraph object, so every page restates siteName, locale and type.
 */
export function pageMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: site.name,
      locale: site.locale,
      title: `${title} | ${site.name}`,
      description,
      // The file-based image in app/ is not inherited once openGraph is overridden.
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [shareImage],
    },
  };
}
