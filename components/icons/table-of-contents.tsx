import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M1.75 3h8.5M1.75 6.35h8.5M1.75 9.7h8.5M1.75 13h8.5" },
  { part: "mark", as: "line", d: "M14 3v.1M14 6.35v.1M14 9.7v.1M14 13v.1", stone: true },
]

/* The place moves down. */
const motion: IconMotion = {
  lines: settle(0.2),
  mark: nudge(0, 0.8),
}

function TableOfContentsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TableOfContentsIcon }
