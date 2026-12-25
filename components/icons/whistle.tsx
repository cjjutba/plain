import { Icon, jiggle, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "whistle", as: "body", d: "M7.25 4.75h6.5c.5 0 .75.25.75.75v1.4c0 .4-.2.65-.6.75l-2.4.65c.15.45.25.9.25 1.45A4.5 4.5 0 1 1 7.25 4.75Z", low: true },
  { part: "hole", as: "body", d: "M8.75 9.5a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", cut: true },
  { part: "sound", as: "line", d: "M8 .9v1.6M4.6 1.75l.75 1.4M11.4 1.75l-.75 1.4", stone: true },
]

/* It is blown. */
const motion: IconMotion = {
  whistle: jiggle(5),
  hole: jiggle(5),
  sound: nudge(0, -0.7),
}

function WhistleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WhistleIcon }
