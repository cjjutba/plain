import Link from "next/link";

import { CopyButton } from "@/components/ui/copy-button";
import { cn } from "@/lib/utils";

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

/** Goes under a bare add command, which fails in a project that has no @plain registry yet. */
export function RegistryFirst({ className }: { className?: string }) {
  return (
    <p className={cn("text-[13px] text-ink-2", className)}>
      New to Plain?{" "}
      <Link href="/docs/installation" className="text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand focus-ring">
        Add the registry first
      </Link>
      .
    </p>
  );
}
