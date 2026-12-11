import { cn } from "@/lib/utils";

type ImagePlaceholderProps = {
  /** What real image belongs here, e.g. "Portrait: client at desk, 4:5". */
  label: string;
  /** CSS aspect ratio, e.g. "4 / 5", "16 / 9". */
  ratio?: string;
  className?: string;
};

/**
 * A clearly marked stand-in for client photography. Never ship this to
 * production, and never swap in random stock imagery as a "final" asset.
 * Search the codebase for <ImagePlaceholder before launch.
 */
export function ImagePlaceholder({ label, ratio = "4 / 5", className }: ImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      data-placeholder="image"
      style={{ aspectRatio: ratio }}
      className={cn(
        "flex w-full items-center justify-center rounded-image border border-dashed border-ink-mute/50",
        "bg-surface-alt bg-[repeating-linear-gradient(135deg,transparent_0_12px,rgb(30_43_48/0.04)_12px_24px)] p-6 text-center",
        className,
      )}
    >
      <span className="max-w-[24ch] text-sm font-medium text-ink-mute">
        <span className="block text-eyebrow uppercase">Image placeholder</span>
        {label}
      </span>
    </div>
  );
}
