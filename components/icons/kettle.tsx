import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M3.75 5C3.9 2.75 5.1 1.5 7.25 1.5S10.6 2.75 10.75 5", stone: true },
  { part: "spout", as: "body", d: "M10.9 8.75l2.1-2.6c.35-.45.7-.6 1.2-.6.65 0 .85.5.5 1l-2.95 4.2Z", low: true },
  { part: "kettle", as: "body", d: "M4.4 5h5.7c.75 0 1.2.35 1.4 1.1l1.35 5.15c.55 2.1-.4 3.25-2.5 3.25h-6.2c-2.1 0-3.05-1.15-2.5-3.25L3 6.1C3.2 5.35 3.65 5 4.4 5Z", over: true },
  { part: "level", as: "line", d: "M4.75 10.75h5", cut: true },
]

/* It tips to pour. */
const motion: IconMotion = {
  handle: swing(8, "7px 14px"),
  spout: swing(8, "7px 14px"),
  kettle: swing(8, "7px 14px"),
  level: swing(8, "7px 14px"),
}

function KettleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KettleIcon }
