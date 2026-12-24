"use client";

import { useState } from "react";
import Link from "next/link";

import { ClaudeCodeIcon, CodexIcon, CursorIcon, GeminiIcon, VSCodeIcon } from "@/components/site/brand-icons";
import { CopyButton } from "@/components/ui/copy-button";
import { RUNNERS, type Runner } from "@/lib/install";
import { cn } from "@/lib/utils";

const LOGOS: Record<string, React.ComponentType<React.ComponentProps<"svg">>> = { "claude-code": ClaudeCodeIcon, codex: CodexIcon, "grok-build": CursorIcon, gemini: GeminiIcon, vscode: VSCodeIcon };

function Way({ title, code, copy, children }: { title: string; code: string; copy: string; children: React.ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col">
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h3 className="text-[16px] font-medium">{title}</h3>
        {children}
      </div>
      <div className="mt-4 flex flex-1 items-start gap-3 rounded-[16px] bg-page p-4 pl-5">
        <code className="min-h-[3.4em] min-w-0 flex-1 py-1 font-mono text-[12px] leading-[1.7] sm:text-[13px] wrap-anywhere">{code}</code>
        <CopyButton value={code} label={copy} />
      </div>
    </div>
  );
}

/** The two ways in, each one line to copy. Always dark, so the page has one place that stands apart. */
export function Start({ clients, item, heading }: { clients: { id: string; label: string; code: string }[]; item: string; heading: React.ReactNode }) {
  const [at, setAt] = useState(0);
  const [runner, setRunner] = useState<Runner>("pnpm");
  return (
    <div className="dark rounded-[28px] bg-surface px-6 py-9 text-ink sm:p-12">
      {heading}
      <div className="mt-9 grid gap-x-10 gap-y-9 lg:grid-cols-2">
        <Way title="With your agent" code={clients[at].code} copy={`Copy the command for ${clients[at].label}`}>
          <div role="group" aria-label="Agent" className="-mr-1 flex gap-1">
            {clients.map((one, n) => {
              const Logo = LOGOS[one.id];
              return (
                <button key={one.id} type="button" aria-label={one.label} title={one.label} aria-pressed={n === at} onClick={() => setAt(n)} className={cn("grid size-10 place-items-center rounded-[12px] opacity-55 transition-[background-color,opacity] hover:opacity-100 focus-ring", n === at && "bg-fill opacity-100")}>
                  <Logo className="size-5" />
                </button>
              );
            })}
          </div>
        </Way>
        <Way title="By hand" code={`${RUNNERS[runner]} shadcn@latest add ${item}`} copy="Copy the install command">
          <div role="group" aria-label="Package manager" className="-mr-1 flex gap-1">
            {(Object.keys(RUNNERS) as Runner[]).map((one) => (
              <button key={one} type="button" aria-pressed={one === runner} onClick={() => setRunner(one)} className={cn("h-9 rounded-pill px-3 font-mono text-[13px] text-ink-2 transition-colors hover:text-ink focus-ring", one === runner && "bg-fill text-ink")}>
                {one}
              </button>
            ))}
          </div>
        </Way>
      </div>
      <p className="mt-6 text-[14px] text-ink-2">
        For React 19 and Tailwind CSS v4. First time in a project?{" "}
        <Link href="/docs/installation" className="rounded-sm text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink focus-ring">
          Add the registry
        </Link>
      </p>
    </div>
  );
}
