import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "crown", as: "body", d: "M8 1.5c2.1 0 3.7 1.35 3.95 3.2 1.5.4 2.45 1.6 2.45 3.1 0 2-1.4 3.45-3.45 3.45h-5.9C3 11.25 1.6 9.8 1.6 7.8c0-1.5.95-2.7 2.45-3.1C4.3 2.85 5.9 1.5 8 1.5Z", low: true, joined: true },
  { part: "trunk", as: "line", d: "M8 6v8.5M8 9.25l2.25-1.75M8 8L6.25 6.75", lined: true, stone: true },
  { part: "trunk", as: "line", d: "M8 11.25v3.25", filled: true, stone: true },
  { part: "trunk", as: "line", d: "M8 6v4M8 9.25l2.25-1.75M8 8L6.25 6.75", cut: true, filled: true, stone: true },
]

/* The crown sways in the wind. */
const motion: IconMotion = {
  crown: swing(5, "8px 14.5px"),
  trunk: swing(3, "8px 14.5px"),
}

function TreeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TreeIcon }
