import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pins", as: "line", d: "M5.5 1.5v3.25M10.5 1.5v3.25", low: true },
  { part: "plug", as: "body", d: "M4 4.75h8c.65 0 1 .35 1 1V7c0 2.75-1.85 4.5-5 4.5S3 9.75 3 7V5.75c0-.65.35-1 1-1Z", joined: true },
  { part: "cable", as: "line", d: "M8 11.5v3", stone: true },
]

/* It is pushed into the socket. */
const motion: IconMotion = {
  pins: nudge(0, -1.2),
  plug: nudge(0, -1.2),
  cable: stretchY(1.4, "8px 14.5px"),
}

function PlugIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PlugIcon }
