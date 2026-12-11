import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

/**
 * Add each public route here as it is built in Phase 2.
 * Only list pages that exist. Internal routes (/styleguide) are excluded.
 */
const routes = ["/", "/about", "/services", "/results", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
