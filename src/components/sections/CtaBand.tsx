import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { siteConfig } from "@/config/site";
import { about } from "@/content/site-content";

type CtaBandProps = {
  title?: string;
  body?: string;
  secondary?: { label: string; href: string };
};

/** Closing call to action used at the end of every page. */
export function CtaBand({
  title = "Ready for LinkedIn to run without you running it?",
  body = about.closing,
  secondary,
}: CtaBandProps) {
  return (
    <Section tone="alt" labelledBy="cta-title">
      <div className="mx-auto max-w-3xl text-center">
        <Heading level={2} id="cta-title">
          {title}
        </Heading>
        <p className="mx-auto mt-6 max-w-[52ch] text-lead">{body}</p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Button href={siteConfig.primaryCta.href} size="lg">
            {siteConfig.primaryCta.label}
          </Button>
          {secondary && (
            <Button href={secondary.href} variant="secondary" size="lg">
              {secondary.label}
            </Button>
          )}
        </div>
      </div>
    </Section>
  );
}
