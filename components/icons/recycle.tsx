import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M4.4 6.4L6.85 2.6c.65-1 1.65-1 2.3 0l1.6 2.5", stone: true },
  { part: "one", as: "line", d: "M11.4 2.75l-.4 2.6l-2.55-.45", stone: true },
  { part: "rest", as: "line", d: "M11.97 7.03L14.03 11.05c.54 1.06 .04 1.93-1.15 1.99l-2.97 .14" },
  { part: "rest", as: "line", d: "M11.63 14.92l-2.05-1.65l1.66-1.98" },
  { part: "rest", as: "line", d: "M7.63 13.27L3.12 13.05c-1.19-.06-1.69-.93-1.15-1.99l1.37-2.64" },
  { part: "rest", as: "line", d: "M.97 9.03l2.45-.95l.89 2.43" },
]

/* The arrows chase each other round. */
const motion: IconMotion = {
  one: turn(360, "8px 8.9px", { duration: 900 }),
  rest: turn(360, "8px 8.9px", { duration: 900 }),
}

function RecycleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RecycleIcon }
