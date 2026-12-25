"use client"

import * as React from "react"
import { flushSync } from "react-dom"

import { ask } from "@/lib/block-hooks"
import { attempt, initials, type SaveAnswer } from "@/lib/block-utils"
import { addItem, dropItems, patchItems, useSavedList, type Created } from "@/lib/use-saved-list"
import { cn } from "@/lib/utils"
import { MailIcon } from "@/components/icons/mail"
import { MoreIcon } from "@/components/icons/more"
import { UserMinusIcon } from "@/components/icons/user-minus"
import { UserPlusIcon } from "@/components/icons/user-plus"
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardDescription, CardHeader } from "@/components/ui/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { SearchField } from "@/components/ui/search-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"

type Role = "owner" | "admin" | "member" | "viewer"
type Member = {
  id: string
  email: string
  role: Role
  /** Missing until someone accepts their invite. */
  name?: string
}

const ROLES: { value: Role; label: string }[] = [
  { value: "owner", label: "Owner" },
  { value: "admin", label: "Admin" },
  { value: "member", label: "Member" },
  { value: "viewer", label: "Viewer" },
]

/** How many rows are drawn at first, and added each time someone gets near the end. */
const BATCH = 50

const called = (member: Member) => member.name ?? member.email
/* A role that is not in the list shows in the words your server sent. */
const roleName = (role: string) => ROLES.find((r) => r.value === role)?.label ?? role

/*
 * Who is in a workspace: search, change a role, invite and remove. A change
 * shows right away, and one that is not saved goes back with a line that says
 * so. A person is gone from the list only once your server took them out.
 * Leave a callback out and its control is not there, so someone who may only
 * look sees a plain list. The last owner can't be removed or given another role.
 * Rows are drawn 50 at a time, and more come as someone gets near the end.
 */
function TeamMembers({
  members: controlled,
  defaultMembers,
  onChange,
  onInvite,
  onRoleChange,
  onRemove,
  onResend,
  className,
}: {
  /** The list, when your app keeps it. Change it from onChange, or from the callback of the action. */
  members?: Member[]
  /** The list, when the block keeps it. New data you pass takes its place. */
  defaultMembers?: Member[]
  /** Called with the whole list after a change is saved. */
  onChange?: (members: Member[]) => void
  /** Send the invite. Answer the saved member and their id is used from then on. Until then the id is the email. */
  onInvite?: (member: Member) => Created<Member>
  onRoleChange?: (id: string, role: Role) => SaveAnswer
  /** Remove a member or cancel an invite. The dialog waits for it. */
  onRemove?: (id: string) => SaveAnswer
  onResend?: (id: string) => SaveAnswer
  className?: string
}) {
  const { items: members, change, current } = useSavedList({ items: controlled, defaultItems: defaultMembers, onChange })
  const [query, setQuery] = React.useState("")
  const [leaving, setLeaving] = React.useState<Member | null>(null)
  const [confirming, setConfirming] = React.useState(false)
  const [removing, setRemoving] = React.useState(false)
  const [failed, setFailed] = React.useState("")
  /* What the last change to a row came to, under that row. */
  const [notes, setNotes] = React.useState<Record<string, { bad: boolean; text: string }>>({})
  const card = React.useRef<HTMLDivElement>(null)
  /* The member whose menu button takes the focus once the dialog is gone. */
  const nextFocus = React.useRef("")
  const { room, setRoom, list, more } = useRoom()

  const needle = query.trim().toLowerCase()
  const shown = members.filter((m) => `${m.name ?? ""} ${m.email}`.toLowerCase().includes(needle))
  const owners = members.filter((m) => m.role === "owner" && m.name).length
  const invited = members.filter((m) => !m.name).length

  function note(member: Member, text: string, bad = true) {
    setNotes((all) => ({ ...all, [member.id]: { bad, text } }))
  }

  async function changeRole(member: Member, role: Role) {
    note(member, "")
    const problem = await change({
      ids: [member.id],
      apply: patchItems<Member>([member.id], { role }),
      save: () => onRoleChange?.(member.id, role),
      fallback: "The role was not changed. Try again.",
    })
    /* A newer pick of the same person says what became of it. */
    if (problem && !problem.replaced) note(member, problem.error)
  }

  async function invite(member: Member) {
    let made = member
    const problem = await ask(async () => {
      const answer = await onInvite?.(member)
      if (answer && "id" in answer && answer.id) made = { ...member, ...answer }
      return answer
    }, "The invite was not sent. Try again.")
    if (problem) return problem
    /* You may have added them in the callback, or new data brought them, under an id the answer did not say. */
    const there = made.id === member.id && current().some((m) => m.email.toLowerCase() === member.email.toLowerCase())
    if (!there) await change({ ids: [made.id], apply: addItem(made, true) })
    setQuery("")
    return ""
  }

  async function remove(event: React.MouseEvent) {
    /* The dialog waits for the answer, so nobody thinks someone lost access who did not. */
    event.preventDefault()
    if (!leaving || !onRemove || removing) return
    const at = shown.findIndex((m) => m.id === leaving.id)
    const after = shown[at + 1] ?? shown[at - 1]
    setFailed("")
    setRemoving(true)
    const result = await attempt(
      () => onRemove(leaving.id),
      leaving.name ? `${leaving.name} was not removed and still has access. Try again.` : "The invite was not cancelled and its link still works. Try again."
    )
    setRemoving(false)
    if (!result.ok) return setFailed(result.message)
    nextFocus.current = after?.id ?? ""
    change({ ids: [leaving.id], apply: dropItems([leaving.id]) })
    setConfirming(false)
  }

  async function resend(member: Member) {
    note(member, "")
    const sent = await attempt(() => onResend?.(member.id), "The invite was not sent. Try again.")
    note(member, sent.ok ? "Invite sent again." : sent.message, !sent.ok)
  }

  function askToRemove(member: Member) {
    nextFocus.current = member.id
    setLeaving(member)
    setFailed("")
    setConfirming(true)
  }

  /* What the rows call. It stays the same object, so a change to one row does not draw the others again. */
  const actions = React.useRef({ changeRole, resend, askToRemove })
  React.useLayoutEffect(() => {
    actions.current = { changeRole, resend, askToRemove }
  })

  /* The button that opened the dialog may be gone with its row, so the next one takes the focus. */
  function refocus(event: Event) {
    event.preventDefault()
    const row = card.current?.querySelector<HTMLElement>(`[data-member="${CSS.escape(nextFocus.current)}"]`)
    ;(row ?? card.current?.querySelector<HTMLElement>("[data-invite]") ?? card.current)?.focus()
  }

  return (
    <Card ref={card} tabIndex={-1} className={cn("outline-none", className)}>
      <CardHeader>
        <h2 className="col-start-1 text-[15px] leading-snug font-semibold tracking-[-0.01em]">Members</h2>
        {members.length > 0 && (
          <CardDescription>
            {members.length - invited} in this workspace{invited > 0 && `, ${invited} invited`}
          </CardDescription>
        )}
        {onInvite && (
          <CardAction>
            <InviteDialog taken={members.map((m) => m.email.toLowerCase())} onInvite={invite} />
          </CardAction>
        )}
      </CardHeader>

      {members.length === 0 ? (
        <p className="py-8 text-center text-ink-2">{onInvite ? "Nobody is here yet. Invite the people you work with." : "Nobody is here yet."}</p>
      ) : (
        <SearchField
          value={query}
          onValueChange={(next) => {
            setQuery(next)
            /* The results start at the top again. */
            setRoom(BATCH)
          }}
          placeholder="Search members"
          aria-label="Search members"
        />
      )}

      {shown.length > 0 && (
        <ul
          ref={list}
          aria-label="Members"
          className="-my-2 divide-y divide-line"
          /* Tab goes on to the next person, so they have to be there before it leaves the last row. */
          onFocus={(event) => event.currentTarget.lastElementChild?.contains(event.target) && setRoom((n) => (n < shown.length ? n + BATCH : n))}
        >
          {shown.slice(0, room).map((member, at) => (
            <MemberRow
              key={member.id}
              member={member}
              at={at + 1}
              of={shown.length}
              lastOwner={member.role === "owner" && !!member.name && owners === 1}
              line={notes[member.id]}
              canChange={!!onRoleChange}
              canRemove={!!onRemove}
              canResend={!!onResend}
              actions={actions}
            />
          ))}
        </ul>
      )}
      {shown.length > room && (
        <Button ref={more} variant="ghost" className="justify-self-center" onClick={() => setRoom((n) => n + BATCH)}>
          Show more members
        </Button>
      )}
      {members.length > 0 && shown.length === 0 && <p className="py-6 text-center text-ink-2">{`Nobody matches "${query.trim()}".`}</p>}

      {/* The name stays in `leaving` while the dialog closes, so the text does not change on the way out. */}
      <AlertDialog open={confirming} onOpenChange={(next) => !removing && setConfirming(next)}>
        <AlertDialogContent onCloseAutoFocus={refocus}>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {leaving?.name ? `Remove ${leaving.name}?` : `Cancel the invite to ${leaving?.email}?`}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {leaving?.name
                ? "They lose access to this workspace right away. You can invite them again later."
                : "The link in their email stops working. You can invite them again later."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <FieldError>{failed}</FieldError>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={removing}>{leaving?.name ? "Cancel" : "Keep invite"}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" disabled={removing} onClick={remove}>
              {removing && <Spinner />}
              {leaving?.name ? "Remove" : "Cancel invite"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}

/**
 * How many rows are drawn. `list` goes on the list and `more` on the button
 * under it, which is there while some are not drawn. Scrolling near that button
 * draws more by itself. The button is for who doesn't scroll.
 */
function useRoom() {
  const [room, setRoom] = React.useState(BATCH)
  const list = React.useRef<HTMLUListElement>(null)
  const [button, more] = React.useState<HTMLButtonElement | null>(null)
  const drawn = React.useRef(BATCH)
  const onButton = React.useRef(false)

  React.useEffect(() => {
    if (!button) return
    const focus = () => (onButton.current = true)
    const blur = () => (onButton.current = false)
    /* Paper doesn't scroll, so everyone is drawn before the page is printed. */
    const print = () => flushSync(() => setRoom(Infinity))
    button.addEventListener("focus", focus)
    button.addEventListener("blur", blur)
    window.addEventListener("beforeprint", print)
    return () => {
      button.removeEventListener("focus", focus)
      button.removeEventListener("blur", blur)
      window.removeEventListener("beforeprint", print)
    }
  }, [button])

  /* It looks again after each batch, for a window that is taller than one. */
  React.useEffect(() => {
    if (!button) return
    const grow = () => React.startTransition(() => setRoom((n) => n + BATCH))
    if (typeof IntersectionObserver === "undefined") return grow()
    const near = "800px 0px"
    /* scrollMargin is the same distance inside a box that scrolls by itself. A browser without it draws more at the end of the box. */
    const watch = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && grow(), { rootMargin: near, scrollMargin: near })
    watch.observe(button)
    return () => watch.disconnect()
  }, [button, room])

  /* New rows go above the button, so whoever is on it goes to the first of them and skips nobody. */
  React.useLayoutEffect(() => {
    const row = list.current?.children[drawn.current]
    drawn.current = room
    if (!onButton.current || !(row instanceof HTMLElement)) return
    onButton.current = false
    row.tabIndex = -1
    row.focus()
  }, [room])

  return { room, setRoom, list, more }
}

type Actions = {
  changeRole: (member: Member, role: Role) => void
  resend: (member: Member) => void
  askToRemove: (member: Member) => void
}

const MemberRow = React.memo(function MemberRow({
  member,
  at,
  of,
  lastOwner,
  line,
  canChange,
  canRemove,
  canResend,
  actions,
}: {
  member: Member
  /** Its place in the list and how long that is, because not everyone is drawn. */
  at: number
  of: number
  lastOwner: boolean
  line?: { bad: boolean; text: string }
  canChange: boolean
  canRemove: boolean
  canResend: boolean
  actions: React.RefObject<Actions>
}) {
  const again = !member.name && canResend
  return (
    <li aria-posinset={at} aria-setsize={of} className="focus-ring-inset flex flex-wrap items-center gap-x-3 py-3">
      <Avatar className="max-[360px]:hidden">
        <AvatarFallback>{initials(called(member))}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 leading-snug">
        <p className="truncate font-medium">{called(member)}</p>
        {member.name ? (
          <p className="truncate text-[13px] text-ink-2">{member.email}</p>
        ) : (
          <p className="text-[13px] text-ink-2 sm:hidden">Invited</p>
        )}
      </div>
      {!member.name && (
        <Badge variant="warn" className="hidden sm:inline-flex">
          Invited
        </Badge>
      )}
      {canChange ? (
        <Select value={member.role} onValueChange={(role) => actions.current.changeRole(member, role as Role)} disabled={lastOwner}>
          <SelectTrigger size="sm" aria-label={`Role of ${called(member)}`} className="w-[104px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {ROLES.map((role) => (
              <SelectItem key={role.value} value={role.value}>
                {role.label}
              </SelectItem>
            ))}
            {!ROLES.some((role) => role.value === member.role) && <SelectItem value={member.role}>{member.role}</SelectItem>}
          </SelectContent>
        </Select>
      ) : (
        <span className="text-ink-2">{roleName(member.role)}</span>
      )}
      {(canRemove || again) && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button data-member={member.id} variant="ghost" size="icon-sm" aria-label={`Actions for ${called(member)}`}>
              <MoreIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {again && (
              <DropdownMenuItem onSelect={() => actions.current.resend(member)}>
                <MailIcon />
                Send the invite again
              </DropdownMenuItem>
            )}
            {canRemove && (
              <DropdownMenuItem
                variant="destructive"
                disabled={lastOwner}
                onSelect={() => actions.current.askToRemove(member)}
              >
                <UserMinusIcon />
                {member.name ? "Remove member" : "Cancel invite"}
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      )}
      {line?.text && line.bad && <FieldError className="basis-full pt-2">{line.text}</FieldError>}
      {line?.text && !line.bad && (
        <p role="status" className="basis-full pt-2 text-[13px] text-ink-2">
          {line.text}
        </p>
      )}
    </li>
  )
})

/** Stays open until the invite is out. `onInvite` answers what went wrong, or "". */
function InviteDialog({ taken, onInvite }: { taken: string[]; onInvite: (member: Member) => Promise<string> }) {
  const [open, setOpen] = React.useState(false)
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")
  const id = React.useId()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const data = new FormData(event.currentTarget)
    const email = String(data.get("email")).trim()
    if (taken.includes(email.toLowerCase())) {
      setError("They are already on the list.")
      return
    }
    setPending(true)
    const problem = await onInvite({ id: email, email, role: data.get("role") as Role })
    setPending(false)
    if (problem) setError(problem)
    else setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (pending) return
        setOpen(next)
        setError("")
      }}
    >
      <DialogTrigger asChild>
        <Button data-invite>
          <UserPlusIcon />
          Invite
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={submit} className="grid gap-5">
          <DialogHeader>
            <DialogTitle>Invite someone</DialogTitle>
            <DialogDescription>They get an email with a link to join this workspace.</DialogDescription>
          </DialogHeader>
          <Field invalid={!!error}>
            <FieldLabel htmlFor={`${id}-email`}>Email</FieldLabel>
            <Input
              id={`${id}-email`}
              name="email"
              type="email"
              placeholder="name@company.com"
              autoComplete="off"
              required
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-error` : undefined}
              onChange={() => setError("")}
            />
            <FieldError id={`${id}-error`}>{error}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-role`}>Role</FieldLabel>
            <Select name="role" defaultValue="member">
              <SelectTrigger id={`${id}-role`} className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ROLES.filter((role) => role.value !== "owner").map((role) => (
                  <SelectItem key={role.value} value={role.value}>
                    {role.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={pending}>
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={pending}>
              {pending && <Spinner />}
              Send invite
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export { TeamMembers, type Member, type Role }
