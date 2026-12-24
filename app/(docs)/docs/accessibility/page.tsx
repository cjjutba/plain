import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List, Table } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Code } from "@/components/site/frame";
import { COLOUR_GROUPS } from "@/lib/design-tokens";

export const metadata: Metadata = docMeta("/docs/accessibility");

/* Worked out here with the WCAG 2 formula, from the same values the colour page lists. */
const TOKENS = new Map(COLOUR_GROUPS.flatMap((g) => g.tokens).map((t) => [t.token, t]));

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(mode: "light" | "dark", a: string, b: string) {
  const [high, low] = [a, b].map((t) => luminance(TOKENS.get(`--${t}`)![mode])).sort((x, y) => y - x);
  /* Cut, not rounded, so nothing reads as passing when it falls just short. */
  return `${(Math.floor(((high + 0.05) / (low + 0.05)) * 10) / 10).toFixed(1)} : 1`;
}

type Pair = [on: string, under: string, use: string];

const TEXT: Pair[] = [
  ["ink", "page", "Any text"],
  ["ink-2", "page", "Any text"],
  ["ink-2", "canvas", "Any text"],
  ["ink-2", "fill", "Any text"],
  ["ink-3", "page", "Placeholders and decoration"],
  ["ok-ink", "surface", "Words and icons that say done"],
  ["warn-ink", "surface", "Words and icons that need attention"],
  ["danger-ink", "surface", "Error text"],
];

const MARKS: Pair[] = [
  ["focus", "page", "The focus outline"],
  ["edge", "surface", "An empty checkbox, radio or switch"],
  ["ok", "surface", "Dots, bars and tints"],
  ["warn", "surface", "Dots, bars and tints"],
  ["danger", "surface", "Dots, bars and the border of a field with an error"],
  ["line-field", "page", "The edge of an input, below 3 to 1"],
];

function Ratios({ pairs }: { pairs: Pair[] }) {
  return (
    <Table head={["Pair", "Light", "Dark", "Used for"]} cols={["32%", "17%", "17%", "34%"]}>
      {pairs.map(([on, under, use]) => (
        <tr key={on + under}>
          <td className="font-mono text-[12.5px] text-ink">
            {on} on {under}
          </td>
          <td className="font-mono text-[12.5px] text-ink">{contrast("light", on, under)}</td>
          <td className="font-mono text-[12.5px] text-ink">{contrast("dark", on, under)}</td>
          <td>{use}</td>
        </tr>
      ))}
    </Table>
  );
}

const KEYS: [string, string][] = [
  ["Tab", "Moves to the next control. A menu, a tab list, a radio group or a tree is one stop."],
  ["Arrow keys", "Move inside a menu, tabs, a radio group, a slider, a tree or a calendar."],
  ["Enter or Space", "Presses a button, picks an item, opens a branch."],
  ["Escape", "Closes the menu, popover, dialog or sheet that is open, and clears a search field."],
  ["Home and End", "Jump to the first or last item in a list, or the ends of a slider."],
  ["Typing", "In a menu or a select, jumps to the item that starts with what you typed."],
];

export default function Page() {
  return (
    <DocPage
      href="/docs/accessibility"
      sections={[
        {
          id: "handled",
          title: "What the kit handles",
          body: (
            <>
              <p>
                The parts with real keyboard and screen reader behaviour sit on <A href="https://www.radix-ui.com/primitives">Radix</A>, and on{" "}
                <A href="https://base-ui.com">Base UI</A> for the four Radix does not have. Both follow the WAI-ARIA patterns, so the roles,
                states and focus rules are already in place.
              </p>
              <List
                items={[
                  "Every control can be reached and used from the keyboard.",
                  "Dialogs, sheets and drawers hold focus while open and give it back when they close.",
                  "Controls announce their role and state: a switch says on or off, a branch says open or closed.",
                  <>
                    Focus is one solid 2px outline, well above 3 to 1 in both modes. The <A href="/design-system/focus">Focus</A> page shows it on
                    each kind of control.
                  </>,
                  <>
                    Slides and resizes stop for people who ask for less motion. See <A href="/design-system/motion">Motion</A>.
                  </>,
                ]}
              />
            </>
          ),
        },
        {
          id: "keyboard",
          title: "Keyboard",
          body: (
            <Table head={["Key", "What it does"]} cols={["24%", "76%"]}>
              {KEYS.map(([key, what]) => (
                <tr key={key}>
                  <td className="text-ink">{key}</td>
                  <td>{what}</td>
                </tr>
              ))}
            </Table>
          ),
        },
        {
          id: "contrast",
          title: "Contrast",
          body: (
            <>
              <p>Text needs a contrast of 4.5 to 1 against what is behind it. Everything below passes, in both modes.</p>
              <Ratios pairs={TEXT} />
              <p>
                <Code>text-ink-3</Code> passes on page and on a card, and falls just short on canvas in light mode. Keep it for placeholders and
                decoration, and set what people read, small text included, in <Code>text-ink-2</Code>.
              </p>
              <p>
                Each state colour has two values. <Code>ok</Code>, <Code>warn</Code> and <Code>danger</Code> are for marks, which need 3 to 1.{" "}
                <Code>text-ok-ink</Code>, <Code>text-warn-ink</Code> and <Code>text-danger-ink</Code> are for words. White text on the solid red
                button is 5.2 to 1.
              </p>
              <Ratios pairs={MARKS} />
              <p>
                One edge is quieter than 3 to 1 on purpose: the border of an input. The label above it and the text inside it say what it is, and a
                heavier line on every field makes a long form hard to read. If your app has to meet WCAG 1.4.11 on the border itself, raise it in
                your own CSS, below the import of <Code>plain.css</Code>:
              </p>
              <Snippet
                name="app/globals.css"
                lang="css"
                code={`:root,
.light,
.dark {
  --line-field: var(--edge); /* 3 to 1, like a checkbox */
}`}
              />
            </>
          ),
        },
        {
          id: "size",
          title: "Target size",
          body: (
            <p>
              Controls are 32px tall, and 28px in compact density. Both clear the 24px minimum in WCAG 2.2. On a touch screen, use{" "}
              <Code>size=&quot;lg&quot;</Code> buttons, which are 40px, for the main actions.
            </p>
          ),
        },
        {
          id: "right-to-left",
          title: "Right to left",
          body: (
            <>
              <p>
                For Arabic, Hebrew and other languages that read from the right, set <Code>dir=&quot;rtl&quot;</Code> on the page and wrap the app in two
                providers. The first turns the layout. The providers turn the arrow keys, so Arrow Left moves to the tab on the left. Without
                them tabs, radios, sliders and submenus still go the other way.
              </p>
              <Snippet
                name="layout"
                code={`"use client"

import { DirectionProvider } from "@base-ui/react/direction-provider"
import { Direction } from "radix-ui"

export function RightToLeft({ children }: { children: React.ReactNode }) {
  return (
    <Direction.Provider dir="rtl">
      <DirectionProvider direction="rtl">{children}</DirectionProvider>
    </Direction.Provider>
  )
}`}
              />
            </>
          ),
        },
        {
          id: "yours",
          title: "What is still yours",
          body: (
            <>
              <p>A component cannot know what it is for. These are the parts only you can write.</p>
              <List
                items={[
                  <>
                    A name for every control. A field needs a Label with <Code>htmlFor</Code>, and an icon button needs an{" "}
                    <Code>aria-label</Code>.
                  </>,
                  <>
                    A title for every dialog, sheet and drawer. If the design has none, keep the title and hide it with{" "}
                    <Code>sr-only</Code>.
                  </>,
                  "Text for every image that carries meaning, and an empty alt for the ones that do not.",
                  "Headings in order, one h1 per page.",
                  "Errors in words, next to the field. Colour alone tells nothing to someone who cannot see red.",
                ]}
              />
              <Snippet
                name="examples"
                code={`<Label htmlFor="email">Email</Label>
<Input id="email" type="email" aria-invalid={Boolean(error)} aria-describedby="email-error" />
<FieldError id="email-error">{error}</FieldError>

<Button variant="ghost" size="icon" aria-label="Close panel">
  <XIcon />
</Button>`}
              />
            </>
          ),
        },
        {
          id: "check",
          title: "Check your screens",
          body: (
            <List
              items={[
                "Put the mouse away and finish one whole task with the keyboard.",
                "Turn on VoiceOver or NVDA and listen to the same task.",
                "Zoom the browser to 200 percent and look for text that is cut off.",
                <>
                  Run <A href="https://www.deque.com/axe/devtools/">axe DevTools</A> or Lighthouse. They catch missing names and low contrast.
                  They cannot tell whether a screen makes sense read aloud, which is why the first two steps come first.
                </>,
              ]}
            />
          ),
        },
      ]}
    />
  );
}
