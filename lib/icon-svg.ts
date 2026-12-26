/*
 * An icon as an SVG file, for people who don't use React. The same code paints
 * the file and the component, so they can't differ.
 */
import { Children, Fragment, isValidElement, type ReactNode } from "react";

import type { IconVariant } from "@/components/icons/icon";
import { paintIcon } from "@/components/icons/icon-styles";
import { drawingOf } from "@/components/docs/icon-outlines";
import { colourOf } from "@/lib/design-tokens";
import type { IconName } from "@/lib/icons";

/* "strokeWidth" is "stroke-width" in a file, but "maskUnits" stays as it is. data-part is only for the motion. */
const KEPT = ["maskUnits", "gradientUnits", "filterUnits", "stdDeviation"];
const attributes = (props: Record<string, unknown>) =>
  Object.entries(props)
    .filter(([name, value]) => name !== "children" && !name.startsWith("data-") && value !== undefined)
    .map(([name, value]) => ` ${KEPT.includes(name) ? name : name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}="${String(value)}"`)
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

/* The name of the icon keeps its masks apart from those of another one on the same page. */
const painted = (name: IconName, style: IconVariant) =>
  /* Nothing moves in a file, so all its shapes are one part. Then lines that are joined are one path and need no mask. */
  paintIcon(drawingOf(name).drawing.map((shape) => ({ ...shape, part: name })), style, 1, `${name}-${style}`);

/* A drawing program can't read a variable, so the accent is a real colour in a file. */
const VARIABLE = /var\((?:[^()]|\([^()]*\))*\)/g;

/** At 24px, with the accent of light mode. */
export const iconSvg = (name: IconName, style: IconVariant, accent = colourOf("--brand", "light")) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">\n${shapes(painted(name, style), "  ").replace(VARIABLE, accent)}</svg>\n`;

/** Only the shapes, for the search. It draws the svg around them itself. */
export const iconShapes = (name: IconName, style: IconVariant) => shapes(painted(name, style), "").replaceAll("\n", "");
