import Image from "next/image";
import { Heading } from "@/components/ui/Heading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { cn } from "@/lib/utils";
import type { ServiceGroup } from "@/types";

/**
 * Services menu: a jump nav, then one card per service group. Each card pairs
 * a full-height photo with the group's title, summary, "included" chips and
 * its individual services. The photo alternates sides down the page.
 */
export function ServiceGroups({ groups }: { groups: ServiceGroup[] }) {
  return (
    <>
      <nav aria-label="Service areas">
        <ul className="flex flex-wrap gap-3">
          {groups.map((group) => (
            <li key={group.slug}>
              <a
                href={`#${group.slug}`}
                className="inline-flex min-h-11 items-center gap-2.5 rounded-pill border border-line bg-surface-raised py-2 pr-5 pl-2 text-sm font-medium text-ink transition-colors duration-300 ease-out-soft hover:border-ink hover:bg-ink hover:text-on-ink"
              >
                <span className="grid size-8 place-items-center rounded-pill bg-accent text-on-accent">
                  <ServiceIcon slug={group.slug} className="size-4" />
                </span>
                {group.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <ol className="mt-12 space-y-8 lg:mt-16 lg:space-y-10">
        {groups.map((group, i) => {
          const flip = i % 2 === 1;
          return (
            <Reveal
              as="li"
              key={group.slug}
              id={group.slug}
              className="group/card grid overflow-hidden rounded-card border border-line bg-surface-raised lg:grid-cols-12"
            >
              {/* Photo: full height of the card on desktop */}
              <div
                className={cn(
                  "relative aspect-[16/10] overflow-hidden bg-ink lg:col-span-5 lg:aspect-auto lg:min-h-[30rem]",
                  flip && "lg:order-2",
                )}
              >
                {group.thumbnail ? (
                  // PLACEHOLDER: temporary stock photo until Muniba's own images arrive.
                  <Image
                    src={group.thumbnail.src}
                    alt={group.thumbnail.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out-soft group-hover/card:scale-105"
                  />
                ) : (
                  // PLACEHOLDER: service thumbnail.
                  <ImagePlaceholder
                    label={group.thumbnailLabel}
                    ratio="auto"
                    className="absolute inset-0 h-full rounded-none"
                  />
                )}
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:p-12">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-pill bg-accent text-on-accent">
                    <ServiceIcon slug={group.slug} className="size-6" />
                  </span>
                  <Heading level={2} size="h3">
                    {group.title}
                  </Heading>
                </div>
                <p className="mt-5 max-w-xl text-lead">{group.summary}</p>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`Included in ${group.title}`}>
                  {group.tags.map((tag) => (
                    <li key={tag} className="rounded-pill bg-surface-alt px-3.5 py-1.5 text-sm text-ink">
                      {tag}
                    </li>
                  ))}
                </ul>

                <ul className="mt-8 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li
                      key={item.title}
                      className="group relative overflow-hidden rounded-card border border-line bg-surface p-6 transition-[border-color,translate,box-shadow] duration-500 ease-out-soft hover:-translate-y-1 hover:border-accent hover:shadow-soft sm:last:odd:col-span-2"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out-soft group-hover:scale-x-100"
                      />
                      <div className="flex items-center gap-3">
                        <span className="grid size-8 shrink-0 place-items-center rounded-pill bg-accent/12 text-accent-deep">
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
                        <Heading level={3} size="h4">
                          {item.title}
                        </Heading>
                      </div>
                      <p className="mt-3 text-[0.9375rem]">{item.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </>
  );
}
