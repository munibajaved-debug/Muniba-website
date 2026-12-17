import { Section } from "@/components/layout/Section";
import { CountUp } from "@/components/ui/CountUp";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { ResultStat } from "@/types";

type StatsBandProps = {
  stats: ResultStat[];
  title?: string;
  id?: string;
};

/**
 * Dark credibility band: orange top rules, big serif figures that count up and
 * rise in one after another when scrolled into view. Figures must be real.
 */
export function StatsBand({ stats, title = "What the work has produced", id = "stats-title" }: StatsBandProps) {
  return (
    <Section tone="ink" labelledBy={id}>
      <Heading level={2} id={id} className="max-w-[18ch]">
        {title}
      </Heading>
      <dl
        className={cn(
          "mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-16",
          stats.length > 4 ? "lg:grid-cols-3" : "xl:grid-cols-4",
        )}
      >
        {stats.map((stat, i) => (
          <Reveal
            key={stat.label}
            delay={i * 120}
            className="flex flex-col before:block before:h-0.5 before:w-full before:origin-left before:scale-x-0 before:bg-accent-lift before:transition-transform before:delay-300 before:duration-1000 before:ease-out-soft [&.is-visible]:before:scale-x-100"
          >
            <dt className="order-2 mt-3 max-w-[24ch] text-on-ink-soft">{stat.label}</dt>
            <dd className="order-1 mt-5 font-display text-[clamp(2.2rem,3vw,2.85rem)] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap text-on-ink [font-variant-numeric:lining-nums_tabular-nums]">
              <CountUp value={stat.value} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}
