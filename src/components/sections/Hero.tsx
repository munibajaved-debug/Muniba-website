import type { ReactNode } from "react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

type HeroProps = {
  /** Headline. Use <s> for the orange strike-through and <em> for the teal highlight. */
  title: ReactNode;
  lead: string;
  /** Optional small proof line under the lead. */
  proof?: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  /** Short handwritten note under the buttons (Caveat). */
  note: string;
  /** Text in the rotated orange sticker on the photo. */
  sticker: string;
  /** Text in the round stamp on the photo's top-right corner. */
  stamp: string;
};

/**
 * Home hero, matching the reference layout: oversized serif headline with strike/highlight
 * devices, lead, orange pill + text-arrow CTA, handwritten note with a scribbled arrow,
 * and a 4:5 portrait frame with a teal slab, rotated sticker and round stamp.
 */
export function Hero({ title, lead, proof, primary, secondary, note, sticker, stamp }: HeroProps) {
  return (
    <Section spacing="none" container="wide" className="pt-14 pb-20 lg:pt-24 lg:pb-32" labelledBy="hero-title">
      <div className="grid items-end gap-14 xl:grid-cols-12 xl:gap-10">
        <div className="xl:col-span-9">
          <h1
            id="hero-title"
            className="font-display text-display font-semibold text-ink [&_em]:hl [&_s]:strike [&_s]:no-underline"
          >
            {title}
          </h1>

          <div className="mt-8 flex flex-col items-start gap-7 lg:mt-11">
            <div className="max-w-[52ch]">
              <p className="text-lead">{lead}</p>
              {proof && <p className="mt-4 border-l-2 border-accent pl-4 text-[0.9375rem] text-ink-soft">{proof}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <Button href={primary.href} size="lg">
                {primary.label}
              </Button>
              <Button href={secondary.href} variant="secondary" size="lg">
                {secondary.label}
              </Button>
            </div>
            <p className="-mt-2 inline-flex items-start gap-2 text-accent-deep">
              <ScribbleArrow />
              <span className="-rotate-3 font-hand text-[1.45rem] leading-[1.1]">{note}</span>
            </p>
          </div>
        </div>

        <div className="relative isolate mx-auto w-full max-w-md xl:col-span-3 xl:max-w-none">
          {/* Teal slab offset behind the photo */}
          <div
            aria-hidden="true"
            className="absolute -bottom-[5%] -left-[7%] -z-10 h-[55%] w-[60%] rounded-image bg-support"
          />
          {/* PLACEHOLDER: replace with a real 4:5 portrait of Muniba (next/image, priority) */}
          <ImagePlaceholder label="Portrait of Muniba, 4:5" ratio="4 / 5" className="bg-surface-alt shadow-soft" />
          {/* Rotated orange sticker */}
          <p className="absolute bottom-[9%] -left-[4%] z-10 grid size-[82px] -rotate-[9deg] place-content-center rounded-pill bg-accent p-2 text-center font-sans text-[0.58rem] leading-[1.38] font-bold tracking-[0.08em] text-on-ink uppercase shadow-soft sm:-left-[8%] sm:size-[100px] sm:text-[0.66rem]">
            {sticker}
            <span aria-hidden="true" className="mt-0.5 block text-[0.8rem]">
              ★
            </span>
          </p>
          {/* Round stamp, top-right */}
          <p
            aria-hidden="true"
            className="absolute -top-[6%] -right-[4%] z-10 grid size-[84px] rotate-[8deg] place-content-center rounded-pill border-2 border-ink bg-surface text-center font-display text-[1.05rem] leading-[0.95] text-ink sm:size-[104px] sm:text-[1.3rem]"
          >
            {stamp}
          </p>
        </div>
      </div>
    </Section>
  );
}

function ScribbleArrow() {
  return (
    <svg width="44" height="30" viewBox="0 0 44 30" fill="none" aria-hidden="true" className="-mt-1 shrink-0">
      <path d="M42 26c-10 2-22 1-30-6C8 17 5 12 4 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M1 10l3-6 5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
