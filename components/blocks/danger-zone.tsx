"use client"

import * as React from "react"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

type DangerAction = {
  id: string
  title: string
  /** What happens, and whether it can be undone. */
  text: string
  /** The words on both buttons: "Delete workspace". */
  button: string
  /** The question in the dialog. */
  question: string
  /** Has to be typed before the button works. For what can't be undone. */
  confirm?: string
}

/* Sample data. Pass your own through `actions`. */
const SAMPLE: DangerAction[] = [
  { id: "transfer", title: "Transfer ownership", text: "Make someone else the owner. You stay on as an admin.", button: "Transfer", question: "Transfer this workspace?" },
  { id: "leave", title: "Leave the workspace", text: "You lose access until someone invites you again.", button: "Leave", question: "Leave this workspace?" },
  { id: "delete", title: "Delete the workspace", text: "Deletes every project, file and invoice for all members. This can't be undone.", button: "Delete workspace", question: "Delete Acme?", confirm: "acme" },
]

/*
 * The actions people should not press by accident, at the end of a settings
 * page. Each one asks first. The ones that can't be undone also ask for the
 * name, so the hand has to slow down.
 */
function DangerZone({
  actions = SAMPLE,
  onConfirm,
  className,
}: {
  actions?: DangerAction[]
  /** Do it. The dialog waits. If it throws, the dialog stays and says so. */
  onConfirm: (id: string) => Promise<void> | void
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  /* Stays set while the dialog closes, so the text does not change on the way out. */
  const [action, setAction] = React.useState<DangerAction | null>(null)
  const [typed, setTyped] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")
  const id = React.useId()

  const ready = !action?.confirm || typed.trim() === action.confirm

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (!action || !ready || pending) return
    setPending(true)
    setError("")
    try {
      await onConfirm(action.id)
      setOpen(false)
    } catch {
      setError("That did not work, and nothing has changed. Try again.")
    }
    setPending(false)
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Danger zone</CardTitle>
        <CardDescription>Each of these asks before it does anything.</CardDescription>
      </CardHeader>

      <ul className="-my-4 divide-y divide-line">
        {actions.map((a) => (
          <li key={a.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4">
            <div className="min-w-0 flex-1 basis-52">
              <p className="font-medium">{a.title}</p>
              <p className="mt-0.5 text-[13px] leading-snug text-pretty text-ink-2">{a.text}</p>
            </div>
            <Button
              variant={a.confirm ? "destructive" : "outline"}
              onClick={() => {
                setAction(a)
                setTyped("")
                setError("")
                setOpen(true)
              }}
            >
              {a.button}
            </Button>
          </li>
        ))}
      </ul>

      <AlertDialog open={open} onOpenChange={(next) => !pending && setOpen(next)}>
        <AlertDialogContent>
          <form onSubmit={submit} className="grid gap-5">
            <AlertDialogHeader>
              <AlertDialogTitle>{action?.question}</AlertDialogTitle>
              <AlertDialogDescription>{action?.text}</AlertDialogDescription>
            </AlertDialogHeader>
            {action?.confirm && (
              <Field>
                <FieldLabel htmlFor={`${id}-confirm`} className="block leading-relaxed">
                  Type <span className="font-mono text-[0.93em]">{action.confirm}</span> to confirm
                </FieldLabel>
                <Input
                  id={`${id}-confirm`}
                  value={typed}
                  onChange={(event) => setTyped(event.target.value)}
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                />
              </Field>
            )}
            <FieldError>{error}</FieldError>
            <AlertDialogFooter>
              <AlertDialogCancel type="button" disabled={pending}>
                Cancel
              </AlertDialogCancel>
              <Button type="submit" variant="destructive" disabled={!ready || pending}>
                {pending && <Spinner />}
                {action?.button}
              </Button>
            </AlertDialogFooter>
          </form>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}

export { DangerZone, type DangerAction }
