import { Icon, settle, stretch, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M2.5 11.75V6.5c0-3 1.65-4.75 4.5-4.75s4.5 1.75 4.5 4.75v5.25Z", low: true },
  { part: "wheel", as: "body", d: "M9 6.9a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", cut: true },
  { part: "tape", as: "line", d: "M2.5 13.75H14.5V12M5.5 13.75v-.1M8.5 13.75v-.1", stone: true },
]

/* The tape runs out and snaps back. */
const motion: IconMotion = {
  case: settle(0.2),
  wheel: turn(180, "7px 6.9px"),
  tape: stretch(0.7, "2.5px 13.75px"),
}

function TapeMeasureIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TapeMeasureIcon }
