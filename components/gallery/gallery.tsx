"use client";

import Link from "next/link";

import { ModeHotkey, Seg, useLook } from "@/components/site/look";
import { BRANDS } from "@/lib/look";
import { ComponentSections } from "./components";
import { TokenSections } from "./tokens";

const JUMPS = [
  ["colour", "Colour"],
  ["type", "Type"],
  ["shape", "Shape"],
  ["components", "Components"],
];

/*
 * The switches share the site's saved look (lib/look.ts), which lives on
 * <html> so menus, selects, tooltips and dialogs portalled to <body> follow it.
 */
export function Gallery() {
  const { mode, brand, density, setMode, setBrand, setDensity } = useLook();

  return (
    <div className="min-h-screen bg-page text-ink">
      <ModeHotkey />
      <div className="sticky top-0 z-40 border-b border-line bg-page/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-5 gap-y-2 px-[max(4vw,16px)] py-2.5">
          <Link href="/" className="mr-2 text-[15px] font-semibold tracking-[-0.01em]">
            Plain
          </Link>
          <nav className="mr-auto flex gap-1">
            {JUMPS.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="rounded-pill px-2.5 py-1 text-[13px] text-ink-2 hover:bg-hover hover:text-ink">
                {label}
              </a>
            ))}
          </nav>
          <Seg label="Mode" value={mode} onChange={setMode} options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} />
          <Seg label="Accent" value={brand} onChange={setBrand} options={BRANDS} />
          <Seg
            label="Density"
            value={density}
            onChange={setDensity}
            options={[{ value: "comfortable", label: "Comfortable" }, { value: "compact", label: "Compact" }]}
          />
        </div>
      </div>

      <div className="mx-auto max-w-[1180px] px-[max(4vw,16px)] pb-24">
        <header className="pt-14 pb-10">
          <h1 className="text-[40px] leading-none font-semibold tracking-[-0.025em]">Plain</h1>
          <p className="mt-3 max-w-[60ch] text-ink-2">
            Tokens and components for the kit. Colours and sizes come from registry/plain/tokens.css, components from
            components/ui. Use the switches above to check each one in both modes, with an accent and in compact density.
          </p>
        </header>

        <TokenSections deps={[mode, brand, density]} />
        <ComponentSections />
      </div>
    </div>
  );
}
