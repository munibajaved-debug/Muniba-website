import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { CaseStudyGallery } from "@/components/sections/CaseStudyGallery";
import { CtaBand } from "@/components/sections/CtaBand";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { StatsBand } from "@/components/sections/StatsBand";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Figure } from "@/components/ui/Figure";
import { Heading } from "@/components/ui/Heading";
import { siteConfig, socialLinks } from "@/config/site";
import { analyticsCharts, clients, home, homeChartCaptions, homeStats, serviceGroups } from "@/content/site-content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "LinkedIn management for founders and operators",
  path: "/",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: "LinkedIn manager",
  description: siteConfig.description,
  url: siteConfig.url,
  email: siteConfig.email,
  address: { "@type": "PostalAddress", addressLocality: "Rawalpindi", addressCountry: "PK" },
  sameAs: socialLinks.filter((s) => s.href).map((s) => s.href),
};

const homeCharts = analyticsCharts.slice(0, 2).map((chart, i) => ({ ...chart, caption: homeChartCaptions[i] }));

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <Hero
        title={
          <>
            Real expertise.
            <br />
            <span className="lg:whitespace-nowrap">
              <s>No time.</s> <em>Handled.</em>
            </span>
          </>
        }
        lead={home.lead}
        proof={home.proof}
        primary={siteConfig.primaryCta}
        secondary={{ label: "See the results", href: "/results" }}
        note={home.note}
        sticker={home.sticker}
        stamp="Muniba Javed"
      />

      <Marquee label="What I handle" items={home.marquee} />

      {/* Who I work with */}
      <Section labelledBy="intro-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Who I work with</Eyebrow>
            <Heading level={2} id="intro-title" className="mt-5">
              Different fields. The same <em>missing hours</em>.
            </Heading>
          </div>
          <div className="lg:col-span-6 lg:pt-10">
            <p className="text-lead">{home.clientsSummary}</p>
            <Button href="/about" variant="secondary" className="mt-8">
              More about me
            </Button>
          </div>
        </div>
      </Section>

      <StatsBand stats={homeStats} title="What the work has done so far" />

      {/* Featured result */}
      <Section tone="alt" labelledBy="featured-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>Featured result</Eyebrow>
            <Heading level={2} id="featured-title" className="mt-5">
              From 2,000 followers to one of Pakistan’s top LinkedIn voices.
            </Heading>
            <p className="mt-6">{home.featured}</p>
            <Button href="/results#featured-case-study" variant="secondary" className="mt-8">
              Read the full story
            </Button>
          </div>
          <CaseStudyGallery className="lg:col-span-7" />
        </div>
      </Section>

      {/* What I handle */}
      <Section labelledBy="services-title">
        <div className="max-w-2xl">
          <Eyebrow>What I handle</Eyebrow>
          <Heading level={2} id="services-title" className="mt-5">
            The whole system, <em>run with you</em>.
          </Heading>
        </div>
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviceGroups.map((group, i) => (
            <li
              key={group.slug}
              className="relative flex flex-col rounded-card border border-line bg-surface-raised p-7 transition-shadow hover:shadow-soft"
            >
              <p className="font-display text-h4 text-accent" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </p>
              <Heading level={3} size="h4" className="mt-4">
                <Link href={`/services#${group.slug}`} className="after:absolute after:inset-0">
                  {group.title}
                </Link>
              </Heading>
              <p className="mt-3 text-[0.9375rem]">{group.cardBody}</p>
              <p className="mt-auto pt-6 text-sm text-ink-soft">{group.tags.join(" · ")}</p>
            </li>
          ))}
        </ul>
        <Button href="/services" variant="secondary" className="mt-12">
          All services
        </Button>
      </Section>

      {/* Results screenshots */}
      <Section tone="alt" labelledBy="results-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>Results</Eyebrow>
            <Heading level={2} id="results-title" className="mt-5">
              Don’t take my word for it. <em>Take LinkedIn’s.</em>
            </Heading>
            <p className="mt-6">{home.resultsBody}</p>
            <Button href="/results" className="mt-8">
              See all results
            </Button>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
            {homeCharts.map((chart) => (
              <Figure key={chart.src} image={chart} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
            ))}
          </div>
        </div>
      </Section>

      {/* Clients */}
      <Section labelledBy="clients-title">
        <Eyebrow>Some of the people I write for</Eyebrow>
        <Heading level={2} size="h3" id="clients-title" className="sr-only">
          Clients
        </Heading>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {clients.map((client) => (
            <li key={client.name} className="bg-surface p-6">
              <p className="font-display text-h4 text-ink">{client.name}</p>
              <p className="mt-2 text-sm text-ink-soft">{client.industry}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand title={home.ctaTitle} body={home.ctaBody} secondary={{ label: "Explore services", href: "/services" }} />
    </>
  );
}
