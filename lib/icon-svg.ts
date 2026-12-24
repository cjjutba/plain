/*
 * An icon as an SVG file, for people who don't use React. It reads the shapes
 * of the component, so the file and the component can't differ.
 */
import { Children, Fragment, isValidElement, type ReactNode } from "react";

import type { IconVariant } from "@/components/icons/icon";
import { drawingOf } from "@/components/docs/icon-outlines";
import type { IconName } from "@/lib/icons";

/* "strokeWidth" is "stroke-width" in a file. data-part is only for the motion. */
const attributes = (props: Record<string, unknown>) =>
  Object.entries(props)
    .filter(([name, value]) => name !== "children" && !name.startsWith("data-") && value !== undefined)
    .map(([name, value]) => ` ${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}="${String(value)}"`)
    .join("");

function shapes(node: ReactNode, indent: string): string {
  return Children.toArray(node)
    .map((child) => {
      if (!isValidElement<{ children?: ReactNode }>(child)) return "";
      const { type, props } = child;
      if (type === Fragment) return shapes(props.children, indent);
      if (typeof type !== "string") throw new Error("An icon is made of svg shapes only");
      const rest = attributes(props);
      /* A group that only moves its parts together has nothing to say in a file. */
      if (type === "g" && !rest) return shapes(props.children, indent);
      return props.children ? `${indent}<${type}${rest}>\n${shapes(props.children, `${indent}  `)}${indent}</${type}>\n` : `${indent}<${type}${rest} />\n`;
    })
    .join("");
}

/** At 24px, where the line is 1.25. See icon-frame.tsx. */
export const iconSvg = (name: IconName, style: IconVariant) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">\n${shapes(drawingOf(name, style).children, "  ")}</svg>\n`;

/** Only the shapes, for the search. It draws the svg around them itself. */
export const iconShapes = (name: IconName, style: IconVariant) => shapes(drawingOf(name, style).children, "").replaceAll("\n", "");
