"use client"

import * as React from "react"

import { FileIcon } from "@/components/icons/file"
import { UploadIcon } from "@/components/icons/upload"
import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"

function size(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

/*
 * A drop area that is also a button. Dropped or chosen files list below it
 * with their size and a remove button. Files over maxSize are left out and
 * named in a message.
 */
function FileUpload({
  className,
  title = "Drop files here or click to browse",
  hint,
  accept,
  multiple = false,
  maxSize,
  disabled,
  defaultValue = [],
  onValueChange,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "value" | "defaultValue" | "onChange" | "title"> & {
  title?: React.ReactNode
  /** A line under the title: the types and size you accept. */
  hint?: React.ReactNode
  /** The largest file allowed, in bytes. */
  maxSize?: number
  defaultValue?: File[]
  onValueChange?: (files: File[]) => void
}) {
  const [files, setFiles] = React.useState<File[]>(defaultValue)
  const [over, setOver] = React.useState(false)
  const [rejected, setRejected] = React.useState<string[]>([])

  function set(next: File[]) {
    setFiles(next)
    onValueChange?.(next)
  }

  function take(list: FileList | null) {
    if (!list?.length) return
    const added = Array.from(list)
    const ok = added.filter((f) => maxSize === undefined || f.size <= maxSize)
    setRejected(added.filter((f) => !ok.includes(f)).map((f) => f.name))
    if (ok.length) set(multiple ? [...files, ...ok] : ok.slice(0, 1))
  }

  return (
    <div data-slot="file-upload" className={cn("flex w-full min-w-0 flex-col gap-2", className)}>
      <label
        data-slot="file-upload-drop"
        data-dragging={over || undefined}
        data-disabled={disabled || undefined}
        onDragOver={(e) => {
          e.preventDefault()
          if (!disabled) setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          if (!disabled) take(e.dataTransfer.files)
        }}
        className="group/drop flex cursor-pointer flex-col items-center gap-2 rounded-card border border-dashed border-line-strong bg-field px-5 py-7 text-center transition-[background-color,border-color,box-shadow] duration-(--motion-base) ease-plain hover:bg-hover has-[input:focus-visible]:border-brand has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-brand/16 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60 data-[dragging]:border-brand data-[dragging]:bg-brand/6"
      >
        {/* The icon lifts toward the pointer while a file is dragged over. */}
        <span
          aria-hidden
          className="grid size-9 place-items-center rounded-lg bg-fill text-ink-2 transition-[translate,scale,color] duration-(--motion-base) ease-spring group-data-[dragging]/drop:-translate-y-1 group-data-[dragging]/drop:scale-110 group-data-[dragging]/drop:text-brand motion-reduce:translate-y-0! motion-reduce:scale-100!"
        >
          <UploadIcon className="size-4" />
        </span>
        <span className="text-[length:var(--fs-ui)] font-medium text-ink">{title}</span>
        {hint && <span className="text-[13px] text-ink-3">{hint}</span>}
        <input
          type="file"
          className="sr-only"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(e) => {
            take(e.target.files)
            e.target.value = ""
          }}
          {...props}
        />
      </label>

      {rejected.length > 0 && (
        <p role="alert" className="text-[13px] text-danger">
          {rejected.join(", ")} {rejected.length === 1 ? "is" : "are"} over the {maxSize !== undefined && size(maxSize)} limit.
        </p>
      )}

      {files.length > 0 && (
        <ul data-slot="file-upload-list" className="flex flex-col gap-1.5">
          {files.map((file, i) => (
            <li
              key={`${file.name}-${i}`}
              className="flex h-11 items-center gap-2.5 rounded-lg border border-line bg-surface pr-1.5 pl-3 text-[length:var(--fs-ui)] animate-in fade-in-0 slide-in-from-top-1 duration-(--motion-base) ease-plain motion-reduce:[--tw-enter-translate-y:0]!"
            >
              <FileIcon aria-hidden className="size-4 shrink-0 text-ink-3" />
              <span className="min-w-0 flex-1 truncate text-ink">{file.name}</span>
              <span className="shrink-0 font-mono text-[12px] text-ink-3">{size(file.size)}</span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                onClick={() => set(files.filter((_, n) => n !== i))}
                className="grid size-7 shrink-0 place-items-center rounded-md text-ink-3 outline-none hover:bg-hover hover:text-ink focus-visible:ring-2 focus-visible:ring-brand"
              >
                <XIcon className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { FileUpload }
