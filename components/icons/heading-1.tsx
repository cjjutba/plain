import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M1.75 3v10M7.75 3v10M1.75 8h6" },
  { part: "mark", as: "line", d: "M10.5 8.4l2-1.4v6", stone: true },
]

/* The number steps in. */
const motion: IconMotion = {
  letter: settle(0.3),
  mark: nudge(0, -0.9),
}

function Heading1Icon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { Heading1Icon }
