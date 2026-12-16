import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileBookingBar } from "@/components/booking/MobileBookingBar";
import { WhatsAppFloatingButton } from "@/components/booking/WhatsAppFloatingButton";
import { StructuredData } from "@/components/seo/StructuredData";
import { createPageMetadata } from "@/lib/metadata";
import { localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/schema";

const body = localFont({
  src: "./fonts/hanken-grotesk.woff2",
  weight: "100 900",
  variable: "--font-body",
  display: "swap",
});

const display = localFont({
  src: "./fonts/ysabeau.woff2",
  weight: "1 1000",
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = createPageMetadata({
  title: "HomeSalon24 | 24/7 Home Salon and Beauty Services in the UAE",
  description:
    "Book premium home beauty services across the UAE by WhatsApp. Hair, makeup, nails, lashes, massage, facial, spa and bridal experts available 24/7 subject to availability.",
});

export const viewport: Viewport = { themeColor: "#0e1b4d" };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AE" className={`${body.variable} ${display.variable}`}>
      <body className="antialiased safe-mobile-bottom">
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
