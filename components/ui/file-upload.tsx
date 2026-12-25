"use client"

import * as React from "react"

import { FileIcon } from "@/components/icons/file"
import { UploadIcon } from "@/components/icons/upload"
import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"

const UNITS = ["B", "KB", "MB", "GB", "TB"]

function size(bytes: number) {
  let amount = bytes
  let unit = 0
  /* Rounded first, so a file just under 1 MB reads 1 MB and not 1024 KB. */
  while (Math.round(amount) >= 1024 && unit < UNITS.length - 1) {
    amount /= 1024
    unit += 1
  }
  /* With no options the browser keeps its own formatter. With options it makes one for every file, which is slow in a long list. */
  const digits = unit < 2 ? 1 : 10
  return `${(Math.round(amount * digits) / digits).toLocaleString()} ${UNITS[unit]}`
}

/* The same reading of `accept` as the file chooser: ".pdf", "image/*" or "image/png". */
function accepts(file: File, accept?: string) {
  const rules = (accept ?? "").split(",").map((rule) => rule.trim().toLowerCase()).filter(Boolean)
  const type = file.type.toLowerCase()
  return (
    rules.length === 0 ||
    rules.some((rule) => {
      if (rule === "*" || rule === "*/*") return true
      if (rule.startsWith(".")) return file.name.toLowerCase().endsWith(rule)
      return rule.endsWith("/*") ? type.startsWith(rule.slice(0, -1)) : type === rule
    })
  )
}

/* One id per file, so removing a row leaves the ones below it alone. */
const keys = new WeakMap<File, string>()
let made = 0

function keyOf(file: File) {
  const key = keys.get(file) ?? `file-${(made += 1)}`
  keys.set(file, key)
  return key
}

/** Why a file was left out: its type, its size, or one too many. */
type RejectReason = "type" | "size" | "count"

/*
 * A drop area that is also a button. Dropped or chosen files list below it
 * with their size and a remove button. A file that cannot be taken is named
 * in a message with the reason. Give it a `name` and the files on the list
 * post with the form around it.
 */
function FileUpload({
  className,
  title = "Drop files here or click to browse",
  hint,
  accept,
  multiple = false,
  maxSize,
  name,
  form,
  required,
  disabled,
  readOnly,
  value,
  defaultValue = [],
  onValueChange,
  removeLabel = (file) => `Remove ${file.name}`,
  formatSize = size,
  rejectedMessage = (file, reason) =>
    reason === "type"
      ? `${file.name} is not one of the accepted file types.`
      : reason === "size"
        ? `${file.name} is over the ${formatSize(maxSize ?? 0)} limit.`
        : `${file.name} was left out. Only one file fits here.`,
  ref,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "value" | "defaultValue" | "onChange" | "title"> & {
  title?: React.ReactNode
  /** A line under the title: the types and size you accept. */
  hint?: React.ReactNode
  /** The largest file allowed, in bytes. */
  maxSize?: number
  /** The files, when you control them. */
  value?: File[]
  defaultValue?: File[]
  onValueChange?: (files: File[]) => void
  /** Names the remove button of a file for screen readers. */
  removeLabel?: (file: File) => string
  /** Writes a size in bytes, for another language or unit. */
  formatSize?: (bytes: number) => string
  /** The line that says why a file was left out. */
  rejectedMessage?: (file: File, reason: RejectReason) => string
}) {
  const root = React.useRef<HTMLDivElement>(null)
  const picker = React.useRef<HTMLInputElement>(null)
  /* Your ref gets the element too, once. A function on the element that sets both would be new on every render, and call yours again. */
  React.useImperativeHandle(ref, () => picker.current!, [])
  const holder = React.useRef<HTMLInputElement>(null)
  /* A file was just removed with its button: where it was, and how many there were. */
  const removed = React.useRef<{ at: number; of: number } | null>(null)
  const [inner, setInner] = React.useState(defaultValue)
  const [over, setOver] = React.useState(false)
  const [rejected, setRejected] = React.useState<{ file: File; reason: RejectReason }[]>([])
  const files = value ?? inner
  const locked = disabled || readOnly

  /* The picker is emptied after every pick, so a second input holds the list for the form. */
  const hold = React.useCallback(() => {
    if (!holder.current || typeof DataTransfer === "undefined") return
    const list = new DataTransfer()
    for (const file of files) list.items.add(file)
    holder.current.files = list.files
  }, [files])
  const refill = React.useRef(hold)
  React.useEffect(() => {
    refill.current = hold
    hold()
  }, [hold, name])

  /* The button that had focus is gone, so the next one takes it, then the one before, then the drop area. */
  React.useEffect(() => {
    const was = removed.current
    removed.current = null
    if (!was || files.length >= was.of) return
    const buttons = root.current?.querySelectorAll<HTMLElement>('[data-slot="file-upload-remove"]')
    ;(buttons?.[was.at] ?? buttons?.[was.at - 1] ?? picker.current)?.focus()
  })

  /* The value a form reset goes back to. Written before the browser resets, because the save that resets a form can bring a new one. */
  const first = React.useRef(defaultValue)
  React.useInsertionEffect(() => void (first.current = defaultValue))

  /* A form reset puts back defaultValue, and leaves a list that you control alone. */
  React.useEffect(() => {
    const owner = picker.current?.form
    /* Asked for after every listener, because the app can call the reset off. After a real click a microtask would run between two of them. */
    const reset = (event: Event) =>
      setTimeout(() => {
        if (event.defaultPrevented) return
        if (value === undefined) set(first.current)
        setRejected([])
        /* The browser has emptied the holder by now, so fill it again. */
        refill.current()
      })
    owner?.addEventListener("reset", reset)
    return () => owner?.removeEventListener("reset", reset)
  })

  function set(next: File[]) {
    if (value === undefined) setInner(next)
    onValueChange?.(next)
  }

  /* Also inside a disabled fieldset, which only the input itself knows about. */
  function closed() {
    return locked || picker.current?.matches(":disabled")
  }

  function take(list: FileList | null, dropped: boolean) {
    if (!list?.length) return
    const good: File[] = []
    const bad: typeof rejected = []
    for (const file of Array.from(list)) {
      /* The chooser has filtered by type already, and knows types the browser does not report. */
      if (dropped && !accepts(file, accept)) bad.push({ file, reason: "type" })
      else if (maxSize !== undefined && file.size > maxSize) bad.push({ file, reason: "size" })
      else if (!multiple && good.length) bad.push({ file, reason: "count" })
      else good.push(file)
    }
    setRejected(bad)
    if (good.length) set(multiple ? [...files, ...good] : good)
  }

  return (
    <div ref={root} data-slot="file-upload" className={cn("flex w-full min-w-0 flex-col gap-2", className)}>
      <label
        data-slot="file-upload-drop"
        data-dragging={over || undefined}
        data-disabled={locked || undefined}
        onDragOver={(event) => {
          event.preventDefault()
          if (!closed()) setOver(true)
        }}
        onDragLeave={(event) => {
          /* Crossing the icon or the text is not leaving. */
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOver(false)
        }}
        onDrop={(event) => {
          event.preventDefault()
          setOver(false)
          if (!closed()) take(event.dataTransfer.files, true)
        }}
        className="group/drop flex cursor-pointer flex-col items-center gap-2 rounded-(--card-radius) border border-dashed border-line-strong bg-field px-5 py-7 text-center transition-[background-color,border-color,box-shadow] duration-(--motion-base) ease-plain hover:bg-hover has-[input:focus-visible]:focus-outline has-[input[aria-invalid=true]]:border-danger has-[input[aria-invalid=true]]:ring-3 has-[input[aria-invalid=true]]:ring-danger/14 has-[input:disabled]:cursor-not-allowed has-[input:disabled]:bg-field has-[input:disabled]:opacity-60 data-[dragging]:border-brand data-[dragging]:bg-brand/6"
      >
        {/* The icon lifts toward the pointer while a file is dragged over. */}
        <span
          aria-hidden
          className="grid size-9 place-items-center rounded-lg bg-fill text-ink-2 transition-[translate,scale,color] duration-(--motion-base) ease-spring group-data-[dragging]/drop:-translate-y-1 group-data-[dragging]/drop:scale-110 group-data-[dragging]/drop:text-brand motion-reduce:translate-y-0! motion-reduce:scale-100!"
        >
          <UploadIcon className="size-4" />
        </span>
        <span className="text-[length:var(--fs-ui)] font-medium text-ink">{title}</span>
        {hint && <span className="text-[13px] text-ink-2">{hint}</span>}
        <input
          {...props}
          ref={picker}
          type="file"
          className="sr-only"
          form={form}
          accept={accept}
          multiple={multiple}
          /* It is empty between picks, so the rule is about the list. */
          required={required && files.length === 0}
          aria-required={required || undefined}
          disabled={locked}
          onChange={(event) => {
            take(event.target.files, false)
            event.target.value = ""
          }}
        />
      </label>
      {name && <input ref={holder} type="file" hidden name={name} form={form} multiple disabled={disabled} tabIndex={-1} />}

      {rejected.length > 0 && (
        <div role="alert" data-slot="file-upload-rejected" className="grid gap-1 text-[13px] wrap-anywhere text-danger-ink">
          {rejected.map(({ file, reason }) => (
            <p key={keyOf(file)}>{rejectedMessage(file, reason)}</p>
          ))}
        </div>
      )}

      {files.length > 0 && (
        <ul data-slot="file-upload-list" className="flex flex-col gap-1.5">
          {files.map((file, at) => (
            <li
              key={keyOf(file)}
              className="flex h-11 items-center gap-2.5 rounded-lg border border-line bg-surface ps-3 pe-1.5 text-[length:var(--fs-ui)] animate-in fade-in-0 slide-in-from-top-1 duration-(--motion-base) ease-plain motion-reduce:[--tw-enter-translate-y:0]!"
            >
              <FileIcon aria-hidden className="size-4 shrink-0 text-ink-3" />
              <span className="min-w-0 flex-1 truncate text-ink">{file.name}</span>
              <span className={cn("shrink-0 font-mono text-[12px] text-ink-2", readOnly && "pe-1.5")}>{formatSize(file.size)}</span>
              {!readOnly && (
                <button
                  type="button"
                  data-slot="file-upload-remove"
                  disabled={disabled}
                  aria-label={removeLabel(file)}
                  onClick={() => {
                    removed.current = { at, of: files.length }
                    setRejected([])
                    set(files.filter((other) => other !== file))
                  }}
                  className="grid size-7 shrink-0 place-items-center rounded-md text-ink-3 hover:bg-hover hover:text-ink focus-ring disabled:pointer-events-none disabled:opacity-45"
                >
                  <XIcon className="size-3.5" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { FileUpload, type RejectReason }
