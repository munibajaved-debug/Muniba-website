import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageSeo = {
  title?: string;
  description?: string;
  /** Route path, e.g. "/about". Used for the canonical URL. */
  path?: string;
  /** Path to an OG image in /public. Defaults to the site-wide one when supplied. */
  image?: string;
  noIndex?: boolean;
};

/**
 * Build per-page metadata. Every page should export
 * `export const metadata = buildMetadata({ ... })`.
 */
export function buildMetadata({ title, description, path = "/", image, noIndex }: PageSeo = {}): Metadata {
  const desc = description ?? siteConfig.description;
  const indexable = siteConfig.indexable && !noIndex;

  return {
    title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title: title ?? siteConfig.name,
      description: desc,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: image ? "summary_large_image" : "summary" },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
  };
}
