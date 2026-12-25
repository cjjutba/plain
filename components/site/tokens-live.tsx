"use client";

import { COLOUR_GROUPS, DENSITY } from "@/lib/design-tokens";

import { DensitySeg, ModeSeg, useLook } from "./look";

/* From lib/design-tokens.ts, which the consistency check holds to tokens.css. */
const SHOWN = ["--canvas", "--page", "--surface", "--fill", "--line", "--ink", "--ink-2"];
const COLOURS = COLOUR_GROUPS.flatMap((g) => g.tokens).filter((t) => SHOWN.includes(t.token));
const valuesOf = (mode: "light" | "dark") => COLOURS.map((t) => [t.token, t[mode]]);
const sizesOf = (density: "comfortable" | "compact") => DENSITY.map((d) => [d.token, d[density]]);

const MODE_TOKENS = {
  light: { selector: ":root", vals: valuesOf("light") },
  dark: { selector: ".dark", vals: valuesOf("dark") },
};

const DENSITY_TOKENS = {
  comfortable: { selector: ":root", vals: sizesOf("comfortable") },
  compact: { selector: '[data-density="compact"]', vals: sizesOf("compact") },
};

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

/** The token file, with two switches in its header that change it. */
export function TokenPlayground() {
  const { mode, density } = useLook();
  const m = MODE_TOKENS[mode];
  const d = DENSITY_TOKENS[density];
  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface shadow-card">
      <div className="flex min-h-11 flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2">
        <span className="font-mono text-[12px] text-ink-2">styles/plain.css</span>
        <div className="flex flex-wrap items-center gap-2">
          <ModeSeg />
          <DensitySeg />
        </div>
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
