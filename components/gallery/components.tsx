"use client";

import { useState } from "react";
import {
  ArchiveIcon,
  BellIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  CircleDotIcon,
  CopyIcon,
  EllipsisIcon,
  FilterIcon,
  LinkIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  StarIcon,
  TagIcon,
  Trash2Icon,
  UploadIcon,
  UserPlusIcon,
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
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import { Demo, Row, Section } from "./parts";

const STATUS = [
  { value: "backlog", label: "Backlog", icon: <CircleDashedIcon className="text-ink-3!" /> },
  { value: "progress", label: "In progress", icon: <CircleDotIcon className="text-warn!" /> },
  { value: "done", label: "Done", icon: <CircleCheckIcon className="text-ok!" /> },
];

const ISSUES = [
  { id: "NW-142", title: "Rate limit the public export endpoint", status: "progress" },
  { id: "NW-139", title: "Empty state for projects with no members", status: "backlog" },
  { id: "NW-128", title: "SSO for workspaces on the Team plan", status: "done" },
];

function Buttons() {
  return (
    <>
      <Demo title="Button" note="Pills. Ink for the main action, grey or outline for the rest" className="lg:col-span-2" stage="flex-col items-start gap-5">
        <Row label="variant">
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
          <Button variant="link">View changelog</Button>
        </Row>
        <Row label="size">
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button>Default</Button>
          <Button size="lg">Large</Button>
        </Row>
        <Row label="icon">
          <Button size="icon-xs" variant="ghost" aria-label="More">
            <EllipsisIcon />
          </Button>
          <Button size="icon-sm" variant="secondary" aria-label="Filter">
            <FilterIcon />
          </Button>
          <Button size="icon" variant="outline" aria-label="Notifications">
            <BellIcon />
          </Button>
          <Button size="icon" aria-label="New issue">
            <PlusIcon />
          </Button>
          <Button size="icon-lg" variant="secondary" aria-label="Search">
            <SearchIcon />
          </Button>
        </Row>
        <Row label="state">
          <Button disabled>Disabled</Button>
          <Button variant="outline" disabled>
            Disabled
          </Button>
        </Row>
      </Demo>
    </>
  );
}

function Fields() {
  return (
    <>
      <Demo title="Input and textarea" note="White field, hairline border, accent ring on focus" stage="flex-col items-stretch gap-5">
        <div className="grid gap-2">
          <Label htmlFor="g-name">Workspace name</Label>
          <Input id="g-name" defaultValue="Northwind" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="g-url">Workspace URL</Label>
          <Input id="g-url" defaultValue="north wind" aria-invalid aria-describedby="g-url-err" />
          <p id="g-url-err" className="text-[12.5px] text-danger">
            Use letters, numbers and dashes only.
          </p>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="g-desc">Description</Label>
          <Textarea id="g-desc" placeholder="What does this team work on?" />
        </div>
        <Input placeholder="Disabled" disabled />
      </Demo>

      <Demo title="Select" note="Same field as input, menu from the same panel as dropdowns" stage="flex-col items-stretch gap-5">
        <div className="grid gap-2">
          <Label>Status</Label>
          <Select defaultValue="progress">
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STATUS.map((s) => (
                <SelectItem key={s.value} value={s.value}>
                  {s.icon}
                  {s.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label>Assignee</Label>
          <Select>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Pick someone" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Team</SelectLabel>
                <SelectItem value="jo">Jo Reyes</SelectItem>
                <SelectItem value="sam">Sam Ortiz</SelectItem>
                <SelectItem value="ana">Ana Cruz</SelectItem>
              </SelectGroup>
              <SelectSeparator />
              <SelectItem value="none">No assignee</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="week">
            <SelectTrigger size="sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This week</SelectItem>
              <SelectItem value="month">This month</SelectItem>
              <SelectItem value="year">This year</SelectItem>
            </SelectContent>
          </Select>
          <span className="text-[12.5px] text-ink-3">Small, for toolbars</span>
        </div>
      </Demo>
    </>
  );
}

function Toggles() {
  return (
    <>
      <Demo title="Checkbox" note="Fills with the accent when checked" stage="flex-col items-start gap-3.5">
        {[
          ["c1", "Email me a weekly summary", true],
          ["c2", "Notify me when I'm mentioned", false],
          ["c3", "Select all issues", "indeterminate"],
          ["c4", "Share with guests (Team plan)", false, true],
        ].map(([id, label, checked, disabled]) => (
          <div key={id as string} className="flex items-center gap-2.5">
            <Checkbox id={id as string} defaultChecked={checked as boolean | "indeterminate"} disabled={!!disabled} />
            <Label htmlFor={id as string} className="font-normal">
              {label}
            </Label>
          </div>
        ))}
      </Demo>

      <Demo title="Switch" note="Accent when on, grey when off" stage="flex-col items-stretch gap-0 p-0">
        {[
          ["s1", "Morning digest", "A summary of yesterday at 8:00", true, "default"],
          ["s2", "Status changes", "When an issue you follow moves", false, "default"],
          ["s3", "Compact", "Small size, for dense settings", true, "sm"],
        ].map(([id, t, d, on, size]) => (
          <div key={id as string} className="flex items-center justify-between gap-4 border-t border-line px-5 py-3.5 first:border-t-0">
            <div>
              <Label htmlFor={id as string}>{t}</Label>
              <p className="mt-1 text-[13px] text-ink-2">{d}</p>
            </div>
            <Switch id={id as string} defaultChecked={on as boolean} size={size as "sm" | "default"} />
          </div>
        ))}
      </Demo>
    </>
  );
}

function Labels() {
  return (
    <>
      <Demo title="Badge" note="Grey label chips, tinted status badges" stage="flex-col items-start gap-4">
        <Row label="label">
          <Badge dot="#4c8bf5">Backend</Badge>
          <Badge dot="#a371f7">Design</Badge>
          <Badge dot="#e5484d">Bug</Badge>
          <Badge>No dot</Badge>
        </Row>
        <Row label="status">
          <Badge variant="ok" dot="current">Paid</Badge>
          <Badge variant="warn" dot="current">Pending</Badge>
          <Badge variant="danger" dot="current">Overdue</Badge>
          <Badge variant="brand">New</Badge>
        </Row>
        <Row label="other">
          <Badge variant="solid">Pro</Badge>
          <Badge variant="outline">Draft</Badge>
          <Badge variant="outline" className="font-mono font-normal">
            v1.2.0
          </Badge>
        </Row>
      </Demo>

      <Demo title="Avatar" note="Initials on grey until a photo loads" stage="flex-col items-start gap-4">
        <Row label="size">
          <Avatar size="xs">
            <AvatarFallback>JR</AvatarFallback>
          </Avatar>
          <Avatar size="sm">
            <AvatarFallback>JR</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>JR</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>JR</AvatarFallback>
            <AvatarBadge />
          </Avatar>
        </Row>
        <Row label="group">
          <AvatarGroup>
            {["JR", "SO", "AC", "ML"].map((i) => (
              <Avatar key={i}>
                <AvatarFallback>{i}</AvatarFallback>
              </Avatar>
            ))}
            <AvatarGroupCount>+3</AvatarGroupCount>
          </AvatarGroup>
        </Row>
      </Demo>
    </>
  );
}

function TabDemos() {
  return (
    <Demo title="Tabs" note="Three looks: pill, segmented, line" className="lg:col-span-2" stage="grid gap-8 md:grid-cols-3 items-start">
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All issues</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="backlog">Backlog</TabsTrigger>
        </TabsList>
        <TabsContent value="all" className="text-[13px] text-ink-2">
          Pill. Default, for switching views above a list.
        </TabsContent>
        <TabsContent value="active" className="text-[13px] text-ink-2">
          12 active issues.
        </TabsContent>
        <TabsContent value="backlog" className="text-[13px] text-ink-2">
          34 issues in the backlog.
        </TabsContent>
      </Tabs>

      <Tabs defaultValue="month">
        <TabsList variant="segmented">
          <TabsTrigger value="week">Week</TabsTrigger>
          <TabsTrigger value="month">Month</TabsTrigger>
          <TabsTrigger value="year">Year</TabsTrigger>
        </TabsList>
        <TabsContent value="week" className="text-[13px] text-ink-2">
          Last 7 days.
        </TabsContent>
        <TabsContent value="month" className="text-[13px] text-ink-2">
          Segmented. For small settings and ranges.
        </TabsContent>
        <TabsContent value="year" className="text-[13px] text-ink-2">
          Last 12 months.
        </TabsContent>
      </Tabs>

      <Tabs defaultValue="general">
        <TabsList variant="line">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>
        <TabsContent value="general" className="text-[13px] text-ink-2">
          Line. For sections of a page.
        </TabsContent>
        <TabsContent value="members" className="text-[13px] text-ink-2">
          8 members.
        </TabsContent>
        <TabsContent value="billing" className="text-[13px] text-ink-2">
          Team plan, renews Jan 4.
        </TabsContent>
      </Tabs>
    </Demo>
  );
}

function Overlays() {
  const [status, setStatus] = useState("progress");
  const [labels, setLabels] = useState({ backend: true, design: false, bug: false });

  return (
    <>
      <Demo title="Tooltip" note="Ink chip, shortcut in mono" stage="gap-2">
        {[
          ["Search", "⌘K", <SearchIcon key="i" />],
          ["Notifications", undefined, <BellIcon key="i" />],
          ["Favourite", "F", <StarIcon key="i" />],
          ["Archive", "E", <ArchiveIcon key="i" />],
        ].map(([label, key, icon]) => (
          <Tooltip key={label as string}>
            <TooltipTrigger asChild>
              <Button variant="secondary" size="icon" aria-label={label as string}>
                {icon}
              </Button>
            </TooltipTrigger>
            <TooltipContent shortcut={key as string | undefined}>{label}</TooltipContent>
          </Tooltip>
        ))}
        <span className="ml-1 text-[12.5px] text-ink-3">Hover or focus a button</span>
      </Demo>

      <Demo title="Dropdown menu" note="Same panel as select, keys in mono" stage="gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Actions
              <EllipsisIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuLabel>NW-142</DropdownMenuLabel>
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <PencilIcon />
                Rename
                <DropdownMenuShortcut>R</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <UserPlusIcon />
                Assign to
                <DropdownMenuShortcut>A</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <CircleDotIcon />
                  Status
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuRadioGroup value={status} onValueChange={setStatus}>
                    {STATUS.map((s) => (
                      <DropdownMenuRadioItem key={s.value} value={s.value}>
                        {s.icon}
                        {s.label}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
              <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                  <TagIcon />
                  Labels
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  {(Object.keys(labels) as (keyof typeof labels)[]).map((k) => (
                    <DropdownMenuCheckboxItem
                      key={k}
                      checked={labels[k]}
                      onCheckedChange={(v) => setLabels((l) => ({ ...l, [k]: v === true }))}
                      onSelect={(e) => e.preventDefault()}
                    >
                      <span className="capitalize">{k}</span>
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LinkIcon />
              Copy link
              <DropdownMenuShortcut>⌘L</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <CopyIcon />
              Copy ID
              <DropdownMenuShortcut>⌘.</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
              <Trash2Icon />
              Delete
              <DropdownMenuShortcut>⌘⌫</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <span className="text-[12.5px] text-ink-3">Arrow keys move, Enter picks</span>
      </Demo>

      <Demo title="Dialog" note="White card on a dim page, actions bottom right" className="lg:col-span-2" stage="gap-3">
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <UserPlusIcon />
              Invite people
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite people to Northwind</DialogTitle>
              <DialogDescription>They get an email with a link. The link works for 7 days.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="d-email">Email</Label>
                <Input id="d-email" placeholder="name@company.com" />
              </div>
              <div className="grid gap-2">
                <Label>Role</Label>
                <Select defaultValue="member">
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="member">Member</SelectItem>
                    <SelectItem value="guest">Guest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter showCloseButton>
              <DialogClose asChild>
                <Button>Send invite</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="destructive">Delete project</Button>
          </DialogTrigger>
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>Delete Website relaunch?</DialogTitle>
              <DialogDescription>
                Its 48 issues and 6 documents go too. You can&apos;t undo this.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter showCloseButton>
              <DialogClose asChild>
                <Button className="bg-danger text-white hover:bg-danger/90">Delete project</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Demo>
    </>
  );
}

/** A small slice of a real screen, so the parts can be judged together. */
function Composed() {
  const [tab, setTab] = useState("all");
  return (
    <Demo title="Together" note="List toolbar and rows, built only from the parts above" className="lg:col-span-2" stage="block p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="all">All issues</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="backlog">Backlog</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex items-center gap-2">
          <Input placeholder="Search issues" className="w-48" />
          <Button variant="secondary" size="icon" aria-label="Filter">
            <FilterIcon />
          </Button>
          <Button>
            <PlusIcon />
            New issue
          </Button>
        </div>
      </div>
      {ISSUES.map((i, n) => {
        const s = STATUS.find((x) => x.value === i.status)!;
        return (
          <div
            key={i.id}
            className="group flex h-row items-center gap-3 border-b border-line-soft px-5 last:border-b-0 hover:bg-hover [&_svg]:size-4"
          >
            <Checkbox aria-label={`Select ${i.id}`} />
            <span className="w-14 font-mono text-[12px] text-ink-3">{i.id}</span>
            {s.icon}
            <span className="min-w-0 flex-1 truncate">{i.title}</span>
            {n === 0 && <Badge dot="#4c8bf5">Backend</Badge>}
            {n === 1 && <Badge dot="#a371f7">Design</Badge>}
            <Avatar size="xs">
              <AvatarFallback>{["JR", "SO", "AC"][n]}</AvatarFallback>
            </Avatar>
            <span className="w-12 text-right font-mono text-[12px] text-ink-3">{["Dec 22", "Dec 23", "Dec 18"][n]}</span>
          </div>
        );
      })}
    </Demo>
  );
}

export function ComponentSections() {
  return (
    <Section id="components" title="Components" note="Radix underneath. Open, type into and tab through all of them">
      <div className="grid gap-x-6 gap-y-10 lg:grid-cols-2">
        <Buttons />
        <Fields />
        <Toggles />
        <Labels />
        <TabDemos />
        <Overlays />
        <Composed />
      </div>
    </Section>
  );
}
