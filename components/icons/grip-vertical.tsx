import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "dot", d: "M6.5 3.5a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z" },
  { part: "left", as: "dot", d: "M6.5 8a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z" },
  { part: "left", as: "dot", d: "M6.5 12.5a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z" },
  { part: "right", as: "dot", d: "M11.5 3.5a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
  { part: "right", as: "dot", d: "M11.5 8a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
  { part: "right", as: "dot", d: "M11.5 12.5a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z", stone: true },
]

/* The two rows slip past each other and spring back, like something being moved. */
const motion: IconMotion = {
  left: nudge(0, 1.1),
  right: nudge(0, -1.1),
}

function GripVerticalIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GripVerticalIcon }
