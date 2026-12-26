import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "line", d: "M3.25 13.75V3.5C3.25 2.2 4.6 1.4 5.75 2.25c2 1.45 4.6 1.9 6.25 1 1.25-.7 2 .5 1.4 1.75-1.9 3.75-4.25 6.5-7.65 8.75" },
  { part: "strings", as: "line", d: "M6 4.75v6.5M8.5 5.75v3.6", stone: true },
  { part: "foot", as: "line", d: "M2 14h5", joined: true },
]

/* The strings are plucked. */
const motion: IconMotion = {
  frame: settle(0.2),
  strings: jiggle(6, "7px 8px"),
  foot: settle(0.1),
}

function HarpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HarpIcon }
