/*
 * The outline of every icon, taken apart on the server: its motion and its
 * shapes. The icons page sends these with the page, so the browser does not
 * have to download the code of every icon, in both styles, to show one style.
 */
import type { Icon, IconProps } from "@/components/icons/icon";

import { DRAWINGS } from "./icon-drawings";

export type Outline = Pick<React.ComponentProps<typeof Icon>, "motion" | "children">;

/* An icon file is a plain function that answers an <Icon>, with no hooks of its own. */
type Draw = (props: IconProps) => React.ReactElement<Outline>;

export const OUTLINES: Record<string, Outline> = Object.fromEntries(
  Object.entries(DRAWINGS).map(([name, draw]) => {
    const { motion, children } = (draw as Draw)({ variant: "outline" }).props;
    return [name, { motion, children }];
  }),
);
