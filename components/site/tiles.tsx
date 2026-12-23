
import { AlignCenterIcon } from "@/components/icons/align-center";
import { AlignLeftIcon } from "@/components/icons/align-left";
import { AlignRightIcon } from "@/components/icons/align-right";
import { BellIcon } from "@/components/icons/bell";
import { CircleDotIcon } from "@/components/icons/circle-dot";
import { MoreIcon } from "@/components/icons/more";
import { PlusIcon } from "@/components/icons/plus";
import { SearchIcon } from "@/components/icons/search";
import { StarIcon } from "@/components/icons/star";
import { TriangleAlertIcon } from "@/components/icons/triangle-alert";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import { MarqueeBox } from "./marquee";

function Tile({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div className="relative flex h-[148px] shrink-0 items-center justify-center rounded-card border border-line bg-surface px-7 pb-5 text-left shadow-card [--avatar-ring:var(--surface)]">
      {children}
      <span className="absolute bottom-2.5 left-4 font-mono text-[11px] text-ink-2">{name}</span>
    </div>
  );
}

const ROW_ONE = (
  <>
    <Tile name="button">
      <div className="flex items-center gap-2">
        <Button>
          <PlusIcon />
          New issue
        </Button>
        <Button variant="secondary">Filter</Button>
        <Button variant="ghost">Cancel</Button>
      </div>
    </Tile>
    <Tile name="switch">
      <div className="grid w-[210px] gap-3">
        <div className="flex items-center justify-between">
          <Label>Email digest</Label>
          <Switch defaultChecked />
        </div>
        <div className="flex items-center justify-between">
          <Label>Mentions</Label>
          <Switch />
        </div>
      </div>
    </Tile>
    <Tile name="badge">
      <div className="flex gap-2">
        <Badge variant="ok">Paid</Badge>
        <Badge variant="warn">Pending</Badge>
        <Badge variant="danger">Failed</Badge>
        <Badge dot="var(--brand)">Design</Badge>
      </div>
    </Tile>
    <Tile name="tabs">
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All issues</TabsTrigger>
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="backlog">Backlog</TabsTrigger>
        </TabsList>
      </Tabs>
    </Tile>
    <Tile name="input">
      <div className="grid w-[220px] gap-1.5">
        <Label>Project name</Label>
        <Input defaultValue="Website redesign" />
      </div>
    </Tile>
    <Tile name="avatar">
      <AvatarGroup>
        {["AC", "JR", "SO", "MA"].map((i) => (
          <Avatar key={i}>
            <AvatarFallback>{i}</AvatarFallback>
          </Avatar>
        ))}
        <AvatarGroupCount>+6</AvatarGroupCount>
      </AvatarGroup>
    </Tile>
    <Tile name="alert">
      <Alert variant="warn" className="w-[290px]">
        <TriangleAlertIcon />
        <AlertTitle>Your trial ends in 3 days</AlertTitle>
        <AlertDescription>Add a card to keep your projects.</AlertDescription>
      </Alert>
    </Tile>
  </>
);

const ROW_TWO = (
  <>
    <Tile name="toggle-group">
      <ToggleGroup type="single" defaultValue="left">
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
    </Tile>
    <Tile name="checkbox">
      <div className="grid gap-3">
        <div className="flex items-center gap-2.5">
          <Checkbox defaultChecked />
          <Label>Design review</Label>
        </div>
        <div className="flex items-center gap-2.5">
          <Checkbox />
          <Label>Ship to production</Label>
        </div>
      </div>
    </Tile>
    <Tile name="select">
      <Select defaultValue="progress">
        <SelectTrigger className="w-[190px]" aria-label="Status">
          <span className="flex items-center gap-2">
            <CircleDotIcon className="size-4 text-warn-ink" />
            In progress
          </span>
        </SelectTrigger>
      </Select>
    </Tile>
    <Tile name="breadcrumb">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>Projects</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>Website redesign</BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Issues</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </Tile>
    <Tile name="kbd">
      <p className="text-ink-2">
        Press{" "}
        <KbdGroup className="mx-0.5 align-middle">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>{" "}
        to search
      </p>
    </Tile>
    <Tile name="button">
      <div className="flex gap-1.5">
        {[<SearchIcon key="a" />, <BellIcon key="b" />, <StarIcon key="c" />, <MoreIcon key="d" />].map((icon, n) => (
          <Button key={n} variant={n === 0 ? "outline" : "secondary"} size="icon" aria-label="Icon button">
            {icon}
          </Button>
        ))}
      </div>
    </Tile>
    <Tile name="skeleton">
      <div className="flex w-[220px] items-center gap-3">
        <Skeleton className="size-8 animate-none rounded-full" />
        <div className="grid flex-1 gap-1.5">
          <Skeleton className="h-3.5 w-4/5 animate-none" />
          <Skeleton className="h-3 w-1/2 animate-none" />
        </div>
      </div>
    </Tile>
    <Tile name="tabs">
      <Tabs defaultValue="7d">
        <TabsList variant="segmented">
          <TabsTrigger value="24h">24h</TabsTrigger>
          <TabsTrigger value="7d">7 days</TabsTrigger>
          <TabsTrigger value="30d">30 days</TabsTrigger>
        </TabsList>
      </Tabs>
    </Tile>
  </>
);

function Row({ children, reverse = false, seconds }: { children: React.ReactNode; reverse?: boolean; seconds: number }) {
  return (
    <div className="marquee" data-reverse={reverse} style={{ "--marquee-duration": `${seconds}s` } as React.CSSProperties}>
      <div className="marquee-track">{children}</div>
      <div className="marquee-track">{children}</div>
    </div>
  );
}

/*
 * Two rows of real components drifting past, as a specimen strip. It is for
 * looking at, so it is hidden from assistive tech and takes no clicks. The
 * button under it stops it. The
 * ones you can use are in the grid further down.
 */
export function Tiles() {
  return (
    <MarqueeBox>
      <div aria-hidden inert className="grid gap-3.5">
        <Row seconds={80}>{ROW_ONE}</Row>
        <Row seconds={95} reverse>
          {ROW_TWO}
        </Row>
      </div>
    </MarqueeBox>
  );
}
