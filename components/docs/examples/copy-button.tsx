"use client"

import { CopyButton } from "@/components/ui/copy-button"

export function SecretField() {
  const secret = "whsec_8f3a1c92d7e04b65a1f0"

  return (
    <div className="w-full max-w-md rounded-card border border-line bg-surface p-4 shadow-card">
      <p className="font-medium">Signing secret</p>
      <p className="mt-0.5 text-ink-2">Use it to check that a webhook came from us.</p>
      <div className="mt-3 flex h-control items-center gap-2 rounded-lg border border-line bg-field pr-1 pl-3">
        <code className="min-w-0 flex-1 truncate font-mono text-[13px]">{secret}</code>
        <CopyButton value={secret} label="Copy signing secret" />
      </div>
    </div>
  )
}

export function CustomLabels() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <CopyButton
        value="https://app.acme.dev/invite/7Hq2"
        variant="secondary"
        size="default"
        copiedLabel="Link copied"
        className="text-ink"
      >
        Copy invite link
      </CopyButton>
      <CopyButton value="INV-2041" variant="outline" size="sm" copiedLabel="Done" className="text-ink">
        Copy ID
      </CopyButton>
    </div>
  )
}

export function InAList() {
  const invoices = [
    { id: "INV-2041", customer: "Northwind", amount: "$2,400" },
    { id: "INV-2040", customer: "Acme", amount: "$960" },
    { id: "INV-2039", customer: "Globex", amount: "$5,120" },
  ]

  return (
    <ul className="w-full max-w-md divide-y divide-line-soft rounded-card border border-line bg-surface px-4 shadow-card">
      {invoices.map((invoice) => (
        <li key={invoice.id} className="flex h-row items-center gap-3">
          <span className="font-mono text-[13px]">{invoice.id}</span>
          <span className="min-w-0 flex-1 truncate text-ink-2">{invoice.customer}</span>
          <span className="tabular-nums">{invoice.amount}</span>
          <CopyButton value={invoice.id} label={`Copy ${invoice.id}`} />
        </li>
      ))}
    </ul>
  )
}
