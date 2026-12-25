import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plane", as: "body", d: "M11.3 2.5c1-1 2-1.1 2.5-.6s.4 1.5-.6 2.5L11.3 6.3l1 5.1c.1.5 0 .9-.35 1.2l-.35.35c-.5.5-1.1.4-1.4-.25L8.4 9.2l-2 2 .15 1.35c.05.4-.05.75-.35 1-.45.4-.95.3-1.2-.2l-.9-1.7-1.75-.95c-.5-.25-.6-.75-.2-1.2.25-.3.6-.4 1-.35l1.4.15 2-2L3 5.45c-.65-.3-.75-.9-.25-1.4l.35-.35c.3-.35.7-.45 1.2-.35l5.1 1Z", stone: true },
]

/* It draws back, takes off and glides home. */
const motion: IconMotion = {
  plane: nudge(1.7, -1.7),
}

function PlaneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlaneIcon }
