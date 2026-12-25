import { Icon, hop, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "sign", as: "body", d: "M5 1.5h6c2.17 0 3.5 1.33 3.5 3.5v6c0 2.17-1.33 3.5-3.5 3.5h-6c-2.17 0-3.5-1.33-3.5-3.5v-6c0-2.17 1.33-3.5 3.5-3.5Z", low: true },
  { part: "letter", as: "line", d: "M6 11.75V4.25h2.6a2.4 2.4 0 0 1 0 4.8H6.25", cut: true, stone: true },
]

/* The sign shrinks a little, and the letter hops. */
const motion: IconMotion = {
  sign: pop(0.94),
  letter: hop(0.8, "8px 11.75px"),
}

function ParkingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ParkingIcon }
