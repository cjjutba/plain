"use client"

import * as React from "react"

/*
 * Drawing thousands of options takes seconds on an old phone, and people see
 * ten. So Combobox and Autocomplete draw the top of a long list, and more of it
 * as someone nears the end of what is there. Base UI still holds every option:
 * the arrows, the picked one and the search reach all of them.
 */

/** A list with more options than this is long. A shorter one is drawn whole. */
const LONG = 100
/** How many options are added at a time. */
const PART = 50
/** How many are drawn at first. All of them where nothing can tell that the end is near, as in a test. */
const first = () => (typeof IntersectionObserver === "undefined" ? Infinity : PART)

type Rows = {
  /** Draws the list down to this option. */
  reach: (index: number) => void
  /** Back to the top, for a new search. */
  restart: () => void
}

type Root = {
  items?: unknown
  virtualized?: boolean
  grid?: boolean
  inline?: boolean
  onItemHighlighted?: (value: never, details: never) => void
}

type Highlight = { index: number }
type Typed = { reason: string; isCanceled: boolean }

const LongListContext = React.createContext<{ rows: React.RefObject<Rows | null>; drawWhole: () => void } | null>(null)
const RowContext = React.createContext<{ index: number; "aria-setsize": number; "aria-posinset": number } | undefined>(undefined)

/**
 * For the root. `list` goes to LongList, and is null for a list that is drawn whole:
 * a short one, one with groups or a grid, one whose options are not made by a
 * function, and one the app draws in parts itself.
 */
function useLongList({ items, virtualized, grid, inline, onItemHighlighted }: Root) {
  const ref = React.useRef<Rows>(null)
  const [whole, setWhole] = React.useState(false)
  const list = React.useMemo(() => ({ rows: ref, drawWhole: () => setWhole(true) }), [])
  const long =
    !whole && Array.isArray(items) && items.length > LONG && !Array.isArray(items[0]?.items) && virtualized === undefined && !grid && !inline

  /*
   * Options that load later make a list long while it is open. Base UI hears that
   * a moment after it counted them, and forgets the count, so the arrows would stop
   * at what is drawn. A new array then makes it count again.
   */
  const [heard, setHeard] = React.useState(long)
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the second render is the point
  React.useLayoutEffect(() => setHeard(long), [long])
  const counted = React.useMemo(() => (long && heard ? [...(items as unknown[])] : undefined), [long, heard, items])

  return {
    list: long ? list : null,
    /* Virtualized tells Base UI that an option can be in the list and not on the page. */
    props: long && {
      items: counted ?? (items as unknown[]),
      virtualized: true,
      onItemHighlighted(value: unknown, details: Highlight) {
        ref.current?.reach(details.index)
        ;(onItemHighlighted as ((value: unknown, details: Highlight) => void) | undefined)?.(value, details)
      },
    },
    typed(details: Typed) {
      if (details.reason === "input-change" && !details.isCanceled) ref.current?.restart()
    },
  }
}

const LongList = LongListContext.Provider

/** For the list: whether to draw its options in parts. Only options made by a function can be. */
function useIsLong(children: unknown) {
  const list = React.useContext(LongListContext)
  const byFunction = typeof children === "function"
  /* Options of its own that are not in `items` would be out of reach of the arrows. */
  React.useLayoutEffect(() => {
    if (!byFunction) list?.drawWhole()
  }, [byFunction, list])
  return list !== null && byFunction
}

/** For an option: its place in the whole list, which the page can't tell while a part is missing. */
function useLongRow() {
  return React.useContext(RowContext)
}

type Draw = (item: never, index: number) => React.ReactNode

/** The options of a long list, as many as were needed so far. */
function LongRows({ items, children }: { items: readonly unknown[]; children: Draw }) {
  const [drawn, setDrawn] = React.useState(first)
  const end = React.useRef<HTMLDivElement>(null)
  const more = drawn < items.length

  React.useImperativeHandle(
    React.useContext(LongListContext)?.rows,
    () => ({
      reach: (index) => setDrawn((now) => (index < now ? now : (Math.floor(index / PART) + 2) * PART)),
      restart() {
        setDrawn(first)
        /* Base UI leaves the scrolling of a virtualized list to us. The popup scrolls, or a part of it. */
        const popup = end.current?.closest("[data-slot=combobox-content], [data-slot=autocomplete-content]")
        for (let el = popup && end.current; el; el = el === popup ? null : (el.parentElement as HTMLDivElement)) el.scrollTop = 0
      },
    }),
    []
  )

  /* Watched again after each part, because the end can still be in sight then. */
  React.useEffect(() => {
    if (!more) return
    const near = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && setDrawn((now) => Math.max(now, drawn + PART)))
    near.observe(end.current!.firstElementChild!)
    return () => near.disconnect()
  }, [drawn, more])

  return (
    <>
      {Array.from({ length: Math.ceil(Math.min(drawn, items.length) / PART) }, (_, part) => (
        <Part key={part} items={items} from={part * PART}>
          {children}
        </Part>
      ))}
      {/* Reaches up over the last options, so the next ones are there before the end is. */}
      <div ref={end} aria-hidden="true" className="relative">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-200" />
      </div>
    </>
  )
}

/* Its own component, so adding a part does not draw the ones above it again. */
const Part = React.memo(function Part({ items, from, children }: { items: readonly unknown[]; from: number; children: Draw }) {
  return items.slice(from, from + PART).map((item, i) => {
    const index = from + i
    const row = children(item as never, index)
    return (
      <RowContext.Provider
        key={(React.isValidElement(row) ? row.key : null) ?? index}
        value={{ index, "aria-setsize": items.length, "aria-posinset": index + 1 }}
      >
        {row}
      </RowContext.Provider>
    )
  })
})

export { LongList, LongRows, useIsLong, useLongList, useLongRow }
