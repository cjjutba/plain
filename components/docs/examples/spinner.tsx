"use client"

import { useState } from "react"

import { CheckIcon } from "@/components/icons/check"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export function BuildSteps() {
  const steps = [
    { name: "Install dependencies", state: "done", took: "14s" },
    { name: "Run type check", state: "done", took: "9s" },
    { name: "Build production bundle", state: "running", took: "" },
    { name: "Deploy to preview", state: "waiting", took: "" },
  ]

  return (
    <ul aria-label="Build steps" className="grid w-full max-w-xs gap-2.5 text-[length:var(--fs-ui)]">
      {steps.map((step) => (
        <li key={step.name} className="flex items-center gap-2.5">
          <span className="grid size-4 place-items-center">
            {step.state === "done" && <CheckIcon aria-hidden className="size-4 text-ok-ink" />}
            {step.state === "running" && <Spinner label="Running" />}
            {step.state === "waiting" && <span className="size-1.5 rounded-full bg-ink-3" />}
          </span>
          <span className={step.state === "waiting" ? "text-ink-2" : "text-ink"}>{step.name}</span>
          {step.took && <span className="ml-auto font-mono text-[12px] text-ink-2">{step.took}</span>}
        </li>
      ))}
    </ul>
  )
}

export function LoadMore() {
  const jobs = [
    "Nightly backup",
    "Sync billing",
    "Rebuild search index",
    "Send weekly digest",
    "Prune old sessions",
    "Refresh analytics",
  ]
  const [count, setCount] = useState(3)
  const [loading, setLoading] = useState(false)
  const done = count === jobs.length

  function more() {
    setLoading(true)
    setTimeout(() => {
      setCount(jobs.length)
      setLoading(false)
    }, 1200)
  }

  return (
    <div className="grid w-full max-w-xs gap-3 text-[length:var(--fs-ui)]">
      <ul
        aria-busy={loading}
        aria-label="Scheduled jobs"
        className="rounded-card border border-line bg-surface px-3 shadow-card"
      >
        {jobs.slice(0, count).map((job) => (
          <li key={job} className="flex h-row items-center border-b border-line last:border-0">
            {job}
          </li>
        ))}
      </ul>
      <Button variant="outline" size="sm" className="justify-self-start" disabled={loading || done} onClick={more}>
        {loading && <Spinner aria-hidden />}
        {loading ? "Loading" : done ? "All jobs loaded" : "Load more"}
      </Button>
    </div>
  )
}

export function SizeAndColour() {
  return (
    <div className="grid w-full max-w-xs gap-4 text-[length:var(--fs-ui)]">
      <div className="flex items-center gap-3 rounded-card border border-line bg-surface p-4 shadow-card">
        <Spinner aria-hidden className="size-6" />
        <div>
          <p className="font-medium">Syncing contacts</p>
          <p className="text-[13px] text-ink-2">1,204 of 3,880 imported</p>
        </div>
      </div>
      <p className="flex items-center gap-2 text-[13px] text-ink-2">
        <Spinner label="Checking domain" className="size-3.5" />
        <span className="font-mono">dns.acme.dev</span>
      </p>
      <p className="flex items-center gap-2 text-[13px] text-brand">
        <Spinner aria-hidden className="size-3.5" />
        Verifying certificate
      </p>
    </div>
  )
}
