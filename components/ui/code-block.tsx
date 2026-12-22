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
        <div className="flex h-11 items-center gap-2 border-b border-line pr-1.5 pl-4">
          <span className="mr-auto truncate font-mono text-[12px] text-ink-2">{name}</span>
          {head}
          <CopyButton value={code} label={`Copy ${name}`} />
        </div>
      ) : (
        <CopyButton value={code} label="Copy code" className="absolute top-1.5 right-1.5 z-10 bg-surface" />
      )}
      {html ? (
        <div
          data-slot="code-block-code"
          className="overflow-x-auto font-mono text-[12.5px] leading-[1.7] [&_pre]:w-fit [&_pre]:min-w-full [&_pre]:bg-transparent! [&_pre]:px-4 [&_pre]:py-3.5 [&_pre]:focus-ring-inset"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <pre
          data-slot="code-block-code"
          className="overflow-x-auto px-4 py-3.5 font-mono text-[12.5px] leading-[1.7]"
        >
          <code>{code}</code>
        </pre>
      )}
    </div>
  )
}

export { CodeBlock }
