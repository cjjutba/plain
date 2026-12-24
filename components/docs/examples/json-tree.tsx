"use client"

import * as React from "react"

import { JsonTree } from "@/components/ui/json-tree"

export function Filter() {
  const [filters, setFilters] = React.useState<string[]>([])
  const log = { status: 502, method: "POST", path: "/v1/orders", duration_ms: 3012, region: "sin" }

  return (
    <div className="w-full max-w-md rounded-(--card-radius) border border-line bg-surface p-2">
      <JsonTree
        value={log}
        hideRoot
        copy={false}
        actions={[
          {
            id: "filter",
            label: "Filter",
            show: (node) => node.count === 0,
            onSelect: (node) => setFilters((was) => [...new Set([...was, `${node.key}:${node.value}`])]),
          },
        ]}
      />
      <p aria-live="polite" className="px-3 py-1.5 text-[13px] text-ink-2">
        {filters.length ? filters.join(" ") : "Press Filter on a field."}
      </p>
    </div>
  )
}

export function Changes() {
  const sent = { id: "evt_demo_1", amount: 4800, currency: "usd", tags: ["web"], test: true }
  const resent = { id: "evt_demo_2", amount: 5200, currency: "usd", tags: ["web", "retry"] }

  return (
    <div className="w-full max-w-md rounded-(--card-radius) border border-line bg-surface p-2">
      <JsonTree value={resent} compare={sent} changesOnly hideRoot label="What changed" />
    </div>
  )
}

export function Large() {
  const rows = React.useMemo(
    () => Array.from({ length: 5000 }, (_, i) => ({ id: i + 1, name: `item ${i + 1}`, done: i % 3 === 0 })),
    []
  )

  return (
    <div className="w-full max-w-md overflow-hidden rounded-(--card-radius) border border-line bg-surface">
      <JsonTree value={rows} search defaultOpen={2} className="[--json-height:18rem]" />
    </div>
  )
}

export function Dressed() {
  const [picked, setPicked] = React.useState("$.model")
  const call = { model: "plain-small", temperature: 0.2, stream: true, stop: null }

  return (
    <div className="w-full max-w-md rounded-md border border-line bg-canvas p-2">
      <JsonTree
        value={call}
        selected={picked}
        onSelectedChange={setPicked}
        className="[--json-actions:var(--canvas)] [--json-key:var(--ink)] [--json-number:var(--ok-ink)] [--json-row:30px] [--json-string:var(--ok-ink)]"
      />
      <p className="px-3 py-1.5 font-mono text-[12px] text-ink-2">{picked}</p>
    </div>
  )
}
