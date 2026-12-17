import Image from "next/image";
import { Heading } from "@/components/ui/Heading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { ServiceGroup } from "@/types";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Services menu: a jump nav, then one card per service group. The dark
 * panel names the group (number, icon, summary, what's included); the light
 * side lists each individual service as its own card.
 */
export function ServiceGroups({ groups }: { groups: ServiceGroup[] }) {
  return (
    <>
      <nav aria-label="Service areas">
        <ul className="flex flex-wrap gap-3">
          {groups.map((group, i) => (
            <li key={group.slug}>
              <a
                href={`#${group.slug}`}
                className="inline-flex min-h-11 items-center gap-2.5 rounded-pill border border-line bg-surface-raised py-2 pr-5 pl-2 text-sm font-medium text-ink transition-colors duration-300 ease-out-soft hover:border-ink hover:bg-ink hover:text-on-ink"
              >
                <span className="grid size-8 place-items-center rounded-pill bg-accent text-on-accent">
                  <ServiceIcon slug={group.slug} className="size-4" />
                </span>
                <span>
                  <span className="text-ink-mute" aria-hidden="true">
                    {pad(i + 1)}{" "}
                  </span>
                  {group.title}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ol className="mt-12 space-y-8 lg:mt-16 lg:space-y-10">
        {groups.map((group, i) => (
          <Reveal
            as="li"
            key={group.slug}
            id={group.slug}
            className="group/card grid overflow-hidden rounded-card border border-line bg-surface-raised lg:grid-cols-12"
          >
            {/* Group panel */}
            <div className="relative isolate overflow-hidden bg-ink p-8 text-on-ink-soft sm:p-10 lg:col-span-5 lg:p-12">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-8 -z-10 font-display text-[clamp(7rem,12vw,11rem)] leading-none font-semibold text-on-ink-line/50 select-none"
              >
                {pad(i + 1)}
              </span>
              <div className="relative">
                <div className="overflow-hidden rounded-image">
                  {group.thumbnail ? (
                    // PLACEHOLDER: temporary stock photo until Muniba's own images arrive.
                    <Image
                      src={group.thumbnail.src}
                      width={group.thumbnail.width}
                      height={group.thumbnail.height}
                      alt={group.thumbnail.alt}
                      sizes="(min-width: 1024px) 34vw, 100vw"
                      className="aspect-[2/1] w-full object-cover transition-transform duration-700 ease-out-soft group-hover/card:scale-105"
                    />
                  ) : (
                    // PLACEHOLDER: service thumbnail.
                    <ImagePlaceholder label={group.thumbnailLabel} ratio="2 / 1" className="border-on-ink-line" />
                  )}
                </div>
                <span className="absolute -bottom-7 left-6 grid size-14 place-items-center rounded-pill bg-accent text-on-accent ring-4 ring-ink">
                  <ServiceIcon slug={group.slug} className="size-7" />
                </span>
              </div>
              <p className="mt-12 text-eyebrow font-semibold tracking-[var(--text-eyebrow--letter-spacing)] text-on-ink-soft uppercase">
                Service {pad(i + 1)}
              </p>
              <Heading level={2} size="h3" className="mt-4 text-on-ink">
                {group.title}
              </Heading>
              <p className="mt-4 max-w-md text-lead">{group.summary}</p>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label={`Included in ${group.title}`}>
                {group.tags.map((tag) => (
                  <li key={tag} className="rounded-pill border border-on-ink-line px-3.5 py-1.5 text-sm text-on-ink">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            {/* Individual services */}
            <ul className="grid content-center gap-4 p-6 sm:grid-cols-2 sm:p-8 lg:col-span-7 lg:p-10">
              {group.items.map((item, j) => (
                <li
                  key={item.title}
                  className="group relative flex flex-col rounded-card border border-line bg-surface p-6 transition-[border-color,translate,box-shadow] duration-500 ease-out-soft hover:-translate-y-1 hover:border-accent hover:shadow-soft sm:last:odd:col-span-2"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out-soft group-hover:scale-x-100"
                  />
                  <div className="flex items-center justify-between">
                    <span className="grid size-9 place-items-center rounded-pill bg-accent/12 text-accent-deep">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="size-4"
                      >
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                    </span>
                    <span className="font-display text-ink-faint" aria-hidden="true">
                      {pad(i + 1)}.{j + 1}
                    </span>
                  </div>
                  <Heading level={3} size="h4" className="mt-5">
                    {item.title}
                  </Heading>
                  <p className="mt-2 text-[0.9375rem]">{item.body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </>
  );
}
