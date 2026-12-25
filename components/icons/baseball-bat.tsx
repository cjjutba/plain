import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bat", as: "body", d: "M13.3 2.7C14.36 3.76 14.22 4.89 13.27 5.84C11.15 7.96 8.35 9.06 4.39 12.88L3.76 12.24L3.12 11.61C6.94 7.65 8.04 4.85 10.16 2.73C11.11 1.78 12.24 1.64 13.3 2.7Z", low: true },
  { part: "knob", as: "line", d: "M2.17 12.42l1.41 1.41" },
  { part: "ball", as: "body", d: "M5.5 4.5a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", stone: true },
]

/* It swings at the ball. */
const motion: IconMotion = {
  bat: swing(-9, "3px 13px"),
  knob: swing(-9, "3px 13px"),
  ball: nudge(-0.8, -0.8),
}

function BaseballBatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BaseballBatIcon }
