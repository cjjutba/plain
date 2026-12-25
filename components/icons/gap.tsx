import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M2.9 2.5h1.2c.87 0 1.4 .53 1.4 1.4v8.2c0 .87-.53 1.4-1.4 1.4h-1.2c-.87 0-1.4-.53-1.4-1.4v-8.2c0-.87 .53-1.4 1.4-1.4Z", low: true },
  { part: "right", as: "body", d: "M11.9 2.5h1.2c.87 0 1.4 .53 1.4 1.4v8.2c0 .87-.53 1.4-1.4 1.4h-1.2c-.87 0-1.4-.53-1.4-1.4v-8.2c0-.87 .53-1.4 1.4-1.4Z", low: true },
  { part: "mark", as: "line", d: "M8 5v6", stone: true },
]

/* The items move apart. */
const motion: IconMotion = {
  left: nudge(-0.6, 0),
  right: nudge(0.6, 0),
  mark: stretchY(0.6),
}

function GapIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GapIcon }
