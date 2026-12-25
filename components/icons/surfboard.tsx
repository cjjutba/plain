import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M12.66 2.45C13 5.15 12.23 7.63 10.3 9.93C8.24 12.38 6.09 13.7 4.73 14.07L3.66 13.17L2.59 12.27C2.72 10.88 3.64 8.52 5.7 6.07C7.63 3.77 9.94 2.58 12.66 2.45Z", low: true },
  { part: "stripe", as: "line", d: "M11.21 4.17l-6.11 7.28", cut: true, stone: true },
]

/* It is ready for a wave. */
const motion: IconMotion = {
  board: swing(9),
  stripe: swing(9),
}

function SurfboardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SurfboardIcon }
