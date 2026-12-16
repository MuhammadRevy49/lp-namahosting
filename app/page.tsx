import { HeroSection } from "@/components/sections/home/HeroSection";
import { PartnersSection } from "@/components/sections/home/PartnersSection";
import { ServicesSection } from "@/components/sections/home/ServicesSection";
import { WhyUsSection } from "@/components/sections/home/WhyUsSection";
import { PromoSection } from "@/components/sections/home/PromoSection";
import { CtaSection } from "@/components/sections/home/CtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhyUsSection />
      <ServicesSection />
      <PromoSection />
      <PartnersSection />
      <CtaSection />
    </>
  );
}
