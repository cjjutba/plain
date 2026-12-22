"use client";

import { useId, useState } from "react";

import { AlignCenterIcon } from "@/components/icons/align-center";
import { AlignLeftIcon } from "@/components/icons/align-left";
import { AlignRightIcon } from "@/components/icons/align-right";
import { ArchiveIcon } from "@/components/icons/archive";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { BellIcon } from "@/components/icons/bell";
import { BoldIcon } from "@/components/icons/bold";
import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down";
import { CircleCheckIcon } from "@/components/icons/circle-check";
import { CircleDashedIcon } from "@/components/icons/circle-dashed";
import { CircleDotIcon } from "@/components/icons/circle-dot";
import { CopyIcon } from "@/components/icons/copy";
import { DownloadIcon } from "@/components/icons/download";
import { FileTextIcon } from "@/components/icons/file-text";
import { FolderIcon } from "@/components/icons/folder";
import { InboxIcon } from "@/components/icons/inbox";
import { ItalicIcon } from "@/components/icons/italic";
import { LinkIcon } from "@/components/icons/link";
import { MoreIcon } from "@/components/icons/more";
import { PanelLeftIcon } from "@/components/icons/panel-left";
import { PencilIcon } from "@/components/icons/pencil";
import { PlusIcon } from "@/components/icons/plus";
import { SearchIcon } from "@/components/icons/search";
import { SettingsIcon } from "@/components/icons/settings";
import { StarIcon } from "@/components/icons/star";
import { TrashIcon } from "@/components/icons/trash";
import { TriangleAlertIcon } from "@/components/icons/triangle-alert";
import { UnderlineIcon } from "@/components/icons/underline";
import { UsersIcon } from "@/components/icons/users";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { CodeBlock } from "@/components/ui/code-block";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator, CommandShortcut } from "@/components/ui/command";
import { CopyButton } from "@/components/ui/copy-button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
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
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

import { MORE_DEMOS } from "./demos-more";

/* actions */

function ButtonDemo() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button size="xs" variant="secondary">
          Extra small
        </Button>
        <Button size="sm" variant="secondary">
          Small
        </Button>
        <Button variant="secondary">Default</Button>
        <Button size="md" variant="secondary">
          Medium
        </Button>
        <Button size="lg" variant="secondary">
          Large
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button>
          Continue
          <ArrowRightIcon />
        </Button>
        <Button variant="secondary">
          <DownloadIcon />
          Download
        </Button>
        <Button size="icon" variant="secondary" aria-label="Search">
          <SearchIcon />
        </Button>
        <Button size="icon" variant="outline" aria-label="Notifications">
          <BellIcon />
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button size="md" ripple>
          Ripple
        </Button>
        <Button size="md" variant="outline" ripple>
          Ripple
        </Button>
      </div>
    </div>
  );
}

function CopyButtonDemo() {
  const command = "npx shadcn@latest add @plain/button";
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex h-10 max-w-full items-center gap-2 rounded-pill border border-line bg-surface pr-1.5 pl-4 font-mono text-[13px] shadow-card">
        <span className="truncate">{command}</span>
        <CopyButton value={command} label="Copy command" />
      </div>
      <div className="flex items-center gap-2">
        <CopyButton value="https://plain.cjjutba.dev" variant="secondary" size="default" className="text-ink">
          Copy link
        </CopyButton>
        <CopyButton value="pk_live_51HqY" variant="outline" size="default" className="text-ink">
          Copy
        </CopyButton>
      </div>
    </div>
  );
}

function ToggleGroupDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ToggleGroup type="single" defaultValue="left" aria-label="Align text">
        <ToggleGroupItem value="left" aria-label="Left">
          <AlignLeftIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="Centre">
          <AlignCenterIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="Right">
          <AlignRightIcon />
        </ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup type="multiple" defaultValue={["bold"]} aria-label="Text style">
        <ToggleGroupItem value="bold">
          <BoldIcon />
          Bold
        </ToggleGroupItem>
        <ToggleGroupItem value="italic">
          <ItalicIcon />
          Italic
        </ToggleGroupItem>
        <ToggleGroupItem value="underline">
          <UnderlineIcon />
          Underline
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  );
}

function KbdDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-ink-2">
        Press{" "}
        <KbdGroup className="mx-0.5 align-middle">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>{" "}
        to search
      </p>
      <div className="flex items-center gap-1.5">
        {["Esc", "Tab", "⇧", "↵", "D"].map((k) => (
          <Kbd key={k}>{k}</Kbd>
        ))}
      </div>
    </div>
  );
}

/* forms */

function InputDemo() {
  const id = useId();
  return (
    <div className="grid w-full max-w-[280px] gap-4">
      <div className="grid gap-1.5">
        <Label htmlFor={`${id}-name`}>Project name</Label>
        <Input id={`${id}-name`} defaultValue="Website redesign" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor={`${id}-mail`}>Billing email</Label>
        <Input id={`${id}-mail`} type="email" defaultValue="billing@acme" aria-invalid aria-describedby={`${id}-err`} />
        <p id={`${id}-err`} className="text-[12.5px] text-danger-ink">
          Enter a full email address.
        </p>
      </div>
    </div>
  );
}

function TextareaDemo() {
  const id = useId();
  return (
    <div className="grid w-full max-w-[280px] gap-1.5">
      <Label htmlFor={id}>Description</Label>
      <Textarea id={id} placeholder="What is this project for?" className="min-h-24" />
      <p className="text-[12.5px] text-ink-2">It grows as you type.</p>
    </div>
  );
}

function LabelDemo() {
  const id = useId();
  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-2.5">
        <Checkbox id={`${id}-a`} defaultChecked />
        <Label htmlFor={`${id}-a`}>Send me product updates</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <Checkbox id={`${id}-b`} disabled />
        <Label htmlFor={`${id}-b`}>Share usage data</Label>
      </div>
    </div>
  );
}

function SelectDemo() {
  return (
    <div className="grid w-full max-w-[240px] gap-1.5">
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
            <CircleDotIcon className="text-warn-ink" />
            In progress
          </SelectItem>
          <SelectItem value="done">
            <CircleCheckIcon className="text-ok-ink" />
            Done
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function CheckboxDemo() {
  const id = useId();
  const rows: { label: string; checked: boolean | "indeterminate"; disabled?: boolean }[] = [
    { label: "Design review", checked: true },
    { label: "Write the changelog", checked: "indeterminate" },
    { label: "Ship to production", checked: false },
    { label: "Archive the branch", checked: false, disabled: true },
  ];
  return (
    <div className="grid gap-3">
      {rows.map((r, n) => (
        <div key={r.label} className="flex items-center gap-2.5">
          <Checkbox id={`${id}-${n}`} defaultChecked={r.checked} disabled={r.disabled} />
          <Label htmlFor={`${id}-${n}`}>{r.label}</Label>
        </div>
      ))}
    </div>
  );
}

function SwitchDemo() {
  const id = useId();
  const rows = [
    { label: "Email digest", hint: "Every Monday at 9:00", on: true },
    { label: "Mentions", hint: "When someone tags you", on: false },
  ];
  return (
    <div className="w-full max-w-[280px]">
      {rows.map((r, n) => (
        <div key={r.label} className="flex items-center justify-between gap-4 border-b border-line py-3 last:border-b-0">
          <div>
            <Label htmlFor={`${id}-${n}`}>{r.label}</Label>
            <p className="mt-1 text-[12.5px] text-ink-2">{r.hint}</p>
          </div>
          <Switch id={`${id}-${n}`} defaultChecked={r.on} />
        </div>
      ))}
    </div>
  );
}

/* overlays */

function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">Delete project</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete project?</DialogTitle>
          <DialogDescription>Website redesign and its 48 issues will be deleted. You can&apos;t undo this.</DialogDescription>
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
  );
}

function SheetDemo() {
  const id = useId();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">
          <PencilIcon />
          Edit issue
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit issue</SheetTitle>
          <SheetDescription>Changes save when you press Save.</SheetDescription>
        </SheetHeader>
        <div className="grid gap-4">
          <div className="grid gap-1.5">
            <Label htmlFor={`${id}-t`}>Title</Label>
            <Input id={`${id}-t`} defaultValue="Export invoices as CSV" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor={`${id}-d`}>Notes</Label>
            <Textarea id={`${id}-d`} placeholder="Add a note" />
          </div>
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="ghost">Cancel</Button>
          </SheetClose>
          <SheetClose asChild>
            <Button>Save</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

function PopoverDemo() {
  const id = useId();
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Rename view</Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="grid gap-3">
        <div className="grid gap-1.5">
          <Label htmlFor={id}>View name</Label>
          <Input id={id} defaultValue="Active issues" />
        </div>
        <Button size="sm" className="justify-self-end">
          Save
        </Button>
      </PopoverContent>
    </Popover>
  );
}

function DropdownMenuDemo() {
  const [pinned, setPinned] = useState(true);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <MoreIcon />
          Actions
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-52">
        <DropdownMenuItem>
          <PencilIcon />
          Rename
          <DropdownMenuShortcut>R</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CopyIcon />
          Duplicate
          <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <ArchiveIcon />
          Archive
          <DropdownMenuShortcut>A</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          Pin to sidebar
        </DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <TrashIcon />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function TooltipDemo() {
  return (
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
  );
}

function CommandDemo() {
  /* cmdk scrolls its selected item into view on mount, which would move the
     page. Starting with a value that matches nothing leaves it where it is. */
  const [value, setValue] = useState("-");
  return (
    <div className="w-full max-w-[340px] overflow-hidden rounded-xl border border-line shadow-pop">
      <Command value={value} onValueChange={setValue}>
        <CommandInput placeholder="Search" />
        <CommandList className="max-h-[220px]">
          <CommandEmpty>Nothing found.</CommandEmpty>
          <CommandGroup heading="Pages">
            <CommandItem>
              <InboxIcon />
              Inbox
              <CommandShortcut>G I</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <FolderIcon />
              Projects
              <CommandShortcut>G P</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Actions">
            <CommandItem>
              <PlusIcon />
              New issue
              <CommandShortcut>C</CommandShortcut>
            </CommandItem>
            <CommandItem>
              <UsersIcon />
              Invite people
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  );
}

function ToastDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <Button
        variant="outline"
        onClick={() => toast.success("Invoice sent", { description: "INV-2041 went to billing@acme.co", action: { label: "Undo", onClick: () => {} } })}
      >
        Success
      </Button>
      <Button variant="outline" onClick={() => toast("Link copied")}>
        Plain
      </Button>
      <Button variant="outline" onClick={() => toast.error("Upload failed", { description: "The file is larger than 20 MB." })}>
        Error
      </Button>
    </div>
  );
}

/* navigation */

function TabsDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All issues</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="backlog">Backlog</TabsTrigger>
        </TabsList>
      </Tabs>
      <Tabs defaultValue="7d">
        <TabsList variant="segmented">
          <TabsTrigger value="24h">24h</TabsTrigger>
          <TabsTrigger value="7d">7 days</TabsTrigger>
          <TabsTrigger value="30d">30 days</TabsTrigger>
          <TabsTrigger value="12m">12 months</TabsTrigger>
        </TabsList>
      </Tabs>
      <Tabs defaultValue="general">
        <TabsList variant="line">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}

function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Projects</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Website redesign</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Issues</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function SidebarDemo() {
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
                  <SidebarMenuButton active={active === i.label} onClick={() => setActive(i.label)}>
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
                <SidebarMenuButton active={active === "Settings"} onClick={() => setActive("Settings")}>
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

/* data and layout */

function BadgeDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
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
      <div className="flex flex-wrap justify-center gap-2">
        <Badge variant="solid">New</Badge>
        <Badge variant="outline">Draft</Badge>
      </div>
    </div>
  );
}

const FACES = {
  JR: { src: "/people/jr.jpg", name: "Jo Rivera" },
  SO: { src: "/people/so.jpg", name: "Sam Okafor" },
  MA: { src: "/people/ma.jpg", name: "Mia Andersson" },
  KD: { src: "/people/kd.jpg", name: "Kai Duarte" },
  AC: { src: "/people/ac.jpg", name: "Ana Costa" },
};

/** The photo, with the initials under it until it loads. */
function Face({ who }: { who: keyof typeof FACES }) {
  return (
    <>
      <AvatarImage src={FACES[who].src} alt={FACES[who].name} />
      <AvatarFallback>{who}</AvatarFallback>
    </>
  );
}

function AvatarDemo() {
  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-end gap-3">
        {(["xs", "sm", "default", "lg"] as const).map((s, n) => (
          <Avatar key={s} size={s}>
            <Face who={(["JR", "SO", "MA", "KD"] as const)[n]} />
            {s === "lg" && <AvatarBadge className="bg-ok" />}
          </Avatar>
        ))}
      </div>
      <AvatarGroup>
        {(["AC", "JR", "SO", "MA"] as const).map((i) => (
          <Avatar key={i}>
            <Face who={i} />
          </Avatar>
        ))}
        <AvatarGroupCount>+6</AvatarGroupCount>
      </AvatarGroup>
    </div>
  );
}

function CardDemo() {
  return (
    <Card className="w-full max-w-[320px]">
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>Adds SSO, an audit log and 10 more seats.</CardDescription>
        <CardAction>
          <Badge variant="ok">Current: Free</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-[26px] leading-none font-semibold tracking-[-0.02em] tabular-nums">
          $12<span className="text-[13px] font-normal tracking-normal text-ink-2"> per seat a month</span>
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="ghost">Compare plans</Button>
        <Button>Upgrade</Button>
      </CardFooter>
    </Card>
  );
}

function AlertDemo() {
  return (
    <div className="grid w-full max-w-[380px] gap-3">
      <Alert variant="warn">
        <TriangleAlertIcon />
        <AlertTitle>Your trial ends in 3 days</AlertTitle>
        <AlertDescription>Add a card to keep your projects.</AlertDescription>
      </Alert>
      <Alert variant="ok">
        <CircleCheckIcon />
        <AlertTitle>Domain verified</AlertTitle>
        <AlertDescription>Mail from acme.co now sends from your address.</AlertDescription>
      </Alert>
    </div>
  );
}

function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="free" className="w-full max-w-[380px]">
      <AccordionItem value="free">
        <AccordionTrigger>Is it free?</AccordionTrigger>
        <AccordionContent>Yes. Every component on this page installs at no cost.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="edit">
        <AccordionTrigger>Can I edit the code?</AccordionTrigger>
        <AccordionContent>Yes. The CLI copies the source into your repo, so it is yours to change.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="dark">
        <AccordionTrigger>Does it have dark mode?</AccordionTrigger>
        <AccordionContent>Yes. Every token has a light and a dark value.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

function CollapsibleDemo() {
  const id = useId();
  return (
    <Collapsible className="w-full max-w-[300px] rounded-xl border border-line bg-surface shadow-card">
      <div className="flex items-center justify-between gap-3 py-2 pr-2 pl-4">
        <p className="font-medium">Advanced</p>
        <CollapsibleTrigger asChild>
          <Button variant="ghost" size="icon-sm" aria-label="Show advanced settings">
            <ChevronsUpDownIcon />
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent>
        <div className="grid gap-3 border-t border-line px-4 py-3.5">
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor={`${id}-a`}>Auto-archive after 30 days</Label>
            <Switch id={`${id}-a`} size="sm" defaultChecked />
          </div>
          <div className="flex items-center justify-between gap-4">
            <Label htmlFor={`${id}-b`}>Allow guest comments</Label>
            <Switch id={`${id}-b`} size="sm" />
          </div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

function CodeBlockDemo() {
  return (
    <CodeBlock
      className="w-full max-w-[400px]"
      name="app/globals.css"
      code={'@import "tailwindcss";\n@import "shadcn/tailwind.css";\n@import "../styles/plain.css";'}
    />
  );
}

function SkeletonDemo() {
  return (
    <div className="grid w-full max-w-[280px] gap-4">
      {[0, 1, 2].map((n) => (
        <div key={n} className="flex items-center gap-3">
          <Skeleton className="size-8 rounded-full" />
          <div className="grid flex-1 gap-1.5">
            <Skeleton className="h-3.5" style={{ width: `${[72, 58, 66][n]}%` }} />
            <Skeleton className="h-3" style={{ width: `${[44, 36, 50][n]}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function SeparatorDemo() {
  return (
    <div className="w-full max-w-[300px]">
      <p className="font-medium">Website redesign</p>
      <p className="mt-1 text-ink-2">Due on the 14th.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-3 text-ink-2">
        <span>Updated today</span>
        <Separator orientation="vertical" />
        <span>48 issues</span>
        <Separator orientation="vertical" />
        <span>6 people</span>
      </div>
    </div>
  );
}

const PEOPLE = ["Ana Costa", "Jo Rivera", "Sam Okafor", "Mia Andersson", "Kai Dvorak", "Lena Fischer", "Omar Haddad", "Priya Nair", "Tom Becker", "Yuki Tanaka"];

function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-[196px] w-full max-w-[260px] rounded-xl border border-line bg-surface shadow-card">
      <ul className="p-1.5">
        {PEOPLE.map((name) => (
          <li key={name} className="flex h-9 items-center gap-2.5 rounded-lg px-2">
            <Avatar size="sm">
              <AvatarFallback>
                {name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            {name}
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
}

export const DEMOS: Record<string, React.ComponentType> = {
  button: ButtonDemo,
  "copy-button": CopyButtonDemo,
  "toggle-group": ToggleGroupDemo,
  kbd: KbdDemo,
  input: InputDemo,
  textarea: TextareaDemo,
  label: LabelDemo,
  select: SelectDemo,
  checkbox: CheckboxDemo,
  switch: SwitchDemo,
  dialog: DialogDemo,
  sheet: SheetDemo,
  popover: PopoverDemo,
  "dropdown-menu": DropdownMenuDemo,
  tooltip: TooltipDemo,
  command: CommandDemo,
  toast: ToastDemo,
  tabs: TabsDemo,
  breadcrumb: BreadcrumbDemo,
  sidebar: SidebarDemo,
  badge: BadgeDemo,
  avatar: AvatarDemo,
  card: CardDemo,
  alert: AlertDemo,
  accordion: AccordionDemo,
  collapsible: CollapsibleDemo,
  "code-block": CodeBlockDemo,
  skeleton: SkeletonDemo,
  separator: SeparatorDemo,
  "scroll-area": ScrollAreaDemo,
  ...MORE_DEMOS,
};

/** The live preview for one component, by registry name. */
export function Demo({ name }: { name: string }) {
  const Preview = DEMOS[name];
  return Preview ? <Preview /> : null;
}
