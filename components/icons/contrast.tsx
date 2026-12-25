import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "mark", as: "body", d: "M8 4.25a3.75 3.75 0 0 1 0 7.5Z", cut: true, stone: true },
]

/* It turns from light to dark and back. */
const motion: IconMotion = {
  ring: settle(0.2),
  mark: turn(360, "8px 8px", { duration: 900 }),
}

function ContrastIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ContrastIcon }
