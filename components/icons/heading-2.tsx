import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M1.75 3v10M7.75 3v10M1.75 8h6" },
  { part: "mark", as: "line", d: "M10.5 8.6c.1-1.05.8-1.6 1.85-1.6 1.1 0 1.85.6 1.85 1.6 0 1.6-2.7 2.2-3.7 4.4h3.75", stone: true },
]

/* The number steps in. */
const motion: IconMotion = {
  letter: settle(0.3),
  mark: nudge(0, -0.9),
}

function Heading2Icon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { Heading2Icon }
