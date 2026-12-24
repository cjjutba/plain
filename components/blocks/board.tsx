"use client"

import * as React from "react"
import { createPortal } from "react-dom"

import { ArrowDownIcon } from "@/components/icons/arrow-down"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { MoreIcon } from "@/components/icons/more"
import { PlusIcon } from "@/components/icons/plus"
import { attempt, initials, newId } from "@/lib/block-utils"
import { useDrag } from "@/lib/use-drag"
import { addItem, useSavedList, type Answer, type Created } from "@/lib/use-saved-list"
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
  dueLabel?: string
  tag?: string
  /** For a card whose id changes once your server has saved it. The same key keeps the focus on it. */
  key?: string
}

/** Puts a card in a column, before another card or at the end. Use it to update your own list in onMove. */
function moveCard<T extends Pick<BoardCard, "id" | "column">>(cards: T[], id: string, column: string, before: string | null): T[] {
  const card = cards.find((c) => c.id === id)
  if (!card || before === id) return cards
  const below = cardBelow(cards, id, column, before)
  const rest = cards.filter((c) => c.id !== id)
  const at = below === null ? -1 : rest.findIndex((c) => c.id === below)
  const next = { ...card, column }
  return at < 0 ? [...rest, next] : [...rest.slice(0, at), next, ...rest.slice(at)]
}

/** The card under this one in its column, or null for the last. */
function under(cards: Pick<BoardCard, "id" | "column">[], id: string) {
  const column = cards.find((c) => c.id === id)?.column
  const list = cards.filter((c) => c.column === column)
  return list[list.findIndex((c) => c.id === id) + 1]?.id ?? null
}

/** The card a move goes above. The one it was put above can be gone by then, or in another column, and then it is the next one down. */
function cardBelow(cards: Pick<BoardCard, "id" | "column">[], id: string, column: string, before: string | null) {
  if (before === null || cards.some((c) => c.id === before && c.column === column)) return before
  return cards.some((c) => c.id === id && c.column === column) ? under(cards, id) : null
}

/**
 * The card a move goes above, on the list as it is when the move is shown or
 * saved: the first one that was under it and is still in the column. An older
 * move can have failed by then, and new data can have taken a card away.
 */
function placeOf(cards: Pick<BoardCard, "id" | "column">[], id: string, column: string, before: string | null) {
  const list = moveCard(cards, id, column, before).filter((c) => c.column === column)
  const below = list.slice(list.findIndex((c) => c.id === id) + 1).map((c) => c.id)
  return (now: Pick<BoardCard, "id" | "column">[], idNow: (id: string) => string) =>
    below.map(idNow).find((other) => now.some((c) => c.id === other && c.column === column)) ?? null
}

type Drag = { card: BoardCard; column: string; before: string | null; width: number; height: number; left: number; top: number }

/*
 * Cards in columns. Drag one with a mouse or hold it with a finger. From the
 * keyboard, Alt and an arrow key moves the card that has the focus, and the
 * menu on each card does the same. The order of the list is the order of the
 * cards.
 */
function Board({
  columns = [],
  defaultCards,
  cards: controlled,
  openId,
  onOpen,
  onMove,
  onAdd,
  onChange,
  className,
}: {
  columns?: BoardColumn[]
  /** Every card in one list, top to bottom. The board keeps the changes itself. New data in it shows. */
  defaultCards?: BoardCard[]
  /** The cards, when you keep them yourself. Update them in onMove and onAdd, or in onChange. */
  cards?: BoardCard[]
  /** The card that is open somewhere else, to mark it. */
  openId?: string | null
  onOpen?: (id: string) => void
  /** Save a move. `before` is the card it now sits above, or null at the end. If it throws or answers `{ error }`, the card goes back. */
  onMove?: (id: string, column: string, before: string | null) => Answer
  /** Save a new card. Answer the saved card, and its id takes the place of the temporary one. */
  onAdd?: (column: string, title: string) => Created<BoardCard>
  /** Called with every card once a move or a new card is saved. On its own it is enough to move and add cards. */
  onChange?: (cards: BoardCard[]) => void
  className?: string
}) {
  const { items: cards, change, current, currentId, idNow, keyOf } = useSavedList<BoardCard>({ items: controlled, defaultItems: defaultCards, onChange })
  const [drag, setDrag] = React.useState<Drag | null>(null)
  const [adding, setAdding] = React.useState<string | null>(null)
  const [said, setSaid] = React.useState("")
  const root = React.useRef<HTMLDivElement>(null)
  const ghost = React.useRef<HTMLDivElement>(null)
  const startDrag = useDrag()
  const id = React.useId()
  /* A move can wait for older ones, and then your newest onMove gets it. */
  const latest = React.useRef(onMove)
  React.useLayoutEffect(() => {
    latest.current = onMove
  })

  const movable = !!(onMove || onChange)
  const held = drag && idNow(drag.card.id)
  /* While you drag, the card already sits in its new place, as an empty slot. */
  const shown = drag && held ? moveCard(cards, held, drag.column, drag.before && idNow(drag.before)) : cards
  const inColumn = (column: string) => shown.filter((c) => c.column === column)

  useSlide(root, shown.map((c) => `${c.column}/${c.id}`).join())

  /* The open card can end up behind the panel that shows it, also when it moves from there. */
  const openColumn = cards.find((c) => c.id === openId)?.column
  React.useEffect(() => {
    if (openId) root.current?.querySelector(`[data-card="${CSS.escape(openId)}"]`)?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [openId, openColumn])

  async function move(card: BoardCard, column: string, before: string | null) {
    const all = current()
    const from = all.find((c) => c.id === currentId(card.id))
    const next = moveCard(all, currentId(card.id), column, before)
    if (!from || next === all || next.every((c, n) => c.id === all[n].id && c.column === all[n].column)) return
    const list = next.filter((c) => c.column === column)
    const title = columns.find((c) => c.id === column)?.title
    setSaid(`${card.title}, ${title}, ${list.findIndex((c) => c.id === from.id) + 1} of ${list.length}`)
    const place = placeOf(all, from.id, column, before)
    const failed = await change({
      ids: [from.id],
      after: before ? [before] : [],
      /* A move counts from the cards around it, so your server gets the moves of a column in the order they were made. */
      queues: [from.column, column],
      apply: (list, now) => moveCard(list, now(from.id), column, place(list, now)),
      save: onMove && ((now, made) => latest.current?.(now(from.id), column, place(made(), now))),
    })
    /* A newer move of the same card says where it is now. */
    if (failed && !failed.replaced) toast.error(`${card.title} was not moved`, { description: failed.error })
  }

  /** Answers whether it worked. With `cards` and no onChange you add the card yourself, and it shows when it is in there. */
  async function add(column: string, title: string) {
    let error: string | undefined
    if (controlled && onAdd && !onChange) {
      const added = await attempt(() => onAdd(column, title), "Try again.")
      if (!added.ok) error = added.message
    } else {
      const card = { id: newId(), column, title }
      error = (await change({ ids: [card.id], creates: true, apply: addItem<BoardCard>(card), save: onAdd && (() => onAdd(column, title)) }))?.error
    }
    if (error) toast.error(`${title} was not added`, { description: error })
    return !error
  }

  /** The focus stays with a card when it moves, also into another column. */
  function focus(card: string) {
    requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(`[data-card="${CSS.escape(card)}"] [data-open]`)?.focus())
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
    if (!movable || drag || (event.target as Element).closest("[data-still]")) return
    const rect = event.currentTarget.getBoundingClientRect()
    const { clientX: x0, clientY: y0 } = event
    let now: Drag | null = null

    const land = () => {
      const slot = root.current?.querySelector(`[data-card="${CSS.escape(card.id)}"]`)?.getBoundingClientRect()
      const clear = () => setDrag((d) => (d?.card.id === card.id ? null : d))
      if (!slot || !ghost.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return clear()
      const fall = ghost.current.animate([{}, { translate: `${slot.left - rect.left}px ${slot.top - rect.top}px`, rotate: "0deg" }], {
        duration: 180,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        fill: "forwards",
      })
      fall.onfinish = clear
      fall.oncancel = clear
    }

    startDrag(event, {
      onStart: () => {
        now = { card, column: card.column, before: under(cards, card.id), width: rect.width, height: rect.height, left: rect.left, top: rect.top }
        setDrag(now)
      },
      /* Also runs while the pointer rests, so the board scrolls when it is held at an edge. */
      onMove: (x, y) => {
        if (!now || !root.current) return
        scrollEdges(root.current, x, y)
        if (ghost.current) ghost.current.style.translate = `${x - x0}px ${y - y0}px`
        const to = findPlace(root.current, card.id, x, rect.top + y - y0 + rect.height / 2)
        if (to.column === now.column && to.before === now.before) return
        now = { ...now, ...to }
        setDrag(now)
      },
      onEnd: (kept) => {
        if (!kept || !now) return setDrag(null)
        move(card, now.column, now.before)
        /* Wait for the slot to be where the card ends up. */
        requestAnimationFrame(land)
      },
    })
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
      {columns.length === 0 && <p className="m-auto px-4 py-6 text-[13px] text-ink-2">No columns yet</p>}
      {columns.map((column) => {
        const list = inColumn(column.id)
        const full = column.limit !== undefined && list.length > column.limit
        return (
          <section
            key={column.id}
            data-column={column.id}
            aria-labelledby={`${id}-${column.id}`}
            className="flex max-h-full min-w-[264px] flex-1 snap-start flex-col rounded-(--card-radius) bg-fill/60 max-sm:min-w-[84%] sm:max-w-[380px] dark:bg-canvas"
          >
            <header className="flex h-11 shrink-0 items-center gap-2 pe-1.5 ps-4">
              <h2 id={`${id}-${column.id}`} className="truncate font-medium">
                {column.title}
              </h2>
              <span className={cn("me-auto font-mono text-[11.5px] tabular-nums", full ? "text-warn-ink" : "text-ink-2")}>
                {column.limit === undefined ? list.length : `${list.length}/${column.limit}`}
                {full && <span className="sr-only"> over the limit</span>}
              </span>
              {(onAdd || onChange) && (
                <Button variant="ghost" size="icon-sm" aria-label={`Add to ${column.title}`} onClick={() => setAdding(column.id)}>
                  <PlusIcon />
                </Button>
              )}
            </header>

            <ul data-list className="relative -mt-1 flex min-h-24 flex-1 flex-col gap-2 overflow-y-auto px-2 pt-1 pb-2">
              {adding === column.id && (
                <AddCard
                  column={column.title}
                  onClose={() => setAdding(null)}
                  onAdd={(title) => add(column.id, title)}
                />
              )}
              {list.map((card) => (
                <li
                  key={card.key ?? keyOf(card.id)}
                  data-card={card.id}
                  onPointerDown={(event) => press(event, card)}
                  className={cn(
                    "relative shrink-0 rounded-xl border border-line bg-surface shadow-(--elev-card) transition-colors duration-(--motion-fast) select-none [-webkit-touch-callout:none]",
                    movable && "cursor-grab in-data-dragging:cursor-grabbing",
                    held === card.id ? "border-dashed border-line-strong bg-transparent shadow-none *:invisible" : "hover:border-line-strong",
                    openId === card.id && "border-line-strong bg-hover"
                  )}
                >
                  <CardFace
                    card={card}
                    title={
                      <button
                        type="button"
                        data-open
                        aria-describedby={movable ? `${id}-keys` : undefined}
                        aria-current={openId === card.id || undefined}
                        onClick={() => onOpen?.(card.id)}
                        onKeyDown={(event) => {
                          if (!movable || !event.altKey) return
                          const side = columns[columns.indexOf(column) + (event.key === "ArrowRight" ? 1 : -1)]
                          const way = event.key === "ArrowUp" ? "up" : event.key === "ArrowDown" ? "down" : /^Arrow(Left|Right)$/.test(event.key) ? side?.id : undefined
                          if (/^Arrow/.test(event.key)) event.preventDefault()
                          if (way) step(card, way)
                        }}
                        className="cursor-[inherit] text-start outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:focus-outline"
                      >
                        {card.title}
                      </button>
                    }
                    menu={
                      movable && (
                        <CardMenu
                          card={card}
                          columns={columns}
                          first={list[0].id === card.id}
                          last={list.at(-1)?.id === card.id}
                          onStep={(way) => step(card, way)}
                          onClosed={() => focus(card.id)}
                        />
                      )
                    }
                  />
                </li>
              ))}
              {list.length === 0 && adding !== column.id && (
                <li className="grid flex-1 place-items-center rounded-xl border border-dashed border-line px-4 py-6 text-center text-[13px] text-ink-2">Nothing here</li>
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
            className="pointer-events-none fixed z-50 rotate-[1.5deg] rounded-xl border border-line-strong bg-surface text-[length:var(--fs-ui)] text-ink shadow-(--elev-pop) motion-reduce:rotate-0"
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
      {(card.code || card.tag || card.dueLabel || card.who) && (
        <div className="flex h-6 items-center gap-2 text-[12px] text-ink-2">
          {card.code && <span className="shrink-0 font-mono">{card.code}</span>}
          {card.tag && <Badge className="h-5 px-2 text-[11.5px]">{card.tag}</Badge>}
          <span className="ms-auto truncate font-mono">{card.dueLabel}</span>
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
        <Button data-still variant="ghost" size="icon-xs" aria-label={`Move ${card.title}`} className="relative z-1 -mt-0.5 -me-1.5">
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

/* Enter adds the card and leaves the box open for the next one. If it was not saved, its title comes back. */
function AddCard({ column, onAdd, onClose }: { column: string; onAdd: (title: string) => Promise<boolean>; onClose: () => void }) {
  const [title, setTitle] = React.useState("")
  return (
    <li className="shrink-0">
      <form
        onSubmit={async (event) => {
          event.preventDefault()
          const sent = title.trim()
          if (!sent) return onClose()
          setTitle("")
          if (!(await onAdd(sent))) setTitle((now) => now || sent)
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

/** Scrolls the board sideways, and the column up or down, when the pointer is near an edge. A board with no height of its own scrolls with the page. */
function scrollEdges(root: HTMLElement, x: number, y: number) {
  const pull = (at: number, from: number, to: number) => (at < from + 48 ? -10 : at > to - 48 ? 10 : 0)
  const box = root.getBoundingClientRect()
  root.scrollLeft += pull(x, box.left, box.right)
  const page = document.scrollingElement
  for (let el: Element | null = document.elementFromPoint(x, y)?.closest("[data-list]") ?? root; el; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight || (el !== page && !/auto|scroll/.test(getComputedStyle(el).overflowY))) continue
    const { top, bottom } = el === page ? { top: 0, bottom: window.innerHeight } : el.getBoundingClientRect()
    el.scrollTop += pull(y, Math.max(top, 0), Math.min(bottom, window.innerHeight))
    return
  }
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

export { Board, moveCard, placeOf, type BoardCard, type BoardColumn }
