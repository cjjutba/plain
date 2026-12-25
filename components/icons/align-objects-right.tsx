import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "edge", as: "line", d: "M14.25 14.5l0-13" },
  { part: "one", as: "body", d: "M10.65 13l-7.8 0c-.68 0-1.1-.42-1.1-1.1l0-1.3c0-.68 .42-1.1 1.1-1.1l7.8 0c.68 0 1.1 .42 1.1 1.1l0 1.3c0 .68-.42 1.1-1.1 1.1Z", low: true },
  { part: "mark", as: "body", d: "M10.65 6.5l-3.8 0c-.68 0-1.1-.42-1.1-1.1l0-1.3c0-.68 .42-1.1 1.1-1.1l3.8 0c.68 0 1.1 .42 1.1 1.1l0 1.3c0 .68-.42 1.1-1.1 1.1Z", stone: true },
]

/* They line up on the right. */
const motion: IconMotion = {
  edge: settle(0.1),
  one: nudge(0.9, 0),
  mark: nudge(0.9, 0),
}

function AlignObjectsRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlignObjectsRightIcon }
