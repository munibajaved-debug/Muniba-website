import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A visible, clearly marked gap for copy the client has not supplied yet.
 * Never ship to production. Search for <ContentPlaceholder before launch.
 */
export function ContentPlaceholder({
  title,
  children,
  className,
}: {
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-placeholder="content"
      className={cn("rounded-card border border-dashed border-ink-mute/50 bg-surface-alt/60 p-6 text-sm", className)}
    >
      <p className="text-eyebrow font-semibold text-ink-mute uppercase">Content pending</p>
      <p className="mt-2 font-medium text-ink">{title}</p>
      {children && <div className="mt-1 text-ink-mute">{children}</div>}
    </div>
  );
}
