import { Icon, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "mark", as: "line", d: "M8 4.75V8.5", cut: true },
  { part: "dot", as: "dot", d: "M8.75 11.1a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true, stone: true },
]

/* The mark shakes its head, less each time. */
const motion: IconMotion = {
  mark: swing(13, "8px 11px"),
  dot: pop(0.6, "8px 11.15px"),
  ring: pop(0.95),
}

function CircleAlertIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleAlertIcon }
