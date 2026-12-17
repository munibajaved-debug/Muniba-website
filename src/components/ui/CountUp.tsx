"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useInView } from "@/hooks/useInView";

const NUMBER = /\d[\d,]*(?:\.\d+)?/g;
const DURATION = 1600;

const noopSubscribe = () => () => {};
const prefersMotion = () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Rebuild `value` with every number scaled by `progress` (0–1), keeping commas and decimals. */
function format(value: string, progress: number) {
  return value.replace(NUMBER, (match) => {
    const decimals = match.includes(".") ? match.split(".")[1].length : 0;
    const target = Number(match.replace(/,/g, ""));
    const current = target * progress;
    const fixed = current.toFixed(decimals);
    return match.includes(",") ? Number(fixed).toLocaleString("en-US", { minimumFractionDigits: decimals }) : fixed;
  });
}

/**
 * Counts the numbers inside a stat ("2K → 35K", "193% & 221%", "162,861") up from zero
 * the first time it scrolls into view. Renders the final value on the server and for
 * reduced-motion users; screen readers always get the final value.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>({ rootMargin: "0px 0px -15% 0px" });
  // Server and first client render agree on "not animated", so the final value is the markup.
  const animate = useSyncExternalStore(noopSubscribe, prefersMotion, () => false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!animate || !inView) return;
    let frame = 0;
    let start: number | undefined;
    const tick = (now: number) => {
      start ??= now; // first frame's timestamp, so start and now share one clock
      const t = Math.min((now - start) / DURATION, 1);
      setProgress(1 - Math.pow(1 - t, 3)); // ease-out cubic
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [animate, inView]);

  const shown = animate ? progress : 1;

  return (
    <span ref={ref} className={className}>
      {/* The invisible final value reserves the space, so the layout doesn't shift while counting. */}
      <span aria-hidden="true" className="inline-grid">
        <span className="invisible col-start-1 row-start-1">{value}</span>
        <span className="col-start-1 row-start-1">{format(value, shown)}</span>
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
