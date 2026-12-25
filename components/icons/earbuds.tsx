import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M4 2.25c1.75 0 2.75 1.1 2.75 2.75v7.4c0 .75-.35 1.1-1.1 1.1s-1.15-.35-1.15-1.1V8C2.75 7.9 1.5 6.75 1.5 5.1 1.5 3.4 2.5 2.25 4 2.25Z", low: true },
  { part: "right", as: "body", d: "M12 2.25c-1.75 0-2.75 1.1-2.75 2.75v7.4c0 .75.35 1.1 1.1 1.1s1.15-.35 1.15-1.1V8c1.75-.1 3-1.25 3-2.9 0-1.7-1-2.85-2.5-2.85Z", low: true },
  { part: "tips", as: "line", d: "M3.75 5h.1M12.15 5h.1", cut: true, stone: true },
]

/* They pop out of the case. */
const motion: IconMotion = {
  left: nudge(0, -0.8),
  right: nudge(0, -0.8, { delay: 100 }),
  tips: nudge(0, -0.8),
}

function EarbudsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EarbudsIcon }
