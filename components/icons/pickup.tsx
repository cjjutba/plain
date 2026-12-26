import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "truck", as: "body", d: "M5.25 7.5V5.4c0-.95.45-1.4 1.4-1.4h2.6c.65 0 1.1.25 1.45.8l1.55 2.45 1.4.4c.6.2.85.5.85 1.1v2.75c0 .35-.15.5-.5.5H2c-.35 0-.5-.15-.5-.5V8c0-.35.15-.5.5-.5Z", low: true, joined: true },
  { part: "door", as: "line", d: "M5.5 7.5h6.25M8.5 4.25V7.25", cut: true },
  { part: "wheels", as: "body", d: "M6.2 12.1a1.7 1.7 0 1 1 -3.4 0a1.7 1.7 0 1 1 3.4 0Z", over: true, stone: true },
  { part: "wheels", as: "body", d: "M13.2 12.1a1.7 1.7 0 1 1 -3.4 0a1.7 1.7 0 1 1 3.4 0Z", over: true, stone: true },
]

/* It bounces over a bump. */
const motion: IconMotion = {
  truck: nudge(0, -0.7),
  door: nudge(0, -0.7),
  wheels: settle(0.2),
}

function PickupIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PickupIcon }
