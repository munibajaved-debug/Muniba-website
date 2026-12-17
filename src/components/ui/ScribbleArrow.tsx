import { cn } from "@/lib/utils";

/** Hand-drawn arrow that pairs with handwritten (Caveat) notes. Decorative. */
export function ScribbleArrow({ className }: { className?: string }) {
  return (
    <svg
      width="44"
      height="30"
      viewBox="0 0 44 30"
      fill="none"
      aria-hidden="true"
      className={cn("-mt-1 shrink-0", className)}
    >
      <path d="M42 26c-10 2-22 1-30-6C8 17 5 12 4 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M1 10l3-6 5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
