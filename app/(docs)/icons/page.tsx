import type { Metadata } from "next";

import { IconLibrary } from "@/components/docs/icon-library";
import { OUTLINES } from "@/components/docs/icon-outlines";
import { A, List, Table } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Code } from "@/components/site/frame";
import { InstallCommand } from "@/components/site/install";
import { ICONS } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Icons",
  description: "Animated SVG icons drawn for 16px, in outline and solid. They play on hover or on click, and install with the shadcn CLI.",
};

const PROPS = [
  ["variant", '"outline" | "solid"', '"outline"', "Outline for most places. Solid for the selected item."],
  ["play", '"hover" | "click" | "mount" | "none"', '"hover"', "When it moves. Hover covers a pointer, a tap and keyboard focus."],
  ["size", "number | string", "16", "The width and height. A size class wins over it. From 20 the line thins to 1.25."],
  ["ref", "Ref<IconHandle>", "", "The svg element, with a play() method that runs the motion."],
  ["className, aria-label", "SVG props", "", "Everything an svg takes. Without a label, screen readers skip the icon."],
] as const;

export default function IconsPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12">
      <header className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end xl:gap-10">
        <div>
          <h1 className="text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em]">Icons</h1>
          <p className="mt-3.5 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-2">
            {ICONS.length} animated icons, drawn for 16px in outline and solid. Most have a small gap that shows the part that moves. Take one, or take them all.
          </p>
        </div>
        <InstallCommand items="@plain/icons" />
      </header>
      <IconLibrary outlines={OUTLINES} />

      <section aria-labelledby="using" className="mt-16 grid gap-x-10 gap-y-5 lg:grid-cols-2">
        <div className="grid min-w-0 content-start gap-4 text-[14.5px] leading-relaxed text-ink-2">
          <h2 id="using" className="text-[20px] font-semibold tracking-[-0.015em] text-ink">
            How they work
          </h2>
          <List
            items={[
              <>
                The whole control sets an icon off, not only the icon. It looks for the button, link, menu item, option or tab it sits in. To make
                something else the trigger, give it <Code>data-icon-trigger</Code>.
              </>,
              "A motion plays once, in about half a second, and always finishes. Leaving early never snaps it back.",
              "Nothing moves for people who ask their system for less motion.",
              "The motion is the browser's own animation API. There is no animation package to install.",
              <>
                Each icon is a file in <Code>components/icons</Code> that you own. The frame they share comes along with the first one.
              </>,
              <>
                New to Plain? <A href="/docs/installation">Add the registry first</A>.
              </>,
            ]}
          />
        </div>
        <div className="min-w-0">
          <Snippet
            name="save-button.tsx"
            code={`import { useRef } from "react"

import { BellIcon } from "@/components/icons/bell"
import type { IconHandle } from "@/components/icons/icon"
import { StarIcon } from "@/components/icons/star"
import { Button } from "@/components/ui/button"

export function Example() {
  const bell = useRef<IconHandle>(null)

  return (
    <>
      {/* Plays when the button is hovered or focused. */}
      <Button>
        <StarIcon /> Save
      </Button>

      {/* Plays when you say so, for example when a message arrives. */}
      <BellIcon ref={bell} play="none" />
      <Button onClick={() => bell.current?.play()}>Notify</Button>
    </>
  )
}`}
          />
        </div>
        <div className="mt-3 min-w-0 text-[14.5px] text-ink-2 lg:col-span-2">
          <Table head={["Prop", "Type", "Default", "What it does"]} cols={["19%", "29%", "14%", "38%"]}>
            {PROPS.map(([prop, type, fallback, text]) => (
              <tr key={prop}>
                <td className="font-mono text-[12.5px] text-ink">{prop}</td>
                <td className="font-mono text-[12px] leading-relaxed break-words">{type}</td>
                <td className="font-mono text-[12px] break-words">{fallback || <span className="text-ink-3">none</span>}</td>
                <td>{text}</td>
              </tr>
            ))}
          </Table>
        </div>
      </section>
    </div>
  );
}
