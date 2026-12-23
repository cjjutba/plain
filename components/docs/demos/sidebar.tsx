"use client";

import { useState } from "react";

import { FileTextIcon } from "@/components/icons/file-text";
import { FolderIcon } from "@/components/icons/folder";
import { InboxIcon } from "@/components/icons/inbox";
import { PanelLeftIcon } from "@/components/icons/panel-left";
import { SettingsIcon } from "@/components/icons/settings";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function SidebarDemo() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("Inbox");
  const items = [
    { label: "Inbox", icon: <InboxIcon />, count: 12 },
    { label: "Projects", icon: <FolderIcon /> },
    { label: "Docs", icon: <FileTextIcon />, count: 3 },
  ];
  return (
    <div className="flex h-[300px] w-full max-w-[460px] overflow-hidden rounded-xl border border-line">
      <Sidebar collapsed={collapsed} className="w-[210px]">
        <SidebarHeader>
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon-sm" className="ml-1.5" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} onClick={() => setCollapsed((v) => !v)}>
                <PanelLeftIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">{collapsed ? "Expand" : "Collapse"}</TooltipContent>
          </Tooltip>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarMenu>
              {items.map((i) => (
                <SidebarMenuItem key={i.label}>
                  <SidebarMenuButton isActive={active === i.label} onClick={() => setActive(i.label)}>
                    {i.icon}
                    <span>{i.label}</span>
                  </SidebarMenuButton>
                  {i.count && <SidebarMenuBadge>{i.count}</SidebarMenuBadge>}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Account</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive={active === "Settings"} onClick={() => setActive("Settings")}>
                  <SettingsIcon />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <div className="flex min-w-0 flex-1 flex-col gap-3 bg-page p-5">
        <p className="font-medium">{active}</p>
        <Skeleton className="h-3.5 w-4/5 animate-none" />
        <Skeleton className="h-3.5 w-3/5 animate-none" />
        <Skeleton className="h-3.5 w-2/3 animate-none" />
      </div>
    </div>
  );
}
