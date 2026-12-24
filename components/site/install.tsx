"use client";

import { useState } from "react";

import { CodeBlock } from "@/components/ui/code-block";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FONTS_CSS, FONTS_TSX, REGISTRY_ADD, REGISTRY_ENTRY, RUNNERS, TOKEN_IMPORT, TOKEN_PATHS, type Runner } from "@/lib/install";
import { cn } from "@/lib/utils";

import { Code } from "./frame";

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
          <TabsList variant="segmented" aria-label="Package manager" className="[&_button]:h-6 [&_button]:px-2 [&_button]:text-[12px]">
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

/**
 * The whole way in, in order. `stacked` is the installation page, which also
 * shows what to do by hand and in a src/ project.
 */
export function Steps({ items = "@plain/select @plain/dialog", stacked = false }: { items?: string; stacked?: boolean }) {
  const steps = [
    {
      title: "Add the registry",
      text: "Once per project. It needs React 19, Tailwind v4 and a components.json, which shadcn init writes.",
      block: (
        <div className="grid gap-3">
          <ShadcnCommand args={REGISTRY_ADD} />
          {stacked && (
            <>
              <p className="text-[14px] leading-relaxed text-ink-2">
                Or by hand: put this entry inside the outer braces of <Code>components.json</Code>. If the file already has <Code>registries</Code>, add
                only the <Code>@plain</Code> line.
              </p>
              <CodeBlock name="components.json" code={REGISTRY_ENTRY} />
            </>
          )}
        </div>
      ),
    },
    {
      title: "Add what you need",
      text: "Each piece brings the parts it depends on, the tokens included. In a project that has shadcn components, commit first: files with the same name are replaced.",
      block: <InstallCommand items={items} />,
    },
    {
      title: "Import the tokens",
      text: "The CLI writes styles/plain.css beside package.json. Import it last. Without it the components have no colours and no sizes.",
      block: (
        <div className="grid gap-3">
          <CodeBlock name="app/globals.css" code={TOKEN_IMPORT} />
          {stacked && (
            <>
              <p className="text-[14px] leading-relaxed text-ink-2">
                <Code>shadcn init</Code> writes the first three lines. If your project is older and one is missing, install <Code>tw-animate-css</Code>{" "}
                and <Code>shadcn</Code> and add it. The path of the last line depends on where your stylesheet is:
              </p>
              <ul className="grid gap-1.5 text-[14px] text-ink-2">
                {TOKEN_PATHS.map(([stylesheet, path]) => (
                  <li key={stylesheet}>
                    <Code>{stylesheet}</Code> imports <Code>{path}</Code>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      ),
    },
    {
      title: "Set the fonts",
      text: `The registry installs no fonts. Plain is drawn with Instrument Sans, and Geist Mono for data. Any pair works.${stacked ? "" : " The installation page has the lines that load them."}`,
      block: stacked ? (
        <div className="grid gap-3">
          <CodeBlock name="app/layout.tsx" code={FONTS_TSX} />
          <CodeBlock name="app/globals.css" code={FONTS_CSS} />
        </div>
      ) : (
        <CodeBlock name="app/globals.css" code={FONTS_CSS} />
      ),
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
