"use client";

import { useState } from "react";

import { AppShell, type AppShellLayout } from "@/components/blocks/app-shell";
import { LayoutIcon } from "@/components/icons/layout";
import { Button } from "@/components/ui/button";
import { EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "@/components/ui/empty-state";
import { toast } from "@/components/ui/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { SHELL } from "../samples/shell";

const LAYOUTS: { value: AppShellLayout; label: string }[] = [
  { value: "flat", label: "Flat" },
  { value: "inset", label: "Inset" },
  { value: "floating", label: "Floating" },
  { value: "island", label: "Island" },
];

export default function AppShellDemo() {
  const [layout, setLayout] = useState<AppShellLayout>("flat");
  const [current, setCurrent] = useState("/projects");
  const page = current.split("/").at(-1) ?? "";
  const title = page.slice(0, 1).toUpperCase() + page.slice(1);
  return (
    <AppShell
      {...SHELL}
      onWorkspaceChange={(workspace) => toast(`Open ${workspace}`)}
      onAccount={() => setCurrent("/settings")}
      onSignOut={() => toast("Sign out here")}
      layout={layout}
      title={title}
      current={current}
      onNavigate={setCurrent}
      onSearch={() => toast("Open your command menu here")}
      actions={<Button onClick={() => toast("Your main action goes here")}>New</Button>}
    >
      <EmptyState className="min-h-full">
        <EmptyStateIcon>
          <LayoutIcon />
        </EmptyStateIcon>
        <EmptyStateTitle>Your page goes here</EmptyStateTitle>
        <EmptyStateDescription>Try the four layouts, collapse the sidebar, or make the window narrow.</EmptyStateDescription>
        <EmptyStateActions>
          <ToggleGroup type="single" aria-label="Layout" value={layout} onValueChange={(v) => v && setLayout(v as AppShellLayout)}>
            {LAYOUTS.map((l) => (
              <ToggleGroupItem key={l.value} value={l.value}>
                {l.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </EmptyStateActions>
      </EmptyState>
    </AppShell>
  );
}
