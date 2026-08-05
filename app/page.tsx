import type { Metadata } from "next";
import { FinalCTA } from "@/components/home/FinalCTA";
import { GalleryMosaic } from "@/components/home/GalleryMosaic";
import { Hero } from "@/components/home/Hero";
import { HowItWorksTimeline } from "@/components/home/HowItWorksTimeline";
import { Marquee } from "@/components/home/Marquee";
import { PackagesSection } from "@/components/home/PackagesSection";
import { ResultsGallery } from "@/components/home/ResultsGallery";
import { ServicesSection } from "@/components/home/ServicesSection";
import { StatsStrip } from "@/components/home/StatsStrip";
import { TestimonialsRotator } from "@/components/home/TestimonialsRotator";
import { VideoExperience } from "@/components/home/VideoExperience";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata, siteConfig } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = createPageMetadata({
  title: "HomeSalon24 | Luxury Home Beauty Services Across the UAE",
  description:
    "Book verified female hair, makeup, nails, lashes, facials, skincare, waxing, threading, massage, spa and bridal professionals at your home, hotel, office or villa across the UAE.",
});

const serviceMarquee = [
  "Hair",
  "Makeup",
  "Nails",
  "Lashes",
  "Massage",
  "Facials",
  "Bridal",
  "Spa",
  "Dubai",
  "Abu Dhabi",
  "Sharjah",
  "24/7",
];

const bookingMarquee = [
  "Book in 60 seconds",
  "Pay securely with Ziina",
  "Cards · Apple Pay · Google Pay",
  "Free cancellation up to 4h before",
  "Licensed professionals",
];

export default function HomePage() {
  return (
    <main>
      <StructuredData data={breadcrumbSchema([{ name: "Home", url: siteConfig.url }])} />
      <Hero />
      <ServicesSection />
      <Marquee items={serviceMarquee} />
      <StatsStrip />
      <VideoExperience />
      <ResultsGallery />
      <GalleryMosaic />
      <Marquee items={bookingMarquee} reverse dark />
      <HowItWorksTimeline />
      <PackagesSection />
      <TestimonialsRotator />
      <FinalCTA />
    </main>
  );
}
