import { Icon, draw, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wire", as: "line", d: "M1 8h2l1.25-3 2.5 6 2.5-6 2.5 6L13 8h2", stone: true },
]

/* The current passes. */
const motion: IconMotion = {
  wire: draw(),
}

function ResistorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ResistorIcon }
