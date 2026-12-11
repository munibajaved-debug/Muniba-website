"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Report when an element first scrolls into view. Pair with the `reveal`
 * utility: <div ref={ref} className={cn("reveal", inView && "is-visible")}>.
 * Reduced-motion users are handled in CSS (base.css).
 */
export function useInView<T extends Element>(options: IntersectionObserverInit = { rootMargin: "0px 0px -10% 0px" }) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        observer.disconnect();
      }
    }, options);

    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return { ref, inView };
}
