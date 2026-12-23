"use client";

import { BoldIcon } from "@/components/icons/bold";
import { ItalicIcon } from "@/components/icons/italic";
import { PinIcon } from "@/components/icons/pin";
import { Toggle } from "@/components/ui/toggle";

export default function ToggleDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-1">
        <Toggle aria-label="Bold" defaultPressed>
          <BoldIcon />
        </Toggle>
        <Toggle aria-label="Italic">
          <ItalicIcon />
        </Toggle>
      </div>
      <Toggle variant="outline" className="rounded-full px-3.5">
        <PinIcon />
        Pin to sidebar
      </Toggle>
    </div>
  );
}
