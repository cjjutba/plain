import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "dot", d: "M4.3 3.25a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z" },
  { part: "left", as: "dot", d: "M4.3 8a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z" },
  { part: "left", as: "dot", d: "M4.3 12.75a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z" },
  { part: "right", as: "dot", d: "M9.3 3.25a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z", stone: true },
  { part: "right", as: "dot", d: "M9.3 8a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z", stone: true },
  { part: "right", as: "dot", d: "M9.3 12.75a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z", stone: true },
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
