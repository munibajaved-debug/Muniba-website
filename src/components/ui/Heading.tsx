import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Level = 1 | 2 | 3 | 4;
type Size = "display" | "h1" | "h2" | "h3" | "h4";

type HeadingProps = {
  /** Semantic level (document outline). One h1 per page. */
  level: Level;
  /** Visual size. Defaults to the size matching the level. */
  size?: Size;
  id?: string;
  className?: string;
  children: ReactNode;
};

const sizeClass: Record<Size, string> = {
  display: "text-display",
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
  h4: "text-h4",
};

/**
 * Keeps semantics (level) separate from appearance (size), so the outline
 * stays correct while the design stays flexible. Wrap a word in <em> for the
 * teal highlighter, or <s> for the orange strike-through (reference devices).
 */
export function Heading({ level, size, id, className, children }: HeadingProps) {
  const Tag = `h${level}` as const;
  const visual = size ?? (`h${level}` as Size);
  return (
    <Tag id={id} className={cn(sizeClass[visual], "font-display [&_em]:hl [&_s]:strike [&_s]:no-underline", className)}>
      {children}
    </Tag>
  );
}
