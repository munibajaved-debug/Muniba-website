import type { ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
};

/** Inner-page header: eyebrow, h1 and a lead paragraph. */
export function PageHero({ eyebrow, title, lead, children }: PageHeroProps) {
  return (
    <Section spacing="tight" className="pt-12 lg:pt-20">
      <div className="max-w-4xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading level={1} className="mt-5">
          {title}
        </Heading>
        {lead && <p className="mt-8 max-w-[56ch] text-lead">{lead}</p>}
        {children}
      </div>
    </Section>
  );
}
