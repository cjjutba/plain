/*
 * The tokens: contrast in both modes, and the CSS an app gets once Tailwind
 * has compiled them below the variables `shadcn init` writes.
 */
import { readFileSync } from "node:fs";

import { compile } from "tailwindcss";
import { expect, test } from "vitest";

import { cn } from "@/lib/utils";

const css = readFileSync("registry/plain/tokens.css", "utf8");
const split = css.indexOf("\n.dark {");
const MODES = { light: css.slice(css.indexOf(":root,\n.light {"), split), dark: css.slice(split) };

function hex(block: string, token: string): string {
  const value = block.match(new RegExp(`^\\s*--${token}:\\s*([^;]+);`, "m"))?.[1];
  const other = value?.match(/^var\(--([\w-]+)\)$/)?.[1];
  if (other) return hex(block, other);
  if (!value?.startsWith("#")) throw new Error(`--${token} is ${value}`);
  return value;
}

const channels = (colour: string) => [1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16));
const over = (colour: string, share: number, base: string) =>
  `#${channels(colour)
    .map((c, i) => Math.round(c * share + channels(base)[i] * (1 - share)).toString(16).padStart(2, "0"))
    .join("")}`;
function luminance(colour: string) {
  const [r, g, b] = channels(colour).map((c) => (c / 255 <= 0.04045 ? c / 255 / 12.92 : ((c / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a: string, b: string) {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
}

for (const [mode, block] of Object.entries(MODES)) {
  const c = (token: string) => hex(block, token);

  test(`${mode}: text people read is 4.5 to 1 on every surface`, () => {
    for (const text of ["ink", "ink-2"])
      for (const surface of ["page", "canvas", "surface", "fill", "hover", "raised", "field"]) expect(contrast(c(text), c(surface)), `${text} on ${surface}`).toBeGreaterThanOrEqual(4.5);
    for (const surface of ["page", "surface", "field"]) expect(contrast(c("ink-3"), c(surface)), `ink-3 on ${surface}`).toBeGreaterThanOrEqual(4.5);
  });

  test(`${mode}: state text is 4.5 to 1, on its own tint too`, () => {
    for (const state of ["ok", "warn", "danger"]) {
      for (const surface of ["page", "canvas", "surface", "hover"]) {
        expect(contrast(c(`${state}-ink`), c(surface)), `${state}-ink on ${surface}`).toBeGreaterThanOrEqual(4.5);
      }
      expect(contrast(c(`${state}-ink`), over(c(state), 0.14, c("surface"))), `${state}-ink on its tint`).toBeGreaterThanOrEqual(4.5);
    }
    expect(contrast("#ffffff", c("danger-fill")), "white on the solid red button").toBeGreaterThanOrEqual(4.5);
  });

  test(`${mode}: the accent is 4.5 to 1 as text, on its own tint and under its own text`, () => {
    for (const surface of ["page", "canvas", "surface", "fill", "hover", "raised", "field"]) expect(contrast(c("brand"), c(surface)), `brand on ${surface}`).toBeGreaterThanOrEqual(4.5);
    for (const surface of ["page", "surface"]) expect(contrast(c("brand"), over(c("brand"), 0.12, c(surface))), `brand on its tint on ${surface}`).toBeGreaterThanOrEqual(4.5);
    expect(contrast(c("brand-ink"), c("brand")), "brand-ink on brand").toBeGreaterThanOrEqual(4.5);
  });

  test(`${mode}: marks, control edges and the focus outline are 3 to 1`, () => {
    for (const mark of ["ok", "warn", "danger", "edge", "switch-off", "focus"])
      for (const surface of ["page", "surface"]) expect(contrast(c(mark), c(surface)), `${mark} on ${surface}`).toBeGreaterThanOrEqual(3);
  });

  test(`${mode}: the highlighted row and a fill can be told from a card`, () => {
    expect(contrast(c("hover"), c("surface"))).toBeGreaterThanOrEqual(1.2);
    /* The red row of a menu, with the share its class asks for. */
    const share = Number(readFileSync("components/ui/dropdown-menu.tsx", "utf8").match(/focus:bg-danger\/(\d+)/)![1]) / 100;
    const red = over(c("danger"), share, c("surface"));
    expect(contrast(red, c("surface")), "a highlighted red row").toBeGreaterThanOrEqual(1.2);
    expect(contrast(c("danger-ink"), red), "its text").toBeGreaterThanOrEqual(4.5);
    expect(contrast(c("fill"), c("surface"))).toBeGreaterThanOrEqual(1.12);
  });
}

async function build(classes: string[]) {
  const compiler = await compile(`@import "tailwindcss";\n${css}\n:root { --radius: 0.625rem; }`, {
    base: process.cwd(),
    loadStylesheet: async (id, base) => ({ path: id, base, content: readFileSync("node_modules/tailwindcss/index.css", "utf8") }),
  });
  return compiler.build(classes);
}

test("the radius in the token file wins over the one shadcn init writes below it", async () => {
  const out = await build(["rounded-lg"]);
  expect(out).toMatch(/:root:root\s*{\s*--radius: 10px/);
});

test("browser parts follow the mode", () => {
  expect(MODES.light).toContain("color-scheme: light;");
  expect(MODES.dark).toContain("color-scheme: dark;");
});

test("the names the components use compile", async () => {
  const out = await build(["h-(--control)", "rounded-(--card-radius)", "shadow-(--elev-pop)", "focus-ring", "has-[input:focus-visible]:focus-outline-inset", "text-danger-ink", "h-control", "rounded-card"]);
  expect(out).toContain("height: var(--control)");
  expect(out).toContain("border-radius: var(--card-radius)");
  expect(out).toContain("--tw-shadow: var(--elev-pop)");
  expect(out).toContain("outline: 2px solid var(--focus)");
  expect(out).toContain("color: var(--danger-ink)");
});

test("in forced colours only the highlighted row of a menu has an outline", async () => {
  const row = readFileSync("components/ui/dropdown-menu.tsx", "utf8").match(/const menuItemClasses =\s*"([^"]+)"/)![1].split(" ");
  expect(row).not.toContain("outline-hidden");
  expect(row).toContain("focus:outline-hidden");
  expect(await build(["focus:outline-hidden"])).toMatch(/:focus {[^}]*forced-colors: active[^}]*outline: 2px solid transparent/);
});

test("className wins over the height, corners and shadow of a component", () => {
  expect(cn("h-(--control)", "h-9")).toBe("h-9");
  expect(cn("size-(--control)", "size-9")).toBe("size-9");
  expect(cn("rounded-full", "rounded-lg")).toBe("rounded-lg");
  expect(cn("rounded-(--card-radius)", "rounded-lg")).toBe("rounded-lg");
  expect(cn("shadow-(--elev-pop)", "shadow-lg")).toBe("shadow-lg");
});
