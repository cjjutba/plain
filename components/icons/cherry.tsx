import { Icon, swing, trail, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stems", as: "line", d: "M4.5 8.05C4.75 5.2 6.6 2.9 9.5 1.75c.35 2.85.85 4.7 1.95 6.15" },
  { part: "leaf", as: "body", d: "M9.5 1.75c1.5-.65 3.4-.1 4.25 1.35-1.6.8-3.45.25-4.25-1.35Z", joined: true, stone: true },
  { part: "fruit", as: "body", d: "M7.45 11a2.95 2.95 0 1 1 -5.9 0a2.95 2.95 0 1 1 5.9 0Z", low: true, joined: true },
  { part: "fruit", as: "body", d: "M14.55 10.9a2.95 2.95 0 1 1 -5.9 0a2.95 2.95 0 1 1 5.9 0Z", low: true, joined: true },
]

/* The two cherries swing together. */
const swinging = swing(7, "9.5px 1.75px")
const motion: IconMotion = {
  stems: swinging,
  fruit: swinging,
  leaf: [swinging, trail(swinging, 14, "9.5px 1.75px")],
}

function CherryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CherryIcon }
