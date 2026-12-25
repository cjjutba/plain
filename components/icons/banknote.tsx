import { Icon, pop, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "note", as: "body", d: "M4 3.5h8c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "seal", as: "body", d: "M10 8a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", cut: true, stone: true },
  { part: "marks", as: "line", d: "M4 6.25v.1M12 9.65v.1", cut: true },
]

/* The note is counted out and springs back. */
const motion: IconMotion = {
  note: stretch(0.92),
  seal: pop(1.15),
  marks: pop(1.1),
}

function BanknoteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BanknoteIcon }
