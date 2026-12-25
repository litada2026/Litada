import { PageHeader } from '@/components/layout/page-header'
import { PrinciplesSection, ProcessDetailsSection } from '@/components/sections/about-details'
import { AudienceSection } from '@/components/sections/audience-section'
import { CtaBand } from '@/components/sections/cta-band'
import { ExpertNetworkSection } from '@/components/sections/expert-network-section'
import { HowWeWorkSection } from '@/components/sections/how-we-work-section'
import { pageMetadata } from '@/data/seo'
import { getDictionary, getLocale } from '@/lib/dictionary'

export async function generateMetadata() {
  const t = (await getDictionary()).pages.about
  return pageMetadata({ lang: await getLocale(), page: 'about', title: t.metaTitle, description: t.metaDescription })
}

export default async function AboutPage() {
  const t = (await getDictionary()).pages.about

  return (
    <>
      <PageHeader page='about' title={t.title} intro={t.intro} />
      <PrinciplesSection />
      <HowWeWorkSection />
      <ProcessDetailsSection />
      <ExpertNetworkSection />
      <AudienceSection />
      <CtaBand />
    </>
  )
}
