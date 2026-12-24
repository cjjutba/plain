import { DETAILS as actions } from "./actions";
import { DETAILS as code } from "./code";
import { DETAILS as display } from "./display";
import { DETAILS as displayMore } from "./display-more";
import { DETAILS as forms } from "./forms";
import { DETAILS as formsMore } from "./forms-more";
import { DETAILS as navigation } from "./navigation";
import { DETAILS as overlays } from "./overlays";
import type { Details } from "./types";

export type { Details, Example } from "./types";

const ALL: Record<string, Details> = { ...actions, ...forms, ...formsMore, ...overlays, ...navigation, ...display, ...displayMore, ...code };

/** The longer guide for one component, or undefined if it has none yet. */
export function componentDetails(name: string): Details | undefined {
  return ALL[name];
}
