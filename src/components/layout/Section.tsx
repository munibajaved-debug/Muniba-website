import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

type SectionProps = {
  children: ReactNode;
  /** Background tone. Alternate tones down the page for rhythm. */
  tone?: "surface" | "alt" | "ink";
  spacing?: "default" | "tight" | "none";
  container?: "site" | "wide" | "prose" | false;
  id?: string;
  /** Accessible name; pass the id of the section's heading. */
  labelledBy?: string;
  className?: string;
};

const tones = {
  surface: "bg-surface",
  alt: "bg-surface-alt",
  ink: "bg-ink text-on-ink-soft [&_h1,&_h2,&_h3,&_h4]:text-on-ink",
} as const;

const spacings = { default: "section-y", tight: "section-y-tight", none: "" } as const;

/** Vertical rhythm + background tone wrapper for every page section. */
export function Section({
  children,
  tone = "surface",
  spacing = "default",
  container = "site",
  id,
  labelledBy,
  className,
}: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn(tones[tone], spacings[spacing], className)}>
      {container ? <Container size={container}>{children}</Container> : children}
    </section>
  );
}
