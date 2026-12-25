"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { LogView, type LogLine, type LogSelection } from "@/components/ui/log-view"

export function PickedLines() {
  const [picked, setPicked] = React.useState<LogSelection | null>({ from: "r3", to: "r4" })
  const lines: LogLine[] = [
    { id: "r1", time: "14:02:11", source: "web-1", text: "GET /api/orders 200 in 38ms" },
    { id: "r2", time: "14:02:12", source: "web-2", text: "POST /api/cart 201 in 54ms" },
    { id: "r3", time: "14:02:14", source: "web-1", text: "Stock service is slow, 1900ms", level: "warn" },
    { id: "r4", time: "14:02:15", source: "web-1", text: "POST /api/checkout 504 in 3000ms", level: "error" },
    { id: "r5", time: "14:02:19", source: "worker", text: "Sent 12 receipts" },
  ]

  return (
    <div className="flex w-full max-w-2xl flex-col gap-2">
      <LogView className="h-60" aria-label="Request log" lines={lines} selected={picked} onSelectedChange={setPicked} />
      <p className="font-mono text-[12px] text-ink-2">{picked ? `?lines=${picked.from},${picked.to}` : "Click a line, then shift click another"}</p>
    </div>
  )
}

export function Wrapped() {
  const [wrap, setWrap] = React.useState(true)
  const lines: LogLine[] = Array.from({ length: 10000 }, (_, i) => ({
    id: `q${i}`,
    time: Date.UTC(2026, 0, 12, 9, 0, 0) + i * 137,
    level: i % 97 === 41 ? "error" : i % 23 === 7 ? "warn" : undefined,
    text:
      i % 97 === 41
        ? `\u001b[31mfailed\u001b[0m job ${i}: the address for this order has no postal code, so no label could be made. It will be tried again in 30 seconds.`
        : i % 23 === 7
          ? `job ${i} took ${900 + (i % 400)}ms`
          : `job ${i} \u001b[32mok\u001b[0m in ${20 + (i % 60)}ms`,
  }))

  return (
    <LogView
      className="h-72 w-full max-w-2xl"
      aria-label="Job log"
      lines={lines}
      wrap={wrap}
      searchable
      defaultQuery="failed"
      header={
        <Button type="button" variant={wrap ? "secondary" : "ghost"} size="sm" aria-pressed={wrap} onClick={() => setWrap(!wrap)}>
          Wrap lines
        </Button>
      }
      footer="10,000 lines"
    />
  )
}

export function Waiting() {
  return <LogView className="h-44 w-full max-w-md" aria-label="Function log" lines={[]} waiting />
}

export function FailedDeploy() {
  const lines: LogLine[] = [
    { id: "s1", text: "Pulling image shop-api:42", level: "ok" },
    { id: "s2", text: "Starting on port 8080" },
    { id: "s3", text: "Health check failed: no answer on /health", level: "error" },
  ]

  return (
    <LogView
      className="h-48 w-full max-w-2xl [--log-bg:var(--canvas)] [--log-row:26px]"
      aria-label="Deploy log"
      lines={lines}
      numbers={false}
      cause="s3"
      renderEnd={(line) =>
        line.level === "error" ? (
          <Button type="button" variant="outline" size="xs" tabIndex={-1} className="font-sans">
            Explain
          </Button>
        ) : null
      }
    />
  )
}
