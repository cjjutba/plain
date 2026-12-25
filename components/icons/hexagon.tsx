import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shape", as: "body", d: "M6.48 1.77C7.42 1.23 8.58 1.23 9.52 1.77L12.68 3.58C13.62 4.12 14.2 5.12 14.2 6.2L14.2 9.8C14.2 10.89 13.62 11.88 12.68 12.42L9.52 14.23C8.58 14.77 7.42 14.77 6.48 14.23L3.32 12.42C2.38 11.88 1.8 10.89 1.8 9.8L1.8 6.2C1.8 5.12 2.38 4.12 3.32 3.58Z", stone: true },
]

/* It turns on to its next side. */
const motion: IconMotion = {
  shape: turn(180),
}

function HexagonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HexagonIcon }
