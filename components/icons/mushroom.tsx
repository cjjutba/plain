import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stem", as: "body", d: "M5.75 8.75h4.5v3.5c0 1.5-.75 2.25-2.25 2.25s-2.25-.75-2.25-2.25Z", low: true },
  { part: "cap", as: "body", d: "M1.5 7.75C1.5 4.1 4.2 1.5 8 1.5s6.5 2.6 6.5 6.25c0 1-.45 1.5-1.4 1.5H2.9c-.95 0-1.4-.5-1.4-1.5Z", over: true },
  { part: "spots", as: "body", d: "M7.35 5a1.1 1.1 0 1 1 -2.2 0a1.1 1.1 0 1 1 2.2 0Z", cut: true, stone: true },
  { part: "spots", as: "line", d: "M10.75 6h.1", cut: true, stone: true },
]

/* The cap bounces on its stem. */
const motion: IconMotion = {
  stem: settle(0.3),
  cap: nudge(0, -1),
  spots: nudge(0, -1),
}

function MushroomIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MushroomIcon }
