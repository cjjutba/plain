"use client"

import * as React from "react"
import { flushSync } from "react-dom"
import { Select as SelectPrimitive } from "radix-ui"

import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronUpIcon } from "@/components/icons/chevron-up"
import { cn } from "@/lib/utils"
import { fieldClasses } from "@/components/ui/input"
import { keepFocusInDialog, menuItemClasses, menuPanelClasses } from "@/components/ui/dropdown-menu"

/*
 * Radix keeps a closed list and every option of it mounted, out of sight, and a page with many lists is slow to
 * show for it. The trigger only needs the words of the picked one. So a closed list starts with only those
 * ("words"), which SelectContent hands to SelectValue, and has every option ("all") from the moment someone
 * reaches for it, and then for good. In between, or with a value part that is not ours, the list is there with the
 * picked option alone ("picked"). Until a SelectTrigger outside a form asks for less, there is no mode and every
 * option is there.
 */
type ListMode = "words" | "picked" | "all"

/** How long the focus is on a trigger before its options get ready, in milliseconds. Tab passes sooner. */
const FOCUS_STAYS = 150

const ListContext = React.createContext<{
  mode?: ListMode
  value?: string
  setMode: React.Dispatch<React.SetStateAction<ListMode | undefined>>
  words?: React.ReactNode
  /** If a component in the words reads the same in SelectValue as in the list. */
  near?: boolean
  setWords: (words: React.ReactNode) => void
  /** If a SelectValue is there to show the words. */
  showsWordsRef?: React.RefObject<boolean>
}>({ setMode: () => {}, setWords: () => {} })

function Select(props: React.ComponentProps<typeof SelectPrimitive.Root>) {
  const { value: valueProp, defaultValue, open, defaultOpen, form } = props
  const [mode, setMode] = React.useState<ListMode>()
  const [words, setWords] = React.useState<React.ReactNode>()
  const showsWordsRef = React.useRef(false)
  /* Nobody can pick before every option is there, so until "all" the first value is still the value. */
  const [firstValue] = React.useState(defaultValue)
  const value = valueProp === undefined ? firstValue : valueProp

  if (mode !== "all" && (open || defaultOpen || form !== undefined)) setMode("all")

  const near = mode === "all" || (reaches(props.children, SelectContent) && reaches(props.children, SelectValue))
  const list = React.useMemo(() => ({ mode, value, setMode, words, setWords, near, showsWordsRef }), [mode, value, words, near])
  return (
    <ListContext value={list}>
      <SelectPrimitive.Root data-slot="select" {...props} />
    </ListContext>
  )
}

/** The option with this value, or null. Undefined when a part we can't see into is there, because it may hold options too. */
function pickedOption(children: React.ReactNode, value: string | undefined) {
  let picked = null as React.ReactElement<{ children?: React.ReactNode }> | null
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
  return clear ? picked : undefined
}

/** The words in SelectValue. Ones that fail there, such as a Radix part that needs its option, go back to the list. */
class Words extends React.Component<{ children: React.ReactNode; onFail: () => void }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onFail()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

/** If only tags and our trigger are around this part, so words read the same in it as in the list. */
function reaches(nodes: React.ReactNode, part: React.ElementType): boolean {
  return React.Children.toArray(nodes).some(
    (node) =>
      React.isValidElement<{ children?: React.ReactNode }>(node) &&
      (node.type === part ||
        ((typeof node.type === "string" || node.type === React.Fragment || node.type === SelectTrigger) && reaches(node.props.children, part)))
  )
}

/** If words are only text and tags, which read nothing from around them. */
function onlyText(words: React.ReactNode): boolean {
  return React.Children.toArray(words).every(
    (node) =>
      !React.isValidElement<{ children?: React.ReactNode }>(node) ||
      ((typeof node.type === "string" || node.type === React.Fragment) && onlyText(node.props.children))
  )
}

function SelectGroup(props: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />
}

function SelectValue({ children, ...props }: React.ComponentProps<typeof SelectPrimitive.Value>) {
  const { mode, setMode, words, showsWordsRef } = React.useContext(ListContext)
  React.useLayoutEffect(() => {
    if (showsWordsRef) showsWordsRef.current = true
  }, [showsWordsRef])
  return (
    <SelectPrimitive.Value data-slot="select-value" {...props}>
      {children === undefined && mode === "words" && words ? <Words onFail={() => setMode("picked")}>{words}</Words> : children}
    </SelectPrimitive.Value>
  )
}

function SelectTrigger({
  className,
  size = "default",
  children,
  ref,
  onFocus,
  onBlur,
  onPointerDown,
  onClick,
  onKeyDown,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default"
}) {
  const { mode, setMode, showsWordsRef } = React.useContext(ListContext)
  const trigger = React.useRef<HTMLButtonElement>(null)
  React.useImperativeHandle(ref, () => trigger.current!, [])

  /* In a form the browser fills in, checks and sends a hidden select, which needs every option. Focus can come before React does. */
  React.useLayoutEffect(() => {
    const all = trigger.current?.closest("form") || trigger.current === document.activeElement
    setMode((mode) => mode ?? (all ? "all" : showsWordsRef?.current ? "words" : "picked"))
  }, [setMode, showsWordsRef])

  /*
   * Focus only gets the options ready, in steps, and only once it stays, so Tab moves on at once past a long list.
   * The list itself comes first, with the picked option alone, because Radix fills a new list in one go. A press,
   * a click or a key needs them now, but Tab only passes. A key needs them before Radix hears it, because typing
   * picks an option of a closed list.
   */
  const stays = React.useRef<number>(undefined)
  React.useEffect(() => () => window.clearTimeout(stays.current), [])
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
        window.clearTimeout(stays.current)
        stays.current = window.setTimeout(() => {
          setMode((mode) => (mode === "words" ? "picked" : mode))
          React.startTransition(showAll)
        }, FOCUS_STAYS)
      }}
      onBlur={(event) => {
        onBlur?.(event)
        window.clearTimeout(stays.current)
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
  onCloseAutoFocus,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  const { mode, value, setWords, near } = React.useContext(ListContext)
  const picked = mode === "all" ? undefined : pickedOption(children, value)
  const clear = picked !== undefined
  const label = picked?.props.children
  const ours = clear && (near || onlyText(label))
  /* The key keeps React from turning one option into another, which would keep what the first one's words remember. */
  const key = `picked:${value}`
  const words = React.useMemo(() => (ours ? <React.Fragment key={key}>{label}</React.Fragment> : undefined), [ours, key, label])

  /* Before the browser paints, so nobody sees the words come later than the value. */
  React.useLayoutEffect(() => {
    if (mode !== "all") setWords(words)
  }, [mode, words, setWords])
  React.useLayoutEffect(() => () => setWords(undefined), [setWords])

  if (mode === "words" && ours) return null
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        onCloseAutoFocus={(event) => {
          onCloseAutoFocus?.(event)
          keepFocusInDialog(event)
        }}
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
        <SelectPrimitive.Viewport className="p-1">
          {mode && mode !== "all" && clear ? <React.Fragment key={key}>{picked}</React.Fragment> : children}
        </SelectPrimitive.Viewport>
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
