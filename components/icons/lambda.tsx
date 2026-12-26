import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "long", as: "line", d: "M3.75 2.5h.9c1.35 0 2.1.6 2.6 1.9l3 7.7c.35.95.85 1.4 1.75 1.4h.5", joined: true },
  { part: "leg", as: "line", d: "M7.5 7.25L3.75 13.5", stone: true },
]

/* The leg swings out. */
const motion: IconMotion = {
  long: settle(0.3),
  leg: swing(-10, "7.5px 7.25px"),
}

function LambdaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LambdaIcon }
