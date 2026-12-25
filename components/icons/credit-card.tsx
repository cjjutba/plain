import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "body", d: "M4 3.5h8c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "chip", as: "line", d: "M9.5 9.75h2", cut: true, stone: true },
  { part: "card", as: "line", d: "M1.5 6.5h13", lined: true },
  { part: "card", as: "body", d: "M4 3.5h8c1.65 0 2.5.85 2.5 2.5v.5h-13V6C1.5 4.35 2.35 3.5 4 3.5Z", over: true, filled: true },
]

/* The card is pulled back and swiped through. */
const motion: IconMotion = {
  card: nudge(1.7, 0),
  chip: nudge(1.9, 0),
}

function CreditCardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CreditCardIcon }
