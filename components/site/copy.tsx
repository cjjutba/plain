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
