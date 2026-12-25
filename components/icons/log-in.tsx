import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "door", as: "line", d: "M9 2.5h1.25c2.1 0 3.25 1.15 3.25 3.25v4.5c0 2.1-1.15 3.25-3.25 3.25H9" },
  { part: "arrow", as: "line", d: "M1.5 8h7.75", stone: true },
  { part: "arrow", as: "line", d: "M6.5 5L9.05 7.55Q9.66 8 9.05 8.45L6.5 11", stone: true },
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
