import { Icon, drift, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ball", as: "body", d: "M13 6.5a5 5 0 1 1 -10 0a5 5 0 1 1 10 0Z", low: true, joined: true },
  { part: "lens", as: "body", d: "M9.9 6.5a1.9 1.9 0 1 1 -3.8 0a1.9 1.9 0 1 1 3.8 0Z", cut: true, stone: true },
  { part: "foot", as: "line", d: "M4 14.5h8M8 11.5v3" },
]

/* It looks around. */
const motion: IconMotion = {
  ball: drift(0.6),
  lens: drift(1.3),
  foot: settle(0.25),
}

function WebcamIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WebcamIcon }
