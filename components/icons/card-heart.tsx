import { Icon, beat, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "card", as: "body", d: "M4 3h8c1.55 0 2.5 .95 2.5 2.5v5c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-5c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "mark", as: "body", d: "M8 6.43C8.25 5.9 8.74 5.59 9.26 5.59C10.1 5.59 10.73 6.26 10.73 7.16C10.73 8.42 9.76 9.47 8.38 10.35C8.25 10.44 8.13 10.48 8 10.48C7.87 10.48 7.75 10.44 7.62 10.35C6.24 9.47 5.27 8.42 5.27 7.16C5.27 6.26 5.9 5.59 6.74 5.59C7.27 5.59 7.75 5.9 8 6.43Z", cut: true, stone: true },
]

/* A regular customer. */
const motion: IconMotion = {
  card: settle(0.4),
  mark: beat("8px 8px"),
}

function CardHeartIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CardHeartIcon }
