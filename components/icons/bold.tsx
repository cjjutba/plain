import { Icon, beat, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M4.5 2.6h4c2 0 3.15.95 3.15 2.65S10.5 7.8 8.5 7.8h-4M4.5 2.6v10.8" },
  { part: "letter", as: "line", d: "M4.5 7.8h4.65c2.15 0 3.35 1 3.35 2.8s-1.2 2.8-3.35 2.8H4.5", stone: true },
]

/* The letter swells and gets heavier, then slims back. */
const motion: IconMotion = {
  letter: beat(),
}

function BoldIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BoldIcon }
