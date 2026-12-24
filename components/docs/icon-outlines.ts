/*
 * Every icon taken apart on the server: its motion and its shapes, in one
 * style. The icon pages send these with the page, so the browser does not have
 * to download the code of every icon, in every style, to show one.
 */
import type { Icon, IconProps, IconVariant } from "@/components/icons/icon";
import { ICON_STYLE, type IconName } from "@/lib/icons";

import { DRAWINGS } from "./icon-drawings";

export type Outline = Pick<React.ComponentProps<typeof Icon>, "motion" | "children">;

/* An icon file is a plain function that answers an <Icon>, with no hooks of its own. */
type Draw = (props: IconProps) => React.ReactElement<Outline>;

export function drawingOf(name: IconName, variant: IconVariant): Outline {
  const { motion, children } = (DRAWINGS[name] as Draw)({ variant }).props;
  return { motion, children };
}

/** Every icon in the default style, for the page that lists them. */
export const OUTLINES: Record<string, Outline> = Object.fromEntries((Object.keys(DRAWINGS) as IconName[]).map((name) => [name, drawingOf(name, ICON_STYLE)]));

/** The solid drawings of the sidebar on that page, where the selected item turns solid. */
export const SELECTED: Record<string, Outline> = Object.fromEntries((["inbox", "search", "folder", "bell", "settings"] as const).map((name) => [name, drawingOf(name, "solid")]));
