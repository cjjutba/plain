"use client"

import * as React from "react"

import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { bareInputClasses, fieldWrapClasses } from "@/components/ui/input"

/*
 * Several short values in one field. Enter or a comma adds what was typed,
 * Backspace on an empty input removes the last one, and a paste with commas
 * adds them all.
 */
function TagInput({
  className,
  value,
  defaultValue = [],
  onValueChange,
  max,
  placeholder,
  disabled,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange"> & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** The most tags the field takes. */
  max?: number
}) {
  const [inner, setInner] = React.useState(defaultValue)
  /* Tags on screen at first paint stay still; tags added later pop in. */
  const [first] = React.useState(() => new Set(value ?? defaultValue))
  const [text, setText] = React.useState("")
  const tags = value ?? inner
  const full = max !== undefined && tags.length >= max

  function set(next: string[]) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  function add(raw: string) {
    const next = [...tags]
    for (const part of raw.split(",")) {
      const tag = part.trim()
      if (tag && !next.includes(tag) && (max === undefined || next.length < max)) next.push(tag)
    }
    if (next.length !== tags.length) set(next)
    setText("")
  }

  return (
    <div
      data-slot="tag-input"
      className={cn(fieldWrapClasses, "min-h-control flex-wrap items-center gap-1 p-[3px]", className)}
    >
      {tags.map((tag) => (
        <span
          key={tag}
          data-slot="tag-input-tag"
          className={cn(
            "inline-flex h-[calc(var(--control)-8px)] max-w-full items-center gap-1 rounded-md bg-fill pr-1 pl-2 text-[13px] text-ink",
            !first.has(tag) && "animate-in fade-in-0 zoom-in-90 duration-(--motion-base) ease-spring motion-reduce:[--tw-enter-scale:1]!"
          )}
        >
          <span className="truncate">{tag}</span>
          <button
            type="button"
            disabled={disabled}
            aria-label={`Remove ${tag}`}
            onClick={() => set(tags.filter((t) => t !== tag))}
            className="grid size-4 shrink-0 place-items-center rounded-sm text-ink-3 transition-colors duration-(--motion-fast) ease-plain outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-brand"
          >
            <XIcon className="size-3" />
          </button>
        </span>
      ))}
      <input
        data-slot="tag-input-input"
        value={text}
        disabled={disabled}
        placeholder={tags.length ? undefined : placeholder}
        readOnly={full}
        onChange={(e) => (e.target.value.includes(",") ? add(e.target.value) : setText(e.target.value))}
        onKeyDown={(e) => {
          if (e.key === "Enter" && text.trim()) {
            e.preventDefault()
            add(text)
          } else if (e.key === "Backspace" && !text && tags.length) {
            set(tags.slice(0, -1))
          }
        }}
        onBlur={() => text.trim() && add(text)}
        className={cn(bareInputClasses, "h-[calc(var(--control)-8px)] min-w-[8ch] px-2")}
        {...props}
      />
    </div>
  )
}

export { TagInput }
