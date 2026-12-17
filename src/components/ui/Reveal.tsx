"use client";

import { useSyncExternalStore, type ElementType, type ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  /** Element to render. Defaults to div. */
  as?: ElementType;
  /** Stagger delay in milliseconds. */
  delay?: number;
  className?: string;
  id?: string;
};

const noopSubscribe = () => () => {};

/**
 * Fades and rises its children the first time they scroll into view.
 * Progressive: the server HTML is always visible; hiding starts only after
 * hydration, so content never stays hidden if JavaScript is slow or fails.
 * Reduced motion: shown at once (base.css).
 */
export function Reveal({ children, as: Tag = "div", delay = 0, className, id }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  return (
    <Tag
      ref={ref}
      id={id}
      className={cn(hydrated && "reveal", (!hydrated || inView) && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
