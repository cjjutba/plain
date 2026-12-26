import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "scale", as: "body", d: "M4.75 1.5h6.5c2.02 0 3.25 1.24 3.25 3.25v6.5c0 2.02-1.24 3.25-3.25 3.25h-6.5c-2.01 0-3.25-1.24-3.25-3.25v-6.5c0-2.01 1.24-3.25 3.25-3.25Z", low: true },
  { part: "dial", as: "line", d: "M4.6 7.75a3.5 3.5 0 0 1 6.8 0Z", cut: true, joined: true },
  { part: "needle", as: "line", d: "M8 7.5l.9-1.5", cut: true, stone: true },
]

/* The needle swings and settles. */
const resting = settle(0.4)
const motion: IconMotion = {
  scale: resting,
  dial: resting,
  needle: [resting, swing(28, "8px 7.6px")],
}

function BathroomScaleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BathroomScaleIcon }
