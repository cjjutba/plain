"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = async (value: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return { copied, copy };
}

export function CopyButton({ value, label, className }: { value: string; label: string; className?: string }) {
  const { copied, copy } = useCopy();
  return (
    <Button variant="ghost" size="icon-sm" aria-label={copied ? "Copied" : label} className={cn("text-ink-2", className)} onClick={() => copy(value)}>
      {copied ? <CheckIcon className="text-ok" /> : <CopyIcon />}
    </Button>
  );
}

/** A grey pill naming the registry item. Click copies the full install command. */
export function CopyPill({ label, value }: { label: string; value: string }) {
  const { copied, copy } = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(value)}
      aria-label={copied ? "Copied" : `Copy: ${value}`}
      className="inline-flex h-7 shrink-0 items-center gap-1.5 rounded-pill bg-fill px-2.5 font-mono text-[11.5px] text-ink-2 transition-colors outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-brand [&_svg]:size-3.5"
    >
      {label}
      {copied ? <CheckIcon className="text-ok" /> : <CopyIcon />}
    </button>
  );
}

/** One shell command on a pill, with a copy button. */
export function Command({ value, className }: { value: string; className?: string }) {
  return (
    <div
      className={cn(
        "inline-flex h-10 max-w-full items-center gap-2.5 rounded-pill border border-line bg-surface pr-1.5 pl-4 font-mono text-[13px] shadow-card",
        className,
      )}
    >
      <span aria-hidden className="text-ink-3 select-none">
        $
      </span>
      <code className="min-w-0 truncate text-ink">{value}</code>
      <CopyButton value={value} label="Copy command" />
    </div>
  );
}

/** A file or terminal snippet in a card, with its name and a copy button. */
export function CodeBlock({
  name,
  code,
  className,
  head,
}: {
  name: string;
  code: string;
  className?: string;
  /** Extra controls in the header, before the copy button. */
  head?: React.ReactNode;
}) {
  return (
    <div className={cn("overflow-hidden rounded-[14px] border border-line bg-surface shadow-card", className)}>
      <div className="flex h-11 items-center gap-2 border-b border-line pr-1.5 pl-4">
        <span className="mr-auto font-mono text-[12px] text-ink-3">{name}</span>
        {head}
        <CopyButton value={code} label={`Copy ${name}`} />
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 font-mono text-[12.5px] leading-[1.7] text-ink">
        <code>{code}</code>
      </pre>
    </div>
  );
}
