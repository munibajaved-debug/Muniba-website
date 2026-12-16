import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import { cn } from "@/lib/utils";
import type { ResultStat } from "@/types";

type StatsBandProps = {
  stats: ResultStat[];
  title?: string;
  id?: string;
};

/** Dark credibility band: orange top rules, big serif figures (reference style). Figures must be real. */
export function StatsBand({ stats, title = "What the work has produced", id = "stats-title" }: StatsBandProps) {
  return (
    <Section tone="ink" labelledBy={id}>
      <Heading level={2} id={id} className="max-w-[18ch]">
        {title}
      </Heading>
      <dl
        className={cn(
          "mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-16",
          stats.length > 4 ? "lg:grid-cols-3" : "lg:grid-cols-4",
        )}
      >
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col border-t-2 border-accent-lift pt-5">
            <dt className="order-2 mt-3 max-w-[24ch] text-on-ink-soft">{stat.label}</dt>
            <dd className="order-1 font-display text-[clamp(2.6rem,4.6vw,4.4rem)] leading-none font-semibold tracking-[-0.02em] text-on-ink [font-variant-numeric:lining-nums]">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
