"use client"

import * as React from "react"
import { createPortal } from "react-dom"

import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { MoreIcon } from "@/components/icons/more"
import { PlusIcon } from "@/components/icons/plus"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { toast } from "@/components/ui/toast"

type BoardColumn = {
  id: string
  title: string
  /** The most cards it should hold. The count turns amber above it. */
  limit?: number
}
type BoardCard = {
  id: string
  /** The id of the column it is in. */
  column: string
  title: string
  /** What people call it: "PLN-142". */
  code?: string
  who?: string
  /** Already worded for the reader: "Dec 23". */
  due?: string
  tag?: string
}

/* Sample data. Pass your own through the props. */
const COLUMNS: BoardColumn[] = [
  { id: "backlog", title: "Backlog" },
  { id: "next", title: "Next" },
  { id: "progress", title: "In progress", limit: 2 },
  { id: "done", title: "Done" },
]
const CARDS: BoardCard[] = [
  { id: "1", column: "backlog", code: "WEB-31", title: "Search across the docs and the changelog", tag: "Docs", who: "Priya Nair" },
  { id: "2", column: "backlog", code: "WEB-28", title: "Dutch and German versions of the pricing page", tag: "Content" },
  { id: "3", column: "backlog", code: "WEB-24", title: "Customer stories", tag: "Content", who: "Maya Chen" },
  { id: "4", column: "next", code: "WEB-35", title: "Redirect the old blog links", tag: "Launch", who: "Tomas Silva", due: "Jan 22" },
  { id: "5", column: "next", code: "WEB-33", title: "Pictures for the product page, in light and dark", tag: "Design", who: "Maya Chen", due: "Jan 15" },
  { id: "6", column: "progress", code: "WEB-34", title: "Pricing table that fits on a phone", tag: "Design", who: "Jo Rivera", due: "Dec 30" },
  { id: "7", column: "progress", code: "WEB-29", title: "Move the docs to the new layout", tag: "Docs", who: "Priya Nair", due: "Jan 8" },
  { id: "8", column: "progress", code: "WEB-27", title: "Home page loads in under a second", tag: "Launch", who: "Jonas Weber" },
  { id: "9", column: "done", code: "WEB-22", title: "New logo in the header and the footer", tag: "Design", who: "Maya Chen" },
  { id: "10", column: "done", code: "WEB-19", title: "Pick the launch date", tag: "Launch", who: "Jo Rivera" },
]

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

/** Puts a card in a column, before another card or at the end. Use it to update your own list in onMove. */
function moveCard(cards: BoardCard[], id: string, column: string, before: string | null) {
  const card = cards.find((c) => c.id === id)
  if (!card || before === id) return cards
  const rest = cards.filter((c) => c.id !== id)
  const at = before === null ? -1 : rest.findIndex((c) => c.id === before)
  const next = { ...card, column }
  return at < 0 ? [...rest, next] : [...rest.slice(0, at), next, ...rest.slice(at)]
}

/* A mouse drags after 5px. A finger holds for a moment first, so a swipe still scrolls. */
const HOLD = 250
const FAR = 5

type Drag = { card: BoardCard; column: string; before: string | null; width: number; height: number; left: number; top: number }

/*
 * Cards in columns. Drag one with a mouse or hold it with a finger. From the
 * keyboard, Alt and an arrow key moves the card that has the focus, and the
 * menu on each card does the same. The order of the list is the order of the
 * cards.
 */
function Board({
  columns = COLUMNS,
  defaultCards = CARDS,
  cards: controlled,
  openId,
  onOpen,
  onMove,
  onAdd,
  className,
}: {
  columns?: BoardColumn[]
  /** Every card in one list, top to bottom. */
  defaultCards?: BoardCard[]
  /** The cards, when you keep them yourself. Update them in onMove and onAdd. */
  cards?: BoardCard[]
  /** The card that is open somewhere else, to mark it. */
  openId?: string | null
  onOpen?: (id: string) => void
  /** Save a move. `before` is the card it now sits above, or null at the end. If it throws, the card goes back. */
  onMove?: (id: string, column: string, before: string | null) => Promise<void> | void
  /** Called with the title of a new card. With `cards`, leave it out to hide the button. */
  onAdd?: (column: string, title: string) => void
  className?: string
}) {
  const [own, setOwn] = React.useState(defaultCards)
  const [drag, setDrag] = React.useState<Drag | null>(null)
  const [adding, setAdding] = React.useState<string | null>(null)
  const [said, setSaid] = React.useState("")
  const root = React.useRef<HTMLDivElement>(null)
  const ghost = React.useRef<HTMLDivElement>(null)
  const id = React.useId()

  const cards = controlled ?? own
  /* While you drag, the card already sits in its new place, as an empty slot. */
  const shown = drag ? moveCard(cards, drag.card.id, drag.column, drag.before) : cards
  const inColumn = (column: string) => shown.filter((c) => c.column === column)

  useSlide(root, shown.map((c) => `${c.column}/${c.id}`).join())

  /* The open card can end up behind the panel that shows it, also when it moves from there. */
  const openColumn = cards.find((c) => c.id === openId)?.column
  React.useEffect(() => {
    if (openId) root.current?.querySelector(`[data-card="${openId}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [openId, openColumn])

  async function move(card: BoardCard, column: string, before: string | null) {
    const next = moveCard(cards, card.id, column, before)
    if (next === cards || next.every((c, n) => c.id === cards[n].id && c.column === cards[n].column)) return
    const list = next.filter((c) => c.column === column)
    const title = columns.find((c) => c.id === column)?.title
    setSaid(`${card.title}, ${title}, ${list.findIndex((c) => c.id === card.id) + 1} of ${list.length}`)
    setOwn(next)
    try {
      await onMove?.(card.id, column, before)
    } catch {
      const home = cards.filter((c) => c.column === card.column)
      const under = home[home.findIndex((c) => c.id === card.id) + 1]?.id ?? null
      setOwn((all) => moveCard(all, card.id, card.column, under))
      toast.error("The card was not moved", { description: `${card.title} is back where it was.` })
    }
  }

  /** The focus stays with a card when it moves, also into another column. */
  function focus(card: string) {
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-card="${card}"] [data-open]`)?.focus())
  }

  /** One place up or down, or the same place in another column. */
  function step(card: BoardCard, way: "up" | "down" | string) {
    const list = inColumn(card.column)
    const at = list.findIndex((c) => c.id === card.id)
    if (way === "up") {
      if (at > 0) move(card, card.column, list[at - 1].id)
    } else if (way === "down") {
      if (at < list.length - 1) move(card, card.column, list[at + 2]?.id ?? null)
    } else {
      move(card, way, inColumn(way)[at]?.id ?? null)
    }
    focus(card.id)
  }

  function press(event: React.PointerEvent<HTMLElement>, card: BoardCard) {
    if (event.button !== 0 || drag || (event.target as Element).closest("[data-still]")) return
    const rect = event.currentTarget.getBoundingClientRect()
    const { clientX: x0, clientY: y0, pointerId, pointerType } = event
    const touch = pointerType === "touch"
    let now: Drag | null = null
    let at = { x: x0, y: y0 }
    let frame = 0

    const place = () => {
      const x = rect.left + at.x - x0
      const y = rect.top + at.y - y0
      if (ghost.current) ghost.current.style.translate = `${x - rect.left}px ${y - rect.top}px`
      const to = now && root.current && findPlace(root.current, card.id, at.x, y + rect.height / 2)
      if (now && to && (to.column !== now.column || to.before !== now.before)) {
        now = { ...now, ...to }
        setDrag(now)
      }
    }
    /* Runs while the card is held, so the board also scrolls when the pointer rests at an edge. */
    const tick = () => {
      if (root.current) scrollEdges(root.current, at.x, at.y)
      place()
      frame = requestAnimationFrame(tick)
    }
    const start = () => {
      const list = inColumn(card.column)
      const before = list[list.findIndex((c) => c.id === card.id) + 1]?.id ?? null
      now = { card, column: card.column, before, width: rect.width, height: rect.height, left: rect.left, top: rect.top }
      setDrag(now)
      frame = requestAnimationFrame(tick)
    }
    const hold = touch ? setTimeout(start, HOLD) : undefined

    const stop = () => {
      clearTimeout(hold)
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
      window.removeEventListener("pointercancel", onCancel)
      window.removeEventListener("keydown", onKey, true)
      window.removeEventListener("touchmove", onTouch)
      window.removeEventListener("contextmenu", onTouch)
    }
    const land = () => {
      const last = now
      const slot = root.current?.querySelector(`[data-card="${card.id}"]`)?.getBoundingClientRect()
      const clear = () => setDrag((d) => (d?.card.id === last?.card.id ? null : d))
      if (!slot || !ghost.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return clear()
      const fall = ghost.current.animate([{}, { translate: `${slot.left - rect.left}px ${slot.top - rect.top}px`, rotate: "0deg" }], {
        duration: 180,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      })
      fall.onfinish = clear
      fall.oncancel = clear
    }
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return
      at = { x: e.clientX, y: e.clientY }
      if (now || Math.hypot(at.x - x0, at.y - y0) < FAR) return
      if (touch) stop()
      else start()
    }
    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerId !== pointerId) return
      stop()
      if (!now) return
      swallowClick()
      place()
      move(card, now.column, now.before)
      /* Wait for the slot to be where the card ends up. */
      requestAnimationFrame(land)
    }
    const onCancel = () => {
      stop()
      setDrag(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !now) return
      e.preventDefault()
      e.stopPropagation()
      swallowClick(true)
      onCancel()
    }
    /* No scrolling and no long press menu while a finger holds a card. */
    const onTouch = (e: Event) => now && e.preventDefault()

    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)
    window.addEventListener("pointercancel", onCancel)
    window.addEventListener("keydown", onKey, true)
    window.addEventListener("touchmove", onTouch, { passive: false })
    window.addEventListener("contextmenu", onTouch)
  }

  return (
    <div
      ref={root}
      data-dragging={drag ? "" : undefined}
      className={cn(
        "relative flex min-w-0 gap-3 overflow-x-auto text-[length:var(--fs-ui)] text-ink max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-4 data-[dragging]:cursor-grabbing data-[dragging]:snap-none data-[dragging]:select-none",
        className
      )}
    >
      {columns.map((column) => {
        const list = inColumn(column.id)
        const full = column.limit !== undefined && list.length > column.limit
        return (
          <section
            key={column.id}
            data-column={column.id}
            aria-labelledby={`${id}-${column.id}`}
            className="flex max-h-full min-w-[264px] flex-1 snap-start flex-col rounded-card bg-fill/60 max-sm:min-w-[84%] sm:max-w-[380px] dark:bg-canvas"
          >
            <header className="flex h-11 shrink-0 items-center gap-2 pr-1.5 pl-4">
              <h3 id={`${id}-${column.id}`} className="truncate font-medium">
                {column.title}
              </h3>
              <span className={cn("mr-auto font-mono text-[11.5px] tabular-nums", full ? "text-[color-mix(in_srgb,var(--warn),var(--ink)_25%)]" : "text-ink-3")}>
                {column.limit === undefined ? list.length : `${list.length}/${column.limit}`}
                {full && <span className="sr-only"> over the limit</span>}
              </span>
              {(!controlled || onAdd) && (
                <Button variant="ghost" size="icon-sm" aria-label={`Add to ${column.title}`} onClick={() => setAdding(column.id)}>
                  <PlusIcon />
                </Button>
              )}
            </header>

            <ul data-list className="relative flex min-h-24 flex-1 flex-col gap-2 overflow-y-auto px-2 pb-2">
              {adding === column.id && (
                <AddCard
                  column={column.title}
                  onClose={() => setAdding(null)}
                  onAdd={(title) => {
                    const first = list[0]?.id ?? null
                    /* Stands in for the id your server gives it. */
                    const card = { id: crypto.randomUUID(), column: column.id, title }
                    setOwn((all) => moveCard([...all, card], card.id, column.id, first))
                    onAdd?.(column.id, title)
                  }}
                />
              )}
              {list.map((card) => (
                <li
                  key={card.id}
                  data-card={card.id}
                  onPointerDown={(event) => press(event, card)}
                  className={cn(
                    "relative shrink-0 cursor-grab rounded-xl border border-line bg-surface shadow-card transition-colors duration-(--motion-fast) select-none [-webkit-touch-callout:none] in-data-dragging:cursor-grabbing",
                    drag?.card.id === card.id ? "border-dashed border-line-strong bg-transparent shadow-none *:invisible" : "hover:border-line-strong",
                    openId === card.id && "border-line-strong bg-hover"
                  )}
                >
                  <CardFace
                    card={card}
                    title={
                      <button
                        type="button"
                        data-open
                        aria-describedby={`${id}-keys`}
                        aria-current={openId === card.id || undefined}
                        onClick={() => onOpen?.(card.id)}
                        onKeyDown={(event) => {
                          if (!event.altKey) return
                          const side = columns[columns.indexOf(column) + (event.key === "ArrowRight" ? 1 : -1)]
                          const way = event.key === "ArrowUp" ? "up" : event.key === "ArrowDown" ? "down" : /^Arrow(Left|Right)$/.test(event.key) ? side?.id : undefined
                          if (/^Arrow/.test(event.key)) event.preventDefault()
                          if (way) step(card, way)
                        }}
                        className="cursor-[inherit] text-left outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-brand/25"
                      >
                        {card.title}
                      </button>
                    }
                    menu={
                      <CardMenu
                        card={card}
                        columns={columns}
                        first={list[0].id === card.id}
                        last={list.at(-1)?.id === card.id}
                        onStep={(way) => step(card, way)}
                        onClosed={() => focus(card.id)}
                      />
                    }
                  />
                </li>
              ))}
              {list.length === 0 && adding !== column.id && (
                <li className="grid flex-1 place-items-center rounded-xl border border-dashed border-line px-4 py-6 text-center text-[13px] text-ink-3">Nothing here</li>
              )}
            </ul>
          </section>
        )
      })}

      <p id={`${id}-keys`} className="sr-only">
        Press Alt and an arrow key to move the card.
      </p>
      <p role="status" className="sr-only">
        {said}
      </p>

      {/* In the body, because a parent may clip it or move with it. */}
      {drag &&
        createPortal(
          <div
            ref={ghost}
            aria-hidden
            style={{ left: drag.left, top: drag.top, width: drag.width, height: drag.height }}
            className="pointer-events-none fixed z-50 rotate-[1.5deg] rounded-xl border border-line-strong bg-surface text-[length:var(--fs-ui)] text-ink shadow-pop motion-reduce:rotate-0"
          >
            <CardFace card={drag.card} title={drag.card.title} />
          </div>,
          document.body
        )}
    </div>
  )
}

/* What a card shows. Change it here and the one you drag changes too. */
function CardFace({ card, title, menu }: { card: BoardCard; title: React.ReactNode; menu?: React.ReactNode }) {
  return (
    <div className="grid gap-3 p-3.5">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1 leading-snug font-medium break-words">{title}</div>
        {menu}
      </div>
      {(card.code || card.tag || card.due || card.who) && (
        <div className="flex h-6 items-center gap-2 text-[12px] text-ink-3">
          {card.code && <span className="shrink-0 font-mono">{card.code}</span>}
          {card.tag && <Badge className="h-5 px-2 text-[11.5px]">{card.tag}</Badge>}
          <span className="ml-auto truncate font-mono">{card.due}</span>
          {card.who && (
            <Avatar size="sm" role="img" aria-label={card.who} title={card.who}>
              <AvatarFallback>{initials(card.who)}</AvatarFallback>
            </Avatar>
          )}
        </div>
      )}
    </div>
  )
}

function CardMenu({
  card,
  columns,
  first,
  last,
  onStep,
  onClosed,
}: {
  card: BoardCard
  columns: BoardColumn[]
  first: boolean
  last: boolean
  onStep: (way: string) => void
  onClosed: () => void
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button data-still variant="ghost" size="icon-xs" aria-label={`Move ${card.title}`} className="relative z-1 -mt-0.5 -mr-1.5">
          <MoreIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        data-still
        align="end"
        onCloseAutoFocus={(event) => {
          /* The button may be in another column by now. */
          event.preventDefault()
          onClosed()
        }}
      >
        <DropdownMenuLabel>Move to</DropdownMenuLabel>
        {columns
          .filter((c) => c.id !== card.column)
          .map((c) => (
            <DropdownMenuItem key={c.id} onSelect={() => onStep(c.id)}>
              <ArrowRightIcon />
              {c.title}
            </DropdownMenuItem>
          ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled={first} onSelect={() => onStep("up")}>
          <ArrowUpIcon />
          Move up
        </DropdownMenuItem>
        <DropdownMenuItem disabled={last} onSelect={() => onStep("down")}>
          <ArrowDownIcon />
          Move down
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/* Enter adds the card and leaves the box open for the next one. */
function AddCard({ column, onAdd, onClose }: { column: string; onAdd: (title: string) => void; onClose: () => void }) {
  const [title, setTitle] = React.useState("")
  return (
    <li className="shrink-0">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (!title.trim()) return onClose()
          onAdd(title.trim())
          setTitle("")
        }}
      >
        <Input
          autoFocus
          aria-label={`New card in ${column}`}
          placeholder="Title, then Enter"
          autoComplete="off"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          onBlur={() => !title.trim() && onClose()}
          onKeyDown={(event) => {
            if (event.key !== "Escape") return
            event.preventDefault()
            onClose()
          }}
        />
      </form>
    </li>
  )
}

/** The column under the pointer, and the card whose middle is below `y`. */
function findPlace(root: HTMLElement, id: string, x: number, y: number) {
  const columns = [...root.querySelectorAll<HTMLElement>("[data-column]")]
  const away = (el: HTMLElement) => {
    const { left, right } = el.getBoundingClientRect()
    return Math.max(left - x, x - right, 0)
  }
  const column = columns.reduce((best, el) => (away(el) < away(best) ? el : best))
  const list = column.querySelector<HTMLElement>("[data-list]")!
  /* From offsetTop, which stays put while the cards slide. */
  const top = list.getBoundingClientRect().top - list.scrollTop
  const before = [...list.querySelectorAll<HTMLElement>("[data-card]")].find((el) => el.dataset.card !== id && y < top + el.offsetTop + el.offsetHeight / 2)
  return { column: column.dataset.column!, before: before?.dataset.card ?? null }
}

/** Scrolls the board sideways and the column up or down when the pointer is near an edge. */
function scrollEdges(root: HTMLElement, x: number, y: number) {
  const pull = (at: number, from: number, to: number) => (at < from + 48 ? -10 : at > to - 48 ? 10 : 0)
  const box = root.getBoundingClientRect()
  root.scrollLeft += pull(x, box.left, box.right)
  const list = document.elementFromPoint(x, y)?.closest<HTMLElement>("[data-list]")
  if (!list) return
  const { top, bottom } = list.getBoundingClientRect()
  list.scrollTop += pull(y, top, bottom)
}

/** Letting go of a card is not a click on it. */
function swallowClick(untilUp = false) {
  const stop = (event: Event) => {
    event.preventDefault()
    event.stopPropagation()
  }
  const add = () => {
    window.addEventListener("click", stop, { capture: true, once: true })
    setTimeout(() => window.removeEventListener("click", stop, { capture: true }), 0)
  }
  if (untilUp) window.addEventListener("pointerup", add, { once: true })
  else add()
}

/** Cards that make room slide there instead of jumping. */
function useSlide(root: React.RefObject<HTMLElement | null>, order: string) {
  const tops = React.useRef(new Map<string, number>())
  React.useLayoutEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const next = new Map<string, number>()
    for (const el of root.current?.querySelectorAll<HTMLElement>("[data-card]") ?? []) {
      const key = `${el.closest<HTMLElement>("[data-column]")!.dataset.column}/${el.dataset.card}`
      next.set(key, el.offsetTop)
      const by = (tops.current.get(key) ?? el.offsetTop) - el.offsetTop
      /* Added on top of a slide that is still running, so nothing jumps halfway. */
      if (by && !still) el.animate([{ translate: `0 ${by}px` }, { translate: "0 0" }], { duration: 180, easing: "cubic-bezier(0.22, 1, 0.36, 1)", composite: "add" })
    }
    tops.current = next
  }, [root, order])
}

export { Board, moveCard, type BoardCard, type BoardColumn }
