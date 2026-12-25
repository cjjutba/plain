import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bars", as: "line", d: "M2.5 13.5v-1.5" },
  { part: "bars", as: "line", d: "M6.25 13.5v-4.5", stone: true },
  { part: "rest", as: "line", d: "M10 13.5h.1M13.5 13.5h.1" },
]

/* Two bars come up. */
const motion: IconMotion = {
  bars: stretchY(0.4, "4px 13.5px"),
  rest: settle(0.2),
}

function SignalMediumIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SignalMediumIcon }
