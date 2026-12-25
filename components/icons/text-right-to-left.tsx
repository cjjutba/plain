import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M12.5 1.75H6.25a2.75 2.75 0 0 0 0 5.5H7.5M7.5 1.75v8M10.75 1.75v8" },
  { part: "mark", as: "line", d: "M14 13H2.25", stone: true },
  { part: "mark", as: "line", d: "M3.75 15L2.2 13.45Q1.59 13 2.2 12.55L3.75 11", stone: true },
]

/* It is read from the right. */
const motion: IconMotion = {
  letter: settle(0.2),
  mark: nudge(-0.9, 0),
}

function TextRightToLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TextRightToLeftIcon }
