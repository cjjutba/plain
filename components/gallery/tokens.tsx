"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Section } from "./parts";

const SWATCHES: { group: string; items: [string, string][] }[] = [
  {
    group: "Surfaces",
    items: [
      ["canvas", "Sidebar and app background"],
      ["page", "Main content"],
      ["surface", "Cards, menus, dialogs"],
      ["fill", "Pills, tabs, chips"],
      ["field", "Inputs"],
      ["hover", "Hover"],
      ["nav-on", "Active sidebar item"],
    ],
  },
  {
    group: "Lines",
    items: [
      ["line", "Card and input borders"],
      ["line-soft", "Between data rows"],
      ["line-strong", "Composer edge"],
    ],
  },
  {
    group: "Text",
    items: [
      ["ink", "Primary text and buttons"],
      ["ink-2", "Secondary text"],
      ["ink-3", "Placeholders and meta"],
    ],
  },
  {
    group: "State",
    items: [
      ["brand", "Client accent"],
      ["ok", "Done"],
      ["warn", "In progress"],
      ["danger", "Destructive"],
    ],
  },
];

const TYPE: { name: string; spec: string; className: string; sample: string }[] = [
  { name: "Display", spec: "28 / 600", className: "text-[28px] font-semibold tracking-[-0.02em]", sample: "Good evening, Jo. What's next?" },
  { name: "Title", spec: "22 / 600", className: "text-[22px] font-semibold tracking-[-0.015em]", sample: "Workspace settings" },
  { name: "Heading", spec: "17 / 600", className: "text-[17px] font-semibold tracking-[-0.01em]", sample: "Delete this project?" },
  { name: "Body", spec: "ui / 400", className: "text-[length:var(--fs-ui)]", sample: "Rate limit the public export endpoint" },
  { name: "Secondary", spec: "13 / 400", className: "text-[13px] text-ink-2", sample: "Shown in the sidebar and in emails" },
  { name: "Mono", spec: "12.5 / 400", className: "font-mono text-[12.5px] text-ink-3", sample: "NW-142   Dec 22   ⌘K" },
];

const SIZES: [string, string][] = [
  ["control", "Buttons, inputs, selects"],
  ["row", "List and table rows"],
  ["nav", "Sidebar items"],
  ["fs-ui", "Interface text"],
];

/** Reads token values off <html> after every switch change. */
function useTokenValues(names: string[], deps: unknown[]) {
  const [values, setValues] = useState<Record<string, string>>({});
  useEffect(() => {
    const cs = getComputedStyle(document.documentElement);
    // Reading from the DOM after the switches apply is the point of this effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValues(Object.fromEntries(names.map((n) => [n, cs.getPropertyValue(`--${n}`).trim()])));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return values;
}

export function TokenSections({ deps }: { deps: unknown[] }) {
  const values = useTokenValues(
    [...SWATCHES.flatMap((g) => g.items.map(([n]) => n)), ...SIZES.map(([n]) => n)],
    deps,
  );

  return (
    <>
      <Section id="colour" title="Colour" note="Values read live from the token file">
        <div className="grid gap-8 md:grid-cols-2">
          {SWATCHES.map((g) => (
            <div key={g.group}>
              <h3 className="mb-3 text-[13px] text-ink-2">{g.group}</h3>
              <div className="overflow-hidden rounded-card border border-line">
                {g.items.map(([name, use]) => (
                  <div key={name} className="flex items-center gap-3 border-t border-line px-4 py-2.5 first:border-t-0">
                    <span className="size-7 shrink-0 rounded-[8px] border border-line" style={{ background: `var(--${name})` }} />
                    <div className="min-w-0 flex-1">
                      <div className="font-medium">{name}</div>
                      <div className="truncate text-[13px] text-ink-2">{use}</div>
                    </div>
                    <code className="font-mono text-[12px] text-ink-3">{values[name]}</code>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="type" title="Type" note="Instrument Sans for the interface, Geist Mono for IDs, dates and keys">
        <div className="divide-y divide-line-soft">
          {TYPE.map((t) => (
            <div key={t.name} className="grid grid-cols-[120px_minmax(0,1fr)] items-baseline gap-4 py-3">
              <div>
                <div className="text-[13px] font-medium">{t.name}</div>
                <div className="font-mono text-[12px] text-ink-3">{t.spec}</div>
              </div>
              <div className={cn("truncate", t.className)}>{t.sample}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="shape" title="Shape and size" note="Pills for actions, 10px for controls, 18px for cards. Sizes follow density">
        <div className="flex flex-wrap items-end gap-6">
          {[
            ["pill", "rounded-pill", "w-28 h-9", "Buttons, tabs, chips"],
            ["10px", "rounded-lg", "w-28 h-9", "Inputs, menus, nav"],
            ["14px", "rounded-xl", "w-32 h-16", "Menus, popups"],
            ["18px", "rounded-card", "w-36 h-24", "Cards, dialogs"],
            ["26px", "rounded-composer", "w-44 h-24", "Composer"],
          ].map(([n, r, s, use]) => (
            <div key={n}>
              <div className={cn("border border-line bg-fill", r, s)} />
              <div className="mt-2 font-mono text-[12px]">{n}</div>
              <div className="text-[13px] text-ink-2">{use}</div>
            </div>
          ))}
          <div className="ml-auto grid min-w-60 gap-1.5">
            {SIZES.map(([n, use]) => (
              <div key={n} className="flex items-baseline justify-between gap-6">
                <span className="text-[13px] text-ink-2">{use}</span>
                <code className="font-mono text-[12px]">
                  --{n} <span className="text-ink-3">{values[n]}</span>
                </code>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
