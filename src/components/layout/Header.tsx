"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

/**
 * Sticky site header: wordmark left, nav centre/right, primary CTA far right.
 * Gains a background once the page scrolls. Below lg it collapses to a
 * full-screen menu.
 *
 * PLACEHOLDER: the wordmark is text until the client logo arrives
 * (/public/brand). Swap it for next/image (or an inline SVG) then.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock scroll and listen for Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,box-shadow] duration-300",
        // Solid oat background (as in the reference). No backdrop-filter: it would
        // collapse the fixed-position mobile menu.
        "bg-surface",
        scrolled || open ? "shadow-[0_1px_0_var(--color-line)]" : "",
      )}
    >
      <div className="container-wide flex h-19 items-center justify-between gap-6">
        <Link
          href="/"
          className="shrink-0 font-display text-[1.75rem] leading-none tracking-[-0.02em] text-ink"
          aria-label={`${siteConfig.name}, home`}
        >
          {/* PLACEHOLDER wordmark until Muniba's logo is supplied */}
          <span className="font-bold">Muniba</span>
          <span className="font-normal italic">Javed</span>
        </Link>

        <nav aria-label="Main" className="hidden flex-1 items-center justify-between gap-9 pl-12 lg:flex">
          <ul className="mx-auto flex items-center gap-10">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "text-[0.9375rem] font-medium text-ink-soft transition-colors hover:text-ink",
                    "aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href={siteConfig.primaryCta.href} size="lg">
            {siteConfig.primaryCta.label}
          </Button>
        </nav>

        <button
          type="button"
          className="-mr-2 inline-flex size-11 items-center justify-center rounded-pill text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="relative block h-3.5 w-6">
            <span
              className={cn(
                "absolute left-0 h-0.5 w-6 bg-current transition-transform duration-300",
                open ? "top-1.5 rotate-45" : "top-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-0.5 w-6 bg-current transition-transform duration-300",
                open ? "top-1.5 -rotate-45" : "top-3",
              )}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-19 bottom-0 overflow-y-auto bg-surface lg:hidden"
      >
        <nav aria-label="Mobile" className="container-site flex min-h-full flex-col gap-10 py-10">
          <ul className="flex flex-col gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line py-4 font-display text-h3 text-ink aria-[current=page]:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href={siteConfig.primaryCta.href} size="lg" className="w-full">
            {siteConfig.primaryCta.label}
          </Button>
        </nav>
      </div>
    </header>
  );
}
