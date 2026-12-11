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

/** Closing call to action: dark ink band, very large centred serif headline (reference style). */
export function CtaBand({
  title = "Ready for LinkedIn to run without you running it?",
  body = about.closing,
  secondary,
}: CtaBandProps) {
  return (
    <Section tone="ink" labelledBy="cta-title">
      <div className="mx-auto text-center">
        <Heading
          level={2}
          id="cta-title"
          className="mx-auto max-w-[19ch] text-[clamp(2.4rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.02em]"
        >
          {title}
        </Heading>
        <p className="mx-auto mt-5 max-w-[46ch] text-lead text-on-ink-soft">{body}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-x-7 gap-y-2 sm:flex-row">
          <Button href={siteConfig.primaryCta.href} size="lg">
            {siteConfig.primaryCta.label}
          </Button>
          {secondary && (
            <Button href={secondary.href} variant="inverse" size="lg">
              {secondary.label}
            </Button>
          )}
        </div>
      </div>
    </Section>
  );
}
