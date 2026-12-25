import { Icon, draw, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wave", as: "line", d: "M1.5 11.5H4c.35 0 .5-.15.5-.5V5c0-.35.15-.5.5-.5h3c.35 0 .5.15.5.5v6c0 .35.15.5.5.5h3c.35 0 .5-.15.5-.5V5c0-.35.15-.5.5-.5h1", stone: true },
]

/* The pulse goes on. */
const motion: IconMotion = {
  wave: draw(),
}

function SquareWaveIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SquareWaveIcon }
