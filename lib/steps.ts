import { readFileSync } from "node:fs";
import { join } from "node:path";

/** The ids of the steps of a free screen, in order, from the type in its file: "PillAuthStep". Empty for a screen that is not a flow. */
export function stepsOf(name: string): string[] {
  const code = readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), `components/screens/${name}.tsx`), "utf8");
  return code.match(/^type \w+(?:Auth|Onboarding)Step =((?:\s*\|?\s*"[\w-]+")+)/m)?.[1].match(/[\w-]+(?=")/g) ?? [];
}

const SPELLED: Record<string, string> = { sso: "SSO" };

/** "new-password" as a label: "New password". */
export function stepLabel(id: string) {
  const words = SPELLED[id] ?? id.replaceAll("-", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}
