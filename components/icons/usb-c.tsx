import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plug", as: "body", d: "M4.75 4.75h6.5c2.02 0 3.25 1.24 3.25 3.25v0c0 2.02-1.24 3.25-3.25 3.25h-6.5c-2.01 0-3.25-1.24-3.25-3.25v0c0-2.01 1.24-3.25 3.25-3.25Z", low: true },
  { part: "pins", as: "line", d: "M5 8h6", cut: true, stone: true },
]

/* It clicks in. */
const motion: IconMotion = {
  plug: settle(0.6),
  pins: stretch(0.6),
}

function UsbCIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UsbCIcon }
