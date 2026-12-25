import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bars", as: "line", d: "M2.5 13.5V12M6.25 13.5V9M10 13.5V6M13.5 13.5V2.5", low: true },
  { part: "slash", as: "line", d: "M2 2l12 12", over: true, stone: true },
]

/* The bars are struck out. */
const motion: IconMotion = {
  bars: settle(0.3),
  slash: draw(),
}

function SignalOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SignalOffIcon }
