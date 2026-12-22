"use client"

import { useState } from "react"

import { ForwardIcon } from "@/components/icons/forward"
import { LocateIcon } from "@/components/icons/locate"
import { MinusIcon } from "@/components/icons/minus"
import { PlusIcon } from "@/components/icons/plus"
import { ReplyIcon } from "@/components/icons/reply"
import { ReplyAllIcon } from "@/components/icons/reply-all"
import { StarIcon } from "@/components/icons/star"
import { Button } from "@/components/ui/button"
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group"

export function MailActions() {
  return (
    <ButtonGroup aria-label="Message actions">
      <Button variant="outline" size="sm">
        <ReplyIcon />
        Reply
      </Button>
      <Button variant="outline" size="sm" disabled>
        <ReplyAllIcon />
        Reply all
      </Button>
      <Button variant="outline" size="sm">
        <ForwardIcon />
        Forward
      </Button>
    </ButtonGroup>
  )
}

export function MapControls() {
  return (
    <ButtonGroup orientation="vertical" aria-label="Map controls">
      <Button variant="outline" size="icon" aria-label="Zoom in">
        <PlusIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Zoom out">
        <MinusIcon />
      </Button>
      <Button variant="outline" size="icon" aria-label="Centre on my location">
        <LocateIcon />
      </Button>
    </ButtonGroup>
  )
}

export function StarWithCount() {
  const [starred, setStarred] = useState(false)

  return (
    <ButtonGroup>
      <Button variant="outline" aria-pressed={starred} onClick={() => setStarred(!starred)}>
        <StarIcon variant={starred ? "solid" : "outline"} />
        {starred ? "Starred" : "Star"}
      </Button>
      <ButtonGroupText className="bg-surface text-ink tabular-nums">{starred ? "1,249" : "1,248"}</ButtonGroupText>
    </ButtonGroup>
  )
}
