/*
 * Every component and docs page on the site, in one place. The sidebar, the
 * components grid, the search menu, the counts on the home page and the
 * component pages all read from here, so a new component is one entry.
 *
 * The live preview for each name is in components/docs/demos/.
 */

import { BLOCKS, BLOCK_CATEGORIES } from "@/lib/blocks";
import { ICONS } from "@/lib/icons";
import { SCREEN_CATEGORIES, screensIn } from "@/lib/screens";

export type Category = "actions" | "forms" | "overlays" | "navigation" | "display";

export const CATEGORIES: { id: Category; label: string; text: string }[] = [
  { id: "actions", label: "Actions", text: "Things you press." },
  { id: "forms", label: "Forms", text: "Fields and the controls beside them." },
  { id: "overlays", label: "Overlays", text: "Panels that open above the page." },
  { id: "navigation", label: "Navigation", text: "Ways to move between views." },
  { id: "display", label: "Data and layout", text: "Surfaces and the content on them." },
];

/** name, type, default, what it does */
export type Prop = [string, string, string, string];

export type Item = {
  /** Registry name and URL slug. */
  name: string;
  title: string;
  category: Category;
  /** All of it, for agents and search engines. */
  description: string;
  /** The one line on its page, at most twelve words. Left out when the description is that short. */
  summary?: string;
  /** A short example, shown on the Code tab and under Usage. */
  usage: string;
  /** When to reach for it, and what to use otherwise. */
  notes: string[];
  /** Props Plain adds on top of the element or primitive. */
  props?: Prop[];
  /** The library that handles focus and keyboard behaviour. */
  primitive?: { label: string; href: string };
};

const radix = (label: string, slug: string) => ({
  label: `Radix ${label}`,
  href: `https://www.radix-ui.com/primitives/docs/components/${slug}`,
});

/* Used only where Radix has no part: combobox, autocomplete, number field, meter. */
const baseui = (label: string, slug: string) => ({
  label: `Base UI ${label}`,
  href: `https://base-ui.com/react/components/${slug}`,
});

export const COMPONENTS: Item[] = [
  /* actions */
  {
    name: "button",
    title: "Button",
    category: "actions",
    description: "Pill buttons in six variants and five sizes, with a spring press and an optional ripple. Ink marks the one main action on a view.",
    summary: "Pill buttons in six variants and five sizes.",
    usage: `import { PlusIcon } from "@/components/icons/plus"
import { Button } from "@/components/ui/button"

export function Toolbar() {
  return (
    <div className="flex items-center gap-2">
      <Button variant="ghost">Cancel</Button>
      <Button variant="secondary">Filter</Button>
      <Button>
        <PlusIcon />
        New issue
      </Button>
    </div>
  )
}`,
    notes: [
      "Use one ink button per view, for the main action.",
      "Use secondary or outline for the rest, and ghost inside toolbars and menus.",
      "Inside a form a button sends it unless you pass type=\"button\", as with a plain HTML button.",
      "destructive is an outline button with red text. A solid red button belongs only in the dialog that confirms a delete.",
    ],
    props: [
      ["variant", '"default" | "secondary" | "outline" | "ghost" | "destructive" | "danger" | "link"', '"default"', "The look. danger is another name for destructive."],
      ["size", '"xs" | "sm" | "default" | "md" | "lg" | "icon-xs" | "icon-sm" | "icon" | "icon-md" | "icon-lg"', '"default"', "default and icon follow the density. md is 36px, between default and lg."],
      ["ripple", "boolean", "false", "A ring spreads from where the pointer went down. Off under reduced motion."],
      ["asChild", "boolean", "false", "Render the child instead, a Link for example."],
      ["disabled", "boolean", "false", "Dims it and stops it. With asChild it also takes a link out of the tab order and blocks its clicks."],
      ["type", '"submit" | "button" | "reset"', '"submit"', "The browser's own default. Inside a form, give every button that does not send it type=\"button\"."],
    ],
  },
  {
    name: "copy-button",
    title: "Copy button",
    category: "actions",
    description: "Copies a value to the clipboard and shows a green check for a moment, or a red cross if it could not.",
    summary: "Copies a value and shows a green check.",
    usage: `import { CopyButton } from "@/components/ui/copy-button"

export function ApiKey({ value }: { value: string }) {
  return (
    <div className="flex items-center gap-2">
      <code className="font-mono text-[13px]">{value}</code>
      <CopyButton value={value} label="Copy API key" />
    </div>
  )
}`,
    notes: [
      "Put it beside the value it copies: an ID, a command, a link.",
      "Pass children for a button with text. Without them it is an icon button and reads the label to screen readers.",
    ],
    props: [
      ["value", "string", "", "The text that lands on the clipboard."],
      ["label", "string", '"Copy"', "The name of an icon button for screen readers. It changes to copiedLabel after a copy."],
      ["copiedLabel", "string", '"Copied"', "What the name and a text label turn into after a copy."],
      ["failedLabel", "string", '"Not copied"', "What they turn into when the browser would not copy."],
      ["onCopyError", "(error: unknown) => void", "", "Called when the browser would not copy."],
      ["variant, size", "Button props", '"ghost", "icon-sm"', "Everything Button takes. The size is sm when it has children."],
    ],
  },
  {
    name: "toggle-group",
    title: "Toggle group",
    category: "actions",
    description: "One grey track with raised segments, for a single choice or several at once.",
    summary: "Raised segments for one choice or several.",
    usage: `import { AlignCenterIcon } from "@/components/icons/align-center"
import { AlignLeftIcon } from "@/components/icons/align-left"
import { AlignRightIcon } from "@/components/icons/align-right"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function Align() {
  return (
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
  )
}`,
    notes: [
      "Use it for formatting and view options that apply at once.",
      "To switch between views that each have content, use Tabs with the segmented look.",
    ],
    props: [
      ["type", '"single" | "multiple"', "", "One value, or each segment on its own."],
      ["orientation", '"horizontal" | "vertical"', "", "vertical stacks the segments, and Up and Down move between them."],
    ],
    primitive: radix("Toggle Group", "toggle-group"),
  },
  {
    name: "kbd",
    title: "Kbd",
    category: "actions",
    description: "A keyboard key in mono. KbdGroup holds keys that are pressed together.",
    usage: `import { Kbd, KbdGroup } from "@/components/ui/kbd"

export function SearchHint() {
  return (
    <p className="text-ink-2">
      Press{" "}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>{" "}
      to search.
    </p>
  )
}`,
    notes: ["Use it for shortcuts in hints, menus and empty states.", "Inside a tooltip, pass the shortcut prop instead."],
  },

  {
    name: "button-group",
    title: "Button group",
    category: "actions",
    description: "Buttons joined into one control. Only the two ends keep their round corners.",
    summary: "Buttons joined into one control.",
    usage: `import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"

export function Merge() {
  return (
    <ButtonGroup>
      <Button variant="outline">Merge</Button>
      <Button variant="outline" size="icon" aria-label="More ways to merge">
        <ChevronDownIcon />
      </Button>
    </ButtonGroup>
  )
}`,
    notes: [
      "Use it for actions that belong together: undo and redo, a main action and its menu.",
      "To pick one of a set, use ToggleGroup. A button group is for actions, not for a choice.",
      "ButtonGroupText puts fixed text between the buttons, like a zoom level.",
    ],
    props: [["orientation", '"horizontal" | "vertical"', '"horizontal"', "Which way the buttons join."]],
  },
  {
    name: "toggle",
    title: "Toggle",
    category: "actions",
    description: "One button that stays pressed. On is the grey fill.",
    usage: `import { BoldIcon } from "@/components/icons/bold"
import { Toggle } from "@/components/ui/toggle"

export function Bold() {
  return (
    <Toggle aria-label="Bold">
      <BoldIcon />
    </Toggle>
  )
}`,
    notes: [
      "Use it in a toolbar for something that is on or off: bold, pin, mute.",
      "In a form or a settings list, use Switch. It reads as a setting, and a toggle reads as a tool.",
      "For several that exclude each other, use ToggleGroup.",
    ],
    props: [
      ["variant", '"default" | "outline"', '"default"', "outline adds a border and a white surface."],
      ["size", '"sm" | "default" | "lg"', '"default"', "default follows the density."],
    ],
    primitive: radix("Toggle", "toggle"),
  },

  /* forms */
  {
    name: "input",
    title: "Input",
    category: "forms",
    description: "A text field with a hairline border and an outline on focus.",
    usage: `import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ProjectName() {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor="name">Project name</Label>
      <Input id="name" placeholder="Website redesign" />
    </div>
  )
}`,
    notes: [
      "Always pair it with a Label.",
      "Set aria-invalid to show the error state.",
      "The file exports fieldClasses, which Textarea and Select reuse so every field matches.",
    ],
  },
  {
    name: "textarea",
    title: "Textarea",
    category: "forms",
    description: "A multi-line field that grows with its content. Same look as Input.",
    usage: `import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function Description() {
  return (
    <div className="grid gap-1.5">
      <Label htmlFor="about">Description</Label>
      <Textarea id="about" placeholder="What is this project for?" />
    </div>
  )
}`,
    notes: ["It grows as you type. A browser that cannot do that shows a resize handle.", "Set a min-h class for the empty height."],
  },
  {
    name: "label",
    title: "Label",
    category: "forms",
    description: "The name of a field. Clicking it focuses the control it points at.",
    summary: "The name of a field.",
    usage: `import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function Updates() {
  return (
    <div className="flex items-center gap-2.5">
      <Checkbox id="updates" />
      <Label htmlFor="updates">Send me product updates</Label>
    </div>
  )
}`,
    notes: ["Every input, select, checkbox and switch gets one.", "It dims with a disabled control that comes before it."],
    primitive: radix("Label", "label"),
  },
  {
    name: "select",
    title: "Select",
    category: "forms",
    description: "A select that looks like Input and opens the same panel as the dropdown menu.",
    summary: "Pick one value from a list.",
    usage: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function Status() {
  return (
    <Select defaultValue="progress">
      <SelectTrigger className="w-48" aria-label="Status">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="backlog">Backlog</SelectItem>
        <SelectItem value="progress">In progress</SelectItem>
        <SelectItem value="done">Done</SelectItem>
      </SelectContent>
    </Select>
  )
}`,
    notes: ["Use it for five or more options, or when space is tight.", "For two to four options a Toggle group or segmented Tabs shows them all at once."],
    props: [["size", '"sm" | "default"', '"default"', "On SelectTrigger. sm fits dense tables and toolbars."]],
    primitive: radix("Select", "select"),
  },
  {
    name: "checkbox",
    title: "Checkbox",
    category: "forms",
    description: "A box that fills when checked. Has an indeterminate state.",
    usage: `import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export function Terms() {
  return (
    <div className="flex items-center gap-2.5">
      <Checkbox id="terms" defaultChecked />
      <Label htmlFor="terms">I agree to the terms</Label>
    </div>
  )
}`,
    notes: ["Use it when the choice is saved with a form.", "For a setting that applies at once, use Switch."],
    primitive: radix("Checkbox", "checkbox"),
  },
  {
    name: "switch",
    title: "Switch",
    category: "forms",
    description: "An on and off control that fills when on. Two sizes.",
    usage: `import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export function Digest() {
  return (
    <div className="flex items-center justify-between gap-4">
      <Label htmlFor="digest">Email digest</Label>
      <Switch id="digest" defaultChecked />
    </div>
  )
}`,
    notes: ["Use it for settings that apply the moment you flip them.", "Put the label on the left and the switch on the right of a settings row."],
    props: [["size", '"sm" | "default"', '"default"', "sm fits dense tables."]],
    primitive: radix("Switch", "switch"),
  },

  {
    name: "field",
    title: "Field",
    category: "forms",
    description: "A label, a control, a hint and an error, laid out as one unit. Stack them, or put a switch on the right.",
    summary: "A label, a control, a hint and an error.",
    usage: `import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export function WorkspaceUrl({ error }: { error?: string }) {
  return (
    <Field invalid={Boolean(error)}>
      <FieldLabel htmlFor="url">URL</FieldLabel>
      <Input id="url" aria-invalid={Boolean(error)} aria-describedby={error ? "url-hint url-error" : "url-hint"} />
      <FieldDescription id="url-hint">Letters, numbers and dashes.</FieldDescription>
      <FieldError id="url-error">{error}</FieldError>
    </Field>
  )
}`,
    notes: [
      "Wrap every control that has a label in a Field, so the spacing between label, control and hint is the same on every form.",
      "FieldError renders nothing while it has no children, so you can leave it in place.",
      "For a form that checks itself, use Form. Field only lays things out.",
    ],
    props: [
      ["orientation", '"vertical" | "horizontal"', '"vertical"', "horizontal puts the control on the right, for a switch or a checkbox."],
      ["invalid", "boolean", "false", "Turns the label red."],
      ["disabled", "boolean", "false", "Fades the label. Disable the control itself too."],
    ],
  },
  {
    name: "radio-group",
    title: "Radio group",
    category: "forms",
    description: "One choice from a short list that is all on screen.",
    usage: `import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export function Plan() {
  return (
    <RadioGroup defaultValue="team" aria-label="Plan">
      <div className="flex items-center gap-2.5">
        <RadioGroupItem value="starter" id="starter" />
        <Label htmlFor="starter">Starter</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <RadioGroupItem value="team" id="team" />
        <Label htmlFor="team">Team</Label>
      </div>
    </RadioGroup>
  )
}`,
    notes: [
      "Use it for two to five options that people should compare. Past that, use Select.",
      "For a yes or no, use Switch or Checkbox.",
    ],
    primitive: radix("Radio Group", "radio-group"),
  },
  {
    name: "slider",
    title: "Slider",
    category: "forms",
    description: "Pick a number, or a range, by dragging. One thumb for each value you pass.",
    summary: "Pick a number or a range by dragging.",
    usage: `import { Slider } from "@/components/ui/slider"

export function Volume() {
  return <Slider defaultValue={[60]} aria-label="Volume" getValueText={(value) => value + " percent"} />
}

export function PriceRange() {
  return (
    <Slider
      defaultValue={[20, 80]}
      step={5}
      aria-label="Price range"
      thumbLabels={["Lowest price", "Highest price"]}
      getValueText={(value) => "$" + value}
    />
  )
}`,
    notes: [
      "Use it when the rough position matters more than the exact number: volume, opacity, a price range.",
      "When people need an exact value, use NumberField, or put one beside the slider.",
      "The value is always an array, even with one thumb.",
      "Name it with aria-label or aria-labelledby. A Label with htmlFor does not reach the thumb.",
    ],
    props: [
      ["value", "number[]", "", "One number per thumb, when you control it."],
      ["defaultValue", "number[]", "[min]", "The numbers to start with."],
      ["thumbLabels", "string[]", "", "A name for each thumb of a range. Without it they are Minimum and Maximum."],
      ["getValueText", "(value: number, index: number) => string", "", "What a screen reader says for a value, like \"$500\"."],
    ],
    primitive: radix("Slider", "slider"),
  },
  {
    name: "number-field",
    title: "Number field",
    category: "forms",
    description: "A number input with minus and plus buttons. It formats currency and percent, and holds the value inside min and max.",
    summary: "A number input with minus and plus buttons.",
    usage: `import { Label } from "@/components/ui/label"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@/components/ui/number-field"

export function Seats() {
  return (
    <NumberField id="seats" defaultValue={5} min={1} max={50}>
      <Label htmlFor="seats">Seats</Label>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}`,
    notes: [
      "Use it for a count or an amount people will nudge up and down.",
      "Pass format, the same options as Intl.NumberFormat, to show currency, percent or a unit.",
      'A plain Input with inputMode="numeric" is enough for a number people type once, like a postcode.',
    ],
    primitive: baseui("Number Field", "number-field"),
  },
  {
    name: "input-otp",
    title: "Input OTP",
    category: "forms",
    description: "One box per digit for a code sent by email or text. It is a single input, so paste and autofill work.",
    summary: "One box per digit for a code.",
    usage: `import { REGEXP_ONLY_DIGITS } from "input-otp"

import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"

export function VerifyCode({ onComplete }: { onComplete: (code: string) => void }) {
  return (
    <InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS} onComplete={onComplete} aria-label="Verification code">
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
  )
}`,
    notes: [
      "Submit in onComplete, so nobody has to press a button after the last digit.",
      "Render one InputOTPSlot for each character up to maxLength.",
      "Without a pattern it takes letters too.",
      "aria-invalid on InputOTP turns every box red.",
      "The phone keyboard offers the code from the text message on its own.",
    ],
    primitive: { label: "input-otp", href: "https://input-otp.rodz.dev" },
  },
  {
    name: "input-group",
    title: "Input group",
    category: "forms",
    description: "An input with text, an icon or a button inside its border, on either side.",
    summary: "An input with text, an icon or a button inside.",
    usage: `import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export function Amount() {
  return (
    <InputGroup>
      <InputGroupAddon>$</InputGroupAddon>
      <InputGroupInput inputMode="decimal" placeholder="0.00" aria-label="Amount" />
      <InputGroupAddon align="inline-end">USD</InputGroupAddon>
    </InputGroup>
  )
}`,
    notes: [
      "Use it for a unit, a fixed prefix like https://, or a small button that acts on the value.",
      "The group draws the border and the focus ring, so the whole thing reads as one field.",
      "For a search box, use SearchField. It is this with the icon and the clear button built in.",
    ],
    props: [["align", '"inline-start" | "inline-end"', '"inline-start"', "On InputGroupAddon. Which side it sits on."]],
  },
  {
    name: "search-field",
    title: "Search field",
    category: "forms",
    description: "A search input with the icon in front, a clear button once there is text, and an optional key hint.",
    summary: "A search input with a clear button.",
    usage: `"use client"

import { useState } from "react"

import { SearchField } from "@/components/ui/search-field"

export function IssueSearch() {
  const [query, setQuery] = useState("")

  return (
    <SearchField
      value={query}
      onValueChange={setQuery}
      placeholder="Search issues"
      shortcut="/"
      aria-label="Search issues"
    />
  )
}`,
    notes: [
      "Use it to filter what is already on the page.",
      "For search across the whole app, open a Command menu instead.",
      "Escape clears it. The shortcut prop only shows the key, so bind the key yourself.",
    ],
    props: [
      ["value", "string", "", "The text, when you control it."],
      ["defaultValue", "string", '""', "The text to start with."],
      ["onValueChange", "(value: string) => void", "", "Called on every change, and on clear. onChange works too."],
      ["shortcut", "string", "", "A key to show at the end while the field is empty."],
      ["clearLabel", "string", '"Clear search"', "Names the clear button for screen readers."],
    ],
  },
  {
    name: "combobox",
    title: "Combobox",
    category: "forms",
    description: "A select you can type into. It filters a list as you type and only accepts a value from it.",
    summary: "A select you can type into.",
    usage: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

const people = ["Ana Costa", "Jo Rivera", "Sam Okafor", "Mia Andersson"]

export function Assignee() {
  return (
    <Combobox items={people}>
      <ComboboxInput placeholder="Pick a person" aria-label="Assignee" />
      <ComboboxContent>
        <ComboboxEmpty>No one by that name.</ComboboxEmpty>
        <ComboboxList>
          {(person: string) => (
            <ComboboxItem key={person} value={person}>
              {person}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}`,
    notes: [
      "Use it when the list is too long to scan: people, countries, repositories.",
      "For fewer than about eight options, Select is quicker to use.",
      "If people may type something that is not in the list, use Autocomplete.",
      "It works inside a Dialog, an Alert dialog, a Sheet and a Drawer. Escape closes the list first, then the dialog.",
      "Items can be objects with a label and a value. Pass the whole object as the item's value.",
    ],
    props: [
      ["showClear", "boolean", "true", "On ComboboxInput. Shows a clear button while a value is picked."],
      ["clearLabel, openLabel", "string", '"Clear", "Open list"', "On ComboboxInput. What a screen reader hears on its two buttons."],
      ["side, align, sideOffset", "Positioner props", '"bottom", "start", 6', "On ComboboxContent. Where the list opens."],
      ["container", "HTMLElement", "", "On ComboboxContent. Where the list is drawn. In a Dialog, Sheet or Drawer it goes inside by itself."],
    ],
    primitive: baseui("Combobox", "combobox"),
  },
  {
    name: "autocomplete",
    title: "Autocomplete",
    category: "forms",
    description: "A text input that suggests as you type. The value is whatever was typed, so a suggestion is only a shortcut.",
    summary: "A text input that suggests as you type.",
    usage: `import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/ui/autocomplete"

const labels = ["bug", "feature", "docs", "design", "billing"]

export function LabelInput() {
  return (
    <Autocomplete items={labels}>
      <AutocompleteInput placeholder="Type a label" aria-label="Label" />
      <AutocompleteContent>
        <AutocompleteEmpty>No label yet.</AutocompleteEmpty>
        <AutocompleteList>
          {(label: string) => (
            <AutocompleteItem key={label} value={label}>
              {label}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}`,
    notes: [
      "Use it for free text with helpful suggestions: a label, a city, a recent search.",
      "If the value must come from the list, use Combobox.",
      "It works inside a Dialog, an Alert dialog, a Sheet and a Drawer. Escape closes the list first, then the dialog.",
    ],
    props: [
      ["side, align, sideOffset", "Positioner props", '"bottom", "start", 6', "On AutocompleteContent. Where the list opens."],
      ["container", "HTMLElement", "", "On AutocompleteContent. Where the list is drawn. In a Dialog, Sheet or Drawer it goes inside by itself."],
    ],
    primitive: baseui("Autocomplete", "autocomplete"),
  },
  {
    name: "tag-input",
    title: "Tag input",
    category: "forms",
    description: "Several short values in one field. Enter or a comma adds one, and Backspace removes the last.",
    summary: "Several short values in one field.",
    usage: `"use client"

import { useState } from "react"

import { TagInput } from "@/components/ui/tag-input"

export function Labels() {
  const [labels, setLabels] = useState(["design", "billing"])

  return <TagInput value={labels} onValueChange={setLabels} max={5} placeholder="Add a label" aria-label="Labels" />
}`,
    notes: [
      "Use it for a short free list: labels, email addresses, keywords.",
      "Pasting text with commas adds every part at once. A value that is already there is skipped.",
      "With a name it posts one value per tag, as a group of checkboxes does. Read them with formData.getAll(name).",
      "To pick several from a fixed list, use checkboxes.",
    ],
    props: [
      ["value", "string[]", "", "The tags, when you control them."],
      ["defaultValue", "string[]", "[]", "The tags to start with."],
      ["onValueChange", "(value: string[]) => void", "", "Called when a tag is added or removed."],
      ["max", "number", "", "The most tags the field takes."],
      ["name", "string", "", "Posts each tag with the form, under this name."],
      ["required", "boolean", "false", "The form needs at least one tag."],
      ["disabled", "boolean", "false", "Dims the field. Tags cannot be added or removed."],
      ["readOnly", "boolean", "false", "Shows the tags with no remove buttons."],
      ["removeLabel", "(tag: string) => string", '"Remove " + tag', "Names each remove button for screen readers."],
    ],
  },
  {
    name: "composer",
    title: "Composer",
    category: "forms",
    description: "The box people write a message in. It grows with the text, sends on Enter and can stop a reply.",
    summary: "The box people write a message in.",
    usage: `"use client"

import { Composer, ComposerBar, ComposerInput, ComposerSend } from "@/components/ui/composer"

export function Reply({ onSend }: { onSend: (text: string) => void }) {
  return (
    <Composer onSend={onSend}>
      <ComposerInput placeholder="Write a message" aria-label="Message" />
      <ComposerBar>
        <ComposerSend />
      </ComposerBar>
    </Composer>
  )
}`,
    notes: [
      "Enter sends and Shift+Enter adds a line. On a touch keyboard Enter adds a line and the button sends.",
      "Set busy while a reply comes in and pass onStop. The send button turns into stop, and typing still works.",
      "The text clears after it is sent. To keep a draft, control value and save it from onValueChange.",
    ],
    props: [
      ["onSend", "(text: string) => void", "", "Called with the trimmed text."],
      ["onStop", "() => void", "", "Called by the stop button while busy."],
      ["busy", "boolean", "false", "A reply is on its way. Sending waits until it is false."],
      ["allowEmpty", "boolean", "false", "Lets a message go without text, for example with a file attached."],
      ["disabled", "boolean", "false", "Turns off the text and sending. Disable your own buttons in the bar yourself."],
      ["value", "string", "", "The text, when you control it."],
      ["defaultValue", "string", '""', "The text to start with."],
      ["onValueChange", "(value: string) => void", "", "Called on every change, and with an empty string after sending."],
      ["label, stopLabel", "string", '"Send", "Stop"', "On ComposerSend. Its name for screen readers, and its name while it stops a reply."],
    ],
  },
  {
    name: "calendar",
    title: "Calendar",
    category: "forms",
    description: "A month grid for picking a day, several days or a range.",
    usage: `"use client"

import { useState } from "react"

import { Calendar } from "@/components/ui/calendar"

export function DueDay() {
  const [day, setDay] = useState<Date | undefined>()

  return <Calendar mode="single" selected={day} onSelect={setDay} />
}

// A range across two months
// <Calendar mode="range" numberOfMonths={2} selected={range} onSelect={setRange} />`,
    notes: [
      "Use it on its own when the calendar should stay on screen, as in a booking view.",
      "Inside a form, use DatePicker, which keeps the calendar in a popover.",
      "It takes every react-day-picker prop: disabled days, a locale, the first day of the week. Your own classNames and components replace only the parts they name.",
      "For a day far away, like a birthday, captionLayout=\"dropdown\" turns the month and the year into lists.",
    ],
    props: [
      ["mode", '"single" | "multiple" | "range"', "", "What a click selects."],
      ["numberOfMonths", "number", "1", "Months shown side by side."],
      ["disabled", "Matcher | Matcher[]", "", "Days that cannot be picked, like { before: start }."],
      ["captionLayout", '"label" | "dropdown" | "dropdown-months" | "dropdown-years"', '"label"', "The month and year as text, or as lists to choose from."],
      ["startMonth, endMonth", "Date", "", "The first and the last month people can go to. They also set the years in the list."],
      ["showWeekNumber", "boolean", "false", "Adds a column with the number of each week."],
      ["locale", "Locale", "enUS", "From react-day-picker/locale. Translates the days, the months and what screen readers hear."],
    ],
    primitive: { label: "React DayPicker", href: "https://daypicker.dev" },
  },
  {
    name: "date-picker",
    title: "Date picker",
    category: "forms",
    description: "A field that opens a calendar and closes once a day is picked.",
    summary: "A field that opens a calendar.",
    usage: `"use client"

import { useState } from "react"

import { DatePicker } from "@/components/ui/date-picker"
import { Label } from "@/components/ui/label"

const isPast = (day: Date) => day < new Date(new Date().setHours(0, 0, 0, 0))

export function DueDate() {
  const [date, setDate] = useState<Date | undefined>()

  return (
    <div className="grid gap-1.5">
      <Label htmlFor="due">Due date</Label>
      <DatePicker id="due" value={date} onValueChange={setDate} calendar={{ disabled: isPast }} />
    </div>
  )
}`,
    notes: [
      "Use it for one date that is close to today: a due date, a start date.",
      "For a date far away, like a birthday, pass calendar={{ captionLayout: \"dropdown\" }}, so people choose the year from a list.",
      "Picking the same day again keeps it. Clear, under the calendar, takes it away. It is not there when the date is required.",
      "format changes how the day reads in the field. The default is the medium date for the locale, or for English.",
    ],
    props: [
      ["value", "Date | null", "", "The picked day, when you control it. Passing the prop at all means you do, so undefined and null are both no date."],
      ["defaultValue", "Date", "", "The day to start with, when you don't control it."],
      ["onValueChange", "(date: Date | undefined) => void", "", "Called when a day is picked, and with undefined when it is cleared."],
      ["placeholder", "string", '"Pick a date"', "Shown while nothing is picked."],
      ["format", "(date: Date) => string", "", "How the picked day reads in the field."],
      ["locale", "Locale", "enUS", "From react-day-picker/locale. Sets the language of the field and the calendar."],
      ["name", "string", "", "Sends the day with a form as yyyy-mm-dd, or as an empty text when there is none."],
      ["required", "boolean", "false", "The browser does not send the form without a date, and there is no Clear."],
      ["clearable", "boolean", "true", "Shows Clear under the calendar while there is a date. False when required."],
      ["disabled", "boolean", "false", "Turns the field off. For days that can't be picked, use calendar."],
      ["clearLabel, calendarLabel", "string", '"Clear", "Pick a date"', "The Clear button, and what a screen reader hears when the calendar opens."],
      ["calendar", "CalendarProps", "", "Passed to the Calendar: disabled days, a start month, month and year lists."],
    ],
    primitive: radix("Popover", "popover"),
  },
  {
    name: "file-upload",
    title: "File upload",
    category: "forms",
    description: "A drop area that is also a button. Chosen files list below it with their size and a remove button.",
    summary: "A drop area that is also a button.",
    usage: `"use client"

import { FileUpload } from "@/components/ui/file-upload"

export function Attachments({ onFiles }: { onFiles: (files: File[]) => void }) {
  return (
    <FileUpload
      multiple
      accept="image/*,.pdf"
      maxSize={5 * 1024 * 1024}
      hint="PNG, JPG or PDF, up to 5 MB each"
      onValueChange={onFiles}
    />
  )
}`,
    notes: [
      "It collects the files and hands them to you. With a name, they also post with the form around it.",
      "A file of the wrong type, over maxSize or one too many is left out and named in a message with the reason.",
      "To empty it after an upload, control it with value and set an empty array.",
      "Say what you accept in hint, so nobody finds out by trying.",
    ],
    props: [
      ["title", "ReactNode", '"Drop files here or click to browse"', "The line inside the drop area."],
      ["hint", "ReactNode", "", "A second line: the types and size you accept."],
      ["multiple", "boolean", "false", "Take more than one file."],
      ["accept", "string", "", "File types, as on a file input. Checked on a drop too."],
      ["maxSize", "number", "", "The largest file allowed, in bytes."],
      ["value", "File[]", "", "The files, when you control them."],
      ["defaultValue", "File[]", "[]", "The files to start with."],
      ["onValueChange", "(files: File[]) => void", "", "Called when a file is added or removed."],
      ["name", "string", "", "Posts the listed files with the form, under this name."],
      ["required", "boolean", "false", "The form needs at least one file on the list."],
      ["disabled", "boolean", "false", "Dims the area. Nothing can be added or removed."],
      ["rejectedMessage", "(file: File, reason: \"type\" | \"size\" | \"count\") => string", "", "The line that says why a file was left out."],
      ["removeLabel", "(file: File) => string", '"Remove " + file.name', "Names each remove button for screen readers."],
      ["formatSize", "(bytes: number) => string", "", "Writes a size, for another language or unit."],
    ],
  },
  {
    name: "form",
    title: "Form",
    category: "forms",
    description: "A form that checks itself with the browser's own rules and shows a message under the field that failed.",
    summary: "A form that shows what is wrong under each field.",
    usage: `import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormLabel, FormMessage, FormSubmit } from "@/components/ui/form"
import { Input } from "@/components/ui/input"

export function Invite({ action }: { action: (data: FormData) => void }) {
  return (
    <Form action={action}>
      <FormField name="email">
        <FormLabel>Email</FormLabel>
        <FormControl asChild>
          <Input type="email" required />
        </FormControl>
        <FormMessage match="valueMissing">Enter an email address.</FormMessage>
        <FormMessage match="typeMismatch">That does not look like an email.</FormMessage>
      </FormField>
      <FormSubmit asChild>
        <Button>Send invite</Button>
      </FormSubmit>
    </Form>
  )
}`,
    notes: [
      "The rules are the HTML ones: required, type, pattern, minLength, min and max. Each FormMessage names the rule it answers.",
      "On submit, focus goes to the first field that failed, and it gets aria-invalid and the red border.",
      "For errors that come back from the server, pass serverInvalid to the field and forceMatch to the message.",
      "It needs no form library. If you already use one, keep it and lay the fields out with Field.",
    ],
    primitive: radix("Form", "form"),
  },

  /* overlays */
  {
    name: "dialog",
    title: "Dialog",
    category: "overlays",
    description: "A card on a dimmed page with a title, a description and actions at the bottom right.",
    summary: "A card on a dimmed page, with actions.",
    usage: `"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function RenameProject({ name, onRename }: { name: string; onRename: (name: string) => void }) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline">Rename</Button>
      </DialogTrigger>
      <DialogContent>
        <form
          className="flex min-h-0 flex-col gap-5"
          onSubmit={(event) => {
            event.preventDefault()
            onRename(String(new FormData(event.currentTarget).get("name")))
            setOpen(false)
          }}
        >
          <DialogHeader>
            <DialogTitle>Rename project</DialogTitle>
            <DialogDescription>Links to it keep working.</DialogDescription>
          </DialogHeader>
          <DialogBody className="grid gap-1.5">
            <Label htmlFor="project-name">Name</Label>
            <Input id="project-name" name="name" defaultValue={name} required />
          </DialogBody>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="ghost">
                Cancel
              </Button>
            </DialogClose>
            <Button type="submit">Rename</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}`,
    notes: [
      "Use it for a short task or a decision that comes before anything else.",
      "Cancel comes first, the main action last.",
      "To confirm a delete, use Alert dialog. A click outside closes a Dialog.",
      "It is never taller than the screen. Put what may be long in DialogBody, which scrolls while the title and the buttons stay.",
      "For longer forms that keep the page in view, use Sheet.",
    ],
    props: [
      ["showCloseButton", "boolean", "true", "On DialogContent. The close button in the corner."],
      ["closeLabel", "string", '"Close"', "On DialogContent. What a screen reader hears on the close button."],
      ["showCloseButton, closeLabel", "boolean, string", 'false, "Cancel"', "On DialogFooter. Adds a button that closes the dialog, and its text."],
    ],
    primitive: radix("Dialog", "dialog"),
  },
  {
    name: "sheet",
    title: "Sheet",
    category: "overlays",
    description: "A panel that slides in from an edge, over the same overlay as Dialog.",
    summary: "A panel that slides in from an edge.",
    usage: `import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function EditIssue() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Edit issue</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Edit issue</SheetTitle>
          <SheetDescription>Changes save when you press Save.</SheetDescription>
        </SheetHeader>
        <SheetBody>{/* fields */}</SheetBody>
        <SheetFooter>
          <SheetClose asChild>
            <Button variant="ghost">Cancel</Button>
          </SheetClose>
          <Button>Save</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}`,
    notes: [
      "Use it for detail panels, filters and the mobile menu.",
      "For a short yes or no question, use Dialog.",
      "Put what may be long in SheetBody. It scrolls, and the header and the footer stay put.",
      "It is 380px wide on the left and the right. A class such as w-[600px] or sm:w-[480px] on SheetContent changes that.",
    ],
    props: [
      ["side", '"top" | "right" | "bottom" | "left"', '"right"', "On SheetContent. The edge it slides from."],
      ["showCloseButton", "boolean", "true", "On SheetContent. The close button in the corner."],
      ["closeLabel", "string", '"Close"', "On SheetContent. What a screen reader hears on the close button."],
    ],
    primitive: radix("Dialog", "dialog"),
  },
  {
    name: "popover",
    title: "Popover",
    category: "overlays",
    description: "A small panel anchored to its trigger, for filters and short forms.",
    usage: `import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export function Rename() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Rename</Button>
      </PopoverTrigger>
      <PopoverContent align="start" aria-label="Rename view" className="grid gap-3">
        <div className="grid gap-1.5">
          <Label htmlFor="view">View name</Label>
          <Input id="view" defaultValue="Active issues" />
        </div>
        <Button size="sm" className="justify-self-end">Save</Button>
      </PopoverContent>
    </Popover>
  )
}`,
    notes: ["Use it when the content has fields or more than a list of actions.", "For a list of actions, use Dropdown menu. For a hint, use Tooltip.", "Give PopoverContent an aria-label. It is a dialog, and it has no title of its own."],
    primitive: radix("Popover", "popover"),
  },
  {
    name: "dropdown-menu",
    title: "Dropdown menu",
    category: "overlays",
    description: "A menu with icons, shortcuts, checkbox and radio items, and submenus.",
    usage: `import { MoreIcon } from "@/components/icons/more"
import { PencilIcon } from "@/components/icons/pencil"
import { TrashIcon } from "@/components/icons/trash"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function RowActions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Actions">
          <MoreIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem>
          <PencilIcon />
          Rename
          <DropdownMenuShortcut>R</DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive">
          <TrashIcon />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}`,
    notes: [
      "Use it for the actions on a row, a card or a user.",
      "Shortcuts are in mono. Put destructive items last, after a separator.",
      "The file exports menuPanelClasses and menuItemClasses, which Select reuses.",
    ],
    props: [
      ["variant", '"default" | "destructive" | "danger"', '"default"', "On DropdownMenuItem. destructive is red, and danger is another name for it."],
      ["inset", "boolean", "false", "On every kind of item, the label and the sub trigger. Lines the text up with items that have an icon."],
    ],
    primitive: radix("Dropdown Menu", "dropdown-menu"),
  },
  {
    name: "tooltip",
    title: "Tooltip",
    category: "overlays",
    description: "An ink chip that names a control, with the shortcut in mono. No arrow.",
    summary: "A small chip that names a control.",
    usage: `import { StarIcon } from "@/components/icons/star"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export function Star() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="secondary" size="icon" aria-label="Star issue">
          <StarIcon />
        </Button>
      </TooltipTrigger>
      <TooltipContent shortcut="S">Star issue</TooltipContent>
    </Tooltip>
  )
}`,
    notes: [
      "Every icon button gets one.",
      "Wrap the app in TooltipProvider once, near the root.",
      "Keep it to a few words. Anything longer belongs in a Popover.",
    ],
    props: [["shortcut", "string", "", 'On TooltipContent. Keys shown after the label, "⌘K" for example.']],
    primitive: radix("Tooltip", "tooltip"),
  },
  {
    name: "command",
    title: "Command menu",
    category: "overlays",
    description: "Search with keyboard navigation, inline or in a dialog behind ⌘K.",
    usage: `"use client"

import * as React from "react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"

export function Search() {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((v) => !v)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search" />
      <CommandList>
        <CommandEmpty>Nothing found.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem onSelect={() => setOpen(false)}>Issues</CommandItem>
          <CommandItem onSelect={() => setOpen(false)}>Settings</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}`,
    notes: [
      "Use it as the one search for the whole app. Show a ⌘K hint on the button that opens it.",
      "The search on this site is this component.",
      "Inline and below the fold, pass a value. On load cmdk scrolls its first item into view, and the page with it.",
    ],
    props: [
      ["title, description", "string", '"Command menu", "Search for..."', "On CommandDialog. Read by screen readers and never shown."],
      ["shouldFilter", "boolean", "true", "On Command and CommandDialog. Set it to false when a server did the search, or the results are filtered twice."],
      ["filter, value, loop, label", "Command props", "", "CommandDialog passes every Command prop on. open and onOpenChange go to the dialog."],
    ],
    primitive: { label: "cmdk", href: "https://cmdk.paco.me" },
  },
  {
    name: "toast",
    title: "Toast",
    category: "overlays",
    description: "Stacked notices in the corner of the screen. Call toast() from anywhere.",
    usage: `// app/layout.tsx: render the Toaster once
import { Toaster } from "@/components/ui/toast"

<body>
  {children}
  <Toaster />
</body>

// anywhere in a client component
import { toast } from "@/components/ui/toast"

toast.success("Invoice sent", {
  description: "INV-2041 went to billing@acme.co",
  action: { label: "Undo", onClick: () => undoSend() },
})`,
    notes: [
      "Use it to confirm something that already happened: saved, sent, copied.",
      "Don't put an error the person must fix in a toast. Show it beside the field or in an Alert.",
      "Toaster follows the dark class on the page. Pass theme to set it yourself.",
      "Class names in toastOptions.classNames are added to Plain's own, part by part.",
    ],
    primitive: { label: "Sonner", href: "https://sonner.emilkowal.ski" },
  },

  {
    name: "alert-dialog",
    title: "Alert dialog",
    category: "overlays",
    description: "A dialog that has to be answered. It does not close on an outside click, and focus starts on Cancel.",
    summary: "A dialog that has to be answered.",
    usage: `import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

export function DeleteWorkspace({ onDelete }: { onDelete: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete workspace</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Acme?</AlertDialogTitle>
          <AlertDialogDescription>This removes 12 projects. It cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={onDelete}>
            Delete workspace
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}`,
    notes: [
      "Use it only to confirm something that cannot be undone. If there is an undo, do the thing and show a toast with Undo.",
      "Say what will be lost in the description, with the number.",
      "Label the action with the verb, Delete workspace, not OK.",
      "It is never taller than the screen. Put a long list of what goes in AlertDialogBody, which scrolls while the buttons stay.",
      'AlertDialogAction variant="destructive" is the one solid red button in the kit.',
    ],
    props: [["variant", '"default" | "destructive" | "danger"', '"default"', "On AlertDialogAction. destructive is solid red, and danger is another name for it."]],
    primitive: radix("Alert Dialog", "alert-dialog"),
  },
  {
    name: "hover-card",
    title: "Hover card",
    category: "overlays",
    description: "A preview that opens when the pointer rests on a link: a person, a repository, a page.",
    summary: "A preview that opens over a link.",
    usage: `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export function Author() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <a href="/people/mia">Mia Andersson</a>
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="font-medium">Mia Andersson</p>
        <p className="text-[13px] text-ink-2">Design lead. Joined March 2024.</p>
      </HoverCardContent>
    </HoverCard>
  )
}`,
    notes: [
      "The card is extra. It opens on hover and on keyboard focus, but touch and screen reader users never get it, so everything in it must also be on the page the link goes to.",
      "The trigger should be a link. For a button that opens a panel, use Popover.",
      "For one short line of text, use Tooltip.",
    ],
    primitive: radix("Hover Card", "hover-card"),
  },
  {
    name: "drawer",
    title: "Drawer",
    category: "overlays",
    description: "A panel that slides up from the bottom of the screen and can be dragged down to close.",
    summary: "A panel that slides up and can be dragged down.",
    usage: `import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

export function Filters() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Filters</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Narrow the list of issues.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>{/* controls */}</DrawerBody>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button size="lg">Show results</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}`,
    notes: [
      "Use it on phones, where the bottom of the screen is under the thumb.",
      "On a wide screen, Sheet or Dialog usually fits better. A common setup is Drawer below 640px and Dialog above.",
      "Put long content in DrawerBody. It scrolls, and the header and footer stay put.",
    ],
    primitive: { label: "Vaul", href: "https://vaul.emilkowal.ski" },
  },
  {
    name: "context-menu",
    title: "Context menu",
    category: "overlays",
    description: "The dropdown menu, opened by a right click or a long press on whatever the trigger wraps.",
    summary: "A menu on right click or long press.",
    usage: `import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"

export function FileRow({ children }: { children: React.ReactNode }) {
  return (
    <ContextMenu>
      <ContextMenuTrigger>{children}</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          Rename <ContextMenuShortcut>F2</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>Duplicate</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`,
    notes: [
      "A right click is a shortcut, and many people never find it. Offer the same actions in a visible menu on the row.",
      "Use the same items and order as the row's DropdownMenu.",
    ],
    props: [
      ["variant", '"default" | "destructive" | "danger"', '"default"', "On ContextMenuItem. destructive is red, and danger is another name for it."],
      ["inset", "boolean", "false", "On every kind of item, the label and the sub trigger. Lines the text up with items that have an icon."],
    ],
    primitive: radix("Context Menu", "context-menu"),
  },

  /* navigation */
  {
    name: "tabs",
    title: "Tabs",
    category: "navigation",
    description: "Tabs in three looks: pill for views, segmented for small settings, line for page sections.",
    summary: "Tabs in three looks: pill, segmented and line.",
    usage: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function IssueViews() {
  return (
    <Tabs defaultValue="all">
      <TabsList>
        <TabsTrigger value="all">All issues</TabsTrigger>
        <TabsTrigger value="active">Active</TabsTrigger>
        <TabsTrigger value="backlog">Backlog</TabsTrigger>
      </TabsList>
      <TabsContent value="all">{/* list */}</TabsContent>
      <TabsContent value="active">{/* list */}</TabsContent>
      <TabsContent value="backlog">{/* list */}</TabsContent>
    </Tabs>
  )
}`,
    notes: [
      "pill switches views above a list.",
      "segmented picks small settings and ranges, such as 7 days or 30 days.",
      "line splits a page into sections.",
    ],
    props: [
      ["variant", '"pill" | "segmented" | "line"', '"pill"', "On TabsList."],
      ["orientation", '"horizontal" | "vertical"', '"horizontal"', "On Tabs. vertical puts the list beside the panel."],
    ],
    primitive: radix("Tabs", "tabs"),
  },
  {
    name: "breadcrumb",
    title: "Breadcrumb",
    category: "navigation",
    description: "The path to the current page, with chevrons between the links.",
    usage: `import Link from "next/link"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

export function Path() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/projects">Projects</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Website redesign</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}`,
    notes: ["Use it on pages two or more levels deep.", "The last item is the current page and is not a link."],
  },
  {
    name: "sidebar",
    title: "Sidebar",
    category: "navigation",
    description: "The app sidebar: groups, a raised pill for the active item, counts and a 64px icon rail.",
    summary: "The sidebar of an app, with an icon rail.",
    usage: `import { InboxIcon } from "@/components/icons/inbox"
import { SettingsIcon } from "@/components/icons/settings"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function AppSidebar({ collapsed }: { collapsed: boolean }) {
  return (
    <Sidebar collapsed={collapsed}>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>
                <InboxIcon />
                <span>Inbox</span>
              </SidebarMenuButton>
              <SidebarMenuBadge>12</SidebarMenuBadge>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <SettingsIcon />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}`,
    notes: [
      "SidebarMenuSub nests a list under an item, indented to its label. Wrap the pair in a Collapsible to let it open and close.",
      "Wrap each label in a span so it can hide on the icon rail.",
      "Use asChild on SidebarMenuButton to render a Link.",
      "The sidebar on this page is this component.",
    ],
    props: [
      ["collapsed", "boolean", "false", "On Sidebar. Shrinks it to the 64px icon rail."],
      ["isActive", "boolean", "false", "On SidebarMenuButton. The raised pill."],
      ["asChild", "boolean", "false", "On SidebarMenuButton."],
    ],
  },

  {
    name: "pagination",
    title: "Pagination",
    category: "navigation",
    description: "Page links for a list that is split across pages, with previous, next and a gap for the pages in between.",
    summary: "Links for a list split across pages.",
    usage: `import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

export function Pages() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="?page=1" />
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="?page=1">1</PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationLink href="?page=2" isActive>
            2
          </PaginationLink>
        </PaginationItem>
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext href="?page=3" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`,
    notes: [
      "The links are real anchors, so a page can be opened in a new tab and shared.",
      "With a router, pass asChild and put its Link inside. It works on Previous and Next too, and they keep their arrow.",
      "On the first and the last page, pass disabled to Previous or Next. The link loses its address, so neither a click nor Enter follows it.",
      "For a feed people read from the top, a Load more button is simpler.",
    ],
    props: [
      ["isActive", "boolean", "false", "On PaginationLink. Marks the current page."],
      ["asChild", "boolean", "false", "On PaginationLink, Previous and Next. Render the child instead, a router Link."],
      ["disabled", "boolean", "false", "On PaginationLink, Previous and Next. There is no page to go to."],
    ],
  },
  {
    name: "navigation-menu",
    title: "Navigation menu",
    category: "navigation",
    description: "Site navigation with panels of links that open under the bar. One panel resizes as you move between items.",
    summary: "Site navigation with panels that open under the bar.",
    usage: `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

export function SiteNav() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Product</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[280px] gap-0.5">
              <li>
                <NavigationMenuLink href="/issues">
                  <span className="font-medium">Issues</span>
                  <span className="text-[13px] text-ink-2">Track bugs and requests.</span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}`,
    notes: [
      "Use it for a marketing site with more pages than fit in the bar.",
      "Inside an app, use Sidebar or Tabs. A menu of actions is a DropdownMenu.",
      "For a plain link in the bar, give NavigationMenuLink the exported navigationMenuTriggerClasses.",
    ],
    primitive: radix("Navigation Menu", "navigation-menu"),
  },
  {
    name: "menubar",
    title: "Menubar",
    category: "navigation",
    description: "A row of menus, as at the top of a desktop app: File, Edit, View.",
    summary: "A row of menus, like a desktop app.",
    usage: `import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"

export function EditorMenu() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Export</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`,
    notes: [
      "Use it in a tool with many commands, like an editor. Once one menu is open, moving along the bar opens the next.",
      "Most web apps do not need one. A few buttons and one DropdownMenu are easier to learn.",
    ],
    props: [
      ["variant", '"default" | "danger" | "destructive"', '"default"', "On MenubarItem. danger is red, for an action that deletes. destructive is the same thing."],
      ["inset", "boolean", "false", "On MenubarItem. Lines the text up with items that have an icon."],
    ],
    primitive: radix("Menubar", "menubar"),
  },
  {
    name: "stepper",
    title: "Stepper",
    category: "navigation",
    description: "Where someone is in a fixed sequence. Finished steps show a check, and later steps are grey.",
    summary: "Where someone is in a fixed sequence.",
    usage: `import { Stepper, StepperItem } from "@/components/ui/stepper"

export function Setup({ step }: { step: number }) {
  return (
    <Stepper value={step} aria-label="Setup">
      <StepperItem title="Workspace" description="Name and URL" />
      <StepperItem title="Team" description="Invite people" />
      <StepperItem title="Billing" description="Pick a plan" />
    </Stepper>
  )
}`,
    notes: [
      "Use it for a flow with three to five steps in a fixed order: setup, checkout.",
      "It shows progress and does not change the step. Your Back and Continue buttons set value.",
      "Set value to the number of steps to mark them all done.",
      "For views people can open in any order, use Tabs.",
    ],
    props: [
      ["value", "number", "", "The current step, counted from 0."],
      ["orientation", '"horizontal" | "vertical"', '"horizontal"', "vertical stacks the steps with the line beside them."],
      ["doneLabel", "string", '"done"', "What a screen reader hears after the title of a finished step."],
      ["title", "ReactNode", "", "On StepperItem. The name of the step."],
      ["description", "ReactNode", "", "On StepperItem. A line under the name."],
    ],
  },

  /* data and layout */
  {
    name: "badge",
    title: "Badge",
    category: "display",
    description: "Grey with a colour dot for labels, tinted for status.",
    usage: `import { Badge } from "@/components/ui/badge"

export function Labels() {
  return (
    <div className="flex gap-2">
      <Badge dot="#4c8bf5">Backend</Badge>
      <Badge variant="ok">Paid</Badge>
      <Badge variant="warn">Pending</Badge>
    </div>
  )
}`,
    notes: [
      "Labels are grey with a dot. The dot is the only decorative colour in the kit.",
      "Status uses the tinted variants: ok for done, warn for what needs attention, danger for failed.",
    ],
    props: [
      ["variant", '"default" | "solid" | "outline" | "brand" | "ok" | "warn" | "danger" | "destructive"', '"default"', "The look. destructive is another name for danger."],
      ["dot", "string", "", 'Colour of a leading dot. "current" uses the text colour.'],
      ["asChild", "boolean", "false", "Render the child instead, a link for example."],
    ],
  },
  {
    name: "avatar",
    title: "Avatar",
    category: "display",
    description: "A photo or initials in four sizes, with a status dot and groups.",
    summary: "A photo or initials, with a status dot.",
    usage: `import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Owner() {
  return (
    <Avatar>
      <AvatarImage src="/people/jr.svg" alt="Jo Rivera" />
      <AvatarFallback>JR</AvatarFallback>
      <AvatarBadge className="bg-ok" />
    </Avatar>
  )
}`,
    notes: ["Always give it an AvatarFallback with initials.", "AvatarGroup overlaps avatars. End it with AvatarGroupCount for the rest.", "The ring in a group and around the dot is the colour behind it. Card and the overlays set it. On another surface, add [--avatar-ring:var(--fill)] with its colour."],
    props: [["size", '"xs" | "sm" | "default" | "lg"', '"default"', "20, 24, 32 or 40px."]],
    primitive: radix("Avatar", "avatar"),
  },
  {
    name: "card",
    title: "Card",
    category: "display",
    description: "A surface card with a header, an action slot, content and right-aligned footer actions.",
    summary: "A surface with a header, content and actions.",
    usage: `import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function Plan() {
  return (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Team plan</CardTitle>
        <CardDescription>Adds SSO and an audit log.</CardDescription>
        <CardAction>
          <Button variant="ghost" size="sm">Compare</Button>
        </CardAction>
      </CardHeader>
      <CardContent>{/* content */}</CardContent>
      <CardFooter>
        <Button>Upgrade</Button>
      </CardFooter>
    </Card>
  )
}`,
    notes: [
      "Cards are surface with a 1px line border. They are never filled grey.",
      "Actions sit bottom right. There is no grey footer band.",
    ],
    props: [["level", "1 | 2 | 3 | 4 | 5 | 6", "3", "On CardTitle. The heading level, one below the heading above the card. The look stays the same."]],
  },
  {
    name: "alert",
    title: "Alert",
    category: "display",
    description: "A note inside the page. The card stays surface and the icon takes the state colour.",
    summary: "A note inside the page.",
    usage: `import { TriangleAlertIcon } from "@/components/icons/triangle-alert"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export function TrialEnding() {
  return (
    <Alert variant="warn">
      <TriangleAlertIcon />
      <AlertTitle>Your trial ends in 3 days</AlertTitle>
      <AlertDescription>Add a card to keep your projects.</AlertDescription>
    </Alert>
  )
}`,
    notes: ["Use it for something the person should know before they go on.", "For something that already happened, use Toast."],
    props: [
      ["variant", '"default" | "ok" | "warn" | "danger" | "destructive"', '"default"', "Colours the icon only. destructive is another name for danger."],
      ["role", "string", '"status" or "alert"', "warn and danger interrupt a screen reader. The others wait their turn. Pass note for a box that is there from the start."],
    ],
  },
  {
    name: "accordion",
    title: "Accordion",
    category: "display",
    description: "Stacked sections that open one at a time or all at once. The plus turns into a cross.",
    summary: "Stacked sections that open and close.",
    usage: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function Faq() {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="free">
        <AccordionTrigger>Is it free?</AccordionTrigger>
        <AccordionContent>Yes. Every component installs at no cost.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="edit">
        <AccordionTrigger>Can I edit the code?</AccordionTrigger>
        <AccordionContent>Yes. The source lands in your repo.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`,
    notes: ["Use it for FAQs and long settings that people open one at a time.", "For a single section, use Collapsible."],
    props: [["level", "1 | 2 | 3 | 4 | 5 | 6", "3", "On AccordionTrigger. The level of the heading around the button, one below the heading above the accordion."]],
    primitive: radix("Accordion", "accordion"),
  },
  {
    name: "collapsible",
    title: "Collapsible",
    category: "display",
    description: "One section that opens and closes with a height animation.",
    usage: `import { ChevronsUpDownIcon } from "@/components/icons/chevrons-up-down"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

export function Advanced() {
  return (
    <Collapsible>
      <CollapsibleTrigger asChild>
        <Button variant="ghost" size="sm">
          Advanced
          <ChevronsUpDownIcon />
        </Button>
      </CollapsibleTrigger>
      <CollapsibleContent>{/* more settings */}</CollapsibleContent>
    </Collapsible>
  )
}`,
    notes: ["Use it to hide the settings most people never change.", "It has no look of its own, so style the trigger and the content."],
    primitive: radix("Collapsible", "collapsible"),
  },
  {
    name: "code-block",
    title: "Code block",
    category: "display",
    description: "A file or terminal snippet in a card, with its name and a copy button.",
    summary: "A file or a command, with a copy button.",
    usage: `import { CodeBlock } from "@/components/ui/code-block"

export function Install() {
  return <CodeBlock name="terminal" code="npx shadcn@latest add @plain/button" />
}

// With highlighting, in a server component. light-dark() follows the kit's light and dark.
// import { codeToHtml } from "shiki"
//
// export async function Source({ code }: { code: string }) {
//   const html = await codeToHtml(code, {
//     lang: "tsx",
//     themes: { light: "github-light", dark: "github-dark" },
//     defaultColor: "light-dark()",
//   })
//   return <CodeBlock name="app/page.tsx" code={code} html={html} />
// }`,
    notes: ["Use it for anything a person will copy.", "Without html the code prints as plain mono text. Every code block on this site is this component."],
    props: [
      ["code", "string", "", "The raw code. Also what the copy button copies."],
      ["name", "string", "", "File name or label in the header."],
      ["html", "string", "", "Highlighted markup for the same code."],
      ["head", "ReactNode", "", "Extra controls in the header."],
      ["copyLabel, copiedLabel, failedLabel", "string", '"Copy" and the name, "Copied", "Not copied"', "What a screen reader hears on the copy button: before, after, and when the browser refuses."],
    ],
  },
  {
    name: "log-view",
    title: "Log view",
    category: "display",
    description: "A log that streams in: levels, times, folding groups, search marks and lines you can pick. It stays quick with ten thousand lines.",
    summary: "A log that streams in, and stays quick when long.",
    usage: `import { LogView, type LogLine } from "@/components/ui/log-view"

export function BuildLog({ lines, running }: { lines: LogLine[]; running: boolean }) {
  return (
    <LogView
      className="h-96"
      aria-label="Build log"
      lines={lines}
      waiting={running}
      defaultFollow
      searchable
      onSelectedChange={(picked) => history.replaceState(null, "", picked ? \`#\${picked.from},\${picked.to}\` : " ")}
    />
  )
}`,
    notes: [
      "A line is { id, text, time?, level?, source?, group?, number? }. level is debug, info, ok, warn or error. A time that is a string shows as it is; a number or a Date shows as UTC.",
      "Append to lines to stream. Keep the old line objects, so only the new ones are read.",
      "Give it a height: --log-height (360px by default) or a height class. Only the lines in view are drawn.",
      "ANSI colour codes in text are read, all other escape codes are dropped, and nothing is set as HTML. A colour does not carry over to the next line.",
      "The browser's own find only sees the drawn lines. Use query or searchable.",
      "Size variables: --log-height, --log-fs, --log-row, --log-pad, --log-gap, --log-font, --log-number-w, --log-time-w, --log-source-w, --log-radius.",
      "Box variables: --log-bg (keep it opaque), --log-ink, --log-muted, --log-line, --log-head-bg, --log-hover, --log-picked-fill, --log-picked-bar.",
      "Level and group variables: --log-debug-ink, --log-ok-ink, --log-warn-fill, --log-warn-ink, --log-error-fill, --log-error-ink, --log-cause-fill, --log-cause-bar, --log-group-fill, --log-group-ink.",
      "Search variables: --log-mark-fill, --log-mark-ink, --log-match-fill, --log-match-ink.",
      "ANSI variables: --log-ansi-black, red, green, yellow, blue, magenta, cyan and white, and the same with bright- before the colour. Red, green and yellow follow danger, ok and warn; the rest are greys.",
      "parseAnsi(text) is exported too. It gives { plain, segments }.",
    ],
    props: [
      ["lines", "LogLine[]", "", "The log, oldest first."],
      ["groups", "{ id, title, state?, duration?, defaultOpen? }[]", "", "Folding sections. A line joins one with group. state is waiting, running, ok, warn, error or skipped."],
      ["openGroups, defaultOpenGroups, onOpenGroupsChange", "string[], string[], (ids) => void", "each group's defaultOpen, or open", "Which groups are open."],
      ["follow, defaultFollow, onFollowChange", "boolean, boolean, (follow) => void", "off", "Stays at the end as lines arrive. Scrolling up stops it and offers Jump to latest."],
      ["wrap", "boolean", "false", "Long lines wrap. Without it they scroll sideways."],
      ["numbers", "boolean", "true", "Line numbers."],
      ["times", "boolean", "true", "The time column, when any line has a time."],
      ["sources", "boolean", "true", "The source column, when any line has a source."],
      ["formatTime", "(time: number | Date) => string", "UTC 09:41:07.204", "How a number or Date shows."],
      ["query, defaultQuery, onQueryChange", "string, string, (query) => void", '""', "Marks every match, ignoring case."],
      ["searchable", "boolean", "false", "A find box with a count and next and previous."],
      ["match, defaultMatch, onMatchChange", "number, number, (index) => void", "0", "The current match, counted from 0. It wraps around. Typing in the find box goes back to 0."],
      ["onMatchesChange", "(count: number) => void", "", "How many matches there are, for your own find box."],
      ["selectable", "boolean", "true", "Lines can be picked."],
      ["selected, defaultSelected, onSelectedChange", "{ from, to } | null, same, (selected, lines) => void", "null", "The picked line or range, as line ids."],
      ["copyText", "(lines) => string", "time, source and text", "What a copy puts on the clipboard."],
      ["cause", "string", "", "The id of the line that caused a failure. It is marked strongest."],
      ["revealLine", "string", "", "Scrolls to this line and opens its group each time the id changes."],
      ["renderStart", "(line) => ReactNode", "", "Before the text of a line, such as a badge."],
      ["renderEnd", "(line) => ReactNode", "", "At the end of a line. It stays in view when the log scrolls sideways."],
      ["renderText", "(line, text) => ReactNode", "", "Wraps or replaces the drawn text. text keeps the colours and marks."],
      ["renderGroup", "(group, { open, count }) => ReactNode", "", "Draws a group's header after the chevron."],
      ["header, footer", "ReactNode", "", "A bar above and below the lines."],
      ["selectionActions", "(lines, selected) => ReactNode", "", "More buttons in the bar over a pick, such as Copy link."],
      ["empty", "ReactNode", '"No lines yet."', "Shown with no lines."],
      ["waiting", "boolean", "false", "More is coming: a spinner in place of the empty text, or under the last line."],
      ["labels", "Partial<LogViewLabels>", "English", "The words it says itself."],
    ],
  },
  {
    name: "diff-view",
    title: "Diff view",
    category: "display",
    description: "The changes in one file, unified or in two columns, with folded context, coloured code and room for comments between the lines.",
    summary: "The changes in one file, unified or side by side.",
    usage: `"use client"

import * as React from "react"

import { DiffView, type DiffRange } from "@/components/ui/diff-view"

export function Change({ before, after }: { before: string; after: string }) {
  const [picked, setPicked] = React.useState<DiffRange | null>(null)

  return (
    <DiffView
      name="src/limits.ts"
      oldText={before}
      newText={after}
      wrap
      selection={picked}
      onSelectionChange={setPicked}
      onComment={(range) => console.log(range.side, range.start, range.end, range.lines)}
    />
  )
}`,
    notes: [
      "Give it patch (a unified diff of one file), or oldText and newText, or a file from parsePatch or diffTexts. A patch opens its folded lines only when oldText or newText comes with it.",
      "Also exported: parsePatch, splitPatch for a patch of many files, diffTexts, and diffStats, which counts added and removed lines for a file list. The file is a client module, so call them from client code.",
      "An annotation sits under its side and line, line 0 above the first line. It is drawn only while its line is, so one inside folded lines shows once they are opened.",
      "Only the rows near the window are in the page, in chunks of 40. The browser's find and a mouse selection across a long stretch see only those. Use query and match to search, and the keyboard to copy a long range.",
      "Split always wraps and draws unified when the diff is narrower than splitFrom. Colours are worked out by lib/code-tokens, which colours code and does not parse it.",
      "Variables, all with a token as fallback: --diff-bg, --diff-line, --diff-radius, --diff-font, --diff-font-size, --diff-line-height, --diff-tab-size, --diff-gutter-width, --diff-gutter-bg, --diff-gutter-ink, --diff-add-bg, --diff-add-gutter-bg, --diff-add-word-bg, --diff-add-ink, --diff-del-bg, --diff-del-gutter-bg, --diff-del-word-bg, --diff-del-ink, --diff-empty-bg, --diff-hunk-bg, --diff-hunk-ink, --diff-selected-bg, --diff-selected-gutter-bg, --diff-match-bg, --diff-comment-bg, --diff-comment-ink, --diff-note-bg, --diff-note-width, --diff-header-bg, --diff-header-height, --diff-header-top, --diff-header-font-size, --code-plain, --code-keyword, --code-string, --code-number, --code-comment, --code-name and --code-punctuation.",
    ],
    props: [
      ["patch", "string", "", "A unified diff of one file."],
      ["oldText", "string", "", "The old file, to compare with newText or to open a patch's folded lines."],
      ["newText", "string", "", "The new file."],
      ["file", "DiffFile", "", "A file already read by parsePatch or diffTexts."],
      ["name", "string", "", "The path in the header. A patch brings its own."],
      ["oldName", "string", "", "The old path of a renamed file."],
      ["language", "CodeLanguage", "", "For the code colours. It follows the file name when left out."],
      ["view", "\"unified\" | \"split\"", "\"unified\"", "One column or two."],
      ["splitFrom", "number", "560", "Narrower than this many pixels, split is drawn unified. 0 keeps split."],
      ["wrap", "boolean", "false", "Wraps long lines in unified. Split always wraps."],
      ["lineNumbers", "boolean", "true", "The number columns."],
      ["context", "number", "3", "Unchanged lines kept around a change when two texts are compared."],
      ["expandStep", "number", "20", "Lines opened by one press on an arrow of a folded gap."],
      ["annotations", "DiffAnnotation[]", "", "id, side, line and content, drawn under the line."],
      ["onComment", "(range: DiffCommentRange) => void", "", "Called with side, start, end and lines once a number or the plus button is pressed or dragged, or on Enter. Left out, there is no comment button."],
      ["selection", "DiffRange | null", "", "The picked lines, when you control them."],
      ["defaultSelection", "DiffRange | null", "null", "The picked lines at first."],
      ["onSelectionChange", "(range: DiffRange | null) => void", "", "Called when the picked lines change."],
      ["scrollTo", "{ side, line } | null", "", "Brings a line into view each time the object changes."],
      ["query", "string", "\"\"", "Marks every place this text shows."],
      ["match", "number", "", "The matching line to show, from 0."],
      ["onMatchesChange", "(lines: number) => void", "", "Called with how many drawn or closed lines match. Folded lines are not searched."],
      ["renderLineStart", "(line: DiffLine, side: DiffSide) => ReactNode", "", "Drawn before the code of a line."],
      ["renderLineEnd", "(line: DiffLine, side: DiffSide) => ReactNode", "", "Drawn after the code of a line."],
      ["header", "ReactNode | false", "", "Your own header, or false for none."],
      ["headerStart", "ReactNode", "", "Drawn before the path."],
      ["headerActions", "ReactNode", "", "Drawn at the end of the header, such as a viewed box."],
      ["stickyHeader", "boolean", "true", "The header stays at --diff-header-top while the page scrolls."],
      ["collapsed", "boolean", "", "Whether the file is folded, when you control it."],
      ["defaultCollapsed", "boolean", "false", "Folded at first."],
      ["onCollapsedChange", "(collapsed: boolean) => void", "", "Called when the file is folded or unfolded."],
      ["maxHeight", "number | string", "", "Gives the diff its own scroller. Without it the page scrolls."],
      ["maxLines", "number", "3000", "A diff with more lines waits for a press on Show diff."],
      ["binary", "boolean", "", "Shows the binary file note."],
      ["labels", "Partial<DiffLabels>", "DIFF_LABELS", "Every built in word."],
      ["className", "string", "", "Goes to the outer element."],
    ],
  },
  {
    name: "code-editor",
    title: "Code editor",
    category: "display",
    description: "A small editor for a query, a body or a config: coloured code, line numbers, suggestions and marks under what is wrong.",
    summary: "A small editor for a query, a body or a config.",
    usage: `"use client"

import { useState } from "react"

import { CodeEditor } from "@/components/ui/code-editor"

export function Query() {
  const [query, setQuery] = useState("select * from orders limit 20;")

  return (
    <CodeEditor
      language="sql"
      label="Query"
      value={query}
      onValueChange={setQuery}
      onRun={async ({ value, selection }) => {
        const response = await fetch("/api/query", { method: "POST", body: selection || value })
        if (!response.ok) return { error: "The query did not run." }
      }}
    />
  )
}`,
    notes: [
      "A real textarea lies over the coloured text, so undo, selection, IME and the screen reader are the browser's own. Spellcheck is off.",
      "Give it a height to make it fill a box. Without one it grows with its text, up to --code-editor-max-height.",
      "Languages: sql, json, js (also ts and tsx), bash, html, css, yaml, python and text. The colouring comes from the small tokenizer in lib/code-tokens.ts, which does not parse, so problems come from you as marks.",
      "Past 300 lines only the lines in view are drawn. With wrap every line is drawn, so keep wrapped text short.",
      "It does not fold, find and replace, or edit with several carets. The browser's find does not scroll to text inside it.",
      "Colour variables: --code-editor-bg, --code-editor-border, --code-plain, --code-keyword, --code-string, --code-number, --code-comment, --code-name, --code-punctuation, --code-caret, --code-selection, --code-current-line, --code-line-number, --code-line-number-current, --code-bracket, --code-variable, --code-variable-fill, --code-mark-danger, --code-mark-warn, --code-mark-info.",
      "Size variables: --code-editor-font, --code-editor-font-size, --code-editor-line-height, --code-editor-padding-x, --code-editor-padding-y, --code-editor-gutter, --code-editor-max-height, --code-editor-radius. On phones the text is never under 16px.",
      "Change type and spacing through the variables only. A class that restyles one of the two layers puts them out of line.",
      "The suggestion menu is drawn at the end of the page, outside the editor, so dress it with menuClassName.",
    ],
    props: [
      ["value, defaultValue", "string", '""', "The text, controlled or not."],
      ["onValueChange", "(value: string) => void", "", "Called with each change."],
      ["language", "CodeLanguage", '"text"', "Which colouring, indent and comment rules to use."],
      ["label", "string", '"Code"', "The name a screen reader hears, when nothing else names the field."],
      ["lineNumbers", "boolean", "true", "Numbers at the side. Pressing one picks its line."],
      ["startLine", "number", "1", "The number of the first line."],
      ["wrap", "boolean", "false", "Wraps long lines instead of scrolling sideways."],
      ["singleLine", "boolean", "false", "One line, for an address. Enter runs or submits the form, Tab moves on, and line breaks are dropped."],
      ["readOnly, disabled", "boolean", "false", "As on a textarea. Neither one takes the Tab key."],
      ["placeholder", "string", "", "Shown while the text is empty."],
      ["minLines", "number", "3", "The least height, in lines."],
      ["tabSize", "number", "2", "Spaces for one level of indent."],
      ["autoClose", "boolean", "true, false for text", "Closes brackets and quotes."],
      ["marks", "{ from, to, message, tone? }[]", "", "Problems, counted in characters from the start. A wavy line, a coloured line number and the message under the text. tone is danger, warn or info."],
      ["showMessages", "boolean", "true", "Lists the messages of the marks."],
      ["highlight", "(line, lineNumber) => { from, to, tone?, className? }[]", "", "Lights parts of a line. highlightVariables(isKnown) does {{name}}."],
      ["lineClassName", "(lineNumber) => string | undefined", "", "A class for one line, such as a tint for the statement that ran. Never one that changes its size."],
      ["suggestions", "(context) => CodeSuggestion[] | Promise<CodeSuggestion[]>", "", "Rows for the menu at the caret. context has value, position, word, before and explicit. You filter."],
      ["onRun", "({ value, selection, start, end }) => SaveAnswer | Promise<SaveAnswer>", "", "Control or Command with Enter. Answer { error } to show why it failed."],
      ["onSelectionChange", "({ start, end, line, column }) => void", "", "For a status line."],
      ["header, footer", "ReactNode", "", "Rows above and below the text."],
      ["menuClassName", "string", "", "A class on the suggestion menu."],
      ["escapeHint, suggestionsLabel, messagesLabel, runFailedLabel", "string", "English", "The built in words."],
      ["lineLabel", "(line, column) => string", '"Line 3, column 5"', "Where a problem is."],
      ["ref and textarea props", "", "", "name, id, onKeyDown, aria-describedby and the rest go to the textarea. ref is the textarea. className and style go to the outer box."],
    ],
  },
  {
    name: "json-tree",
    title: "JSON tree",
    category: "display",
    description: "A JSON value as a tree that folds, searches, copies a value or its path, and tells you which one was picked.",
    summary: "A JSON value as a tree you can search and copy.",
    usage: `"use client"

import { JsonTree } from "@/components/ui/json-tree"

export function Body() {
  const event = { id: "evt_demo_1", type: "order.paid", data: { amount: 4800, currency: "usd" } }

  return <JsonTree value={event} defaultOpen={2} search onSelectedChange={(path) => console.log(path)} />
}`,
    notes: [
      "Give it the value, not the text. Parse first, and show your own error when the text is not JSON.",
      "Only the rows in view are drawn. The tree scrolls inside itself, 26rem tall at most. Set --json-height to give it a set height, or --json-max-height: none to let it grow, which draws every row.",
      "Paths read $.items[0].name, and $[\"content-type\"] for a key that is not a plain name. jsonPaths(value, depth) lists the paths to open, and jsonText(value) is what Copy value writes.",
      "compare marks what differs from an older value. Objects are matched by key and arrays by position, so an item added in the middle of a list reads as changes after it.",
      "Size: --json-row, --json-font-size, --json-font, --json-indent, --json-padding, --json-height, --json-max-height.",
      "Text: --json-ink, --json-key, --json-string, --json-number, --json-boolean, --json-null, --json-punctuation, --json-summary, --json-link. Key, string, number, boolean, null and punctuation fall back to --code-* first.",
      "Fills: --json-hover, --json-selected-fill, --json-match-fill, --json-match-current-fill, --json-added-fill, --json-removed-fill, --json-changed-fill, --json-guide, --json-actions.",
      "Compare marks: --json-added, --json-removed, --json-changed.",
      "Parts: data-slot json-tree, -bar, -search, -count, -view, -row, -toggle, -key, -value, -summary, -date, -more, -end, -actions and -empty. A row also has data-type, data-change and data-current.",
    ],
    props: [
      ["value", "unknown", "", "Any value. Date, Map, Set, bigint, undefined and a value that holds itself show too."],
      ["compare", "unknown", "", "The older value. Added, removed and changed rows are marked and the way to them is open."],
      ["changesOnly", "boolean", "false", "With compare, leave out what is the same."],
      ["defaultOpen", "number | boolean", "1", "How many levels start open. true opens all."],
      ["expanded, onExpandedChange", "string[], (paths) => void", "", "The open paths, when you control them. onExpandedChange is also called when you don't."],
      ["hideRoot", "boolean", "false", "The keys of the value with no row around them."],
      ["selected, defaultSelected", "string | null, string", "", "The picked path. A path set from outside is opened and scrolled to."],
      ["onSelectedChange", "(path, node) => void", "", "Another row was picked."],
      ["onActivate", "(node) => void", "", "A click or Enter on a row, every time."],
      ["search", "boolean", "false", "The search field, with a count, next and previous."],
      ["query, defaultQuery, onQueryChange", "string, string, (query) => void", '""', "What is searched for. Matches are opened and marked."],
      ["maxString", "number", "90", "Longer strings, and ones with line breaks, are cut short with a button for the rest."],
      ["copy", "boolean", "true", "Buttons and keys that copy a value or its path."],
      ["formatPath", "(node) => string", "node.path", "What Copy path writes."],
      ["actions", "JsonAction[]", "", "Your buttons on a row: { id, label, icon?, show?(node), onSelect(node) }."],
      ["renderValue", "(node, value) => ReactNode", "", "Draw a value your way. value is what the tree would draw."],
      ["renderEnd", "(node) => ReactNode", "", "Something at the end of a row."],
      ["bar", "ReactNode", "", "Your controls in the bar, beside Open all and Close all."],
      ["empty", "ReactNode", '"Nothing to show."', "When there is no row. With changesOnly and no difference it says No differences."],
      ["label", "string", '"JSON"', "What the tree is called."],
      ["labels", "Partial<JsonTreeLabels>", "English", "Every word the tree says."],
      ["className and div props", "", "", "Go to the outer element. onClick, onKeyDown and onFocus run first, and preventDefault stops the tree's own."],
    ],
  },
  {
    name: "data-grid",
    title: "Data grid",
    category: "display",
    description: "A spreadsheet of typed cells you edit in place, with ranges, copy and paste, pending changes and thousands of rows.",
    summary: "A spreadsheet of typed cells you edit in place.",
    usage: `"use client"

import { useState } from "react"

import { DataGrid, type GridChanges, type GridColumn } from "@/components/ui/data-grid"

type User = { id: string; name: string; age: number | null; admin: boolean }

const columns: GridColumn<User>[] = [
  { id: "name", type: "text", width: 200 },
  { id: "age", type: "number", typeLabel: "int4", nullable: true },
  { id: "admin", type: "boolean", typeLabel: "bool" },
]

export function Users({ rows }: { rows: User[] }) {
  const [changes, setChanges] = useState<GridChanges>({})

  return <DataGrid aria-label="Users" columns={columns} rows={rows} rowId={(r) => r.id} changes={changes} onChangesChange={setChanges} selectable />
}`,
    notes: [
      "A column's own editor gets value, typed, commit and cancel. Give something inside it autoFocus, so the keyboard reaches it.",
      "It never sorts, filters or saves. Pass the rows as they should be shown. onSortChange tells you which header was pressed.",
      "Without onSave, edits wait in changes, a map of row id to column id to value. Save them yourself, then set changes to {}. With onSave each edit is sent at once, and one that fails goes back with its message.",
      "Only the rows in view are drawn, so every row has the same height. Columns are all drawn. Keep the columns array the same between renders, at the top of a file or in useMemo, so rows do not draw again.",
      "The box is at most 32rem tall and scrolls. To fill a parent, set className=\"h-full [--grid-max-height:none]\". Without a height limit every row is drawn.",
      "The browser's own find only sees rows in view. Use query to mark matches and findInGrid with activeCell to step through them.",
      "countChanges(changes) counts the changed cells. findInGrid(rows, columns, rowId, query, changes) lists the cells that hold a text.",
      "A column is { id, header, name, type, typeLabel, icon, width, minWidth, options, editable, nullable, sortable, align, value, cell, editor, parse, action }. type is text, number, boolean, date, json, enum, uuid or array.",
      "Sizes: --grid-row (a row, --row), --grid-head (the header), --grid-max-height (32rem), --grid-font (--fs-ui), --grid-font-family, --grid-head-font (12px), --grid-pad (10px), --grid-gutter (44px, 68px with a row button), --grid-radius (0).",
      "Colours: --grid-bg, --grid-head-bg, --grid-ink, --grid-head-ink, --grid-type-ink, --grid-line, --grid-row-hover, --grid-row-selected, --grid-row-active, --grid-range-fill, --grid-active, --grid-null-ink, --grid-number-ink, --grid-boolean-ink.",
      "State colours: --grid-pending-fill, --grid-pending-mark, --grid-added-fill, --grid-deleted-fill, --grid-deleted-ink, --grid-error, --grid-match-fill. Each falls back to a Plain token.",
    ],
    props: [
      ["columns", "GridColumn<R>[]", "", "The columns, in order."],
      ["rows", "R[]", "", "The rows, as they should be shown."],
      ["rowId", "(row: R) => string", "", "A stable id for each row."],
      ["changes", "GridChanges", "", "Values not saved yet, by row id and column id, when you control them."],
      ["defaultChanges", "GridChanges", "{}", "The pending values it starts with."],
      ["onChangesChange", "(changes: GridChanges) => void", "", "Called on every edit, paste, clear and undo."],
      ["onSave", "(edits: GridEdit[]) => unknown", "", "Saves at once instead of keeping changes. May be async. Throw or answer { error } to put the cells back. Pass the saved rows afterwards, as a new object for each row that was saved."],
      ["added", "string[]", "[]", "Ids of rows that are new, shaded."],
      ["deleted", "string[]", "[]", "Ids of rows to be deleted, struck through and locked."],
      ["errors", "Record<string, Record<string, string>>", "", "A message by row and column. The cell is outlined."],
      ["readOnly", "boolean", "false", "Cells can be selected and copied but not changed."],
      ["activeCell", "GridCell | null", "", "The cell with the cursor, when you control it. The grid scrolls to it."],
      ["defaultActiveCell", "GridCell | null", "null", "The cell it starts on."],
      ["onActiveCellChange", "(cell: GridCell) => void", "", "Called when the cursor moves."],
      ["onSelectionChange", "(selection: GridSelection) => void", "", "The row ids and column ids of the range."],
      ["selectable", "boolean", "false", "Adds a tick column."],
      ["selected", "string[]", "", "The ticked row ids, when you control them."],
      ["defaultSelected", "string[]", "[]", "The rows that start ticked."],
      ["onSelectedChange", "(ids: string[]) => void", "", "Called with the ticked row ids."],
      ["onDeleteRows", "(ids: string[]) => void", "", "Delete on the tick column: the ticked rows, or that row."],
      ["onRowOpen", "(rowId: string) => void", "", "Adds a button that opens a row."],
      ["rowStart", "(row: R, rowId: string) => ReactNode", "", "More for the first, stuck column."],
      ["rowEnd", "(row: R, rowId: string) => ReactNode", "", "A last column, drawn per row."],
      ["headerEnd", "ReactNode", "", "The header of that last column, such as an Add column button."],
      ["endWidth", "number", "56", "Its width in pixels."],
      ["sort", "GridSort", "", "{ columnId, direction } or null, when you control it."],
      ["defaultSort", "GridSort", "null", "The sort mark it starts with."],
      ["onSortChange", "(sort: GridSort) => void", "", "Makes headers sortable. Cycles ascending, descending, off."],
      ["widths", "Record<string, number>", "", "Column widths in pixels, when you control them."],
      ["defaultWidths", "Record<string, number>", "", "The widths it starts with."],
      ["onWidthsChange", "(widths: Record<string, number>) => void", "", "Called after a resize."],
      ["order", "string[]", "", "Column ids in order, when you control it."],
      ["defaultOrder", "string[]", "", "The order it starts with."],
      ["onOrderChange", "(order: string[]) => void", "", "Called after a column moves."],
      ["resizable", "boolean", "true", "Drag a header edge to resize."],
      ["reorderable", "boolean", "true", "Drag a header to move its column."],
      ["pinned", "number", "1", "Columns that stay at the start while the rest scroll."],
      ["showTypes", "boolean", "true", "The type beside each name."],
      ["columnMenu", "(columnId: string) => ReactNode", "", "DropdownMenu items for a header."],
      ["cellMenu", "(info: GridMenuInfo) => ReactNode", "", "More ContextMenu items for a cell."],
      ["query", "string", "\"\"", "Marks the cells that hold this text."],
      ["loading", "boolean", "false", "Draws placeholder rows after the rows."],
      ["loadingRows", "number", "8", "How many."],
      ["empty", "ReactNode", "\"No rows.\"", "Shown with no rows."],
      ["footer", "ReactNode | (info: GridFooterInfo) => ReactNode", "", "Under the grid. The function gets rows, pending, ticked and selection."],
      ["labels", "Partial<GridLabels>", "", "The words it says, for another language."],
      ["aria-label", "string", "", "The name of the grid."],
    ],
  },
  {
    name: "skeleton",
    title: "Skeleton",
    category: "display",
    description: "A grey block that pulses while content loads. Stops under reduced motion.",
    usage: `import { Skeleton } from "@/components/ui/skeleton"

export function RowLoading() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton className="size-8 rounded-full" />
      <div className="grid gap-1.5">
        <Skeleton className="h-3.5 w-40" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  )
}`,
    notes: ["Match the size and shape of what will load, so the page doesn't jump.", "For an action in progress, disable the button instead."],
  },
  {
    name: "separator",
    title: "Separator",
    category: "display",
    description: "A hairline between groups, horizontal or vertical.",
    usage: `import { Separator } from "@/components/ui/separator"

export function Meta() {
  return (
    <div className="flex h-5 items-center gap-3 text-ink-2">
      <span>Updated today</span>
      <Separator orientation="vertical" />
      <span>48 issues</span>
    </div>
  )
}`,
    notes: ["Use line for card and section borders.", "Between data rows, use the softer border-line-soft instead."],
    primitive: radix("Separator", "separator"),
  },
  {
    name: "scroll-area",
    title: "Scroll area",
    category: "display",
    description: "A scrolling box with a thin thumb that looks the same in every browser.",
    summary: "A scrolling box that looks the same in every browser.",
    usage: `import { ScrollArea } from "@/components/ui/scroll-area"

export function Members({ names }: { names: string[] }) {
  return (
    <ScrollArea className="h-48 rounded-xl border border-line">
      <ul className="p-2">
        {names.map((name) => (
          <li key={name} className="flex h-8 items-center px-2">
            {name}
          </li>
        ))}
      </ul>
    </ScrollArea>
  )
}`,
    notes: [
      "Use it for lists inside cards, menus and panels.",
      "Give it a height, or a max height to let it grow with its content first.",
      "Let the page itself scroll natively.",
    ],
    props: [
      ["viewportRef", "Ref<HTMLDivElement>", "", "The element that scrolls, to read or set its position."],
      ["viewportClassName", "string", "", "Classes for the element that scrolls."],
      ["type", '"hover" | "scroll" | "auto" | "always"', '"hover"', "When the scrollbar shows."],
    ],
    primitive: radix("Scroll Area", "scroll-area"),
  },
  {
    name: "table",
    title: "Table",
    category: "display",
    description: "A plain data table. Hairlines between rows, a small grey header, and a row height that follows the density.",
    summary: "A plain table of data.",
    usage: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function Invoices({ rows }: { rows: { id: string; customer: string; amount: string }[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead className="text-end">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id}>
            <TableCell className="font-mono text-[12.5px] text-ink-2">{row.id}</TableCell>
            <TableCell>{row.customer}</TableCell>
            <TableCell className="text-end tabular-nums">{row.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}`,
    notes: [
      "Use it when rows come from the server already sorted and paged.",
      "For sorting, filtering and selection in the browser, use DataTable, which is built on this.",
      "Align numbers to the end and give them tabular-nums so the digits line up.",
      "A wide table scrolls sideways inside its own box, so the page never does.",
      "For a header that stays in view, give that box a height with containerProps and pass sticky to TableHeader.",
    ],
    props: [
      ["containerProps", 'ComponentProps<"div">', "", "On Table. Props for the box that scrolls: a max height, a tabIndex, a name."],
      ["containerRef", "Ref<HTMLDivElement>", "", "On Table. The box that scrolls."],
      ["sticky", "boolean", "false", "On TableHeader. Keeps the header in view while the box scrolls."],
    ],
  },
  {
    name: "data-table",
    title: "Data table",
    category: "display",
    description: "A table that sorts, filters, pages and selects on its own. Give it rows and columns.",
    summary: "A table that sorts, filters, pages and selects.",
    usage: `"use client"

import { DataTable, type DataTableColumn } from "@/components/ui/data-table"

type Invoice = { id: string; customer: string; amount: number }

const columns: DataTableColumn<Invoice>[] = [
  { id: "customer", header: "Customer", value: (r) => r.customer, sortable: true },
  {
    id: "amount",
    header: "Amount",
    value: (r) => r.amount,
    cell: (r) => "$" + r.amount.toLocaleString(),
    sortable: true,
    align: "right",
  },
]

export function Invoices({ rows, query }: { rows: Invoice[]; query: string }) {
  return <DataTable columns={columns} rows={rows} rowId={(r) => r.id} filter={query} selectable aria-label="Invoices" />
}`,
    notes: [
      "It keeps every row in memory, which is fine up to a few thousand. Past that, sort and page on the server and render a Table.",
      "value is what sorting and the filter read. cell is what the row shows, when that is more than the value. It gets the row, then every row in the order shown.",
      "A sortable header cycles through ascending, descending and off. Numbers inside text count as numbers, so INV-2 comes before INV-10.",
      "It has no table library under it. If you need column resizing or grouping, use TanStack Table with the Table parts.",
    ],
    props: [
      ["columns", "DataTableColumn<T>[]", "", "id, header, value, and optionally cell, sortable, align, className."],
      ["rows", "T[]", "", "The data."],
      ["rowId", "(row: T) => string", "", "A stable id for each row."],
      ["filter", "string", '""', "Keeps rows where any column's value contains this text."],
      ["pageSize", "number", "10", "Rows per page."],
      ["selectable", "boolean", "false", "Adds a checkbox column."],
      ["selected", "string[]", "", "The selected row ids, when you control them."],
      ["onSelectedChange", "(ids: string[]) => void", "", "Called with the selected row ids."],
      ["empty", "ReactNode", '"Nothing matches."', "Shown when no row is left."],
      ["aria-label", "string", "", "The name of the table. aria-labelledby and aria-describedby go to the table too."],
      ["rowLabel", "(row: T) => string", "", "What a row is called, for its checkbox: Select INV-2041. The first column's value unless you say otherwise."],
      ["labels", "Partial<DataTableLabels>", "", "The words it says itself, for another language: selectAll, selectRow, previousPage, nextPage, range, selected."],
    ],
  },
  {
    name: "spinner",
    title: "Spinner",
    category: "display",
    description: "A ring that turns while something loads. It takes the text colour and sits inside a button.",
    summary: "A ring that turns while something loads.",
    usage: `import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export function Save({ saving }: { saving: boolean }) {
  return (
    <Button disabled={saving}>
      {saving && <Spinner aria-hidden />}
      {saving ? "Saving" : "Save"}
    </Button>
  )
}`,
    notes: [
      "Use it for a short wait with no known length, inside the thing that is waiting.",
      "While a page or a list loads, show a Skeleton in the shape of what is coming.",
      "When you know how far along it is, use Progress.",
      "Beside text that already says it, pass aria-hidden, so it is not said twice.",
      "It is 16px. Change the size with a size class, like size-6.",
    ],
    props: [["label", "string", '"Loading"', "What screen readers announce."]],
  },
  {
    name: "progress",
    title: "Progress",
    category: "display",
    description: "How far a task has got, as a bar. Without a value, the bar slides from side to side.",
    summary: "How far a task has got, as a bar.",
    usage: `import { Progress } from "@/components/ui/progress"

export function Upload({ percent }: { percent: number }) {
  return <Progress value={percent} aria-label="Upload" />
}

// Length not known yet
// <Progress aria-label="Connecting" />`,
    notes: [
      "Use it for a task that will finish: an upload, an import, a setup flow.",
      "For a level that just is what it is, like storage used, use Meter.",
      "Show the number beside it when people will wait long enough to care.",
    ],
    props: [
      ["value", "number | null", "", "How far, from 0 to max. Leave it out while the length is unknown."],
      ["max", "number", "100", "The value that means done."],
    ],
    primitive: radix("Progress", "progress"),
  },
  {
    name: "meter",
    title: "Meter",
    category: "display",
    description: "A measurement inside a known range, with a label and the value: storage used, seats taken.",
    summary: "A measurement inside a known range.",
    usage: `import { Meter, MeterLabel, MeterTrack, MeterValue } from "@/components/ui/meter"

export function Storage({ used }: { used: number }) {
  return (
    <Meter value={used} max={10}>
      <MeterLabel>Storage</MeterLabel>
      <MeterValue>{() => used + " of 10 GB"}</MeterValue>
      <MeterTrack tone={used > 9 ? "danger" : used > 7.5 ? "warn" : "default"} />
    </Meter>
  )
}`,
    notes: [
      "A meter reads a level. Progress tracks a task that ends. Screen readers announce them differently, so pick the right one.",
      "The fill is ink. Use tone only to warn that a limit is close.",
      "MeterValue shows a percentage unless you give it a function.",
    ],
    props: [["tone", '"default" | "ok" | "warn" | "danger"', '"default"', "On MeterTrack. The colour of the fill."]],
    primitive: baseui("Meter", "meter"),
  },
  {
    name: "empty-state",
    title: "Empty state",
    category: "display",
    description: "What a list shows before it has anything in it: an icon, a title, one line and the first action.",
    summary: "What a list shows before anything is in it.",
    usage: `import { InboxIcon } from "@/components/icons/inbox"
import { Button } from "@/components/ui/button"
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from "@/components/ui/empty-state"

export function NoIssues() {
  return (
    <EmptyState>
      <EmptyStateIcon>
        <InboxIcon />
      </EmptyStateIcon>
      <EmptyStateTitle>No issues yet</EmptyStateTitle>
      <EmptyStateDescription>Issues you create or get assigned show up here.</EmptyStateDescription>
      <EmptyStateActions>
        <Button>New issue</Button>
      </EmptyStateActions>
    </EmptyState>
  )
}`,
    notes: [
      "Say what goes here and give the button that adds the first one.",
      "When a search or a filter finds nothing, say that instead, and offer to clear the filter.",
      "Keep it to one main action. A second one can be a ghost button.",
      "The title is an h3. Where that skips a level, pass asChild and put your own heading inside.",
    ],
    props: [["asChild", "boolean", "false", "On EmptyStateTitle. Render your own heading instead of the h3."]],
  },
  {
    name: "stat",
    title: "Stat",
    category: "display",
    description: "One number with its label and how it moved since last time.",
    usage: `import { Stat, StatDelta, StatHint, StatLabel, StatValue } from "@/components/ui/stat"

export function Churn() {
  return (
    <Stat>
      <StatLabel>Churn</StatLabel>
      <StatValue>2.1%</StatValue>
      <StatHint>
        <StatDelta trend="down" good="down">
          <span className="sr-only">Down </span>0.4 pts
        </StatDelta>
        vs last month
      </StatHint>
    </Stat>
  )
}`,
    notes: [
      "Use it at the top of a dashboard, three or four in a row.",
      "trend sets the arrow. good says which direction is good news, so churn going down is green.",
      "It has no border of its own. Put it in a Card, or give it one with className.",
      "Always say what the change is compared with.",
      "A screen reader hears neither the arrow nor the colour, so say up or down in words, on screen or in an sr-only span.",
    ],
    props: [
      ["trend", '"up" | "down" | "flat"', '"up"', "On StatDelta. The arrow."],
      ["good", '"up" | "down"', '"up"', "On StatDelta. The direction that is green."],
    ],
  },
  {
    name: "timeline",
    title: "Timeline",
    category: "display",
    description: "Events in order, joined by a line. Each has a mark, a title, a time and an optional body.",
    summary: "Events in order, joined by a line.",
    usage: `import { RocketIcon } from "@/components/icons/rocket"
import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@/components/ui/timeline"

export function Activity() {
  return (
    <Timeline>
      <TimelineItem>
        <TimelineDot tone="ok">
          <RocketIcon />
        </TimelineDot>
        <TimelineContent>
          <TimelineTitle>Deployed to production</TimelineTitle>
          <TimelineTime dateTime="2026-12-22T14:02">Dec 22, 14:02</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineDot />
        <TimelineContent>
          <TimelineTitle>Pull request merged</TimelineTitle>
          <TimelineDescription>Fix the currency in CSV exports.</TimelineDescription>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  )
}`,
    notes: [
      "Use it for a history: activity on an issue, the steps of a deploy, an order's status.",
      "Put the newest first when people come to see what just happened.",
      "For steps someone still has to do, use Stepper.",
    ],
    props: [["tone", '"default" | "ok" | "warn" | "danger" | "brand"', '"default"', "On TimelineDot. The colour of the mark."]],
  },
  {
    name: "tree-view",
    title: "Tree view",
    category: "display",
    description: "A nested list with branches that open and close: files, a page outline, categories.",
    summary: "A nested list with branches that open and close.",
    usage: `"use client"

import { TreeView, type TreeNode } from "@/components/ui/tree-view"

const files: TreeNode[] = [
  {
    id: "app",
    label: "app",
    children: [
      { id: "app/layout", label: "layout.tsx" },
      { id: "app/page", label: "page.tsx" },
    ],
  },
  { id: "package", label: "package.json" },
]

export function Files({ onOpen }: { onOpen: (id: string) => void }) {
  return <TreeView aria-label="Files" items={files} defaultExpanded={["app"]} onSelectedChange={onOpen} />
}`,
    notes: [
      "It is one tab stop. Up and Down move, Right opens a branch or steps into it, Left closes it or steps out, and Enter selects.",
      "Clicking a branch opens or closes it. Only a leaf can be selected.",
      "The branches around the selected item open on their own, so it always shows. When you control expanded, opening them is up to you.",
      "For one level of sections, use Accordion. For app navigation, use Sidebar.",
    ],
    props: [
      ["items", "TreeNode[]", "", "id, label, and optionally icon and children."],
      ["expanded", "string[]", "", "Ids of the open branches, when you control them."],
      ["defaultExpanded", "string[]", "[]", "Ids of the branches that start open."],
      ["onExpandedChange", "(ids: string[]) => void", "", "Called with every open branch when one opens or closes."],
      ["selected", "string", "", "The selected id, when you control it."],
      ["defaultSelected", "string", "", "The id selected at first."],
      ["onSelectedChange", "(id: string) => void", "", "Called when a leaf is selected."],
    ],
  },
  {
    name: "carousel",
    title: "Carousel",
    category: "display",
    description: "Slides in a row that scroll sideways and snap into place, with arrows and dots.",
    summary: "Slides that scroll sideways and snap into place.",
    usage: `import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function Screens({ images }: { images: { src: string; alt: string }[] }) {
  return (
    <Carousel aria-label="Screens">
      <CarouselContent>
        {images.map((image) => (
          <CarouselItem key={image.src}>
            <img src={image.src} alt={image.alt} className="aspect-video w-full rounded-card object-cover" />
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselDots />
        <CarouselPrevious className="ml-auto" />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  )
}`,
    notes: [
      "The browser does the scrolling with CSS scroll snap, so swipe and trackpad work and there is no carousel library to install.",
      "It never moves on its own. A slide that changes while someone is reading it is one they miss.",
      "To show more than one slide at a time, set a basis on CarouselItem, like basis-1/2.",
      "If every slide matters, lay them out in a grid instead. Most people only see the first.",
    ],
    props: [["dotLabel", "(slide: number, count: number) => string", "", "On CarouselDots. What a screen reader hears on each dot. Slide 1 of 5 unless you change it."]],
  },
  {
    name: "resizable",
    title: "Resizable",
    category: "display",
    description: "Panels that share a box and can be dragged wider or narrower, side by side or stacked.",
    summary: "Panels you drag wider or narrower.",
    usage: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

export function Workspace() {
  return (
    <ResizablePanelGroup orientation="horizontal">
      <ResizablePanel defaultSize="30%" minSize="20%">
        Sidebar
      </ResizablePanel>
      <ResizableHandle withHandle aria-label="Resize sidebar" />
      <ResizablePanel>Editor</ResizablePanel>
    </ResizablePanelGroup>
  )
}`,
    notes: [
      "Use it for an editor, an inbox or any view where people want to give one side more room.",
      "The group fills its parent, so the parent needs a height.",
      "Focus the handle and the arrow keys resize too. Give each handle an aria-label that says what it resizes.",
      "Give the group an id and a defaultLayout from storage to remember the sizes between visits.",
    ],
    props: [
      ["orientation", '"horizontal" | "vertical"', '"horizontal"', "On ResizablePanelGroup. Side by side or stacked."],
      ["defaultSize", "number | string", "", 'On ResizablePanel. A percentage like "30%", or pixels.'],
      ["minSize", "number | string", "", "On ResizablePanel. The smallest it can get."],
      ["withHandle", "boolean", "false", "On ResizableHandle. Shows a small grip on the line."],
    ],
    primitive: { label: "react-resizable-panels", href: "https://github.com/bvaughn/react-resizable-panels" },
  },
];

export const COUNT = COMPONENTS.length;

export function findComponent(name: string) {
  return COMPONENTS.find((c) => c.name === name);
}

export function byCategory(id: Category) {
  return COMPONENTS.filter((c) => c.category === id);
}

export type DocLink = { href: string; title: string; text: string };

/* The guides under /docs, in reading order. */
export const DOC_PAGES: DocLink[] = [
  { href: "/docs", title: "Introduction", text: "What Plain is and how the pieces fit." },
  { href: "/docs/installation", title: "Installation", text: "Four steps with the shadcn CLI, and what happens to components you already have." },
  { href: "/docs/theming", title: "Theming", text: "Your colours, radius and accent, in a few lines of your own CSS." },
  { href: "/docs/dark-mode", title: "Dark mode", text: "One class, and a script to stop the flash." },
  { href: "/docs/accessibility", title: "Accessibility", text: "What the kit handles for you, and what is still yours." },
  { href: "/docs/ai-agents", title: "Using with AI agents", text: "Three ways to hand Plain to a coding agent or a chat." },
  { href: "/docs/mcp", title: "MCP server", text: "One URL that gives your coding agent every component." },
  { href: "/docs/faq", title: "FAQ", text: "Short answers to common questions." },
  { href: "/docs/changelog", title: "Changelog", text: "What shipped and when." },
];

/* The design system under /design-system: one page per kind of token. */
export const DESIGN_PAGES: DocLink[] = [
  { href: "/design-system", title: "Overview", text: "The rules behind the kit, and the tokens that carry them." },
  { href: "/design-system/colour", title: "Colour", text: "Every colour token in light and dark." },
  { href: "/design-system/typography", title: "Typography", text: "Two fonts, three weights." },
  { href: "/design-system/spacing", title: "Spacing and density", text: "A 4px grid and two sizes of control." },
  { href: "/design-system/radius", title: "Radius", text: "Five radii, and what each one is for." },
  { href: "/design-system/shadows", title: "Shadows", text: "Four shadows. Most things have none." },
  { href: "/design-system/motion", title: "Motion", text: "Short, and only where it explains something." },
  { href: "/design-system/iconography", title: "Iconography", text: "Plain's own icons: three sizes, two styles, one motion each." },
  { href: "/design-system/focus", title: "Focus", text: "The outline every control shows from the keyboard." },
  { href: "/design-system/layers", title: "Layers", text: "What sits above what." },
];

/*
 * The names and links only, without the usage code. Layouts pass this to the
 * client parts (sidebar, search, filter chips) so the long strings above
 * stay on the server.
 */
type NavLink = { href: string; title: string };

export type NavIndex = {
  docs: NavLink[];
  design: NavLink[];
  groups: { id: Category; label: string; items: { name: string; title: string; description: string }[] }[];
  count: number;
  /** Every block, by category. `width` is how wide its preview is laid out. */
  blocks: { id: string; label: string; items: { name: string; title: string; width: number }[] }[];
  /** Every screen, by category. `mode` is the one its preview starts in. */
  screens: { id: string; label: string; items: { name: string; title: string; mode?: "light" | "dark" }[] }[];
  /** How many icons there are. They share one page. */
  icons: number;
};

export function navIndex(): NavIndex {
  return {
    docs: DOC_PAGES.map(({ href, title }) => ({ href, title })),
    design: DESIGN_PAGES.map(({ href, title }) => ({ href, title })),
    groups: CATEGORIES.map((c) => ({
      id: c.id,
      label: c.label,
      items: byCategory(c.id).map(({ name, title, description }) => ({ name, title, description })),
    })),
    count: COUNT,
    blocks: BLOCK_CATEGORIES.map((c) => ({
      id: c.id,
      label: c.label,
      items: BLOCKS.filter((b) => b.category === c.id).map(({ name, title, thumb }) => ({ name, title, width: thumb })),
    })),
    screens: SCREEN_CATEGORIES.map((c) => ({
      id: c.id,
      label: c.label,
      items: screensIn(c.id).map(({ name, title, mode }) => ({ name, title, mode })),
    })),
    icons: ICONS.length,
  };
}
