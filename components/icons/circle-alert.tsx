import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M8 1.75c-4 0-6.25 2.25-6.25 6.25s2.25 6.25 6.25 6.25 6.25-2.25 6.25-6.25-2.25-6.25-6.25-6.25Z" },
  { part: "mark", as: "line", d: "M8 4.5v3.9", cut: true },
  { part: "dot", as: "dot", d: "M6.79 11.15a1.21 1.21 0 1 0 2.42 0a1.21 1.21 0 1 0 -2.41 0Z", cut: true, stone: true },
]

/* The mark shakes its head, less each time. */
const motion: IconMotion = {
  mark: swing(13, "8px 11px"),
  dot: pop(0.6, "8px 11.15px"),
}

function CircleAlertIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleAlertIcon }
