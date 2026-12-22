"use client"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export function IssuePreview() {
  const issues = [
    { id: "ENG-214", title: "Fix webhook retries", status: "In progress", owner: "Mia Andersson", initials: "MA" },
    { id: "ENG-198", title: "Export invoices as CSV", status: "In review", owner: "Noah Okafor", initials: "NO" },
  ]

  return (
    <p className="max-w-md text-ink-2">
      This release is blocked by{" "}
      {issues.map((issue, index) => (
        <span key={issue.id}>
          {index > 0 && " and "}
          <HoverCard>
            <HoverCardTrigger asChild>
              <a
                href="#"
                onClick={(event) => event.preventDefault()}
                className="font-mono text-[13px] font-medium text-ink underline decoration-line-strong underline-offset-4"
              >
                {issue.id}
              </a>
            </HoverCardTrigger>
            <HoverCardContent side="top" align="center" className="grid gap-2">
              <Badge variant="outline">{issue.status}</Badge>
              <p className="font-medium">{issue.title}</p>
              <p className="flex items-center gap-2 text-[13px] text-ink-2">
                <Avatar size="xs">
                  <AvatarFallback>{issue.initials}</AvatarFallback>
                </Avatar>
                {issue.owner}
              </p>
            </HoverCardContent>
          </HoverCard>
        </span>
      ))}
      .
    </p>
  )
}

export function InvoiceList() {
  const invoices = [
    { id: "INV-2041", client: "Northwind Traders", total: "$4,200.00", status: "Paid", date: "1 Dec" },
    { id: "INV-2040", client: "Contoso Ltd", total: "$1,180.50", status: "Overdue", date: "24 Nov" },
    { id: "INV-2039", client: "Fabrikam Inc", total: "$9,640.00", status: "Sent", date: "18 Nov" },
  ]

  return (
    <ul className="grid w-full max-w-xs gap-0.5">
      {invoices.map((invoice) => (
        <li key={invoice.id}>
          <HoverCard openDelay={100} closeDelay={0}>
            <HoverCardTrigger asChild>
              <a
                href="#"
                onClick={(event) => event.preventDefault()}
                className="flex h-control items-center justify-between rounded-lg px-2.5 text-[length:var(--fs-ui)] text-ink hover:bg-hover"
              >
                <span className="font-mono">{invoice.id}</span>
                <span className="text-ink-2">{invoice.total}</span>
              </a>
            </HoverCardTrigger>
            <HoverCardContent side="right" align="start" className="grid w-64 gap-1">
              <p className="font-medium">{invoice.client}</p>
              <p className="text-[13px] text-ink-2">
                {invoice.status}, issued {invoice.date}
              </p>
            </HoverCardContent>
          </HoverCard>
        </li>
      ))}
    </ul>
  )
}
