import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hat", as: "body", d: "M2.75 10.5c.25-5 2.6-8 6.25-8 2.6 0 4 1.4 4.25 4.25l-2.1-.6 1.35 4.35Z", low: true },
  { part: "bobble", as: "body", d: "M14.6 8a1.35 1.35 0 1 1 -2.7 0a1.35 1.35 0 1 1 2.7 0Z", stone: true },
  { part: "trim", as: "body", d: "M3.1 10.5h9.3c.99 0 1.6 .61 1.6 1.6v.3c0 .99-.61 1.6-1.6 1.6h-9.3c-.99 0-1.6-.61-1.6-1.6v-.3c0-.99 .61-1.6 1.6-1.6Z", stone: true },
]

/* The bobble swings. */
const motion: IconMotion = {
  hat: settle(0.4),
  bobble: swing(-14, "11.5px 5px"),
  trim: settle(0.2),
}

function SantaHatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SantaHatIcon }
