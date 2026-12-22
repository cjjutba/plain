"use client"

import { useId } from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function WorkspaceSettings() {
  const id = useId()

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Workspace</CardTitle>
        <CardDescription>The name shows in the sidebar and on invoices.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2">
        <Label htmlFor={`${id}-name`}>Workspace name</Label>
        <Input id={`${id}-name`} defaultValue="Acme Studio" />
      </CardContent>
      <CardFooter>
        <Button variant="ghost">Cancel</Button>
        <Button>Save changes</Button>
      </CardFooter>
    </Card>
  )
}

export function RecentInvoices() {
  const rows = [
    { id: "INV-2041", customer: "Northwind Traders", amount: "$1,240.00" },
    { id: "INV-2042", customer: "Globex", amount: "$880.00" },
    { id: "INV-2043", customer: "Initech", amount: "$2,115.50" },
    { id: "INV-2044", customer: "Umbrella Co", amount: "$430.00" },
  ]

  return (
    <Card className="w-full max-w-md gap-0 p-0">
      <CardHeader className="p-5 pb-4">
        <CardTitle>Recent invoices</CardTitle>
        <CardDescription>The last 30 days.</CardDescription>
        <CardAction>
          <Button variant="ghost" size="sm">
            View all
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-line border-t border-line text-[length:var(--fs-ui)]">
          {rows.map((row) => (
            <li key={row.id} className="flex h-row items-center gap-3 px-5">
              <span className="font-mono text-[12px] text-ink-3">{row.id}</span>
              <span className="mr-auto truncate">{row.customer}</span>
              <span className="tabular-nums">{row.amount}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}

export function LinkCard() {
  return (
    <Card className="relative w-full max-w-xs transition-colors duration-(--motion-fast) hover:border-ink-3 has-[a:focus-visible]:ring-3 has-[a:focus-visible]:ring-brand/25">
      <CardHeader>
        <CardTitle>
          <Link href="/docs" className="outline-none after:absolute after:inset-0 after:rounded-card">
            Read the docs
          </Link>
        </CardTitle>
        <CardDescription>Install a component and see how the tokens fit together.</CardDescription>
      </CardHeader>
    </Card>
  )
}
