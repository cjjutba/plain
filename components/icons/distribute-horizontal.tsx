import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "edges", as: "line", d: "M1.75 1.5l0 13M14.25 1.5l0 13" },
  { part: "mark", as: "body", d: "M7.4 3.5l1.2 0c.87 0 1.4 .53 1.4 1.4l0 6.2c0 .87-.53 1.4-1.4 1.4l-1.2 0c-.87 0-1.4-.53-1.4-1.4l0-6.2c0-.87 .53-1.4 1.4-1.4Z", stone: true },
]

/* It finds the middle. */
const motion: IconMotion = {
  edges: settle(0.1),
  mark: nudge(1.4, 0),
}

function DistributeHorizontalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DistributeHorizontalIcon }
