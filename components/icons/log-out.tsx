import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "door", as: "line", d: "M7 2.5H5.75C3.65 2.5 2.5 3.65 2.5 5.75v4.5c0 2.1 1.15 3.25 3.25 3.25H7" },
  { part: "arrow", as: "line", d: "M6.5 8h7.75", stone: true },
  { part: "arrow", as: "line", d: "M11.5 5L14.05 7.55Q14.66 8 14.05 8.45L11.5 11", stone: true },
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
