"use client"

import * as React from "react"

import { useFollowed } from "@/lib/block-hooks"
import { attempt, type ActionError } from "@/lib/block-utils"
import { Card, CardDescription, CardHeader } from "@/components/ui/card"
import { FieldError } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"

type Setting = { id: string; label: string; hint?: string } & (
  | { type: "switch"; value: boolean }
  | { type: "select"; value: string; options: { value: string; label: string }[] }
  | { type: "text"; value: string; placeholder?: string; required?: boolean }
)
type Save = (id: string, value: string | boolean) => Promise<ActionError | void> | ActionError | void

/*
 * One card of settings. Each row saves on its own, so there is no save
 * button to miss. A switch and a select save at once. Text saves on Enter or
 * when you leave the field, and Escape puts the old text back. With no
 * settings there is no card, so nothing is said while they load.
 */
function SettingsGroup({
  title = "Settings",
  description = "Changes save as you make them.",
  settings = [],
  onSave,
  className,
}: {
  title?: React.ReactNode
  description?: React.ReactNode
  /** The rows. A row follows a new value you pass, as soon as it is not saving. */
  settings?: Setting[]
  /** Called with the row's id and its new value. If it throws or answers `{ error }`, the row goes back and says so. Leave out and the rows can only be read. */
  onSave?: Save
  className?: string
}) {
  if (settings.length === 0) return null

  return (
    <Card className={className}>
      <CardHeader>
        <h2 className="col-start-1 text-[15px] leading-snug font-semibold tracking-[-0.01em]">{title}</h2>
        {onSave && description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <div className="-my-4 divide-y divide-line">
        {settings.map((setting) => (
          <SettingRow key={setting.id} setting={setting} onSave={onSave} />
        ))}
      </div>
    </Card>
  )
}

function SettingRow({ setting, onSave }: { setting: Setting; onSave?: Save }) {
  const [saving, setSaving] = React.useState(false)
  const [value, setValue] = useFollowed<string | boolean>(setting.value, saving)
  /* What is in a text field and not saved yet. */
  const [draft, setDraft] = React.useState<string | null>(null)
  const [error, setError] = React.useState("")
  const running = React.useRef(false)
  /* The newest change made while another one is saving. */
  const waiting = React.useRef<{ value: string | boolean } | null>(null)
  const id = React.useId()
  const described = [setting.hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined

  /* One save at a time, so they arrive in order. The control stays enabled, so the keyboard keeps its place. */
  async function save(next: string | boolean) {
    if (!onSave || next === value) return
    setValue(next)
    setError("")
    if (running.current) {
      waiting.current = { value: next }
      return
    }
    running.current = true
    setSaving(true)
    let saved = value
    let goal = next
    let problem = ""
    while (goal !== saved) {
      const result = await attempt(() => onSave(setting.id, goal), "It was not saved, so it is back to what it was. Try again.")
      problem = result.ok ? "" : result.message
      if (result.ok) saved = goal
      goal = saved
      if (waiting.current) {
        goal = waiting.current.value
        /* The change that failed is not the one they want any more. */
        problem = ""
        waiting.current = null
      }
    }
    running.current = false
    setValue(saved)
    setError(problem)
    setSaving(false)
  }

  function saveDraft() {
    if (draft === null || setting.type !== "text") return
    setDraft(null)
    const next = draft.trim()
    if (next || !setting.required) save(next)
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 py-4">
      <div className="min-w-0 flex-1 basis-44">
        <label htmlFor={id} className="font-medium">
          {setting.label}
        </label>
        {setting.hint && (
          <p id={`${id}-hint`} className="mt-0.5 text-[13px] leading-snug text-ink-2">
            {setting.hint}
          </p>
        )}
        <FieldError id={`${id}-error`} className="mt-1">
          {error}
        </FieldError>
      </div>
      <div className="flex items-center gap-2.5 max-sm:has-[input,[role=combobox]]:w-full">
        {saving && <Spinner className="size-3.5 text-ink-3" label="Saving" />}
        {setting.type === "switch" && (
          <Switch id={id} checked={value === true} disabled={!onSave} onCheckedChange={save} aria-describedby={described} />
        )}
        {setting.type === "select" && (
          <Select value={String(value)} disabled={!onSave} onValueChange={save}>
            <SelectTrigger id={id} aria-describedby={described} className="w-full sm:w-52">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {setting.options.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        {setting.type === "text" && (
          <Input
            id={id}
            value={draft ?? String(value)}
            placeholder={setting.placeholder}
            readOnly={!onSave}
            aria-describedby={described}
            className="w-full sm:w-52"
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return
              if (event.key === "Enter") saveDraft()
              if (event.key === "Escape") setDraft(null)
            }}
            onBlur={saveDraft}
          />
        )}
      </div>
    </div>
  )
}

export { SettingsGroup, type Setting }
