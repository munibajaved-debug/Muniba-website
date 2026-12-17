import Link from "next/link";
import { mainNav, siteConfig, socialLinks } from "@/config/site";

/**
 * Compact sand footer. Top row: wordmark + tagline, nav links separated by small
 * orange dots, email and a round LinkedIn button. Bottom row: copyright and
 * location, round back-to-top button. The "Book a call" CTA lives in the band above.
 */
export async function Footer() {
  const year = await getBuildYear();
  const linkedin = socialLinks.find((s) => s.platform === "linkedin" && s.href);
  const roundButton =
    "grid size-11 shrink-0 place-content-center rounded-pill border border-ink/20 text-ink transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-on-accent";

  return (
    <footer className="border-t border-line bg-surface-alt text-ink-soft">
      <div className="container-wide py-10 md:py-12">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between xl:gap-12">
          <div>
            <Link href="/" className="font-display text-[1.9rem] leading-none tracking-[-0.02em] text-ink">
              <span className="font-bold">Muniba</span>
              <span className="font-normal italic">Javed</span>
            </Link>
            <p className="mt-2 max-w-[38ch] text-sm">{siteConfig.tagline}</p>
          </div>

          {/* Below xl: nav and contact share a row. At xl the wrapper dissolves (contents) into the main row. */}
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-8 xl:contents">
            <nav aria-label="Footer">
              <ul className="grid grid-cols-3 gap-x-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-1">
                {mainNav.map((item, i) => (
                  <li key={item.href} className="flex items-center">
                    {i > 0 && (
                      <span aria-hidden="true" className="mx-2 hidden size-1 rounded-pill bg-accent sm:block" />
                    )}
                    <Link
                      href={item.href}
                      className="inline-flex min-h-11 items-center text-[0.95rem] text-ink underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors hover:decoration-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              {siteConfig.email && (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex min-h-11 items-center text-[0.95rem] [overflow-wrap:anywhere] text-ink underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent-deep"
                >
                  {siteConfig.email}
                </a>
              )}
              {linkedin && (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Muniba on LinkedIn (opens in a new tab)"
                  className={roundButton}
                >
                  <LinkedInIcon />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-5 text-[0.85rem]">
          <p className="flex flex-wrap items-center gap-x-2">
            <span className="whitespace-nowrap">
              © {year} {siteConfig.name}
            </span>
            <span className="whitespace-nowrap">
              <span aria-hidden="true" className="mr-2 text-accent">
                ★
              </span>
              Rawalpindi, Pakistan
            </span>
          </p>
          {/* PLACEHOLDER: Privacy Policy / Terms links once those pages exist. */}
          <a href="#top" aria-label="Back to top" className={roundButton}>
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/** Cached so the static shell can be prerendered under Cache Components. */
async function getBuildYear() {
  "use cache";
  return new Date().getFullYear();
}
