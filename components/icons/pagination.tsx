import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M3.5 5.5L1.75 8l1.75 2.5" },
  { part: "mark", as: "body", d: "M6.9 5.5h2.2c.87 0 1.4 .53 1.4 1.4v2.2c0 .87-.53 1.4-1.4 1.4h-2.2c-.87 0-1.4-.53-1.4-1.4v-2.2c0-.87 .53-1.4 1.4-1.4Z", stone: true },
  { part: "right", as: "line", d: "M12.5 5.5L14.25 8l-1.75 2.5" },
]

/* It goes to the next page. */
const motion: IconMotion = {
  left: nudge(-0.7, 0),
  mark: settle(0.4),
  right: nudge(0.7, 0),
}

function PaginationIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PaginationIcon }
