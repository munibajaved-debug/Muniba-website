/**
 * Orange marquee band of italic serif phrases separated by stars (reference style).
 * The list is rendered twice so the -50% translate loops seamlessly.
 * Reduced-motion users see it static (global rule in base.css).
 */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const set = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="font-display text-[clamp(1.3rem,2.3vw,2.1rem)] italic">{item}</span>
          <Star />
        </span>
      ))}
    </div>
  );

  return (
    <section aria-label={label} className="overflow-hidden bg-accent py-[clamp(0.85rem,1.6vw,1.35rem)] text-on-ink">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {set(false)}
        {set(true)}
      </div>
    </section>
  );
}

function Star() {
  return (
    <span
      aria-hidden="true"
      className="mx-[0.7em] inline-block size-[0.75rem] bg-ink [clip-path:polygon(50%_0,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)]"
    />
  );
}
