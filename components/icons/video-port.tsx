import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "plug", as: "body", d: "M3 4.75h10c.95 0 1.5.55 1.5 1.5V8c0 .5-.15.85-.5 1.2l-1.55 1.55c-.35.35-.7.5-1.2.5h-6.5c-.5 0-.85-.15-1.2-.5L2 9.2c-.35-.35-.5-.7-.5-1.2V6.25c0-.95.55-1.5 1.5-1.5Z", low: true },
  { part: "pins", as: "line", d: "M4.75 7.5h6.5", cut: true, stone: true },
]

/* It clicks in. */
const motion: IconMotion = {
  plug: settle(0.6),
  pins: stretch(0.6),
}

function VideoPortIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { VideoPortIcon }
