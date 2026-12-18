import type { MetadataRoute } from "next";
import { liveServices } from "@/content/services";
import { site } from "@/content/site";

export const dynamic = "force-static";

// Add each page here as it is built and approved.
const pages = ["/", "/services/", ...liveServices.map((s) => `/services/${s.slug}/`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
