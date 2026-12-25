import { PageHeader } from '@/components/layout/page-header'
import { CoreCapabilitiesSection } from '@/components/sections/core-capabilities-section'
import { CtaBand } from '@/components/sections/cta-band'
import { FaqSection } from '@/components/sections/faq-section'
import { PackagesSection } from '@/components/sections/packages-section'
import { EngagementModelsSection, ServiceDetailsSection } from '@/components/sections/service-details'
import { pageMetadata } from '@/data/seo'
import { getContent, getDictionary, getLocale } from '@/lib/dictionary'

export async function generateMetadata() {
  const t = (await getDictionary()).pages.services
  return pageMetadata({ lang: await getLocale(), page: 'services', title: t.metaTitle, description: t.metaDescription })
}

export default async function ServicesPage() {
  const lang = await getLocale()
  const dict = await getDictionary()
  const t = dict.pages.services
  const content = await getContent()

  return (
    <>
      <PageHeader page='services' title={t.title} intro={t.intro} />
      <CoreCapabilitiesSection
        lang={lang}
        t={dict.capabilities}
        capabilities={content.capabilities}
        layerNames={content.layerNames}
      />
      <ServiceDetailsSection />
      <PackagesSection />
      <EngagementModelsSection />
      <FaqSection items={content.serviceFaqs} description={t.faqDescription} />
      <CtaBand />
    </>
  )
}
