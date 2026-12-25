import { Icon, jiggle, swing, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "case", as: "body", d: "M4.5 1.5h7c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-7c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "dials", as: "line", d: "M4.75 4h.1M7 4h.1M10.25 4h1.25", cut: true },
  { part: "drum", as: "line", d: "M11.1 9.4a3.1 3.1 0 1 1 -6.2 0a3.1 3.1 0 1 1 6.2 0Z", cut: true },
  { part: "water", as: "line", d: "M6.4 9.7c.55-.45 1.05-.45 1.6 0s1.05.45 1.6 0", cut: true, stone: true },
]

/* The drum turns. */
const motion: IconMotion = {
  case: jiggle(1.5),
  dials: jiggle(1.5),
  drum: turn(180, "8px 9.4px"),
  water: swing(35, "8px 9.4px"),
}

function WashingMachineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WashingMachineIcon }
