import type { MetadataRoute } from 'next'

import { isIndexed, site } from '@/data/seo'
import { href, locales, pageKeys, type PageKey } from '@/lib/i18n'

/** Chỉ liệt kê các ngôn ngữ được lập chỉ mục (xem englishPublished trong lib/i18n.ts). */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const indexed = locales.filter(isIndexed)
  const url = (path: string) => (path === '/' ? site.url : `${site.url}${path}`)
  const alternates = (page: PageKey) =>
    indexed.length > 1 ? { languages: Object.fromEntries(indexed.map((l) => [l, url(href(l, page))])) } : undefined

  return indexed.flatMap((lang) =>
    pageKeys.map((page) => ({
      url: url(href(lang, page)),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: page === 'home' ? 1 : 0.8,
      alternates: alternates(page)
    }))
  )
}
