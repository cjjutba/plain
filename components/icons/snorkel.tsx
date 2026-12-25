import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mask", as: "body", d: "M4 4.5h5c1.6 0 2.4.8 2.4 2.35v1.3c0 1.9-.95 2.85-2.3 2.85-1.2 0-1.5-1-2.6-1s-1.4 1-2.6 1c-1.35 0-2.4-.95-2.4-2.85v-1.3C1.5 5.3 2.4 4.5 4 4.5Z", low: true },
  { part: "shine", as: "line", d: "M4.25 7.5l1.25-1.25", cut: true },
  { part: "tube", as: "line", d: "M14 1.5V11c0 2-1 3-3 3H8.25", stone: true },
]

/* It goes under. */
const motion: IconMotion = {
  mask: nudge(0, 0.8),
  shine: nudge(0, 0.8),
  tube: nudge(0, 0.8),
}

function SnorkelIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SnorkelIcon }
