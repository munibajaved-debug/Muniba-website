import { Figure } from "@/components/ui/Figure";
import { cn } from "@/lib/utils";
import { caseStudyImages } from "@/content/site-content";

/**
 * Featured case study visuals: Favikon ranking card and top posts side by side,
 * the New in Asia feature below, cropped to its headline and banner so the
 * gallery doesn't tower over the text column.
 */
export function CaseStudyGallery({ className }: { className?: string }) {
  return (
    <div className={cn("grid items-start gap-6 sm:grid-cols-2", className)}>
      <Figure image={caseStudyImages.ranking} sizes="(min-width: 1024px) 26vw, (min-width: 640px) 45vw, 100vw" />
      <Figure image={caseStudyImages.topPosts} sizes="(min-width: 1024px) 26vw, (min-width: 640px) 45vw, 100vw" />
      <Figure
        image={caseStudyImages.feature}
        crop="16 / 9"
        sizes="(min-width: 1024px) 52vw, 100vw"
        className="sm:col-span-2"
      />
    </div>
  );
}
