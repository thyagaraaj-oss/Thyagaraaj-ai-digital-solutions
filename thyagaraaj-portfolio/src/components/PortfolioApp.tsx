"use client";

import { useState } from "react";
import ParticleBackground from "@/components/ParticleBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import PaymentCalculator from "@/components/PaymentCalculator";
import PaymentMilestones from "@/components/PaymentMilestones";
import GlobalPayments from "@/components/GlobalPayments";
import ProjectsSection from "@/components/ProjectsSection";
import TechStackSection from "@/components/TechStackSection";
import AboutSection from "@/components/AboutSection";
import RequirementsForm from "@/components/RequirementsForm";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import AIAssistantWidget from "@/components/AIAssistantWidget";

export default function PortfolioApp() {
  const [prefilledService, setPrefilledService] = useState<string | undefined>();
  const [prefilledBudget, setPrefilledBudget] = useState<string | undefined>();
  const [prefillVersion, setPrefillVersion] = useState(0);

  const jumpToEnquiry = (serviceLabel?: string, budgetLabel?: string) => {
    if (serviceLabel) setPrefilledService(serviceLabel);
    if (budgetLabel) setPrefilledBudget(budgetLabel);
    setPrefillVersion((v) => v + 1);

    const target = document.getElementById("requirements");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#071426] text-white">
      <ParticleBackground />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection
          onSelectServiceForEnquiry={(serviceLabel) => jumpToEnquiry(serviceLabel)}
        />
        <PaymentCalculator
          onApplyEstimateToEnquiry={(serviceLabel, budgetLabel) =>
            jumpToEnquiry(serviceLabel, budgetLabel)
          }
        />
        <PaymentMilestones />
        <GlobalPayments />
        <ProjectsSection />
        <TechStackSection />
        <AboutSection />
        <RequirementsForm
          prefilledService={prefilledService}
          prefilledBudget={prefilledBudget}
          prefillVersion={prefillVersion}
        />
        <ContactSection
          onBookConsultation={() => jumpToEnquiry("Book a Consultation")}
        />
      </main>
      <Footer />
      <AIAssistantWidget />
    </div>
  );
}
