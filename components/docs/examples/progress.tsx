"use client"

import { useEffect, useState } from "react"

import { CheckIcon } from "@/components/icons/check"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

export function UploadQueue() {
  const files = [
    { name: "q4-board-deck.pdf", value: 100 },
    { name: "customer-export.csv", value: 64 },
    { name: "onboarding-demo.mp4", value: 12 },
    { name: "logo-pack.zip", value: 0 },
  ]

  return (
    <ul aria-label="Uploads" className="grid w-full max-w-sm gap-4 text-[length:var(--fs-ui)]">
      {files.map((file) => (
        <li key={file.name} className="grid gap-2">
          <div className="flex items-baseline justify-between gap-3">
            <span className="truncate font-medium">{file.name}</span>
            <span className="shrink-0 font-mono text-[12px] text-ink-2">
              {file.value === 100 ? "Done" : file.value === 0 ? "Queued" : `${file.value}%`}
            </span>
          </div>
          <Progress value={file.value} aria-label={`Upload ${file.name}`} />
        </li>
      ))}
    </ul>
  )
}

export function SetupSteps() {
  const steps = ["Create a workspace", "Invite your team", "Connect GitHub", "Deploy a project", "Add a domain"]
  const [done, setDone] = useState(2)

  return (
    <div className="grid w-full max-w-sm gap-3 text-[length:var(--fs-ui)]">
      <div className="flex items-baseline justify-between">
        <span className="font-medium">Setup</span>
        <span className="text-[13px] text-ink-2 tabular-nums">
          {done} of {steps.length} done
        </span>
      </div>
      <Progress
        value={done}
        max={steps.length}
        aria-label="Setup"
        getValueLabel={(value, max) => `${value} of ${max} steps done`}
      />
      <ol className="grid gap-1.5">
        {steps.map((step, i) => (
          <li key={step} className={i < done ? "flex items-center gap-2 text-ink" : "flex items-center gap-2 text-ink-2"}>
            {i < done ? <CheckIcon aria-hidden className="size-4 text-ok-ink" /> : <span className="size-4" />}
            {step}
          </li>
        ))}
      </ol>
      <Button
        size="sm"
        variant="secondary"
        className="justify-self-start"
        disabled={done === steps.length}
        onClick={() => setDone((n) => Math.min(steps.length, n + 1))}
      >
        Finish next step
      </Button>
    </div>
  )
}

export function RunToDone() {
  const [value, setValue] = useState(0)
  const [started, setStarted] = useState(false)
  const done = value >= 100
  const running = started && !done

  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setValue((v) => Math.min(100, v + 10)), 400)
    return () => clearInterval(timer)
  }, [running])

  function start() {
    setValue(0)
    setStarted(true)
  }

  return (
    <div className="grid w-full max-w-sm gap-2.5 text-[length:var(--fs-ui)]">
      <div className="flex items-baseline justify-between gap-3">
        <span role="status" className="font-medium">
          {done ? "Imported 1,240 contacts" : running ? "Importing 1,240 contacts" : "1,240 contacts ready"}
        </span>
        <span className="font-mono text-[12px] text-ink-2">{value}%</span>
      </div>
      <Progress value={value} aria-label="Contact import" />
      <Button size="sm" variant="secondary" className="justify-self-start" disabled={running} onClick={start}>
        {done ? "Import again" : "Start import"}
      </Button>
    </div>
  )
}
