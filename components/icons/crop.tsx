import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "low", as: "line", d: "M4.5 1.5V9c0 1.65.85 2.5 2.5 2.5h7.5" },
  { part: "high", as: "line", d: "M1.5 4.5H9c1.65 0 2.5.85 2.5 2.5v7.5", joined: true, stone: true },
]

/* The two corners slide apart and close on the picture. */
const motion: IconMotion = {
  low: nudge(-0.9, 0.9),
  high: nudge(0.9, -0.9),
}

function CropIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CropIcon }
