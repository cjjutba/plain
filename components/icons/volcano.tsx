import { Icon, jiggle, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lava", as: "line", d: "M8 1.5V4M5 2.25l.75 2M11 2.25l-.75 2", stone: true },
  { part: "volcano", as: "body", d: "M6 6.25h4c.6 0 1 .25 1.25.8l2.9 5.6c.5 1-.05 1.85-1.15 1.85H3c-1.1 0-1.65-.85-1.15-1.85l2.9-5.6C5 6.5 5.4 6.25 6 6.25Z", low: true, joined: true },
  { part: "flow", as: "line", d: "M4.6 8.1c.8 1.4 1.6 1.4 2.2.5.45-.7 1-.7 1.4 0l1 1.65c.5.8 1.4.8 2.2-.4", cut: true },
]

/* It erupts. */
const motion: IconMotion = {
  lava: nudge(0, -1),
  volcano: jiggle(2, "8px 14px"),
  flow: nudge(0, 0.6),
}

function VolcanoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VolcanoIcon }
