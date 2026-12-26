import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cross", as: "line", d: "M8 .9v3.85M6.4 2.4h3.2", stone: true },
  { part: "nave", as: "body", d: "M7.19 5.34C7.69 4.97 8.31 4.97 8.81 5.34L12.77 8.22C13.22 8.55 13.5 9.09 13.5 9.65L13.5 13.6C13.5 14.16 13.16 14.5 12.6 14.5L3.4 14.5C2.84 14.5 2.5 14.16 2.5 13.6L2.5 9.65C2.5 9.09 2.78 8.55 3.23 8.22Z", low: true, joined: true },
  { part: "door", as: "line", d: "M6.25 14.25v-2.5a1.75 1.75 0 0 1 3.5 0v2.5", cut: true },
]

/* The cross shines over the roof. */
const motion: IconMotion = {
  cross: pop(1.2, "8px 4.75px"),
  nave: settle(0.3),
  door: settle(0.3),
}

function ChurchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChurchIcon }
