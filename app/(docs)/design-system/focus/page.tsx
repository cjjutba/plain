import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { TokenList, TokenRow } from "@/components/docs/tokens";
import { Code } from "@/components/site/frame";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { FOCUS_KINDS } from "@/lib/design-tokens";

export const metadata: Metadata = docMeta("/design-system/focus");

export default function Page() {
  return (
    <DocPage
      href="/design-system/focus"
      sections={[
        {
          id: "outline",
          title: "One outline",
          body: (
            <>
              <p>
                Everything you can reach with Tab shows where focus is, with the same mark: a solid 2px outline. Press Tab now to step through
                the controls below. Its colour is <Code>--focus</Code>, which follows the accent, so it is blue until you{" "}
                <A href="/docs/theming#accent">set your own</A>.
              </p>
              <div className="flex flex-wrap items-center gap-4 rounded-xl border border-line bg-surface p-5 shadow-card">
                <Button>Save</Button>
                <Button variant="outline">Cancel</Button>
                <Button variant="destructive">Delete</Button>
                <Input placeholder="Name" aria-label="Example input" className="w-40" />
                <Checkbox aria-label="Example checkbox" />
                <Switch aria-label="Example switch" />
              </div>
              <TokenList>
                {FOCUS_KINDS.map((k) => (
                  <TokenRow
                    key={k.on}
                    preview={<span className={`h-3.5 w-5 border border-line bg-surface ${k.sample}`} />}
                    name={k.on}
                    token={k.cls}
                    note={k.look}
                  />
                ))}
              </TokenList>
              <p>
                It is an outline and not a shadow, so it follows the corners, nothing on the control covers it, and it stays in Windows high contrast.
                A field with an error shows its red border and the outline together.
              </p>
            </>
          ),
        },
        {
          id: "keyboard-only",
          title: "Keyboard only",
          body: (
            <>
              <p>
                The outline uses <Code>:focus-visible</Code>, so it shows when you move with the keyboard and stays away when you click with a
                mouse. Fields are the exception: they show it on click too, because that is where typing will go.
              </p>
              <p>
                The four classes come with the token file, so your own parts can match. Use <Code>focus-ring</Code> on anything that takes focus, and{" "}
                <Code>focus-ring-inset</Code> where the box is clipped. Each one removes the browser&apos;s outline and draws this one, so never
                write <Code>outline-none</Code> on its own.
              </p>
              <Snippet
                name="tailwind"
                lang="html"
                code={`<a class="rounded-md focus-ring" href="/docs">Docs</a>`}
              />
            </>
          ),
        },
        {
          id: "where-it-goes",
          title: "Where focus goes",
          body: (
            <List
              items={[
                "Opening a dialog, a sheet or a drawer moves focus into it and keeps it there until it closes.",
                "Closing it sends focus back to the button that opened it.",
                "An alert dialog starts on Cancel, so Enter never deletes anything by accident.",
                "A menu, a tab list, a radio group and a tree are one Tab stop each. Arrow keys move inside them.",
                "A form that fails moves focus to the first field with an error.",
              ]}
            />
          ),
        },
      ]}
    />
  );
}
