import { Icon, tip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "piece", as: "body", d: "M5.15 4C4.5 2.75 5.4 1.5 6.75 1.5S9 2.75 8.35 4H10c1.35 0 2 .65 2 2v1.65c1.25-.65 2.5.25 2.5 1.6s-1.25 2.25-2.5 1.6V12.5c0 1.35-.65 2-2 2H8.35c.65-1.25-.25-2.4-1.6-2.4s-2.25 1.15-1.6 2.4H3.5c-1.35 0-2-.65-2-2v-1.65c1.25.65 2.4-.25 2.4-1.6S2.75 7 1.5 7.65V6c0-1.35.65-2 2-2Z", stone: true },
]

/* The piece is lifted out at an angle, drops back into place and is pressed in. */
const motion: IconMotion = {
  piece: tip(-9, "3px 14px"),
}

function PuzzleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PuzzleIcon }
