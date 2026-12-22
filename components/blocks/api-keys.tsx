"use client"

import * as React from "react"

import { KeyIcon } from "@/components/icons/key"
import { PlusIcon } from "@/components/icons/plus"
import { TrashIcon } from "@/components/icons/trash"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CopyButton } from "@/components/ui/copy-button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from "@/components/ui/empty-state"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

type ApiKey = {
  id: string
  name: string
  /** The end of the key, enough to tell two apart. Never send the whole key back. */
  last4: string
  /** ISO dates. */
  created: string
  lastUsed?: string
}

/* Sample data. Pass your own through `defaultKeys`. */
const SAMPLE: ApiKey[] = [
  { id: "1", name: "Production", last4: "9f3a", created: "2026-08-02", lastUsed: "2026-12-21" },
  { id: "2", name: "Staging", last4: "c41e", created: "2026-10-17", lastUsed: "2026-12-19" },
  { id: "3", name: "Import script", last4: "07bd", created: "2026-12-09" },
]

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })

/*
 * Make, copy and revoke API keys. The whole key is on screen once, right
 * after it is made. That dialog closes only from its button, so nobody loses
 * the key to a stray click.
 */
function ApiKeys({
  defaultKeys = SAMPLE,
  onCreate,
  onRevoke,
  className,
}: {
  defaultKeys?: ApiKey[]
  /** Make the key on your server and return it with the whole secret. */
  onCreate: (name: string) => Promise<{ key: ApiKey; secret: string }>
  onRevoke?: (id: string) => Promise<void> | void
  className?: string
}) {
  const [keys, setKeys] = React.useState(defaultKeys)
  const [open, setOpen] = React.useState(false)
  const [secret, setSecret] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")
  const [leaving, setLeaving] = React.useState<ApiKey | null>(null)
  const [confirming, setConfirming] = React.useState(false)
  const [failed, setFailed] = React.useState("")
  const id = React.useId()

  function start() {
    setSecret("")
    setError("")
    setOpen(true)
  }

  async function create(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = String(new FormData(event.currentTarget).get("name")).trim()
    if (!name) return setError("Give the key a name.")
    setPending(true)
    try {
      const made = await onCreate(name)
      setKeys((all) => [made.key, ...all])
      setSecret(made.secret)
    } catch {
      setError("The key was not made. Try again.")
    }
    setPending(false)
  }

  async function revoke() {
    if (!leaving) return
    setFailed("")
    try {
      await onRevoke?.(leaving.id)
      setKeys((all) => all.filter((k) => k.id !== leaving.id))
    } catch {
      setFailed(`${leaving.name} was not revoked and still works. Try again.`)
    }
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>API keys</CardTitle>
        <CardDescription>A key can do anything you can. Keep it out of your code.</CardDescription>
        <CardAction>
          <Button onClick={start}>
            <PlusIcon />
            New key
          </Button>
        </CardAction>
      </CardHeader>

      <FieldError>{failed}</FieldError>

      {keys.length === 0 ? (
        <EmptyState className="py-6">
          <EmptyStateIcon>
            <KeyIcon />
          </EmptyStateIcon>
          <EmptyStateTitle>No keys yet</EmptyStateTitle>
          <EmptyStateDescription>Make one to call the API from your own code.</EmptyStateDescription>
        </EmptyState>
      ) : (
        <ul aria-label="API keys" className="-my-3 divide-y divide-line">
          {keys.map((key) => (
            <li key={key.id} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1 leading-snug">
                <p className="truncate font-medium">{key.name}</p>
                <p className="text-[13px] text-ink-2">
                  {key.lastUsed ? `Last used ${day.format(new Date(key.lastUsed))}` : "Never used"}
                  <span className="max-sm:hidden">, made {day.format(new Date(key.created))}</span>
                </p>
              </div>
              <span className="font-mono text-[12.5px] text-ink-2">
                <span aria-hidden>••••{key.last4}</span>
                <span className="sr-only">Ends in {key.last4}</span>
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Revoke ${key.name}`}
                onClick={() => {
                  setLeaving(key)
                  setConfirming(true)
                }}
              >
                <TrashIcon />
              </Button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={open} onOpenChange={(next) => !pending && setOpen(next)}>
        <DialogContent
          showCloseButton={!secret}
          onEscapeKeyDown={(event) => secret && event.preventDefault()}
          onInteractOutside={(event) => secret && event.preventDefault()}
        >
          {secret ? (
            <div className="grid min-w-0 gap-5">
              <DialogHeader>
                <DialogTitle>Copy your key now</DialogTitle>
                <DialogDescription>You won&apos;t see it again. If you lose it, revoke it and make another.</DialogDescription>
              </DialogHeader>
              <div className="flex min-w-0 items-center gap-2 rounded-lg border border-line bg-field p-1.5 pl-3">
                <code className="min-w-0 flex-1 font-mono text-[12.5px] leading-relaxed break-all">{secret}</code>
                <CopyButton value={secret} label="Copy the key" />
              </div>
              <DialogFooter>
                <Button onClick={() => setOpen(false)}>I saved it</Button>
              </DialogFooter>
            </div>
          ) : (
            <form onSubmit={create} className="grid gap-5">
              <DialogHeader>
                <DialogTitle>New API key</DialogTitle>
                <DialogDescription>Name it after where you will use it.</DialogDescription>
              </DialogHeader>
              <Field invalid={!!error}>
                <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
                <Input
                  id={`${id}-name`}
                  name="name"
                  placeholder="Production"
                  autoComplete="off"
                  maxLength={60}
                  aria-invalid={!!error}
                  aria-describedby={error ? `${id}-error` : undefined}
                  onChange={() => setError("")}
                />
                <FieldError id={`${id}-error`}>{error}</FieldError>
              </Field>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="outline" disabled={pending}>
                    Cancel
                  </Button>
                </DialogClose>
                <Button type="submit" disabled={pending}>
                  {pending && <Spinner />}
                  Create key
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* The name stays in `leaving` while the dialog closes, so the text does not change on the way out. */}
      <AlertDialog open={confirming} onOpenChange={setConfirming}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Revoke {leaving?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              Anything that uses it stops working right away. This can&apos;t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={revoke}>
              Revoke
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}

export { ApiKeys, type ApiKey }
