import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PainPointsSection from "@/components/PainPointsSection";
import FreeReportSection from "@/components/FreeReportSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ServicesSection from "@/components/ServicesSection";
import FinalCtaSection from "@/components/FinalCtaSection";
import FooterSection from "@/components/FooterSection";
import LeadPopup from "@/components/LeadPopup";

const Index = () => {
  const [popupOpen, setPopupOpen] = useState(false);
  const openPopup = () => setPopupOpen(true);

  return (
    <div className="bg-mystic-gradient min-h-screen">
      <Navbar onCtaClick={openPopup} />
      <main>
        <HeroSection onCtaClick={openPopup} />
        <PainPointsSection onCtaClick={openPopup} />
        <FreeReportSection onCtaClick={openPopup} />
        <HowItWorksSection />
        <AboutSection onCtaClick={openPopup} />
        <TestimonialsSection />
        <ServicesSection />
        <FinalCtaSection onCtaClick={openPopup} />
      </main>
      <FooterSection />
      <LeadPopup open={popupOpen} onOpenChange={setPopupOpen} />
    </div>
  );
};

export default Index;
