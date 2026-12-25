import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "line", d: "M4.5 1.75h6.75c2.1 0 3.25 1.15 3.25 3.25v5", stone: true },
  { part: "card", as: "body", d: "M4 4.25h5.5c1.55 0 2.5 .95 2.5 2.5v5c0 1.55-.95 2.5-2.5 2.5h-5.5c-1.55 0-2.5-.95-2.5-2.5v-5c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "mark", as: "line", d: "M5.4 7.9c.1-.85.7-1.4 1.4-1.4.8 0 1.4.5 1.4 1.3 0 1.1-1.4 1.1-1.4 2.25M6.8 11.9v.05", cut: true },
]

/* The next card. */
const motion: IconMotion = {
  back: nudge(0.7, -0.7),
  card: nudge(-0.5, 0.5),
  mark: nudge(-0.5, 0.5),
}

function FlashCardsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FlashCardsIcon }
