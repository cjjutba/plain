/* A screen comes in one file, and what lands in an app is the same as when each part came alone. */
import { readFileSync } from "node:fs";

import { expect, test } from "vitest";

import nextConfig from "@/next.config";
import { landing } from "@/lib/registry";
import { SCREENS } from "@/lib/screens";
import { wholeScreen, type RegistryFile } from "@/lib/whole-screen";

const read = (name: string): RegistryFile => JSON.parse(readFileSync(`public/r/${name}.json`, "utf8"));
const written = (items: RegistryFile[]) => Object.fromEntries(items.flatMap((item) => item.files ?? []).map(({ path, target, type, content }) => [target ?? path, { type, content }]));
const all = (items: RegistryFile[], key: "dependencies" | "registryDependencies") => [...new Set(items.flatMap((item) => item[key] ?? []))].sort();

test.each(SCREENS.map((screen) => screen.name))("%s brings the same files and packages in one request", (name) => {
  /* The tokens come on their own, because their note has to show once. */
  const parts = landing([name]).filter((part) => part !== "tokens").map(read);
  const whole = wholeScreen(name);
  expect(written([whole])).toEqual(written(parts));
  expect(whole.files).toHaveLength(Object.keys(written(parts)).length);
  expect(all([whole], "dependencies")).toEqual(all(parts, "dependencies"));
  /* What is not Plain's, such as utils, still comes from shadcn. */
  expect(all([whole], "registryDependencies")).toEqual(["@plain/tokens", "utils"]);
  expect({ ...whole, files: 0, dependencies: 0, registryDependencies: 0 }).toEqual({ ...read(name), files: 0, dependencies: 0, registryDependencies: 0 });
});

test("a part with something a screen can't take over is still asked for", () => {
  const items: Record<string, RegistryFile & { css?: object }> = {
    "a-screen": { name: "a-screen", registryDependencies: ["@plain/moving", "@plain/still"], files: [{ path: "a.tsx", type: "registry:component" }] },
    moving: { name: "moving", css: { "@keyframes x": {} }, registryDependencies: ["@plain/still"], files: [{ path: "moving.tsx", type: "registry:ui" }] },
    /* Two parts that need each other don't go round for ever. */
    still: { name: "still", registryDependencies: ["@plain/other", "utils"], files: [{ path: "still.tsx", type: "registry:ui" }] },
    other: { name: "other", registryDependencies: ["@plain/still", "utils"], files: [{ path: "other.tsx", type: "registry:ui" }] },
  };
  const whole = wholeScreen("a-screen", (name) => items[name]);
  expect(whole.registryDependencies).toEqual(["@plain/moving", "utils"]);
  expect(whole.files!.map((file) => file.path)).toEqual(["other.tsx", "still.tsx", "a.tsx"]);
});

test("the address of a screen gives the whole file, and every other address its own", async () => {
  const rewrites = await nextConfig.rewrites!();
  if (Array.isArray(rewrites)) throw new Error("public/r has a file with the name of each screen, so its rewrite has to be in beforeFiles");
  const { source, destination } = rewrites.beforeFiles!.find((rule) => rule.source.startsWith("/r/"))!;
  expect(destination).toBe("/api/registry/:name");
  const pattern = new RegExp(`^${source.replace(/:name(\(.+\))\.json$/, "$1\\.json")}$`);
  for (const { name } of SCREENS) expect(pattern.exec(`/r/${name}.json`)?.[1]).toBe(name);
  for (const { name } of JSON.parse(readFileSync("registry.json", "utf8")).items) if (!SCREENS.some((screen) => screen.name === name)) expect(pattern.test(`/r/${name}.json`), name).toBe(false);
  expect(pattern.test("/r/registry.json")).toBe(false);
});
