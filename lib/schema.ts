import { siteConfig } from "@/lib/metadata";
import { WHATSAPP_BASE_URL } from "@/lib/whatsapp";

export type FaqItem = {
  question: string;
  answer: string;
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/hero-beauty-service.jpg`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      contactType: "customer service",
      areaServed: "AE",
      availableLanguage: ["English"],
    },
    sameAs: [WHATSAPP_BASE_URL],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      "@type": "ContactAction",
      target: WHATSAPP_BASE_URL,
    },
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "BeautySalon"],
    name: siteConfig.legalName,
    url: siteConfig.url,
    image: `${siteConfig.url}/images/hero-beauty-service.jpg`,
    telephone: siteConfig.phone,
    priceRange: "AED",
    areaServed: {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "AE",
      addressLocality: "Dubai",
      addressRegion: "Dubai",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
  };
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceSchema(name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    areaServed: {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    provider: {
      "@type": "BeautySalon",
      name: siteConfig.name,
      telephone: siteConfig.phone,
      url: siteConfig.url,
    },
  };
}

/** A service offered in one city. Deliberately not a LocalBusiness: there is no branch there. */
export function cityServiceSchema(input: { city: string; areas: string[]; description: string; url: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Home salon in ${input.city}`,
    serviceType: "Home salon and beauty services",
    description: input.description,
    url: input.url,
    areaServed: {
      "@type": "City",
      name: input.city,
      containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
      containsPlace: input.areas.map((name) => ({ "@type": "Place", name })),
    },
    provider: {
      "@type": "BeautySalon",
      name: siteConfig.name,
      telephone: siteConfig.phone,
      url: siteConfig.url,
    },
  };
}
