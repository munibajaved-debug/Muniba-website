import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";

export default function NotFound() {
  return (
    <Section className="flex min-h-[60dvh] items-center">
      <p className="text-eyebrow font-semibold text-accent-deep uppercase">404</p>
      <Heading level={1} className="mt-4">
        Page not found
      </Heading>
      <p className="mt-6 max-w-[48ch] text-lead">The page you’re looking for has moved or doesn’t exist.</p>
      <div className="mt-10">
        <Button href="/">Back to home</Button>
      </div>
    </Section>
  );
}
