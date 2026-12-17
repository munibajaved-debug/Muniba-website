import Image from "next/image";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";

type FigureProps = {
  image: ImageAsset;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** Screenshot / image with a framed treatment and optional caption. */
export function Figure({ image, sizes, priority, className }: FigureProps) {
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
          className="h-auto w-full rounded-image"
        />
      </div>
      {image.caption && <figcaption className="mt-3 text-sm text-ink-mute">{image.caption}</figcaption>}
    </figure>
  );
}
