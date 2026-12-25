import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M6 2.2c-1.75 0-2.5.85-2.5 2.6v1C3.5 7.2 2.9 8 1.6 8c1.3 0 1.9.8 1.9 2.2v1c0 1.75.75 2.6 2.5 2.6" },
  { part: "right", as: "line", d: "M10 2.2c1.75 0 2.5.85 2.5 2.6v1c0 1.4.6 2.2 1.9 2.2-1.3 0-1.9.8-1.9 2.2v1c0 1.75-.75 2.6-2.5 2.6" },
  { part: "stone", as: "dot", d: "M6.8 8a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z", stone: true },
]

/* The braces squeeze together and spring apart, and the stone between them gives. */
const motion: IconMotion = {
  left: nudge(-0.9, 0),
  right: nudge(0.9, 0),
  stone: pop(0.5),
}

function BracesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BracesIcon }
