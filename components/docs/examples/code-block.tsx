"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { CodeBlock } from "@/components/ui/code-block"

export function Bare() {
  const code = ["pnpm add motion", "pnpm dev"].join("\n")

  return <CodeBlock className="w-full max-w-md" code={code} />
}

export function PackageManagers() {
  const commands = {
    npm: "npx shadcn@latest add @plain/dialog",
    pnpm: "pnpm dlx shadcn@latest add @plain/dialog",
    bun: "bunx --bun shadcn@latest add @plain/dialog",
  }
  const [manager, setManager] = useState<keyof typeof commands>("pnpm")

  return (
    <CodeBlock
      className="w-full max-w-md"
      name="terminal"
      code={commands[manager]}
      head={
        <div role="group" aria-label="Package manager" className="flex gap-0.5">
          {(Object.keys(commands) as (keyof typeof commands)[]).map((key) => (
            <Button
              key={key}
              size="xs"
              variant={key === manager ? "secondary" : "ghost"}
              aria-pressed={key === manager}
              onClick={() => setManager(key)}
            >
              {key}
            </Button>
          ))}
        </div>
      }
    />
  )
}

export function LongLines() {
  const code = [
    "curl -X POST https://api.acme.co/v1/invoices/inv_2041/send \\",
    '  -H "Authorization: Bearer $ACME_API_KEY" \\',
    '  -H "Idempotency-Key: 6f1d7a52-3c0b-4e28-9d1a-b7c4e5f20a91"',
  ].join("\n")

  return <CodeBlock className="w-full max-w-xs" name="send-invoice.sh" code={code} />
}
