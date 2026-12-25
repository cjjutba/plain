import { A, List, type DocSection } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { TokenList, TokenRow } from "@/components/docs/tokens";
import { CheckIcon } from "@/components/icons/check";
import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { PlusIcon } from "@/components/icons/plus";
import { SearchIcon } from "@/components/icons/search";
import { SlidersIcon } from "@/components/icons/sliders";
import { TrashIcon } from "@/components/icons/trash";
import { Code } from "@/components/site/frame";
import { Button } from "@/components/ui/button";
import { ICON_SIZES } from "@/lib/design-tokens";
import { ICONS } from "@/lib/icons";

export const ICON_SECTIONS: DocSection[] = [
  {
    id: "icons",
    title: "One set of icons",
    body: (
      <>
        <p>
          Plain has its own <A href="/icons">{ICONS.length} icons</A>, and nothing in the kit uses another set. They are drawn on a 16 grid with a
          thin line of 1 and round ends, because 16px is the size an app shows them at. Each one has the proportions of the real thing, and one detail that carries the meaning.
        </p>
        <div className="flex flex-wrap items-center gap-6 rounded-xl border border-line bg-surface p-5 text-ink-2 shadow-card">
          <SearchIcon className="size-4" />
          <PlusIcon className="size-4" />
          <SlidersIcon className="size-4" />
          <TrashIcon className="size-4" />
          <ChevronDownIcon className="size-4" />
          <CheckIcon className="size-4" />
          <span className="ml-auto flex items-center gap-2">
            <Button variant="secondary">
              <PlusIcon />
              New issue
            </Button>
            <Button variant="ghost" size="icon" aria-label="Settings">
              <SlidersIcon />
            </Button>
          </span>
        </div>
        <p>
          Each icon is its own file in <Code>components/icons</Code>, so only the ones you import are in your bundle. A component brings the icons it
          uses when you install it.
        </p>
      </>
    ),
  },
  {
    id: "icon-size",
    title: "Icon size",
    body: (
      <>
        <TokenList>
          {ICON_SIZES.map((i) => (
            <TokenRow
              key={i.cls}
              preview={<SearchIcon style={{ width: i.px, height: i.px }} />}
              name={<span className="font-mono text-[13px]">{i.cls}</span>}
              note={i.use}
              value={`${i.px}px`}
            />
          ))}
        </TokenList>
        <p>
          An icon inside a button, a menu item or a sidebar item is sized for you. Add a <Code>size-</Code> class only to override it.
        </p>
      </>
    ),
  },
  {
    id: "icon-colour",
    title: "Icon colour",
    body: (
      <List
        items={[
          "An icon takes the colour of the text beside it. In menus and sidebars it is one step greyer than the label.",
          "A state colour is allowed when the icon is the state: a green check, a red warning.",
          "Solid marks the selected item: the page you are on, a starred row, a tick in a filled circle. Every other icon in a control is outline.",
          "Duotone, tonal, glass and accent are for larger icons: a card, a feature list, an empty state. Pick one of them for the whole page.",
          "No emoji in place of an icon.",
        ]}
      />
    ),
  },
  {
    id: "icon-motion",
    title: "Icon motion",
    body: (
      <>
        <p>
          An icon acts out what its button does. The bell swings, the lid of the bin tips open, the download arrow drops into its tray. It plays once
          when the control is hovered, tapped or focused, in under a second. It starts at rest and springs back to rest, so nothing jumps.
        </p>
        <List
          items={[
            <>
              Leave the default on for buttons, links, menu items and options. Point at the row and its icon plays.
            </>,
            <>
              Use <Code>play=&quot;none&quot;</Code> on an icon that already turns to show open or closed, on a separator and on a spinner. One
              control makes one movement.
            </>,
            <>
              Use <Code>play=&quot;mount&quot;</Code> on a tick that has just appeared, so it is drawn as it arrives.
            </>,
            "Nothing moves for people who ask their system for less motion.",
          ]}
        />
        <Snippet
          name="row.tsx"
          code={`<StarIcon variant={starred ? "solid" : "outline"} />
<ChevronDownIcon play="none" />
{done && <CheckIcon play="mount" />}`}
        />
      </>
    ),
  },
  {
    id: "icon-labels",
    title: "Icon labels",
    body: (
      <>
        <p>
          An icon beside text is decoration, and screen readers skip it. An icon on its own is the only name the control has, so give the
          button an <Code>aria-label</Code>, and a Tooltip if the meaning is not obvious.
        </p>
        <Snippet
          name="toolbar.tsx"
          code={`<Button variant="ghost" size="icon" aria-label="Delete issue">
  <TrashIcon />
</Button>`}
        />
      </>
    ),
  },
];
