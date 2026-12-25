import { Icon, pop, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sign", as: "body", d: "M5.7 3.2c1.2-2 3.4-2 4.6 0l3.45 5.9c1.25 2.2.05 4.4-2.4 4.4H4.65c-2.45 0-3.65-2.2-2.4-4.4Z" },
  { part: "mark", as: "line", d: "M8 5.1v3", cut: true },
  { part: "dot", as: "dot", d: "M6.79 10.8a1.21 1.21 0 1 0 2.42 0a1.21 1.21 0 1 0 -2.41 0Z", cut: true, stone: true },
]

/* The mark shakes its head, less each time. */
const motion: IconMotion = {
  mark: swing(14, "8px 10.5px"),
  dot: pop(0.6, "8px 10.8px"),
  sign: settle(0.3),
}

function TriangleAlertIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TriangleAlertIcon }
