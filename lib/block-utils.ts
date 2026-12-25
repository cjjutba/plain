type LinkClick = Pick<MouseEvent, "metaKey" | "ctrlKey" | "shiftKey" | "altKey" | "defaultPrevented" | "preventDefault"> & { button?: number }

/*
 * Small helpers the blocks and screens share. No React in here, so a server
 * component can import them too.
 *
 * The type stands above this on purpose: the shadcn CLI drops a comment on the
 * first line of a file.
 */

/** "Jo Rivera" to "JR". The first and the last word, so a middle name does not show. */
export function initials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const picked = words.length > 1 ? [words[0], words[words.length - 1]] : words
  return picked
    .map((word) => Array.from(word)[0] ?? "")
    .join("")
    .toUpperCase()
}

/**
 * For the onClick of a link: hands a plain click to your router and leaves the
 * ones that open a new tab, a new window or a download to the browser. With no
 * router it does nothing, and the link works as a link.
 */
export function followLink(event: LinkClick, href: string, onNavigate?: (href: string) => void) {
  if (!onNavigate || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  onNavigate(href)
}

/** What a callback may answer when it could not do its job, as a Next server action does. */
export type ActionError = { error: string }

/**
 * What a callback that only saves may answer. It failed when it throws, or
 * answers `{ error: "Say why" }`. Any other answer means it worked, so
 * `(id) => toast("Removed")` and `(id) => api.delete(id)` both fit. An `error`
 * that is not a text, such as the one Supabase answers, is a failure too.
 */
export type SaveAnswer = unknown

export type Attempt<T> = { ok: true; value: T } | { ok: false; message: string }

/**
 * Runs a callback the app gave. Every block reads failure the same way: the
 * callback throws, or it answers `{ error: "Say why" }`. The words of a thrown
 * error stay out of the page, because they are written for a log, so the
 * reader gets `fallback` instead.
 */
export async function attempt<T>(run: () => T | Promise<T>, fallback: string): Promise<Attempt<Exclude<T, ActionError>>> {
  try {
    const value = await run()
    if (typeof value === "object" && value !== null && "error" in value && value.error) return { ok: false, message: typeof value.error === "string" ? value.error : fallback }
    return { ok: true, value: value as Exclude<T, ActionError> }
  } catch {
    return { ok: false, message: fallback }
  }
}

let made = 0

/**
 * An id for something that has no id from the server yet. It works on plain
 * http too, where the browser has no crypto.randomUUID.
 */
export function newId(prefix = "new") {
  made += 1
  return `${prefix}-${Date.now().toString(36)}-${made.toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

/*
 * Making a formatter takes about a hundred times as long as using one, so each
 * is made once and kept. A server may see any language and currency, so the
 * list starts over at 100.
 */
const formats = new Map<string, Intl.NumberFormat>()

function moneyFormat(locale: string, currency: string, options: Intl.NumberFormatOptions = {}) {
  const key = `${locale} ${currency} ${JSON.stringify(options)}`
  let format = formats.get(key)
  if (!format) {
    format = new Intl.NumberFormat(locale, { style: "currency", currency, ...options })
    if (formats.size >= 100) formats.clear()
    formats.set(key, format)
  }
  return format
}

const units = new Map<string, number>()

/**
 * How many of a currency's smallest unit make one: 100 for USD, 1 for JPY,
 * 1000 for KWD. Payment providers send amounts in that unit.
 */
export function minorUnits(currency: string) {
  let unit = units.get(currency)
  if (!unit) {
    unit = 10 ** (moneyFormat("en-US", currency).resolvedOptions().maximumFractionDigits ?? 2)
    if (units.size >= 100) units.clear()
    units.set(currency, unit)
  }
  return unit
}

/** An amount in the smallest unit, as money: 4800 is $48 in USD and ¥4,800 in JPY. Pass options such as `notation`. */
export function money(amount: number, currency: string, options: Intl.NumberFormatOptions & { locale?: string } = {}) {
  const { locale = "en-US", ...format } = options
  return moneyFormat(locale, currency, { ...(format.notation === "compact" && { minimumFractionDigits: 0 }), ...format }).format(amount / minorUnits(currency))
}

/** The day on the reader's own calendar as yyyy-mm-dd. toISOString gives the day in UTC, which is yesterday in Manila until 8 AM. */
export function localDay(date: Date = new Date()) {
  const two = (n: number) => String(n).padStart(2, "0")
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`
}

/** Formats a date, or gives `fallback` for one that is missing or not a date. Intl throws on those and takes the page down. */
export function formatDate(value: Date | string | number | null | undefined, format: Intl.DateTimeFormat, fallback = "") {
  if (value === null || value === undefined || value === "") return fallback
  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? fallback : format.format(date)
}

/** The list with the item at its end, unless fresh data from the server brought it first. */
export function addOnce<T extends { id: string }>(list: T[], item: T) {
  return list.some((other) => other.id === item.id) ? list : [...list, item]
}

type Said = { id: string; who: string; text?: string; issue?: string }

/**
 * Adds a comment your server has saved, unless fresh data brought it while it
 * was being sent. With `hasId` the answer held its id, and that tells. Without
 * it, it is one more of the same words by the same person than in `before`.
 */
export function addSent<T extends Said>(list: T[], sent: T, before: T[], hasId: boolean) {
  if (hasId) return addOnce(list, sent)
  const same = (all: T[]) => all.filter((c) => c.who === sent.who && c.text === sent.text && (!sent.issue || c.issue === sent.issue)).length
  return same(list) > same(before) ? list : addOnce(list, sent)
}
