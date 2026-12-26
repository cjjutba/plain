"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { useOwnTab, useProOpen } from "@/components/docs/pro-open";
import { ProStage, type Size } from "@/components/docs/pro-stage";
import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { MonitorIcon } from "@/components/icons/monitor";
import { SmartphoneIcon } from "@/components/icons/smartphone";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

import { ModeHotkey, ModePair, useFrameMode } from "./look";

/** The switch between a computer and a phone. A press on the one that is picked asks for it again. */
function SizeSwitch({ value, onChange, className }: { value: Size; onChange: (size: Size) => void; className?: string }) {
  return (
    <ToggleGroup type="single" aria-label="Preview width" value={value} onValueChange={(to) => onChange((to || value) as Size)} className={cn("h-9 items-center rounded-pill *:rounded-pill", className)}>
      <ToggleGroupItem value="desktop" aria-label="Desktop" title="Desktop" className="px-2">
        <MonitorIcon />
      </ToggleGroupItem>
      <ToggleGroupItem value="phone" aria-label="Phone" title="Phone" className="px-2">
        <SmartphoneIcon />
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

/**
 * The preview of a whole product. It goes on to the app at its own address. Where Plain Pro isn't
 * open (pro-open.ts) its pictures are here, to click through, with a thin bar over them.
 */
export function ProductWindow({ home, live, ...stage }: { /** The address of the product. */ home: string; /** Where the app starts in Plain Pro. */ live: string } & React.ComponentProps<typeof ProStage>) {
  const open = useProOpen();
  const [size, setSize] = useState<Size>();
  const tab = useOwnTab(live, useFrameMode(false));

  /* In place of this page, so Back leaves both. */
  useEffect(() => {
    if (tab) window.location.replace(tab);
  }, [tab]);

  return (
    <div className="flex h-dvh flex-col bg-canvas text-ink">
      <ModeHotkey />
      <header className="flex h-[52px] shrink-0 items-center gap-2 border-b border-line bg-surface px-3">
        <Button asChild variant="ghost" size="icon-sm">
          <Link href={home} aria-label={`Back to the page of the ${stage.title}`}>
            <ArrowLeftIcon />
          </Link>
        </Button>
        <h1 className="min-w-0 flex-1 truncate text-[14.5px] font-medium">{stage.title}</h1>
        {/* On a phone it is at phone size already. */}
        <SizeSwitch value={size ?? "desktop"} onChange={setSize} className="max-sm:hidden" />
        <ModePair />
        <Button asChild size="sm" className="pro:hidden">
          <Link href="/pricing">Unlock Pro</Link>
        </Button>
        <Button asChild size="sm" className="not-pro:hidden">
          <Link href={`${home}#get-it`}>Get the code</Link>
        </Button>
      </header>
      {open === false ? (
        <main className="min-h-0 flex-1 overflow-y-auto p-3 sm:p-5">
          {/* As wide as a page that fits in the window, and no wider than its picture is sharp. */}
          <div className="mx-auto max-w-[clamp(560px,calc((100dvh-94px)*1.6),1152px)]">
            <ProStage {...stage} size={size} />
          </div>
        </main>
      ) : (
        <main className="relative min-h-0 flex-1">
          <Spinner className="absolute inset-0 m-auto size-5 text-ink-3" />
        </main>
      )}
    </div>
  );
}
