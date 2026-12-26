import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "line", d: "M5 12.75h4.6c.2-1.9 1.4-3.2 3.1-3.5L11.2 2.5H8.75" },
  { part: "wheels", as: "body", d: "M5 12.75a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", joined: true, stone: true },
  { part: "wheels", as: "body", d: "M14.35 12.75a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", stone: true },
]

/* It rolls off. */
const motion: IconMotion = {
  frame: nudge(1.2, 0),
  wheels: nudge(1.2, 0, { delay: 30 }),
}

function ScooterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ScooterIcon }
