import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M4.75 2h6.5c1.8 0 3 1.2 3 3v2.5c0 2.36-1.39 3.75-3.75 3.75h-5c-2.36 0-3.75-1.39-3.75-3.75v-2.5c0-1.8 1.2-3 3-3Z" },
  { part: "glint", as: "line", d: "M4.9 6.2c.1-.85.55-1.3 1.4-1.4", cut: true },
  { part: "stand", as: "line", d: "M5.4 14c1.7-.4 3.5-.4 5.2 0", stone: true },
]

/* The screen dips on its stand, which spreads under the weight. */
const motion: IconMotion = {
  screen: settle(0.9),
  glint: settle(0.9),
  stand: stretch(1.25, "8px 14px", { delay: 60 }),
}

function MonitorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MonitorIcon }
