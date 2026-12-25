import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wire", as: "line", d: "M1.5 8H6M10 8h4.5" },
  { part: "plates", as: "line", d: "M6.25 3.5v9M9.75 3.5v9", stone: true },
]

/* It charges up. */
const motion: IconMotion = {
  wire: settle(0.1),
  plates: stretch(0.8),
}

function CapacitorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CapacitorIcon }
