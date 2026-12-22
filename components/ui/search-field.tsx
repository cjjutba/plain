"use client"

import * as React from "react"

import { SearchIcon } from "@/components/icons/search"
import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { bareInputClasses, fieldWrapClasses } from "@/components/ui/input"

/*
 * A search input: the icon in front, a clear button once there is text,
 * and an optional key hint while it is empty. Escape clears it too.
 */
function SearchField({
  className,
  value,
  defaultValue = "",
  onChange,
  onKeyDown,
  onValueChange,
  shortcut,
  placeholder = "Search",
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "type"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Keys shown at the end while the field is empty, for example "⌘K". */
  shortcut?: string
}) {
  const ref = React.useRef<HTMLInputElement>(null)
  const [inner, setInner] = React.useState(defaultValue)
  const text = value ?? inner

  function set(next: string) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  return (
    <div
      data-slot="search-field"
      className={cn(fieldWrapClasses, "h-control items-center gap-2 pr-1.5 pl-2.5", className)}
    >
      <SearchIcon aria-hidden className="size-4 shrink-0 text-ink-3" />
      <input
        ref={ref}
        type="search"
        data-slot="search-field-input"
        value={text}
        placeholder={placeholder}
        onChange={(e) => {
          onChange?.(e)
          set(e.target.value)
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e)
          if (e.key === "Escape" && text) {
            e.preventDefault()
            set("")
          }
        }}
        className={cn(bareInputClasses, "h-full [&::-webkit-search-cancel-button]:hidden")}
        {...props}
      />
      {text ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            set("")
            ref.current?.focus()
          }}
          className="grid size-5 shrink-0 place-items-center rounded-md text-ink-3 transition-colors duration-(--motion-fast) ease-plain outline-none hover:bg-hover hover:text-ink focus-visible:ring-2 focus-visible:ring-brand animate-in fade-in-0 zoom-in-75 duration-(--motion-base) ease-spring motion-reduce:[--tw-enter-scale:1]!"
        >
          <XIcon className="size-3.5" />
        </button>
      ) : (
        shortcut && (
          <kbd className="shrink-0 rounded-md bg-fill px-1.5 py-0.5 font-mono text-[11.5px] text-ink-3 animate-in fade-in-0 duration-(--motion-base) ease-plain">{shortcut}</kbd>
        )
      )}
    </div>
  )
}

export { SearchField }
