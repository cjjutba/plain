import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wave", as: "body", d: "M1.5 14.25V10.5C1.5 5.4 4.6 2 9 2c3.1 0 5.25 1.7 5.5 4.25-1-.9-2.2-1.15-3.4-.7C9.6 6.1 9 7.6 9.5 9.25c.55 1.8 2.2 2.75 5 2.75v2.25Z", low: true },
  { part: "line", as: "line", d: "M4.25 11.5c-.1-3 1.25-5.25 3.6-6.25", cut: true, stone: true },
]

/* The wave rolls in. */
const motion: IconMotion = {
  wave: nudge(1, 0),
  line: nudge(1, 0, { delay: 40 }),
}

function WaveIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WaveIcon }
