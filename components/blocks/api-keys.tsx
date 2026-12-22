"use client"

import * as React from "react"

import { useFollowed } from "@/lib/block-hooks"
import { attempt, formatDate, type ActionError } from "@/lib/block-utils"
import { KeyIcon } from "@/components/icons/key"
import { PlusIcon } from "@/components/icons/plus"
import { TrashIcon } from "@/components/icons/trash"
import { cn } from "@/lib/utils"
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
import { Card, CardAction, CardDescription, CardHeader } from "@/components/ui/card"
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
  created?: string
  lastUsed?: string | null
}

/* One empty list, so a missing prop is the same value on every render. */
const NONE: ApiKey[] = []

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })

/*
 * Make, copy and revoke API keys. The whole key is on screen once, right
 * after it is made. That dialog closes only from its button, so nobody loses
 * the key to a stray click. Then the block forgets it.
 */
function ApiKeys({
  defaultKeys = NONE,
  description = "Treat a key like a password. Keep it out of your code.",
  onCreate,
  onRevoke,
  className,
}: {
  /** The list. New data you pass shows as soon as nothing is being saved. */
  defaultKeys?: ApiKey[]
  /** One line under the title. Say here what a key may do. */
  description?: React.ReactNode
  /** Make the key on your server and return it with the whole secret. Leave out and nobody can make one. */
  onCreate?: (name: string) => Promise<{ key: ApiKey; secret: string } | ActionError>
  /** Leave out and nobody can revoke one. If it throws or answers `{ error }`, the key stays and the dialog says so. */
  onRevoke?: (id: string) => Promise<ActionError | void> | ActionError | void
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const [secret, setSecret] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const [keys, setKeys] = useFollowed(defaultKeys, pending)
  const [error, setError] = React.useState("")
  const [leaving, setLeaving] = React.useState<ApiKey | null>(null)
  const [confirming, setConfirming] = React.useState(false)
  const [failed, setFailed] = React.useState("")
  const card = React.useRef<HTMLDivElement>(null)
  /* The key whose button takes the focus once the revoke dialog is gone. */
  const nextFocus = React.useRef("")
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
    if (!onCreate || pending) return
    setPending(true)
    const made = await attempt(() => onCreate(name), "The key was not made. Try again.")
    setPending(false)
    if (!made.ok) return setError(made.message)
    setKeys((all) => [made.value.key, ...all.filter((k) => k.id !== made.value.key.id)])
    setSecret(made.value.secret)
  }

  async function revoke(event: React.MouseEvent) {
    /* The dialog waits for the answer, so nobody thinks a key is dead that is not. */
    event.preventDefault()
    if (!leaving || !onRevoke || pending) return
    setFailed("")
    setPending(true)
    const result = await attempt(() => onRevoke(leaving.id), `${leaving.name} was not revoked and still works. Try again.`)
    setPending(false)
    if (!result.ok) return setFailed(result.message)
    const at = keys.findIndex((k) => k.id === leaving.id)
    nextFocus.current = (keys[at + 1] ?? keys[at - 1])?.id ?? ""
    setKeys((all) => all.filter((k) => k.id !== leaving.id))
    setConfirming(false)
  }

  /* The button that opened the dialog may be gone with its row, so the next one takes the focus. */
  function refocus(event: Event) {
    event.preventDefault()
    const row = card.current?.querySelector<HTMLElement>(`[data-key="${CSS.escape(nextFocus.current)}"]`)
    ;(row ?? card.current?.querySelector<HTMLElement>("[data-new-key]") ?? card.current)?.focus()
  }

  return (
    <Card ref={card} tabIndex={-1} className={cn("outline-none", className)}>
      <CardHeader>
        <h2 className="col-start-1 text-[15px] leading-snug font-semibold tracking-[-0.01em]">API keys</h2>
        {description && <CardDescription>{description}</CardDescription>}
        {onCreate && (
          <CardAction>
            <Button data-new-key onClick={start}>
              <PlusIcon />
              New key
            </Button>
          </CardAction>
        )}
      </CardHeader>

      {keys.length === 0 ? (
        <EmptyState className="py-6">
          <EmptyStateIcon>
            <KeyIcon />
          </EmptyStateIcon>
          <EmptyStateTitle>No keys yet</EmptyStateTitle>
          {onCreate && <EmptyStateDescription>Make one to call the API from your own code.</EmptyStateDescription>}
        </EmptyState>
      ) : (
        <ul aria-label="API keys" className="-my-3 divide-y divide-line">
          {keys.map((key) => (
            <li key={key.id} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1 leading-snug">
                <p className="truncate font-medium">{key.name}</p>
                <p className="text-[13px] text-ink-2">
                  {key.lastUsed ? `Last used ${formatDate(key.lastUsed, day, "at an unknown time")}` : "Never used"}
                  {key.created && <span className="max-sm:hidden">, made {formatDate(key.created, day, "at an unknown time")}</span>}
                </p>
              </div>
              <span className="font-mono text-[12.5px] text-ink-2">
                <span aria-hidden>••••{key.last4}</span>
                <span className="sr-only">Ends in {key.last4}</span>
              </span>
              {onRevoke && (
                <Button
                  data-key={key.id}
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Revoke ${key.name}`}
                  onClick={() => {
                    nextFocus.current = key.id
                    setLeaving(key)
                    setFailed("")
                    setConfirming(true)
                  }}
                >
                  <TrashIcon />
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}

      <Dialog open={open} onOpenChange={(next) => !pending && setOpen(next)}>
        <DialogContent
          showCloseButton={!secret}
          onEscapeKeyDown={(event) => secret && event.preventDefault()}
          onInteractOutside={(event) => secret && event.preventDefault()}
          onCloseAutoFocus={(event) => {
            /* Once the dialog is gone the key is nowhere on the page. */
            setSecret("")
            event.preventDefault()
            card.current?.querySelector<HTMLElement>("[data-new-key]")?.focus()
          }}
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
      <AlertDialog open={confirming} onOpenChange={(next) => !pending && setConfirming(next)}>
        <AlertDialogContent onCloseAutoFocus={refocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>Revoke {leaving?.name}?</AlertDialogTitle>
            <AlertDialogDescription>
              Anything that uses it stops working right away. This can&apos;t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <FieldError>{failed}</FieldError>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={pending}>Cancel</AlertDialogCancel>
            <AlertDialogAction variant="destructive" disabled={pending} onClick={revoke}>
              {pending && <Spinner />}
              Revoke
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}

export { ApiKeys, type ApiKey }
