import { existsSync } from "node:fs";
import { join, resolve } from "node:path";

/** Where the screens and products of Plain Pro are on this computer: next to this repository, PLAIN_PRO_DIR, or the folder given. Only the scripts use it. */
export function proFolder(given?: string) {
  const root = resolve(given ?? process.env.PLAIN_PRO_DIR ?? "../plain-pro");
  /* They are an app of their own in kit/. The root is the starter app. */
  const kit = join(root, "kit");
  return existsSync(kit) ? kit : root;
}
