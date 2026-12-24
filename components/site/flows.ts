import { readFileSync } from "node:fs";
import { join } from "node:path";

import type { Mode } from "@/lib/look";
import { screensIn, type Screen } from "@/lib/screens";

/*
 * What the home page says about each auth flow. All of it is read from the
 * flow's own file at build time: the steps from its step type, the colours
 * and the font from the `look` at the top. A flow added to lib/screens.ts
 * shows up on the page with nothing to write here.
 */
export type Flow = {
  name: string;
  /** "Pill auth" without the "auth", because every flow on the page is one. */
  title: string;
  description: string;
  /** The mode it is shown in first. */
  mode: Mode;
  /** The ids of its steps, in order. */
  steps: string[];
  /** Lines in the file you get. */
  lines: number;
  font: string;
  /** The colours it is drawn in, in each mode. */
  colours: Record<Mode, Colours>;
};

type Colours = { page: string; surface: string; ink: string; brand: string };

const FALLBACK: Colours = { page: "var(--page)", surface: "var(--surface)", ink: "var(--ink)", brand: "var(--brand)" };

const codeOf = (name: string) => readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), `components/screens/${name}.tsx`), "utf8");
/* The steps are the names in the type a flow ends its own name with: "PillAuthStep". */
const stepsIn = (code: string): string[] => code.match(/^type \w+(?:Auth|Onboarding)Step =((?:\s*\|?\s*"[\w-]+")+)/m)?.[1].match(/[\w-]+(?=")/g) ?? [];

/** The ids of the steps of a free screen, in order. Empty for a screen that is not a flow. */
export const stepsOf = (name: string) => stepsIn(codeOf(name));

function read(screen: Screen): Flow {
  const code = codeOf(screen.name);
  const look = code.match(/^const look = \[([\s\S]*?)^\]/m)?.[1] ?? "";

  const set: Record<Mode, Record<string, string>> = { light: {}, dark: {} };
  for (const [, dark, token, value] of look.matchAll(/(dark:)?\[--([\w-]+):([^\]]+)\]/g)) set[dark ? "dark" : "light"][token] = value.replaceAll("_", " ");

  /* A token with no dark value keeps its light one, and one token can point at another. */
  const colour = (mode: Mode, token: keyof Colours): string => {
    const value = (mode === "dark" ? set.dark[token] : undefined) ?? set.light[token];
    const other = value?.match(/^var\(--([\w-]+)\)$/)?.[1];
    return (other && other in FALLBACK ? colour(mode, other as keyof Colours) : value) ?? FALLBACK[token];
  };
  const colours = (mode: Mode): Colours => ({ page: colour(mode, "page"), surface: colour(mode, "surface"), ink: colour(mode, "ink"), brand: colour(mode, "brand") });

  const font = look.match(/font-\['([\w]+?)_Variable'/)?.[1] ?? look.match(/font-family:'([\w]+?)_Variable'/)?.[1];
  const steps = stepsIn(code);

  return {
    name: screen.name,
    title: screen.title.replace(/ auth$/, ""),
    description: screen.description,
    mode: screen.mode ?? "dark",
    steps,
    lines: code.trimEnd().split("\n").length,
    font: font?.replaceAll("_", " ") ?? "the system font",
    colours: { light: colours("light"), dark: colours("dark") },
  };
}

export const flows = () => screensIn("auth").map(read);

const SPELLED: Record<string, string> = { sso: "SSO" };

/** "new-password" as a label: "New password". */
export function stepLabel(id: string) {
  const words = SPELLED[id] ?? id.replaceAll("-", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}
