"use client";

import { useState } from "react";

import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { MinusIcon } from "@/components/icons/minus";
import { PlusIcon } from "@/components/icons/plus";
import { RedoIcon } from "@/components/icons/redo";
import { UndoIcon } from "@/components/icons/undo";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function ButtonGroupDemo() {
  const [zoom, setZoom] = useState(100);
  return (
    <div className="flex flex-col items-center gap-4">
      <ButtonGroup>
        <Button variant="outline" aria-label="Undo">
          <UndoIcon />
        </Button>
        <Button variant="outline" aria-label="Redo">
          <RedoIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="icon" aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(25, z - 25))}>
          <MinusIcon />
        </Button>
        <ButtonGroupText className="w-16 justify-center bg-surface font-mono text-[12.5px] text-ink">{zoom}%</ButtonGroupText>
        <Button variant="outline" size="icon" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(400, z + 25))}>
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button>Merge pull request</Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon" aria-label="More ways to merge" className="border-l-page/25">
              <ChevronDownIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Squash and merge</DropdownMenuItem>
            <DropdownMenuItem>Rebase and merge</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
    </div>
  );
}
