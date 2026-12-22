"use client"

import * as React from "react"

import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { cn } from "@/lib/utils"

type TreeNode = {
  id: string
  label: string
  icon?: React.ReactNode
  children?: TreeNode[]
}

type Row = { node: TreeNode; level: number; parent?: string }

/* The rows on screen, top to bottom: a branch's children only while it is open. */
function flatten(nodes: TreeNode[], open: Set<string>, level = 1, parent?: string): Row[] {
  return nodes.flatMap((node) => [
    { node, level, parent },
    ...(node.children && open.has(node.id) ? flatten(node.children, open, level + 1, node.id) : []),
  ])
}

/* True when `row` sits somewhere under the branch `id`. */
function within(row: Row, id: string, rows: Row[]): boolean {
  let parent = row.parent
  while (parent) {
    if (parent === id) return true
    parent = rows.find((r) => r.node.id === parent)?.parent
  }
  return false
}

/*
 * A nested list with branches that open and close: files, a page outline,
 * categories. One tab stop. Up and Down move, Right opens a branch or
 * steps into it, Left closes it or steps out, Enter selects.
 */
function TreeView({
  className,
  items,
  defaultExpanded = [],
  selected,
  defaultSelected,
  onSelectedChange,
  ...props
}: Omit<React.ComponentProps<"ul">, "children"> & {
  items: TreeNode[]
  /** Ids of the branches that start open. */
  defaultExpanded?: string[]
  selected?: string
  defaultSelected?: string
  onSelectedChange?: (id: string) => void
}) {
  const [open, setOpen] = React.useState(() => new Set(defaultExpanded))
  /* The branch opened last. Its rows drop in; nothing moves on first paint. */
  const [opened, setOpened] = React.useState<string>()
  const [inner, setInner] = React.useState(defaultSelected)
  const rows = flatten(items, open)
  const current = selected ?? inner
  const [focused, setFocused] = React.useState<string | undefined>(current ?? rows[0]?.node.id)
  const root = React.useRef<HTMLUListElement>(null)
  /* The row that takes Tab: the focused one, or the first if it scrolled away. */
  const stop = rows.some((r) => r.node.id === focused) ? focused : rows[0]?.node.id

  function focus(id: string) {
    setFocused(id)
    root.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.focus()
  }

  function toggle(id: string, to?: boolean) {
    if (to ?? !open.has(id)) setOpened(id)
    setOpen((prev) => {
      const next = new Set(prev)
      if (to ?? !next.has(id)) next.add(id)
      else next.delete(id)
      return next
    })
  }

  function select(id: string) {
    if (selected === undefined) setInner(id)
    onSelectedChange?.(id)
  }

  function onKeyDown(e: React.KeyboardEvent, row: Row, at: number) {
    const { node } = row
    const branch = Boolean(node.children?.length)
    const isOpen = open.has(node.id)
    const go = (to?: Row) => to && focus(to.node.id)

    if (e.key === "ArrowDown") go(rows[at + 1])
    else if (e.key === "ArrowUp") go(rows[at - 1])
    else if (e.key === "Home") go(rows[0])
    else if (e.key === "End") go(rows[rows.length - 1])
    else if (e.key === "ArrowRight") {
      if (branch && !isOpen) toggle(node.id, true)
      else if (branch) go(rows[at + 1])
    } else if (e.key === "ArrowLeft") {
      if (branch && isOpen) toggle(node.id, false)
      else if (row.parent) focus(row.parent)
    } else if (e.key === "Enter" || e.key === " ") {
      if (branch) toggle(node.id)
      else select(node.id)
    } else return
    e.preventDefault()
  }

  let dropped = 0

  return (
    <ul
      ref={root}
      role="tree"
      data-slot="tree-view"
      className={cn("flex w-full min-w-0 flex-col gap-px text-[length:var(--fs-ui)]", className)}
      {...props}
    >
      {rows.map((row, at) => {
        const { node, level } = row
        const fresh = opened !== undefined && within(row, opened, rows)
        if (fresh) dropped++
        const branch = Boolean(node.children?.length)
        const on = current === node.id
        return (
          <li
            key={node.id}
            role="treeitem"
            data-id={node.id}
            data-slot="tree-view-item"
            aria-level={level}
            aria-expanded={branch ? open.has(node.id) : undefined}
            aria-selected={on}
            tabIndex={stop === node.id ? 0 : -1}
            onFocus={() => setFocused(node.id)}
            onKeyDown={(e) => onKeyDown(e, row, at)}
            onClick={() => {
              setFocused(node.id)
              if (branch) toggle(node.id)
              else select(node.id)
            }}
            style={{
              paddingLeft: (level - 1) * 16 + 6,
              animationDelay: fresh ? `${Math.min(dropped - 1, 8) * 18}ms` : undefined,
            }}
            className={cn(
              fresh &&
                "animate-in fade-in-0 slide-in-from-top-1 fill-mode-[both] duration-(--motion-base) ease-plain motion-reduce:[--tw-enter-translate-y:0]!",
              "group/item flex h-nav cursor-default items-center gap-1.5 rounded-lg pr-2 text-ink/75 outline-none select-none hover:bg-hover hover:text-ink focus-visible:ring-3 focus-visible:ring-brand/25 aria-selected:bg-fill aria-selected:font-medium aria-selected:text-ink [&_svg]:shrink-0"
            )}
          >
            <ChevronRightIcon
              aria-hidden
              play="none"
              className={cn(
                "size-3.5 text-ink-3 transition-transform duration-(--motion-base) ease-plain group-aria-expanded/item:rotate-90 motion-reduce:transition-none",
                !branch && "invisible"
              )}
            />
            {node.icon && <span aria-hidden className="grid place-items-center text-ink-2 [&_svg]:size-4">{node.icon}</span>}
            <span className="truncate">{node.label}</span>
          </li>
        )
      })}
    </ul>
  )
}

export { TreeView, type TreeNode }
