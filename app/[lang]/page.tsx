import { ArchitectureBlueprints } from '@/components/sections/architecture-blueprints'
import { CtaBand } from '@/components/sections/cta-band'
import { HeroSection } from '@/components/sections/hero-section'
import { HowWeWorkSection } from '@/components/sections/how-we-work-section'
import { IntroVideo } from '@/components/sections/intro-video'
import { ProblemsSection } from '@/components/sections/problems-section'
import { ServicesOverview } from '@/components/sections/services-overview'
import { pageMetadata } from '@/data/seo'
import { getContent, getDictionary, getLocale } from '@/lib/dictionary'

export async function generateMetadata() {
  const { meta } = await getDictionary()
  return pageMetadata({
    lang: await getLocale(),
    page: 'home',
    absoluteTitle: meta.siteTitle,
    description: meta.siteDescription
  })
}

export default async function Home() {
  const lang = await getLocale()
  const t = await getDictionary()
  const { heroLayers, layerNames, capabilities, workSteps, expertNetwork } = await getContent()

  return (
    <>
      <IntroVideo
        lang={lang}
        t={t.video}
        content={{ heroLayers, layerNames, capabilities, workSteps, expertNetwork }}
      />
      <HeroSection />
      <ProblemsSection />
      <ServicesOverview />
      <ArchitectureBlueprints tone='paper' lang={lang} t={t.blueprints} />
      <HowWeWorkSection />
      <CtaBand />
    </>
  )
}
