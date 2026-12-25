import { Icon, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M3.75 2.5v11" },
  { part: "arrow", as: "line", d: "M1.65 4.1L3.3 2.45Q3.75 1.84 4.2 2.45L5.85 4.1M5.85 11.9L4.2 13.55Q3.75 14.16 3.3 13.55L1.65 11.9" },
  { part: "mark", as: "line", d: "M8 3.5h6.5M8 8h6.5M8 12.5h6.5", stone: true },
]

/* The lines move apart. */
const motion: IconMotion = {
  arrow: stretchY(1.1),
  mark: stretchY(1.12),
}

function LineHeightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LineHeightIcon }
