import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cork", as: "line", d: "M6.75 1.75h2.5", stone: true },
  { part: "bottle", as: "body", d: "M6 3.75h4v2.5c2.25.8 3.5 2.25 3.5 4.25 0 2.6-1.6 4-4.5 4H7c-2.9 0-4.5-1.4-4.5-4 0-2 1.25-3.45 3.5-4.25Z", low: true, joined: true },
  { part: "level", as: "line", d: "M2.75 10c1.75-.9 3.5-.9 5.25 0s3.5.9 5.25 0", cut: true },
  { part: "bubble", as: "line", d: "M8.6 12.25h.1M6 12h.1", cut: true, stone: true },
]

/* It bubbles. */
const motion: IconMotion = {
  cork: nudge(0, -0.7),
  bottle: settle(0.3),
  level: nudge(0, 0.4),
  bubble: nudge(0, -0.6),
}

function PotionIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PotionIcon }
