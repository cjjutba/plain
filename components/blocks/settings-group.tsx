"use client"

import * as React from "react"

import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/components/ui/toast"

type Setting = { id: string; label: string; hint?: string } & (
  | { type: "switch"; value: boolean }
  | { type: "select"; value: string; options: { value: string; label: string }[] }
  | { type: "text"; value: string; placeholder?: string; required?: boolean }
)

/* Sample data. Pass your own through `settings`. */
const SAMPLE: Setting[] = [
  { id: "name", type: "text", label: "Workspace name", hint: "Shown to everyone you invite.", value: "Acme", required: true },
  {
    id: "week",
    type: "select",
    label: "Week starts on",
    value: "monday",
    options: [
      { value: "monday", label: "Monday" },
      { value: "sunday", label: "Sunday" },
      { value: "saturday", label: "Saturday" },
    ],
  },
  { id: "digest", type: "switch", label: "Weekly digest", hint: "A summary by email every Monday.", value: true },
  { id: "mentions", type: "switch", label: "Mentions", hint: "Email me when someone mentions me.", value: true },
  { id: "news", type: "switch", label: "Product news", hint: "New features, about once a month.", value: false },
]

/*
 * One card of settings. Each row saves on its own, so there is no save
 * button to miss. A switch and a select save at once. Text saves on Enter or
 * when you leave the field, and Escape puts the old text back.
 */
function SettingsGroup({
  title = "Workspace",
  description = "Changes save as you make them.",
  settings = SAMPLE,
  onSave,
  className,
}: {
  title?: React.ReactNode
  description?: React.ReactNode
  settings?: Setting[]
  /** Called with the row's id and its new value. If it throws, the row goes back. */
  onSave?: (id: string, value: string | boolean) => Promise<void> | void
  className?: string
}) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <div className="-my-4 divide-y divide-line">
        {settings.map((setting) => (
          <SettingRow key={setting.id} setting={setting} onSave={onSave} />
        ))}
      </div>
    </Card>
  )
}

function SettingRow({
  setting,
  onSave,
}: {
  setting: Setting
  onSave?: (id: string, value: string | boolean) => Promise<void> | void
}) {
  const [value, setValue] = React.useState<string | boolean>(setting.value)
  const [saving, setSaving] = React.useState(false)
  const id = React.useId()
  const described = setting.hint ? `${id}-hint` : undefined

  async function save(next: string | boolean) {
    const before = value
    /* One save at a time. The control stays enabled, so the keyboard keeps its place. */
    if (saving || next === before) return
    setValue(next)
    setSaving(true)
    try {
      await onSave?.(setting.id, next)
    } catch {
      setValue(before)
      toast.error(`${setting.label} was not saved`, { description: "It is back to what it was. Try again." })
    }
    setSaving(false)
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 py-4">
      <div className="min-w-0 flex-1 basis-44">
        <label htmlFor={id} className="font-medium">
          {setting.label}
        </label>
        {setting.hint && (
          <p id={described} className="mt-0.5 text-[13px] leading-snug text-ink-2">
            {setting.hint}
          </p>
        )}
      </div>
      <div className="flex items-center gap-2.5 max-sm:has-[input,[role=combobox]]:w-full">
        {saving && <Spinner className="size-3.5 text-ink-3" label="Saving" />}
        {setting.type === "switch" && (
          <Switch
            id={id}
            checked={value === true}
            onCheckedChange={save}
            aria-describedby={described}
          />
        )}
        {setting.type === "select" && (
          <Select value={String(value)} onValueChange={save}>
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
            /* Starts over from the saved text when a save is turned down. */
            key={String(value)}
            id={id}
            defaultValue={String(value)}
            placeholder={setting.placeholder}
            readOnly={saving}
            aria-describedby={described}
            className="w-full sm:w-52"
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return
              if (event.key === "Escape") event.currentTarget.value = String(value)
              if (event.key === "Enter" || event.key === "Escape") event.currentTarget.blur()
            }}
            onBlur={(event) => {
              const next = event.currentTarget.value.trim()
              if (setting.required && !next) event.currentTarget.value = String(value)
              else save(next)
            }}
          />
        )}
      </div>
    </div>
  )
}

export { SettingsGroup, type Setting }
