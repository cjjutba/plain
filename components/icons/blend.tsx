import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M10 8a4.25 4.25 0 1 1 -8.5 0a4.25 4.25 0 1 1 8.5 0Z" },
  { part: "right", as: "line", d: "M14.5 8a4.25 4.25 0 1 1 -8.5 0a4.25 4.25 0 1 1 8.5 0Z", joined: true, stone: true },
  { part: "mark", as: "body", d: "M8 4.4c1.25.85 2 2.1 2 3.6s-.75 2.75-2 3.6C6.75 10.75 6 9.5 6 8s.75-2.75 2-3.6Z", filled: true },
]

/* They overlap more. */
const motion: IconMotion = {
  left: nudge(0.7, 0),
  right: nudge(-0.7, 0),
  mark: stretch(1.3),
}

function BlendIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BlendIcon }
