"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      orientation={orientation}
      className={cn("group/tabs flex gap-4 data-[orientation=horizontal]:flex-col", className)}
      {...props}
    />
  )
}

/*
 * One indicator slides to the active trigger in every look.
 *
 * pill: separate pills, the active one in ink. The default, for view
 *       switchers above lists.
 * segmented: one grey track, the active segment raised. For small settings
 *       like Light / Dark.
 * line: text with an underline on the active tab. For page sections.
 */
const tabsListVariants = cva(
  "group/tabs-list relative isolate inline-flex w-fit items-center group-data-[orientation=vertical]/tabs:flex-col group-data-[orientation=vertical]/tabs:items-stretch",
  {
    variants: {
      variant: {
        pill: "gap-1.5",
        segmented: "gap-0.5 rounded-[12px] bg-fill p-[3px]",
        line: "gap-5 border-b border-line group-data-[orientation=vertical]/tabs:border-b-0",
      },
    },
    defaultVariants: {
      variant: "pill",
    },
  }
)

type Box = { x: number; y: number; w: number; h: number }

/*
 * Measures the active trigger so one indicator can slide between them. It
 * reads offsetLeft and offsetTop, which ignore scroll and any transform on
 * a parent (a dialog that is still zooming in, for one). After a jump from
 * nothing, such as the first paint or a list that was hidden, the indicator
 * is placed without a transition and starts sliding from the next change.
 *
 * The active tab is read from aria-selected, never data-state: a Tooltip
 * around a trigger takes data-state for itself.
 */
function useIndicator(list: React.RefObject<HTMLDivElement | null>) {
  const [box, setBox] = React.useState<Box | null>(null)
  const [animate, setAnimate] = React.useState(false)

  React.useLayoutEffect(() => {
    const el = list.current
    if (!el) return
    let last: Box | null = null
    let frame = 0

    const measure = () => {
      const on = el.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
      const next = on && on.offsetWidth > 0
        ? { x: on.offsetLeft, y: on.offsetTop, w: on.offsetWidth, h: on.offsetHeight }
        : null
      if (!next) {
        last = null
        setAnimate(false)
        return setBox(null)
      }
      if (!last) {
        setAnimate(false)
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)))
      }
      if (last && last.x === next.x && last.y === next.y && last.w === next.w && last.h === next.h) return
      last = next
      setBox(next)
    }

    measure()
    const resize = new ResizeObserver(measure)
    /* The tabs too: a late font or a new count moves them inside a list that keeps its size. */
    const watch = () => [el, ...el.querySelectorAll('[role="tab"]')].forEach((node) => resize.observe(node))
    watch()
    const change = new MutationObserver((records) => {
      if (records.some((record) => record.type === "childList")) watch()
      measure()
    })
    change.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ["aria-selected"] })
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      change.disconnect()
    }
  }, [list])

  return [box, animate] as const
}

function TabsList({
  className,
  variant = "pill",
  children,
  ref,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & VariantProps<typeof tabsListVariants>) {
  const list = React.useRef<HTMLDivElement>(null)
  /* Your ref gets the element too, once. A function on the element that sets both would be new on every render, and call yours again. */
  React.useImperativeHandle(ref, () => list.current!, [])
  const [box, animate] = useIndicator(list)
  const line = variant === "line"

  return (
    <TabsPrimitive.List
      ref={list}
      data-slot="tabs-list"
      data-variant={variant}
      data-measured={box ? "" : undefined}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    >
      {box && (
        <span
          aria-hidden
          data-slot="tabs-indicator"
          className={cn(
            "pointer-events-none absolute top-0 left-0 -z-1",
            animate &&
              "transition-[translate,width,height] duration-(--motion-base) ease-plain motion-reduce:transition-none",
            "group-data-[variant=pill]/tabs-list:rounded-full group-data-[variant=pill]/tabs-list:bg-ink",
            "group-data-[variant=segmented]/tabs-list:rounded-[9px] group-data-[variant=segmented]/tabs-list:bg-raised group-data-[variant=segmented]/tabs-list:shadow-(--elev-raised)",
            "group-data-[variant=line]/tabs-list:bg-brand"
          )}
          style={{
            translate: `${box.x}px ${line ? box.y + box.h - 2 : box.y}px`,
            width: box.w,
            height: line ? 2 : box.h,
          }}
        />
      )}
      <TabsVariantContext.Provider value={variant ?? "pill"}>{children}</TabsVariantContext.Provider>
    </TabsPrimitive.List>
  )
}

/* Picked here and not with group-data-[variant=…], so a height, padding or corner of your own in className wins. */
const triggerSizes = {
  pill: "h-(--control) rounded-full px-3.5",
  segmented: "h-[calc(var(--control)-6px)] rounded-[9px] px-3",
  line: "h-(--control) rounded-none",
}

const TabsVariantContext = React.createContext<keyof typeof triggerSizes>("pill")

/*
 * A press focuses the tab from code, and Safari then draws the keyboard's
 * outline. data-pressed hides it until a key is used or the focus moves on.
 */
function TabsTrigger({
  className,
  onMouseDown,
  onKeyDown,
  onBlur,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const variant = React.useContext(TabsVariantContext)

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex items-center justify-center gap-1.5 text-[length:var(--fs-ui)] font-medium whitespace-nowrap text-ink-2 transition-[background-color,color,box-shadow,border-color] duration-(--motion-base) ease-plain hover:text-ink focus-ring data-pressed:focus-visible:outline-none disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        /* pill */
        "group-data-[variant=pill]/tabs-list:before:absolute group-data-[variant=pill]/tabs-list:before:inset-0 group-data-[variant=pill]/tabs-list:before:-z-2 group-data-[variant=pill]/tabs-list:before:rounded-full group-data-[variant=pill]/tabs-list:before:bg-fill group-data-[variant=pill]/tabs-list:aria-selected:bg-ink group-data-[variant=pill]/tabs-list:aria-selected:text-page",
        /* segmented */
        "group-data-[variant=segmented]/tabs-list:aria-selected:bg-raised group-data-[variant=segmented]/tabs-list:aria-selected:text-ink group-data-[variant=segmented]/tabs-list:aria-selected:shadow-(--elev-raised)",
        /* line */
        "group-data-[variant=line]/tabs-list:-mb-px group-data-[variant=line]/tabs-list:border-b-2 group-data-[variant=line]/tabs-list:border-transparent group-data-[variant=line]/tabs-list:aria-selected:border-brand group-data-[variant=line]/tabs-list:aria-selected:text-ink",
        /* once the list has placed its indicator, the indicator is the active look */
        "group-data-[measured]/tabs-list:aria-selected:bg-transparent! group-data-[measured]/tabs-list:aria-selected:shadow-none! group-data-[measured]/tabs-list:aria-selected:border-transparent!",
        triggerSizes[variant],
        className
      )}
      onMouseDown={(event) => {
        onMouseDown?.(event)
        if (!event.defaultPrevented) event.currentTarget.dataset.pressed = ""
      }}
      onKeyDown={(event) => {
        delete event.currentTarget.dataset.pressed
        onKeyDown?.(event)
      }}
      onBlur={(event) => {
        onBlur?.(event)
        /* Another window took the focus, and this tab gets it back. */
        if (document.activeElement !== event.currentTarget) delete event.currentTarget.dataset.pressed
      }}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 rounded-sm focus-ring", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
