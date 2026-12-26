import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arms", as: "line", d: "M1.75 8.25l1-3.6c.25-.8.7-1.15 1.5-1.15M14.25 8.25l-1-3.6c-.25-.8-.7-1.15-1.5-1.15" },
  { part: "lenses", as: "body", d: "M7.25 9.75a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", low: true, joined: true },
  { part: "lenses", as: "body", d: "M14.25 9.75a2.75 2.75 0 1 1 -5.5 0a2.75 2.75 0 1 1 5.5 0Z", low: true, joined: true },
  { part: "bridge", as: "line", d: "M7.2 9.1c.5-.35 1.1-.35 1.6 0", stone: true },
]

/* They are pushed up the nose. */
const motion: IconMotion = {
  arms: nudge(0, -0.9),
  lenses: nudge(0, -0.9),
  bridge: nudge(0, -0.9),
}

function GlassesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GlassesIcon }
