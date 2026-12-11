import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small uppercase label above a section heading. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("font-sans text-eyebrow font-semibold text-accent-deep uppercase", className)}>{children}</p>;
}
