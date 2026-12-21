"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import {
  ArchiveIcon,
  BellIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  CircleDotIcon,
  CopyIcon,
  LinkIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  StarIcon,
  Trash2Icon,
  UploadIcon,
} from "lucide-react";

import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { menuItemClasses, menuPanelClasses } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

import { CopyPill } from "./copy";

function Card({
  name,
  add,
  note,
  className,
  stage,
  children,
}: {
  name: string;
  /** Registry names this card installs. */
  add: string[];
  note: string;
  className?: string;
  stage?: string;
  children: React.ReactNode;
}) {
  const command = `npx shadcn@latest add ${add.map((a) => `@plain/${a}`).join(" ")}`;
  return (
    <div className={cn("flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card", className)}>
      <div className={cn("flex min-h-[200px] flex-1 sm:min-h-[232px] items-center justify-center bg-page p-6", stage)}>{children}</div>
      <div className="flex items-center gap-3 border-t border-line py-3.5 pr-3.5 pl-5">
        <div className="min-w-0 flex-1">
          <h3 className="text-[14px] font-medium">{name}</h3>
          <p className="truncate text-[13px] text-ink-3">{note}</p>
        </div>
        <CopyPill label={`${add[0]}${add.length > 1 ? ` +${add.length - 1}` : ""}`} value={command} />
      </div>
    </div>
  );
}

function Buttons() {
  return (
    <Card name="Button" add={["button"]} note="Ink for the main action, grey or outline for the rest" className="lg:col-span-2" stage="flex-col gap-5">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button>
          <PlusIcon />
          New issue
        </Button>
        <Button variant="secondary">Filter</Button>
        <Button variant="outline">
          <UploadIcon />
          Upload
        </Button>
        <Button variant="ghost">Cancel</Button>
        <Button variant="destructive">Delete project</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button size="xs" variant="secondary">
          Extra small
        </Button>
        <Button size="sm" variant="secondary">
          Small
        </Button>
        <Button size="lg" variant="outline">
          Large
        </Button>
        <Button size="icon" variant="secondary" aria-label="Search">
          <SearchIcon />
        </Button>
        <Button size="icon" variant="outline" aria-label="Notifications">
          <BellIcon />
        </Button>
      </div>
    </Card>
  );
}

function Tooltips() {
  return (
    <Card name="Tooltip" add={["tooltip"]} note="An ink chip, shortcut in mono, no arrow" stage="flex-col gap-2.5">
      <span aria-hidden className="inline-flex items-center gap-2 rounded-lg bg-ink px-2.5 py-1.5 text-[12.5px] leading-tight font-medium text-page shadow-pop">
        Star issue
        <kbd className="font-mono text-[11.5px] font-normal text-page/60">S</kbd>
      </span>
      <div className="flex gap-1.5">
        {[
          { icon: <PencilIcon />, label: "Edit", key: "E" },
          { icon: <StarIcon />, label: "Star issue", key: "S" },
          { icon: <LinkIcon />, label: "Copy link", key: "⌘L" },
        ].map((t) => (
          <Tooltip key={t.label}>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="icon" aria-label={t.label}>
                {t.icon}
              </Button>
            </TooltipTrigger>
            <TooltipContent shortcut={t.key}>{t.label}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </Card>
  );
}

function Fields() {
  return (
    <Card name="Input and textarea" add={["input", "textarea", "label"]} note="Hairline border, accent ring on focus" stage="flex-col items-stretch gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor="lp-name">Project name</Label>
        <Input id="lp-name" defaultValue="Northwind web" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="lp-about">Description</Label>
        <Textarea id="lp-about" placeholder="What is this project for?" className="min-h-16" />
      </div>
    </Card>
  );
}

function Selects() {
  return (
    <Card name="Select" add={["select"]} note="Same field look, same menu panel" stage="flex-col items-stretch gap-1.5">
      <Label>Status</Label>
      <Select defaultValue="progress">
        <SelectTrigger className="w-full" aria-label="Status">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="backlog">
            <CircleDashedIcon className="text-ink-3" />
            Backlog
          </SelectItem>
          <SelectItem value="progress">
            <CircleDotIcon className="text-warn" />
            In progress
          </SelectItem>
          <SelectItem value="done">
            <CircleCheckIcon className="text-ok" />
            Done
          </SelectItem>
        </SelectContent>
      </Select>
      <p className="mt-1 text-[12.5px] text-ink-3">Open it. Arrow keys and type-ahead work.</p>
    </Card>
  );
}

function Toggles() {
  const rows = [
    { id: "lp-digest", label: "Email digest", hint: "Every Monday at 9:00" },
    { id: "lp-mentions", label: "Mentions", hint: "When someone tags you" },
  ];
  return (
    <Card name="Checkbox and switch" add={["checkbox", "switch"]} note="Filled with the accent when on" stage="flex-col items-stretch gap-0 py-3">
      {rows.map((r, n) => (
        <div key={r.id} className="flex items-center justify-between gap-4 border-b border-line-soft py-3 last:border-b-0">
          <div>
            <Label htmlFor={r.id}>{r.label}</Label>
            <p className="text-[12.5px] text-ink-3">{r.hint}</p>
          </div>
          <Switch id={r.id} defaultChecked={n === 0} />
        </div>
      ))}
      <div className="flex items-center gap-2.5 pt-3">
        <Checkbox id="lp-terms" defaultChecked />
        <Label htmlFor="lp-terms">Send me product updates</Label>
      </div>
    </Card>
  );
}

function TabLooks() {
  const [view, setView] = useState("all");
  const [range, setRange] = useState("7d");
  const [section, setSection] = useState("general");
  return (
    <Card name="Tabs" add={["tabs"]} note="Pill for views, segmented for settings, line for sections" className="lg:col-span-2" stage="flex-col gap-6">
      <Tabs value={view} onValueChange={setView}>
        <TabsList>
          <TabsTrigger value="all">All issues</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="backlog">Backlog</TabsTrigger>
        </TabsList>
      </Tabs>
      <Tabs value={range} onValueChange={setRange}>
        <TabsList variant="segmented">
          <TabsTrigger value="24h">24h</TabsTrigger>
          <TabsTrigger value="7d">7 days</TabsTrigger>
          <TabsTrigger value="30d">30 days</TabsTrigger>
          <TabsTrigger value="12m">12 months</TabsTrigger>
        </TabsList>
      </Tabs>
      <Tabs value={section} onValueChange={setSection}>
        <TabsList variant="line">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>
      </Tabs>
    </Card>
  );
}

function Badges() {
  return (
    <Card name="Badge" add={["badge"]} note="Grey with a dot for labels, tinted for status" stage="flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        <Badge dot="#4c8bf5">Backend</Badge>
        <Badge dot="#a371f7">Design</Badge>
        <Badge dot="#e5a23a">Billing</Badge>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Badge variant="ok">Paid</Badge>
        <Badge variant="warn">Pending</Badge>
        <Badge variant="danger">Failed</Badge>
        <Badge variant="brand">Beta</Badge>
      </div>
    </Card>
  );
}

function Avatars() {
  return (
    <Card name="Avatar" add={["avatar"]} note="Four sizes, a status dot and groups" stage="flex-col gap-5">
      <div className="flex items-end gap-3">
        {(["xs", "sm", "default", "lg"] as const).map((s, n) => (
          <Avatar key={s} size={s}>
            <AvatarFallback>{["JR", "SO", "MA", "KD"][n]}</AvatarFallback>
            {s === "lg" && <AvatarBadge className="bg-ok" />}
          </Avatar>
        ))}
      </div>
      <AvatarGroup>
        {["AC", "JR", "SO", "MA"].map((i) => (
          <Avatar key={i}>
            <AvatarFallback>{i}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount>+6</AvatarGroupCount>
      </AvatarGroup>
    </Card>
  );
}

function Menu() {
  const items = [
    { icon: <PencilIcon />, label: "Rename", key: "R" },
    { icon: <CopyIcon />, label: "Duplicate", key: "⌘D" },
    { icon: <ArchiveIcon />, label: "Archive", key: "A" },
  ];
  return (
    <Card name="Dropdown menu" add={["dropdown-menu"]} note="Submenus, checks, radios and shortcuts" stage="items-start pt-8">
      <div aria-hidden className={cn(menuPanelClasses, "w-52")}>
        {items.map((i, n) => (
          <div key={i.label} className={cn(menuItemClasses, n === 0 && "bg-hover")}>
            {i.icon}
            <span className="flex-1">{i.label}</span>
            <span className="font-mono text-[11.5px] text-ink-3">{i.key}</span>
          </div>
        ))}
        <div className="-mx-1 my-1 h-px bg-line-soft" />
        <div className={cn(menuItemClasses, "text-danger [&_svg]:text-danger")}>
          <Trash2Icon />
          <span className="flex-1">Delete</span>
        </div>
      </div>
    </Card>
  );
}

function Dialogs() {
  return (
    <Card name="Dialog" add={["dialog"]} note="A card on a soft overlay, Cancel first" stage="flex-col gap-4">
      <div aria-hidden className="w-full max-w-[260px] rounded-[14px] border border-line bg-surface p-4 shadow-pop">
        <p className="font-semibold">Delete project?</p>
        <p className="mt-1 text-[12.5px] text-ink-2">Its 48 issues go with it.</p>
        <div className="mt-4 flex justify-end gap-2">
          <span className="inline-flex h-7 items-center rounded-pill px-3 text-[12.5px] font-medium">Cancel</span>
          <span className="inline-flex h-7 items-center rounded-pill bg-danger px-3 text-[12.5px] font-medium text-white">Delete</span>
        </div>
      </div>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm">
            Open the real one
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete project?</DialogTitle>
            <DialogDescription>Northwind web and its 48 issues will be deleted. You can&apos;t undo this.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button className="bg-danger text-white hover:bg-danger/90">Delete project</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
}

type Cat = "forms" | "overlays" | "display";

const ITEMS: { key: string; cat: Cat; el: React.ReactNode }[] = [
  { key: "button", cat: "forms", el: <Buttons /> },
  { key: "tooltip", cat: "overlays", el: <Tooltips /> },
  { key: "fields", cat: "forms", el: <Fields /> },
  { key: "select", cat: "forms", el: <Selects /> },
  { key: "toggles", cat: "forms", el: <Toggles /> },
  { key: "tabs", cat: "display", el: <TabLooks /> },
  { key: "badge", cat: "display", el: <Badges /> },
  { key: "avatar", cat: "display", el: <Avatars /> },
  { key: "menu", cat: "overlays", el: <Menu /> },
  { key: "dialog", cat: "overlays", el: <Dialogs /> },
];

const FILTERS: { value: "all" | Cat; label: string }[] = [
  { value: "all", label: "All" },
  { value: "forms", label: "Forms" },
  { value: "overlays", label: "Overlays" },
  { value: "display", label: "Display" },
];

/** The cards on the home page: the first five, then a link to the rest. */
export function ComponentPreview() {
  return (
    <div className="grid grid-flow-dense gap-4 md:grid-cols-2 lg:grid-cols-3">
      {ITEMS.slice(0, 5).map((i) => (
        <div key={i.key} className="contents">
          {i.el}
        </div>
      ))}
    </div>
  );
}

/** Every card, with a filter. */
export function ComponentGrid() {
  const [filter, setFilter] = useState<"all" | Cat>("all");
  const shown = ITEMS.filter((i) => filter === "all" || i.cat === filter);
  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Tabs value={filter} onValueChange={(v) => setFilter(v as "all" | Cat)}>
          <TabsList>
            {FILTERS.map((f) => (
              <TabsTrigger key={f.value} value={f.value}>
                {f.label}
                <span className="text-[12px] tabular-nums opacity-60">
                  {f.value === "all" ? ITEMS.length : ITEMS.filter((i) => i.cat === f.value).length}
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <Button asChild variant="ghost" size="sm">
          <Link href="/gallery">
            Every state, in the gallery
            <ArrowRightIcon />
          </Link>
        </Button>
      </div>
      <div className="grid grid-flow-dense gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((i) => (
          <div key={i.key} className="contents">
            {i.el}
          </div>
        ))}
      </div>
    </div>
  );
}
