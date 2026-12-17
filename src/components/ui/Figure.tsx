import Image from "next/image";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";

type FigureProps = {
  image: ImageAsset;
  sizes: string;
  priority?: boolean;
  /** Optional display ratio (e.g. "16 / 10"): crops the image from the top. */
  crop?: string;
  className?: string;
};

/** Screenshot / image with a framed treatment and optional caption. */
export function Figure({ image, sizes, priority, crop, className }: FigureProps) {
  return (
    <figure className={cn("flex flex-col", className)}>
      <div className="overflow-hidden rounded-card border border-line bg-surface-raised p-2 shadow-soft">
        <Image
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt}
          sizes={sizes}
          priority={priority}
          className={cn("h-auto w-full rounded-image", crop && "object-cover object-top")}
          style={crop ? { aspectRatio: crop } : undefined}
        />
      </div>
      {image.caption && <figcaption className="mt-3 text-sm text-ink-mute">{image.caption}</figcaption>}
    </figure>
  );
}
