import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "spin", as: "line", d: "M14.5 8A6.5 6.5 0 1 1 8 1.5", stone: true },
]

/* One turn. Add animate-spin to keep it going. */
const motion: IconMotion = {
  spin: turn(360, "8px 8px", { duration: 800 }),
}

function LoaderIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LoaderIcon }
