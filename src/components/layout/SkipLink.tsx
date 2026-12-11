/** First focusable element on every page: lets keyboard users bypass the nav. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded-pill focus:bg-ink focus:px-5 focus:py-3 focus:text-on-ink"
    >
      Skip to content
    </a>
  );
}
