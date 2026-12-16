import { Section } from "@/components/layout/Section";
import { CaseStudyGallery } from "@/components/sections/CaseStudyGallery";
import { ClientList } from "@/components/sections/ClientList";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { ContentPlaceholder } from "@/components/ui/ContentPlaceholder";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Figure } from "@/components/ui/Figure";
import { Heading } from "@/components/ui/Heading";
import {
  analyticsCharts,
  caseStudy,
  clientSnapshots,
  clients,
  resultNotes,
  results,
  resultsStats,
  topPosts,
} from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Results & case studies",
  description:
    "LinkedIn results from accounts Muniba Javed manages: a founder grown from 2K to 35K followers and ranked #89 by Favikon, plus impressions up 193% and 221%.",
  path: "/results",
});

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Results & case studies"
        title={
          <>
            {/* One <em> per word: the highlight is nowrap, and the full phrase is wider than a 360px screen. */}
            The numbers, <em>straight</em> <em>from</em> <em>LinkedIn</em>.
          </>
        }
        lead={results.lead}
      />

      {/* Featured case study */}
      <Section spacing="tight" id="featured-case-study" labelledBy="case-title" className="scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Featured case study</Eyebrow>
            <Heading level={2} id="case-title" className="mt-5">
              From 2,000 followers to <em>#89 in the world</em>.
            </Heading>
            <p className="mt-6 text-lead">{caseStudy.intro}</p>
            <Heading level={3} size="h4" className="mt-10">
              What we did
            </Heading>
            <p className="mt-3">{caseStudy.approach}</p>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8">
              {caseStudy.stats.map((stat) => (
                <div key={stat.label} className="flex flex-col border-t-2 border-accent pt-4">
                  <dt className="order-2 mt-2 text-sm text-ink-soft">{stat.label}</dt>
                  <dd className="order-1 font-display text-h3 font-semibold text-ink [font-variant-numeric:lining-nums]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <Heading level={3} size="h4" className="mt-10">
              Recognition
            </Heading>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.9375rem]">
              {caseStudy.recognition.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <CaseStudyGallery className="lg:col-span-7" />
        </div>
      </Section>

      {/* Across other accounts */}
      <Section tone="alt" labelledBy="details-title">
        <Heading level={2} size="h3" id="details-title">
          Across my other client accounts
        </Heading>
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {resultNotes.map((item) => (
            <div key={item.title} className="border-t-2 border-accent pt-6">
              <Heading level={3} size="h4">
                {item.title}
              </Heading>
              <p className="mt-3 text-[0.9375rem]">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <StatsBand stats={resultsStats} title="The short version" id="glance-title" />

      <Section labelledBy="analytics-title">
        <Eyebrow>Analytics</Eyebrow>
        <Heading level={2} id="analytics-title" className="mt-5 max-w-2xl">
          90 days, <em>tracked day by day</em>.
        </Heading>
        <p className="mt-6 max-w-[56ch]">{results.analyticsBody}</p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {analyticsCharts.map((chart) => (
            <Figure key={chart.src} image={chart} sizes="(min-width: 640px) 45vw, 100vw" />
          ))}
        </div>
      </Section>

      <Section tone="alt" labelledBy="posts-title">
        <Eyebrow>Standout posts</Eyebrow>
        <Heading level={2} id="posts-title" className="mt-5 max-w-2xl">
          The posts that reached the most people
        </Heading>
        <p className="mt-6 max-w-[56ch]">{results.postsBody}</p>
        <div className="mt-12 grid items-start gap-8 md:grid-cols-2 lg:grid-cols-3">
          {topPosts.map((post) => (
            <Figure key={post.src} image={post} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" />
          ))}
        </div>
      </Section>

      <Section labelledBy="clients-title">
        <Eyebrow>Clients</Eyebrow>
        <Heading level={2} id="clients-title" className="mt-5 mb-12">
          The people behind the numbers
        </Heading>
        <ClientList clients={clients} />
      </Section>

      <Section tone="alt" labelledBy="snapshots-title">
        <Eyebrow>Client snapshots</Eyebrow>
        <Heading level={2} id="snapshots-title" className="mt-5">
          A closer look
        </Heading>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {clientSnapshots.map((item) => (
            <article key={item.title} className="rounded-card border border-line bg-surface-raised p-8">
              <Heading level={3} size="h4">
                {item.title}
              </Heading>
              <p className="mt-3 text-[0.9375rem]">{item.body}</p>
            </article>
          ))}
        </div>
        {/* PLACEHOLDER: client testimonials, with written permission to publish. */}
        <ContentPlaceholder title="Testimonials" className="mt-12">
          Add client-approved quotes here once collected.
        </ContentPlaceholder>
      </Section>

      <CtaBand title="Want numbers like these on your profile?" body={results.ctaBody} />
    </>
  );
}
