import { Icon, draw, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sign", as: "line", d: "M13 13.5L5.35 5.9C4.7 5.25 4.4 4.7 4.4 4.1c0-1.35 1.05-2.1 2.35-2.1S9 2.75 9 3.95c0 1.45-1.35 2.2-2.75 3.05C4.6 8 3.25 8.9 3.25 10.85c0 1.85 1.4 3.15 3.4 3.15 3.05 0 5.1-2.3 5.6-5.75", stone: true },
]

/* It is drawn in one go. */
const motion: IconMotion = {
  sign: draw(),
}

function AmpersandIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AmpersandIcon }
