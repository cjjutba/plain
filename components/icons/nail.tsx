import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M1.67 4.43l2.76-2.76c.35-.35 .78-.35 1.13 0l.21 .21c.35 .35 .35 .78 0 1.13l-2.76 2.76c-.35 .35-.78 .35-1.13 0l-.21-.21c-.35-.35-.35-.78 0-1.13Z", joined: true, stone: true },
  { part: "shaft", as: "line", d: "M4.39 4.39l8.38 8.38" },
]

/* It is hit once. */
const motion: IconMotion = {
  head: nudge(-0.9, 0.9),
  shaft: nudge(-0.9, 0.9),
}

function NailIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { NailIcon }
