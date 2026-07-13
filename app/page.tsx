import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import CabinetSection from "@/components/CabinetSection";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import WhyUsSection from "@/components/WhyUsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaSection from "@/components/CtaSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <CabinetSection />
      <ServicesSection />
      <ProcessSection />
      <WhyUsSection />
      <TestimonialsSection />
      <CtaSection />
      <ContactSection />
    </>
  );
}
