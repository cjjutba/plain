"use client"

import { useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

export function Totals() {
  const lines = [
    { item: "Team plan, 12 seats", qty: 12, price: 18 },
    { item: "Audit log retention", qty: 1, price: 49 },
    { item: "Priority support", qty: 1, price: 99 },
  ]
  const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })
  const total = lines.reduce((sum, line) => sum + line.qty * line.price, 0)

  return (
    <div className="w-full max-w-lg rounded-card border border-line bg-surface px-2 pb-3 shadow-card">
      <Table>
        <TableCaption>Line items on INV-2041, December 2026</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Item</TableHead>
            <TableHead className="text-end">Qty</TableHead>
            <TableHead className="text-end">Price</TableHead>
            <TableHead className="text-end">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {lines.map((line) => (
            <TableRow key={line.item}>
              <TableCell>{line.item}</TableCell>
              <TableCell className="text-end tabular-nums">{line.qty}</TableCell>
              <TableCell className="text-end tabular-nums">{usd.format(line.price)}</TableCell>
              <TableCell className="text-end tabular-nums">{usd.format(line.qty * line.price)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-end tabular-nums">{usd.format(total)}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}

export function Selectable() {
  const rows = [
    { id: "PR-412", title: "Fix currency in CSV exports", author: "Maya Chen" },
    { id: "PR-409", title: "Add audit log filters", author: "Tomas Rivera" },
    { id: "PR-405", title: "Upgrade to Next.js 16", author: "Priya Nair" },
    { id: "PR-398", title: "Remove legacy webhooks", author: "Jonas Weber" },
  ]
  const [picked, setPicked] = useState<string[]>(["PR-409"])
  const all = picked.length === rows.length

  return (
    <div className="w-full max-w-lg rounded-card border border-line bg-surface px-2 pb-3 shadow-card">
      <Table aria-label="Open pull requests">
        <TableHeader>
          <TableRow>
            <TableHead>
              <Checkbox
                aria-label="Select all pull requests"
                checked={all ? true : picked.length > 0 ? "indeterminate" : false}
                onCheckedChange={(on) => setPicked(on ? rows.map((row) => row.id) : [])}
              />
            </TableHead>
            <TableHead>Pull request</TableHead>
            <TableHead>Author</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id} data-state={picked.includes(row.id) ? "selected" : undefined}>
              <TableCell>
                <Checkbox
                  aria-label={`Select ${row.id}`}
                  checked={picked.includes(row.id)}
                  onCheckedChange={(on) =>
                    setPicked((now) => (on ? [...now, row.id] : now.filter((id) => id !== row.id)))
                  }
                />
              </TableCell>
              <TableCell>
                <span className="font-mono text-[12.5px] text-ink-2">{row.id}</span>
                <span className="ms-2.5 font-medium">{row.title}</span>
              </TableCell>
              <TableCell className="text-ink-2">{row.author}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <p aria-live="polite" className="px-3 pt-3 text-[13px] text-ink-2 tabular-nums">
        {picked.length} of {rows.length} selected
      </p>
    </div>
  )
}

export function Wide() {
  const deploys = [
    { id: "dpl_8f2a", branch: "main", commit: "a41c9e2", author: "Maya Chen", took: "1m 42s", status: "Ready", at: "Dec 22, 14:02" },
    { id: "dpl_8f29", branch: "fix/csv-currency", commit: "7be03d1", author: "Tomas Rivera", took: "1m 38s", status: "Ready", at: "Dec 22, 13:48" },
    { id: "dpl_8f28", branch: "feat/audit-filters", commit: "c92f410", author: "Priya Nair", took: "2m 05s", status: "Building", at: "Dec 22, 13:31" },
    { id: "dpl_8f27", branch: "main", commit: "03d7a6b", author: "Jonas Weber", took: "0m 54s", status: "Failed", at: "Dec 21, 17:30" },
  ]
  const tone = { Ready: "ok", Building: "warn", Failed: "danger" } as const

  return (
    <div className="w-full max-w-sm rounded-card border border-line bg-surface px-2 pb-1 shadow-card">
      <Table aria-label="Recent deploys" className="[&_td]:whitespace-nowrap">
        <TableHeader>
          <TableRow>
            <TableHead>Deploy</TableHead>
            <TableHead>Branch</TableHead>
            <TableHead>Commit</TableHead>
            <TableHead>Author</TableHead>
            <TableHead className="text-end">Time</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Finished</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {deploys.map((deploy) => (
            <TableRow key={deploy.id}>
              <TableCell className="font-mono text-[12.5px] text-ink-2">{deploy.id}</TableCell>
              <TableCell>{deploy.branch}</TableCell>
              <TableCell className="font-mono text-[12.5px] text-ink-2">{deploy.commit}</TableCell>
              <TableCell>{deploy.author}</TableCell>
              <TableCell className="text-end tabular-nums">{deploy.took}</TableCell>
              <TableCell>
                <Badge variant={tone[deploy.status as keyof typeof tone]}>{deploy.status}</Badge>
              </TableCell>
              <TableCell className="font-mono text-[12.5px] text-ink-2">{deploy.at}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export function StickyHeader() {
  const requests = Array.from({ length: 14 }, (_, index) => ({
    id: `req_${4120 - index}`,
    path: ["/api/issues", "/api/projects", "/api/members", "/api/search"][index % 4],
    took: `${38 + ((index * 17) % 90)} ms`,
  }))

  return (
    <div className="w-full max-w-md overflow-hidden rounded-card border border-line bg-surface shadow-card">
      <Table containerProps={{ className: "max-h-60", tabIndex: 0, role: "region", "aria-label": "Recent requests" }}>
        <TableHeader sticky>
          <TableRow>
            <TableHead>Request</TableHead>
            <TableHead>Path</TableHead>
            <TableHead className="text-end">Time</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {requests.map((request) => (
            <TableRow key={request.id}>
              <TableCell className="font-mono text-[12.5px] text-ink-2">{request.id}</TableCell>
              <TableCell>{request.path}</TableCell>
              <TableCell className="text-end tabular-nums">{request.took}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
