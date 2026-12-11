import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({ title: "Style guide", path: "/styleguide", noIndex: true });

const swatches = [
  ["surface", "bg-surface"],
  ["surface-alt", "bg-surface-alt"],
  ["surface-raised", "bg-surface-raised"],
  ["ink", "bg-ink"],
  ["ink-soft", "bg-ink-soft"],
  ["ink-mute", "bg-ink-mute"],
  ["line", "bg-line"],
  ["accent", "bg-accent"],
  ["accent-strong", "bg-accent-strong"],
  ["support", "bg-support"],
] as const;

/**
 * Internal living style guide: renders every design token and UI primitive.
 * Not linked from navigation, noindexed and excluded from the sitemap.
 * Update it whenever a token or primitive changes.
 */
export default function StyleguidePage() {
  return (
    <>
      <Section spacing="tight">
        <Eyebrow>Internal · provisional tokens</Eyebrow>
        <Heading level={1} className="mt-4">
          Style guide
        </Heading>
        <p className="mt-6 max-w-[60ch] text-lead">
          The colours and fonts are provisional placeholders until the brand identity is supplied. Edit them in{" "}
          <code className="text-base">src/styles/theme.css</code> and{" "}
          <code className="text-base">src/config/fonts.ts</code>.
        </p>
      </Section>

      <Section tone="alt" spacing="tight" labelledBy="sg-colour">
        <Heading level={2} size="h3" id="sg-colour">
          Colour
        </Heading>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {swatches.map(([name, cls]) => (
            <li key={name}>
              <div className={`${cls} h-24 rounded-card border border-line`} />
              <p className="mt-2 text-sm font-medium text-ink">{name}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section spacing="tight" labelledBy="sg-type">
        <Heading level={2} size="h3" id="sg-type">
          Typography
        </Heading>
        <div className="mt-8 space-y-6">
          <p className="font-display text-display text-ink">
            Display <em className="hl">highlight</em> <s className="strike no-underline">strike</s>
          </p>
          <p className="font-display text-h1 text-ink">Heading 1</p>
          <p className="font-display text-h2 text-ink">Heading 2</p>
          <p className="font-display text-h3 text-ink">Heading 3</p>
          <p className="font-display text-h4 text-ink">Heading 4</p>
          <p className="max-w-[60ch] text-lead">Lead paragraph: one or two sentences introducing a section.</p>
          <p className="max-w-[65ch]">
            Body copy sits at 17px with a 1.7 line height and a 60–70 character measure for comfortable reading.
          </p>
          <Eyebrow>Eyebrow label</Eyebrow>
        </div>
      </Section>

      <Section tone="alt" spacing="tight" labelledBy="sg-buttons">
        <Heading level={2} size="h3" id="sg-buttons">
          Buttons
        </Heading>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="#">Primary</Button>
          <Button href="#" variant="secondary">
            Secondary
          </Button>
          <Button href="#" variant="ghost">
            Text link
          </Button>
          <Button size="lg">Large button</Button>
        </div>
      </Section>

      <Section tone="ink" spacing="tight" labelledBy="sg-dark">
        <Heading level={2} size="h3" id="sg-dark">
          Dark section
        </Heading>
        <p className="mt-4 max-w-[55ch]">Used for credibility strips, closing CTAs and the footer.</p>
        <div className="mt-8">
          <Button href="#" variant="inverse">
            Inverse button
          </Button>
        </div>
      </Section>

      <Section spacing="tight" labelledBy="sg-images">
        <Heading level={2} size="h3" id="sg-images">
          Image placeholders
        </Heading>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          <ImagePlaceholder label="Portrait, 4:5" />
          <ImagePlaceholder label="Portrait, 3:4" ratio="3 / 4" />
          <ImagePlaceholder label="Landscape, 3:2" ratio="3 / 2" className="self-start" />
        </div>
      </Section>
    </>
  );
}
