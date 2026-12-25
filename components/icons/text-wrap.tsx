import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M1.5 3h13M1.5 13h4" },
  { part: "mark", as: "line", d: "M1.5 8h10.4c1.5 0 2.6 1 2.6 2.5S13.4 13 11.9 13H9", stone: true },
  { part: "mark", as: "line", d: "M10.6 15.1L8.95 13.45Q8.34 13 8.95 12.55L10.6 10.9", stone: true },
]

/* The line turns round. */
const motion: IconMotion = {
  lines: settle(0.2),
  mark: nudge(-0.8, 0),
}

function TextWrapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TextWrapIcon }
