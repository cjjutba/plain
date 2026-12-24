"use client";

import { useState } from "react";
import Link from "next/link";

import { PlusIcon } from "@/components/icons/plus";
import { ClaudeCodeIcon, CodexIcon, CursorIcon, GeminiIcon, VSCodeIcon } from "@/components/site/brand-icons";
import { ProBadge } from "@/components/site/pro-badge";
import { ProPicture } from "@/components/site/pro-picture";
import { CopyButton } from "@/components/ui/copy-button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { StatValue } from "@/components/ui/stat";
import { Switch } from "@/components/ui/switch";
import type { Pictures } from "@/lib/pro";
import type { tourOf } from "@/lib/tour";
import { cn } from "@/lib/utils";

type Stop = ReturnType<typeof tourOf>[number];

function Card({ title, text, href, pro, className, children }: { title: string; text: string; href: string; pro?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <section className={cn("flex min-w-0 flex-col overflow-hidden rounded-composer border border-line", className)}>
      <div className="px-7 pt-7">
        <h3 className="flex items-center gap-2 text-[17px] font-semibold">
          <Link href={href} className="rounded-sm decoration-1 underline-offset-4 hover:underline focus-ring">
            {title}
          </Link>
          {pro && <ProBadge />}
        </h3>
        <p className="mt-1 text-[15px] text-ink-2">{text}</p>
      </div>
      {children}
    </section>
  );
}

/** Pills to pick one of a few. They wrap, so all of them are in view. */
function Pick({ label, items, at, onPick, className }: { label: string; items: string[]; at: number; onPick: (n: number) => void; className?: string }) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-1", className)}>
      {items.map((item, n) => (
        <button key={item} type="button" aria-pressed={n === at} onClick={() => onPick(n)} className={cn("h-8 rounded-pill px-3 text-[13.5px] text-ink-2 transition-colors hover:text-ink focus-ring", n === at && "bg-fill text-ink")}>
          {item}
        </button>
      ))}
    </div>
  );
}

function Products({ stops, title, text, href }: { stops: Stop[]; title: string; text: string; href: string }) {
  const [at, setAt] = useState(0);
  const stop = stops[at];
  return (
    <Card title={title} text={text} href={href} pro className="lg:col-span-4">
      <Pick label="Page to show" items={stops.map((one) => one.title)} at={at} onPick={setAt} className="mt-5 px-5.5" />
      <div className="mt-5 ml-7 aspect-[16/10] overflow-hidden rounded-tl-xl border-t border-l border-line bg-fill max-sm:hidden lg:aspect-auto lg:h-[380px]">
        <div key={stop.id} className="animate-in duration-300 fade-in lg:w-[108%]">
          <ProPicture pictures={stop.pictures} alt={`${stop.title} in ${title}`} />
        </div>
      </div>
      {/* A page made for a wide window can't be read on a phone, so a phone gets the page at its own size. */}
      <div className="mx-auto w-[250px] pt-6 sm:hidden">
        <div key={stop.id} className="h-[330px] animate-in overflow-hidden rounded-t-composer border border-b-0 border-line duration-300 fade-in">
          <ProPicture pictures={{ light: stop.pictures.phone }} alt={`${stop.title} in ${title}, on a phone`} />
        </div>
      </div>
    </Card>
  );
}

const LOGOS: Record<string, React.ComponentType<React.ComponentProps<"svg">>> = { "claude-code": ClaudeCodeIcon, "grok-build": CursorIcon, vscode: VSCodeIcon, codex: CodexIcon, gemini: GeminiIcon };

export type Client = { id: string; label: string; code: string };

function Agents({ clients }: { clients: Client[] }) {
  const [at, setAt] = useState(0);
  const client = clients[at];
  return (
    <Card title="MCP server" text="Your agent looks up every part." href="/docs/mcp" className="lg:col-span-2">
      <div className="flex flex-1 flex-col justify-end gap-6 p-7">
        <div role="group" aria-label="Agent" className="grid grid-cols-3 gap-2 sm:max-lg:grid-cols-6">
          {clients.map((one, n) => {
            const Logo = LOGOS[one.id];
            return (
              <button key={one.id} type="button" aria-pressed={n === at} aria-label={one.label} onClick={() => setAt(n)} className={cn("grid aspect-square place-items-center rounded-card border border-line transition-colors hover:bg-hover focus-ring", n === at && "border-ink bg-fill")}>
                {Logo && <Logo className="size-7" />}
              </button>
            );
          })}
          <Link href="/docs/mcp" aria-label="More agents" className="grid aspect-square place-items-center rounded-card border border-dashed border-line-strong text-ink-2 transition-colors hover:bg-hover hover:text-ink focus-ring">
            <PlusIcon className="size-6" />
          </Link>
        </div>
        <div className="rounded-xl bg-fill p-4">
          <div className="flex items-center justify-between gap-2">
            <p aria-live="polite" className="text-[13.5px] font-medium">
              {client.label}
            </p>
            {/* A key of its own, or it would still say "Copied" for the next agent. */}
            <CopyButton key={client.id} value={client.code} label={`Copy the command for ${client.label}`} />
          </div>
          <code className="mt-2 block min-h-[60px] font-mono text-[12.5px] leading-relaxed wrap-anywhere text-ink-2">{client.code}</code>
        </div>
      </div>
    </Card>
  );
}

export type SetPicture = { id: string; label: string; pictures: Pictures };

function Sets({ sets, count }: { sets: SetPicture[]; count: number }) {
  const [at, setAt] = useState(0);
  const set = sets[at];
  return (
    <Card title={`${count} Pro screens`} text="Billing, booking, money and more." href="/screens" pro className="lg:col-span-2">
      <Pick label="Set to show" items={sets.map((one) => one.label)} at={at} onPick={setAt} className="mt-4 px-5.5" />
      <div className="mx-auto mt-auto w-[250px] pt-6">
        <div key={set.id} className="h-[330px] animate-in overflow-hidden rounded-t-composer border border-b-0 border-line duration-300 fade-in">
          <ProPicture pictures={{ light: set.pictures.phone }} alt={`A ${set.label.toLowerCase()} screen on a phone`} />
        </div>
      </div>
    </Card>
  );
}

/* Real pages from our own test, both by the same agent. */
const TRIES = [
  { label: "Without", src: "/skills/invoices-without.avif", alt: "An invoices page on a phone. The table is wider than the card, so the amounts are cut off." },
  { label: "With skills", src: "/skills/invoices-with.avif", alt: "The same page on a phone. Each invoice is a row with its whole amount, status and a Delete button." },
];

function Skills() {
  const [at, setAt] = useState(1);
  const one = TRIES[at];
  return (
    <Card title="Four skills" text="Same agent, same request." href="/pro#skills" pro className="lg:col-span-2">
      <Pick label="Try to show" items={TRIES.map((t) => t.label)} at={at} onPick={setAt} className="mt-4 px-5.5" />
      <div className="mx-auto mt-auto w-[250px] pt-6">
        <div key={one.src} className="h-[330px] animate-in overflow-hidden rounded-t-composer border border-b-0 border-line duration-300 fade-in">
          {/* eslint-disable-next-line @next/next/no-img-element -- already small, and in the right size */}
          <img src={one.src} alt={one.alt} width={780} height={1280} loading="lazy" decoding="async" className="h-auto w-full" />
        </div>
      </div>
    </Card>
  );
}

function Try() {
  const [space, setSpace] = useState(40);
  return (
    <Card title="Parts that move" text="Free ones. Drag the slider." href="/components" className="lg:col-span-2">
      <div className="mt-auto p-7 pt-10">
        <StatValue className="text-[88px] leading-none! tracking-[-0.05em]">{space}</StatValue>
        <p className="mt-3 text-[15px] text-ink-2">GB of storage</p>
        <Slider aria-label="Storage" value={[space]} onValueChange={([next]) => setSpace(next)} min={10} max={99} getValueText={(value) => `${value} GB`} className="mt-7" />
        <div className="mt-8 grid gap-4 border-t border-line pt-6">
          {["Back up every night", "Tell me when it is full"].map((label, n) => (
            <Label key={label} className="flex items-center justify-between text-[15px] font-normal">
              {label}
              <Switch defaultChecked={n === 0} />
            </Label>
          ))}
        </div>
      </div>
    </Card>
  );
}

/** What people get, as cards they can use. */
export function Inside({ product, clients, sets, screens }: { product: { title: string; text: string; href: string; stops: Stop[] }; clients: Client[]; sets: SetPicture[]; screens: number }) {
  return (
    <div className="grid gap-4 lg:grid-cols-6">
      <Products {...product} />
      <Agents clients={clients} />
      <Sets sets={sets} count={screens} />
      <Skills />
      <Try />
    </div>
  );
}
