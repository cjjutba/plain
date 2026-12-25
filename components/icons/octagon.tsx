import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shape", as: "body", d: "M4.32 2.28C4.8 1.8 5.52 1.5 6.2 1.5L9.8 1.5C10.48 1.5 11.2 1.8 11.68 2.28L13.72 4.32C14.2 4.8 14.5 5.52 14.5 6.2L14.5 9.8C14.5 10.48 14.2 11.2 13.72 11.68L11.68 13.72C11.2 14.2 10.48 14.5 9.8 14.5L6.2 14.5C5.52 14.5 4.8 14.2 4.32 13.72L2.28 11.68C1.8 11.2 1.5 10.48 1.5 9.8L1.5 6.2C1.5 5.52 1.8 4.8 2.28 4.32Z", stone: true },
]

/* It turns on to its next side. */
const motion: IconMotion = {
  shape: turn(45),
}

function OctagonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { OctagonIcon }
