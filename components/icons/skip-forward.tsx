import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "play", as: "body", d: "M2.4 4.7C2.4 3.65 2.96 3.32 3.87 3.85L9.53 7.15C10.44 7.68 10.44 8.32 9.53 8.85L3.87 12.15C2.96 12.68 2.4 12.35 2.4 11.3Z", low: true },
  { part: "bar", as: "line", d: "M13 3.5v9", stone: true },
]

/* The arrow runs into the bar. */
const motion: IconMotion = {
  play: nudge(1.2, 0),
  bar: shift(0.7, 0, { delay: 150 }),
}

function SkipForwardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SkipForwardIcon }
