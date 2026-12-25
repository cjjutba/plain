import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pill", as: "body", d: "M12.95 3.05l0 0c1.43 1.43 1.42 3.17 0 4.6l-5.3 5.3c-1.43 1.43-3.17 1.42-4.6 0l0 0c-1.42-1.42-1.42-3.17 0-4.6l5.3-5.3c1.42-1.42 3.17-1.42 4.6 0Z", low: true },
  { part: "half", as: "body", d: "M5.7 5.7l4.6 4.6l-2.65 2.65c-1.43 1.43-3.17 1.42-4.6 0l0 0c-1.42-1.42-1.42-3.17 0-4.6l2.65-2.65Z", over: true, stone: true },
]

/* The capsule rocks and comes to rest. */
const motion: IconMotion = {
  pill: swing(-16),
  half: swing(-16),
}

function PillIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PillIcon }
