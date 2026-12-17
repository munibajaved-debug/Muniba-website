import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import type { ClientProfile } from "@/types";

/** Monogram tones, rotated across the cards. Text colours meet 3:1 for large bold text. */
const tones = ["bg-accent text-on-accent", "bg-support text-on-ink", "bg-ink text-on-ink"] as const;

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

/** Client roster as cards: monogram, name, industry tag and LinkedIn link. The whole card is the link. */
export function ClientCards({ clients }: { clients: ClientProfile[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {clients.map((client, i) => (
        <Reveal as="li" key={client.name} delay={i * 90} className="h-full">
          <div className="group relative flex h-full flex-col rounded-card border border-line bg-surface-raised p-6 transition-[transform,box-shadow,border-color] duration-300 ease-out-soft hover:-translate-y-1 hover:border-accent hover:shadow-soft">
            <span
              aria-hidden="true"
              className={cn(
                "grid size-14 place-content-center rounded-pill font-display text-[1.35rem] font-semibold",
                tones[i % tones.length],
              )}
            >
              {initials(client.name)}
            </span>
            <p className="mt-6 font-display text-h4 text-ink">{client.name}</p>
            <p className="mt-2 text-sm text-ink-soft">{client.industry}</p>
            {client.linkedin && (
              <a
                href={client.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent-deep after:absolute after:inset-0"
              >
                LinkedIn
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
                <span className="sr-only">: {client.name} (opens in a new tab)</span>
              </a>
            )}
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
