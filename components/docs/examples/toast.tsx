"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export function PromiseToast() {
  function run(shouldFail: boolean) {
    const work = new Promise<number>((resolve, reject) => {
      setTimeout(() => (shouldFail ? reject(new Error("Timed out")) : resolve(1284)), 1800)
    })
    toast.promise(work, {
      loading: "Exporting report",
      success: (rows) => `${rows.toLocaleString("en-US")} rows exported`,
      error: "Export failed. Try again.",
    })
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <Button variant="outline" onClick={() => run(false)}>
        Export report
      </Button>
      <Button variant="outline" onClick={() => run(true)}>
        Export and fail
      </Button>
    </div>
  )
}

export function UndoArchive() {
  const issues = [
    { id: "ENG-214", title: "Fix webhook retries" },
    { id: "ENG-198", title: "Export invoices as CSV" },
    { id: "ENG-187", title: "Dark mode flicker on first load" },
  ]
  const [archived, setArchived] = useState<string[]>([])
  const visible = issues.filter((issue) => !archived.includes(issue.id))

  function archive(id: string) {
    setArchived((current) => [...current, id])
    toast("Issue archived", {
      description: id,
      action: { label: "Undo", onClick: () => setArchived((current) => current.filter((item) => item !== id)) },
    })
  }

  return (
    <ul className="grid w-full max-w-sm gap-1.5">
      {visible.map((issue) => (
        <li
          key={issue.id}
          className="flex items-center gap-3 rounded-lg border border-line bg-surface py-1.5 pr-1.5 pl-3 text-[length:var(--fs-ui)]"
        >
          <span className="font-mono text-[12px] text-ink-3">{issue.id}</span>
          <span className="flex-1 truncate">{issue.title}</span>
          <Button size="sm" variant="ghost" onClick={() => archive(issue.id)}>
            Archive
          </Button>
        </li>
      ))}
      {visible.length === 0 && <li className="py-4 text-center text-ink-2">Nothing left. Use Undo in the toast.</li>}
    </ul>
  )
}

export function Persistent() {
  function goOffline() {
    toast.warning("Sync paused", {
      id: "sync",
      description: "You are offline. Changes stay on this device.",
      duration: Infinity,
      action: { label: "Retry", onClick: () => toast.success("Back online") },
      cancel: { label: "Dismiss", onClick: () => {} },
    })
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <Button variant="outline" onClick={goOffline}>
        Go offline
      </Button>
      <Button variant="ghost" onClick={() => toast.dismiss()}>
        Clear all
      </Button>
    </div>
  )
}
