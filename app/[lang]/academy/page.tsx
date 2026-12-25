import { PageHeader } from '@/components/layout/page-header'
import { CourseFormatsSection, ProgramDetailsSection } from '@/components/sections/academy-details'
import { AcademySection } from '@/components/sections/academy-section'
import { CtaBand } from '@/components/sections/cta-band'
import { FaqSection } from '@/components/sections/faq-section'
import { pageMetadata } from '@/data/seo'
import { getContent, getDictionary, getLocale } from '@/lib/dictionary'

export async function generateMetadata() {
  const t = (await getDictionary()).pages.academy
  return pageMetadata({ lang: await getLocale(), page: 'academy', title: t.metaTitle, description: t.metaDescription })
}

export default async function AcademyPage() {
  const t = (await getDictionary()).pages.academy
  const { academyFaqs } = await getContent()

  return (
    <>
      <PageHeader page='academy' title={t.title} intro={t.intro} />
      <AcademySection />
      <ProgramDetailsSection />
      <CourseFormatsSection />
      <FaqSection items={academyFaqs} tone='wash' description={t.faqDescription} />
      <CtaBand />
    </>
  )
}
