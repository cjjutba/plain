import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrows", as: "line", d: "M2 9.3c.5 3 2.6 4.85 5.9 4.85 2.6 0 4.5-1.1 5.55-3.1M10.2 10.85c1.15-.35 2.2-.45 3.3-.35.35 1.1.5 2.25.55 3.6" },
  { part: "arrows", as: "line", d: "M14 6.7c-.5-3-2.6-4.85-5.9-4.85-2.6 0-4.5 1.1-5.55 3.1M5.8 5.15c-1.15.35-2.2.45-3.3.35-.35-1.1-.5-2.25-.55-3.6", stone: true },
]

/* Both arrows chase each other once round. */
const motion: IconMotion = {
  arrows: turn(360, "8px 8px", { duration: 850 }),
}

function RefreshCwIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RefreshCwIcon }
