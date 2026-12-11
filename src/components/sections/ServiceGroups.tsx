import { Heading } from "@/components/ui/Heading";
import type { ServiceGroup } from "@/types";

/** Numbered service groups with their individual services. */
export function ServiceGroups({ groups }: { groups: ServiceGroup[] }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {groups.map((group, i) => (
        <li key={group.slug} id={group.slug} className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-5">
            <p className="font-display text-h3 text-accent" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </p>
            <Heading level={2} size="h3" className="mt-3">
              {group.title}
            </Heading>
            <p className="mt-3 text-lead">{group.summary}</p>
          </div>
          <ul className="grid gap-8 sm:grid-cols-2 lg:col-span-7 lg:pt-2">
            {group.items.map((item) => (
              <li key={item.title}>
                <Heading level={3} size="h4">
                  {item.title}
                </Heading>
                <p className="mt-2">{item.body}</p>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
