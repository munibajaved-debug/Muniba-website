import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { about, industries, processSteps } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Muniba Javed runs LinkedIn for founders and operators: strategy, writing, outreach and weekly reporting. Based in Rawalpindi, working with clients worldwide.",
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
        lead={about.lead}
      />

      <Section spacing="tight" labelledBy="work-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            {/* PLACEHOLDER: portrait of Muniba */}
            <ImagePlaceholder label="Portrait of Muniba at work, 4:5" ratio="4 / 5" />
          </div>
          <div className="lg:col-span-7 lg:pt-6">
            <Eyebrow>Who I work with</Eyebrow>
            <Heading level={2} id="work-title" className="mt-5">
              Five industries, <em>one shared problem</em>.
            </Heading>
            <p className="mt-6 text-lead">{about.clientsSummary}</p>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Client industries">
              {industries.map((industry) => (
                <li key={industry} className="rounded-pill border border-line px-4 py-1.5 text-sm text-ink">
                  {industry}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section labelledBy="story-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>My story</Eyebrow>
            <Heading level={2} id="story-title" className="mt-5">
              How I got here
            </Heading>
          </div>
          <div className="space-y-6 lg:col-span-7 lg:col-start-6 lg:pt-3">
            {about.story.map((paragraph, i) => (
              <p key={i} className={i === 0 ? "text-lead" : undefined}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="alt" labelledBy="approach-title">
        <div className="max-w-2xl">
          <Eyebrow>How I work</Eyebrow>
          <Heading level={2} id="approach-title" className="mt-5">
            Here’s what working with me <em>looks like</em>.
          </Heading>
          <p className="mt-6 text-lead">{about.processBody}</p>
        </div>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-accent pt-6">
              <p className="text-eyebrow font-semibold text-accent-deep uppercase">Step {i + 1}</p>
              <Heading level={3} size="h4" className="mt-3">
                {step.title}
              </Heading>
              <p className="mt-2 text-[0.9375rem]">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBand
        title="Let’s talk about your LinkedIn."
        body={about.ctaBody}
        secondary={{ label: "See the results", href: "/results" }}
      />
    </>
  );
}
