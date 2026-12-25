"use client";

import { useState } from "react";
import Link from "next/link";

import { ClaudeCodeIcon, CodexIcon, CursorIcon, GeminiIcon, VSCodeIcon } from "@/components/site/brand-icons";
import { CopyButton } from "@/components/ui/copy-button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RUNNERS, type Runner } from "@/lib/install";
import { cn } from "@/lib/utils";

const LOGOS: Record<string, React.ComponentType<React.ComponentProps<"svg">>> = { "claude-code": ClaudeCodeIcon, codex: CodexIcon, "grok-build": CursorIcon, gemini: GeminiIcon, vscode: VSCodeIcon };

function Line({ code, copy }: { code: string; copy: string }) {
  return (
    <div className="mt-5 flex items-start gap-3 rounded-[16px] bg-fill p-4 pl-5">
      <code className="min-h-[5.1em] min-w-0 flex-1 py-1 font-mono text-[13px] leading-[1.7] wrap-anywhere">{code}</code>
      <CopyButton value={code} label={copy} />
    </div>
  );
}

/** One line to copy, for an agent or by hand. */
export function Start({ clients, item }: { clients: { id: string; label: string; code: string }[]; item: string }) {
  const [at, setAt] = useState(0);
  const [runner, setRunner] = useState<Runner>("pnpm");
  return (
    <Tabs defaultValue="agent" className="gap-0">
      <TabsList variant="line" aria-label="How to install">
        <TabsTrigger value="agent">With your agent</TabsTrigger>
        <TabsTrigger value="hand">By hand</TabsTrigger>
      </TabsList>
      <TabsContent value="agent" className="mt-5">
        <div role="group" aria-label="Agent" className="-ml-2 flex h-10 gap-1">
          {clients.map((one, n) => {
            const Logo = LOGOS[one.id];
            return (
              <button key={one.id} type="button" aria-label={one.label} title={one.label} aria-pressed={n === at} onClick={() => setAt(n)} className={cn("grid size-10 place-items-center rounded-[12px] opacity-55 transition-[background-color,opacity] hover:opacity-100 focus-ring", n === at && "bg-fill opacity-100")}>
                <Logo className="size-5" />
              </button>
            );
          })}
        </div>
        <Line code={clients[at].code} copy={`Copy the command for ${clients[at].label}`} />
      </TabsContent>
      <TabsContent value="hand" className="mt-5">
        <div role="group" aria-label="Package manager" className="-ml-2 flex h-10 items-center gap-1">
          {(Object.keys(RUNNERS) as Runner[]).map((one) => (
            <button key={one} type="button" aria-pressed={one === runner} onClick={() => setRunner(one)} className={cn("h-9 rounded-pill px-3 font-mono text-[13px] text-ink-2 transition-colors hover:text-ink focus-ring", one === runner && "bg-fill text-ink")}>
              {one}
            </button>
          ))}
        </div>
        <Line code={`${RUNNERS[runner]} shadcn@latest add ${item}`} copy="Copy the install command" />
      </TabsContent>
      <p className="mt-5 text-[14px] text-ink-2">
        First time in a project?{" "}
        <Link href="/docs/installation" className="rounded-sm text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink focus-ring">
          Add the registry
        </Link>
      </p>
    </Tabs>
  );
}
