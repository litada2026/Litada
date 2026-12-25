import type { Metadata } from 'next'
import { Be_Vietnam_Pro } from 'next/font/google'

import { ChatWidget } from '@/components/chat/chat-widget'
import { QuickContact } from '@/components/layout/quick-contact'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { site, siteMetadata } from '@/data/seo'
import { contact } from '@/data/site-data'
import { buildKnowledge } from '@/lib/chatbot-knowledge'
import { getContent, getDictionary, getLocale } from '@/lib/dictionary'
import { href, locales } from '@/lib/i18n'
import '../globals.css'

const beVietnam = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-be-vietnam',
  display: 'swap'
})

/** Build sẵn một bản cho mỗi ngôn ngữ; ngôn ngữ không có trong danh sách (/fr...) trả về 404. */
export function generateStaticParams() {
  return locales.map((l) => ({ lang: l }))
}
export const dynamicParams = false

/** Tiêu đề, mô tả, Open Graph chung theo ngôn ngữ. Từng trang bổ sung canonical và hreflang. */
export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getDictionary()
  return siteMetadata(await getLocale(), meta)
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Ngôn ngữ lấy từ đường dẫn: /vi/... hoặc /en/... (proxy.ts đã đổi URL công khai sang dạng này)
  const lang = await getLocale()
  const t = await getDictionary()
  const content = await getContent()
  const homeUrl = `${site.url}${lang === 'vi' ? '' : href(lang, 'home')}`

  /** LITADA là ai, khai báo một lần cho mọi trang (dữ liệu có cấu trúc cho Google). */
  const organization = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon.png`,
        image: `${site.url}/opengraph-image`,
        description: t.meta.siteDescription,
        email: contact.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Ho Chi Minh City',
          addressCountry: 'VN'
        },
        areaServed: { '@type': 'Country', name: 'Vietnam' },
        knowsAbout: content.capabilities.map((cap) => cap.title),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: t.meta.serviceCatalog,
          itemListElement: content.capabilities.map((cap) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: cap.name, description: cap.description }
          }))
        }
      },
      {
        '@type': 'WebSite',
        '@id': `${homeUrl}/#website`,
        url: homeUrl,
        name: site.name,
        inLanguage: lang,
        publisher: { '@id': `${site.url}/#organization` }
      }
    ]
  }

  return (
    <html lang={lang} className={beVietnam.variable} suppressHydrationWarning>
      <body className='flex min-h-screen flex-col font-sans antialiased'>
        <script
          type='application/ld+json'
          // Escape "<" so the JSON can never close the script tag early.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organization).replace(/</g, '\\u003c')
          }}
        />
        <SiteHeader lang={lang} t={{ nav: t.nav, header: t.header }} />
        <main className='flex-1'>{children}</main>
        <SiteFooter />
        <QuickContact />
        <ChatWidget t={t.chat} knowledge={buildKnowledge(lang, content)} />
      </body>
    </html>
  )
}
