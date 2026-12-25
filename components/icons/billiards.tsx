import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ball", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "spot", as: "line", d: "M11.5 8a3.5 3.5 0 1 1 -7 0a3.5 3.5 0 1 1 7 0Z", cut: true, lined: true },
  { part: "eight", as: "line", d: "M8.95 6.8a.95 .95 0 1 1 -1.9 0a.95 .95 0 1 1 1.9 0ZM9.15 9.1a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z", cut: true, stone: true },
]

/* The ball rolls. */
const motion: IconMotion = {
  ball: settle(0.3),
  spot: swing(20),
  eight: swing(20),
}

function BilliardsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BilliardsIcon }
