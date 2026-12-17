/** Shared types. Add content types here as real content arrives in Phase 2. */

export type NavItem = {
  label: string;
  href: string;
};

export type SocialPlatform = "linkedin" | "instagram" | "facebook" | "youtube" | "x" | "tiktok";

export type SocialLink = {
  platform: SocialPlatform;
  label: string;
  /** Leave empty until the client supplies the real profile URL. */
  href: string;
};

export type Cta = {
  label: string;
  href: string;
};

/** A testimonial must come from a real, client-approved source. Never fabricate one. */
export type Testimonial = {
  quote: string;
  name: string;
  role?: string;
  /** Path under /public/images/testimonials, if a photo has been supplied. */
  image?: string;
};

export type Service = {
  slug: string;
  title: string;
  summary: string;
  image?: string;
  cta?: Cta;
};

export type ResultStat = {
  value: string;
  label: string;
};

export type ServiceGroup = {
  slug: string;
  title: string;
  /** Intro line on the Services page. */
  summary: string;
  /** Longer card text on the Home page. */
  cardBody: string;
  /** Short tags shown under the Home card. */
  tags: string[];
  items: { title: string; body: string }[];
  /** Services page thumbnail. PLACEHOLDER: temporary stock until Muniba's own photos arrive. */
  thumbnail?: ImageAsset;
  /** What the thumbnail should show; used for the placeholder until `thumbnail` is set. */
  thumbnailLabel: string;
};

/** A titled paragraph: process steps, result notes, client snapshots. */
export type TextBlock = {
  title: string;
  body: string;
};

export type ClientProfile = {
  name: string;
  industry: string;
  description: string;
  linkedin?: string;
};

export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};
