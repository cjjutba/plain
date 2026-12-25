import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "body", d: "M4.75 3h6.5c1.8 0 3 1.2 3 3v3c0 2.52-1.48 4-4 4h-4.5c-2.52 0-4-1.48-4-4v-3c0-1.8 1.2-3 3-3Z" },
  { part: "card", as: "line", d: "M2.2 6.5h11.6", cut: true },
  { part: "chip", as: "line", d: "M9.4 9.9h1.7", cut: true, stone: true },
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
