"use client";

import { useState } from "react";

import { CodeBlock } from "@/components/ui/code-block";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RUNNERS, type Runner } from "@/lib/install";
import { cn } from "@/lib/utils";

import { ROUND_SWITCH } from "./round";

/** One shadcn command, with a tab per package manager. */
export function ShadcnCommand({ args, className }: { args: string; className?: string }) {
  const [runner, setRunner] = useState<Runner>("pnpm");
  return (
    <CodeBlock
      className={className}
      name="terminal"
      code={`${RUNNERS[runner]} shadcn@latest ${args}`}
      head={
        <Tabs value={runner} onValueChange={(v) => setRunner(v as Runner)}>
          <TabsList variant="segmented" aria-label="Package manager" className={cn(ROUND_SWITCH, "[&_button]:h-6 [&_button]:px-2 max-sm:[&_button]:px-1.5 [&_button]:text-[12px]")}>
            {Object.keys(RUNNERS).map((r) => (
              /* These change the command and have no panels, so there is nothing to point at. */
              <TabsTrigger key={r} value={r} aria-controls={undefined}>
                {r}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      }
    />
  );
}

/** The add command for one or more registry items. */
export function InstallCommand({ items, className }: { items: string; className?: string }) {
  return <ShadcnCommand args={`add ${items}`} className={className} />;
}
