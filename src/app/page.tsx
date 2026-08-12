import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustPillars } from "@/components/TrustPillars";
import { AboutSection } from "@/components/AboutSection";
import { ApproachSection } from "@/components/ApproachSection";
import { ProcessSection } from "@/components/ProcessSection";
import { PartnershipSection } from "@/components/PartnershipSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustPillars />
        <AboutSection />
        <ApproachSection />
        <ProcessSection />
        <PartnershipSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
