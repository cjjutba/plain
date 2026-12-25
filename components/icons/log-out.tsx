import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "door", as: "line", d: "M7.5 2H6.25c-2.9 0-4.4 1.5-4.4 4.4v3.2c0 2.9 1.5 4.4 4.4 4.4H7.5" },
  { part: "arrow", as: "line", d: "M6.5 8h7.25", stone: true },
  { part: "arrow", as: "line", d: "M10.95 4.6C11.46 6.26 12.49 7.39 14.25 8C12.49 8.61 11.46 9.74 10.95 11.4", stone: true },
]

/* The arrow draws back, darts out of the door and springs home. */
const motion: IconMotion = {
  arrow: nudge(1.6, 0),
  door: shift(-0.4, 0, { delay: 100 }),
}

function LogOutIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LogOutIcon }
