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
import { followLink, initials } from "@/lib/block-utils"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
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

type NavGroup = { label: string; items: NavItem[] }

type ShellUser = { name: string; email?: string; image?: string }

/* The pages the screens of the kit link to. Pass `nav` to use your own. */
const APP_NAV: NavGroup[] = [
  {
    label: "Workspace",
    items: [
      { title: "Overview", href: "/overview", icon: HomeIcon },
      { title: "Ask", href: "/ask", icon: SparklesIcon },
      { title: "Inbox", href: "/inbox", icon: InboxIcon },
      { title: "Issues", href: "/issues", icon: CircleDotIcon },
      { title: "Board", href: "/board", icon: ColumnsIcon },
      { title: "Projects", href: "/projects", icon: FolderIcon },
      { title: "Calendar", href: "/calendar", icon: CalendarIcon },
    ],
  },
  {
    label: "Account",
    items: [
      { title: "Members", href: "/settings/members", icon: UsersIcon },
      { title: "Settings", href: "/settings", icon: SettingsIcon },
    ],
  },
]

/** The path of an address, without what comes after a ? or a #, and without a slash at the end. */
const pathOf = (href: string) => href.replace(/[?#].*$/, "").replace(/(.)\/$/, "$1")
/** What comes after the path: "?view=mine", "#billing" or both. */
const restOf = (href: string) => /[?#].*$/.exec(href)?.[0] ?? ""

/**
 * The item a path belongs to: /projects/12 is in Projects. The longest match
 * wins, so /settings/members is Members. An item with a query or a hash, such
 * as /issues?view=mine, is only marked on that same address, and one that is
 * only a hash never is.
 */
function activeHref(nav: NavGroup[], current?: string) {
  if (!current) return undefined
  const [path, rest] = [pathOf(current), restOf(current)]
  return nav
    .flatMap((group) => group.items.map(({ href }) => ({ href, path: pathOf(href), rest: restOf(href) })))
    .filter((item) => item.path)
    .filter((item) => (item.path === path && (!item.rest || rest === item.rest || rest.startsWith(`${item.rest}#`))) || (!item.rest && item.path !== "/" && path.startsWith(`${item.path}/`)))
    .sort((a, b) => b.path.length - a.path.length || b.rest.length - a.rest.length)[0]?.href
}

/* The server cannot see the keyboard, so it draws the Mac key and the browser corrects it. */
const noChange = () => () => {}
const isApple = () => /Mac|iPhone|iPad/.test(navigator.userAgent)
const useSearchKey = () => (React.useSyncExternalStore(noChange, isApple, () => true) ? "⌘K" : "Ctrl K")

/* The page takes the focus only from here. A page that always can would also take it when someone clicks its text, and Tab would start over at the top. */
function skip() {
  const page = document.getElementById("app-main")
  if (!page) return
  page.tabIndex = -1
  page.focus()
  page.addEventListener("blur", () => page.removeAttribute("tabindex"), { once: true })
}

/* What each layout does to the frame, the sidebar and the page. */
const LAYOUTS: Record<AppShellLayout, { root: string; side: string; sidebar: string; main: string }> = {
  flat: { root: "bg-page", side: "", sidebar: "", main: "" },
  inset: {
    root: "bg-canvas",
    side: "",
    sidebar: "border-e-0",
    main: "md:my-2 md:me-2 md:rounded-(--card-radius) md:border md:border-line",
  },
  floating: {
    root: "bg-page",
    side: "p-2",
    /* The sidebar is white here, so the active item takes the hover grey. */
    sidebar:
      "rounded-(--card-radius) border bg-surface shadow-(--elev-float) **:data-[active=true]:bg-hover **:data-[active=true]:shadow-none",
    main: "",
  },
  island: { root: "bg-page", side: "p-2", sidebar: "rounded-(--card-radius) border-e-0", main: "" },
}

/** Who is signed in, where they can go, and what the sidebar calls back with. */
type ShellOptions = {
  /** The groups of links in the sidebar. The pages of the kit's screens to begin with. */
  nav?: NavGroup[]
  /** Live numbers for the items, by href. They replace the ones in `nav`, and 0 hides one. */
  counts?: Record<string, number>
  /** The person who is signed in. Without one the account menu is not there. */
  user?: ShellUser
  /** The names to switch between. With one it is just the name, and with none nothing is there. */
  workspaces?: string[]
  /** The open workspace. Leave it out to let the shell keep it, starting at the first. */
  workspace?: string
  /** Called with the one that was picked. Without it there is no menu to switch. */
  onWorkspaceChange?: (workspace: string) => void
  /** Opens the account page. Without it the item is not there. */
  onAccount?: () => void
  /** Signs out. Without it the item is not there. */
  onSignOut?: () => void
  /** Go to a page with your router, in place of a full page load. */
  onNavigate?: (href: string) => void
  onSearch?: () => void
  layout?: AppShellLayout
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
}

type SidebarProps = Omit<ShellOptions, "layout" | "defaultCollapsed" | "onCollapsedChange"> & {
  /** The path of the page. The item it belongs to is marked. */
  current?: string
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

function Person({ user }: { user: ShellUser }) {
  return (
    <>
      <Avatar size="sm">
        {user.image && <AvatarImage src={user.image} alt="" />}
        <AvatarFallback>{initials(user.name)}</AvatarFallback>
      </Avatar>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block truncate font-medium text-ink">{user.name}</span>
        {user.email && <span className="block truncate text-[12.5px] text-ink-2">{user.email}</span>}
      </span>
    </>
  )
}

function AppSidebar({
  nav = APP_NAV,
  current,
  counts = {},
  user,
  workspaces = [],
  workspace,
  onWorkspaceChange,
  onAccount,
  onSignOut,
  onNavigate,
  onSearch,
  collapsed = false,
  onToggle,
  className,
}: SidebarProps & {
  collapsed?: boolean
  /** Shows the collapse button. Left out in the phone menu. */
  onToggle?: () => void
  className?: string
}) {
  const searchKey = useSearchKey()
  const active = activeHref(nav, current)
  const name = workspace ?? workspaces[0]
  const canSwitch = !!onWorkspaceChange && workspaces.some((other) => other !== name)

  const switcher = name && (
    <>
      <Avatar size="sm">
        <AvatarFallback>{initials(name)}</AvatarFallback>
      </Avatar>
      <span className="font-medium text-ink">{name}</span>
    </>
  )

  return (
    <Sidebar collapsed={collapsed} className={className}>
      <SidebarHeader>
        <div className={cn("relative", !name && "h-10")}>
          {name && canSwitch && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                {/* On the rail the expand button covers this one, so it steps out of the tab order. */}
                <SidebarMenuButton
                  aria-label={`Workspace: ${name}`}
                  inert={collapsed}
                  className={cn("h-10", onToggle && "w-[calc(100%-var(--control)-4px)]")}
                >
                  {switcher}
                  <ChevronsUpDownIcon className="ms-auto size-3.5" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-52">
                <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={name} onValueChange={onWorkspaceChange}>
                  {workspaces.map((other) => (
                    <DropdownMenuRadioItem key={other} value={other}>
                      {other}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          {name && !canSwitch && <div className="flex h-10 items-center gap-2.5 overflow-hidden pe-9 ps-2 whitespace-nowrap group-data-[collapsed=true]/sidebar:[&>*:not(:first-child)]:opacity-0">{switcher}</div>}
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
                    ? "top-0 start-0 rounded-lg! bg-hover text-ink opacity-0 duration-0 hover:opacity-100 hover:duration-(--motion-fast) focus-visible:opacity-100"
                    : "top-1/2 end-0 -translate-y-1/2"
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
              <Kbd aria-hidden className="ms-auto">
                {searchKey}
              </Kbd>
            </SidebarMenuButton>
          </RailTip>
        )}
      </SidebarHeader>

      <SidebarContent>
        <nav aria-label="Main" className="flex flex-col gap-5">
          {nav.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarMenu>
                {group.items.map((item) => ({ ...item, count: counts[item.href] ?? item.count })).map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <RailTip label={item.title} collapsed={collapsed}>
                      <SidebarMenuButton asChild isActive={active === item.href}>
                        <a
                          href={item.href}
                          onClick={(event) => followLink(event, item.href, onNavigate)}
                        >
                          <item.icon variant={active === item.href ? "solid" : "outline"} />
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

      {user && (
        <SidebarFooter>
          {onAccount || onSignOut ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton aria-label={`Account: ${user.name}`} className="h-11">
                  <Person user={user} />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" side="top" className="w-52">
                {onAccount && (
                  <DropdownMenuItem onSelect={onAccount}>
                    <SettingsIcon />
                    Account settings
                  </DropdownMenuItem>
                )}
                {onAccount && onSignOut && <DropdownMenuSeparator />}
                {onSignOut && (
                  <DropdownMenuItem onSelect={onSignOut}>
                    <LogOutIcon />
                    Sign out
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex h-11 items-center gap-2.5 overflow-hidden px-2 group-data-[collapsed=true]/sidebar:[&>*:not(:first-child)]:opacity-0">
              <Person user={user} />
            </div>
          )}
        </SidebarFooter>
      )}
    </Sidebar>
  )
}

/* Set by AppFrame. An AppShell inside one draws only its page. Its value is the phone menu button. */
const FrameContext = React.createContext<React.ReactNode>(null)

/*
 * The part that stays while the pages change: the sidebar, and the phone menu
 * under 768px. Put it in a layout, with your page inside. The AppShell of the
 * page then draws only its bar and its content, so the sidebar keeps its
 * width, its workspace, its scroll and the focus from page to page.
 */
function AppFrame({
  layout = "flat",
  defaultCollapsed = false,
  onCollapsedChange,
  workspace: controlled,
  onWorkspaceChange,
  className,
  children,
  ...sidebar
}: ShellOptions & Pick<SidebarProps, "current"> & { className?: string; children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed)
  const [menu, setMenu] = React.useState(false)
  /* Kept here, so the sidebar and the phone menu never disagree. */
  const [own, setOwn] = React.useState<string>()
  const workspace = controlled ?? sidebar.workspaces?.find((name) => name === own) ?? sidebar.workspaces?.[0]
  const { current, onNavigate, onSearch, onAccount, onSignOut } = sidebar
  const look = LAYOUTS[layout]

  /* The Back button changes the page too, and the open phone menu would stay over it. */
  const [page, setPage] = React.useState(current)
  if (page !== current) {
    setPage(current)
    setMenu(false)
  }

  function toggle() {
    setCollapsed(!collapsed)
    onCollapsedChange?.(!collapsed)
  }

  function switchTo(next: string) {
    setOwn(next)
    onWorkspaceChange?.(next)
  }

  /* In the phone menu, going somewhere closes the menu first. */
  const closing = (go?: () => void) =>
    go &&
    (() => {
      setMenu(false)
      go()
    })

  return (
    <div
      data-slot="app-shell"
      data-layout={layout}
      className={cn("flex h-dvh w-full overflow-hidden text-[length:var(--fs-ui)] text-ink", look.root, className)}
    >
      <a
        href="#app-main"
        onClick={skip}
        className="fixed top-2 start-2 z-50 -translate-y-16 rounded-full bg-ink px-4 py-2 font-medium text-page focus-ring focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className={cn("hidden shrink-0 md:block", look.side)}>
        <AppSidebar {...sidebar} workspace={workspace} onWorkspaceChange={onWorkspaceChange && switchTo} collapsed={collapsed} onToggle={toggle} className={look.sidebar} />
      </div>
      <div className={cn("flex min-w-0 flex-1 flex-col overflow-hidden bg-page", look.main)}>
        <FrameContext.Provider
          value={
            <Sheet open={menu} onOpenChange={setMenu}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu" className="-ms-1.5 md:hidden">
                  <MenuIcon />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" showCloseButton={false} className="w-[280px] gap-0 p-0">
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">The pages of this workspace.</SheetDescription>
                <AppSidebar
                  {...sidebar}
                  workspace={workspace}
                  onWorkspaceChange={onWorkspaceChange && switchTo}
                  onAccount={closing(onAccount)}
                  onSignOut={closing(onSignOut)}
                  onSearch={closing(onSearch)}
                  onNavigate={
                    onNavigate &&
                    ((href) => {
                      setMenu(false)
                      onNavigate(href)
                    })
                  }
                  className="w-full border-e-0"
                />
              </SheetContent>
            </Sheet>
          }
        >
          {children}
        </FrameContext.Provider>
      </div>
    </div>
  )
}

type AppShellProps = ShellOptions & {
  /** The path of the page. The item it belongs to is marked, so /projects/12 marks Projects. */
  current?: string
  /** The name of the page, in the bar. Pass "" when the page draws its own heading. */
  title: React.ReactNode
  /** Buttons at the end of the bar. */
  actions?: React.ReactNode
  /** The page runs to the edges and scrolls its own parts: a chat, or a list with a panel beside it. */
  flush?: boolean
  className?: string
  children: React.ReactNode
}

/*
 * A page of an app: the sidebar, a bar with the page title, and the page. It
 * fills the window and only the page scrolls. Inside an AppFrame it is just
 * the bar and the page, and what it says about the sidebar is left out.
 */
function AppShell({ title, actions, flush = false, children, ...frame }: AppShellProps) {
  const menu = React.useContext(FrameContext)

  if (!menu)
    return (
      <AppFrame {...frame}>
        <AppShell title={title} actions={actions} flush={flush}>
          {children}
        </AppShell>
      </AppFrame>
    )

  return (
    <>
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-line px-4 md:px-6">
        {menu}
        {title ? (
          <h1 className="min-w-0 flex-1 truncate text-[15px] font-semibold tracking-[-0.01em]">{title}</h1>
        ) : (
          <span className="flex-1" />
        )}
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </header>
      {/* relative keeps hidden text inside the part that scrolls, or it would stretch the document. */}
      <main id="app-main" className={cn("relative min-h-0 flex-1 outline-none", flush ? "overflow-hidden" : "overflow-y-auto p-4 md:p-6")}>
        {children}
      </main>
    </>
  )
}

export { APP_NAV, AppFrame, AppShell, activeHref, pathOf, type AppShellLayout, type AppShellProps, type NavGroup, type NavItem, type ShellOptions, type ShellUser }
