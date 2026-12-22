"use client";

import { useState, useSyncExternalStore } from "react";

import { AtSignIcon } from "@/components/icons/at-sign";
import { BoldIcon } from "@/components/icons/bold";
import { CalendarIcon } from "@/components/icons/calendar";
import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { CopyIcon } from "@/components/icons/copy";
import { CreditCardIcon } from "@/components/icons/credit-card";
import { FileTextIcon } from "@/components/icons/file-text";
import { FolderIcon } from "@/components/icons/folder";
import { FolderOpenIcon } from "@/components/icons/folder-open";
import { GitCommitIcon } from "@/components/icons/git-commit";
import { GitPullRequestIcon } from "@/components/icons/git-pull-request";
import { InboxIcon } from "@/components/icons/inbox";
import { ItalicIcon } from "@/components/icons/italic";
import { MinusIcon } from "@/components/icons/minus";
import { PencilIcon } from "@/components/icons/pencil";
import { PinIcon } from "@/components/icons/pin";
import { PlusIcon } from "@/components/icons/plus";
import { RedoIcon } from "@/components/icons/redo";
import { RocketIcon } from "@/components/icons/rocket";
import { TrashIcon } from "@/components/icons/trash";
import { UndoIcon } from "@/components/icons/undo";
import { UsersIcon } from "@/components/icons/users";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Composer, ComposerBar, ComposerInput, ComposerSend } from "@/components/ui/composer";
import { Autocomplete, AutocompleteContent, AutocompleteEmpty, AutocompleteInput, AutocompleteItem, AutocompleteList } from "@/components/ui/autocomplete";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import { Calendar } from "@/components/ui/calendar";
import { Carousel, CarouselContent, CarouselControls, CarouselDots, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { DataTable, type DataTableColumn } from "@/components/ui/data-table";
import { DatePicker } from "@/components/ui/date-picker";
import { Drawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { EmptyState, EmptyStateActions, EmptyStateDescription, EmptyStateIcon, EmptyStateTitle } from "@/components/ui/empty-state";
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { FileUpload } from "@/components/ui/file-upload";
import { Form, FormControl, FormField, FormLabel, FormMessage, FormSubmit } from "@/components/ui/form";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp";
import { Label } from "@/components/ui/label";
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { Meter, MeterLabel, MeterTrack, MeterValue } from "@/components/ui/meter";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerClasses,
} from "@/components/ui/navigation-menu";
import { NumberField, NumberFieldDecrement, NumberFieldGroup, NumberFieldIncrement, NumberFieldInput } from "@/components/ui/number-field";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { SearchField } from "@/components/ui/search-field";
import { Slider } from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
import { Stat, StatDelta, StatHint, StatLabel, StatValue } from "@/components/ui/stat";
import { Stepper, StepperItem } from "@/components/ui/stepper";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TagInput } from "@/components/ui/tag-input";
import { Textarea } from "@/components/ui/textarea";
import { Timeline, TimelineContent, TimelineDescription, TimelineDot, TimelineItem, TimelineTime, TimelineTitle } from "@/components/ui/timeline";
import { toast } from "@/components/ui/toast";
import { Toggle } from "@/components/ui/toggle";
import { TreeView, type TreeNode } from "@/components/ui/tree-view";

/* forms */

function FieldDemo() {
  return (
    <FieldGroup className="w-full max-w-[300px]">
      <Field>
        <FieldLabel htmlFor="field-name">Workspace name</FieldLabel>
        <Input id="field-name" defaultValue="Acme" />
        <FieldDescription>Shown in the sidebar and on invoices.</FieldDescription>
      </Field>
      <Field invalid>
        <FieldLabel htmlFor="field-url">URL</FieldLabel>
        <Input id="field-url" defaultValue="acme inc" aria-invalid aria-describedby="field-url-error" />
        <FieldError id="field-url-error">Use letters, numbers and dashes only.</FieldError>
      </Field>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="field-public">Public workspace</FieldLabel>
          <FieldDescription>Anyone with the link can view it.</FieldDescription>
        </FieldContent>
        <Switch id="field-public" />
      </Field>
    </FieldGroup>
  );
}

const PLANS = [
  ["starter", "Starter", "3 projects, 1 seat"],
  ["team", "Team", "Unlimited projects, 10 seats"],
  ["business", "Business", "SSO and audit log"],
];

function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="team" aria-label="Plan" className="w-full max-w-[280px] gap-3.5">
      {PLANS.map(([value, title, text]) => (
        <div key={value} className="flex items-start gap-3">
          <RadioGroupItem value={value} id={`plan-${value}`} className="mt-0.5" />
          <div className="grid gap-1">
            <Label htmlFor={`plan-${value}`}>{title}</Label>
            <p className="text-[13px] text-ink-2">{text}</p>
          </div>
        </div>
      ))}
    </RadioGroup>
  );
}

function SliderDemo() {
  const [volume, setVolume] = useState([60]);
  const [price, setPrice] = useState([20, 80]);
  return (
    <div className="grid w-full max-w-[300px] gap-7">
      <div className="grid gap-3">
        <div className="flex items-center justify-between">
          <Label id="slider-volume">Volume</Label>
          <span className="font-mono text-[12.5px] text-ink-2">{volume[0]}%</span>
        </div>
        <Slider value={volume} onValueChange={setVolume} aria-labelledby="slider-volume" />
      </div>
      <div className="grid gap-3">
        <div className="flex items-center justify-between">
          <Label id="slider-price">Price range</Label>
          <span className="font-mono text-[12.5px] text-ink-2">
            ${price[0]} to ${price[1]}
          </span>
        </div>
        <Slider value={price} onValueChange={setPrice} step={5} aria-labelledby="slider-price" />
      </div>
    </div>
  );
}

function NumberFieldDemo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-6">
      <NumberField defaultValue={5} min={1} max={50} id="number-seats">
        <Label htmlFor="number-seats">Seats</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <NumberField defaultValue={49} min={0} step={0.5} format={{ style: "currency", currency: "USD" }} id="number-price">
        <Label htmlFor="number-price">Price</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput className="w-[10ch]" />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </div>
  );
}

function InputOtpDemo() {
  const [code, setCode] = useState("204");
  return (
    <div className="grid justify-items-center gap-3">
      <Label htmlFor="otp-code">Enter the 6 digit code</Label>
      <InputOTP id="otp-code" maxLength={6} value={code} onChange={setCode}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <p className="text-[13px] text-ink-2">We sent it to sam@acme.co.</p>
    </div>
  );
}

function InputGroupDemo() {
  return (
    <div className="grid w-full max-w-[300px] gap-3">
      <InputGroup>
        <InputGroupAddon>https://</InputGroupAddon>
        <InputGroupInput className="pl-0.5" defaultValue="acme.co" aria-label="Website" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <AtSignIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="username" aria-label="Username" />
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>$</InputGroupAddon>
        <InputGroupInput className="pl-1.5" defaultValue="1,200.00" inputMode="decimal" aria-label="Amount" />
        <InputGroupAddon align="end">USD</InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput defaultValue="plain.cjjutba.dev/r/button" readOnly aria-label="Link" />
        <InputGroupAddon align="end">
          <Button variant="ghost" size="icon-sm" aria-label="Copy link" onClick={() => toast("Link copied")}>
            <CopyIcon />
          </Button>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

const ISSUES = ["Checkout fails on Safari", "Invoice PDF has no logo", "Slow search on mobile", "Wrong currency in export", "Dark mode flash on load"];

function SearchFieldDemo() {
  const [query, setQuery] = useState("");
  const found = ISSUES.filter((i) => i.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="w-full max-w-[300px]">
      <SearchField value={query} onValueChange={setQuery} placeholder="Search issues" shortcut="/" aria-label="Search issues" />
      <ul className="mt-2 grid text-[length:var(--fs-ui)]">
        {found.slice(0, 4).map((issue) => (
          <li key={issue} className="flex h-9 items-center gap-2 border-b border-line px-1 last:border-b-0">
            <FileTextIcon className="size-4 text-ink-3" />
            <span className="truncate">{issue}</span>
          </li>
        ))}
        {found.length === 0 && <li className="py-4 text-center text-ink-2">No issue matches.</li>}
      </ul>
    </div>
  );
}

type Person = { value: string; label: string };

const TEAM: Person[] = [
  { value: "ana", label: "Ana Costa" },
  { value: "jo", label: "Jo Rivera" },
  { value: "sam", label: "Sam Okafor" },
  { value: "mia", label: "Mia Andersson" },
  { value: "kai", label: "Kai Dvorak" },
  { value: "lena", label: "Lena Fischer" },
  { value: "omar", label: "Omar Haddad" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("");

function ComboboxDemo() {
  return (
    <div className="grid w-full max-w-[260px] gap-1.5">
      <Label htmlFor="combobox-assignee">Assignee</Label>
      <Combobox items={TEAM} defaultValue={TEAM[2]}>
        <ComboboxInput id="combobox-assignee" placeholder="Pick a person" />
        <ComboboxContent>
          <ComboboxEmpty>No one by that name.</ComboboxEmpty>
          <ComboboxList>
            {(person: Person) => (
              <ComboboxItem key={person.value} value={person}>
                <Avatar size="sm">
                  <AvatarFallback>{initials(person.label)}</AvatarFallback>
                </Avatar>
                {person.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  );
}

const LABELS = ["bug", "feature", "docs", "design", "performance", "accessibility", "billing", "mobile", "security"];

function AutocompleteDemo() {
  return (
    <div className="grid w-full max-w-[260px] gap-1.5">
      <Label htmlFor="autocomplete-label">Label</Label>
      <Autocomplete items={LABELS}>
        <AutocompleteInput id="autocomplete-label" placeholder="Type a label, or make a new one" />
        <AutocompleteContent>
          <AutocompleteEmpty>No label yet. Press Enter to keep what you typed.</AutocompleteEmpty>
          <AutocompleteList>
            {(label: string) => (
              <AutocompleteItem key={label} value={label}>
                {label}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <p className="text-[13px] text-ink-2">Any text is allowed. The list only suggests.</p>
    </div>
  );
}

function TagInputDemo() {
  const [tags, setTags] = useState(["design", "billing"]);
  return (
    <div className="grid w-full max-w-[300px] gap-1.5">
      <Label htmlFor="tag-input-labels">Labels</Label>
      <TagInput id="tag-input-labels" value={tags} onValueChange={setTags} max={5} placeholder="Add a label" />
      <p className="text-[13px] text-ink-2">
        Enter or a comma adds one. {tags.length} of 5 used.
      </p>
    </div>
  );
}

/* The build writes this page once, so "today" comes from the browser after load. */
const subscribe = () => () => {};
function useToday() {
  const key = useSyncExternalStore(
    subscribe,
    () => new Date().toDateString(),
    () => "Tue Dec 22 2026",
  );
  return new Date(key);
}

function CalendarDemo() {
  const today = useToday();
  const [day, setDay] = useState<Date | undefined>(new Date(2026, 11, 24));
  return (
    <Calendar
      mode="single"
      today={today}
      defaultMonth={new Date(2026, 11)}
      selected={day}
      onSelect={setDay}
      className="rounded-xl border border-line bg-surface shadow-card"
    />
  );
}

function DatePickerDemo() {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor="date-due">Due date</Label>
      <DatePicker id="date-due" defaultValue={new Date(2026, 11, 24)} />
      <p className="text-[13px] text-ink-2">Closes once you pick a day.</p>
    </div>
  );
}

function FileUploadDemo() {
  return <FileUpload multiple maxSize={5 * 1024 * 1024} hint="PNG, JPG or PDF, up to 5 MB each" className="max-w-[320px]" />;
}

function FormDemo() {
  return (
    <Form
      className="w-full max-w-[300px] gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        toast.success("Invite sent");
        e.currentTarget.reset();
      }}
    >
      <FormField name="email">
        <FormLabel>Email</FormLabel>
        <FormControl asChild>
          <Input type="email" required placeholder="sam@acme.co" />
        </FormControl>
        <FormMessage match="valueMissing">Enter an email address.</FormMessage>
        <FormMessage match="typeMismatch">That does not look like an email.</FormMessage>
      </FormField>
      <FormField name="note">
        <FormLabel>Note</FormLabel>
        <FormControl asChild>
          <Textarea required minLength={10} rows={2} placeholder="Why are you inviting them?" />
        </FormControl>
        <FormMessage match="valueMissing">Add a short note.</FormMessage>
        <FormMessage match="tooShort">Write at least 10 characters.</FormMessage>
      </FormField>
      <FormSubmit asChild>
        <Button className="justify-self-start">Send invite</Button>
      </FormSubmit>
    </Form>
  );
}

/* actions and overlays */

function ButtonGroupDemo() {
  const [zoom, setZoom] = useState(100);
  return (
    <div className="flex flex-col items-center gap-4">
      <ButtonGroup>
        <Button variant="outline" aria-label="Undo">
          <UndoIcon />
        </Button>
        <Button variant="outline" aria-label="Redo">
          <RedoIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="outline" size="icon" aria-label="Zoom out" onClick={() => setZoom((z) => Math.max(25, z - 25))}>
          <MinusIcon />
        </Button>
        <ButtonGroupText className="w-16 justify-center bg-surface font-mono text-[12.5px] text-ink">{zoom}%</ButtonGroupText>
        <Button variant="outline" size="icon" aria-label="Zoom in" onClick={() => setZoom((z) => Math.min(400, z + 25))}>
          <PlusIcon />
        </Button>
      </ButtonGroup>
      <ButtonGroup>
        <Button>Merge pull request</Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon" aria-label="More ways to merge" className="border-l-page/25">
              <ChevronDownIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Squash and merge</DropdownMenuItem>
            <DropdownMenuItem>Rebase and merge</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </ButtonGroup>
    </div>
  );
}

function ToggleDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-1">
        <Toggle aria-label="Bold" defaultPressed>
          <BoldIcon />
        </Toggle>
        <Toggle aria-label="Italic">
          <ItalicIcon />
        </Toggle>
      </div>
      <Toggle variant="outline" className="rounded-pill px-3.5">
        <PinIcon />
        Pin to sidebar
      </Toggle>
    </div>
  );
}

function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">
          <TrashIcon />
          Delete workspace
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Acme?</AlertDialogTitle>
          <AlertDialogDescription>This removes 12 projects and 3 members. It cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={() => toast("Workspace deleted")}>
            Delete workspace
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function HoverCardDemo() {
  return (
    <p className="text-ink-2">
      Reviewed by{" "}
      <HoverCard>
        <HoverCardTrigger asChild>
          <a href="#" onClick={(e) => e.preventDefault()} className="font-medium text-ink underline decoration-line-strong underline-offset-4">
            Mia Andersson
          </a>
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="flex items-start gap-3">
            <Avatar>
              <AvatarFallback>MA</AvatarFallback>
            </Avatar>
            <div className="grid gap-1">
              <p className="font-medium">Mia Andersson</p>
              <p className="text-[13px] text-ink-2">Design lead. Owns the token file and the gallery.</p>
              <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-ink-2">
                <CalendarIcon className="size-3.5" />
                Joined March 2024
              </p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>{" "}
      two days ago.
    </p>
  );
}

function DrawerDemo() {
  const [goal, setGoal] = useState(8);
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Set weekly goal</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Weekly goal</DrawerTitle>
          <DrawerDescription>How many issues the team closes each week.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="flex items-center justify-center gap-6 py-6">
          <Button variant="outline" size="icon" aria-label="Fewer" onClick={() => setGoal((g) => Math.max(1, g - 1))}>
            <MinusIcon />
          </Button>
          <span className="w-16 text-center text-[44px] leading-none font-semibold tracking-[-0.03em] tabular-nums">{goal}</span>
          <Button variant="outline" size="icon" aria-label="More" onClick={() => setGoal((g) => g + 1)}>
            <PlusIcon />
          </Button>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button size="lg" onClick={() => toast.success(`Goal set to ${goal} a week`)}>
              Save goal
            </Button>
          </DrawerClose>
          <DrawerClose asChild>
            <Button size="lg" variant="ghost">
              Cancel
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

function ContextMenuDemo() {
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu>
      <ContextMenuTrigger className="grid h-[150px] w-full max-w-[280px] place-items-center rounded-card border border-dashed border-line-strong text-[13.5px] text-ink-2 select-none">
        Right click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <PencilIcon />
          Rename
          <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <CopyIcon />
          Duplicate
          <ContextMenuShortcut>⌘D</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuCheckboxItem checked={pinned} onCheckedChange={setPinned}>
          Pinned
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">
          <TrashIcon />
          Delete
          <ContextMenuShortcut>⌫</ContextMenuShortcut>
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

/* navigation */

function PaginationDemo() {
  const [page, setPage] = useState(2);
  const last = 12;
  const go = (to: number) => (e: React.MouseEvent) => {
    e.preventDefault();
    setPage(Math.min(last, Math.max(1, to)));
  };
  const near = [page - 1, page, page + 1].filter((n) => n > 1 && n < last);
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" aria-disabled={page === 1} onClick={go(page - 1)} />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="#" isActive={page === 1} onClick={go(1)}>
            1
          </PaginationLink>
        </PaginationItem>
        {near[0] > 2 && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}
        {near.map((n) => (
          <PaginationItem key={n}>
            <PaginationLink href="#" isActive={page === n} onClick={go(n)}>
              {n}
            </PaginationLink>
          </PaginationItem>
        ))}
        {near[near.length - 1] < last - 1 && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}
        <PaginationItem>
          <PaginationLink href="#" isActive={page === last} onClick={go(last)}>
            {last}
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="#" aria-disabled={page === last} onClick={go(page + 1)} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

const PRODUCT = [
  ["Issues", "Track bugs and requests in one list."],
  ["Projects", "Group issues under a goal and a date."],
  ["Insights", "See what shipped and what is stuck."],
];

function NavigationMenuDemo() {
  const stay = (e: React.MouseEvent) => e.preventDefault();
  return (
    <div className="flex h-[230px] items-start justify-center">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Product</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[280px] gap-0.5">
                {PRODUCT.map(([title, text]) => (
                  <li key={title}>
                    <NavigationMenuLink href="#" onClick={stay}>
                      <span className="font-medium">{title}</span>
                      <span className="text-[13px] text-ink-2">{text}</span>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[200px] gap-0.5">
                {["Docs", "Changelog", "Status"].map((title) => (
                  <li key={title}>
                    <NavigationMenuLink href="#" onClick={stay}>
                      {title}
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="#" onClick={stay} className={navigationMenuTriggerClasses}>
              Pricing
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}

function MenubarDemo() {
  const [sidebar, setSidebar] = useState(true);
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New issue <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Open <MenubarShortcut>⌘O</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Export as CSV <MenubarShortcut>⌘E</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            Undo <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            Find <MenubarShortcut>⌘F</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem checked={sidebar} onCheckedChange={setSidebar}>
            Sidebar
          </MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem>
            Zoom in <MenubarShortcut>⌘+</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Zoom out <MenubarShortcut>⌘-</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

const STEPS = [
  ["Workspace", "Name and URL"],
  ["Team", "Invite people"],
  ["Billing", "Pick a plan"],
];

function StepperDemo() {
  const [step, setStep] = useState(1);
  return (
    <div className="grid w-full max-w-[380px] gap-7">
      <Stepper value={step} aria-label="Setup">
        {STEPS.map(([title, text]) => (
          <StepperItem key={title} title={title} description={text} />
        ))}
      </Stepper>
      <div className="flex items-center gap-2">
        <Button variant="outline" disabled={step === 0} onClick={() => setStep(step - 1)}>
          Back
        </Button>
        <Button disabled={step === STEPS.length} onClick={() => setStep(step + 1)}>
          {step >= STEPS.length - 1 ? "Finish" : "Continue"}
        </Button>
        {step === STEPS.length && (
          <Button variant="ghost" onClick={() => setStep(0)}>
            Start again
          </Button>
        )}
      </div>
    </div>
  );
}

/* data and layout */

type Invoice = { id: string; customer: string; status: "Paid" | "Pending" | "Failed"; amount: number; date: string };

const INVOICES: Invoice[] = [
  { id: "INV-2041", customer: "Northwind", status: "Paid", amount: 2400, date: "Dec 18" },
  { id: "INV-2040", customer: "Acme", status: "Pending", amount: 960, date: "Dec 16" },
  { id: "INV-2039", customer: "Globex", status: "Paid", amount: 5120, date: "Dec 12" },
  { id: "INV-2038", customer: "Initech", status: "Failed", amount: 340, date: "Dec 09" },
  { id: "INV-2037", customer: "Umbrella", status: "Paid", amount: 1280, date: "Dec 04" },
  { id: "INV-2036", customer: "Hooli", status: "Pending", amount: 720, date: "Dec 02" },
  { id: "INV-2035", customer: "Stark", status: "Paid", amount: 8800, date: "Nov 28" },
  { id: "INV-2034", customer: "Wayne", status: "Paid", amount: 430, date: "Nov 21" },
  { id: "INV-2033", customer: "Soylent", status: "Failed", amount: 150, date: "Nov 19" },
];

const TONE = { Paid: "ok", Pending: "warn", Failed: "danger" } as const;
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function TableDemo() {
  return (
    <div className="w-full max-w-[420px] rounded-xl border border-line bg-surface px-1 pb-1 shadow-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Invoice</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {INVOICES.slice(0, 4).map((row) => (
            <TableRow key={row.id}>
              <TableCell className="font-mono text-[12.5px] text-ink-2">{row.id}</TableCell>
              <TableCell className="font-medium">{row.customer}</TableCell>
              <TableCell>
                <Badge variant={TONE[row.status]}>{row.status}</Badge>
              </TableCell>
              <TableCell className="text-right tabular-nums">{usd.format(row.amount)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

const COLUMNS: DataTableColumn<Invoice>[] = [
  { id: "customer", header: "Customer", value: (r) => r.customer, sortable: true, cell: (r) => <span className="font-medium">{r.customer}</span> },
  { id: "status", header: "Status", value: (r) => r.status, sortable: true, cell: (r) => <Badge variant={TONE[r.status]}>{r.status}</Badge> },
  { id: "amount", header: "Amount", value: (r) => r.amount, sortable: true, align: "right", cell: (r) => usd.format(r.amount) },
];

function DataTableDemo() {
  const [query, setQuery] = useState("");
  return (
    <div className="w-full max-w-[420px] rounded-xl border border-line bg-surface p-2 pb-2.5 shadow-card">
      <SearchField value={query} onValueChange={setQuery} placeholder="Filter invoices" aria-label="Filter invoices" className="mb-1" />
      <DataTable columns={COLUMNS} rows={INVOICES} rowId={(r) => r.id} filter={query} pageSize={4} selectable />
    </div>
  );
}

function SpinnerDemo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-5 text-ink">
        <Spinner className="size-3.5" />
        <Spinner />
        <Spinner className="size-6" />
      </div>
      <div className="flex items-center gap-2.5">
        <Button disabled>
          <Spinner />
          Saving
        </Button>
        <Button variant="outline" disabled>
          <Spinner />
          Loading more
        </Button>
      </div>
    </div>
  );
}

function ProgressDemo() {
  const [value, setValue] = useState(40);
  return (
    <div className="grid w-full max-w-[300px] gap-7">
      <div className="grid gap-2.5">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-medium">Uploading 3 files</span>
          <span className="font-mono text-ink-2">{value}%</span>
        </div>
        <Progress value={value} aria-label="Upload" />
        <div className="flex gap-2">
          <Button size="sm" variant="secondary" onClick={() => setValue((v) => Math.min(100, v + 20))}>
            Add 20%
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setValue(0)}>
            Reset
          </Button>
        </div>
      </div>
      <div className="grid gap-2.5">
        <span className="text-[13px] font-medium">Waiting for the server</span>
        <Progress aria-label="Waiting" />
      </div>
    </div>
  );
}

function MeterDemo() {
  return (
    <div className="grid w-full max-w-[300px] gap-6">
      <Meter value={42}>
        <MeterLabel>Seats</MeterLabel>
        <MeterValue>{() => "21 of 50"}</MeterValue>
        <MeterTrack />
      </Meter>
      <Meter value={78}>
        <MeterLabel>Storage</MeterLabel>
        <MeterValue>{() => "7.8 of 10 GB"}</MeterValue>
        <MeterTrack tone="warn" />
      </Meter>
      <Meter value={96}>
        <MeterLabel>API calls</MeterLabel>
        <MeterValue>{() => "96,000 of 100,000"}</MeterValue>
        <MeterTrack tone="danger" />
      </Meter>
    </div>
  );
}

function EmptyStateDemo() {
  return (
    <EmptyState className="max-w-[340px] rounded-card border border-dashed border-line-strong">
      <EmptyStateIcon>
        <InboxIcon />
      </EmptyStateIcon>
      <EmptyStateTitle>No issues yet</EmptyStateTitle>
      <EmptyStateDescription>Issues you create or get assigned show up here.</EmptyStateDescription>
      <EmptyStateActions>
        <Button>
          <PlusIcon />
          New issue
        </Button>
        <Button variant="ghost">Import</Button>
      </EmptyStateActions>
    </EmptyState>
  );
}

function StatDemo() {
  return (
    <div className="grid w-full max-w-[420px] grid-cols-2 gap-3">
      <Stat className="rounded-xl border border-line bg-surface p-4 shadow-card">
        <StatLabel>
          <CreditCardIcon />
          Revenue
        </StatLabel>
        <StatValue>$48,200</StatValue>
        <StatHint>
          <StatDelta trend="up">12.4%</StatDelta>
          vs last month
        </StatHint>
      </Stat>
      <Stat className="rounded-xl border border-line bg-surface p-4 shadow-card">
        <StatLabel>
          <UsersIcon />
          Churn
        </StatLabel>
        <StatValue>2.1%</StatValue>
        <StatHint>
          <StatDelta trend="down" good="down">
            0.4 pts
          </StatDelta>
          vs last month
        </StatHint>
      </Stat>
      <Stat className="col-span-2 rounded-xl border border-line bg-surface p-4 shadow-card">
        <StatLabel>Open issues</StatLabel>
        <StatValue>128</StatValue>
        <StatHint>
          <StatDelta trend="flat">No change</StatDelta>
          this week
        </StatHint>
      </Stat>
    </div>
  );
}

function TimelineDemo() {
  return (
    <Timeline className="max-w-[320px]">
      <TimelineItem>
        <TimelineDot tone="ok">
          <RocketIcon />
        </TimelineDot>
        <TimelineContent>
          <TimelineTitle>Deployed to production</TimelineTitle>
          <TimelineTime>Dec 22, 14:02</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineDot>
          <GitPullRequestIcon />
        </TimelineDot>
        <TimelineContent>
          <TimelineTitle>Pull request merged</TimelineTitle>
          <TimelineTime>Dec 22, 13:48</TimelineTime>
          <TimelineDescription>Fix the currency in CSV exports.</TimelineDescription>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineDot>
          <GitCommitIcon />
        </TimelineDot>
        <TimelineContent>
          <TimelineTitle>3 commits pushed</TimelineTitle>
          <TimelineTime>Dec 21, 17:30</TimelineTime>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}

const FILES: TreeNode[] = [
  {
    id: "app",
    label: "app",
    icon: <FolderIcon />,
    children: [
      { id: "app/layout", label: "layout.tsx", icon: <FileTextIcon /> },
      { id: "app/page", label: "page.tsx", icon: <FileTextIcon /> },
    ],
  },
  {
    id: "components",
    label: "components",
    icon: <FolderOpenIcon />,
    children: [
      {
        id: "components/ui",
        label: "ui",
        icon: <FolderOpenIcon />,
        children: [
          { id: "ui/button", label: "button.tsx", icon: <FileTextIcon /> },
          { id: "ui/dialog", label: "dialog.tsx", icon: <FileTextIcon /> },
        ],
      },
    ],
  },
  { id: "package", label: "package.json", icon: <FileTextIcon /> },
];

function TreeViewDemo() {
  return (
    <TreeView
      aria-label="Files"
      items={FILES}
      defaultExpanded={["components", "components/ui"]}
      defaultSelected="ui/button"
      className="max-w-[260px] rounded-xl border border-line bg-surface p-1.5 shadow-card"
    />
  );
}

const SLIDES = [
  ["Tokens", "One file for every colour, size and radius."],
  ["Components", "65 of them, each in a single file."],
  ["Density", "Comfortable for reading, compact for tables."],
  ["Agents", "An MCP server your coding agent can read."],
];

function CarouselDemo() {
  return (
    <Carousel aria-label="What is in the kit" className="max-w-[320px]">
      <CarouselContent>
        {SLIDES.map(([title, text], i) => (
          <CarouselItem key={title} aria-label={`${i + 1} of ${SLIDES.length}`}>
            <div className="flex h-[150px] flex-col justify-end rounded-card border border-line bg-surface p-5">
              <p className="font-mono text-[12px] text-ink-2">0{i + 1}</p>
              <p className="mt-1.5 text-[17px] font-semibold tracking-[-0.01em]">{title}</p>
              <p className="mt-1 text-[13.5px] text-ink-2">{text}</p>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselDots />
        <CarouselPrevious className="ml-auto" />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  );
}

function ResizableDemo() {
  return (
    <div className="h-[220px] w-full max-w-[420px] overflow-hidden rounded-xl border border-line bg-surface text-[13.5px] text-ink-2 shadow-card">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="32%" minSize="20%" className="grid place-items-center bg-canvas">
          Sidebar
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel>
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize="62%" minSize="25%" className="grid place-items-center">
              Editor
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel minSize="20%" className="grid place-items-center">
              Terminal
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}

function ComposerDemo() {
  return (
    <Composer className="max-w-md" onSend={(text) => toast(`Sent: ${text}`)}>
      <ComposerInput placeholder="Write a message" aria-label="Message" />
      <ComposerBar>
        <ComposerSend />
      </ComposerBar>
    </Composer>
  );
}

export const MORE_DEMOS: Record<string, React.ComponentType> = {
  field: FieldDemo,
  "radio-group": RadioGroupDemo,
  slider: SliderDemo,
  "number-field": NumberFieldDemo,
  "input-otp": InputOtpDemo,
  "input-group": InputGroupDemo,
  "search-field": SearchFieldDemo,
  combobox: ComboboxDemo,
  autocomplete: AutocompleteDemo,
  "tag-input": TagInputDemo,
  calendar: CalendarDemo,
  "date-picker": DatePickerDemo,
  "file-upload": FileUploadDemo,
  form: FormDemo,
  composer: ComposerDemo,
  "button-group": ButtonGroupDemo,
  toggle: ToggleDemo,
  "alert-dialog": AlertDialogDemo,
  "hover-card": HoverCardDemo,
  drawer: DrawerDemo,
  "context-menu": ContextMenuDemo,
  pagination: PaginationDemo,
  "navigation-menu": NavigationMenuDemo,
  menubar: MenubarDemo,
  stepper: StepperDemo,
  table: TableDemo,
  "data-table": DataTableDemo,
  spinner: SpinnerDemo,
  progress: ProgressDemo,
  meter: MeterDemo,
  "empty-state": EmptyStateDemo,
  stat: StatDemo,
  timeline: TimelineDemo,
  "tree-view": TreeViewDemo,
  carousel: CarouselDemo,
  resizable: ResizableDemo,
};
