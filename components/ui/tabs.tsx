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
      const on = el.querySelector<HTMLElement>('[role="tab"][data-state="active"]')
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
    resize.observe(el)
    const change = new MutationObserver(measure)
    change.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-state"] })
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
  const [box, animate] = useIndicator(list)
  const line = variant === "line"

  return (
    <TabsPrimitive.List
      ref={(node) => {
        list.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      }}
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
            "group-data-[variant=pill]/tabs-list:rounded-pill group-data-[variant=pill]/tabs-list:bg-ink",
            "group-data-[variant=segmented]/tabs-list:rounded-[9px] group-data-[variant=segmented]/tabs-list:bg-nav-on group-data-[variant=segmented]/tabs-list:shadow-nav",
            "group-data-[variant=line]/tabs-list:bg-ink"
          )}
          style={{
            translate: `${box.x}px ${line ? box.y + box.h - 2 : box.y}px`,
            width: box.w,
            height: line ? 2 : box.h,
          }}
        />
      )}
      {children}
    </TabsPrimitive.List>
  )
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex items-center justify-center gap-1.5 text-[length:var(--fs-ui)] font-medium whitespace-nowrap text-ink-2 transition-[background-color,color,box-shadow,border-color] duration-(--motion-base) ease-plain outline-none hover:text-ink focus-visible:ring-3 focus-visible:ring-brand/25 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        /* pill */
        "group-data-[variant=pill]/tabs-list:h-control group-data-[variant=pill]/tabs-list:rounded-pill group-data-[variant=pill]/tabs-list:px-3.5 group-data-[variant=pill]/tabs-list:before:absolute group-data-[variant=pill]/tabs-list:before:inset-0 group-data-[variant=pill]/tabs-list:before:-z-2 group-data-[variant=pill]/tabs-list:before:rounded-pill group-data-[variant=pill]/tabs-list:before:bg-fill group-data-[variant=pill]/tabs-list:data-[state=active]:bg-ink group-data-[variant=pill]/tabs-list:data-[state=active]:text-page",
        /* segmented */
        "group-data-[variant=segmented]/tabs-list:h-[calc(var(--control)-6px)] group-data-[variant=segmented]/tabs-list:rounded-[9px] group-data-[variant=segmented]/tabs-list:px-3 group-data-[variant=segmented]/tabs-list:data-[state=active]:bg-nav-on group-data-[variant=segmented]/tabs-list:data-[state=active]:text-ink group-data-[variant=segmented]/tabs-list:data-[state=active]:shadow-nav",
        /* line */
        "group-data-[variant=line]/tabs-list:-mb-px group-data-[variant=line]/tabs-list:h-control group-data-[variant=line]/tabs-list:rounded-none group-data-[variant=line]/tabs-list:border-b-2 group-data-[variant=line]/tabs-list:border-transparent group-data-[variant=line]/tabs-list:data-[state=active]:border-ink group-data-[variant=line]/tabs-list:data-[state=active]:text-ink",
        /* once the list has placed its indicator, the indicator is the active look */
        "group-data-[measured]/tabs-list:data-[state=active]:bg-transparent! group-data-[measured]/tabs-list:data-[state=active]:shadow-none! group-data-[measured]/tabs-list:data-[state=active]:border-transparent!",
        className
      )}
      {...props}
    />
  )
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants }
