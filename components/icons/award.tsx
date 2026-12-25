import { Icon, pop, swing, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ribbons", as: "body", d: "M5.1 9l-.75 4.6c-.1.65.45 1 1 .65L8 12.6l2.65 1.65c.55.35 1.1 0 1-.65L10.9 9Z", low: true },
  { part: "disc", as: "body", d: "M12.5 6a4.5 4.5 0 1 1 -9 0a4.5 4.5 0 1 1 9 0Z", over: true },
  { part: "glint", as: "line", d: "M6.1 6c0-1.05.75-1.8 1.9-1.8", cut: true, stone: true },
]

/* The rosette turns and its ribbons sway. */
const motion: IconMotion = {
  ribbons: swing(6, "8px 6px"),
  disc: pop(0.92, "8px 6px"),
  glint: turn(360, "8px 6px"),
}

function AwardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AwardIcon }
