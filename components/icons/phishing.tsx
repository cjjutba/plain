import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M10.5 1.5v2" },
  { part: "eye", as: "body", d: "M11.75 4.75a1.25 1.25 0 1 1 -2.5 0a1.25 1.25 0 1 1 2.5 0Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M10.5 6v4.75c0 2.25-1.35 3.75-3.4 3.75s-3.35-1.4-3.35-3.4V8.75l2.4 2.35", stone: true },
]

/* The hook is pulled. */
const motion: IconMotion = {
  line: nudge(0, -0.9),
  eye: nudge(0, -0.9),
  mark: nudge(0, -0.9),
}

function PhishingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PhishingIcon }
