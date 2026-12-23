"use client"

import * as React from "react"

import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { bareInputClasses, fieldWrapClasses } from "@/components/ui/input"

/*
 * Several short values in one field. Enter or a comma adds what was typed,
 * Backspace on an empty input removes the last one, and a paste with commas
 * adds them all. In a form it posts one value per tag under its name, as a
 * group of checkboxes does.
 */
function TagInput({
  className,
  value,
  defaultValue = [],
  onValueChange,
  max,
  placeholder,
  name,
  form,
  required,
  disabled,
  readOnly,
  removeLabel = (tag) => `Remove ${tag}`,
  ref,
  onKeyDown,
  onBlur,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "defaultValue" | "onChange"> & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  /** The most tags the field takes. */
  max?: number
  /** Names the remove button of a tag for screen readers. */
  removeLabel?: (tag: string) => string
}) {
  const box = React.useRef<HTMLDivElement>(null)
  const input = React.useRef<HTMLInputElement>(null)
  /* Your ref gets the element too, once. A function on the element that sets both would be new on every render, and call yours again. */
  React.useImperativeHandle(ref, () => input.current!, [])
  /* A tag was just removed with its button: where it was, and how many there were. */
  const removed = React.useRef<{ at: number; of: number } | null>(null)
  const [inner, setInner] = React.useState(defaultValue)
  const [initial] = React.useState(value ?? defaultValue)
  const [text, setText] = React.useState("")
  const tags = value ?? inner
  const full = max !== undefined && tags.length >= max

  /* The button that had focus is gone, so the next one takes it, or the input after the last. */
  React.useEffect(() => {
    const was = removed.current
    removed.current = null
    if (!was || tags.length >= was.of) return
    const buttons = box.current?.querySelectorAll<HTMLElement>('[data-slot="tag-input-remove"]')
    ;(buttons?.[was.at] ?? input.current)?.focus()
  })

  /* The value a form reset goes back to. Written before the browser resets, because the save that resets a form can bring a new one. */
  const first = React.useRef(defaultValue)
  React.useInsertionEffect(() => void (first.current = defaultValue))

  /* As in a native field, a form reset puts back defaultValue, and leaves tags that you control alone. */
  React.useEffect(() => {
    const owner = input.current?.form
    /* Asked for after every listener, because the app can call the reset off. After a real click a microtask would run between two of them. */
    const reset = (event: Event) =>
      setTimeout(() => {
        if (event.defaultPrevented) return
        setText("")
        if (value === undefined) set(first.current)
      })
    owner?.addEventListener("reset", reset)
    return () => owner?.removeEventListener("reset", reset)
  })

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
      ref={box}
      data-slot="tag-input"
      /* A press on the empty part of the box goes to the input. */
      onMouseDown={(event) => {
        if (event.target !== event.currentTarget || disabled) return
        event.preventDefault()
        input.current?.focus()
      }}
      className={cn(fieldWrapClasses, "min-h-(--control) flex-wrap items-center gap-1 p-[3px]", className)}
    >
      {tags.map((tag, at) => (
        <span
          key={tag}
          data-slot="tag-input-tag"
          className={cn(
            "inline-flex h-[calc(var(--control)-8px)] max-w-full items-center gap-1 rounded-md bg-fill ps-2 pe-1 text-[13px] text-ink",
            readOnly && "pe-2",
            /* Tags on screen at first paint stay still; tags added later pop in. */
            !initial.includes(tag) && "animate-in fade-in-0 zoom-in-90 duration-(--motion-base) ease-spring motion-reduce:[--tw-enter-scale:1]!"
          )}
        >
          <span className="truncate">{tag}</span>
          {!readOnly && (
            <button
              type="button"
              data-slot="tag-input-remove"
              disabled={disabled}
              aria-label={removeLabel(tag)}
              onClick={() => {
                removed.current = { at, of: tags.length }
                set(tags.filter((t) => t !== tag))
              }}
              className="relative grid size-4 shrink-0 place-items-center rounded-sm text-ink-3 transition-colors duration-(--motion-fast) ease-plain after:absolute after:-inset-1.5 hover:text-ink focus-ring"
            >
              <XIcon className="size-3" />
            </button>
          )}
        </span>
      ))}
      <input
        {...props}
        ref={input}
        data-slot="tag-input-input"
        value={text}
        form={form}
        /* The typed text is empty most of the time, so the rule is about the tags. */
        required={required && tags.length === 0}
        aria-required={required || undefined}
        disabled={disabled}
        readOnly={readOnly || full}
        placeholder={tags.length ? undefined : placeholder}
        onChange={(event) => (event.target.value.includes(",") ? add(event.target.value) : setText(event.target.value))}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          /* isComposing: Enter is choosing a word in a Japanese or Chinese keyboard. Safari says 229 instead. */
          if (event.defaultPrevented || readOnly || event.nativeEvent.isComposing || event.keyCode === 229) return
          if (event.key === "Enter" && text.trim()) {
            event.preventDefault()
            add(text)
          } else if (event.key === "Backspace" && !text && tags.length && !event.repeat) {
            /* Not on repeat: a held key that emptied the text would go on to the tags. */
            set(tags.slice(0, -1))
          }
        }}
        onBlur={(event) => {
          onBlur?.(event)
          if (!event.defaultPrevented && text.trim()) add(text)
        }}
        className={cn(bareInputClasses, "h-[calc(var(--control)-8px)] min-w-[8ch] px-2")}
      />
      {name && tags.map((tag) => <input key={tag} type="hidden" name={name} form={form} value={tag} disabled={disabled} />)}
    </div>
  )
}

export { TagInput }
