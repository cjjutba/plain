"use client"

import * as React from "react"

import { followLink } from "@/lib/block-utils"
import { ApiKeys } from "@/components/blocks/api-keys"
import { AppShell, pathOf, type ShellOptions } from "@/components/blocks/app-shell"
import { Billing } from "@/components/blocks/billing"
import { DangerZone } from "@/components/blocks/danger-zone"
import { SettingsGroup } from "@/components/blocks/settings-group"
import { TeamMembers } from "@/components/blocks/team-members"

/* The pages of the settings. Each one has its own URL, and the props it needs before it is listed. */
const PAGES = [
  { title: "General", href: "/settings" },
  { title: "Members", href: "/settings/members", needs: "members" },
  { title: "Billing", href: "/settings/billing", needs: "billing" },
  { title: "API keys", href: "/settings/api-keys", needs: "apiKeys" },
] as const

/*
 * The settings of a workspace on four pages: general, members, billing and
 * API keys. The list of pages sits beside them, and above them on a narrow
 * window. Each part takes the props of the block it is, and a part you leave
 * out has no page.
 */
function SettingsScreen({
  current = PAGES[0].href,
  groups = [],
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
  /** Called with one setting's id and new value. If it throws or answers `{ error }`, the row goes back. */
  onSave?: React.ComponentProps<typeof SettingsGroup>["onSave"]
  members?: React.ComponentProps<typeof TeamMembers>
  billing?: React.ComponentProps<typeof Billing>
  apiKeys?: React.ComponentProps<typeof ApiKeys>
  /** The end of the general page. */
  danger?: React.ComponentProps<typeof DangerZone>
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  /** The user, the workspaces, the links and the rest of the App shell. Not needed inside an AppFrame. */
  shell?: ShellOptions
}) {
  const parts = { members, billing, apiKeys }
  const pages = PAGES.filter((page) => !("needs" in page) || parts[page.needs])
  /* The open one, or the first for an address that has no page. */
  const open = (pages.find((page) => page.href === pathOf(current)) ?? pages[0]).href

  return (
    <AppShell title="Settings" current={open} onNavigate={onNavigate} onSearch={onSearch} {...shell}>
      <div className="mx-auto grid max-w-[960px] grid-cols-1 gap-6 lg:grid-cols-[168px_minmax(0,1fr)] lg:gap-10">
        <nav
          aria-label="Settings"
          className="-mx-4 flex gap-1 self-start overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0 lg:sticky lg:top-0 lg:flex-col lg:overflow-visible"
        >
          {pages.map((page) => (
            <a
              key={page.href}
              href={page.href}
              aria-current={page.href === open ? "page" : undefined}
              onClick={(event) => followLink(event, page.href, onNavigate)}
              className="flex h-(--nav) shrink-0 items-center rounded-lg px-3 font-medium whitespace-nowrap text-ink-2 transition-colors duration-(--motion-fast) hover:bg-hover hover:text-ink focus-ring-inset aria-[current=page]:bg-fill aria-[current=page]:text-ink"
            >
              {page.title}
            </a>
          ))}
        </nav>

        <div className="grid min-w-0 grid-cols-1 content-start gap-4">
          {open === "/settings/members" ? (
            <TeamMembers {...members} />
          ) : open === "/settings/billing" ? (
            <Billing {...billing} />
          ) : open === "/settings/api-keys" ? (
            <ApiKeys {...apiKeys} />
          ) : (
            <>
              {groups.map((group, n) => (
                <SettingsGroup key={n} onSave={onSave} {...group} />
              ))}
              {danger && <DangerZone {...danger} />}
            </>
          )}
        </div>
      </div>
    </AppShell>
  )
}

export { SettingsScreen }
