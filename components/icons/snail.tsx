import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shell", as: "body", d: "M11.5 7.25a4.75 4.75 0 1 1 -9.5 0a4.75 4.75 0 1 1 9.5 0Z", low: true },
  { part: "swirl", as: "line", d: "M6.75 7.25a1.2 1.2 0 0 1 1.2 1.2c0 .95-.95 1.45-1.9 1.15-1.15-.35-1.65-1.5-1.4-2.55.3-1.3 1.5-2 2.65-1.8 1 .15 1.7.75 2 1.5", cut: true, stone: true },
  { part: "body", as: "line", d: "M1.75 13.5h9.5c2 0 3-1 3-3V7M14.25 7L13 4.5M14.25 7l.9-2.5" },
]

/* It creeps on. */
const motion: IconMotion = {
  shell: nudge(0.7, 0, { delay: 50 }),
  swirl: nudge(0.7, 0, { delay: 50 }),
  body: nudge(0.7, 0),
}

function SnailIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SnailIcon }
