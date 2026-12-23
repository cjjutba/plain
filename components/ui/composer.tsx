"use client"

import * as React from "react"

import { ArrowUpIcon } from "@/components/icons/arrow-up"
import { SquareIcon } from "@/components/icons/square"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

type ComposerState = {
  value: string
  setValue: (value: string) => void
  ready: boolean
  busy: boolean
  disabled: boolean
  onStop?: () => void
}

const ComposerContext = React.createContext<ComposerState | null>(null)

function useComposer() {
  const context = React.useContext(ComposerContext)
  if (!context) throw new Error("ComposerInput and ComposerSend go inside a Composer.")
  return context
}

/*
 * The box people write a message in. Enter sends and Shift+Enter adds a
 * line. On a touch keyboard Enter adds a line, because there is no Shift to
 * hold, and the button sends. The text clears once it is sent.
 */
function Composer({
  className,
  value,
  defaultValue = "",
  onValueChange,
  onSend,
  onStop,
  busy = false,
  disabled = false,
  allowEmpty = false,
  onMouseDown,
  children,
  ...props
}: Omit<React.ComponentProps<"form">, "onSubmit" | "defaultValue"> & {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Called with the trimmed text. */
  onSend?: (text: string) => void
  /** Called by the stop button while `busy`. */
  onStop?: () => void
  /** A reply is on its way. Sending waits, and the send button turns into stop. */
  busy?: boolean
  /** Turns off the text and sending. Your own buttons in the bar stay on, so disable them yourself. */
  disabled?: boolean
  /** Lets a message go without text, for example when a file is attached. */
  allowEmpty?: boolean
}) {
  const [own, setOwn] = React.useState(defaultValue)
  const text = value ?? own
  const ready = !busy && !disabled && (allowEmpty || text.trim() !== "")

  function setValue(next: string) {
    setOwn(next)
    onValueChange?.(next)
  }

  return (
    <ComposerContext.Provider value={{ value: text, setValue, ready, busy, disabled, onStop }}>
      <form
        data-slot="composer"
        data-busy={busy || undefined}
        className={cn(
          "flex w-full min-w-0 cursor-text flex-col rounded-(--composer-radius) border border-line-strong bg-surface p-2.5 text-[length:var(--fs-ui)] text-ink shadow-(--elev-card) transition-[border-color,box-shadow] duration-(--motion-fast) ease-plain has-[textarea:disabled]:cursor-not-allowed has-[textarea:disabled]:opacity-60 has-[textarea:focus-visible]:focus-outline-inset",
          className
        )}
        {...props}
        onSubmit={(event) => {
          event.preventDefault()
          if (!ready) return
          onSend?.(text.trim())
          setValue("")
          /* The send button is about to be disabled, which would drop the focus. */
          const form = event.currentTarget
          const submitter = (event.nativeEvent as SubmitEvent).submitter
          if (submitter || form.contains(document.activeElement)) focusText(form)
        }}
        /* The whole box is the field, so a press on its empty space focuses the text. */
        onMouseDown={(event) => {
          onMouseDown?.(event)
          if (event.defaultPrevented) return
          const form = event.currentTarget
          const pressed = event.target as HTMLElement
          /* A menu opened from the bar is drawn elsewhere on the page, but its presses arrive here too. */
          if (!form.contains(pressed)) return
          const part = pressed.closest("button, a, input, textarea, select, label, summary, [contenteditable], [role]")
          if (part && part !== form && form.contains(part)) return
          event.preventDefault()
          focusText(form)
        }}
      >
        {children}
      </form>
    </ComposerContext.Provider>
  )
}

function focusText(form: HTMLElement | null) {
  form?.querySelector<HTMLElement>("[data-slot=composer-input]")?.focus()
}

/** The text. It grows with what is typed up to 200px, then scrolls. */
function ComposerInput({ className, onKeyDown, onChange, ...props }: Omit<React.ComponentProps<"textarea">, "value" | "defaultValue">) {
  const { value, setValue, disabled } = useComposer()

  return (
    <textarea
      data-slot="composer-input"
      rows={1}
      value={value}
      disabled={disabled}
      onChange={(event) => {
        onChange?.(event)
        setValue(event.target.value)
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || event.key !== "Enter" || event.shiftKey) return
        /* Enter is choosing a word in a Japanese, Chinese or Korean keyboard. Safari ends the word first and only says 229. */
        if (event.nativeEvent.isComposing || event.keyCode === 229) return
        if (window.matchMedia("(pointer: coarse)").matches) return
        event.preventDefault()
        event.currentTarget.form?.requestSubmit()
      }}
      className={cn(
        "field-sizing-content max-h-[200px] min-h-10 w-full resize-none bg-transparent px-2 py-2 text-base leading-relaxed text-ink outline-none placeholder:text-ink-3 disabled:cursor-not-allowed md:text-[15px]",
        className
      )}
      {...props}
    />
  )
}

/** The row under the text. Tools go first and ComposerSend last. */
function ComposerBar({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="composer-bar" className={cn("flex min-w-0 items-center gap-1.5", className)} {...props} />
}

/** Sends the message. While the composer is busy it is the stop button. */
function ComposerSend({
  className,
  label = "Send",
  stopLabel = "Stop",
  onClick,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "children"> & {
  label?: string
  stopLabel?: string
}) {
  const { ready, busy, onStop } = useComposer()
  const stop = busy && !!onStop

  return (
    <Button
      data-slot="composer-send"
      type={stop ? "button" : "submit"}
      size="icon-md"
      aria-label={stop ? stopLabel : label}
      disabled={!stop && !ready}
      onClick={(event) => {
        onClick?.(event)
        if (!stop || event.defaultPrevented) return
        /* The button turns back into submit right after this, so stop this click here. */
        event.preventDefault()
        onStop()
        focusText(event.currentTarget.form)
      }}
      className={cn("ms-auto", className)}
      {...props}
    >
      {/* Both icons share one cell and trade places. */}
      <span aria-hidden className="grid place-items-center *:col-start-1 *:row-start-1 *:transition-[opacity,scale] *:duration-(--motion-base) *:ease-plain motion-reduce:*:transition-none">
        <ArrowUpIcon className={cn("size-[18px]", stop && "scale-50 opacity-0")} />
        <SquareIcon variant="solid" className={cn("size-3", !stop && "scale-50 opacity-0")} />
      </span>
    </Button>
  )
}

export { Composer, ComposerBar, ComposerInput, ComposerSend }
