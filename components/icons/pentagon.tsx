import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shape", as: "body", d: "M6.79 1.98C7.54 1.44 8.46 1.44 9.21 1.98L13.92 5.4C14.67 5.95 14.96 6.82 14.67 7.71L12.87 13.24C12.58 14.13 11.84 14.67 10.91 14.67L5.09 14.67C4.16 14.67 3.42 14.13 3.13 13.24L1.33 7.71C1.04 6.82 1.33 5.95 2.08 5.4Z", stone: true },
]

/* It turns on to its next side. */
const motion: IconMotion = {
  shape: turn(72, "8px 8.6px"),
}

function PentagonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PentagonIcon }
