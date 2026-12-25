import { Icon, nudge, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M1.5 4.25h3.75M9.25 4.25h5.25M1.5 11.75H3" },
  { part: "one", as: "body", d: "M9.25 4.25a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z" },
  { part: "two", as: "body", d: "M7 11.75a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z" },
  { part: "mark", as: "body", d: "M11.75 8.5C12.23 10.59 12.66 11.02 14.75 11.5C12.66 11.98 12.23 12.41 11.75 14.5C11.27 12.41 10.84 11.98 8.75 11.5C10.84 11.02 11.27 10.59 11.75 8.5Z", stone: true },
]

/* The model is set just so. */
const motion: IconMotion = {
  lines: settle(0.2),
  one: nudge(1.5, 0),
  two: nudge(-1, 0),
  mark: turn(90, "11.75px 11.5px"),
}

function FineTuneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FineTuneIcon }
