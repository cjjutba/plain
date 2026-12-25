import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "edge", as: "line", d: "M1.5 14.25l13 0" },
  { part: "one", as: "body", d: "M3 10.65l0-7.8c0-.68 .42-1.1 1.1-1.1l1.3 0c.68 0 1.1 .42 1.1 1.1l0 7.8c0 .68-.42 1.1-1.1 1.1l-1.3 0c-.68 0-1.1-.42-1.1-1.1Z", low: true },
  { part: "mark", as: "body", d: "M9.5 10.65l0-3.8c0-.68 .42-1.1 1.1-1.1l1.3 0c.68 0 1.1 .42 1.1 1.1l0 3.8c0 .68-.42 1.1-1.1 1.1l-1.3 0c-.68 0-1.1-.42-1.1-1.1Z", stone: true },
]

/* They line up at the bottom. */
const motion: IconMotion = {
  edge: settle(0.1),
  one: nudge(0, 0.9),
  mark: nudge(0, 0.9),
}

function AlignObjectsBottomIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlignObjectsBottomIcon }
