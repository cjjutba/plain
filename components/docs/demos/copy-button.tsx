"use client";

import { CopyButton } from "@/components/ui/copy-button";

export default function CopyButtonDemo() {
  const command = "npx shadcn@latest add @plain/button";
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex h-10 max-w-full items-center gap-2 rounded-pill border border-line bg-surface pr-1.5 pl-4 font-mono text-[13px] shadow-card">
        <span className="truncate">{command}</span>
        <CopyButton value={command} label="Copy command" />
      </div>
      <div className="flex items-center gap-2">
        <CopyButton value="https://plain.cjjutba.dev" variant="secondary" size="default" className="text-ink">
          Copy link
        </CopyButton>
        <CopyButton value="pk_live_51HqY" variant="outline" size="default" className="text-ink">
          Copy
        </CopyButton>
      </div>
    </div>
  );
}
