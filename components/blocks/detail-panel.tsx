"use client"

import * as React from "react"

import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronUpIcon } from "@/components/icons/chevron-up"
import { ExpandIcon } from "@/components/icons/expand"
import { XIcon } from "@/components/icons/x"
import { attempt, followLink } from "@/lib/block-utils"
import type { Answer } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { toast } from "@/components/ui/toast"

type DetailField = {
  id: string
  label: string
  value: string
  /** With options the field is a select. Without, it is plain text. */
  options?: { value: string; label: string }[]
  /** Draws the value in mono, for an id or a date. */
  mono?: boolean
}
type Detail = {
  id: string
  title: string
  text?: string
  fields: DetailField[]
  /** The page of its own. Adds a button that opens it. */
  href?: string
  /** Shown in the bar in place of the id, for ids nobody reads. */
  label?: string
}

/* Where the panel stops sitting beside the list and becomes a sheet. */
const WIDE = "(min-width: 1024px)"

/*
 * One item from a list, beside the list. On a wide screen it sits next to
 * the rows, so you can keep clicking them. On a narrow one it is a sheet.
 * Put it last in a flex row, after the list.
 */
function DetailPanel({
  item,
  onClose,
  onChange,
  onPrevious,
  onNext,
  onNavigate,
  children,
  className,
}: {
  /** The open item, or null for none. */
  item: Detail | null
  onClose: () => void
  /** Save one field's new value. If it throws or answers `{ error }`, the field goes back. Without it the fields are plain text. */
  onChange?: (itemId: string, fieldId: string, value: string) => Answer
  /** Leave one out at the start or the end of the list, and its button turns off. */
  onPrevious?: () => void
  onNext?: () => void
  /** Go to the item's page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  /** Anything under the fields: comments, files, history. */
  children?: React.ReactNode
  className?: string
}) {
  const wide = useWide()
  /* The sheet keeps the last item while it slides away. */
  const [last, setLast] = React.useState(item)
  if (item && item !== last) setLast(item)
  const shown = item ?? last

  /* Beside the list, closing takes the focus with it. Give it back to what had it before. */
  const beside = wide && !!item
  React.useEffect(() => {
    if (!beside) return
    const from = document.activeElement
    return () => {
      if (document.activeElement === document.body && from instanceof HTMLElement) from.focus()
    }
  }, [beside])

  const bar = (
    <div className="flex h-13 shrink-0 items-center gap-0.5 border-b border-line pe-3 ps-5">
      <span className={cn("me-auto truncate text-ink-2", shown?.label ? "text-[13px]" : "font-mono text-[12px]")}>{shown?.label ?? shown?.id}</span>
      <Button variant="ghost" size="icon-sm" aria-label="Previous" disabled={!onPrevious} onClick={onPrevious}>
        <ChevronUpIcon />
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="Next" disabled={!onNext} onClick={onNext}>
        <ChevronDownIcon />
      </Button>
      {shown?.href && (
        <Button asChild variant="ghost" size="icon-sm">
          <a
            href={shown.href}
            aria-label="Open the page"
            onClick={(event) => followLink(event, shown.href!, onNavigate)}
          >
            <ExpandIcon />
          </a>
        </Button>
      )}
      <Button variant="ghost" size="icon-sm" aria-label="Close" onClick={onClose}>
        <XIcon />
      </Button>
    </div>
  )
  /* Keyed by the item, so nothing typed or saving carries over to the next one. */
  const body = shown && (
    <div key={shown.id} className="min-h-0 flex-1 overflow-y-auto p-5">
      {shown.text && <p className="mb-5 leading-relaxed text-pretty whitespace-pre-wrap text-ink-2">{shown.text}</p>}
      <DetailFields fields={shown.fields} onChange={onChange && ((field, value) => onChange(shown.id, field, value))} />
      {children && <div className="mt-5 border-t border-line pt-5">{children}</div>}
    </div>
  )
  const titleClasses = "px-5 pt-5 text-[17px] leading-snug font-semibold tracking-[-0.01em] text-balance"

  if (wide) {
    if (!item) return null
    return (
      <aside
        aria-label={item.title}
        onKeyDown={(event) => {
          /* An open select handles its own Escape first. */
          if (event.key === "Escape" && !event.defaultPrevented && !holdsText(event.target)) onClose()
        }}
        className={cn(
          "flex w-[360px] shrink-0 flex-col border-s border-line bg-surface text-[length:var(--fs-ui)] text-ink max-lg:hidden",
          className
        )}
      >
        {bar}
        <h2 className={titleClasses}>{item.title}</h2>
        {body}
      </aside>
    )
  }

  return (
    <Sheet open={!!item} onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        showCloseButton={false}
        aria-describedby={undefined}
        /* The sheet hears Escape before the box does. */
        onEscapeKeyDown={(event) => holdsText(event.target) && event.preventDefault()}
        className={cn("gap-0 p-0 w-[min(420px,calc(100%-2rem))]", className)}
      >
        {bar}
        <SheetTitle className={titleClasses}>{shown?.title}</SheetTitle>
        {body}
      </SheetContent>
    </Sheet>
  )
}

/** The fields on their own, for the page of an item. */
function DetailFields({
  fields,
  onChange,
  className,
}: {
  fields: DetailField[]
  /** Save one field's new value. If it throws or answers `{ error }`, the field goes back. Without it the fields are plain text. */
  onChange?: (fieldId: string, value: string) => Answer
  className?: string
}) {
  return (
    <dl className={cn("grid gap-1 text-[length:var(--fs-ui)] text-ink", className)}>
      {fields.map((field) => (
        <FieldRow key={field.id} field={field} onChange={onChange && ((value) => onChange(field.id, value))} />
      ))}
    </dl>
  )
}

function FieldRow({ field, onChange }: { field: DetailField; onChange?: (value: string) => Answer }) {
  /* What was just picked, until the save is through and `field` has it. */
  const [picked, setPicked] = React.useState<string | null>(null)
  const latest = React.useRef<string | null>(null)
  const id = React.useId()

  /** One save at a time. What is picked during a save goes out after it, and of several only the last. */
  async function change(value: string) {
    const saving = latest.current !== null
    latest.current = value
    setPicked(value)
    if (saving) return
    for (let sent: string | null = null; sent !== latest.current; ) {
      sent = latest.current
      const result = await attempt(() => onChange?.(sent!), "Try again.")
      if (!result.ok && sent === latest.current) toast.error(`${field.label} was not saved`, { description: result.message })
    }
    latest.current = null
    setPicked(null)
  }

  return (
    <div className="grid min-h-(--control) grid-cols-[104px_minmax(0,1fr)] items-center gap-3">
      <dt id={id} className="text-ink-2">
        {field.label}
      </dt>
      <dd aria-busy={picked !== null || undefined} className="min-w-0">
        {field.options && onChange ? (
          <Select value={picked ?? field.value} onValueChange={change}>
            <SelectTrigger aria-labelledby={id} className="-ms-3 max-w-full border-transparent bg-transparent hover:bg-hover">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {field.options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
              {/* A value that is not one of the options still has to show. */}
              {field.value && !field.options.some((option) => option.value === field.value) && <SelectItem value={field.value}>{field.value}</SelectItem>}
            </SelectContent>
          </Select>
        ) : (
          <span className={cn("block py-1 leading-snug text-balance break-words", field.mono && "font-mono text-[12.5px]")}>{field.options?.find((option) => option.value === field.value)?.label ?? field.value}</span>
        )}
      </dd>
    </div>
  )
}

/** A box with something typed in it. Escape does not throw that away. */
function holdsText(target: EventTarget | null) {
  return (target instanceof HTMLTextAreaElement || target instanceof HTMLInputElement) && target.value.trim() !== ""
}

function useWide() {
  return React.useSyncExternalStore(
    (changed) => {
      const query = window.matchMedia(WIDE)
      query.addEventListener("change", changed)
      return () => query.removeEventListener("change", changed)
    },
    () => window.matchMedia(WIDE).matches,
    () => true
  )
}

export { DetailFields, DetailPanel, type Detail, type DetailField }
