import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M9.6 3.1a1.6 1.6 0 1 1 -3.2 0a1.6 1.6 0 1 1 3.2 0Z", joined: true },
  { part: "shaft", as: "line", d: "M8 4.75v9.5M5.5 7h5" },
  { part: "arms", as: "line", d: "M1.75 9.75h1.5M14.25 9.75h-1.5M2.4 9.75c.25 2.9 2.4 4.75 5.6 4.75s5.35-1.85 5.6-4.75", joined: true, stone: true },
]

/* It drops and bites into the sand. */
const motion: IconMotion = {
  ring: nudge(0, 0.9),
  shaft: nudge(0, 0.9),
  arms: nudge(0, 0.9),
}

function AnchorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AnchorIcon }
