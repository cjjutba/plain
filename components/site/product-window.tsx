"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { useProOpen } from "@/components/docs/pro-open";
import { ProStage, type Size } from "@/components/docs/pro-stage";
import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { Button } from "@/components/ui/button";
import { ON_SALE } from "@/lib/pricing";
import { PRO_URL } from "@/lib/site";

import { ModeHotkey, ModePair, useFrameMode } from "./look";
import { SizeSwitch } from "./product-preview";

/**
 * A whole product in the whole window, with a thin bar over it. Where Plain Pro is open for this
 * browser (pro-open.ts) the app runs in it. Everyone else goes through its pictures.
 */
export function ProductWindow({ home, live, ...stage }: { /** The address of the product. */ home: string; /** Where the app starts in Plain Pro. */ live: string } & React.ComponentProps<typeof ProStage>) {
  const open = useProOpen();
  const [size, setSize] = useState<Size>();
  /* Next keeps a page you left, hidden. The app goes with it, or it would run there. */
  const [here, setHere] = useState(false);
  useEffect(() => {
    queueMicrotask(() => setHere(true));
    return () => setHere(false);
  }, []);
  const mode = useFrameMode(open && here);
  const src = `${PRO_URL}${live}&mode=${mode}`;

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
        <Button asChild size="sm">
          <Link href="/pricing">Unlock Pro</Link>
        </Button>
      </header>
      {open ? (
        <main className="min-h-0 flex-1">
          {/* A new mode is a new frame, because the app is on another address and a new step in it would be one for the Back button. */}
          {here && <iframe key={src} src={src} title={`${stage.title}, live`} className="mx-auto block size-full border-0 bg-page" style={{ maxWidth: size === "phone" ? 390 : undefined }} />}
        </main>
      ) : (
        <main className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-8">
          {/* As wide as a page that fits in the window with what is under it, and no wider than its picture is sharp. */}
          <div className="mx-auto max-w-[clamp(560px,calc((100dvh-130px)*1.6),1152px)]">
            <p className="mb-4 text-center text-[13.5px] text-balance text-ink-2">These are pictures you can click through.{!ON_SALE && " The live app opens when Pro goes on sale."}</p>
            <ProStage {...stage} size={size} />
          </div>
        </main>
      )}
    </div>
  );
}
