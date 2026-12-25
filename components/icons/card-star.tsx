import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "body", d: "M4 3h8c1.55 0 2.5 .95 2.5 2.5v5c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-5c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "mark", as: "body", d: "M7.8 5.59C7.93 5.32 8.07 5.32 8.2 5.59L8.73 6.79C8.79 6.93 8.92 7.02 9.07 7.03L10.38 7.17C10.67 7.2 10.72 7.35 10.5 7.54L9.52 8.43C9.41 8.52 9.36 8.67 9.39 8.82L9.66 10.11C9.73 10.4 9.61 10.49 9.35 10.34L8.21 9.68C8.08 9.61 7.92 9.61 7.79 9.68L6.65 10.34C6.39 10.49 6.27 10.4 6.34 10.11L6.61 8.82C6.64 8.67 6.59 8.52 6.48 8.43L5.5 7.54C5.28 7.35 5.33 7.2 5.62 7.17L6.93 7.03C7.08 7.02 7.21 6.93 7.27 6.79Z", cut: true, stone: true },
]

/* You earned a star. */
const motion: IconMotion = {
  card: settle(0.4),
  mark: turn(72, "8px 8.15px"),
}

function CardStarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CardStarIcon }
