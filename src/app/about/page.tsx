import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ContentPlaceholder } from "@/components/ui/ContentPlaceholder";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { about, industries, serviceGroups } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Muniba Javed manages LinkedIn for founders and operators across personal branding, AI training, facilities management tech, DTC and relationship tech.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            I’m Muniba Javed. I keep founders <em>visible</em> on LinkedIn.
          </>
        }
        lead={about.intro}
      />

      <Section spacing="tight" labelledBy="story-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            {/* PLACEHOLDER: portrait of Muniba */}
            <ImagePlaceholder label="Portrait of Muniba at work, 4:5" ratio="4 / 5" />
          </div>
          <div className="lg:col-span-7 lg:pt-6">
            <Eyebrow>Who I work with</Eyebrow>
            <Heading level={2} id="story-title" className="mt-5">
              Very different fields, <em>one shared problem</em>.
            </Heading>
            <p className="mt-6 text-lead">{about.clientsSummary}</p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Client industries">
              {industries.map((industry) => (
                <li key={industry} className="rounded-pill border border-line px-4 py-1.5 text-sm text-ink">
                  {industry}
                </li>
              ))}
            </ul>
            {/* PLACEHOLDER: Muniba's background story. Not in the supplied material. */}
            <ContentPlaceholder title="Muniba’s story" className="mt-10">
              Background, how she started managing LinkedIn, what she believes about the platform, and where she’s
              based. To be supplied by Muniba.
            </ContentPlaceholder>
          </div>
        </div>
      </Section>

      <Section tone="alt" labelledBy="approach-title">
        <div className="max-w-2xl">
          <Eyebrow>How I work</Eyebrow>
          <Heading level={2} id="approach-title" className="mt-5">
            I build the system, then <em>run it with you</em>.
          </Heading>
          <p className="mt-6 text-lead">{about.closing}</p>
        </div>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {serviceGroups.map((group, i) => (
            <li key={group.slug} className="border-t-2 border-accent pt-6">
              <p className="text-eyebrow font-semibold text-accent-deep uppercase">Step {i + 1}</p>
              <Heading level={3} size="h4" className="mt-3">
                {group.title}
              </Heading>
              <p className="mt-2 text-[0.9375rem]">{group.summary}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand secondary={{ label: "See the results", href: "/results" }} />
    </>
  );
}
