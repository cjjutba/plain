import { Icon, pop, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sign", as: "body", d: "M8 1.75C8.75 1.75 9.35 2.1 9.75 2.8L14 10.3C14.9 11.9 13.9 13.5 12.1 13.5L8 13.5L3.9 13.5C2.1 13.5 1.1 11.9 2 10.3L6.25 2.8C6.65 2.1 7.25 1.75 8 1.75Z", low: true },
  { part: "mark", as: "line", d: "M8 5.5v3", cut: true },
  { part: "dot", as: "dot", d: "M8.75 11a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true, stone: true },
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
