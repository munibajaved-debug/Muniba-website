"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

type CopyButtonProps = {
  text: string;
  label: string;
  copiedLabel?: string;
  className?: string;
};

/** Copies `text` to the clipboard and briefly confirms it (announced to screen readers). */
export function CopyButton({ text, label, copiedLabel = "Copied", className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <Button onClick={copy} className={className}>
      <span aria-live="polite">{copied ? copiedLabel : label}</span>
    </Button>
  );
}
