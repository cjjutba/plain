"use client"

import { useEffect, useRef, useState } from "react"

import { AtSignIcon } from "@/components/icons/at-sign"
import { PlusIcon } from "@/components/icons/plus"
import { Button } from "@/components/ui/button"
import { Composer, ComposerBar, ComposerInput, ComposerSend } from "@/components/ui/composer"
import { toast } from "@/components/ui/toast"

export function WithTools() {
  return (
    <Composer className="max-w-md" onSend={(text) => toast(`Sent: ${text}`)}>
      <ComposerInput placeholder="Write an update" aria-label="Update" />
      <ComposerBar>
        <Button type="button" variant="ghost" size="icon-md" aria-label="Add a file">
          <PlusIcon />
        </Button>
        <Button type="button" variant="ghost" size="icon-md" aria-label="Mention someone">
          <AtSignIcon />
        </Button>
        <ComposerSend />
      </ComposerBar>
    </Composer>
  )
}

export function StopReply() {
  const [busy, setBusy] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  function send() {
    setBusy(true)
    timer.current = setTimeout(() => setBusy(false), 4000)
  }

  function stop() {
    clearTimeout(timer.current)
    setBusy(false)
  }

  return (
    <Composer className="max-w-md" defaultValue="What changed this week?" busy={busy} onSend={send} onStop={stop}>
      <ComposerInput placeholder="Ask anything" aria-label="Message" />
      <ComposerBar>
        <p role="status" className="px-2 text-[13px] text-ink-2">
          {busy ? "Writing a reply" : "Send it, then stop it"}
        </p>
        <ComposerSend />
      </ComposerBar>
    </Composer>
  )
}

export function OneLine() {
  return (
    <Composer className="max-w-md flex-row items-end p-1.5 pl-2.5" onSend={(text) => toast(`Sent: ${text}`)}>
      <ComposerInput placeholder="Reply" aria-label="Reply" className="flex-1" />
      <ComposerSend className="mb-0.5" />
    </Composer>
  )
}
