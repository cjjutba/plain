import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pool", as: "line", d: "M4.4 8.75C2.6 9.25 1.5 10.1 1.5 11.1c0 1.9 2.9 2.9 6.5 2.9s6.5-1 6.5-2.9c0-1-1.1-1.85-2.9-2.35" },
  { part: "steam", as: "line", d: "M5.25 2.75C4 4.5 6.5 5.6 5.25 7.5M8 1.75c-1.5 2.2 1.5 6 0 9M10.75 2.75c-1.25 1.75 1.25 2.85 0 4.75", stone: true },
]

/* The steam rises. */
const motion: IconMotion = {
  pool: settle(0.2),
  steam: nudge(0, -0.9),
}

function HotSpringIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HotSpringIcon }
