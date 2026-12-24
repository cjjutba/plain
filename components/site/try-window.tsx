"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { CodeIcon } from "@/components/icons/code";
import { MonitorIcon } from "@/components/icons/monitor";
import { SmartphoneIcon } from "@/components/icons/smartphone";
import { TabletIcon } from "@/components/icons/tablet";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Mode } from "@/lib/look";

import { ModePair } from "./look";

/* The whole window, or the width of a device in the middle of it. */
const WIDTHS = [
  { id: "full", label: "Whole window", icon: MonitorIcon, width: undefined },
  { id: "tablet", label: "Tablet", icon: TabletIcon, width: 768 },
  { id: "phone", label: "Phone", icon: SmartphoneIcon, width: 390 },
] as const;

/** One screen or block, running, with a thin bar over it. */
export function TryWindow({ name, title, kind, mode: own }: { name: string; title: string; kind: "block" | "screen"; /** The mode it starts in, for a screen with a look of its own. */ mode?: Mode }) {
  const [mode, setMode] = useState(own);
  const [size, setSize] = useState("full");
  const asked = useSearchParams();

  const query = new URLSearchParams();
  if (mode) query.set("mode", mode);
  /* The step of a flow, or the view of a screen, that it opens on. */
  for (const key of ["step", "view"]) if (asked.get(key)) query.set(key, asked.get(key)!);
  const src = `/view/${name}${query.size ? `?${query}` : ""}`;

  return (
    <div className="flex h-dvh flex-col bg-canvas text-ink">
      <header className="flex h-[52px] shrink-0 items-center gap-2 border-b border-line bg-surface px-3">
        <Button asChild variant="ghost" size="icon-sm">
          <Link href={`/${kind}s`} aria-label={`All ${kind}s`}>
            <ArrowLeftIcon />
          </Link>
        </Button>
        <h1 className="min-w-0 flex-1 truncate text-[14.5px] font-medium">{title}</h1>
        <ToggleGroup type="single" aria-label="Preview width" value={size} onValueChange={(value) => value && setSize(value)} className="hidden lg:inline-flex">
          {WIDTHS.map((one) => (
            <ToggleGroupItem key={one.id} value={one.id} aria-label={one.label} title={one.label} className="px-2">
              <one.icon />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <ModePair value={mode} onChange={mode && setMode} />
        <Button asChild size="sm">
          <Link href={`/${kind}s/${name}`}>
            <CodeIcon />
            Get the code
          </Link>
        </Button>
      </header>
      <main className="min-h-0 flex-1">
        <iframe src={src} title={`${title}, live`} className="mx-auto block size-full border-0 bg-page" style={{ maxWidth: WIDTHS.find((one) => one.id === size)?.width }} />
      </main>
    </div>
  );
}
