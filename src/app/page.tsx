import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/landing/hero";
import {
  BenefitsSection,
  BrandSection,
  FaqSection,
  HowItWorksSection,
  LaunchGuidePreview,
  PlansSection,
} from "@/components/landing/sections";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BenefitsSection />
        <HowItWorksSection />
        <PlansSection />
        <BrandSection />
        <LaunchGuidePreview />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
