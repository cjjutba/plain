/*
 * registry.json, read the way the shadcn CLI reads it: which files an item
 * writes, which npm packages it installs and which other items it brings.
 *
 * Server only, because the file is large.
 */
import registry from "@/registry.json";

type RegistryItem = {
  name: string;
  type: string;
  title: string;
  description: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files?: { path: string; type: string; target?: string }[];
};

const ITEMS = new Map((registry.items as RegistryItem[]).map((i) => [i.name, i]));

export type Kind = "component" | "block" | "screen" | "icon" | "helper" | "tokens";

export const findItem = (name: string) => ITEMS.get(name);

export function kindOf(name: string): Kind | undefined {
  const item = ITEMS.get(name);
  if (!item) return undefined;
  if (name === "tokens") return "tokens";
  if (name === "icons" || name === "icon" || name.startsWith("icon-")) return "icon";
  if (item.type === "registry:ui") return "component";
  if (item.type === "registry:lib") return "helper";
  return name.endsWith("-screen") ? "screen" : "block";
}

/** Where the files of one item are in this repo. */
export const sourcesOf = (name: string) => (ITEMS.get(name)?.files ?? []).map((f) => f.path);

/** Where the CLI writes them, in a project with shadcn's usual folders. */
export const filesOf = (name: string) => (ITEMS.get(name)?.files ?? []).map((f) => f.target?.replace(/^~\/|^@(?=(?:components|lib|hooks|ui)\/)/, "") ?? f.path);

/** npm packages with the range the CLI asks for, such as radix-ui@^1. */
export const packagesOf = (name: string) => ITEMS.get(name)?.dependencies ?? [];

/** radix-ui@^1 is radix-ui, and @base-ui/react@^1 is @base-ui/react. */
export const packageName = (spec: string) => spec.replace(/(?!^)@.*$/, "");

/** The Plain items one item asks for by name. */
export const partsOf = (name: string) => (ITEMS.get(name)?.registryDependencies ?? []).filter((d) => d.startsWith("@plain/")).map((d) => d.slice("@plain/".length));

/** Everything that asks for an item by name. The bundle of all icons is not a use of one. */
export const usersOf = (name: string) => [...ITEMS.values()].filter((i) => i.name !== "icons" && i.registryDependencies?.includes(`@plain/${name}`)).map((i) => i.name);

/** Every item that lands when these are added: themselves, then all they bring. */
export function landing(names: string[]) {
  const all = new Set<string>();
  const walk = (name: string) => {
    if (all.has(name) || !ITEMS.has(name)) return;
    all.add(name);
    partsOf(name).forEach(walk);
  };
  names.forEach(walk);
  return [...all];
}
