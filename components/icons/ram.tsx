import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stick", as: "body", d: "M2.75 4h10.5c.85 0 1.25.4 1.25 1.25v4.25c0 .35-.15.5-.5.5H2c-.35 0-.5-.15-.5-.5V5.25C1.5 4.4 1.9 4 2.75 4Z", low: true, joined: true },
  { part: "chips", as: "line", d: "M4.5 6.25v1.5M8 6.25v1.5M11.5 6.25v1.5", cut: true, stone: true },
  { part: "pins", as: "line", d: "M3 10v2.25M5.5 10v2.25M8 10v2.25M10.5 10v2.25M13 10v2.25" },
]

/* It clicks into place. */
const motion: IconMotion = {
  stick: nudge(0, 0.8),
  chips: nudge(0, 0.8),
  pins: nudge(0, 0.8),
}

function RamIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RamIcon }
