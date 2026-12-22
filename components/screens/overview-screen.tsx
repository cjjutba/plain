"use client"

import * as React from "react"

import { ActivityFeed } from "@/components/blocks/activity-feed"
import { Analytics } from "@/components/blocks/analytics"
import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { NotificationPanel } from "@/components/blocks/notification-panel"
import { SetupChecklist } from "@/components/blocks/setup-checklist"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

type Task = {
  id: string
  title: string
  href: string
  /** Already worded for the reader: "Today", "Jan 8". */
  due?: string
}

/* Sample data. Pass your own through `tasks`. The blocks have their own samples. */
const TASKS: Task[] = [
  { id: "PLN-139", title: "Webhook retries stop after the third try", href: "/issues/PLN-139", due: "Today" },
  { id: "PLN-142", title: "Export fails for accounts with no invoices", href: "/issues/PLN-142", due: "Tomorrow" },
  { id: "PLN-128", title: "Search ignores archived projects", href: "/issues/PLN-128", due: "Jan 8" },
]

/*
 * The first page of a workspace: how things are going, what is waiting for
 * you, and what the others did. On a phone what waits for you comes right
 * after the numbers. Each part takes the props of the block it is.
 */
function OverviewScreen({
  tasks = TASKS,
  analytics,
  activity,
  notifications,
  checklist,
  onNavigate,
  onSearch,
  shell,
}: {
  /** What is assigned to the person who is signed in. */
  tasks?: Task[]
  analytics?: React.ComponentProps<typeof Analytics>
  activity?: React.ComponentProps<typeof ActivityFeed>
  notifications?: React.ComponentProps<typeof NotificationPanel>
  /** Pass null once the workspace is set up. */
  checklist?: React.ComponentProps<typeof SetupChecklist> | null
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  return (
    <AppShell
      title="Overview"
      current="/overview"
      onNavigate={onNavigate}
      onSearch={onSearch} {...shell}
      actions={<NotificationPanel onOpenItem={onNavigate && ((item) => onNavigate(item.href))} {...notifications} />}
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-x-6 gap-y-8 xl:grid-cols-[minmax(0,1fr)_320px] xl:grid-rows-[auto_1fr]">
        {/* The breakdowns are left out here. Give them a page of their own. */}
        <Analytics breakdowns={[]} {...analytics} />

        <div className="grid content-start gap-4 md:max-xl:grid-cols-2 xl:row-span-2">
          <Card className="content-start gap-3 self-start">
            <CardHeader>
              <CardTitle>Assigned to you</CardTitle>
              {tasks.length === 0 && <CardDescription>Nothing is waiting for you.</CardDescription>}
            </CardHeader>
            {tasks.length > 0 && (
              <ul className="-mx-2 -mb-2">
                {tasks.map((task) => (
                  <li key={task.id}>
                    <a
                      href={task.href}
                      onClick={(event) => {
                        /* Leave new tab and new window clicks to the browser. */
                        if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey) return
                        event.preventDefault()
                        onNavigate(task.href)
                      }}
                      className="grid gap-0.5 rounded-lg p-2 transition-colors duration-(--motion-fast) hover:bg-hover focus-ring"
                    >
                      <span className="leading-snug font-medium">{task.title}</span>
                      <span className="flex justify-between gap-3 font-mono text-[12px] text-ink-2">
                        <span>{task.id}</span>
                        {task.due && <span>{task.due}</span>}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Card>
          {checklist !== null && <SetupChecklist className="self-start" {...checklist} />}
        </div>

        <ActivityFeed {...activity} />
      </div>
    </AppShell>
  )
}

export { OverviewScreen, type Task }
