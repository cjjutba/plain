"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { CheckIcon } from "@/components/icons/check";
import { ClaudeCodeIcon, CodexIcon, CursorIcon, GeminiIcon, VSCodeIcon } from "@/components/site/brand-icons";
import { CopyButton } from "@/components/ui/copy-button";
import type { Picture } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { PlainMark } from "@/components/blocks/plain-mark";
import { useLessMotion, useSeen } from "./seen";

const LOGOS: Record<string, React.ComponentType<React.ComponentProps<"svg">>> = { "claude-code": ClaudeCodeIcon, codex: CodexIcon, "grok-build": CursorIcon, gemini: GeminiIcon, vscode: VSCodeIcon };

/** Pick an agent and copy the line that connects it. */
export function AgentLine({ clients }: { clients: { id: string; label: string; code: string }[] }) {
  const [at, setAt] = useState(0);
  return (
    <div>
      <div role="group" aria-label="Agent" className="-ml-2 flex gap-1">
        {clients.map((one, n) => {
          const Logo = LOGOS[one.id];
          return (
            <button key={one.id} type="button" aria-label={one.label} title={one.label} aria-pressed={n === at} onClick={() => setAt(n)} className="grid size-11 place-items-center rounded-[12px] opacity-50 transition-[background-color,opacity] hover:opacity-100 focus-ring aria-pressed:bg-fill aria-pressed:opacity-100">
              <Logo className="size-[22px]" />
            </button>
          );
        })}
      </div>
      {/* As tall as the longest line, so nothing under it moves when the agent changes. */}
      <div className="mt-4 flex min-h-[92px] items-center gap-3 rounded-[20px] bg-fill p-3.5 pl-5">
        <code className="min-w-0 flex-1 font-mono text-[13px] leading-[1.65] wrap-anywhere">{clients[at].code}</code>
        <CopyButton value={clients[at].code} label={`Copy the command for ${clients[at].label}`} />
      </div>
      <p className="mt-4 text-[14px] text-ink-2">
        No agent?{" "}
        <Link href="/docs/installation" className="rounded-sm text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink focus-ring">
          Install by hand
        </Link>
      </p>
    </div>
  );
}

/* When each part of the talk comes, in milliseconds after it is in view. */
const TIMES = [300, 1300, 2900, 4600];

/** A short talk with an agent that uses Plain. It plays once, and it is only for the eye. */
export function AgentTalk({ ask, found, line, file }: { ask: string; found: Picture[]; line: string; file: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>(0.3);
  const still = useLessMotion();
  const [played, setPlayed] = useState(0);
  useEffect(() => {
    if (!seen || still) return;
    const timers = TIMES.map((time, n) => setTimeout(() => setPlayed((now) => Math.max(now, n + 1)), time));
    return () => timers.forEach(clearTimeout);
  }, [seen, still]);
  const step = still ? TIMES.length : played;
  const part = (n: number) => cn("transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none", step < n && "translate-y-3 opacity-0");
  return (
    <div ref={ref} aria-hidden className="flex aspect-[1/1.02] flex-col overflow-hidden rounded-card bg-fill p-5 text-[14px] max-sm:aspect-auto sm:p-8 sm:text-[15px]">
      <p className={cn("ml-auto w-fit max-w-[80%] rounded-[18px] bg-raised px-4 py-2.5", part(1))}>{ask}</p>
      <div className={cn("mt-7 flex items-center gap-2.5 text-ink-2", part(2))}>
        <PlainMark className="size-[18px] text-ink" />
        <span className={cn(step === 2 && "home-look")}>{step < 3 ? "Looking in Plain" : `Found ${found.length} screens`}</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3.5">
        {found.map((picture, n) => (
          <span key={picture.src} className={cn("overflow-hidden rounded-[14px] sm:rounded-[18px]", part(3))} style={{ transitionDelay: step === 3 ? `${n * 110}ms` : undefined }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- already small, and in the right size */}
            <img src={picture.src} width={picture.width} height={picture.height} alt="" loading="lazy" decoding="async" className="block h-auto w-full" />
          </span>
        ))}
      </div>
      <div className={cn("mt-6", part(4))}>
        <p className="font-mono text-[12px] wrap-anywhere text-ink-2 sm:text-[12.5px]">{line}</p>
        <p className="mt-2.5 flex items-center gap-2">
          <CheckIcon play="none" className="size-4 shrink-0 text-brand" />
          <span className="min-w-0 truncate">
            Added <span className="font-mono text-[12px] sm:text-[13px]">{file}</span>
          </span>
        </p>
      </div>
    </div>
  );
}
