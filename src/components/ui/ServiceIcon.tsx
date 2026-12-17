import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Line icons for the four service groups, keyed by group slug. */
const paths: Record<string, ReactNode> = {
  // Strategy & planning: calendar with a plotted point
  strategy: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <circle cx="15" cy="15" r="1.75" />
    </>
  ),
  // Writing & publishing: pen nib on a line
  content: (
    <>
      <path d="M14.5 4.5l5 5L9 20H4v-5L14.5 4.5z" />
      <path d="M12.5 6.5l5 5" />
    </>
  ),
  // Outreach & engagement: two speech bubbles
  growth: (
    <>
      <path d="M4 5.5h11a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3H4A1.5 1.5 0 0 1 2.5 13V7A1.5 1.5 0 0 1 4 5.5z" />
      <path d="M16.5 9.5H20a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5h-1v3l-3.5-3H12" />
    </>
  ),
  // Reporting: rising bar chart
  reporting: (
    <>
      <path d="M3.5 20.5h17" />
      <path d="M6.5 20.5v-6M11 20.5v-10M15.5 20.5v-7.5M20 20.5V4.5" />
    </>
  ),
};

export function ServiceIcon({ slug, className }: { slug: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-6", className)}
    >
      {paths[slug]}
    </svg>
  );
}
