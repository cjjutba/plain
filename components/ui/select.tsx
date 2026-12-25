"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import { Select as SelectPrimitive } from "radix-ui"

import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronUpIcon } from "@/components/icons/chevron-up"
import { cn } from "@/lib/utils"
import { fieldClasses } from "@/components/ui/input"
import { menuItemClasses, menuPanelClasses } from "@/components/ui/dropdown-menu"

/*
 * Radix keeps every option of a closed list mounted, out of sight, and a page with many long lists is slow to
 * show for it. The trigger only needs the picked one. So a closed list starts with that one ("picked"), and has
 * all of them ("all") from the moment someone reaches for it, and then for good. Until a SelectTrigger outside a
 * form asks for less, there is no mode and every option is there.
 */
type ListMode = "picked" | "all"

const ListContext = React.createContext<{
  mode?: ListMode
  value?: string
  setMode: React.Dispatch<React.SetStateAction<ListMode | undefined>>
}>({ setMode: () => {} })

function Select(props: React.ComponentProps<typeof SelectPrimitive.Root>) {
  const { value: valueProp, defaultValue, open, defaultOpen, form } = props
  const [mode, setMode] = React.useState<ListMode>()
  /* Nobody can pick before every option is there, so in "picked" the first value is still the value. */
  const [firstValue] = React.useState(defaultValue)
  const value = valueProp === undefined ? firstValue : valueProp

  if (mode !== "all" && (open || defaultOpen || form !== undefined)) setMode("all")

  const list = React.useMemo(() => ({ mode, value, setMode }), [mode, value])
  return (
    <ListContext value={list}>
      <SelectPrimitive.Root data-slot="select" {...props} />
    </ListContext>
  )
}

/** The option with this value, or null. Undefined when a part we can't see into is there, because it may hold options too. */
function pickedOption(children: React.ReactNode, value: string | undefined) {
  let picked: React.ReactNode = null
  let clear = true
  function look(nodes: React.ReactNode) {
    React.Children.forEach(nodes, (node) => {
      if (!React.isValidElement<{ value?: string; children?: React.ReactNode }>(node)) return
      if (node.type === SelectItem) {
        if (picked === null && node.props.value === value) picked = node
      } else if (node.type === SelectGroup || node.type === React.Fragment) look(node.props.children)
      else if (node.type !== SelectLabel && node.type !== SelectSeparator) clear = false
    })
  }
  look(children)
  if (!clear) return undefined
  /* The key keeps React from turning this option into another one, which would keep the words it is found by. */
  return picked && <React.Fragment key={`picked:${value}`}>{picked}</React.Fragment>
}

function SelectGroup(props: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />
}

function SelectValue(props: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ref,
  onFocus,
  onPointerDown,
  onClick,
  onKeyDown,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default"
}) {
  const { mode, setMode } = React.useContext(ListContext)
  const trigger = React.useRef<HTMLButtonElement>(null)
  React.useImperativeHandle(ref, () => trigger.current!, [])

  /* In a form the browser fills in, checks and sends a hidden select, which needs every option. Focus can come before React does. */
  React.useLayoutEffect(() => {
    const all = trigger.current?.closest("form") || trigger.current === document.activeElement
    setMode((mode) => mode ?? (all ? "all" : "picked"))
  }, [setMode])

  /*
   * Focus only gets the options ready, in steps, so Tab moves on at once past a long list. A press, a click or a
   * key needs them now, but Tab only passes. A key needs them before Radix hears it, because typing picks an option
   * of a closed list.
   */
  const showAll = () => setMode("all")

  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        fieldClasses,
        "flex w-fit max-w-full items-center justify-between gap-2 ps-3 pe-2 whitespace-nowrap select-none data-[placeholder]:text-ink-3 data-[state=open]:border-[color-mix(in_srgb,var(--line),var(--ink)_12%)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        size === "sm" ? "h-7 text-[13px] md:text-[13px]" : "h-(--control)",
        className
      )}
      {...props}
      ref={trigger}
      onFocus={(event) => {
        onFocus?.(event)
        React.startTransition(showAll)
      }}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        /* A finger opens it with the click, and may only be scrolling past. */
        if (event.pointerType === "mouse") showAll()
      }}
      onClick={(event) => {
        onClick?.(event)
        showAll()
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (mode !== "all" && event.key !== "Tab" && event.key !== "Shift") flushSync(showAll)
      }}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon className="size-4 text-ink-3" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

function SelectContent({
  className,
  children,
  position = "popper",
  align = "start",
  sideOffset = 6,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  const { mode, value } = React.useContext(ListContext)
  const picked = mode === "picked" ? pickedOption(children, value) : undefined
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        className={cn(
          menuPanelClasses,
          "relative max-h-(--radix-select-content-available-height) max-w-(--radix-select-content-available-width) min-w-40 origin-(--radix-select-content-transform-origin) p-0",
          position === "popper" && "min-w-(--radix-select-trigger-width)",
          className
        )}
        position={position}
        align={align}
        sideOffset={position === "popper" ? sideOffset : undefined}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport className="p-1">{picked === undefined ? children : picked}</SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("px-2 pt-1.5 pb-1 text-[12px] font-medium wrap-anywhere text-ink-2", className)}
      {...props}
    />
  )
}

/** A long option wraps, so it never runs past the edge of a phone. An icon sits beside the words. */
function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(menuItemClasses, "w-full pe-8 [&>span:last-child]:flex [&>span:last-child]:min-w-0 [&>span:last-child]:items-center [&>span:last-child]:gap-2", className)}
      {...props}
    >
      <span className="pointer-events-none absolute end-2 flex size-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon play="mount" className="text-ink!" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-line", className)}
      {...props}
    />
  )
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn("flex cursor-default items-center justify-center py-1 text-ink-3", className)}
      {...props}
    >
      <ChevronUpIcon className="size-4" />
    </SelectPrimitive.ScrollUpButton>
  )
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn("flex cursor-default items-center justify-center py-1 text-ink-3", className)}
      {...props}
    >
      <ChevronDownIcon className="size-4" />
    </SelectPrimitive.ScrollDownButton>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
}
