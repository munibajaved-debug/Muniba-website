import Link from "next/link";
import { mainNav, siteConfig, socialLinks } from "@/config/site";

/**
 * Footer structure: brand + positioning + socials | navigation columns |
 * legal row. Columns are PLACEHOLDERS until the final sitemap is agreed.
 */
export async function Footer() {
  const year = await getBuildYear();
  const socials = socialLinks.filter((s) => s.href);

  return (
    <footer className="bg-ink text-on-ink-soft">
      <div className="container-wide grid gap-12 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <Link href="/" className="font-display text-3xl text-on-ink">
            {siteConfig.name}
          </Link>
          <p className="mt-4 max-w-[36ch]">{siteConfig.tagline}</p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-5" aria-label="Social media">
              {socials.map((s) => (
                <li key={s.platform}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-on-ink">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-8">
          <p className="text-eyebrow font-semibold text-on-ink uppercase">Explore</p>
          <ul className="mt-5 space-y-3">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-on-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="text-eyebrow font-semibold text-on-ink uppercase">Contact</p>
          <ul className="mt-5 space-y-3">
            {siteConfig.email ? (
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-on-ink">
                  {siteConfig.email}
                </a>
              </li>
            ) : (
              <li className="text-sm italic opacity-70">Contact details pending</li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-on-ink/15">
        <div className="container-wide flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          {/* PLACEHOLDER: add Privacy Policy / Terms links once those pages exist. */}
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
