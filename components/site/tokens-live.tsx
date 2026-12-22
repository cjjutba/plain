"use client";


import { MoonIcon } from "@/components/icons/moon";
import { RowsIcon } from "@/components/icons/rows";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

import { Code } from "./frame";
import { DensitySeg, ModeSeg, useLook } from "./look";

export const MODE_TOKENS = {
  light: {
    selector: ":root",
    vals: [
      ["--canvas", "#f5f5f5"],
      ["--page", "#ffffff"],
      ["--surface", "#ffffff"],
      ["--fill", "#f2f2f2"],
      ["--line", "#e8e8e8"],
      ["--ink", "#0a0a0a"],
      ["--ink-2", "#6e6e6e"],
    ],
  },
  dark: {
    selector: ".dark",
    vals: [
      ["--canvas", "#0d0d0d"],
      ["--page", "#000000"],
      ["--surface", "#141414"],
      ["--fill", "#161616"],
      ["--line", "#222222"],
      ["--ink", "#ffffff"],
      ["--ink-2", "#9a9a9a"],
    ],
  },
} as const;

export const DENSITY_TOKENS = {
  comfortable: { selector: ":root", vals: [["--control", "32px"], ["--row", "42px"], ["--nav", "34px"], ["--fs-ui", "14px"]] },
  compact: { selector: '[data-density="compact"]', vals: [["--control", "28px"], ["--row", "34px"], ["--nav", "30px"], ["--fs-ui", "13px"]] },
} as const;

function Line({ name, value }: { name: string; value: string }) {
  const swatch = value.startsWith("#");
  return (
    <span className="flex items-center gap-2 pl-4">
      <span className="w-[10.5ch] shrink-0 text-ink-2">{name}:</span>
      {swatch && <span aria-hidden className="size-3 shrink-0 rounded-[3px] ring-1 ring-line" style={{ background: value }} />}
      {/* key on the value so a change fades the new value in */}
      <span key={value} className="animate-in text-ink duration-300 fade-in-0">
        {value};
      </span>
    </span>
  );
}

function Block({ selector, children }: { selector: string; children: React.ReactNode }) {
  return (
    <span className="block">
      <span key={selector} className="block animate-in text-ink duration-300 fade-in-0">
        {selector} {"{"}
      </span>
      {children}
      <span className="block text-ink">{"}"}</span>
    </span>
  );
}

function LiveFile({ controls }: { controls?: React.ReactNode }) {
  const { mode, density } = useLook();
  const m = MODE_TOKENS[mode];
  const d = DENSITY_TOKENS[density];
  return (
    <div className={cn("overflow-hidden rounded-card border border-line bg-surface shadow-card", !controls && "lg:sticky lg:top-24")}>
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2">
        <span className="font-mono text-[12px] text-ink-2">styles/plain.css</span>
        {controls ?? (
          <Badge variant="brand" dot="current">
            Live
          </Badge>
        )}
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-[1.8]">
        <Block selector={m.selector}>
          {m.vals.map(([n, v]) => (
            <Line key={n} name={n} value={v} />
          ))}
        </Block>
        <span className="block h-[1.8em]" />
        <Block selector={d.selector}>
          {d.vals.map(([n, v]) => (
            <Line key={n} name={n} value={v} />
          ))}
        </Block>
      </pre>
    </div>
  );
}

const FACTS = [
  {
    icon: <MoonIcon />,
    title: "Light and dark",
    text: (
      <>
        Every colour has both values. Put <Code>dark</Code> on html, or on any wrapper, and everything inside flips.
      </>
    ),
    control: <ModeSeg />,
  },
  {
    icon: <RowsIcon />,
    title: "Two densities",
    text: (
      <>
        <Code>data-density=&quot;compact&quot;</Code> takes controls to 28px, rows to 34px and text to 13px, for long tables.
      </>
    ),
    control: <DensitySeg />,
  },
];

/**
 * Two switches on the left, the token file on the right changing with them.
 * `compact` is the docs version: the file alone, with the switches in its header.
 */
export function TokenPlayground({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <LiveFile
        controls={
          <div className="flex flex-wrap items-center gap-2">
            <ModeSeg />
            <DensitySeg />
          </div>
        }
      />
    );
  }
  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_460px] lg:gap-14">
      <div className="grid gap-3">
        {FACTS.map((f) => (
          <div key={f.title} className="rounded-card border border-line bg-surface p-5 shadow-card">
            <div className="flex items-start gap-4">
              <span className="grid size-9 shrink-0 place-items-center rounded-[10px] border border-line bg-page text-ink-2 [&_svg]:size-4">{f.icon}</span>
              <div className="min-w-0 flex-1">
                <h3 className="text-[15px] font-medium">{f.title}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-ink-2">{f.text}</p>
                <div className="mt-4">{f.control}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <LiveFile />
    </div>
  );
}
