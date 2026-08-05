import type { Metadata } from "next";
import { Jost, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBookingBar } from "@/components/booking/MobileBookingBar";
import { WhatsAppFloatingButton } from "@/components/booking/WhatsAppFloatingButton";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata } from "@/lib/metadata";
import { localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/schema";

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = createPageMetadata({
  title: "HomeSalon24 | 24/7 Home Salon and Beauty Services in the UAE",
  description:
    "Book premium home beauty services across the UAE by WhatsApp. Hair, makeup, nails, lashes, massage, facial, spa and bridal experts available 24/7 subject to availability.",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AE" className={`${jost.variable} ${playfair.variable}`}>
      <body className="body-sans antialiased safe-mobile-bottom">
        <StructuredData data={[organizationSchema(), websiteSchema(), localBusinessSchema()]} />
        <Header />
        {children}
        <Footer />
        <WhatsAppFloatingButton />
        <MobileBookingBar />
      </body>
    </html>
  );
}
