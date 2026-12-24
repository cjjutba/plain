import type { Metadata } from "next";

import { IconLibrary } from "@/components/docs/icon-library";
import { OUTLINES, SELECTED } from "@/components/docs/icon-outlines";
import { A, List, Table } from "@/components/docs/page";
import { Jump } from "@/components/docs/pro-page";
import { Snippet } from "@/components/docs/snippet";
import { Code } from "@/components/site/frame";
import { InstallCommand } from "@/components/site/install";
import { ICON_PROPS } from "@/lib/agent";
import { ICONS, ICON_CATEGORIES, iconStyles } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Icons",
  description: `Animated SVG icons drawn for 16px, in ${iconStyles()}. They play on hover or on click, and install with the shadcn CLI.`,
};

export default function IconsPage() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pt-10 pb-20 sm:px-8 lg:pt-12 xl:px-12">
      <header className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-end xl:gap-10">
        <div>
          <h1 className="text-[clamp(30px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.03em]">Icons</h1>
          <p className="mt-3.5 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-2">
            {ICONS.length} free animated icons, in {iconStyles()}.
          </p>
        </div>
        <InstallCommand items="@plain/icons" />
      </header>
      {/* On a computer the sidebar has them. Here they are one row that scrolls, so the icons start high on the page. */}
      <div className="-mx-5 sm:-mx-8 lg:hidden [&_a]:shrink-0 [&_nav]:mt-6 [&_nav]:[scrollbar-width:none] [&_nav]:flex-nowrap [&_nav]:overflow-x-auto [&_nav]:px-5 [&_nav]:py-1 sm:[&_nav]:px-8">
        <Jump items={ICON_CATEGORIES.map((c) => ({ href: `#icons-${c.id}`, label: c.label, count: ICONS.filter((i) => i.category === c.id).length }))} />
      </div>
      <IconLibrary outlines={OUTLINES} selected={SELECTED} />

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
            {ICON_PROPS.map(([prop, type, fallback, text]) => (
              <tr key={prop}>
                <td className="font-mono text-[12.5px] text-ink">{prop}</td>
                <td className="font-mono text-[12px] leading-relaxed break-words">{type}</td>
                <td className="font-mono text-[12px] break-words">{fallback || <span className="text-ink-2">none</span>}</td>
                <td>{text}</td>
              </tr>
            ))}
          </Table>
        </div>
      </section>
    </div>
  );
}
