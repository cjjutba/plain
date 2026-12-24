"use client"

import * as React from "react"

import { DiffView, type DiffAnnotation, type DiffCommentRange, type DiffRange } from "@/components/ui/diff-view"

const before = `import { db } from "./db"

export async function listInvoices(teamId: string) {
  const rows = await db.invoices.where({ teamId })
  return rows.sort((a, b) => a.dueAt - b.dueAt)
}

export async function getInvoice(id: string) {
  return db.invoices.find(id)
}

export async function removeInvoice(id: string) {
  const invoice = await getInvoice(id)
  if (!invoice) return
  await db.invoices.delete(id)
}

// Totals are kept in cents.
export function total(lines: { price: number; count: number }[]) {
  return lines.reduce((sum, line) => sum + line.price * line.count, 0)
}
`

const after = `import { db } from "./db"
import { audit } from "./audit"

export async function listInvoices(teamId: string, limit = 50) {
  const rows = await db.invoices.where({ teamId, archived: false })
  return rows.sort((a, b) => a.dueAt - b.dueAt).slice(0, limit)
}

export async function getInvoice(id: string) {
  return db.invoices.find(id)
}

export async function removeInvoice(id: string) {
  const invoice = await getInvoice(id)
  if (!invoice) return
  await db.invoices.update(id, { archived: true })
  await audit("invoice.archived", id)
}

// Totals are kept in cents.
export function total(lines: { price: number; count: number }[]) {
  return lines.reduce((sum, line) => sum + line.price * line.count, 0)
}
`

type Note = { id: string; line: number; side: "old" | "new"; text: string }

const button = "h-7 rounded-full px-3 text-[13px] font-medium focus-ring"

export default function DiffViewDemo() {
  const [view, setView] = React.useState<"unified" | "split">("unified")
  const [notes, setNotes] = React.useState<Note[]>([{ id: "n1", line: 16, side: "new", text: "Do the reports skip archived invoices too?" }])
  const [writing, setWriting] = React.useState<DiffCommentRange | null>(null)
  const [draft, setDraft] = React.useState("")
  const [picked, setPicked] = React.useState<DiffRange | null>(null)

  const close = () => {
    setWriting(null)
    setPicked(null)
    setDraft("")
  }

  const annotations: DiffAnnotation[] = notes.map((note) => ({
    id: note.id,
    side: note.side,
    line: note.line,
    content: (
      <p className="rounded-lg border border-line bg-surface px-3 py-2">
        <span className="font-medium">Reviewer</span> <span className="text-ink-2">{note.text}</span>
      </p>
    ),
  }))
  if (writing) {
    annotations.push({
      id: "draft",
      side: writing.side,
      line: writing.end,
      content: (
        <form
          className="grid gap-2"
          onSubmit={(event) => {
            event.preventDefault()
            if (draft.trim()) setNotes((list) => [...list, { id: `n${list.length + 1}`, line: writing.end, side: writing.side, text: draft.trim() }])
            close()
          }}
        >
          <textarea
            autoFocus
            rows={2}
            aria-label="Comment"
            placeholder={writing.start === writing.end ? `Comment on line ${writing.end}` : `Comment on lines ${writing.start} to ${writing.end}`}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => event.key === "Escape" && close()}
            className="w-full resize-y rounded-lg border border-line-field bg-field px-3 py-2 text-base focus-ring-inset sm:text-[length:var(--fs-ui)]"
          />
          <div className="flex justify-end gap-2">
            <button type="button" onClick={close} className={`${button} text-ink-2 hover:bg-hover`}>
              Cancel
            </button>
            <button type="submit" className={`${button} bg-ink text-page`}>
              Add comment
            </button>
          </div>
        </form>
      ),
    })
  }

  return (
    <div className="grid w-full max-w-[700px] gap-2">
      <div role="group" aria-label="View" className="flex justify-end gap-1">
        {(["unified", "split"] as const).map((item) => (
          <button key={item} type="button" aria-pressed={view === item} onClick={() => setView(item)} className={`${button} text-ink-2 capitalize aria-pressed:bg-fill aria-pressed:text-ink`}>
            {item}
          </button>
        ))}
      </div>
      <DiffView
        name="server/invoices.ts"
        oldText={before}
        newText={after}
        view={view}
        wrap
        maxHeight={420}
        annotations={annotations}
        onComment={setWriting}
        selection={picked}
        onSelectionChange={setPicked}
      />
    </div>
  )
}
