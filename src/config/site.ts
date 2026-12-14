/**
 * Site-wide configuration: brand name, navigation, contact details and
 * social links. Source for client facts: "Muniba LinkedIn Portfolio.docx".
 *
 * Values marked PLACEHOLDER are not in the supplied material and must be
 * confirmed by the client. Do not invent them.
 */
import type { NavItem, SocialLink } from "@/types";

export const siteConfig = {
  name: "Muniba Javed",
  tagline: "LinkedIn management for founders and operators who have real expertise to share but no time to post.",
  description:
    "Muniba Javed manages LinkedIn for founders and operators: content strategy, post writing, outreach, engagement and weekly reporting.",
  /** Production URL. Set NEXT_PUBLIC_SITE_URL in the environment. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** PLACEHOLDER: confirm target market/locale. */
  locale: "en",
  /**
   * Search engines are blocked until this is explicitly enabled at launch
   * (NEXT_PUBLIC_SITE_INDEXABLE=true).
   */
  indexable: process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true",
  /** Supplied by the client team 2026-12-14. */
  email: "munibajaved121@gmail.com",
  /** PLACEHOLDER: booking link (Calendly, Cal.com…), if Muniba uses one. */
  bookingUrl: "",
  /** Primary call to action shown in header and CTA blocks. */
  primaryCta: { label: "Get in touch", href: "/contact" },
} as const;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Results", href: "/results" },
  { label: "Contact", href: "/contact" },
];

/** Empty entries are not rendered. LinkedIn supplied 2026-12-14 (share-tracking params removed). */
export const socialLinks: SocialLink[] = [
  { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/muniba-javed-97291a1a8/" },
];
