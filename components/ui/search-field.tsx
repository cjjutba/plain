"use client"

import * as React from "react"

import { SearchIcon } from "@/components/icons/search"
import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { bareInputClasses, fieldWrapClasses } from "@/components/ui/input"
import { wasSpared } from "@/components/ui/portal-container"

/*
 * A search input: the icon in front, a clear button once there is text,
 * and an optional key hint while it is empty. Escape clears it too, and a
 * dialog around it closes on the next one.
 */
function SearchField({
  className,
  value,
  defaultValue = "",
  onChange,
  onKeyDown,
  onValueChange,
  shortcut,
  clearLabel = "Clear search",
  placeholder = "Search",
  disabled,
  readOnly,
  ref,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "type"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Keys shown at the end while the field is empty, for example "⌘K". */
  shortcut?: string
  /** Names the clear button for screen readers. */
  clearLabel?: string
}) {
  const input = React.useRef<HTMLInputElement>(null)
  /* Your ref gets the element too, once. A function on the element that sets both would be new on every render, and call yours again. */
  React.useImperativeHandle(ref, () => input.current!, [])
  const [inner, setInner] = React.useState(defaultValue)
  const text = value ?? inner
  const locked = disabled || readOnly

  /* The value a form reset goes back to. Written before the browser resets, because the save that resets a form can bring a new one. */
  const first = React.useRef(defaultValue)
  React.useInsertionEffect(() => void (first.current = defaultValue))

  /* As in a native field, a form reset puts back defaultValue, and leaves a field that you control alone. */
  React.useEffect(() => {
    const owner = input.current?.form
    /* Asked for after every listener, because the app can call the reset off. After a real click a microtask would run between two of them. */
    const reset = (event: Event) => setTimeout(() => event.defaultPrevented || value !== undefined || set(first.current))
    owner?.addEventListener("reset", reset)
    return () => owner?.removeEventListener("reset", reset)
  })

  function set(next: string) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  /* Clears the way typing does, with a real input event, so onChange hears about it too. */
  function clear() {
    const node = input.current
    if (!node) return
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(node, "")
    node.dispatchEvent(new Event("input", { bubbles: true }))
    node.focus()
  }

  return (
    <div
      data-slot="search-field"
      className={cn(fieldWrapClasses, "h-(--control) items-center gap-2 ps-2.5 pe-1.5", className)}
    >
      <SearchIcon aria-hidden className="size-4 shrink-0 text-ink-3" />
      <input
        {...props}
        ref={input}
        type="search"
        data-slot="search-field-input"
        /* Tells a dialog around it that Escape is taken. */
        data-escape={text && !locked ? "" : undefined}
        value={text}
        disabled={disabled}
        readOnly={readOnly}
        placeholder={placeholder}
        onChange={(event) => {
          onChange?.(event)
          if (!event.defaultPrevented) set(event.target.value)
        }}
        onKeyDown={(event) => {
          /* A dialog around it has prevented this one to stay open, so only a call of your own counts. */
          const spared = wasSpared(event.nativeEvent)
          const prevent = event.preventDefault
          let yours = false
          event.preventDefault = () => {
            yours = true
            prevent.call(event)
          }
          onKeyDown?.(event)
          /* isComposing: Escape is cancelling a word in a Japanese or Chinese keyboard. Safari says 229 instead. */
          if (yours || (event.defaultPrevented && !spared) || event.nativeEvent.isComposing || event.keyCode === 229) return
          if (event.key === "Escape" && text && !locked) {
            event.preventDefault()
            clear()
          }
        }}
        className={cn(bareInputClasses, "h-full [&::-webkit-search-cancel-button]:hidden")}
      />
      {text && !locked ? (
        <button
          type="button"
          aria-label={clearLabel}
          onClick={clear}
          className="relative grid size-5 shrink-0 place-items-center rounded-md text-ink-3 transition-colors after:absolute after:-inset-1.5 hover:bg-hover hover:text-ink focus-ring animate-in fade-in-0 zoom-in-75 duration-(--motion-base) ease-spring motion-reduce:[--tw-enter-scale:1]!"
        >
          <XIcon className="size-3.5" />
        </button>
      ) : (
        shortcut &&
        !text && (
          <kbd className="shrink-0 rounded-md bg-fill px-1.5 py-0.5 font-mono text-[11.5px] text-ink-2 [unicode-bidi:plaintext] animate-in fade-in-0 duration-(--motion-base) ease-plain">{shortcut}</kbd>
        )
      )}
    </div>
  )
}

export { SearchField }
