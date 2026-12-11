import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { CtaBand } from "@/components/sections/CtaBand";
import { StatsBand } from "@/components/sections/StatsBand";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Figure } from "@/components/ui/Figure";
import { Heading } from "@/components/ui/Heading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { siteConfig } from "@/config/site";
import { about, analyticsCharts, clients, headlineStats, industries, serviceGroups } from "@/content/site-content";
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
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      {/* Hero */}
      <Section spacing="none" className="pt-10 pb-20 lg:pt-16 lg:pb-28" labelledBy="hero-title">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>{about.role}</Eyebrow>
            <Heading level={1} size="display" id="hero-title" className="mt-6">
              Your expertise, <em>on LinkedIn</em>, every week.
            </Heading>
            <p className="mt-8 max-w-[50ch] text-lead">{about.intro}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href={siteConfig.primaryCta.href} size="lg">
                {siteConfig.primaryCta.label}
              </Button>
              <Button href="/results" variant="secondary" size="lg">
                See the results
              </Button>
            </div>
          </div>
          <div className="lg:col-span-5">
            {/* PLACEHOLDER: replace with a real portrait of Muniba (next/image, priority). */}
            <ImagePlaceholder
              label="Portrait of Muniba, 4:5"
              ratio="4 / 5"
              className="mx-auto max-w-md lg:max-w-none"
            />
          </div>
        </div>
      </Section>

      {/* Industries strip */}
      <section aria-label="Industries" className="border-y border-line">
        <div className="container-wide flex flex-col gap-4 py-6 md:flex-row md:items-center md:gap-10">
          <p className="shrink-0 text-eyebrow font-semibold text-ink-mute uppercase">Clients in</p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 font-display text-h4 text-ink">
            {industries.map((industry) => (
              <li key={industry}>{industry}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Intro */}
      <Section labelledBy="intro-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Who I work with</Eyebrow>
            <Heading level={2} id="intro-title" className="mt-5">
              Different fields. The same <em>missing hours</em>.
            </Heading>
          </div>
          <div className="lg:col-span-6 lg:pt-10">
            <p className="text-lead">{about.clientsSummary}</p>
            <Button href="/about" variant="ghost" className="mt-8">
              More about me
            </Button>
          </div>
        </div>
      </Section>

      <StatsBand stats={headlineStats} />

      {/* Services overview */}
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
              <p className="mt-3 text-[0.9375rem]">{group.summary}</p>
              <p className="mt-auto pt-6 text-sm text-ink-mute">{group.items.map((item) => item.title).join(" · ")}</p>
            </li>
          ))}
        </ul>
        <Button href="/services" variant="secondary" className="mt-12">
          All services
        </Button>
      </Section>

      {/* Results teaser */}
      <Section tone="alt" labelledBy="results-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>Results</Eyebrow>
            <Heading level={2} id="results-title" className="mt-5">
              Growth you can <em>see</em> in the numbers.
            </Heading>
            <p className="mt-6">Real LinkedIn analytics from accounts I manage, compared with the previous 90 days.</p>
            <Button href="/results" className="mt-8">
              See all results
            </Button>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
            {analyticsCharts.slice(0, 2).map((chart) => (
              <Figure key={chart.src} image={chart} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" />
            ))}
          </div>
        </div>
      </Section>

      {/* Clients */}
      <Section labelledBy="clients-title">
        <Eyebrow>Some of the clients I work with</Eyebrow>
        <Heading level={2} size="h3" id="clients-title" className="sr-only">
          Clients
        </Heading>
        <ul className="mt-8 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {clients.map((client) => (
            <li key={client.name} className="bg-surface p-6">
              <p className="font-display text-h4 text-ink">{client.name}</p>
              <p className="mt-2 text-sm text-ink-mute">{client.industry}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBand secondary={{ label: "Explore services", href: "/services" }} />
    </>
  );
}
