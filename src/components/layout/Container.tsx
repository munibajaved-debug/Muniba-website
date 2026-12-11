import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerProps = {
  children: ReactNode;
  /** "site" = 1280px content width (default), "wide" = 1480px, "prose" = reading width */
  size?: "site" | "wide" | "prose";
  as?: ElementType;
  className?: string;
};

const sizes = {
  site: "container-site",
  wide: "container-wide",
  prose: "container-site max-w-[calc(var(--container-prose)+6rem)]",
} as const;

/** Horizontal width + gutters. Every section's content sits inside one. */
export function Container({ children, size = "site", as: Tag = "div", className }: ContainerProps) {
  return <Tag className={cn(sizes[size], className)}>{children}</Tag>;
}
