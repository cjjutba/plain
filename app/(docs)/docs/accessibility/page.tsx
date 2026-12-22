import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List, Table } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Code } from "@/components/site/frame";

export const metadata: Metadata = docMeta("/docs/accessibility");

/* Measured with the WCAG 2 formula on the values in the token file. */
const CONTRAST: [string, string, string, string][] = [
  ["text-ink on page", "19.8 : 1", "21 : 1", "Any text"],
  ["text-ink-2 on page", "5.1 : 1", "7.5 : 1", "Any text"],
  ["text-ink-2 on canvas", "4.7 : 1", "6.9 : 1", "Any text"],
  ["text-ink-3 on page", "3.5 : 1", "3.9 : 1", "Placeholders and meta only"],
];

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
                    Focus is always visible. The <A href="/design-system/focus">Focus</A> page shows the ring on each kind of control.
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
              <p>
                Text needs a contrast of 4.5 to 1 against its background, and large text 3 to 1. Two of the three ink steps pass for any text,
                in both modes.
              </p>
              <Table head={["Pair", "Light", "Dark", "Safe for"]} cols={["32%", "18%", "18%", "32%"]}>
                {CONTRAST.map(([pair, light, dark, use]) => (
                  <tr key={pair}>
                    <td className="font-mono text-[12.5px] text-ink">{pair}</td>
                    <td className="font-mono text-[12.5px] text-ink">{light}</td>
                    <td className="font-mono text-[12.5px] text-ink">{dark}</td>
                    <td>{use}</td>
                  </tr>
                ))}
              </Table>
              <p>
                <Code>text-ink-3</Code> is below 4.5 to 1 on purpose. It is for placeholders, timestamps and counts, where the text beside it
                carries the meaning. Do not set a sentence in it.
              </p>
              <p>
                The state colours are tuned for dots, icons and borders, where 3 to 1 is enough. As small text on white they fall short: red is
                3.9 to 1. An error message always comes with a red border on its field, so it does not rely on the text alone. To pass 4.5 to 1
                for the text too, darken the light value.
              </p>
              <Snippet
                name="styles/plain.css"
                lang="css"
                code={`:root,
.light {
  --danger: #d6353b; /* 4.7 : 1 on white */
}`}
              />
              <p>In dark mode every state colour is above 7 to 1 on black.</p>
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
