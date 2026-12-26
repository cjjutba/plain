import { Icon, beat, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M6 1.5h4c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-4c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "mark", as: "line", d: "M8.6 4.75L6 8.4h4L7.4 12", cut: true, stone: true },
]

/* It is full of power. */
const humming = jiggle(4)
const motion: IconMotion = {
  case: humming,
  mark: [humming, beat("8px 8.4px")],
}

function PowerBankIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PowerBankIcon }
