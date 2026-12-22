"use client"


import { BoldIcon } from "@/components/icons/bold"
import { ItalicIcon } from "@/components/icons/italic"
import { LinkIcon } from "@/components/icons/link"
import { UnderlineIcon } from "@/components/icons/underline"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export function Sides() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Tooltip key={side}>
          <TooltipTrigger asChild>
            <Button variant="outline" className="capitalize">
              {side}
            </Button>
          </TooltipTrigger>
          <TooltipContent side={side}>Shown on the {side}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}

export function DisabledReason() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button aria-disabled="true" className="cursor-not-allowed opacity-45 hover:bg-primary active:scale-100">
          Publish release
        </Button>
      </TooltipTrigger>
      <TooltipContent>Add release notes to publish</TooltipContent>
    </Tooltip>
  )
}

export function Toolbar() {
  const tools = [
    { label: "Bold", keys: "⌘B", icon: <BoldIcon /> },
    { label: "Italic", keys: "⌘I", icon: <ItalicIcon /> },
    { label: "Underline", keys: "⌘U", icon: <UnderlineIcon /> },
    { label: "Insert link", keys: "⌘K", icon: <LinkIcon /> },
  ]

  return (
    <TooltipProvider delayDuration={500}>
      <div role="toolbar" aria-label="Text formatting" className="flex gap-1 rounded-card border border-line bg-surface p-1">
        {tools.map((tool) => (
          <Tooltip key={tool.label}>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={tool.label}>
                {tool.icon}
              </Button>
            </TooltipTrigger>
            <TooltipContent shortcut={tool.keys}>{tool.label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}
