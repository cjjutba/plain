import { Icon, nudge, stretch, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M1.5 4.25h3.75" },
  { part: "right", as: "line", d: "M9.25 4.25h5.25" },
  { part: "low", as: "line", d: "M1.5 11.75H3" },
  { part: "one", as: "body", d: "M9.25 4.25a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true },
  { part: "two", as: "body", d: "M7 11.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", joined: true },
  { part: "mark", as: "body", d: "M11.75 8.5C12.23 10.59 12.66 11.02 14.75 11.5C12.66 11.98 12.23 12.41 11.75 14.5C11.27 12.41 10.84 11.98 8.75 11.5C10.84 11.02 11.27 10.59 11.75 8.5Z", stone: true },
]

/* The first knob is dragged along and the line goes with it. Then the second one. */
const motion: IconMotion = {
  left: stretch(1.4, "1.5px 4.25px"),
  right: stretch(0.714, "14.5px 4.25px"),
  one: nudge(1.5, 0),
  low: stretch(0.6, "1.5px 11.75px", { delay: 60 }),
  two: nudge(-0.6, 0, { delay: 60 }),
  mark: turn(90, "11.75px 11.5px"),
}

function FineTuneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FineTuneIcon }
