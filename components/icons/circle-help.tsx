import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M8 1.75c-4 0-6.25 2.25-6.25 6.25s2.25 6.25 6.25 6.25 6.25-2.25 6.25-6.25-2.25-6.25-6.25-6.25Z" },
  { part: "mark", as: "line", d: "M6.1 6.2c.2-1.1.9-1.7 1.95-1.7 1.1 0 1.9.7 1.9 1.7 0 1.3-1.95 1.5-1.95 2.75", cut: true },
  { part: "dot", as: "dot", d: "M6.85 11.4a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z", cut: true, stone: true },
]

/* The question mark tilts its head, waits, and tilts it the other way. */
const motion: IconMotion = {
  mark: swing(15, "8px 9px"),
  dot: pop(0.6, "8px 11.4px"),
}

function CircleHelpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleHelpIcon }
