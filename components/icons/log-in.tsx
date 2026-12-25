import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "door", as: "line", d: "M8.5 2h1.25c2.9 0 4.4 1.5 4.4 4.4v3.2c0 2.9-1.5 4.4-4.4 4.4H8.5" },
  { part: "arrow", as: "line", d: "M1.75 8h7.5", stone: true },
  { part: "arrow", as: "line", d: "M6.45 4.6C6.96 6.26 7.99 7.39 9.75 8C7.99 8.61 6.96 9.74 6.45 11.4", stone: true },
]

/* The arrow draws back, darts through the door and springs home. */
const motion: IconMotion = {
  arrow: nudge(1.9, 0),
  door: shift(0.4, 0, { delay: 150 }),
}

function LogInIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LogInIcon }
