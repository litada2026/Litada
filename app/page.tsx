import { AudienceSection } from "@/components/sections/audience-section";
import { CtaBand } from "@/components/sections/cta-band";
import { HeroSection } from "@/components/sections/hero-section";
import { HowWeWorkSection } from "@/components/sections/how-we-work-section";
import { ServicesOverview } from "@/components/sections/services-overview";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <HowWeWorkSection />
      <AudienceSection />
      <CtaBand />
    </>
  );
}
