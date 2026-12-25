import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M1.75 3v10M7.75 3v10M1.75 8h6" },
  { part: "mark", as: "line", d: "M10.6 7h3.4l-2 2.35c1.4 0 2.25.65 2.25 1.8S13.4 13 12.25 13c-.95 0-1.6-.4-1.9-1.15", stone: true },
]

/* The number steps in. */
const motion: IconMotion = {
  letter: settle(0.3),
  mark: nudge(0, -0.9),
}

function Heading3Icon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { Heading3Icon }
