"use client"

import { useState } from "react"

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar"

export function ViewOptions() {
  const [sidebar, setSidebar] = useState(true)
  const [statusBar, setStatusBar] = useState(false)
  const [density, setDensity] = useState("comfortable")

  return (
    <div className="flex flex-col items-center gap-4">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarLabel>Panels</MenubarLabel>
            <MenubarCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>
              Sidebar
            </MenubarCheckboxItem>
            <MenubarCheckboxItem checked={statusBar} onCheckedChange={setStatusBar}>
              Status bar
            </MenubarCheckboxItem>
            <MenubarSeparator />
            <MenubarLabel>Density</MenubarLabel>
            <MenubarRadioGroup value={density} onValueChange={setDensity}>
              <MenubarRadioItem value="comfortable">Comfortable</MenubarRadioItem>
              <MenubarRadioItem value="compact">Compact</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p className="text-ink-2">
        Sidebar {sidebar ? "on" : "off"}, status bar {statusBar ? "on" : "off"}, {density} density.
      </p>
    </div>
  )
}

export function Submenus() {
  const [last, setLast] = useState("Nothing yet")

  return (
    <div className="flex flex-col items-center gap-4">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onSelect={() => setLast("New issue")}>
              New issue <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarSub>
              <MenubarSubTrigger>Export as</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem onSelect={() => setLast("Export as CSV")}>CSV</MenubarItem>
                <MenubarItem onSelect={() => setLast("Export as PDF")}>PDF</MenubarItem>
                <MenubarItem onSelect={() => setLast("Export as JSON")}>JSON</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem onSelect={() => setLast("Print")}>
              Print <MenubarShortcut>⌘P</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <p className="text-ink-2">Last action: {last}.</p>
    </div>
  )
}

export function ProjectMenu() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>Project</MenubarTrigger>
        <MenubarContent>
          <MenubarLabel>Website redesign</MenubarLabel>
          <MenubarItem>Rename</MenubarItem>
          <MenubarItem>Duplicate</MenubarItem>
          <MenubarItem disabled>Archive</MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="destructive">Delete project</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Help</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Keyboard shortcuts <MenubarShortcut>⌘/</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>Contact support</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}
