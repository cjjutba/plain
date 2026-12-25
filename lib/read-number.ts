const WHOLE = /^(\d*|\d{1,3}([.,'’\s])(\d{2,3}\2)*\d{3})$/ // The same mark between all thousands. In some places the groups before the last have two digits.

/**
 * Reads a number the way the person who typed it means it: "12,50" and "12.50"
 * are the same, and so are "1.250,00" and "1,250.00". What can't be read is
 * NaN, never another number.
 *
 * One mark followed by exactly three digits is thousands, so "1,250" and
 * "1.250" are both 1250. When the value can have three `decimals` or more, a
 * point is the decimal mark there and only the comma is thousands.
 */
export function readNumber(text: string, decimals = 2) {
  const [, sign, found = "", power = ""] = /^([-−+]?)([\d.,'’\s]+)(e[-+]?\d{1,3})?$/i.exec(text.trim()) ?? []
  const digits = found.trim()
  if (!/\d/.test(digits)) return NaN
  const at = Math.max(digits.lastIndexOf("."), digits.lastIndexOf(","))
  const [head, mark, tail] = at < 0 ? [digits, "", ""] : [digits.slice(0, at), digits[at], digits.slice(at + 1)]
  const isThousands = !!mark && (head.includes(mark) || (!power && /^[1-9]\d{0,2}$/.test(head) && tail.length === 3 && (mark === "," || decimals < 3)))
  const [whole, rest] = isThousands ? [digits, ""] : [head, tail]
  if (!/^\d*$/.test(rest) || !WHOLE.test(whole)) return NaN
  const number = Number(`${whole.replace(/\D/g, "") || 0}.${rest}${power}`)
  return Number.isFinite(number) ? (/[-−]/.test(sign) ? 0 - number : number) : NaN
}

/** The same for a number with a sign or a unit around it, such as "$12.50", "-$5", "1.200 EUR" or "50%". "5k" is not 5, so it is NaN. */
export function readNumberWithUnit(text: string, decimals?: number) {
  const [, start = "", found = "", after = ""] = /^(\D*)(\d(?:.*\d)?)(\D*)$/.exec(text.trim()) ?? []
  /* ".50" and "$.50" start with their mark. The point of "Rs.500" ends a word. */
  const hasMark = /(^|[\s\p{Sc}+−-])[.,]$/u.test(start)
  const digits = hasMark ? start.slice(-1) + found : found
  const sign = /^(?:([-−+]?)[^-−+()]*|[^-−+()]*([-−+])\s*)$/.exec(hasMark ? start.slice(0, -1) : start)
  if (!sign || /[-−+()]/.test(after) || /^\s*([kK]|M|B|[mb]n)$/.test(after)) return NaN
  return readNumber((sign[1] || sign[2] || "") + digits, decimals)
}

/** A number as text for a field, so that `readNumber` gives the same one back: 1.234 gets a 0 at the end, because "1.234" can be a thousand. */
export function writeNumber(value: number | string) {
  return `${value}`.replace(/^-?[1-9]\d{0,2}\.\d{3}$/, "$&0")
}
