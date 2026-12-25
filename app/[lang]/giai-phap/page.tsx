import { PageHeader } from '@/components/layout/page-header'
import { ArchitectureBlueprints } from '@/components/sections/architecture-blueprints'
import { CtaBand } from '@/components/sections/cta-band'
import {
  ResponsibilitySection,
  SolutionDetailsSection,
  VendorSelectionSection
} from '@/components/sections/solution-details'
import { SolutionsSection } from '@/components/sections/solutions-section'
import { pageMetadata } from '@/data/seo'
import { getDictionary, getLocale } from '@/lib/dictionary'

export async function generateMetadata() {
  const t = (await getDictionary()).pages.solutions
  return pageMetadata({ lang: await getLocale(), page: 'solutions', title: t.metaTitle, description: t.metaDescription })
}

export default async function SolutionsPage() {
  const lang = await getLocale()
  const dict = await getDictionary()
  const t = dict.pages.solutions

  return (
    <>
      <PageHeader page='solutions' title={t.title} intro={t.intro} />
      <SolutionsSection />
      <ArchitectureBlueprints tone='paper' lang={lang} t={dict.blueprints} />
      <SolutionDetailsSection />
      <ResponsibilitySection />
      <VendorSelectionSection />
      <CtaBand />
    </>
  )
}
