import { Section } from "@/components/layout/Section";
import { ClientList } from "@/components/sections/ClientList";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { ContentPlaceholder } from "@/components/ui/ContentPlaceholder";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Figure } from "@/components/ui/Figure";
import { Heading } from "@/components/ui/Heading";
import { analyticsCharts, clients, headlineStats, resultDetails, topPosts } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Results & case studies",
  description:
    "LinkedIn results from accounts Muniba Javed manages: impressions up 193% and 221%, followers up 65% in 90 days, standout posts past 3,500 impressions.",
  path: "/results",
});

export default function ResultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Results & case studies"
        title={
          <>
            What the work <em>has produced</em>.
          </>
        }
        lead="Figures from LinkedIn analytics on client accounts I manage, compared with the previous 90 days unless stated."
      />

      <Section spacing="tight" labelledBy="details-title">
        <Heading level={2} size="h3" id="details-title" className="sr-only">
          Results in detail
        </Heading>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {resultDetails.map((item) => (
            <div key={item.title} className="border-t-2 border-accent pt-6">
              <Heading level={3} size="h4">
                {item.title}
              </Heading>
              <p className="mt-3 text-[0.9375rem]">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <StatsBand stats={headlineStats} title="At a glance" id="glance-title" />

      <Section labelledBy="analytics-title">
        <Eyebrow>Analytics</Eyebrow>
        <Heading level={2} id="analytics-title" className="mt-5 max-w-2xl">
          Impressions and followers, <em>over 90 days</em>.
        </Heading>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {analyticsCharts.map((chart) => (
            <Figure key={chart.src} image={chart} sizes="(min-width: 640px) 45vw, 100vw" />
          ))}
        </div>
      </Section>

      <Section tone="alt" labelledBy="posts-title">
        <Eyebrow>Standout posts</Eyebrow>
        <Heading level={2} id="posts-title" className="mt-5 max-w-2xl">
          Posts that passed <em>3,500 impressions</em>.
        </Heading>
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-2">
          {topPosts.map((post) => (
            <Figure key={post.src} image={post} sizes="(min-width: 1024px) 45vw, 100vw" />
          ))}
        </div>
      </Section>

      <Section labelledBy="clients-title">
        <Eyebrow>Clients</Eyebrow>
        <Heading level={2} id="clients-title" className="mt-5 mb-12">
          Some of the clients I’ve worked with
        </Heading>
        <ClientList clients={clients} />
        {/* PLACEHOLDER: full case studies and client testimonials (with written permission). */}
        <ContentPlaceholder title="Case studies & testimonials" className="mt-12">
          Client-approved quotes and per-client case studies (starting point, what was done, results) to be supplied.
        </ContentPlaceholder>
      </Section>

      <CtaBand title="Want results like these on your profile?" />
    </>
  );
}
