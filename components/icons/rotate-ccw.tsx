import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M2.6 5.1C3.7 3 5.6 1.85 8 1.85c3.9 0 6.15 2.25 6.15 6.15S11.9 14.15 8 14.15c-3.4 0-5.55-1.7-6.05-4.75" },
  { part: "arrow", as: "line", d: "M2 1.9c.05 1.35.2 2.5.55 3.6 1.1.1 2.15 0 3.3-.35", stone: true },
]

/* It winds forward, then goes one full turn back to where it began. */
const motion: IconMotion = {
  arrow: turn(-360, "8px 8px", { duration: 750 }),
}

function RotateCcwIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RotateCcwIcon }
