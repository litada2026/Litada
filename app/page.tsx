import { ArchitectureBlueprints } from "@/components/sections/architecture-blueprints";
import { CtaBand } from "@/components/sections/cta-band";
import { HeroSection } from "@/components/sections/hero-section";
import { IntroVideo } from "@/components/sections/intro-video";
import { HowWeWorkSection } from "@/components/sections/how-we-work-section";
import { ProblemsSection } from "@/components/sections/problems-section";
import { ServicesOverview } from "@/components/sections/services-overview";

export default function Home() {
  return (
    <>
      <IntroVideo />
      <HeroSection />
      <ProblemsSection />
      <ServicesOverview />
      <ArchitectureBlueprints tone="paper" />
      <HowWeWorkSection />
      <CtaBand />
    </>
  );
}
