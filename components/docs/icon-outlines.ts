/*
 * Every icon taken apart on the server: its drawing and its motion. The icon
 * pages send these with the page, so the browser does not have to download the
 * code of every icon to show one. A drawing holds every style.
 */
import type { IconDrawing, IconMotion, IconProps } from "@/components/icons/icon";
import type { IconName } from "@/lib/icons";

import { DRAWINGS } from "./icon-drawings";

export type Outline = { drawing: IconDrawing; motion: IconMotion };

/* An icon file is a plain function that answers an <Icon>, with no hooks of its own. */
type Draw = (props: IconProps) => React.ReactElement<Outline>;

export function drawingOf(name: IconName): Outline {
  const { drawing, motion } = (DRAWINGS[name] as Draw)({}).props;
  return { drawing, motion };
}

/** Every icon, for the page that lists them. */
export const OUTLINES: Record<string, Outline> = Object.fromEntries((Object.keys(DRAWINGS) as IconName[]).map((name) => [name, drawingOf(name)]));
