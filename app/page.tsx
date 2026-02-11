import {
  HeroSection,
  LogoStripSection,
  ServicesSection,
  ProcessSection,
  FeaturedCaseStudies,
  TestimonialsSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoStripSection />
      <ServicesSection />
      <ProcessSection />
      <FeaturedCaseStudies />
      <TestimonialsSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
