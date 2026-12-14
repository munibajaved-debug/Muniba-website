import { Section } from "@/components/layout/Section";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { ContentPlaceholder } from "@/components/ui/ContentPlaceholder";
import { Heading } from "@/components/ui/Heading";
import { siteConfig, socialLinks } from "@/config/site";
import { about } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description:
    "Get in touch with Muniba Javed about managing your LinkedIn, whether you're starting from scratch or want more from a profile you already post on.",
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
        lead={about.closing}
      />

      <Section spacing="tight" className="pb-24 lg:pb-32" labelledBy="contact-title">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Heading level={2} size="h3" id="contact-title">
              Get in touch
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
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="rounded-card border border-line bg-surface-raised p-8">
              <Heading level={2} size="h4">
                Useful to mention
              </Heading>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.9375rem]">
                <li>Your LinkedIn profile link</li>
                <li>Whether you’re starting from scratch or already posting</li>
                <li>Your industry and who you want to reach</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
