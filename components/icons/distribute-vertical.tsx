import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "edges", as: "line", d: "M14.5 1.75l-13 0M14.5 14.25l-13 0" },
  { part: "mark", as: "body", d: "M12.5 7.4l0 1.2c0 .87-.53 1.4-1.4 1.4l-6.2 0c-.87 0-1.4-.53-1.4-1.4l0-1.2c0-.87 .53-1.4 1.4-1.4l6.2 0c.87 0 1.4 .53 1.4 1.4Z", stone: true },
]

/* It finds the middle. */
const motion: IconMotion = {
  edges: settle(0.1),
  mark: nudge(0, 1.4),
}

function DistributeVerticalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DistributeVerticalIcon }
