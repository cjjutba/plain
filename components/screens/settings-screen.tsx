"use client"

import * as React from "react"

import { ApiKeys } from "@/components/blocks/api-keys"
import { AppShell, type ShellOptions } from "@/components/blocks/app-shell"
import { Billing } from "@/components/blocks/billing"
import { DangerZone } from "@/components/blocks/danger-zone"
import { SettingsGroup } from "@/components/blocks/settings-group"
import { TeamMembers } from "@/components/blocks/team-members"

/* The pages of the settings. Each one has its own URL. */
const PAGES = [
  { title: "General", href: "/settings" },
  { title: "Members", href: "/settings/members" },
  { title: "Billing", href: "/settings/billing" },
  { title: "API keys", href: "/settings/api-keys" },
]

/* Sample data. Pass your own through `groups`. The other blocks have their own samples. */
const GROUPS: React.ComponentProps<typeof SettingsGroup>[] = [
  {
    title: "Workspace",
    settings: [
      { id: "name", type: "text", label: "Name", hint: "Shown to everyone you invite.", value: "Acme", required: true },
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
      {
        id: "join",
        type: "select",
        label: "Who can invite people",
        value: "admins",
        options: [
          { value: "admins", label: "Owners and admins" },
          { value: "members", label: "Every member" },
        ],
      },
    ],
  },
  {
    title: "Email",
    description: "What reaches you outside the app.",
    settings: [
      { id: "mentions", type: "switch", label: "Mentions", hint: "When someone mentions you in a comment.", value: true },
      { id: "assigned", type: "switch", label: "Assigned to you", hint: "When an issue becomes yours.", value: true },
      { id: "digest", type: "switch", label: "Weekly digest", hint: "A summary every Monday.", value: false },
    ],
  },
]

/*
 * The settings of a workspace on four pages: general, members, billing and
 * API keys. The list of pages sits beside them, and above them on a narrow
 * window. Each part takes the props of the block it is.
 */
function SettingsScreen({
  current = PAGES[0].href,
  groups = GROUPS,
  onSave,
  members,
  billing,
  apiKeys,
  danger,
  onNavigate,
  onSearch,
  shell,
}: {
  /** The href of the open page, from your router. */
  current?: string
  /** The cards on the general page. */
  groups?: React.ComponentProps<typeof SettingsGroup>[]
  /** Called with one setting's id and new value. If it throws, the row goes back. */
  onSave?: (id: string, value: string | boolean) => Promise<void> | void
  members?: React.ComponentProps<typeof TeamMembers>
  billing?: React.ComponentProps<typeof Billing>
  apiKeys: React.ComponentProps<typeof ApiKeys>
  danger: React.ComponentProps<typeof DangerZone>
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  return (
    <AppShell title="Settings" current="/settings" onNavigate={onNavigate} onSearch={onSearch} {...shell}>
      <div className="mx-auto grid max-w-[960px] grid-cols-1 gap-6 lg:grid-cols-[168px_minmax(0,1fr)] lg:gap-10">
        <nav
          aria-label="Settings"
          className="-mx-4 flex gap-1 self-start overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0 lg:sticky lg:top-0 lg:flex-col lg:overflow-visible"
        >
          {PAGES.map((page) => (
            <a
              key={page.href}
              href={page.href}
              aria-current={page.href === current ? "page" : undefined}
              onClick={(event) => {
                /* Leave new tab and new window clicks to the browser. */
                if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey) return
                event.preventDefault()
                onNavigate(page.href)
              }}
              className="flex h-(--nav) shrink-0 items-center rounded-lg px-3 font-medium whitespace-nowrap text-ink-2 transition-colors duration-(--motion-fast) hover:bg-hover hover:text-ink focus-ring-inset aria-[current=page]:bg-fill aria-[current=page]:text-ink"
            >
              {page.title}
            </a>
          ))}
        </nav>

        <div className="grid min-w-0 grid-cols-1 content-start gap-4">
          {current === "/settings/members" ? (
            <TeamMembers {...members} />
          ) : current === "/settings/billing" ? (
            <Billing {...billing} />
          ) : current === "/settings/api-keys" ? (
            <ApiKeys {...apiKeys} />
          ) : (
            <>
              {groups.map((group, n) => (
                <SettingsGroup key={n} onSave={onSave} {...group} />
              ))}
              <DangerZone {...danger} />
            </>
          )}
        </div>
      </div>
    </AppShell>
  )
}

export { SettingsScreen }
