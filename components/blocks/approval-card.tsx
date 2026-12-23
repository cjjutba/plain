"use client"

import * as React from "react"

import { CheckIcon } from "@/components/icons/check"
import { XIcon } from "@/components/icons/x"
import { attempt, type SaveAnswer } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { FieldError } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"

type Decision = "allowed" | "denied"

/* A command longer than this starts folded, and has to be opened before it can be allowed. */
const MAX_LINES = 12
const MAX_LENGTH = 900

/*
 * An agent stops and asks before it does something. The card says what will
 * happen in full, so nobody approves a summary: a long command has to be
 * opened first, and characters that do not show are marked. Once answered it
 * folds to one line that stays in the thread as a record.
 */
function ApprovalCard({
  title,
  description,
  details = [],
  command,
  allowLabel = "Allow",
  denyLabel = "Don't allow",
  alwaysLabel,
  destructive = false,
  decision,
  onDecide,
  className,
}: {
  /** The question, about this one action: "Send this email?" */
  title: string
  description?: React.ReactNode
  /** What it will act on, as label and value. */
  details?: { label: string; value: React.ReactNode }[]
  /** The exact command or query, when there is one. */
  command?: string
  /** Say what the button does. "Send email", not "OK". */
  allowLabel?: string
  denyLabel?: string
  /** The words beside a checkbox that skips the question next time. Leave out to hide it. */
  alwaysLabel?: string
  /** Makes the button red. Use it when the action can't be undone. */
  destructive?: boolean
  /** An answer saved earlier. */
  decision?: Decision
  /** Save the answer. If it throws or answers `{ error }`, the card stays open and says so. Without it there are no buttons. */
  onDecide?: (decision: Decision, always: boolean) => SaveAnswer
  className?: string
}) {
  const [own, setOwn] = React.useState<Decision | null>(null)
  const [pending, setPending] = React.useState<Decision | null>(null)
  const [always, setAlways] = React.useState(false)
  const [error, setError] = React.useState("")
  const [opened, setOpened] = React.useState(false)
  const answered = decision ?? own
  const id = React.useId()
  const line = React.useRef<HTMLParagraphElement>(null)
  /* Set while an answer from this card is on its way. */
  const pressed = React.useRef(false)

  const long = isLong(command)
  const folded = long && !opened
  const hidden =
    hasHidden(command, true) || [title, description, ...details.flatMap((detail) => [detail.label, detail.value])].some((text) => hasHidden(text))

  /* The buttons are gone once it is answered. Their focus goes to the line, unless you have moved on. */
  React.useLayoutEffect(() => {
    if (!answered || !pressed.current) return
    pressed.current = false
    if (!document.activeElement || document.activeElement === document.body) line.current?.focus()
  }, [answered])

  async function decide(next: Decision) {
    if (pending || !onDecide || (next === "allowed" && folded)) return
    pressed.current = true
    setPending(next)
    setError("")
    const done = await attempt(() => onDecide(next, next === "allowed" && always), "Your answer was not saved. Try again.")
    if (done.ok) setOwn(next)
    else {
      pressed.current = false
      setError(done.message)
    }
    setPending(null)
  }

  if (answered) {
    const Icon = answered === "allowed" ? CheckIcon : XIcon
    return (
      <p
        ref={line}
        role="status"
        tabIndex={-1}
        className={cn(
          "flex min-w-0 items-center gap-2.5 rounded-xl border border-line px-3.5 py-2.5 text-[length:var(--fs-ui)] text-ink-2 animate-in fade-in-0 duration-(--motion-base) focus-ring",
          className
        )}
      >
        <Icon aria-hidden className={cn("size-4 shrink-0", answered === "allowed" ? "text-ok-ink" : "text-ink-3")} />
        <span className="min-w-0">
          <span className="font-medium text-ink">{answered === "allowed" ? "Allowed" : "Not allowed"}</span>
          {": "}
          <Plainly>{title.replace(/\?$/, "")}</Plainly>
        </span>
      </p>
    )
  }

  return (
    <Card role="group" aria-labelledby={`${id}-title`} className={cn("gap-4", className)}>
      <CardHeader>
        <CardTitle level={2} id={`${id}-title`}>
          <Plainly>{title}</Plainly>
        </CardTitle>
        {description && (
          <CardDescription>
            <Plainly>{description}</Plainly>
          </CardDescription>
        )}
      </CardHeader>

      {details.length > 0 && (
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-1.5">
          {details.map((detail, n) => (
            <React.Fragment key={n}>
              <dt className="text-ink-2">
                <Plainly>{detail.label}</Plainly>
              </dt>
              <dd className="break-words whitespace-pre-wrap">
                <Plainly>{detail.value}</Plainly>
              </dd>
            </React.Fragment>
          ))}
        </dl>
      )}
      {command && (
        <div className="overflow-hidden rounded-xl bg-fill">
          {/* No scroll box: what does not show says so, right below. */}
          <pre id={`${id}-command`} dir="ltr" className="px-3.5 py-2.5 font-mono text-[12.5px] leading-relaxed break-words whitespace-pre-wrap">
            <Plainly exact>{folded ? firstPart(command) : command}</Plainly>
          </pre>
          {long && (
            <div className="border-t border-line px-1.5 py-1.5">
              <Button variant="ghost" size="sm" aria-expanded={opened} aria-controls={`${id}-command`} onClick={() => setOpened(!opened)}>
                {opened ? "Show less" : `Show the rest, ${restOf(command)} more`}
              </Button>
            </div>
          )}
        </div>
      )}
      {hidden && <p className="text-[13px] text-warn-ink">This has characters that do not show. Each one is marked with its code.</p>}

      <FieldError>{error}</FieldError>

      {onDecide && (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          {alwaysLabel ? (
            <label className="flex items-center gap-2.5 text-ink-2">
              <Checkbox checked={always} onCheckedChange={(next) => setAlways(next === true)} />
              {alwaysLabel}
            </label>
          ) : null}
          {folded && <p className="text-[13px] text-ink-2">Open the whole command before you allow it.</p>}
          <div className="ms-auto flex flex-wrap justify-end gap-2">
            {/* Not disabled while an answer is saved, or the keyboard would lose its place. */}
            <Button variant="outline" aria-disabled={pending !== null} onClick={() => decide("denied")} className="aria-disabled:opacity-45">
              {pending === "denied" && <Spinner />}
              {denyLabel}
            </Button>
            <Button
              variant={destructive ? "destructive" : "default"}
              disabled={folded}
              aria-disabled={pending !== null}
              onClick={() => decide("allowed")}
              className="aria-disabled:opacity-45"
            >
              {pending === "allowed" && <Spinner />}
              {allowLabel}
            </Button>
          </div>
        </div>
      )}
    </Card>
  )
}

const isLong = (command = "") => command.split("\n").length > MAX_LINES || command.length > MAX_LENGTH

/** What shows while it is folded. A cut inside an emoji takes its loose end off too, which would be marked as a hidden character. */
function firstPart(command: string) {
  const lines = command.split("\n").slice(0, MAX_LINES).join("\n").replace(/\r$/, "")
  return lines.length > MAX_LENGTH ? lines.slice(0, MAX_LENGTH).replace(/[\u200d\ufe0f\ud800-\udbff\r]+$/, "") : lines
}

/** "36 lines", or the characters when it is one long line. */
function restOf(command: string) {
  const shown = firstPart(command)
  const lines = command.split("\n").length - shown.split("\n").length
  const letters = command.length - shown.length
  return lines > 0 ? `${lines} ${lines === 1 ? "line" : "lines"}` : `${letters} characters`
}

/*
 * Characters that draw nothing, or that turn the text around them: control and
 * format characters, the ones Unicode says to ignore when drawing, and the
 * blank cells of braille and a few other scripts. With one of them a command can
 * read as something it is not.
 */
const HIDDEN = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}\p{Default_Ignorable_Code_Point}\u2800\u{13441}\u{13442}\u{16fe4}\u{1d159}]/u
/*
 * In a command a wide or a hard space counts too, and so does a character no
 * font has to draw: one that is private, broken or in no Unicode version this
 * browser knows. In a sentence they are normal: "9:00 AM" often holds a hard space.
 */
const HIDDEN_OR_SPACE = new RegExp(`${HIDDEN.source}|(?! )\\p{Zs}|\\p{C}`, "u")

/* Persian and Hindi, among others, spell words with the two joiners. In these scripts nobody does, so there they are odd. */
const WITH_JOINERS = /(?![\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}])[\p{L}\p{M}]/u

/** The text cut at each hidden character. New lines, tabs, the parts of an emoji, and joiners inside a word of a sentence are left alone. */
function cut(text: string, exact = false) {
  const odd = exact ? HIDDEN_OR_SPACE : HIDDEN
  const parts: { text: string; code?: string }[] = [{ text: "" }]
  const letters = Array.from(text)
  letters.forEach((letter, n) => {
    const [before, after] = [letters[n - 1] ?? "", letters[n + 1] ?? ""]
    const fine =
      !odd.test(letter) ||
      letter === "\n" ||
      letter === "\t" ||
      (letter === "\r" && after === "\n") ||
      (letter === "\u200d" && /[\p{Extended_Pictographic}\p{Emoji_Modifier}\ufe0f]/u.test(before) && /\p{Extended_Pictographic}/u.test(after)) ||
      (letter === "\ufe0f" && (/\p{Extended_Pictographic}/u.test(before) || (/[0-9#*]/.test(before) && after === "\u20e3"))) ||
      (!exact && /[\u200c\u200d]/.test(letter) && WITH_JOINERS.test(before) && WITH_JOINERS.test(after))
    if (fine) parts[parts.length - 1].text += letter
    else parts.push({ text: letter, code: `U+${letter.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0")}` }, { text: "" })
  })
  return parts
}

const hasHidden = (value: React.ReactNode, exact?: boolean) => typeof value === "string" && cut(value, exact).some((part) => part.code)

/** Text with its hidden characters drawn as their codes. Anything that is not text is drawn as it is. */
function Plainly({ exact, children }: { exact?: boolean; children: React.ReactNode }) {
  if (typeof children !== "string") return children
  return cut(children, exact).map((part, n) =>
    part.code ? (
      <span key={n} className="mx-0.5 rounded-[4px] bg-warn/14 px-1 font-mono text-[0.85em] text-warn-ink">
        {part.code}
      </span>
    ) : (
      part.text
    )
  )
}

export { ApprovalCard, type Decision }
