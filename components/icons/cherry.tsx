import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "stems", as: "line", d: "M4.5 8.25C4.75 5.25 6.6 2.9 9.5 1.75c.35 2.9.85 4.75 2 6.25" },
  { part: "leaf", as: "body", d: "M9.5 1.75c1.5-.65 3.4-.1 4.25 1.35-1.6.8-3.45.25-4.25-1.35Z", stone: true },
  { part: "fruit", as: "body", d: "M7.45 11a2.95 2.95 0 1 1 -5.9 0a2.95 2.95 0 1 1 5.9 0Z", low: true },
  { part: "fruit", as: "body", d: "M14.55 10.9a2.95 2.95 0 1 1 -5.9 0a2.95 2.95 0 1 1 5.9 0Z", low: true },
]

/* The two cherries swing together. */
const motion: IconMotion = {
  stems: swing(7, "9.5px 1.75px"),
  leaf: swing(-9, "9.5px 1.75px"),
  fruit: swing(7, "9.5px 1.75px"),
}

function CherryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CherryIcon }
