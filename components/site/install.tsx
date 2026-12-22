"use client";

import { useState } from "react";

import { CodeBlock } from "@/components/ui/code-block";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { REGISTRY_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

const RUNNERS = {
  pnpm: "pnpm dlx",
  npm: "npx",
  yarn: "yarn dlx",
  bun: "bunx --bun",
} as const;
type Runner = keyof typeof RUNNERS;

/** The add command for one or more registry items, with a tab per package manager. */
export function InstallCommand({ items, className }: { items: string; className?: string }) {
  const [runner, setRunner] = useState<Runner>("pnpm");
  return (
    <CodeBlock
      className={className}
      name="terminal"
      code={`${RUNNERS[runner]} shadcn@latest add ${items}`}
      head={
        <Tabs value={runner} onValueChange={(v) => setRunner(v as Runner)}>
          <TabsList variant="segmented" aria-label="Package manager" className="[&_button]:h-6 [&_button]:px-2 [&_button]:text-[12px]">
            {Object.keys(RUNNERS).map((r) => (
              <TabsTrigger key={r} value={r}>
                {r}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      }
    />
  );
}

export function Steps({ items = "@plain/select @plain/dialog", stacked = false }: { items?: string; stacked?: boolean }) {
  const steps = [
    {
      title: "Add the registry",
      text: "Once per project, in components.json. The project needs React, Tailwind v4 and shadcn set up.",
      block: <CodeBlock name="components.json" code={`{\n  "registries": {\n    "@plain": "${REGISTRY_URL}"\n  }\n}`} />,
    },
    {
      title: "Add what you need",
      text: "Each piece brings the parts it depends on, the tokens included. The source lands in your repo.",
      block: <InstallCommand items={items} />,
    },
    {
      title: "Import the tokens",
      text: "The CLI writes styles/plain.css. Import it after shadcn's own CSS, and you're done.",
      block: <CodeBlock name="app/globals.css" code={'@import "shadcn/tailwind.css";\n@import "../styles/plain.css";'} />,
    },
  ];

  return (
    <ol className="relative grid gap-10">
      <span aria-hidden className="absolute top-3 bottom-3 left-[11.5px] w-px bg-line" />
      {steps.map((s, n) => (
        <li key={s.title} className={cn("relative grid gap-4 pl-11", !stacked && "lg:grid-cols-[minmax(0,300px)_1fr] lg:gap-10")}>
          <span className="absolute top-0 left-0 grid size-6 place-items-center rounded-pill bg-ink text-[12px] font-semibold text-page tabular-nums ring-4 ring-page">
            {n + 1}
          </span>
          <div>
            <h3 className="text-[15px] leading-6 font-medium text-ink">{s.title}</h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">{s.text}</p>
          </div>
          <div className="min-w-0">{s.block}</div>
        </li>
      ))}
    </ol>
  );
}
