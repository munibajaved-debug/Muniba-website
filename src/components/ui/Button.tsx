import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn, isExternalHref } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "inverse";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-pill font-sans font-semibold tracking-[0.01em] " +
  "transition-[background-color,color,border-color,transform] duration-200 ease-out-soft " +
  "active:translate-y-px disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent shadow-soft hover:-translate-y-px hover:bg-accent-lift active:bg-accent-strong",
  secondary: "px-0! text-ink hover:text-accent-deep [&_.arrow]:transition-transform hover:[&_.arrow]:translate-x-1",
  ghost: "text-ink underline decoration-accent decoration-2 underline-offset-[6px] hover:decoration-ink px-0!",
  inverse: "px-0! text-on-ink hover:text-accent-lift [&_.arrow]:transition-transform hover:[&_.arrow]:translate-x-1",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-6 text-[0.95rem]",
  lg: "min-h-13 px-[1.8rem] text-[1.02rem]",
};

type CommonProps = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

type ButtonAsLink = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className">;
type ButtonAsButton = CommonProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className">;

export type ButtonProps = ButtonAsLink | ButtonAsButton;

/**
 * The only button/CTA primitive. Renders <Link> for internal hrefs,
 * <a> for external ones, and <button> when no href is given.
 * Minimum touch target 44px.
 */
export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(base, variants[variant], sizes[size], className);
  const content =
    variant === "secondary" || variant === "inverse" ? (
      <>
        {children}
        <span aria-hidden="true" className="arrow inline-block">
          →
        </span>
      </>
    ) : (
      children
    );

  if (props.href !== undefined) {
    const { href, variant: _v, size: _s, className: _c, children: _ch, ...rest } = props;
    if (isExternalHref(href)) {
      const external = /^(https?:)?\/\//.test(href);
      return (
        <a
          href={href}
          className={classes}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...rest}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, type = "button", ...rest } = props;
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
