import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M5 1.5h6l-.25 5.25c-.1 2.1-1 3.25-2.75 3.25S5.35 8.85 5.25 6.75Z", low: true, joined: true },
  { part: "bubbles", as: "line", d: "M7.25 7.25h.1M8.75 5.25h.1M7.4 3.5h.1", cut: true, stone: true },
  { part: "stem", as: "line", d: "M8 10v4.5M5.25 14.5h5.5" },
]

/* The bubbles rise. */
const motion: IconMotion = {
  glass: swing(6, "8px 14.5px"),
  bubbles: nudge(0, -0.8),
  stem: swing(6, "8px 14.5px"),
}

function ChampagneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChampagneIcon }
