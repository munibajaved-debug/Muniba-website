import type { ClientProfile } from "@/types";

/** Client roster: name, industry, what they do, LinkedIn profile link. */
export function ClientList({ clients }: { clients: ClientProfile[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {clients.map((client) => (
        <li key={client.name} className="grid gap-3 py-8 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <p className="font-display text-h4 text-ink">{client.name}</p>
            <p className="mt-1 text-eyebrow font-semibold text-accent-deep uppercase">{client.industry}</p>
          </div>
          <p className="md:col-span-6">{client.description}</p>
          {client.linkedin && (
            <div className="md:col-span-2 md:text-right">
              <a
                href={client.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[0.9375rem] font-semibold text-ink underline decoration-accent decoration-2 underline-offset-[6px] hover:decoration-ink"
              >
                LinkedIn<span className="sr-only">: {client.name} (opens in a new tab)</span>
              </a>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
