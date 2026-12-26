import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M7.25 2.5h-3c-1.85 0-2.75.9-2.75 2.75v5.5c0 1.85.9 2.75 2.75 2.75h3Z", low: true },
  { part: "right", as: "body", d: "M9.75 2.5h2c1.85 0 2.75.9 2.75 2.75v5.5c0 1.85-.9 2.75-2.75 2.75h-2Z", stone: true },
]

/* The two sides part. */
const motion: IconMotion = {
  left: nudge(-0.5, 0),
  right: nudge(0.6, 0),
}

function SplitViewIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SplitViewIcon }
