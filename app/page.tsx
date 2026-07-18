import type { Metadata } from "next";
import { AppPromo } from "@/components/home/AppPromo";
import { FinalCTA } from "@/components/home/FinalCTA";
import { Hero } from "@/components/home/Hero";
import { HowItWorksTimeline } from "@/components/home/HowItWorksTimeline";
import { HygieneSafetySection } from "@/components/home/HygieneSafetySection";
import { KeywordServiceSections } from "@/components/home/KeywordServiceSections";
import { LiveExpertsStrip } from "@/components/home/LiveExpertsStrip";
import { PackagesSection } from "@/components/home/PackagesSection";
import { PartnerLogos } from "@/components/home/PartnerLogos";
import { ServicesSection } from "@/components/home/ServicesSection";
import { StatsStrip } from "@/components/home/StatsStrip";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = createPageMetadata({
  title: "24Beauty | Luxury Home Beauty Services Across the UAE",
  description:
    "Book verified female hair, makeup, nails, lashes, facials, skincare, waxing, threading, massage, spa and bridal professionals at your home, hotel, office or villa across the UAE.",
});

export default function HomePage() {
  return (
    <main>
      <StructuredData
        data={breadcrumbSchema([
          { name: "Home", url: siteConfig.url },
        ])}
      />
      <Hero />
      <StatsStrip />
      <LiveExpertsStrip />
      <ServicesSection />
      <KeywordServiceSections />
      <HowItWorksTimeline />
      <HygieneSafetySection />
      <AppPromo />
      <PartnerLogos />
      <PackagesSection />
      <FinalCTA />
    </main>
  );
}
