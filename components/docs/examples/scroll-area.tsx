"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardAction, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

export function Horizontal() {
  const projects = [
    { name: "Website redesign", issues: 48 },
    { name: "Mobile app", issues: 12 },
    { name: "Billing revamp", issues: 31 },
    { name: "Design system", issues: 9 },
    { name: "Onboarding", issues: 22 },
    { name: "Analytics", issues: 17 },
    { name: "Docs site", issues: 5 },
  ]

  return (
    <ScrollArea className="w-full max-w-md rounded-xl border border-line bg-surface shadow-card">
      <div className="flex w-max gap-3 p-3 pb-5">
        {projects.map((project) => (
          <div
            key={project.name}
            className="flex h-20 w-36 flex-col justify-between rounded-lg bg-fill p-3 text-[length:var(--fs-ui)]"
          >
            <span className="font-medium">{project.name}</span>
            <span className="text-ink-2">{project.issues} issues</span>
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}

export function BuildLog() {
  const lines = [
    "12:04:11  Cloning acme/web at 8f3c2a1",
    "12:04:14  Installing dependencies with pnpm 9.12",
    "12:04:31  Dependencies installed in 17.2s",
    "12:04:32  Running next build",
    "12:04:40  Compiled successfully in 8.1s",
    "12:04:41  Linting and checking types",
    "12:04:49  warn  ./app/(app)/projects/[id]/settings/page.tsx has an unused import: BillingCard",
    "12:04:52  Collecting page data",
    "12:04:55  Generating static pages (42/42)",
    "12:04:58  Finalizing page optimization",
    "12:05:01  Route (app)                 Size    First Load JS",
    "12:05:01  /                          4.2 kB  118 kB",
    "12:05:01  /projects/[id]             9.8 kB  131 kB",
    "12:05:03  Build completed in 52s",
  ]

  return (
    <ScrollArea type="always" className="h-44 w-full max-w-md rounded-xl border border-line bg-surface shadow-card">
      <pre className="w-max min-w-full p-4 font-mono text-[12.5px] leading-[1.7] text-ink-2">{lines.join("\n")}</pre>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}

export function Notifications() {
  const items = [
    { title: "Jo Rivera commented on PLN-214", time: "2m" },
    { title: "Sam Okafor assigned you PLN-231", time: "14m" },
    { title: "Deploy a41f9c2 finished", time: "38m" },
    { title: "Invoice INV-2042 is overdue", time: "1h" },
    { title: "Mia Andersson joined Acme Studio", time: "3h" },
    { title: "Ana Costa closed PLN-198", time: "5h" },
    { title: "Your weekly digest is ready", time: "1d" },
    { title: "Your trial ends in 3 days", time: "1d" },
    { title: "Kai Dvorak mentioned you in Design review", time: "2d" },
    { title: "Priya Nair asked for access to Billing", time: "3d" },
  ]

  return (
    <Card className="w-full max-w-sm gap-0 p-0">
      <CardHeader className="p-4">
        <CardTitle>Notifications</CardTitle>
        <CardAction>
          <Badge>{items.length} new</Badge>
        </CardAction>
      </CardHeader>
      <ScrollArea className="h-56 rounded-b-card border-t border-line">
        <ul className="divide-y divide-line">
          {items.map((item) => (
            <li key={item.title} className="flex items-center gap-3 px-4 py-3">
              <span className="mr-auto leading-snug">{item.title}</span>
              <span className="font-mono text-[12px] text-ink-2">{item.time}</span>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </Card>
  )
}
