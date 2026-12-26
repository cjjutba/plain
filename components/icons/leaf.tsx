import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "leaf", as: "body", d: "M13.4 2c.55 0 .85.25.85.8.3 6-2.2 10-6.6 10-2.75 0-4.65-1.9-4.65-4.6C3 4.05 7 1.85 13.4 2Z", low: true, joined: true },
  { part: "vein", as: "line", d: "M1.75 14.25C3 11.25 5.4 8.75 9 7", lined: true, stone: true },
  { part: "vein", as: "line", d: "M1.75 14.25C2.15 13.29 2.67 12.38 3.3 11.53", filled: true, stone: true },
  { part: "vein", as: "line", d: "M4.49 10.16C5.7 8.94 7.2 7.88 9 7", cut: true, filled: true, stone: true },
]

/* It flutters on its stem. */
const motion: IconMotion = {
  leaf: swing(9, "2px 14px"),
  vein: swing(9, "2px 14px"),
}

function LeafIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LeafIcon }
