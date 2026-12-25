import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M1.75 3v10M7.75 3v10M1.75 8h6" },
  { part: "mark", as: "line", d: "M13.25 13V7l-3 4.25h4", stone: true },
]

/* The number steps in. */
const motion: IconMotion = {
  letter: settle(0.3),
  mark: nudge(0, -0.9),
}

function Heading4Icon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { Heading4Icon }
