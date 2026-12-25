import { Icon, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "piece", as: "body", d: "M5.8 4.2c-.5-1.45.4-2.6 1.7-2.6s2.2 1.15 1.7 2.6h1.1c1 0 1.55.55 1.55 1.55v1.2c1.4-.5 2.55.35 2.55 1.7s-1.15 2.2-2.55 1.7v1.6c0 1.35-.75 2.1-2.1 2.1H5.3c-2.05 0-3.1-1.05-3.1-3.1v-1.1c1.4.45 2.5-.35 2.5-1.6s-1.1-2.05-2.5-1.6v-.9c0-1 .55-1.55 1.55-1.55Z" },
  { part: "stone", as: "dot", d: "M6.72 9.3a1.38 1.38 0 1 0 2.76 0a1.38 1.38 0 1 0 -2.76 0Z", cut: true, stone: true },
]

/* The piece is lifted out at an angle, drops back into place and is pressed in. */
const motion: IconMotion = {
  piece: tip(-9, "3px 14px"),
  stone: tip(-9, "3px 14px"),
}

function PuzzleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PuzzleIcon }
