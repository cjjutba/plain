import * as React from "react"

import { cn } from "@/lib/utils"
import { CopyButton } from "@/components/ui/copy-button"

/*
 * A file or terminal snippet in a card: its name, a copy button, the code.
 * Pass `html` when you have highlighted markup (from Shiki, for example).
 * Without it the code prints as plain mono text.
 */
function CodeBlock({
  name,
  code,
  html,
  head,
  copyLabel = name ? `Copy ${name}` : "Copy code",
  copiedLabel,
  failedLabel,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children"> & {
  /** File name or label in the header. Leave it out for a bare block. */
  name?: string
  /** The raw code. Also what the copy button copies. */
  code: string
  /** Highlighted markup for the same code. */
  html?: string
  /** Extra controls in the header, before the copy button. */
  head?: React.ReactNode
  /** What a screen reader hears on the copy button, after a copy, and when the browser refuses one. */
  copyLabel?: string
  copiedLabel?: string
  failedLabel?: string
}) {
  return (
    <div
      data-slot="code-block"
      className={cn(
        "group/code-block relative overflow-hidden rounded-xl border border-line bg-surface text-ink shadow-(--elev-card)",
        className
      )}
      {...props}
    >
      {name ? (
        <div className="flex h-11 items-center gap-2 border-b border-line ps-4 pe-1.5">
          <span className="me-auto truncate font-mono text-[12px] text-ink-2">{name}</span>
          {head}
          <CopyButton value={code} label={copyLabel} copiedLabel={copiedLabel} failedLabel={failedLabel} />
        </div>
      ) : (
        <CopyButton value={code} label={copyLabel} copiedLabel={copiedLabel} failedLabel={failedLabel} className="absolute top-1.5 right-1.5 z-10 bg-surface" />
      )}
      {html ? (
        <div
          data-slot="code-block-code"
          dir="ltr"
          className="overflow-x-auto font-mono text-[12.5px] leading-[1.7] [&_pre]:w-fit [&_pre]:min-w-full [&_pre]:bg-transparent! [&_pre]:px-4 [&_pre]:py-3.5 [&_pre]:focus-ring-inset"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <pre
          data-slot="code-block-code"
          dir="ltr"
          /* Takes focus so the arrow keys can scroll a long line, as Shiki's own markup does. */
          tabIndex={0}
          className="overflow-x-auto px-4 py-3.5 font-mono text-[12.5px] leading-[1.7] focus-ring-inset"
        >
          <code>{code}</code>
        </pre>
      )}
    </div>
  )
}

export { CodeBlock }
