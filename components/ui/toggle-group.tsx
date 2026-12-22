"use client"

import * as React from "react"
import { ToggleGroup as ToggleGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

type Box = { x: number; w: number; h: number; y: number }

/*
 * With type="single" one raised segment slides to the picked item, the same
 * way the segmented Tabs indicator does, measured from offsetLeft so a
 * parent's transform never skews it. type="multiple" has no single place to
 * slide to, so each item fades its own raised look in and out.
 */
function useSegment(root: React.RefObject<HTMLDivElement | null>, single: boolean) {
  const [box, setBox] = React.useState<Box | null>(null)
  const [animate, setAnimate] = React.useState(false)

  React.useLayoutEffect(() => {
    const el = root.current
    if (!el || !single) return
    let last: Box | null = null
    let frame = 0
    const measure = () => {
      const on = el.querySelector<HTMLElement>('[data-slot="toggle-group-item"][data-state="on"]')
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
  }, [root, single])

  return [single ? box : null, animate] as const
}

/*
 * One grey track with raised segments. type="single" picks one value,
 * type="multiple" turns each segment on and off on its own.
 */
function ToggleGroup({
  className,
  children,
  ref,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root>) {
  const root = React.useRef<HTMLDivElement>(null)
  const [box, animate] = useSegment(root, props.type === "single")

  return (
    <ToggleGroupPrimitive.Root
      ref={(node) => {
        root.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      }}
      data-slot="toggle-group"
      data-measured={box ? "" : undefined}
      className={cn("group/toggle-group relative isolate inline-flex w-fit items-center gap-0.5 rounded-[12px] bg-fill p-[3px]", className)}
      {...props}
    >
      {box && (
        <span
          aria-hidden
          data-slot="toggle-group-indicator"
          className={cn(
            "pointer-events-none absolute top-0 left-0 -z-1 rounded-[9px] bg-nav-on shadow-nav",
            animate && "transition-[translate,width,height] duration-(--motion-base) ease-plain motion-reduce:transition-none"
          )}
          style={{ translate: `${box.x}px ${box.y}px`, width: box.w, height: box.h }}
        />
      )}
      {children}
    </ToggleGroupPrimitive.Root>
  )
}

function ToggleGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item>) {
  return (
    <ToggleGroupPrimitive.Item
      data-slot="toggle-group-item"
      className={cn(
        "inline-flex h-[calc(var(--control)-6px)] min-w-[calc(var(--control)-6px)] items-center justify-center gap-1.5 rounded-[9px] px-2.5 text-[length:var(--fs-ui)] font-medium whitespace-nowrap text-ink-2 transition-[background-color,color,box-shadow] duration-(--motion-base) ease-plain outline-none hover:text-ink focus-visible:ring-3 focus-visible:ring-brand/25 disabled:pointer-events-none disabled:opacity-45 data-[state=on]:bg-nav-on data-[state=on]:text-ink data-[state=on]:shadow-nav group-data-[measured]/toggle-group:data-[state=on]:bg-transparent! group-data-[measured]/toggle-group:data-[state=on]:shadow-none! [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

export { ToggleGroup, ToggleGroupItem }
