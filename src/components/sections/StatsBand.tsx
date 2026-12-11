import { Section } from "@/components/layout/Section";
import { Heading } from "@/components/ui/Heading";
import type { ResultStat } from "@/types";

type StatsBandProps = {
  stats: ResultStat[];
  title?: string;
  id?: string;
};

/** Dark credibility band with large figures. Figures must be real and sourced. */
export function StatsBand({ stats, title = "What the work has produced", id = "stats-title" }: StatsBandProps) {
  return (
    <Section tone="ink" labelledBy={id}>
      <Heading level={2} size="h3" id={id}>
        {title}
      </Heading>
      <dl className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col border-t border-on-ink/20 pt-6">
            <dt className="order-2 mt-3 max-w-[30ch] text-[0.9375rem]">{stat.label}</dt>
            <dd className="order-1 font-display text-h2 text-on-ink">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
