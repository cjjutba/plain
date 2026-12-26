import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "before", as: "line", d: "M1.5 8h3.65" },
  { part: "after", as: "line", d: "M10.85 8h3.65" },
  { part: "knob", as: "body", d: "M10.75 8a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", joined: true, stone: true },
]

/* It is dragged along, and the line goes with it. */
const motion: IconMotion = {
  before: stretch(1.33, "1.5px 8px"),
  knob: nudge(1.2, 0),
  after: stretch(0.67, "14.5px 8px"),
}

function SliderIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SliderIcon }
