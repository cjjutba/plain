import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "magnet", as: "body", d: "M7.58 .8l2.47 2.47l-3.71 3.71a1.75 1.75 0 0 0 2.47 2.47l3.71-3.71l2.47 2.47l-3.71 3.71a5.25 5.25 0 0 1 -7.42-7.42Z", low: true, joined: true },
  { part: "tips", as: "line", d: "M5.63 3.1l2.12 2.12M10.58 8.05l2.12 2.12", cut: true, stone: true },
]

/* It pulls and springs back. */
const motion: IconMotion = {
  magnet: nudge(1.1, -1.1),
  tips: nudge(1.1, -1.1),
}

function MagnetIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MagnetIcon }
