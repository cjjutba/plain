"use client"

import * as React from "react"

import { CalendarIcon } from "@/components/icons/calendar"
import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down"
import { CircleDotIcon } from "@/components/icons/circle-dot"
import { ColumnsIcon } from "@/components/icons/columns"
import { FolderIcon } from "@/components/icons/folder"
import { HomeIcon } from "@/components/icons/home"
import { InboxIcon } from "@/components/icons/inbox"
import { LogOutIcon } from "@/components/icons/log-out"
import { MenuIcon } from "@/components/icons/menu"
import { PanelLeftIcon } from "@/components/icons/panel-left"
import { SearchIcon } from "@/components/icons/search"
import { SettingsIcon } from "@/components/icons/settings"
import { SparklesIcon } from "@/components/icons/sparkles"
import { UsersIcon } from "@/components/icons/users"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Kbd } from "@/components/ui/kbd"
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

type AppShellLayout = "flat" | "inset" | "floating" | "island"

type NavItem = {
  title: string
  href: string
  /** Drawn solid on the page you are on, and outline everywhere else. */
  icon: React.ComponentType<{ variant?: "outline" | "solid" }>
  count?: number
}

/* Sample data. Replace these three with your own. */
const NAV: { label: string; items: NavItem[] }[] = [
  {
    label: "Workspace",
    items: [
      { title: "Overview", href: "/overview", icon: HomeIcon },
      { title: "Ask", href: "/ask", icon: SparklesIcon },
      { title: "Inbox", href: "/inbox", icon: InboxIcon, count: 4 },
      { title: "Issues", href: "/issues", icon: CircleDotIcon },
      { title: "Board", href: "/board", icon: ColumnsIcon },
      { title: "Projects", href: "/projects", icon: FolderIcon },
      { title: "Calendar", href: "/calendar", icon: CalendarIcon },
    ],
  },
  {
    label: "Account",
    items: [
      { title: "Members", href: "/members", icon: UsersIcon },
      { title: "Settings", href: "/settings", icon: SettingsIcon },
    ],
  },
]
const WORKSPACES = ["Acme", "Northwind"]
const USER = { name: "Jo Rivera", email: "jo@acme.dev" }

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

/* What each layout does to the frame, the sidebar and the page. */
const LAYOUTS: Record<AppShellLayout, { root: string; side: string; sidebar: string; main: string }> = {
  flat: { root: "bg-page", side: "", sidebar: "", main: "" },
  inset: {
    root: "bg-canvas",
    side: "",
    sidebar: "border-r-0",
    main: "md:my-2 md:mr-2 md:rounded-card md:border md:border-line",
  },
  floating: {
    root: "bg-page",
    side: "p-2",
    /* The sidebar is white here, so the active item takes the hover grey. */
    sidebar:
      "rounded-card border bg-surface shadow-float **:data-[active=true]:bg-hover **:data-[active=true]:shadow-none",
    main: "",
  },
  island: { root: "bg-page", side: "p-2", sidebar: "rounded-card border-r-0", main: "" },
}

type NavProps = {
  current?: string
  /** Live numbers for the items, by href. They replace the ones in NAV, and 0 hides one. */
  counts?: Record<string, number>
  onNavigate?: (href: string) => void
  onSearch?: () => void
}

/*
 * On the rail a label is hidden, so it moves into a tooltip. The item stays
 * inside the Tooltip either way, or React would remount it and skip the fade.
 * It opens with no delay, because on the rail the tooltip is the label.
 */
function RailTip({ label, collapsed, children }: { label: string; collapsed: boolean; children: React.ReactElement }) {
  return (
    <Tooltip delayDuration={0}>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      {collapsed && <TooltipContent side="right">{label}</TooltipContent>}
    </Tooltip>
  )
}

function AppSidebar({
  current,
  counts = {},
  onNavigate,
  onSearch,
  collapsed = false,
  onToggle,
  className,
}: NavProps & {
  collapsed?: boolean
  /** Shows the collapse button. Left out in the phone menu. */
  onToggle?: () => void
  className?: string
}) {
  const [workspace, setWorkspace] = React.useState(WORKSPACES[0])

  return (
    <Sidebar collapsed={collapsed} className={className}>
      <SidebarHeader>
        <div className="relative">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              {/* On the rail the expand button covers this one, so it steps out of the tab order. */}
              <SidebarMenuButton
                aria-label={`Workspace: ${workspace}`}
                inert={collapsed}
                className={cn("h-10!", onToggle && "w-[calc(100%-var(--control)-4px)]")}
              >
                <Avatar size="sm">
                  <AvatarFallback>{initials(workspace)}</AvatarFallback>
                </Avatar>
                <span className="font-medium text-ink">{workspace}</span>
                <ChevronsUpDownIcon className="ml-auto size-3.5" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-52">
              <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
              {WORKSPACES.map((name) => (
                <DropdownMenuItem key={name} onSelect={() => setWorkspace(name)}>
                  {name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          {onToggle && (
            /*
             * One button in two places. Open, it sits at the end of the row. On
             * the rail it lies over the workspace avatar and shows on hover or
             * keyboard focus, so the rail starts with the avatar alone.
             */
            <RailTip label="Expand sidebar" collapsed={collapsed}>
              <Button
                variant="ghost"
                size={collapsed ? "icon-lg" : "icon"}
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                onClick={onToggle}
                className={cn(
                  "absolute",
                  collapsed
                    ? "top-0 left-0 rounded-lg! bg-hover text-ink opacity-0 duration-0 hover:opacity-100 hover:duration-(--motion-fast) focus-visible:opacity-100"
                    : "top-1/2 right-0 -translate-y-1/2"
                )}
              >
                <PanelLeftIcon />
              </Button>
            </RailTip>
          )}
        </div>
        {onSearch && (
          <RailTip label="Search" collapsed={collapsed}>
            <SidebarMenuButton onClick={onSearch}>
              <SearchIcon />
              <span>Search</span>
              <Kbd aria-hidden className="ml-auto">
                ⌘K
              </Kbd>
            </SidebarMenuButton>
          </RailTip>
        )}
      </SidebarHeader>

      <SidebarContent>
        <nav aria-label="Main" className="flex flex-col gap-5">
          {NAV.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarMenu>
                {group.items.map((item) => ({ ...item, count: counts[item.href] ?? item.count })).map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <RailTip label={item.title} collapsed={collapsed}>
                      <SidebarMenuButton asChild active={current === item.href}>
                        <a
                          href={item.href}
                          onClick={(event) => {
                            /* Leave new tab and new window clicks to the browser. */
                            if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey) return
                            event.preventDefault()
                            onNavigate(item.href)
                          }}
                        >
                          <item.icon variant={current === item.href ? "solid" : "outline"} />
                          <span>{item.title}</span>
                        </a>
                      </SidebarMenuButton>
                    </RailTip>
                    {!!item.count && <SidebarMenuBadge>{item.count}</SidebarMenuBadge>}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroup>
          ))}
        </nav>
      </SidebarContent>

      <SidebarFooter>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton aria-label={`Account: ${USER.name}`} className="h-11!">
              <Avatar size="sm">
                <AvatarFallback>{initials(USER.name)}</AvatarFallback>
              </Avatar>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate font-medium text-ink">{USER.name}</span>
                <span className="block truncate text-[12.5px] text-ink-2">{USER.email}</span>
              </span>
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" side="top" className="w-52">
            <DropdownMenuItem>
              <SettingsIcon />
              Account settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOutIcon />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>
    </Sidebar>
  )
}

/*
 * The frame of an app: the sidebar, a bar with the page title, and the page.
 * It fills the window and only the page scrolls. Below 768px the sidebar
 * moves into a sheet behind the menu button.
 */
function AppShell({
  layout = "flat",
  title,
  actions,
  defaultCollapsed = false,
  onCollapsedChange,
  current,
  counts,
  onNavigate,
  onSearch,
  flush = false,
  className,
  children,
}: NavProps & {
  layout?: AppShellLayout
  /** The name of the page, in the bar. */
  title: React.ReactNode
  /** Buttons at the end of the bar. */
  actions?: React.ReactNode
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  /** The page runs to the edges and scrolls its own parts: a chat, or a list with a panel beside it. */
  flush?: boolean
  className?: string
  children: React.ReactNode
}) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed)
  const [menu, setMenu] = React.useState(false)
  const look = LAYOUTS[layout]

  function toggle() {
    setCollapsed(!collapsed)
    onCollapsedChange?.(!collapsed)
  }

  return (
    <div
      data-slot="app-shell"
      data-layout={layout}
      className={cn("flex h-dvh w-full overflow-hidden text-[length:var(--fs-ui)] text-ink", look.root, className)}
    >
      <div className={cn("hidden shrink-0 md:block", look.side)}>
        <AppSidebar
          current={current}
          counts={counts}
          onNavigate={onNavigate}
          onSearch={onSearch}
          collapsed={collapsed}
          onToggle={toggle}
          className={look.sidebar}
        />
      </div>

      <div className={cn("flex min-w-0 flex-1 flex-col overflow-hidden bg-page", look.main)}>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line px-4 md:px-6">
          <Sheet open={menu} onOpenChange={setMenu}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu" className="-ml-1.5 md:hidden">
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" showCloseButton={false} className="w-[280px]! gap-0 p-0">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">The pages of this workspace.</SheetDescription>
              <AppSidebar
                current={current}
                counts={counts}
                onNavigate={
                  onNavigate &&
                  ((href) => {
                    setMenu(false)
                    onNavigate(href)
                  })
                }
                onSearch={
                  onSearch &&
                  (() => {
                    setMenu(false)
                    onSearch()
                  })
                }
                className="w-full border-r-0"
              />
            </SheetContent>
          </Sheet>
          <h1 className="min-w-0 flex-1 truncate text-[15px] font-semibold tracking-[-0.01em]">{title}</h1>
          {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
        </header>
        <main className={cn("min-h-0 flex-1", flush ? "overflow-hidden" : "overflow-y-auto p-4 md:p-6")}>{children}</main>
      </div>
    </div>
  )
}

export { AppShell, type AppShellLayout }
