import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "string", as: "line", d: "M8 1.25V7.8", stone: true },
  { part: "body", as: "body", d: "M13.25 9.25a5.25 5.25 0 1 1 -10.5 0a5.25 5.25 0 1 1 10.5 0Z", low: true, joined: true },
  { part: "hub", as: "body", d: "M9.5 9.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", cut: true, joined: true },
]

/* It drops and comes back. */
const motion: IconMotion = {
  string: stretchY(1.12, "8px 1.25px"),
  body: nudge(0, 0.9),
  hub: nudge(0, 0.9),
}

function YoYoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { YoYoIcon }
