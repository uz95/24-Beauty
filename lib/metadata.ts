import type { Metadata } from "next";

// Search engines are told one address for every page. On Vercel this is the
// project's live address: the .vercel.app one until a custom domain is
// connected, then the custom domain from the next deployment.
const liveHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  name: "HomeSalon24",
  legalName: "HomeSalon24 Home Service Salon UAE",
  url: liveHost ? `https://${liveHost}` : "https://homesalon24.ae",
  phone: "+971522031830",
  description:
    "24/7 home salon and beauty services across the UAE, including hair, makeup, nails, lashes, massage, facial, spa and bridal appointments.",
};

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
};

export function createPageMetadata({
  title,
  description,
  path = "/",
  image = "/images/hero-beauty-service.jpg",
}: MetadataInput): Metadata {
  const canonical = new URL(path, siteConfig.url).toString();
  return {
    metadataBase: new URL(siteConfig.url),
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: siteConfig.name,
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      locale: "en_AE",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
