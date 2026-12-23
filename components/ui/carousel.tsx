"use client"

import * as React from "react"

import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type CarouselState = {
  viewport: React.RefObject<HTMLDivElement | null>
  index: number
  count: number
  /** Nothing is left to scroll to on that side. */
  atStart: boolean
  atEnd: boolean
  go: (to: number) => void
  step: (by: number) => void
  measure: () => void
  /** The visitor took over the scrolling. */
  release: () => void
}

const CarouselContext = React.createContext<CarouselState | null>(null)

function useCarousel() {
  const state = React.useContext(CarouselContext)
  if (!state) throw new Error("Carousel parts must be inside <Carousel>.")
  return state
}

/* How far to scroll for this slide to start where the row starts. Negative in a right to left page, as scrollLeft is. */
function offsetOf(slide: HTMLElement, el: HTMLElement) {
  return isRtl(el) ? slide.offsetLeft + slide.offsetWidth - el.clientWidth : slide.offsetLeft
}

function isRtl(el: Element) {
  return getComputedStyle(el).direction === "rtl"
}

/* Parts inside a slide that use the arrow keys themselves. */
const ARROW_USERS =
  "input,textarea,select,video,audio,[contenteditable]:not([contenteditable=false]),[role=slider],[role=spinbutton],[role=textbox],[role=combobox],[role=radio],[role=tab],[role=option],[role^=menuitem],[role=treeitem],[role=gridcell]"

/*
 * Slides in a row that scroll sideways and snap. The browser does the
 * scrolling, so swipe, trackpad and touch all work, and the arrows and
 * dots only tell it where to go. Left and Right move it from the keyboard.
 */
function Carousel({ className, children, onKeyDown, ...props }: React.ComponentProps<"div">) {
  const viewport = React.useRef<HTMLDivElement>(null)
  /* Where a press is taking it. The index only changes halfway through the scroll, so a second quick press counts from here. */
  const target = React.useRef<number | null>(null)
  const [state, setState] = React.useState({ index: 0, count: 0, atStart: true, atEnd: true })

  const measure = React.useCallback(() => {
    const el = viewport.current
    if (!el) return
    const slides = Array.from(el.children) as HTMLElement[]
    /* The slide whose start is nearest the start of the row is the current one. */
    let index = 0
    let nearest = Infinity
    slides.forEach((slide, i) => {
      const away = Math.abs(offsetOf(slide, el) - el.scrollLeft)
      if (away < nearest) [index, nearest] = [i, away]
    })
    if (index === target.current) target.current = null
    /* A pixel to spare, because scrollLeft can be a fraction. */
    const atStart = Math.abs(el.scrollLeft) <= 1
    const atEnd = Math.abs(el.scrollLeft) + el.clientWidth >= el.scrollWidth - 1
    setState((was) =>
      was.index === index && was.count === slides.length && was.atStart === atStart && was.atEnd === atEnd
        ? was
        : { index, count: slides.length, atStart, atEnd }
    )
  }, [])

  const go = React.useCallback((to: number) => {
    const el = viewport.current
    if (!el) return
    const slides = Array.from(el.children) as HTMLElement[]
    const at = Math.max(0, Math.min(to, slides.length - 1))
    if (!slides[at]) return
    /* With several slides in view the last ones never reach the start of the row, so count from the first one that is all the way at the end. */
    const most = el.scrollWidth - el.clientWidth
    const away = (slide: HTMLElement) => Math.min(Math.abs(offsetOf(slide, el)), most)
    const left = away(slides[at])
    /* Nothing scrolls when it is there already, so nothing would clear the target either. */
    target.current = Math.abs(Math.abs(el.scrollLeft) - left) <= 1 ? null : slides.findIndex((slide) => away(slide) === left)
    el.scrollTo({ left: offsetOf(slides[at], el) })
  }, [])

  const step = React.useCallback((by: number) => go((target.current ?? state.index) + by), [go, state.index])
  const release = React.useCallback(() => void (target.current = null), [])

  React.useEffect(() => {
    const el = viewport.current
    if (!el) return
    measure()
    const resized = new ResizeObserver(measure)
    resized.observe(el)
    /* Slides that load later. */
    const added = new MutationObserver(measure)
    added.observe(el, { childList: true })
    /* The last slides may never reach the start of the row, so a press can end short of its target. */
    el.addEventListener("scrollend", release)
    return () => {
      resized.disconnect()
      added.disconnect()
      el.removeEventListener("scrollend", release)
    }
  }, [measure, release])

  return (
    <CarouselContext.Provider value={{ viewport, ...state, go, step, measure, release }}>
      <div
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        onKeyDown={(event) => {
          onKeyDown?.(event)
          /* Alt+Left is the browser's back. */
          if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
          if ((event.target as Element).closest(ARROW_USERS)) return
          event.preventDefault()
          step((event.key === "ArrowRight") === isRtl(event.currentTarget) ? -1 : 1)
        }}
        className={cn("relative flex w-full min-w-0 flex-col gap-3", className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({
  className,
  ref,
  onScroll,
  onPointerDown,
  onWheel,
  ...props
}: React.ComponentProps<"div">) {
  const { viewport, measure, release } = useCarousel()
  React.useImperativeHandle(ref, () => viewport.current!, [viewport])

  return (
    <div
      ref={viewport}
      data-slot="carousel-content"
      onScroll={(event) => {
        onScroll?.(event)
        measure()
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        release()
      }}
      onWheel={(event) => {
        onWheel?.(event)
        release()
      }}
      className={cn(
        "relative flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth rounded-(--card-radius) [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden",
        className
      )}
      {...props}
    />
  )
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={cn("min-w-0 shrink-0 grow-0 basis-full snap-start", className)}
      {...props}
    />
  )
}

/** Holds the arrows and dots in one row under the slides. */
function CarouselControls({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="carousel-controls" className={cn("flex items-center gap-2", className)} {...props} />
}

/*
 * At the ends the arrows only look disabled. A button that becomes disabled
 * while it has focus drops it, and the next Tab starts from the top of the page.
 */
function CarouselPrevious({ className, children, onClick, ...props }: React.ComponentProps<typeof Button>) {
  const { atStart, step } = useCarousel()

  return (
    <Button
      type="button"
      variant="outline"
      size="icon-sm"
      data-slot="carousel-previous"
      aria-label="Previous slide"
      aria-disabled={atStart || undefined}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented && !atStart) step(-1)
      }}
      className={className}
      {...props}
    >
      {children ?? <ChevronLeftIcon className="rtl:-scale-x-100" />}
    </Button>
  )
}

function CarouselNext({ className, children, onClick, ...props }: React.ComponentProps<typeof Button>) {
  const { atEnd, step } = useCarousel()

  return (
    <Button
      type="button"
      variant="outline"
      size="icon-sm"
      data-slot="carousel-next"
      aria-label="Next slide"
      aria-disabled={atEnd || undefined}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented && !atEnd) step(1)
      }}
      className={className}
      {...props}
    >
      {children ?? <ChevronRightIcon className="rtl:-scale-x-100" />}
    </Button>
  )
}

/** One dot per slide. Each is a 24px button around a small mark, so a thumb hits the right one. */
function CarouselDots({
  className,
  dotLabel = (slide, count) => `Slide ${slide} of ${count}`,
  ...props
}: React.ComponentProps<"div"> & {
  /** What a screen reader hears on each dot. The first slide is 1. */
  dotLabel?: (slide: number, count: number) => string
}) {
  const { index, count, go } = useCarousel()

  return (
    <div data-slot="carousel-dots" className={cn("flex flex-wrap items-center", className)} {...props}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={dotLabel(i + 1, count)}
          aria-current={i === index}
          onClick={() => go(i)}
          className="group/dot grid size-6 place-items-center rounded-full focus-ring"
        >
          <span
            aria-hidden
            className="h-1.5 w-1.5 rounded-full bg-[color-mix(in_srgb,var(--ink)_22%,transparent)] transition-[width,background-color] duration-(--motion-base) ease-plain group-hover/dot:bg-ink-3 group-aria-[current=true]/dot:w-4 group-aria-[current=true]/dot:bg-ink motion-reduce:transition-none"
          />
        </button>
      ))}
    </div>
  )
}

export { Carousel, CarouselContent, CarouselControls, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious }
