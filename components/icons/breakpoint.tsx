import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M8.5 8h6M1.5 3.5h9.5M1.5 12.5h11.5" },
  { part: "dot", as: "dot", d: "M6 8a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", stone: true },
]

/* The line lights up. */
const motion: IconMotion = {
  lines: settle(0.2),
  dot: beat("4px 8px"),
}

function BreakpointIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BreakpointIcon }
