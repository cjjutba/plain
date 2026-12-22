"use client"

import * as React from "react"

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
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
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

/* Sample data. Pass your own through `defaultMembers`. */
const SAMPLE: Member[] = [
  { id: "1", name: "Jo Rivera", email: "jo@acme.dev", role: "owner" },
  { id: "2", name: "Maya Chen", email: "maya@acme.dev", role: "admin" },
  { id: "3", name: "Priya Nair", email: "priya@acme.dev", role: "member" },
  { id: "4", name: "Jonas Weber", email: "jonas@acme.dev", role: "viewer" },
  { id: "5", email: "tomas@acme.dev", role: "member" },
]

const called = (member: Member) => member.name ?? member.email

const initials = (text: string) =>
  text
    .split(/[\s@.]+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase()

/*
 * Who is in a workspace: search, change a role, invite and remove. It keeps
 * the list itself and calls back after each change, so you can save it.
 * The last owner can't be removed or given another role.
 */
function TeamMembers({
  defaultMembers = SAMPLE,
  onInvite,
  onRoleChange,
  onRemove,
  onResend,
  className,
}: {
  defaultMembers?: Member[]
  onInvite?: (member: Member) => void
  onRoleChange?: (id: string, role: Role) => void
  onRemove?: (id: string) => void
  onResend?: (id: string) => void
  className?: string
}) {
  const [members, setMembers] = React.useState(defaultMembers)
  const [query, setQuery] = React.useState("")
  const [leaving, setLeaving] = React.useState<Member | null>(null)
  const [confirming, setConfirming] = React.useState(false)

  const needle = query.trim().toLowerCase()
  const shown = members.filter((m) => `${m.name ?? ""} ${m.email}`.toLowerCase().includes(needle))
  const owners = members.filter((m) => m.role === "owner" && m.name).length
  const invited = members.filter((m) => !m.name).length

  function changeRole(id: string, role: Role) {
    setMembers((all) => all.map((m) => (m.id === id ? { ...m, role } : m)))
    onRoleChange?.(id, role)
  }

  function remove() {
    if (!leaving) return
    setMembers((all) => all.filter((m) => m.id !== leaving.id))
    onRemove?.(leaving.id)
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>Members</CardTitle>
        <CardDescription>
          {members.length - invited} in this workspace{invited > 0 && `, ${invited} invited`}
        </CardDescription>
        <CardAction>
          <InviteDialog
            taken={members.map((m) => m.email.toLowerCase())}
            onInvite={(member) => {
              setMembers((all) => [...all, member])
              setQuery("")
              onInvite?.(member)
            }}
          />
        </CardAction>
      </CardHeader>

      <SearchField value={query} onValueChange={setQuery} placeholder="Search members" aria-label="Search members" />

      <ul aria-label="Members" className="-my-2 divide-y divide-line">
        {shown.map((member) => {
          const lastOwner = member.role === "owner" && !!member.name && owners === 1
          return (
            <li key={member.id} className="flex items-center gap-3 py-3">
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
              <Select
                value={member.role}
                onValueChange={(role) => changeRole(member.id, role as Role)}
                disabled={lastOwner}
              >
                <SelectTrigger size="sm" aria-label={`Role of ${called(member)}`} className="w-[104px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ROLES.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${called(member)}`}>
                    <MoreIcon />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {!member.name && (
                    <DropdownMenuItem onSelect={() => onResend?.(member.id)}>
                      <MailIcon />
                      Send the invite again
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem
                    variant="destructive"
                    disabled={lastOwner}
                    onSelect={() => {
                      setLeaving(member)
                      setConfirming(true)
                    }}
                  >
                    <UserMinusIcon />
                    {member.name ? "Remove member" : "Cancel invite"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </li>
          )
        })}
        {shown.length === 0 && <li className="py-8 text-center text-ink-2">{`Nobody matches "${query}".`}</li>}
      </ul>

      {/* The name stays in `leaving` while the dialog closes, so the text does not change on the way out. */}
      <AlertDialog open={confirming} onOpenChange={setConfirming}>
        <AlertDialogContent>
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
          <AlertDialogFooter>
            <AlertDialogCancel>{leaving?.name ? "Cancel" : "Keep invite"}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={remove}>
              {leaving?.name ? "Remove" : "Cancel invite"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}

function InviteDialog({ taken, onInvite }: { taken: string[]; onInvite: (member: Member) => void }) {
  const [open, setOpen] = React.useState(false)
  const [error, setError] = React.useState("")
  const id = React.useId()

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const email = String(data.get("email")).trim()
    if (taken.includes(email.toLowerCase())) {
      setError("They are already on the list.")
      return
    }
    onInvite({ id: email, email, role: data.get("role") as Role })
    setOpen(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        setError("")
      }}
    >
      <DialogTrigger asChild>
        <Button>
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
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Send invite</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export { TeamMembers, type Member, type Role }
