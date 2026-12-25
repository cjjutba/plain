import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "spin", as: "line", d: "M14.25 8A6.25 6.25 0 1 1 8 1.75" },
  { part: "spin", as: "dot", d: "M11.25 3.6a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z", stone: true },
]

/* One turn. Add animate-spin to keep it going. */
const motion: IconMotion = {
  spin: turn(360, "8px 8px", { duration: 800 }),
}

function LoaderIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LoaderIcon }
