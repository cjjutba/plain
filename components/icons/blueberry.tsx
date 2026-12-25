import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "body", d: "M9.5 10.25a4 4 0 1 1 -8 0a4 4 0 1 1 8 0Z", low: true },
  { part: "top", as: "line", d: "M4.4 9.4l1 .75 1-.75M5.4 10.2v1.1", cut: true },
  { part: "two", as: "body", d: "M14.5 5.4a3.6 3.6 0 1 1 -7.2 0a3.6 3.6 0 1 1 7.2 0Z", over: true, stone: true },
  { part: "crown", as: "line", d: "M9.9 4.6l1 .75 1-.75M10.9 5.4v1.1", cut: true },
]

/* They roll together. */
const motion: IconMotion = {
  one: nudge(0.5, -0.5),
  top: nudge(0.5, -0.5),
  two: nudge(-0.5, 0.5),
  crown: nudge(-0.5, 0.5),
}

function BlueberryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BlueberryIcon }
