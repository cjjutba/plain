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
  go: (to: number) => void
  measure: () => void
}

const CarouselContext = React.createContext<CarouselState | null>(null)

function useCarousel() {
  const state = React.useContext(CarouselContext)
  if (!state) throw new Error("Carousel parts must be inside <Carousel>.")
  return state
}

/*
 * Slides in a row that scroll sideways and snap. The browser does the
 * scrolling, so swipe, trackpad and touch all work, and the arrows and
 * dots only tell it where to go. Left and Right move it from the keyboard.
 */
function Carousel({ className, children, ...props }: React.ComponentProps<"div">) {
  const viewport = React.useRef<HTMLDivElement>(null)
  const [index, setIndex] = React.useState(0)
  const [count, setCount] = React.useState(0)

  const measure = React.useCallback(() => {
    const el = viewport.current
    if (!el) return
    const slides = Array.from(el.children) as HTMLElement[]
    setCount(slides.length)
    /* The slide whose start is nearest the left edge is the current one. */
    let nearest = 0
    slides.forEach((s, i) => {
      if (Math.abs(s.offsetLeft - el.scrollLeft) < Math.abs(slides[nearest].offsetLeft - el.scrollLeft)) nearest = i
    })
    setIndex(nearest)
  }, [])

  const go = React.useCallback((to: number) => {
    const el = viewport.current
    const slide = el?.children[to] as HTMLElement | undefined
    if (el && slide) el.scrollTo({ left: slide.offsetLeft })
  }, [])

  React.useEffect(() => {
    measure()
    const el = viewport.current
    if (!el) return
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    return () => watch.disconnect()
  }, [measure])

  return (
    <CarouselContext.Provider value={{ viewport, index, count, go, measure }}>
      <div
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(index - 1)
          else if (e.key === "ArrowRight") go(index + 1)
          else return
          e.preventDefault()
        }}
        className={cn("relative flex w-full min-w-0 flex-col gap-3", className)}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { viewport, measure } = useCarousel()

  return (
    <div
      ref={viewport}
      data-slot="carousel-content"
      onScroll={measure}
      className={cn(
        "flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth rounded-card [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden",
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

function CarouselPrevious({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { index, go } = useCarousel()

  return (
    <Button
      variant="outline"
      size="icon-sm"
      data-slot="carousel-previous"
      aria-label="Previous slide"
      disabled={index === 0}
      onClick={() => go(index - 1)}
      className={className}
      {...props}
    >
      <ChevronLeftIcon />
    </Button>
  )
}

function CarouselNext({ className, ...props }: React.ComponentProps<typeof Button>) {
  const { index, count, go } = useCarousel()

  return (
    <Button
      variant="outline"
      size="icon-sm"
      data-slot="carousel-next"
      aria-label="Next slide"
      disabled={index >= count - 1}
      onClick={() => go(index + 1)}
      className={className}
      {...props}
    >
      <ChevronRightIcon />
    </Button>
  )
}

function CarouselDots({ className, ...props }: React.ComponentProps<"div">) {
  const { index, count, go } = useCarousel()

  return (
    <div data-slot="carousel-dots" className={cn("flex items-center gap-1.5", className)} {...props}>
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Slide ${i + 1} of ${count}`}
          aria-current={i === index}
          onClick={() => go(i)}
          className="relative h-1.5 w-1.5 rounded-pill bg-[color-mix(in_srgb,var(--ink)_22%,transparent)] transition-[width,background-color] duration-(--motion-base) ease-plain outline-none after:absolute after:-inset-1.5 focus-visible:ring-2 focus-visible:ring-brand aria-[current=true]:w-4 aria-[current=true]:bg-ink motion-reduce:transition-none"
        />
      ))}
    </div>
  )
}

export { Carousel, CarouselContent, CarouselControls, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious }
