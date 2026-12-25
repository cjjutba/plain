import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "glass", as: "body", d: "M3.5 1.5h9v10c0 2-1 3-3 3h-3c-2 0-3-1-3-3Z", low: true },
  { part: "rim", as: "line", d: "M2 1.5h12" },
  { part: "level", as: "line", d: "M3.75 8.25h8.5", cut: true, stone: true },
  { part: "marks", as: "line", d: "M6 11h1.5", cut: true },
]

/* The liquid tips. */
const motion: IconMotion = {
  glass: swing(8, "8px 14px"),
  rim: swing(8, "8px 14px"),
  level: swing(-5, "8px 8px"),
  marks: swing(8, "8px 14px"),
}

function BeakerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BeakerIcon }
