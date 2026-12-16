import { Section } from "@/components/layout/Section";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { ContentPlaceholder } from "@/components/ui/ContentPlaceholder";
import { CopyButton } from "@/components/ui/CopyButton";
import { Heading } from "@/components/ui/Heading";
import { siteConfig, socialLinks } from "@/config/site";
import { contact } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch with Muniba Javed about managing your LinkedIn. Email or message her directly and hear back within one working day, with no pitch and no pressure.",
  path: "/contact",
});

export default function ContactPage() {
  const linkedin = socialLinks.find((s) => s.platform === "linkedin" && s.href);
  const methods = [
    siteConfig.bookingUrl && { label: "Book a call", href: siteConfig.bookingUrl, primary: true },
    siteConfig.email && { label: "Email me", href: `mailto:${siteConfig.email}`, primary: false },
    linkedin && { label: "Message me on LinkedIn", href: linkedin.href, primary: false },
  ].filter(Boolean) as { label: string; href: string; primary: boolean }[];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let’s get your LinkedIn <em>running</em>.
          </>
        }
        lead={contact.lead}
      />

      <Section spacing="tight" className="pb-24 lg:pb-32" labelledBy="contact-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Heading level={2} size="h3" id="contact-title">
              Two ways to reach me
            </Heading>
            {methods.length > 0 ? (
              <div className="mt-8 flex flex-col items-start gap-4">
                {methods.map((m) => (
                  <Button key={m.href} href={m.href} variant={m.primary ? "primary" : "secondary"} size="lg">
                    {m.label}
                  </Button>
                ))}
                {siteConfig.email && (
                  <p className="text-ink-soft">
                    Or write directly to{" "}
                    <a href={`mailto:${siteConfig.email}`} className="break-all text-ink underline underline-offset-4">
                      {siteConfig.email}
                    </a>
                  </p>
                )}
              </div>
            ) : (
              /* PLACEHOLDER: populated automatically once email / booking / LinkedIn are set in src/config/site.ts */
              <ContentPlaceholder title="Contact details" className="mt-8">
                Muniba’s email address, booking link (if any) and LinkedIn profile URL. Add them in{" "}
                <code>src/config/site.ts</code> and they appear here and in the footer.
              </ContentPlaceholder>
            )}
            <p className="mt-8 text-sm text-ink-soft">{contact.location}</p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-card border border-line bg-surface-raised p-8">
              <Heading level={2} size="h4" id="template-title">
                Not sure what to write? Copy this.
              </Heading>
              <pre
                aria-labelledby="template-title"
                className="mt-5 rounded-image bg-surface-alt p-5 font-sans text-[0.9375rem] whitespace-pre-wrap text-ink"
              >
                {contact.template}
              </pre>
              <CopyButton
                text={contact.template}
                label="Copy message"
                copiedLabel="Copied to clipboard"
                className="mt-5"
              />

              <Heading level={3} size="h4" className="mt-10">
                What happens next
              </Heading>
              <ol className="mt-4 space-y-4">
                {contact.nextSteps.map((step, i) => (
                  <li key={step} className="flex gap-4 text-[0.9375rem]">
                    <span className="font-display text-h4 leading-none text-accent-deep" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
