"use client"

import { useState } from "react"

import { ClipboardIcon } from "@/components/icons/clipboard"
import { CopyIcon } from "@/components/icons/copy"
import { FileTextIcon } from "@/components/icons/file-text"
import { MoreIcon } from "@/components/icons/more"
import { PencilIcon } from "@/components/icons/pencil"
import { PlusIcon } from "@/components/icons/plus"
import { TrashIcon } from "@/components/icons/trash"
import { Button } from "@/components/ui/button"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function FileList() {
  const files = ["Q4 report.pdf", "Brand guidelines.fig", "Invoice INV-2041.pdf"]

  return (
    <ul className="grid w-full max-w-sm gap-1.5">
      {files.map((file) => (
        <li key={file}>
          <ContextMenu>
            <ContextMenuTrigger asChild>
              <div className="flex h-10 items-center gap-2.5 rounded-lg border border-line bg-surface pr-1.5 pl-3 text-[length:var(--fs-ui)] select-none">
                <FileTextIcon className="size-4 text-ink-2" />
                <span className="flex-1 truncate">{file}</span>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${file}`}>
                      <MoreIcon />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <PencilIcon />
                      Rename
                      <DropdownMenuShortcut>F2</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <CopyIcon />
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive">
                      <TrashIcon />
                      Move to trash
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem>
                <PencilIcon />
                Rename
                <ContextMenuShortcut>F2</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                <CopyIcon />
                Duplicate
              </ContextMenuItem>
              <ContextMenuSeparator />
              <ContextMenuItem variant="destructive">
                <TrashIcon />
                Move to trash
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </li>
      ))}
    </ul>
  )
}

export function BoardMenu() {
  const [sort, setSort] = useState("manual")
  const [grid, setGrid] = useState(true)

  return (
    <ContextMenu>
      <ContextMenuTrigger className="grid h-[150px] w-full max-w-[320px] place-items-center rounded-(--card-radius) border border-dashed border-line-strong text-[13.5px] text-ink-2 select-none">
        Right click the board
      </ContextMenuTrigger>
      <ContextMenuContent className="w-52">
        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <PlusIcon />
            New
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>Issue</ContextMenuItem>
            <ContextMenuItem>Column</ContextMenuItem>
            <ContextMenuItem>Note</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuItem>
          <ClipboardIcon />
          Paste
        </ContextMenuItem>
        <ContextMenuItem inset>Select all</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuLabel>Sort cards by</ContextMenuLabel>
        <ContextMenuRadioGroup value={sort} onValueChange={setSort}>
          <ContextMenuRadioItem value="manual">Manual</ContextMenuRadioItem>
          <ContextMenuRadioItem value="priority">Priority</ContextMenuRadioItem>
          <ContextMenuRadioItem value="due">Due date</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
        <ContextMenuSeparator />
        <ContextMenuCheckboxItem checked={grid} onCheckedChange={setGrid}>
          Show grid
        </ContextMenuCheckboxItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
