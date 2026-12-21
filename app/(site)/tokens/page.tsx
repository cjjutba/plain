import type { Metadata } from "next";

import { Cta } from "@/components/site/cta";
import { Code, Heading, PageHeader, Section } from "@/components/site/frame";
import { TokenPlayground } from "@/components/site/tokens-live";

export const metadata: Metadata = {
  title: "Tokens",
  description: "Every Plain token: colours for light and dark, sizes for both densities, radii and the four built-in accents.",
};

const COLOURS: { group: string; rows: [string, string, string, string][] }[] = [
  {
    group: "Surfaces",
    rows: [
      ["--canvas", "#f5f5f5", "#0d0d0d", "Sidebar and app background"],
      ["--page", "#ffffff", "#000000", "Main content"],
      ["--surface", "#ffffff", "#141414", "Cards, menus, dialogs"],
      ["--fill", "#f2f2f2", "#161616", "Pills, tabs, chips, tool buttons"],
      ["--field", "#ffffff", "#0a0a0a", "Inputs"],
      ["--hover", "#f0f0f0", "#1a1a1a", "Row and item hover"],
      ["--nav-on", "#ffffff", "#262626", "Active nav item and segment"],
    ],
  },
  {
    group: "Lines",
    rows: [
      ["--line", "#e8e8e8", "#222222", "Card and field borders"],
      ["--line-soft", "#f0f0f0", "#141414", "Between data rows"],
      ["--line-strong", "#e2e2e2", "#2a2a2a", "Composer edge"],
    ],
  },
  {
    group: "Text",
    rows: [
      ["--ink", "#0a0a0a", "#ffffff", "Text and the main button"],
      ["--ink-2", "#6e6e6e", "#9a9a9a", "Secondary text"],
      ["--ink-3", "#8a8a8a", "#6b6b6b", "Placeholders and meta"],
    ],
  },
  {
    group: "State",
    rows: [
      ["--ok", "#1f9d55", "#3ccf7d", "Done, paid, success"],
      ["--warn", "#d99a1e", "#e5ad3a", "In progress, pending"],
      ["--danger", "#e5484d", "#ff6166", "Destructive and errors"],
      ["--switch-off", "#dcdcdc", "#333333", "Switch track when off"],
    ],
  },
];

const SIZES: [string, string, string, string][] = [
  ["--control", "32px", "28px", "Buttons, inputs, selects"],
  ["--row", "42px", "34px", "List and table rows"],
  ["--nav", "34px", "30px", "Sidebar items"],
  ["--fs-ui", "14px", "13px", "Interface text"],
];

const RADII: [string, string, string][] = [
  ["--radius", "10px", "Inputs, menus, nav items"],
  ["rounded-card", "18px", "Cards and dialogs"],
  ["rounded-composer", "26px", "The chat composer"],
  ["rounded-pill", "9999px", "Buttons, tabs, chips, badges"],
];

const ACCENTS: [string, string, string][] = [
  ["blue", "#2563eb", "#5b8cff"],
  ["green", "#16a34a", "#3ccf7d"],
  ["coral", "#f2555a", "#ff6b6b"],
  ["violet", "#7c5cff", "#9b85ff"],
];

function Swatch({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[12.5px]">
      <span aria-hidden className="size-4 shrink-0 rounded-[5px] ring-1 ring-line ring-inset" style={{ background: value }} />
      {value}
    </span>
  );
}

function Table({ head, cols, children }: { head: string[]; cols: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-card border border-line bg-surface shadow-card">
      <table className="w-full min-w-[620px] table-fixed text-left">
        <colgroup>
          {cols.map((w, i) => (
            <col key={i} style={{ width: w }} />
          ))}
        </colgroup>
        <thead>
          <tr className="border-b border-line text-[12.5px] text-ink-3">
            {head.map((h) => (
              <th key={h} className="h-10 px-5 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="[&_td]:h-row [&_td]:px-5 [&_tr]:border-b [&_tr]:border-line [&_tr:last-child]:border-b-0">{children}</tbody>
      </table>
    </div>
  );
}

export default function TokensPage() {
  return (
    <>
      <PageHeader
        label="Tokens"
        title="One file sets the look."
        text="Every colour, size and radius in Plain is a CSS variable in styles/plain.css. Components read nothing else, so editing that file restyles all of them."
      />
      <Section>
        <TokenPlayground />
      </Section>

      <Section id="colour">
        <Heading title="Colour." detail="Light on :root, dark on .dark. The switch is one class." />
        <div className="mt-10 grid gap-8 [&>*]:min-w-0">
          {COLOURS.map((g) => (
            <div key={g.group}>
              <h3 className="mb-3 text-[14px] font-medium">{g.group}</h3>
              <Table head={["Token", "Light", "Dark", "Used for"]} cols={["22%", "20%", "20%", "38%"]}>
                {g.rows.map(([name, light, dark, use]) => (
                  <tr key={name}>
                    <td className="font-mono text-[12.5px]">{name}</td>
                    <td>
                      <Swatch value={light} />
                    </td>
                    <td>
                      <Swatch value={dark} />
                    </td>
                    <td className="text-[13.5px] text-ink-2">{use}</td>
                  </tr>
                ))}
              </Table>
            </div>
          ))}
        </div>
      </Section>

      <Section id="accent">
        <Heading title="Accent." detail="Two values per brand, one for each mode. With no data-brand, the accent is ink." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACCENTS.map(([name, l, d]) => (
            <div key={name} className="overflow-hidden rounded-card border border-line bg-surface shadow-card">
              <div className="grid h-24 grid-cols-2">
                <div className="grid place-items-center bg-white">
                  <span className="size-8 rounded-full" style={{ background: l }} />
                </div>
                <div className="grid place-items-center bg-black">
                  <span className="size-8 rounded-full" style={{ background: d }} />
                </div>
              </div>
              <div className="border-t border-line px-4 py-3.5">
                <p className="font-mono text-[12.5px]">data-brand=&quot;{name}&quot;</p>
                <p className="mt-1 font-mono text-[12px] text-ink-3">
                  {l} · {d}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-[64ch] text-[14.5px] leading-relaxed text-ink-2">
          Your own brand takes three lines: a <Code>[data-brand=&quot;acme&quot;]</Code> rule that sets <Code>--brand-l</Code>, <Code>--brand-d</Code> and{" "}
          <Code>--brand-ink-x</Code> (the text colour on top of it).
        </p>
      </Section>

      <Section id="size">
        <Heading title="Size and shape." detail="Density changes four values. Radii stay the same in both." />
        <div className="mt-10 grid gap-8 lg:grid-cols-2 [&>*]:min-w-0">
          <div>
            <h3 className="mb-3 text-[14px] font-medium">Density</h3>
            <Table head={["Token", "Comfortable", "Compact", "Used for"]} cols={["24%", "22%", "18%", "36%"]}>
              {SIZES.map(([name, c, k, use]) => (
                <tr key={name}>
                  <td className="font-mono text-[12.5px]">{name}</td>
                  <td className="font-mono text-[12.5px]">{c}</td>
                  <td className="font-mono text-[12.5px]">{k}</td>
                  <td className="text-[13.5px] text-ink-2">{use}</td>
                </tr>
              ))}
            </Table>
          </div>
          <div>
            <h3 className="mb-3 text-[14px] font-medium">Radius</h3>
            <Table head={["Token", "Value", "Used for"]} cols={["34%", "24%", "42%"]}>
              {RADII.map(([name, v, use]) => (
                <tr key={name}>
                  <td className="font-mono text-[12.5px]">{name}</td>
                  <td>
                    <span className="inline-flex items-center gap-2.5 font-mono text-[12.5px]">
                      <span aria-hidden className="size-5 border-t-2 border-l-2 border-ink-3" style={{ borderTopLeftRadius: v === "9999px" ? "12px" : v }} />
                      {v}
                    </span>
                  </td>
                  <td className="text-[13.5px] text-ink-2">{use}</td>
                </tr>
              ))}
            </Table>
          </div>
        </div>
      </Section>
      <Cta />
    </>
  );
}
