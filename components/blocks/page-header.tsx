"use client"

import * as React from "react"

import { ArrowLeftIcon } from "@/components/icons/arrow-left"
import { MoreIcon } from "@/components/icons/more"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type HeaderAction = {
  label: string
  icon?: React.ReactNode
  onSelect: () => void
  /** Red, and always kept in the menu. */
  destructive?: boolean
}
type HeaderTab = { label: string; href: string; count?: number }

/*
 * The top of a page: what it is, what you can do with it, and the views
 * under it. The main action is always in sight. The others sit beside it,
 * and move into the menu on a phone.
 */
function PageHeader({
  title,
  description,
  status,
  back,
  action,
  actions = [],
  tabs = [],
  current,
  onNavigate,
  className,
}: {
  title: React.ReactNode
  description?: React.ReactNode
  /** A Badge beside the title. */
  status?: React.ReactNode
  /** The page one level up. */
  back?: { label: string; href: string }
  /** The one main action. */
  action?: HeaderAction
  actions?: HeaderAction[]
  /** Views of this page. Each one is a link. */
  tabs?: HeaderTab[]
  /** The href of the open tab. */
  current?: string
  onNavigate?: (href: string) => void
  className?: string
}) {
  const inline = actions.filter((a) => !a.destructive)
  const menuOnly = actions.filter((a) => a.destructive)

  function follow(event: React.MouseEvent, href: string) {
    /* Leave new tab and new window clicks to the browser. */
    if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey) return
    event.preventDefault()
    onNavigate(href)
  }

  return (
    <header
      data-slot="page-header"
      className={cn("text-[length:var(--fs-ui)] text-ink", tabs.length > 0 && "border-b border-line", className)}
    >
      {back && (
        <a
          href={back.href}
          onClick={(event) => follow(event, back.href)}
          className="mb-3 inline-flex items-center gap-1.5 rounded-sm text-ink-2 transition-colors outline-none hover:text-ink focus-visible:ring-3 focus-visible:ring-brand/25"
        >
          <ArrowLeftIcon className="size-4" />
          {back.label}
        </a>
      )}

      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1.5 self-center">
          <h1 className="min-w-0 text-[24px] leading-tight font-semibold tracking-[-0.02em] break-words">{title}</h1>
          {status}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {inline.map((a) => (
            <Button key={a.label} variant="outline" onClick={a.onSelect} className="max-md:hidden">
              {a.icon}
              {a.label}
            </Button>
          ))}
          {actions.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="More actions"
                  className={cn(menuOnly.length === 0 && "md:hidden")}
                >
                  <MoreIcon />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {inline.map((a) => (
                  <DropdownMenuItem key={a.label} onSelect={a.onSelect} className="md:hidden">
                    {a.icon}
                    {a.label}
                  </DropdownMenuItem>
                ))}
                {menuOnly.map((a) => (
                  <DropdownMenuItem key={a.label} variant="destructive" onSelect={a.onSelect}>
                    {a.icon}
                    {a.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          {action && (
            <Button onClick={action.onSelect}>
              {action.icon}
              {action.label}
            </Button>
          )}
        </div>
      </div>

      {description && <p className="mt-1.5 max-w-[60ch] leading-relaxed text-ink-2">{description}</p>}

      {tabs.length > 0 && (
        <nav aria-label="Views" className="-mx-1 mt-5 -mb-px flex gap-5 overflow-x-auto px-1 [scrollbar-width:none]">
          {tabs.map((tab) => (
            <a
              key={tab.href}
              href={tab.href}
              onClick={(event) => follow(event, tab.href)}
              aria-current={current === tab.href ? "page" : undefined}
              className="flex items-center gap-1.5 rounded-t-sm border-b-2 border-transparent pt-1 pb-2.5 font-medium whitespace-nowrap text-ink-2 transition-colors duration-(--motion-base) ease-plain outline-none hover:text-ink focus-visible:bg-hover aria-[current=page]:border-ink aria-[current=page]:text-ink"
            >
              {tab.label}
              {tab.count !== undefined && (
                <span className="font-mono text-[11.5px] font-normal text-ink-3 tabular-nums">{tab.count}</span>
              )}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

export { PageHeader, type HeaderAction, type HeaderTab }
