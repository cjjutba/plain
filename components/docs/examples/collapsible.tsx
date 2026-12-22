"use client"

import { useState } from "react"

import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/ui/code-block"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export function ShowMore() {
  const [open, setOpen] = useState(false)
  const deploys = [
    { id: "a41f9c2", note: "Fix rounding on invoice totals", time: "12 min ago" },
    { id: "7be03d1", note: "Add the billing page", time: "2 hours ago" },
    { id: "c92e118", note: "Update the pricing copy", time: "Yesterday" },
    { id: "3d5a7f0", note: "Bump Next.js to 16", time: "Yesterday" },
    { id: "e18b6a4", note: "Remove the old export route", time: "2 days ago" },
    { id: "5f02c9b", note: "Add audit log filters", time: "3 days ago" },
  ]

  function renderRow(deploy: (typeof deploys)[number]) {
    return (
      <li key={deploy.id} className="flex h-row items-center gap-3 border-b border-line-soft">
        <span className="font-mono text-[12px] text-ink-3">{deploy.id}</span>
        <span className="mr-auto truncate">{deploy.note}</span>
        <span className="text-ink-3">{deploy.time}</span>
      </li>
    )
  }

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="w-full max-w-md text-[length:var(--fs-ui)]">
      <ul>{deploys.slice(0, 3).map(renderRow)}</ul>
      <CollapsibleContent>
        <ul>{deploys.slice(3).map(renderRow)}</ul>
      </CollapsibleContent>
      <CollapsibleTrigger asChild>
        <Button variant="ghost" size="sm" className="group mt-2">
          {open ? "Show fewer" : `Show ${deploys.length - 3} more`}
          <ChevronDownIcon play="none" className="transition-transform duration-(--motion-base) group-data-[state=open]:rotate-180 motion-reduce:transition-none" />
        </Button>
      </CollapsibleTrigger>
    </Collapsible>
  )
}

export function RequestDetails() {
  const body = [
    "{",
    '  "error": "card_declined",',
    '  "message": "Your card was declined.",',
    '  "status": 402',
    "}",
  ].join("\n")

  return (
    <Collapsible className="w-full max-w-md rounded-xl border border-line bg-surface shadow-card">
      <CollapsibleTrigger className="group flex h-11 w-full items-center gap-3 rounded-xl px-4 text-left text-[length:var(--fs-ui)] font-medium outline-none focus-visible:ring-3 focus-visible:ring-brand/25">
        <span className="font-mono text-[12px] text-ink-3">POST</span>
        <span className="mr-auto truncate">/v1/payments</span>
        <Badge variant="danger">402</Badge>
        <ChevronDownIcon play="none" className="size-4 shrink-0 text-ink-2 transition-transform duration-(--motion-base) group-data-[state=open]:rotate-180 motion-reduce:transition-none" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="border-t border-line p-3">
          <CodeBlock name="response.json" code={body} />
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

export function Locked() {
  return (
    <Collapsible disabled className="w-full max-w-sm rounded-xl border border-line bg-surface shadow-card">
      <div className="flex h-11 items-center gap-3 pr-2 pl-4">
        <p className="mr-auto font-medium">Audit log</p>
        <Badge variant="outline">Business</Badge>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label="Show audit log settings">
            <ChevronsUpDownIcon />
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <p className="border-t border-line px-4 py-3.5 text-ink-2">Keep every change for a year and export it as CSV.</p>
      </CollapsibleContent>
    </Collapsible>
  )
}
