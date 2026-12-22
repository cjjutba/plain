"use client";

import { AlignCenterIcon } from "@/components/icons/align-center";
import { AlignLeftIcon } from "@/components/icons/align-left";
import { AlignRightIcon } from "@/components/icons/align-right";
import { BoldIcon } from "@/components/icons/bold";
import { ItalicIcon } from "@/components/icons/italic";
import { UnderlineIcon } from "@/components/icons/underline";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export default function ToggleGroupDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ToggleGroup type="single" defaultValue="left" aria-label="Align text">
        <ToggleGroupItem value="left" aria-label="Left">
          <AlignLeftIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="Centre">
          <AlignCenterIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="Right">
          <AlignRightIcon />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="multiple" defaultValue={["bold"]} aria-label="Text style">
        <ToggleGroupItem value="bold">
          <BoldIcon />
          Bold
        </ToggleGroupItem>
        <ToggleGroupItem value="italic">
          <ItalicIcon />
          Italic
        </ToggleGroupItem>
        <ToggleGroupItem value="underline">
          <UnderlineIcon />
          Underline
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}
