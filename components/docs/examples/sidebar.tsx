"use client"

import { useState } from "react"

import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down"
import { FileTextIcon } from "@/components/icons/file-text"
import { FolderIcon } from "@/components/icons/folder"
import { InboxIcon } from "@/components/icons/inbox"
import { SettingsIcon } from "@/components/icons/settings"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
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
  SidebarMenuSub,
} from "@/components/ui/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export function NestedItems() {
  const [open, setOpen] = useState(true)
  const [active, setActive] = useState("Roadmap")
  const projects = ["Roadmap", "Website redesign", "Mobile app"]

  return (
    <div className="flex h-[300px] w-[264px] max-w-full overflow-hidden rounded-xl border border-line">
      <Sidebar aria-label="Workspace" className="w-full border-r-0">
        <SidebarContent className="pt-4">
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive={active === "Inbox"} onClick={() => setActive("Inbox")}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>12</SidebarMenuBadge>
              </SidebarMenuItem>
              <Collapsible asChild open={open} onOpenChange={setOpen}>
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton>
                      <FolderIcon />
                      <span>Projects</span>
                      <ChevronRightIcon
                        play="none"
                        className={cn(
                          "ml-auto size-3.5 transition-transform duration-(--motion-base) motion-reduce:transition-none",
                          open && "rotate-90"
                        )}
                      />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {projects.map((name) => (
                        <SidebarMenuItem key={name}>
                          <SidebarMenuButton isActive={active === name} onClick={() => setActive(name)}>
                            <span>{name}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </div>
  )
}

export function WorkspaceSidebar() {
  const [active, setActive] = useState("Inbox")
  const items = [
    { label: "Inbox", icon: <InboxIcon /> },
    { label: "Projects", icon: <FolderIcon /> },
    { label: "Docs", icon: <FileTextIcon /> },
  ]

  return (
    <div className="flex h-[340px] w-[264px] max-w-full overflow-hidden rounded-xl border border-line">
      <Sidebar aria-label="Acme workspace" className="w-full border-r-0">
        <SidebarHeader>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton className="h-10!">
                <Avatar size="sm">
                  <AvatarFallback>AC</AvatarFallback>
                </Avatar>
                <span className="font-medium text-ink">Acme</span>
                <ChevronsUpDownIcon className="ml-auto size-3.5" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem>Acme</DropdownMenuItem>
              <DropdownMenuItem>Northwind</DropdownMenuItem>
              <DropdownMenuItem>Create workspace</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton isActive={active === item.label} onClick={() => setActive(item.label)}>
                    {item.icon}
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <div className="flex items-center gap-2.5 px-2">
            <Avatar size="sm">
              <AvatarFallback>JR</AvatarFallback>
            </Avatar>
            <div className="min-w-0 leading-tight">
              <p className="truncate font-medium">Jo Rivera</p>
              <p className="truncate text-[12.5px] text-ink-2">jo@acme.dev</p>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
    </div>
  )
}

export function IconRail() {
  const [active, setActive] = useState("Inbox")
  const items = [
    { label: "Inbox", icon: <InboxIcon />, count: 12 },
    { label: "Projects", icon: <FolderIcon /> },
    { label: "Docs", icon: <FileTextIcon /> },
    { label: "Settings", icon: <SettingsIcon /> },
  ]

  return (
    <div className="flex h-[260px] w-[66px] overflow-hidden rounded-xl border border-line">
      <Sidebar collapsed aria-label="Workspace" className="border-r-0">
        <SidebarContent className="pt-4">
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <Tooltip delayDuration={0}>
                    <TooltipTrigger asChild>
                      <SidebarMenuButton isActive={active === item.label} onClick={() => setActive(item.label)}>
                        {item.icon}
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </TooltipTrigger>
                    <TooltipContent side="right">{item.label}</TooltipContent>
                  </Tooltip>
                  {item.count && <SidebarMenuBadge>{item.count}</SidebarMenuBadge>}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </div>
  )
}
