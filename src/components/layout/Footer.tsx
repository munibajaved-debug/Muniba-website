import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { mainNav, siteConfig, socialLinks } from "@/config/site";
import { contact } from "@/content/site-content";
import { cn } from "@/lib/utils";

/**
 * Sand footer: wordmark, positioning and location; Explore and Contact columns;
 * a "Book a call" button; legal row with back-to-top; and an oversized
 * decorative wordmark bleeding off the bottom edge (editorial touch).
 */
export async function Footer() {
  const year = await getBuildYear();
  const linkedin = socialLinks.find((s) => s.platform === "linkedin" && s.href);
  const linkClass =
    "inline-flex min-h-11 items-center text-ink-soft underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors hover:text-ink hover:decoration-accent";
  const headingClass = "mb-3 font-sans text-eyebrow font-semibold text-accent-deep uppercase";

  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface-alt text-ink-soft">
      <div className="container-wide pt-16 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link href="/" className="font-display text-[2.25rem] leading-none tracking-[-0.02em] text-ink">
              <span className="font-bold">Muniba</span>
              <span className="font-normal italic">Javed</span>
            </Link>
            <p className="mt-5 max-w-[34ch]">{siteConfig.tagline}</p>
            <p className="mt-4 max-w-[38ch] text-sm">{contact.location}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className={headingClass}>Explore</p>
            <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className={headingClass}>Contact</p>
            <ul>
              {siteConfig.email && (
                <li>
                  <a href={`mailto:${siteConfig.email}`} className={cn(linkClass, "break-all")}>
                    {siteConfig.email}
                  </a>
                </li>
              )}
              {linkedin && (
                <li>
                  <a href={linkedin.href} target="_blank" rel="noopener noreferrer" className={cn(linkClass, "gap-2")}>
                    <LinkedInIcon />
                    LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              )}
            </ul>
            <Button href={siteConfig.primaryCta.href} className="mt-6">
              {siteConfig.primaryCta.label}
            </Button>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[0.85rem]">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          {/* PLACEHOLDER: Privacy Policy / Terms links once those pages exist. */}
          <a href="#top" className={cn(linkClass, "gap-1.5 text-[0.85rem]")}>
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>

      {/* Oversized decorative wordmark, cropped by the footer's bottom edge */}
      <p
        aria-hidden="true"
        className="pointer-events-none mt-[clamp(2.5rem,5vw,5rem)] text-center font-display text-[clamp(2.5rem,15.5vw,16rem)] leading-[0.72] font-semibold tracking-[-0.04em] whitespace-nowrap text-line select-none"
      >
        Muniba <span className="font-normal italic">Javed</span>
      </p>
    </footer>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor" className="shrink-0">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/** Cached so the static shell can be prerendered under Cache Components. */
async function getBuildYear() {
  "use cache";
  return new Date().getFullYear();
}
