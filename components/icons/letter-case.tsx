import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M1.25 12L4.1 4h.5l2.85 8M2.2 9.5h4.3" },
  { part: "two", as: "line", d: "M14.5 9.25a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0ZM14.5 6.5V12", stone: true },
]

/* One goes up, one goes down. */
const motion: IconMotion = {
  one: nudge(0, -0.8),
  two: nudge(0, 0.6),
}

function LetterCaseIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LetterCaseIcon }
