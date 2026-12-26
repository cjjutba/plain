import { Icon, nudge, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sensor", as: "body", d: "M2 2.5h12c.35 0 .5.15.5.5v.75c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V3c0-.35.15-.5.5-.5Z", low: true },
  { part: "mark", as: "dot", d: "M8.75 4.35a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true, stone: true },
  { part: "near", as: "line", d: "M5.75 8.5c1.35.9 3.15.9 4.5 0" },
  { part: "far", as: "line", d: "M3.75 11.25c2.55 1.85 5.95 1.85 8.5 0" },
]

/* It notices you. */
const motion: IconMotion = {
  sensor: settle(0.2),
  mark: pop(1.35, "8px 4.35px"),
  near: nudge(0, 0.6, { delay: 60 }),
  far: nudge(0, 0.9, { delay: 130 }),
}

function MotionSensorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MotionSensorIcon }
