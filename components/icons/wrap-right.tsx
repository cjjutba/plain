import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "body", d: "M10.4 2.5h2.7c.87 0 1.4 .53 1.4 1.4v2.7c0 .87-.53 1.4-1.4 1.4h-2.7c-.87 0-1.4-.53-1.4-1.4v-2.7c0-.87 .53-1.4 1.4-1.4Z", stone: true },
  { part: "rows", as: "line", d: "M1.5 3h4.75M1.5 7.5h4.75M1.5 11h13M1.5 14.25h8" },
]

/* The words make room. */
const motion: IconMotion = {
  mark: nudge(0.6, 0),
  rows: nudge(-0.6, 0),
}

function WrapRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WrapRightIcon }
