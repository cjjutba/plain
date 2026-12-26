import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arms", as: "line", d: "M1.75 7l1-2.6c.3-.8.8-1.15 1.6-1.15M14.25 7l-1-2.6c-.3-.8-.8-1.15-1.6-1.15" },
  { part: "lenses", as: "body", d: "M1.5 7h5.75v1.75c0 2.1-1.05 3.5-2.9 3.5S1.5 10.85 1.5 8.75Z", joined: true, stone: true },
  { part: "lenses", as: "body", d: "M8.75 7h5.75v1.75c0 2.1-1 3.5-2.85 3.5s-2.9-1.4-2.9-3.5Z", joined: true, stone: true },
  { part: "bridge", as: "line", d: "M7.25 7h1.5" },
]

/* They drop into place. */
const motion: IconMotion = {
  arms: nudge(0, 1),
  lenses: nudge(0, 1),
  bridge: nudge(0, 1),
}

function SunglassesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SunglassesIcon }
