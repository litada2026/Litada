import type { Metadata } from 'next'

import type { Dictionary } from '@/dictionaries/vi'
import { defaultLocale, englishPublished, href, localeInfo, locales, type Locale, type PageKey } from '@/lib/i18n'

/** Giá trị SEO dùng chung cho metadata, sitemap, robots và dữ liệu có cấu trúc. */
export const site = {
  url: 'https://litada.com',
  name: 'LITADA Consulting'
}

/** Ảnh chia sẻ do app/[lang]/opengraph-image.tsx tạo, mỗi ngôn ngữ một địa chỉ. */
function shareImage(lang: Locale) {
  return {
    // ?v= changes whenever the card's design changes, so Zalo and Facebook fetch the new picture instead of a cached one.
    url: `${lang === defaultLocale ? '' : `/${lang}`}/opengraph-image?v=2`,
    width: 1200,
    height: 630,
    alt:
      lang === defaultLocale
        ? 'LITADA Consulting: chọn đúng công nghệ, triển khai đúng cách, không lãng phí ngân sách.'
        : 'LITADA Consulting: the right technology, built the right way, without wasted budget.'
  }
}

/** Ngôn ngữ này có được Google lập chỉ mục không (tiếng Anh chờ duyệt bản dịch). */
export const isIndexed = (lang: Locale) => lang === defaultLocale || englishPublished

/**
 * Địa chỉ của cùng một trang ở mọi ngôn ngữ, cho thẻ hreflang.
 * Bản chưa công khai không được liệt kê, để Google không theo sang trang noindex.
 */
function languageAlternates(page: PageKey) {
  const languages: Record<string, string> = {}
  for (const lang of locales) {
    if (isIndexed(lang)) languages[lang] = href(lang, page)
  }
  languages['x-default'] = href(defaultLocale, page)
  return languages
}

/**
 * Metadata của một trang. Next.js thay hẳn (không gộp) openGraph của layout,
 * nên mỗi trang khai báo lại siteName, locale và type.
 */
export function pageMetadata({
  lang,
  page,
  title,
  absoluteTitle,
  description
}: {
  lang: Locale
  page: PageKey
  /** Tiêu đề trang; layout thêm " | LITADA Consulting" phía sau. */
  title?: string
  /** Dùng thay title khi không muốn thêm hậu tố, ví dụ ở trang chủ. */
  absoluteTitle?: string
  description: string
}): Metadata {
  const path = href(lang, page)
  const fullTitle = absoluteTitle ?? `${title} | ${site.name}`
  const images = [shareImage(lang)]

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path, languages: languageAlternates(page) },
    openGraph: {
      type: 'website',
      url: path,
      siteName: site.name,
      locale: localeInfo[lang].ogLocale,
      alternateLocale: locales.filter((l) => l !== lang && isIndexed(l)).map((l) => localeInfo[l].ogLocale),
      title: fullTitle,
      description,
      images
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images
    },
    robots: isIndexed(lang) ? { index: true, follow: true } : { index: false, follow: true }
  }
}

/** Metadata chung của site cho layout, theo ngôn ngữ. */
export function siteMetadata(lang: Locale, meta: Dictionary['meta']): Metadata {
  return {
    metadataBase: new URL(site.url),
    title: { default: meta.siteTitle, template: `%s | ${site.name}` },
    description: meta.siteDescription,
    applicationName: site.name,
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: localeInfo[lang].ogLocale,
      title: meta.siteTitle,
      description: meta.siteDescription
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.siteTitle,
      description: meta.siteDescription
    },
    robots: isIndexed(lang) ? { index: true, follow: true } : { index: false, follow: true }
  }
}
