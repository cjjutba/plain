import { Icon, fly, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plane", as: "body", d: "M12.7 1.7c1.05-.35 1.95.55 1.6 1.6l-3.4 10c-.4 1.2-2 1.3-2.55.2L6.5 9.9c-.1-.2-.25-.35-.45-.45L2.5 7.65C1.4 7.1 1.5 5.5 2.7 5.1Z", joined: true },
  { part: "fold", as: "line", d: "M6.4 9.6l3.1-3.1", cut: true, stone: true },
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
