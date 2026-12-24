"use client"

import * as React from "react"

import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { Board, moveCard, placeOf, type BoardColumn } from "@/components/blocks/board"
import { Comments, type CommentEntry, type SentComment } from "@/components/blocks/comments"
import { DetailPanel, type Detail } from "@/components/blocks/detail-panel"
import { issueCode, STATUS, type Issue, type Status } from "@/components/blocks/issue-table"
import { FilterIcon } from "@/components/icons/filter"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SearchField } from "@/components/ui/search-field"
import { toast } from "@/components/ui/toast"
import { useFollowed } from "@/lib/block-hooks"
import { addSent, attempt, localDay, newId } from "@/lib/block-utils"
import { addItem, patchItems, useSavedList, type Answer, type Created } from "@/lib/use-saved-list"

type IssueComment = CommentEntry & {
  /** The id of the issue it is on. */
  issue: string
}

/* The most issues each column should hold. */
const LIMITS: Partial<Record<Status, number>> = { progress: 3 }
const NONE: never[] = []

const COLUMNS: BoardColumn[] = (Object.keys(STATUS) as Status[]).map((id) => ({ id, title: STATUS[id].label, limit: LIMITS[id] }))
const isNew = (issue: Issue) => issue.id.startsWith("new-")
const toCard = (issue: Issue) => ({ id: issue.id, column: issue.status, title: issue.title, code: issueCode(issue.id), who: issue.assignee })

/** Moves an issue on the whole list, so the ones a filter hides keep their place. */
function moveIssue(issues: Issue[], id: string, status: Status, before: string | null) {
  return moveCard(issues.map(toCard), id, status, before).map((card) => {
    const issue = issues.find((i) => i.id === card.id)!
    return card.id === id && issue.status !== status ? { ...issue, status, updated: localDay() } : issue
  })
}

/*
 * The issues as a board, one column for each status, and the open one beside
 * it. A change shows right away and goes back when it was not saved. Moving a
 * card while a filter is on keeps the hidden ones in place.
 */
function BoardScreen({
  defaultIssues,
  defaultComments = NONE,
  defaultOpenId = null,
  me = "You",
  onMove,
  onCreate,
  onUpdate,
  onChange,
  onComment,
  onNavigate,
  onSearch,
  shell,
}: {
  /** In the order of the board, top to bottom. New data in it shows. */
  defaultIssues?: Issue[]
  defaultComments?: IssueComment[]
  /** The issue to start with, from the URL. */
  defaultOpenId?: string | null
  /** The name of the person who is signed in. New issues are theirs. */
  me?: string
  /** Save a move. `before` is the issue it now sits above, or null at the end. If it throws or answers `{ error }`, the card goes back. */
  onMove?: (id: string, status: Status, before: string | null) => Answer
  /** Save a new issue. Answer the saved one, so it gets the id of your server. */
  onCreate?: (issue: Omit<Issue, "id" | "updated">) => Created<Issue>
  /** Save new values of one issue. If it throws or answers `{ error }`, they go back. */
  onUpdate?: (id: string, values: Partial<Issue>) => Answer
  /** Called with the whole list once a change is saved. On its own it turns every change on. */
  onChange?: (issues: Issue[]) => void
  /** Save the comment, and answer the saved one. If it throws, the text stays in the box. Without it there is no box. */
  onComment?: (issue: string, text: string) => Promise<SentComment> | SentComment
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  const { items: issues, change, current, idNow, keyOf } = useSavedList<Issue>({ defaultItems: defaultIssues, onChange })
  const [comments, setComments] = useFollowed(defaultComments)
  const [openId, setOpenId] = React.useState(defaultOpenId)
  const [query, setQuery] = React.useState("")
  const [who, setWho] = React.useState<string[]>([])

  /* A move or a new status can wait for older ones, and then your newest callback gets it. */
  const latest = React.useRef({ onMove, onUpdate })
  React.useLayoutEffect(() => {
    latest.current = { onMove, onUpdate }
  })

  const people = [...new Set([...issues.map((i) => i.assignee), me])].sort()
  const needle = query.trim().toLowerCase()
  const shown = issues.filter((i) => `${i.id} ${i.title}`.toLowerCase().includes(needle) && (who.length === 0 || who.includes(i.assignee)))
  /* Previous and next go down one column and on to the top of the next. */
  const walk = COLUMNS.flatMap((c) => shown.filter((i) => i.status === c.id)).map((i) => i.id)
  const open = issues.find((i) => i.id === idNow(openId ?? ""))
  const at = walk.indexOf(open?.id ?? "")

  async function move(id: string, column: string, before: string | null) {
    const all = current()
    const issue = all.find((i) => i.id === id)
    const title = issue?.title ?? id
    const place = placeOf(all.map(toCard), id, column, before)
    const failed = await change({
      ids: [id],
      after: before ? [before] : [],
      /* Your server gets the moves of a column in the order they were made. */
      queues: issue ? [issue.status, column] : [column],
      apply: (list, now) => moveIssue(list, now(id), column as Status, place(list.map(toCard), now)),
      save: onMove && ((now, made) => latest.current.onMove?.(now(id), column as Status, place(made().map(toCard), now))),
    })
    if (failed && !failed.replaced) toast.error(`${title} was not moved`, { description: failed.error })
  }

  function update(id: string, values: Partial<Issue>) {
    const from = current().find((i) => i.id === id)?.status
    return change({
      ids: [id],
      /* A new status takes it to another column, so it waits its turn there like a move. */
      queues: from && values.status ? [from, values.status] : undefined,
      apply: patchItems<Issue>([id], { ...values, updated: localDay() }),
      save: onUpdate && ((now) => latest.current.onUpdate?.(now(id), values)),
    })
  }

  function add(column: string, title: string) {
    const draft = { title, status: column as Status, assignee: me }
    const issue = { ...draft, id: newId(), updated: localDay() }
    /* A filter could hide the new card. */
    setQuery("")
    setWho((names) => (names.length && !names.includes(me) ? [...names, me] : names))
    return change({ ids: [issue.id], creates: true, apply: addItem<Issue>(issue), save: onCreate && (() => onCreate(draft)) })
  }

  async function comment(issue: string, text: string) {
    const sent = await attempt<SentComment>(() => onComment?.(issue, text), "It was not sent. Your text is still here, so try again.")
    if (!sent.ok) return { error: sent.message }
    const entry: IssueComment = { id: newId(), who: me, text, time: "Just now", ...(sent.value ?? {}), issue }
    setComments((all) => addSent(all, entry, comments, !!sent.value?.id))
  }

  const detail: Detail | null = open
    ? {
        id: open.id,
        label: isNew(open) ? "New issue" : undefined,
        title: open.title,
        text: open.text,
        href: isNew(open) ? undefined : `/issues/${open.id}`,
        fields: [
          { id: "status", label: "Status", value: open.status, options: COLUMNS.map((c) => ({ value: c.id, label: c.title })) },
          { id: "assignee", label: "Assignee", value: open.assignee, options: people.map((name) => ({ value: name, label: name })) },
          { id: "updated", label: "Updated", value: open.updated, mono: true },
        ],
      }
    : null

  return (
    <AppShell flush title="Board" current="/board" onNavigate={onNavigate} onSearch={onSearch} {...shell}>
      <div className="flex h-full">
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center gap-2 px-4 pt-4 md:px-6 md:pt-6">
            <SearchField value={query} onValueChange={setQuery} placeholder="Search the board" aria-label="Search the board" className="min-w-0 flex-1 sm:max-w-60" />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <FilterIcon />
                  Assignee
                  {who.length > 0 && <span className="font-mono text-[11.5px] text-ink-2">{who.length}</span>}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuLabel>Show the cards of</DropdownMenuLabel>
                {people.map((name) => (
                  <DropdownMenuCheckboxItem
                    key={name}
                    checked={who.includes(name)}
                    /* Stays open, to pick more than one. */
                    onSelect={(event) => event.preventDefault()}
                    onCheckedChange={(checked) => setWho((names) => (checked ? [...names, name] : names.filter((n) => n !== name)))}
                  >
                    {name}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {(needle || who.length > 0) && (
              <Button
                variant="ghost"
                onClick={() => {
                  setQuery("")
                  setWho([])
                }}
              >
                Clear
              </Button>
            )}
          </div>
          <Board
            columns={COLUMNS}
            cards={shown.map((issue) => ({ ...toCard(issue), key: keyOf(issue.id) }))}
            openId={open?.id}
            onOpen={setOpenId}
            /* It answers nothing, so the board does not play a move of its own on top of this one. */
            onMove={onMove || onChange ? (id, column, before) => void move(id, column, before) : undefined}
            onAdd={onCreate || onChange ? add : undefined}
            className="min-h-0 flex-1 p-4 md:px-6 md:pb-6"
          />
        </div>
        <DetailPanel
          item={detail}
          onClose={() => setOpenId(null)}
          onNavigate={onNavigate}
          onPrevious={at > 0 ? () => setOpenId(walk[at - 1]) : undefined}
          onNext={at >= 0 && at < walk.length - 1 ? () => setOpenId(walk[at + 1]) : undefined}
          onChange={onUpdate || onChange ? (id, field, value) => update(id, { [field]: value }) : undefined}
        >
          {open && !isNew(open) && (
            <Comments
              /* A half written comment does not follow you to the next issue. */
              key={keyOf(open.id)}
              me={me}
              items={comments.filter((c) => c.issue === open.id)}
              onSend={onComment && ((text) => comment(open.id, text))}
            />
          )}
        </DetailPanel>
      </div>
    </AppShell>
  )
}

export { BoardScreen, type IssueComment }
