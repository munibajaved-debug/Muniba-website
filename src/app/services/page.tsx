import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceGroups } from "@/components/sections/ServiceGroups";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Figure } from "@/components/ui/Figure";
import { Heading } from "@/components/ui/Heading";
import { serviceGroups, weeklyReportSample } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "LinkedIn content strategy, content calendars, post writing, connection and event outreach, daily engagement and weekly performance reports.",
  path: "/services",
});

const fit = [
  {
    title: "Starting from scratch",
    body: "Starting a profile from scratch? I’ll build the system and run it with you.",
  },
  {
    title: "Already posting",
    body: "Trying to get more from a profile you already post on? I’ll build the system and run it with you.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Everything LinkedIn needs, <em>handled</em>.
          </>
        }
        lead="From the strategy behind your posts to the report that tells you what worked: one person running the whole system."
      />

      <Section spacing="tight" container="site">
        <ServiceGroups groups={serviceGroups} />
      </Section>

      <Section tone="alt" labelledBy="report-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Weekly reporting</Eyebrow>
            <Heading level={2} id="report-title" className="mt-5">
              You’ll always know <em>what worked, and why</em>.
            </Heading>
            <p className="mt-6">
              Every week: impressions, engagement rate, reach and followers, with a short note on what worked and why.
            </p>
          </div>
          <Figure image={weeklyReportSample} sizes="(min-width: 1024px) 55vw, 100vw" className="lg:col-span-7" />
        </div>
      </Section>

      <Section labelledBy="fit-title">
        <Heading level={2} size="h3" id="fit-title">
          Who it’s for
        </Heading>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {fit.map((item) => (
            <div key={item.title} className="rounded-card border border-line bg-surface-raised p-8">
              <Heading level={3} size="h4">
                {item.title}
              </Heading>
              <p className="mt-3">{item.body}</p>
            </div>
          ))}
        </div>
        {/* PLACEHOLDER: packages / pricing, if Muniba wants them shown. */}
      </Section>

      <CtaBand title="Want this running on your profile?" secondary={{ label: "See the results", href: "/results" }} />
    </>
  );
}
