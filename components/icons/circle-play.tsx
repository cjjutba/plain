import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "play", as: "body", d: "M6 5.5C6 4.82 6.36 4.62 6.94 4.97L11.06 7.43C11.64 7.78 11.64 8.22 11.06 8.57L6.94 11.03C6.36 11.38 6 11.18 6 10.5Z", cut: true, stone: true },
]

/* The arrow darts forward in its ring. */
const motion: IconMotion = {
  ring: pop(0.95),
  play: nudge(1.1, 0),
}

function CirclePlayIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CirclePlayIcon }
