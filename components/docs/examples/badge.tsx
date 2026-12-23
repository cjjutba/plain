"use client"


import { CheckIcon } from "@/components/icons/check"
import { ClockIcon } from "@/components/icons/clock"
import { XIcon } from "@/components/icons/x"
import { Badge } from "@/components/ui/badge"

export function InvoiceList() {
  const invoices = [
    { id: "INV-2041", customer: "Northwind Traders", status: "ok", label: "Paid" },
    { id: "INV-2042", customer: "Globex", status: "warn", label: "Pending" },
    { id: "INV-2043", customer: "Initech", status: "danger", label: "Failed" },
    { id: "INV-2044", customer: "Umbrella Co", status: "default", label: "Draft" },
  ] as const

  return (
    <ul className="w-full max-w-md divide-y divide-line rounded-card border border-line bg-surface text-[length:var(--fs-ui)] shadow-card">
      {invoices.map((invoice) => (
        <li key={invoice.id} className="flex h-row items-center gap-3 px-4">
          <span className="font-mono text-[12px] text-ink-2">{invoice.id}</span>
          <span className="mr-auto truncate">{invoice.customer}</span>
          <Badge variant={invoice.status}>{invoice.label}</Badge>
        </li>
      ))}
    </ul>
  )
}

export function WithIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge variant="ok">
        <CheckIcon />
        Verified
      </Badge>
      <Badge variant="warn">
        <ClockIcon />
        Due in 2 days
      </Badge>
      <Badge variant="danger">
        <XIcon />
        Payment failed
      </Badge>
    </div>
  )
}

export function InboxCounts() {
  const folders = [
    { name: "Inbox", count: 12 },
    { name: "Drafts", count: 3 },
    { name: "Sent", count: 0 },
    { name: "Spam", count: 41 },
  ]

  return (
    <ul className="grid w-full max-w-[220px] gap-0.5 text-[length:var(--fs-ui)]">
      {folders.map((folder) => (
        <li key={folder.name} className="flex h-control items-center gap-2 rounded-lg px-2.5">
          <span className="mr-auto">{folder.name}</span>
          {folder.count > 0 && <Badge className="tabular-nums">{folder.count}</Badge>}
        </li>
      ))}
    </ul>
  )
}
