import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hat", as: "body", d: "M2.75 10.5C3 5.5 5.35 2.5 9 2.5c2.7 0 4.15 1.4 4.4 4L10.2 5.6l1.15 4.9Z", low: true },
  { part: "bobble", as: "body", d: "M14.55 7.75a1.15 1.15 0 1 1 -2.3 0a1.15 1.15 0 1 1 2.3 0Z", joined: true, stone: true },
  { part: "trim", as: "body", d: "M3.1 10.5h9.3c.99 0 1.6 .61 1.6 1.6v.3c0 .99-.61 1.6-1.6 1.6h-9.3c-.99 0-1.6-.61-1.6-1.6v-.3c0-.99 .61-1.6 1.6-1.6Z", joined: true, stone: true },
]

/* The bobble swings. */
const resting = settle(0.3)
const motion: IconMotion = {
  hat: resting,
  bobble: [resting, swing(14, "13.4px 6.5px")],
  trim: resting,
}

function SantaHatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SantaHatIcon }
