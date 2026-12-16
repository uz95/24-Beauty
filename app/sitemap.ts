import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/metadata";

const routes = [
  "/",
  "/book",
  "/services",
  "/packages",
  "/how-it-works",
  "/about",
  "/contact",
  "/ladies-salon-near-me-uae",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteConfig.url}${route === "/" ? "" : route}`,
    lastModified: new Date("2026-07-12"),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
