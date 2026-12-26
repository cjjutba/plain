import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "key", as: "body", d: "M4.5 1.75h7c1.55 0 2.5 .95 2.5 2.5v7.5c0 1.55-.95 2.5-2.5 2.5h-7c-1.55 0-2.5-.95-2.5-2.5v-7.5c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "edge", as: "line", d: "M2.25 11.25h11.5", cut: true },
  { part: "mark", as: "line", d: "M6 9l2-5 2 5M6.65 7.4h2.7", cut: true, stone: true },
]

/* The key is pressed. */
const motion: IconMotion = {
  key: stretchY(0.94, "8px 14.25px"),
  edge: nudge(0, -0.6),
  mark: nudge(0, 0.6),
}

function ShortcutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShortcutIcon }
