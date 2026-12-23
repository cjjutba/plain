"use client"

import { useState } from "react"

import { BellIcon } from "@/components/icons/bell"
import { BellRingIcon } from "@/components/icons/bell-ring"
import { BoldIcon } from "@/components/icons/bold"
import { BookmarkIcon } from "@/components/icons/bookmark"
import { ItalicIcon } from "@/components/icons/italic"
import { UnderlineIcon } from "@/components/icons/underline"
import { cn } from "@/lib/utils"
import { Toggle } from "@/components/ui/toggle"

export function TextFormatting() {
  const [bold, setBold] = useState(false)
  const [italic, setItalic] = useState(true)
  const [underline, setUnderline] = useState(false)

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div role="group" aria-label="Text formatting" className="flex items-center gap-1">
        <Toggle aria-label="Bold" pressed={bold} onPressedChange={setBold}>
          <BoldIcon />
        </Toggle>
        <Toggle aria-label="Italic" pressed={italic} onPressedChange={setItalic}>
          <ItalicIcon />
        </Toggle>
        <Toggle aria-label="Underline" pressed={underline} onPressedChange={setUnderline}>
          <UnderlineIcon />
        </Toggle>
      </div>
      <p
        className={cn(
          "rounded-lg border border-line bg-field px-3 py-2",
          bold && "font-semibold",
          italic && "italic",
          underline && "underline"
        )}
      >
        Release notes for version 2.4 go here.
      </p>
    </div>
  )
}

export function WatchIssue() {
  const [watching, setWatching] = useState(false)

  return (
    <div className="flex flex-col items-center gap-3">
      <Toggle variant="outline" pressed={watching} onPressedChange={setWatching} className="rounded-full px-3.5">
        {watching ? <BellRingIcon /> : <BellIcon />}
        Watch issue
      </Toggle>
      <p className="text-ink-2">
        {watching ? "You get an email when ENG-482 changes." : "You only get emails when someone mentions you."}
      </p>
    </div>
  )
}

export function Sizes() {
  return (
    <div className="flex items-center gap-2">
      <Toggle variant="outline" size="sm" aria-label="Save, small" defaultPressed>
        <BookmarkIcon />
      </Toggle>
      <Toggle variant="outline" aria-label="Save, default">
        <BookmarkIcon />
      </Toggle>
      <Toggle variant="outline" size="lg" aria-label="Save, large">
        <BookmarkIcon />
      </Toggle>
    </div>
  )
}
