import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4 3h8c1.55 0 2.5 .95 2.5 2.5v5c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-5c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "a", as: "line", d: "M3.9 10.1L5.65 5.9 7.4 10.1M4.6 8.75h2.1", cut: true },
  { part: "d", as: "line", d: "M9.25 5.9v4.2h.9a2.1 2.1 0 0 0 0-4.2Z", cut: true, stone: true },
]

/* The letters light up. */
const motion: IconMotion = {
  frame: settle(0.2),
  a: nudge(0, -0.6),
  d: nudge(0, -0.6, { delay: 90 }),
}

function AdIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AdIcon }
