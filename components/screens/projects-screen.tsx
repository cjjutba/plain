"use client"

import * as React from "react"

import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { ArchiveIcon } from "@/components/icons/archive"
import { CircleCheckIcon } from "@/components/icons/circle-check"
import { FolderIcon } from "@/components/icons/folder"
import { GridIcon } from "@/components/icons/grid"
import { ListIcon } from "@/components/icons/list"
import { MoreIcon } from "@/components/icons/more"
import { PauseIcon } from "@/components/icons/pause"
import { PlayIcon } from "@/components/icons/play"
import { PlusIcon } from "@/components/icons/plus"
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { DataTable, type DataTableColumn } from "@/components/ui/data-table"
import { DatePicker } from "@/components/ui/date-picker"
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "@/components/ui/empty-state"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { SearchField } from "@/components/ui/search-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { attempt, followLink, formatDate, initials, localDay, newId } from "@/lib/block-utils"
import { addItem, patchItems, useSavedList, type Answer, type Created } from "@/lib/use-saved-list"

type ProjectStatus = "active" | "paused" | "done"
type Project = {
  id: string
  name: string
  text?: string
  status: ProjectStatus
  lead: string
  /** Everyone on it, the lead included. */
  people: string[]
  /** Issues closed, and issues in all. */
  done: number
  total: number
  /** An ISO date. */
  due?: string
  href: string
  archived?: boolean
}
type ProjectView = "grid" | "list"

type Draft = Pick<Project, "name" | "text" | "lead" | "due">

/* Active is the normal state, so it is grey like the others. */
const STATUS = {
  active: { label: "Active", badge: "default" },
  paused: { label: "Paused", badge: "outline" },
  done: { label: "Done", badge: "ok" },
} as const
const STATUSES = Object.keys(STATUS) as ProjectStatus[]

/** A status your server sends and this file does not know shows as it is. */
const statusOf = (status: string) => (Object.hasOwn(STATUS, status) ? STATUS[status as ProjectStatus] : { label: status, badge: "default" as const })

const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })

/*
 * Every project as cards or as a table, with a status switch and a search.
 * A change shows right away and goes back when it was not saved.
 */
function ProjectsScreen({
  defaultProjects,
  defaultView = "grid",
  me = "You",
  onCreate,
  onUpdate,
  onChange,
  onViewChange,
  onNavigate,
  onSearch,
  shell,
}: {
  /** New data in it shows. */
  defaultProjects?: Project[]
  /** Cards or a table. */
  defaultView?: ProjectView
  /** The name of the person who is signed in. */
  me?: string
  /** Save a new project. Answer the saved one, so it gets the id of your server. If it throws or answers `{ error }`, the form stays open. */
  onCreate?: (project: Draft) => Created<Project>
  /** Save new values of one project: its status, or that it is archived. If it throws or answers `{ error }`, they go back. */
  onUpdate?: (id: string, values: Partial<Project>) => Answer
  /** Called with the whole list once a change is saved. On its own it turns every change on. */
  onChange?: (projects: Project[]) => void
  /** Save it, to open the same view next time. */
  onViewChange?: (view: ProjectView) => void
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  const { items: projects, change, keyOf } = useSavedList<Project>({ defaultItems: defaultProjects, onChange })
  const [view, setView] = React.useState(defaultView)
  const [status, setStatus] = React.useState<ProjectStatus | "all">("all")
  const [query, setQuery] = React.useState("")
  const [creating, setCreating] = React.useState(false)
  /* Counts the changes, so a late failure does not cover the message of a newer one. */
  const turn = React.useRef(0)
  const [canCreate, canUpdate] = [onCreate, onUpdate].map((save) => !!(save || onChange))

  const kept = projects.filter((p) => !p.archived)
  const needle = query.trim().toLowerCase()
  /* Everything but the status, so each status can show its own count. */
  const found = kept.filter((p) => `${p.name} ${p.text ?? ""} ${p.lead}`.toLowerCase().includes(needle))
  const shown = status === "all" ? found : found.filter((p) => p.status === status)
  const people = [...new Set([...projects.flatMap((p) => [p.lead, ...p.people]), me])].sort()

  const put = (id: string, values: Partial<Project>) => change({ ids: [id], apply: patchItems<Project>([id], values), save: onUpdate && ((now) => onUpdate(now(id), values)) })

  async function update({ id, name, status, archived = false }: Project, values: Partial<Project>, message: string) {
    const at = (turn.current += 1)
    async function undo() {
      const failed = await put(id, values.status ? { status } : { archived })
      if (failed) toast.error("The change was not undone", { description: failed.error })
    }
    toast(message, { id: "projects", action: { label: "Undo", onClick: undo } })
    const failed = await put(id, values)
    if (failed && !failed.replaced) toast.error(`${name} was not changed`, { id: at === turn.current ? "projects" : undefined, description: failed.error })
  }

  /** Answers what went wrong, for the form. */
  async function create(draft: Draft) {
    const saved = await attempt(() => onCreate?.(draft), "It was not created. Try again.")
    if (!saved.ok) return saved.message
    const id = saved.value?.id ?? newId()
    change({ ids: [id], apply: addItem<Project>({ ...draft, status: "active", people: [draft.lead], done: 0, total: 0, href: `/projects/${id}`, ...(saved.value ?? {}), id }) })
    setCreating(false)
    setStatus("all")
    setQuery("")
  }

  /** A link that goes through your router. */
  const link = (href: string) => ({ href, onClick: (event: React.MouseEvent) => followLink(event, href, onNavigate) })

  const menu = (project: Project) =>
    canUpdate && (
      <ProjectMenu
        project={project}
        onStatus={(next) => update(project, { status: next }, `${project.name} is ${STATUS[next].label.toLowerCase()}`)}
        onArchive={() => update(project, { archived: true }, `${project.name} is archived`)}
      />
    )

  const columns: DataTableColumn<Project>[] = [
    {
      id: "name",
      header: "Name",
      value: (p) => p.name,
      cell: (p) => (
        <a
          {...link(p.href)}
          className="rounded-sm font-medium underline-offset-4 hover:underline focus-ring"
        >
          {p.name}
        </a>
      ),
      sortable: true,
    },
    { id: "status", header: "Status", value: (p) => statusOf(p.status).label, cell: (p) => <Badge variant={statusOf(p.status).badge}>{statusOf(p.status).label}</Badge> },
    {
      id: "progress",
      header: "Issues closed",
      value: (p) => (p.total ? p.done / p.total : 0),
      cell: (p) => <ProjectProgress project={p} className="grid grid-cols-[112px_auto] items-center gap-3" />,
      sortable: true,
      className: "hidden lg:table-cell",
    },
    { id: "lead", header: "Lead", value: (p) => p.lead, cell: (p) => <span className="whitespace-nowrap">{p.lead}</span>, sortable: true, className: "hidden xl:table-cell" },
    {
      id: "due",
      header: "Due",
      /* The ISO date sorts in order. The cell shows it for people. */
      value: (p) => p.due ?? "9999",
      cell: (p) => <span className="font-mono text-[12.5px] whitespace-nowrap text-ink-2">{formatDate(p.due, day, "No date")}</span>,
      sortable: true,
      className: "hidden sm:table-cell",
    },
    ...(canUpdate ? [{ id: "menu", header: <span className="sr-only">Actions</span>, value: () => "", cell: menu, align: "right" as const, className: "w-10" }] : []),
  ]

  return (
    <AppShell
      title="Projects"
      current="/projects"
      onNavigate={onNavigate}
      onSearch={onSearch}
      {...shell}
      actions={
        canCreate && (
          <Button onClick={() => setCreating(true)}>
            <PlusIcon />
            New project
          </Button>
        )
      }
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-4">
        {kept.length === 0 ? (
          <EmptyState className="min-h-[60vh]">
            <EmptyStateIcon>
              <FolderIcon />
            </EmptyStateIcon>
            <EmptyStateTitle>{projects.length ? "No open projects" : "No projects yet"}</EmptyStateTitle>
            <EmptyStateDescription>
              {projects.length ? "Every project is archived." : "A project keeps issues with one goal together, with a lead and a date."}
            </EmptyStateDescription>
            {canCreate && (
              <EmptyStateActions>
                <Button variant="outline" onClick={() => setCreating(true)}>
                  {projects.length ? "Start a new one" : "Make the first one"}
                </Button>
              </EmptyStateActions>
            )}
          </EmptyState>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2">
              <ToggleGroup
                type="single"
                aria-label="Status"
                value={status}
                /* Pressing the active one again sends an empty value. Keep it on. */
                onValueChange={(next) => next && setStatus(next as ProjectStatus | "all")}
                className="max-sm:w-full"
              >
                {(["all", ...STATUSES] as const).map((s) => (
                  <ToggleGroupItem key={s} value={s} className="max-sm:flex-1 max-sm:px-1.5">
                    {s === "all" ? "All" : STATUS[s].label}
                    <span className="font-mono text-[11.5px] font-normal text-ink-2 tabular-nums">
                      {s === "all" ? found.length : found.filter((p) => p.status === s).length}
                    </span>
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <div className="flex min-w-0 flex-1 items-center gap-2 sm:justify-end">
                <SearchField
                  value={query}
                  onValueChange={setQuery}
                  placeholder="Search projects"
                  aria-label="Search projects"
                  className="min-w-0 flex-1 sm:max-w-60"
                />
                <ToggleGroup
                  type="single"
                  aria-label="View"
                  value={view}
                  onValueChange={(next) => {
                    if (!next) return
                    setView(next as ProjectView)
                    onViewChange?.(next as ProjectView)
                  }}
                >
                  <ToggleGroupItem value="grid" aria-label="Cards" className="px-0">
                    <GridIcon />
                  </ToggleGroupItem>
                  <ToggleGroupItem value="list" aria-label="Table" className="px-0">
                    <ListIcon />
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
            </div>

            {shown.length === 0 ? (
              <EmptyState>
                <EmptyStateTitle>No projects match</EmptyStateTitle>
                <EmptyStateDescription>Try another word, or look at every status.</EmptyStateDescription>
                <EmptyStateActions>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setQuery("")
                      setStatus("all")
                    }}
                  >
                    Clear filters
                  </Button>
                </EmptyStateActions>
              </EmptyState>
            ) : view === "list" ? (
              <div className="rounded-(--card-radius) border border-line bg-surface p-2 pb-2.5 shadow-(--elev-card)">
                <DataTable columns={columns} rows={shown} rowId={(p) => p.id} pageSize={12} aria-label="Projects" />
              </div>
            ) : (
              <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
                {shown.map((project) => (
                  <li key={keyOf(project.id)} className="grid">
                    {/* The name is the link, and it covers the card. The menu sits above it. */}
                    <Card className="relative gap-4 transition-colors duration-(--motion-fast) hover:border-line-strong">
                      <div className="flex items-start justify-between gap-3">
                        <h2 className="min-w-0 text-[15px] leading-7 font-semibold tracking-[-0.01em]">
                          <a
                            {...link(project.href)}
                            className="outline-none after:absolute after:inset-0 after:rounded-(--card-radius) focus-visible:after:focus-outline"
                          >
                            {project.name}
                          </a>
                        </h2>
                        <div className="relative z-10 -me-1.5 flex shrink-0 items-center gap-1">
                          <Badge variant={statusOf(project.status).badge}>{statusOf(project.status).label}</Badge>
                          {menu(project)}
                        </div>
                      </div>
                      <p className="line-clamp-2 min-h-[2lh] leading-relaxed text-ink-2">{project.text}</p>
                      <ProjectProgress project={project} />
                      <div className="flex h-6 items-center justify-between gap-3">
                        <People names={project.people} />
                        <span className="font-mono text-[12px] text-ink-2">{formatDate(project.due, day, "No date")}</span>
                      </div>
                    </Card>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>

      <NewProject open={creating} onOpenChange={setCreating} people={people} me={me} onCreate={create} />
    </AppShell>
  )
}

function ProjectProgress({ project, className = "grid gap-2" }: { project: Project; className?: string }) {
  return (
    <div className={className}>
      <Progress value={project.done} max={Math.max(1, project.total)} aria-label={`${project.name}, issues closed`} />
      <p className="text-[12.5px] whitespace-nowrap text-ink-2 tabular-nums">
        {project.total === 0 ? "No issues yet" : `${project.done} of ${project.total} issues`}
      </p>
    </div>
  )
}

function People({ names }: { names: string[] }) {
  return (
    <AvatarGroup role="img" aria-label={names.join(", ")} className="[--avatar-ring:var(--surface)]">
      {names.slice(0, 3).map((name) => (
        <Avatar key={name} size="sm">
          <AvatarFallback>{initials(name)}</AvatarFallback>
        </Avatar>
      ))}
      {names.length > 3 && <AvatarGroupCount className="size-6 text-[10px]">+{names.length - 3}</AvatarGroupCount>}
    </AvatarGroup>
  )
}

function ProjectMenu({ project, onStatus, onArchive }: { project: Project; onStatus: (status: ProjectStatus) => void; onArchive: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={`Actions for ${project.name}`}>
          <MoreIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {project.status !== "active" && (
          <DropdownMenuItem onSelect={() => onStatus("active")}>
            <PlayIcon />
            {project.status === "done" ? "Open again" : "Resume"}
          </DropdownMenuItem>
        )}
        {project.status === "active" && (
          <DropdownMenuItem onSelect={() => onStatus("paused")}>
            <PauseIcon />
            Pause
          </DropdownMenuItem>
        )}
        {project.status !== "done" && (
          <DropdownMenuItem onSelect={() => onStatus("done")}>
            <CircleCheckIcon />
            Mark as done
          </DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={onArchive}>
          <ArchiveIcon />
          Archive
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function NewProject({
  open,
  onOpenChange,
  people,
  me,
  onCreate,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  people: string[]
  me: string
  onCreate: (draft: Draft) => Promise<string | undefined>
}) {
  const [error, setError] = React.useState("")
  /* What the server said, which is not about one field. */
  const [failed, setFailed] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const [due, setDue] = React.useState<Date>()
  const id = React.useId()

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const data = new FormData(event.currentTarget)
    const name = String(data.get("name")).trim()
    if (!name) return setError("Give the project a name.")
    setPending(true)
    setFailed("")
    /* The picker gives midnight here. Keep the day, not the moment. */
    const problem = await onCreate({ name, text: String(data.get("text")).trim(), lead: String(data.get("lead")), due: due && localDay(due) })
    setPending(false)
    if (problem) return setFailed(problem)
    setDue(undefined)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (pending) return
        setError("")
        setFailed("")
        setDue(undefined)
        onOpenChange(next)
      }}
    >
      <DialogContent>
        <form onSubmit={submit} className="grid gap-5">
          <DialogHeader>
            <DialogTitle>New project</DialogTitle>
            <DialogDescription>Everyone in the workspace can see it.</DialogDescription>
          </DialogHeader>
          <Field invalid={!!error}>
            <FieldLabel htmlFor={`${id}-name`}>Name</FieldLabel>
            <Input
              id={`${id}-name`}
              name="name"
              autoComplete="off"
              placeholder="Website redesign"
              maxLength={60}
              aria-invalid={!!error}
              aria-describedby={error ? `${id}-error` : undefined}
              onChange={() => setError("")}
            />
            <FieldError id={`${id}-error`}>{error}</FieldError>
          </Field>
          <Field>
            <FieldLabel htmlFor={`${id}-text`}>Goal</FieldLabel>
            <Textarea id={`${id}-text`} name="text" placeholder="What is true when it is done" />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-3">
            <Field>
              <FieldLabel htmlFor={`${id}-lead`}>Lead</FieldLabel>
              <Select name="lead" defaultValue={me}>
                <SelectTrigger id={`${id}-lead`} className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {people.map((name) => (
                    <SelectItem key={name} value={name}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field>
              <FieldLabel htmlFor={`${id}-due`}>Due</FieldLabel>
              <DatePicker id={`${id}-due`} value={due} onValueChange={setDue} placeholder="No date" className="w-full" />
            </Field>
          </div>
          <FieldError>{failed}</FieldError>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline" disabled={pending}>
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit" disabled={pending}>
              {pending && <Spinner />}
              Create project
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export { ProjectsScreen, type Project, type ProjectStatus, type ProjectView }
