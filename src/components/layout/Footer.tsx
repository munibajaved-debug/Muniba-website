import Link from "next/link";
import { mainNav, siteConfig, socialLinks } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Light sand footer (reference style): wordmark + positioning + socials,
 * serif-headed link columns, and a bottom legal row.
 */
export async function Footer() {
  const year = await getBuildYear();
  const socials = socialLinks.filter((s) => s.href);
  const linkClass = "flex min-h-11 items-center text-ink-soft transition-colors hover:text-accent-deep";

  return (
    <footer className="bg-surface-alt text-ink-soft">
      <div className="container-wide py-12 md:py-18">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="font-display text-[2rem] leading-none tracking-[-0.02em] text-ink">
              <span className="font-bold">Muniba</span>
              <span className="font-normal italic">Javed</span>
            </Link>
            <p className="mt-4 max-w-[30ch] text-[0.96rem]">{siteConfig.tagline}</p>
            {socials.length > 0 && (
              <ul className="mt-4 flex gap-5" aria-label="Social media">
                {socials.map((s) => (
                  <li key={s.platform}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="mb-1.5 font-display text-[1.45rem] leading-tight font-semibold text-ink">Explore</p>
            <ul>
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
            <p className="mb-1.5 font-display text-[1.45rem] leading-tight font-semibold text-ink">Contact</p>
            <ul>
              {siteConfig.email ? (
                <li>
                  <a href={`mailto:${siteConfig.email}`} className={cn(linkClass, "break-all")}>
                    {siteConfig.email}
                  </a>
                </li>
              ) : (
                /* PLACEHOLDER: Muniba's email */
                <li className="flex min-h-11 items-center text-sm italic opacity-70">Contact details pending</li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-[0.85rem]">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          {/* PLACEHOLDER: Privacy Policy / Terms links once those pages exist. */}
        </div>
      </div>
    </footer>
  );
}

/** Cached so the static shell can be prerendered under Cache Components. */
async function getBuildYear() {
  "use cache";
  return new Date().getFullYear();
}
