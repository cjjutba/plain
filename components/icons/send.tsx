import { Icon, fly, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plane", as: "body", d: "M12.1 2c1.35-.4 2.3.55 1.9 1.9l-2.9 8.9c-.45 1.45-2.2 1.6-2.85.25L6.6 9.75c-.1-.15-.2-.25-.35-.35L2.95 7.75C1.6 7.1 1.75 5.35 3.2 4.9Z" },
  { part: "fold", as: "line", d: "M6.75 9.25l2.9-2.9", cut: true, stone: true },
]

/* The plane draws back, flies off and comes in again from behind. */
const motion: IconMotion = {
  plane: fly(9, -9),
  fold: fly(9, -9),
}

function SendIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SendIcon }
