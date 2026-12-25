import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "track", as: "line", d: "M1.5 8h4.25M10.25 8h4.25" },
  { part: "knob", as: "body", d: "M10.75 8a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", stone: true },
]

/* It is dragged along. */
const motion: IconMotion = {
  track: settle(0.1),
  knob: nudge(1.2, 0),
}

function SliderIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SliderIcon }
