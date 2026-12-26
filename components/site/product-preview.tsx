"use client";

import { createContext, use, useState } from "react";

import { ProStage, useOnPhone, type Size } from "@/components/docs/pro-stage";
import { MonitorIcon } from "@/components/icons/monitor";
import { SmartphoneIcon } from "@/components/icons/smartphone";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

import { openTab } from "./product-tabs";
import { ProductVideo } from "./product-video";

/** The switch between a computer and a phone. A press on the one that is picked asks for it again. */
export function SizeSwitch({ value, onChange, className }: { value: Size; onChange: (size: Size) => void; className?: string }) {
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

const Picked = createContext<{ size?: Size; video?: boolean; pick: (size: Size) => void }>({ pick: () => {} });

/** Around the page of a product, so the switch at the top and the preview in its tab share a size. */
export function SizeOfPreview({ video, children }: { /** The preview is a video, which is as wide as a computer. */ video?: boolean; children: React.ReactNode }) {
  const [size, setSize] = useState<Size>();
  const pick = (to: Size) => {
    setSize(to);
    /* The preview can be behind another tab. */
    openTab();
  };
  return <Picked value={{ size, video, pick }}>{children}</Picked>;
}

/** A phone has no room for it, and there View preview is the app at that size. */
export function PreviewSize({ className }: { className?: string }) {
  const { size, video, pick } = use(Picked);
  const onPhone = useOnPhone();
  return <SizeSwitch value={size ?? (onPhone && !video ? "phone" : "desktop")} onChange={pick} className={className} />;
}

/**
 * The Preview tab: the video of the product, or its pictures to click through. The phone size is always pictures.
 * It lies on a card that runs from side to side, and keeps the size it is sharp at, half of the 2016 pixels of a
 * picture, in any window with room for it. In the dark the card is darker than most apps, so their edge shows.
 */
export function ProductPreview({ video, ...stage }: { video?: boolean } & React.ComponentProps<typeof ProStage>) {
  const { size } = use(Picked);
  return (
    <div className="rounded-[20px] bg-fill p-4 sm:rounded-[24px] sm:p-10 lg:px-16 lg:py-20 dark:bg-surface">
      <div className="mx-auto max-w-[1008px]">
        {video && size !== "phone" ? <ProductVideo name={stage.product!} title={stage.title} /> : <ProStage {...stage} size={size} />}
      </div>
    </div>
  );
}
