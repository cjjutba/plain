import { Icon, beat, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "coin", as: "body", d: "M10.5 8a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", stone: true },
  { part: "up", as: "line", d: "M2 2.75h11.75M12.5 1L13.8 2.3Q14.41 2.75 13.8 3.2L12.5 4.5" },
  { part: "down", as: "line", d: "M14 13.25H2.25M3.5 15L2.2 13.7Q1.59 13.25 2.2 12.8L3.5 11.5" },
]

/* The money changes hands. */
const motion: IconMotion = {
  coin: beat(),
  up: nudge(1, 0),
  down: nudge(-1, 0),
}

function MoneyTransferIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoneyTransferIcon }
