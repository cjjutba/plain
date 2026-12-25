import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ghost", as: "body", d: "M8 1.5c3.35 0 5.5 2.2 5.5 5.5v6.25c0 1.15-.95 1.5-1.7.75l-.35-.35c-.55-.55-1.05-.55-1.6 0l-.7.65c-.75.7-1.55.7-2.3 0l-.7-.65c-.55-.55-1.05-.55-1.6 0L4.2 14c-.75.75-1.7.4-1.7-.75V7C2.5 3.7 4.65 1.5 8 1.5Z", low: true },
  { part: "eyes", as: "line", d: "M5.9 6.5v.9M10.1 6.5v.9", cut: true, stone: true },
]

/* It floats up and says boo. */
const motion: IconMotion = {
  ghost: nudge(0, -1),
  eyes: nudge(0, -1),
}

function GhostIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { GhostIcon }
