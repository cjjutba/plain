"use client"

import * as React from "react"
import { flushSync } from "react-dom"

import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { cn } from "@/lib/utils"
import { useFindInPage } from "@/components/ui/find-in-page"

type TreeNode = {
  id: string
  label: string
  icon?: React.ReactNode
  children?: TreeNode[]
}

type Row = {
  node: TreeNode
  level: number
  parent?: string
  /** Its place among the rows beside it, counted from 1, and how many there are. */
  place: number
  of: number
  /** Somewhere under the branch that was opened last. */
  fresh: boolean
}

/* The rows on screen, top to bottom: a branch's children only while it is open. */
function flatten(nodes: TreeNode[], open: Set<string>, opened?: string, level = 1, parent?: string, fresh = false): Row[] {
  return nodes.flatMap((node, at) => [
    { node, level, parent, place: at + 1, of: nodes.length, fresh },
    ...(node.children && open.has(node.id)
      ? flatten(node.children, open, opened, level + 1, node.id, fresh || node.id === opened)
      : []),
  ])
}

/* The branches around a node, outermost first. Nothing when it is not in the tree. */
function above(nodes: TreeNode[], id: string): string[] | undefined {
  for (const node of nodes) {
    if (node.id === id) return []
    const rest = node.children && above(node.children, id)
    if (rest) return [node.id, ...rest]
  }
}

/* A tree with more rows than LONG draws them CHUNK at a time, and only the chunks near the window. */
const LONG = 200
const CHUNK = 40

const never = () => () => {}
const canWatch = () => typeof IntersectionObserver !== "undefined"

/* The box the rows scroll in: the tree itself or one around it. Null is the page. */
function scroller(element: Element | null) {
  for (let node = element; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
    if (/auto|scroll/.test(getComputedStyle(node).overflowY) && node.scrollHeight > node.clientHeight + 1) return node
  }
  return null
}

/*
 * A nested list with branches that open and close: files, a page outline,
 * categories. One tab stop. Up and Down move, Right opens a branch or
 * steps into it, Left closes it or steps out, Enter selects, and a letter
 * goes to the next row that starts with it. The branches around the selected
 * item open on their own, unless you control `expanded`.
 *
 * With more than 200 rows open, only the ones near the window are in the page.
 * The row that has Tab and the selected one always are, and all of them while
 * the page prints or someone searches it with the browser's own find.
 */
function TreeView({
  className,
  items,
  expanded,
  defaultExpanded = [],
  onExpandedChange,
  selected,
  defaultSelected,
  onSelectedChange,
  ref,
  onClick,
  onFocus,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<"ul">, "children"> & {
  items: TreeNode[]
  /** Ids of the open branches, when you control them. */
  expanded?: string[]
  /** Ids of the branches that start open. */
  defaultExpanded?: string[]
  onExpandedChange?: (ids: string[]) => void
  selected?: string
  defaultSelected?: string
  onSelectedChange?: (id: string) => void
}) {
  const [innerOpen, setInnerOpen] = React.useState(defaultExpanded)
  /* The branch opened last. Its rows drop in; nothing moves on first paint. */
  const [opened, setOpened] = React.useState<string>()
  const [inner, setInner] = React.useState(defaultSelected)
  const current = selected ?? inner
  const [focused, setFocused] = React.useState(current)
  const root = React.useRef<HTMLUListElement>(null)
  /* Your ref gets the element too, once. A function on the element that sets both would be new on every render, and call yours again. */
  React.useImperativeHandle(ref, () => root.current!, [])

  /* Tab goes to the selected row, also after it was changed from outside. */
  const [seen, setSeen] = React.useState(current)
  if (seen !== current) {
    setSeen(current)
    setFocused(current)
  }

  /* A selected row inside a closed branch would not show. Its branches open once, when it is
     selected, moved or loaded, and can be closed again after that. */
  const path = React.useMemo(() => (current === undefined ? [] : (above(items, current) ?? [])), [items, current])
  const place = [...path, current].join("\n")
  const [shown, setShown] = React.useState("")
  let list = expanded ?? innerOpen
  if (place !== shown) {
    setShown(place)
    if (expanded === undefined && path.some((id) => !innerOpen.includes(id))) {
      list = [...new Set([...innerOpen, ...path])]
      setInnerOpen(list)
    }
  }

  const open = React.useMemo(() => new Set(list), [list])
  const rows = React.useMemo(() => flatten(items, open, opened), [items, open, opened])
  /* The row that takes Tab: the focused one, or the selected or first if that one is not shown. */
  const selectedAt = rows.findIndex((row) => row.node.id === current)
  const focusedAt = focused === current ? selectedAt : rows.findIndex((row) => row.node.id === focused)
  const stopAt = focusedAt >= 0 ? focusedAt : Math.max(selectedAt, 0)

  const long = rows.length > LONG
  /* The chunks near the window. A page that prints, or can't tell what is near, gets every row. */
  const [near, setNear] = React.useState([0])
  const [printing, setPrinting] = React.useState(false)
  const [finding, setFinding] = React.useState(false)
  const watched = React.useSyncExternalStore(never, canWatch, () => true) && !printing
  const all = !watched || finding
  /* How high a row is, when CSS of the app's own made it another height than ours. */
  const [height, setHeight] = React.useState<number>()
  const drawn = (chunk: number) =>
    !long || all || near.includes(chunk) || [stopAt, selectedAt].some((at) => Math.floor(at / CHUNK) === chunk)
  const chunks = Array.from({ length: Math.ceil(rows.length / CHUNK) }, (_, chunk) => chunk)
  const layout = chunks.filter(drawn).join()

  React.useEffect(() => {
    if (!long || !watched) return
    /* Which chunk each element is in. A box that stands for a chunk counts for all its rows. */
    const chunkOf = new Map<Element, number>()
    let at = 0
    for (const element of root.current!.children) {
      chunkOf.set(element, Math.floor(at / CHUNK))
      at += Number((element as HTMLElement).dataset.rows ?? 1)
    }
    const inside = new Set<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) inside.add(target)
          else inside.delete(target)
        }
        const hit = new Set([...inside].map((element) => chunkOf.get(element)!))
        /* Nothing is near while the tree is hidden, as in a closed tab. Keep what is there. */
        if (!hit.size) return
        const row = root.current?.querySelector("[role=treeitem]")
        const gap = root.current?.querySelector<HTMLElement>("[data-rows]")
        if (row && gap) {
          const real = parseFloat(getComputedStyle(row).height)
          const guess = (parseFloat(getComputedStyle(gap).height) + 1) / Number(gap.dataset.rows) - 1
          if (Math.abs(real - guess) > 0.5) setHeight(real)
        }
        /* A chunk beside one that is near stays, so it can't come and go at the edge. */
        setNear((was) => {
          const next = [...hit, ...was.filter((chunk) => !hit.has(chunk) && (hit.has(chunk - 1) || hit.has(chunk + 1)))]
          return next.length === was.length && next.every((chunk) => was.includes(chunk)) ? was : next
        })
      },
      { root: scroller(root.current), rootMargin: "800px 0px" }
    )
    for (const element of chunkOf.keys()) io.observe(element)
    return () => io.disconnect()
  }, [long, watched, rows, layout])

  React.useEffect(() => {
    if (!long) return
    const before = () => flushSync(() => setPrinting(true))
    const after = () => setPrinting(false)
    window.addEventListener("beforeprint", before)
    window.addEventListener("afterprint", after)
    return () => {
      window.removeEventListener("beforeprint", before)
      window.removeEventListener("afterprint", after)
    }
  }, [long])

  useFindInPage(
    () => long && flushSync(() => setFinding(true)),
    () => setFinding(false)
  )

  /* Once a branch has dropped in, rows that scrolling brings back must not drop in again. */
  React.useEffect(() => {
    if (!long || opened === undefined) return
    const timer = setTimeout(() => setOpened(undefined), 600)
    return () => clearTimeout(timer)
  }, [long, opened])

  function focus(id: string) {
    /* At once, because the row may be in a chunk that is not drawn yet. */
    flushSync(() => setFocused(id))
    root.current?.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"]`)?.focus()
  }

  function toggle(id: string) {
    const opening = !open.has(id)
    if (opening) setOpened(id)
    const next = opening ? [...list, id] : list.filter((other) => other !== id)
    if (expanded === undefined) setInnerOpen(next)
    onExpandedChange?.(next)
  }

  /* What Enter and a click do. */
  function press({ node }: Row) {
    if (node.children?.length) return toggle(node.id)
    if (selected === undefined) setInner(node.id)
    onSelectedChange?.(node.id)
  }

  function rowOf(event: React.SyntheticEvent) {
    const id = (event.target as Element).closest<HTMLElement>('[role="treeitem"]')?.dataset.id
    return rows.findIndex((row) => row.node.id === id)
  }

  function handleKey(event: React.KeyboardEvent<HTMLUListElement>) {
    onKeyDown?.(event)
    /* With a modifier it is a shortcut of the browser: Alt and Left goes back a page. */
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
    const at = rowOf(event)
    const row = rows[at]
    if (!row) return
    const { node } = row
    const branch = Boolean(node.children?.length)
    const isOpen = open.has(node.id)
    const go = (to?: Row) => to && focus(to.node.id)
    const rtl = getComputedStyle(event.currentTarget).direction === "rtl"

    if (event.key === "ArrowDown") go(rows[at + 1])
    else if (event.key === "ArrowUp") go(rows[at - 1])
    else if (event.key === "Home") go(rows[0])
    else if (event.key === "End") go(rows[rows.length - 1])
    else if (event.key === (rtl ? "ArrowLeft" : "ArrowRight")) {
      if (branch && !isOpen) toggle(node.id)
      else if (branch) go(rows[at + 1])
    } else if (event.key === (rtl ? "ArrowRight" : "ArrowLeft")) {
      if (branch && isOpen) toggle(node.id)
      else if (row.parent) focus(row.parent)
    } else if (event.key === "Enter" || event.key === " ") press(row)
    else if (event.key.length === 1) {
      const letter = event.key.toLowerCase()
      go([...rows.slice(at + 1), ...rows.slice(0, at)].find((other) => other.node.label.toLowerCase().startsWith(letter)))
    } else return
    event.preventDefault()
  }

  let dropped = 0

  return (
    <ul
      {...props}
      ref={root}
      role="tree"
      data-slot="tree-view"
      onKeyDown={handleKey}
      onFocus={(event) => {
        onFocus?.(event)
        const row = rows[rowOf(event)]
        if (row) setFocused(row.node.id)
      }}
      onClick={(event) => {
        onClick?.(event)
        const row = rows[rowOf(event)]
        if (event.defaultPrevented || !row) return
        setFocused(row.node.id)
        press(row)
      }}
      className={cn("flex w-full min-w-0 flex-col gap-px text-[length:var(--fs-ui)]", className)}
    >
      {/* One flat list, so a row that moves to another chunk stays the same element and keeps the focus. */}
      {chunks.flatMap((chunk) => {
        const from = chunk * CHUNK
        const part = rows.slice(from, from + CHUNK)
        if (!drawn(chunk)) return <Gap key={`\n${chunk}`} rows={part.length} height={height} />
        return part.map(({ node, level, place, of, fresh }, at) => (
          <TreeRow
            key={node.id}
            node={node}
            level={level}
            place={place}
            of={of}
            open={open.has(node.id)}
            selected={current === node.id}
            stop={from + at === stopAt}
            delay={fresh ? Math.min(dropped++, 8) * 18 : undefined}
          />
        ))
      })}
    </ul>
  )
}

/* As high as the rows it stands for, also where a tree with a height of its own squeezes them to one line of text. */
function Gap({ rows, height }: { rows: number; height?: number }) {
  const [own, least] = height === undefined ? ["var(--nav)", "1lh"] : [`${height}px`, `${height}px`]
  return (
    <li
      role="presentation"
      data-slot="tree-view-gap"
      data-rows={rows}
      style={{ height: `calc(${rows} * (${own} + 1px) - 1px)`, minHeight: `calc(${rows} * (${least} + 1px) - 1px)` }}
    />
  )
}

/* Kept as it is while its own props stay the same, so an arrow key draws two rows and not a thousand. */
const TreeRow = React.memo(function TreeRow({
  node,
  level,
  place,
  of,
  open,
  selected,
  stop,
  delay,
}: {
  node: TreeNode
  level: number
  place: number
  of: number
  open: boolean
  selected: boolean
  stop: boolean
  /** Set on a row that drops in with the branch just opened. */
  delay?: number
}) {
  const branch = Boolean(node.children?.length)
  const fresh = delay !== undefined

  return (
    <li
      role="treeitem"
      data-id={node.id}
      data-slot="tree-view-item"
      aria-level={level}
      aria-posinset={place}
      aria-setsize={of}
      aria-expanded={branch ? open : undefined}
      aria-selected={selected}
      tabIndex={stop ? 0 : -1}
      style={{
        paddingInlineStart: (level - 1) * 16 + 6,
        animationDelay: fresh ? `${delay}ms` : undefined,
      }}
      className={cn(
        fresh &&
          "animate-in fade-in-0 slide-in-from-top-1 fill-mode-[both] duration-(--motion-base) ease-plain motion-reduce:[--tw-enter-translate-y:0]!",
        "group/item flex h-(--nav) cursor-default items-center gap-1.5 rounded-lg pe-2 text-ink/75 select-none hover:bg-hover hover:text-ink focus-ring focus-visible:relative focus-visible:z-10 aria-selected:bg-fill aria-selected:font-medium aria-selected:text-ink [&_svg]:shrink-0"
      )}
    >
      <ChevronRightIcon
        aria-hidden
        play="none"
        className={cn(
          "size-3.5 text-ink-3 transition-transform duration-(--motion-base) ease-plain group-aria-expanded/item:rotate-90 motion-reduce:transition-none rtl:rotate-180 rtl:group-aria-expanded/item:rotate-90",
          !branch && "invisible"
        )}
      />
      {node.icon && <span aria-hidden className="grid place-items-center text-ink-2 [&_svg]:size-4">{node.icon}</span>}
      <span className="truncate">{node.label}</span>
    </li>
  )
})

export { TreeView, type TreeNode }
