import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M9.5 9.5a4 4 0 1 1 -8 0a4 4 0 1 1 8 0Z" },
  { part: "right", as: "line", d: "M14.5 9.5a4 4 0 1 1 -8 0a4 4 0 1 1 8 0Z", joined: true, stone: true },
  { part: "stone", as: "body", d: "M3.78 2.34C3.92 2.13 4.15 2 4.4 2L6.6 2C6.85 2 7.08 2.13 7.22 2.34L7.68 3.06C7.82 3.27 7.79 3.5 7.6 3.66L5.8 5.24C5.61 5.4 5.39 5.4 5.2 5.24L3.4 3.66C3.21 3.5 3.18 3.27 3.32 3.06Z", joined: true, stone: true },
]

/* They link together. */
const motion: IconMotion = {
  left: nudge(0.7, 0),
  right: nudge(-0.7, 0),
  stone: nudge(0.7, 0),
}

function WeddingRingsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WeddingRingsIcon }
