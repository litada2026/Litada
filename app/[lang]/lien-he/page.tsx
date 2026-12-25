import { PageHeader } from '@/components/layout/page-header'
import { ContactPrepSection } from '@/components/sections/contact-prep'
import { CtaSection } from '@/components/sections/cta-section'
import { FaqSection } from '@/components/sections/faq-section'
import { pageMetadata, site } from '@/data/seo'
import { getContent, getDictionary, getLocale } from '@/lib/dictionary'
import { href } from '@/lib/i18n'

export async function generateMetadata() {
  const t = (await getDictionary()).pages.contact
  return pageMetadata({ lang: await getLocale(), page: 'contact', title: t.metaTitle, description: t.metaDescription })
}

export default async function ContactPage() {
  const lang = await getLocale()
  const t = (await getDictionary()).pages.contact
  const { faqs } = await getContent()

  const faqData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${site.url}${href(lang, 'contact')}#faq`,
    inLanguage: lang,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a }
    }))
  }

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData).replace(/</g, '\\u003c') }}
      />
      <PageHeader page='contact' title={t.title} intro={t.intro} />
      <CtaSection />
      <ContactPrepSection />
      <FaqSection />
    </>
  )
}
