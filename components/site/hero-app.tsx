"use client";

import { useState } from "react";
import {
  ChevronsUpDownIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  CircleDotIcon,
  FilterIcon,
  FolderIcon,
  InboxIcon,
  LayersIcon,
  PlusIcon,
  SearchIcon,
  SquareCheckIcon,
  UserIcon,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type Status = "backlog" | "progress" | "done";

const STATUS: Record<Status, React.ReactNode> = {
  backlog: <CircleDashedIcon className="text-ink-3" />,
  progress: <CircleDotIcon className="text-warn" />,
  done: <CircleCheckIcon className="text-ok" />,
};

const LABELS: Record<string, string> = {
  Backend: "#4c8bf5",
  Design: "#a371f7",
  Billing: "#e5a23a",
  Mobile: "#2fb67c",
};

const ISSUES: { id: string; title: string; status: Status; label?: string; who: string; date: string }[] = [
  { id: "NW-142", title: "Rate limit the public export endpoint", status: "progress", label: "Backend", who: "JR", date: "Dec 22" },
  { id: "NW-141", title: "Invoice PDF cuts off long company names", status: "progress", label: "Billing", who: "MA", date: "Dec 22" },
  { id: "NW-139", title: "Empty state for projects with no members", status: "backlog", label: "Design", who: "SO", date: "Dec 23" },
  { id: "NW-137", title: "Offline banner on the iOS app", status: "backlog", label: "Mobile", who: "KD", date: "Dec 27" },
  { id: "NW-131", title: "Move the settings page to the new form fields", status: "done", who: "AC", date: "Dec 19" },
  { id: "NW-128", title: "SSO for workspaces on the Team plan", status: "done", label: "Backend", who: "JR", date: "Dec 18" },
];

const NAV = [
  { icon: <InboxIcon />, label: "Inbox", count: 3 },
  { icon: <UserIcon />, label: "My issues" },
  { icon: <SquareCheckIcon />, label: "Issues", active: true },
  { icon: <FolderIcon />, label: "Projects" },
  { icon: <LayersIcon />, label: "Views" },
];

/** The window in the hero: a small issue tracker built only from Plain parts. */
export function HeroApp({ header }: { header?: React.ReactNode }) {
  const [tab, setTab] = useState("all");
  const [picked, setPicked] = useState<Record<string, boolean>>({ "NW-141": true });

  const rows = ISSUES.filter((i) => tab === "all" || i.status === tab);
  const pickedCount = Object.values(picked).filter(Boolean).length;

  return (
    <div className="overflow-hidden rounded-[22px] border border-line bg-surface text-left shadow-pop">
      {header}
      <div className="grid md:grid-cols-[216px_1fr]">
        <aside className="hidden flex-col gap-0.5 border-r border-line bg-canvas p-2.5 md:flex">
          <div className="mb-2 flex h-nav items-center gap-2 rounded-lg px-1.5">
            <span className="grid size-5 place-items-center rounded-md bg-ink text-[11px] font-semibold text-page">N</span>
            <span className="flex-1 font-medium">Northwind</span>
            <ChevronsUpDownIcon className="size-3.5 text-ink-3" />
          </div>
          <div className="mb-2 flex h-nav items-center gap-2 rounded-lg border border-line bg-page px-2.5 text-ink-3">
            <SearchIcon className="size-3.5" />
            <span className="flex-1">Search</span>
            <kbd className="font-mono text-[11px]">⌘K</kbd>
          </div>
          {NAV.map((n) => (
            <div
              key={n.label}
              className={cn(
                "flex h-nav items-center gap-2.5 rounded-lg px-2.5 [&_svg]:size-4",
                n.active ? "bg-nav-on font-medium text-ink shadow-nav" : "text-ink/70",
              )}
            >
              <span className={n.active ? "text-ink" : "text-ink-3"}>{n.icon}</span>
              <span className="flex-1">{n.label}</span>
              {n.count && <span className="text-[12px] text-ink-3 tabular-nums">{n.count}</span>}
            </div>
          ))}
          <p className="mt-4 mb-1 px-2.5 text-[12px] text-ink-2">Teams</p>
          {[
            ["Web", "#4c8bf5"],
            ["Mobile", "#2fb67c"],
          ].map(([t, c]) => (
            <div key={t} className="flex h-nav items-center gap-2.5 rounded-lg px-2.5 text-ink/70">
              <span className="grid size-4 place-items-center">
                <span className="size-2 rounded-full" style={{ background: c }} />
              </span>
              {t}
            </div>
          ))}
        </aside>

        <div className="min-w-0 bg-page">
          <div className="flex h-14 items-center gap-2 border-b border-line px-4 sm:px-5">
            <h3 className="mr-auto text-[15px] font-semibold tracking-[-0.01em]">Issues</h3>
            <Input placeholder="Search issues" className="hidden w-44 lg:block" aria-label="Search issues" />
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary" size="icon" aria-label="Filter">
                  <FilterIcon />
                </Button>
              </TooltipTrigger>
              <TooltipContent shortcut="F">Filter</TooltipContent>
            </Tooltip>
            <Button>
              <PlusIcon />
              New issue
            </Button>
          </div>
          <div className="flex h-12 items-center justify-between gap-3 px-4 sm:px-5">
            <Tabs value={tab} onValueChange={setTab}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="progress">Active</TabsTrigger>
                <TabsTrigger value="backlog">Backlog</TabsTrigger>
                <TabsTrigger value="done" className="hidden sm:inline-flex">
                  Done
                </TabsTrigger>
              </TabsList>
            </Tabs>
            <span className="hidden text-[12.5px] text-ink-3 sm:block">
              {pickedCount > 0 ? `${pickedCount} selected` : `${rows.length} issues`}
            </span>
          </div>
          <div className="h-[calc(var(--row)*6)] border-t border-line-soft">
            {rows.map((i) => (
              <div
                key={i.id}
                className={cn(
                  "flex h-row items-center gap-3 border-b border-line-soft px-4 hover:bg-hover sm:px-5 [&_svg]:size-4",
                  picked[i.id] && "bg-brand/[0.06] hover:bg-brand/[0.09]",
                )}
              >
                <Checkbox
                  aria-label={`Select ${i.id}`}
                  checked={!!picked[i.id]}
                  onCheckedChange={(v) => setPicked((p) => ({ ...p, [i.id]: v === true }))}
                />
                <span className="hidden w-14 font-mono text-[12px] text-ink-3 sm:block">{i.id}</span>
                {STATUS[i.status]}
                <span className="min-w-0 flex-1 truncate">{i.title}</span>
                {i.label && (
                  <Badge dot={LABELS[i.label]} className="hidden md:inline-flex">
                    {i.label}
                  </Badge>
                )}
                <Avatar size="xs">
                  <AvatarFallback>{i.who}</AvatarFallback>
                </Avatar>
                <span className="hidden w-12 text-right font-mono text-[12px] text-ink-3 sm:block">{i.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
